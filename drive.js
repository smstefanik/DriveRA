(()=>{var Wf=0,qh=1,Xf=2;var Yh=1,qf=2,Ri=3,Xi=0,hn=1,Je=2,$i=0,Ls=1,la=2,Zh=3,Jh=4,Yf=5,us=100,Zf=101,Jf=102,$f=103,Kf=104,jf=200,Qf=201,td=202,ed=203,cl=204,hl=205,nd=206,id=207,sd=208,rd=209,od=210,ad=211,ld=212,cd=213,hd=214,Fl=0,Bl=1,Ol=2,Ds=3,zl=4,kl=5,Vl=6,Gl=7,Hl=0,ud=1,fd=2,Ki=0,dd=1,pd=2,md=3,gd=4,xd=5,_d=6,yd=7;var $h=300,ks=301,Vs=302,Wl=303,Xl=304,ca=306,Zn=1e3,hs=1001,ul=1002,wn=1003,vd=1004;var ha=1005;var ui=1006,ql=1007;var ps=1008;var pi=1009,Kh=1010,jh=1011,Gr=1012,Yl=1013,ms=1014,mi=1015,Hr=1016,Zl=1017,Jl=1018,Wr=1020,Qh=35902,tu=35899,eu=1021,nu=1022,jn=1023,Cr=1026,Xr=1027,$l=1028,Kl=1029,iu=1030,jl=1031;var Ql=1033,ua=33776,fa=33777,da=33778,pa=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,rc=37492,oc=37496,ac=37808,lc=37809,cc=37810,hc=37811,uc=37812,fc=37813,dc=37814,pc=37815,mc=37816,gc=37817,xc=37818,_c=37819,yc=37820,vc=37821,Mc=36492,bc=36494,Sc=36495,Tc=36283,wc=36284,Ac=36285,Ec=36286;var Eo=2300,fl=2301,ll=2302,Nh=2400,Fh=2401,Bh=2402;var Md=3200,bd=3201;var Rc=0,Sd=1,ji="",Mn="srgb",Us="srgb-linear",Ro="linear",Le="srgb";var Ps=7680;var Oh=519,Td=512,wd=513,Ad=514,su=515,Ed=516,Rd=517,Cd=518,Id=519,dl=35044;var ru="300 es",hi=2e3,Co=2001;var qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ah=Math.PI/180,pl=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function Ip(i,t){return(i%t+t)%t}function lh(i,t,e){return(1-e)*i+e*t}function Si(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(h!==x||l!==d||c!==f||u!==m){let g=1-a,p=l*d+c*f+u*m+h*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),E=Math.atan2(T,p*y);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T}let b=a*y;if(l=l*g+d*b,c=c*g+f*b,u=u*g+m*b,h=h*g+x*b,g===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*f-c*d,t[e+1]=l*m+u*d+c*h-a*f,t[e+2]=c*m+u*f+a*d-l*h,t[e+3]=u*m-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new N,xf=new Yi,de=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],b=s[7],T=s[2],E=s[5],_=s[8];return r[0]=o*x+a*y+l*T,r[3]=o*g+a*v+l*E,r[6]=o*p+a*b+l*_,r[1]=c*x+u*y+h*T,r[4]=c*g+u*v+h*E,r[7]=c*p+u*b+h*_,r[2]=d*x+f*y+m*T,r[5]=d*g+f*v+m*E,r[8]=d*p+f*b+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=e*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hh.makeScale(t,e)),this}rotate(t){return this.premultiply(hh.makeRotation(-t)),this}translate(t,e){return this.premultiply(hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hh=new de;function ou(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pd(){let i=Io("canvas");return i.style.display="block",i}var _f={};function Ir(i){i in _f||(_f[i]=!0,console.warn(i))}function Ld(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yf=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vf=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:t,whitePoint:n,transfer:Ro,toXYZ:yf,fromXYZ:vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:yf,fromXYZ:vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var Ae=Pp();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hr,ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hr===void 0&&(hr=Io("canvas")),hr.width=t.width,hr.height=t.height;let s=hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,Pr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uh(s[o].image)):r.push(uh(s[o]))}else r=uh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dp=0,fh=new N,bn=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hs,s=hs,r=ui,o=ps,a=jn,l=pi,c=i.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Hi(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zn:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zn:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=$h;bn.DEFAULT_ANISOTROPY=1;var Ye=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,b=(f+1)/2,T=(p+1)/2,E=(u+d)/4,_=(h+x)/4,R=(m+g)/4;return v>b&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=_/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new bn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),Oa.subVectors(this.max,mo),ur.subVectors(t.a,mo),fr.subVectors(t.b,mo),dr.subVectors(t.c,mo),ss.subVectors(fr,ur),rs.subVectors(dr,fr),Es.subVectors(ur,dr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Es.z,Es.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Es.z,0,-Es.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Es.y,Es.x,0];return!dh(e,ur,fr,dr,Oa)||(e=[1,0,0,0,1,0,0,0,1],!dh(e,ur,fr,dr,Oa))?!1:(za.crossVectors(ss,rs),e=[za.x,za.y,za.z],dh(e,ur,fr,dr,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bi=[new N,new N,new N,new N,new N,new N,new N,new N],ai=new N,Ba=new Ti,ur=new N,fr=new N,dr=new N,ss=new N,rs=new N,Es=new N,mo=new N,Oa=new N,za=new N,Rs=new N;function dh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rs.fromArray(i,r);let a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=t.dot(Rs),c=e.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Up=new Ti,go=new N,ph=new N,wi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Up.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(ph)),this.expandByPoint(go.copy(t.center).sub(ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Oi=new N,mh=new N,ka=new N,os=new N,gh=new N,Va=new N,xh=new N,_l=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mh.copy(t).add(e).multiplyScalar(.5),ka.copy(e).sub(t).normalize(),os.copy(this.origin).sub(mh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ka),a=os.dot(this.direction),l=-os.dot(ka),c=os.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(mh).addScaledVector(ka,d),f}intersectSphere(t,e){Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,s,r){gh.subVectors(e,t),Va.subVectors(n,t),xh.crossVectors(gh,Va);let o=this.direction.dot(xh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,t);let l=a*this.direction.dot(Va.crossVectors(os,Va));if(l<0)return null;let c=a*this.direction.dot(gh.cross(os));if(c<0||l+c>o)return null;let u=-a*os.dot(xh);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,x,g)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,m=c*u,x=c*h;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,m=c*u,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;e[0]=l*u,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=x-d*h,e[8]=m*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+m,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=o*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Fp)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),as.crossVectors(n,Pn),as.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),as.crossVectors(n,Pn)),as.normalize(),Ga.crossVectors(Pn,as),s[0]=as.x,s[4]=Ga.x,s[8]=Pn.x,s[1]=as.y,s[5]=Ga.y,s[9]=Pn.y,s[2]=as.z,s[6]=Ga.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],v=n[7],b=n[11],T=n[15],E=s[0],_=s[4],R=s[8],M=s[12],S=s[1],A=s[5],D=s[9],L=s[13],U=s[2],k=s[6],F=s[10],B=s[14],O=s[3],$=s[7],et=s[11],ut=s[15];return r[0]=o*E+a*S+l*U+c*O,r[4]=o*_+a*A+l*k+c*$,r[8]=o*R+a*D+l*F+c*et,r[12]=o*M+a*L+l*B+c*ut,r[1]=u*E+h*S+d*U+f*O,r[5]=u*_+h*A+d*k+f*$,r[9]=u*R+h*D+d*F+f*et,r[13]=u*M+h*L+d*B+f*ut,r[2]=m*E+x*S+g*U+p*O,r[6]=m*_+x*A+g*k+p*$,r[10]=m*R+x*D+g*F+p*et,r[14]=m*M+x*L+g*B+p*ut,r[3]=y*E+v*S+b*U+T*O,r[7]=y*_+v*A+b*k+T*$,r[11]=y*R+v*D+b*F+T*et,r[15]=y*M+v*L+b*B+T*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=h*g*c-x*d*c+x*l*f-a*g*f-h*l*p+a*d*p,v=m*d*c-u*g*c-m*l*f+o*g*f+u*l*p-o*d*p,b=u*x*c-m*h*c+m*a*f-o*x*f-u*a*p+o*h*p,T=m*h*l-u*x*l-m*a*d+o*x*d+u*a*g-o*h*g,E=e*y+n*v+s*b+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/E;return t[0]=y*_,t[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*p-n*d*p)*_,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*_,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*_,t[4]=v*_,t[5]=(u*g*r-m*d*r+m*s*f-e*g*f-u*s*p+e*d*p)*_,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*_,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*_,t[8]=b*_,t[9]=(m*h*r-u*x*r-m*n*f+e*x*f+u*n*p-e*h*p)*_,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*_,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*_,t[12]=T*_,t[13]=(u*x*s-m*h*s+m*n*d-e*x*d-u*n*g+e*h*g)*_,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*_,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*_,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,y=l*c,v=l*u,b=l*h,T=n.x,E=n.y,_=n.z;return s[0]=(1-(x+p))*T,s[1]=(f+b)*T,s[2]=(m-v)*T,s[3]=0,s[4]=(f-b)*E,s[5]=(1-(d+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+v)*_,s[9]=(g-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),a=pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],li.copy(this);let c=1/r,u=1/o,h=1/a;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,e.setFromRotationMatrix(li),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===hi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Co)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===hi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Co)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},pr=new N,li=new Ie,Np=new N(0,0,0),Fp=new N(1,1,1),as=new N,Ga=new N,Pn=new N,Mf=new Ie,bf=new Yi,$n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bf.setFromEuler(this),this.setFromQuaternion(bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bp=0,Sf=new N,mr=new Yi,zi=new Ie,Ha=new N,xo=new N,Op=new N,zp=new Yi,Tf=new N(1,0,0),wf=new N(0,1,0),Af=new N(0,0,1),Ef={type:"added"},kp={type:"removed"},gr={type:"childadded",child:null},_h={type:"childremoved",child:null},tn=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new $n,n=new Yi,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new de}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(Tf,t)}rotateY(t){return this.rotateOnAxis(wf,t)}rotateZ(t){return this.rotateOnAxis(Af,t)}translateOnAxis(t,e){return Sf.copy(t).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tf,t)}translateY(t){return this.translateOnAxis(wf,t)}translateZ(t){return this.translateOnAxis(Af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ha.copy(t):Ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(xo,Ha,this.up):zi.lookAt(Ha,xo,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(zi),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ef),gr.child=t,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kp),_h.child=t,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ef),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,Op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};tn.DEFAULT_UP=new N(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new N,ki=new N,yh=new N,Vi=new N,xr=new N,_r=new N,Rf=new N,vh=new N,Mh=new N,bh=new N,Sh=new Ye,Th=new Ye,wh=new Ye,Gi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),ki.subVectors(n,e),yh.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(ki),l=ci.dot(yh),c=ki.dot(ki),u=ki.dot(yh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Sh.setScalar(0),Th.setScalar(0),wh.setScalar(0),Sh.fromBufferAttribute(t,e),Th.fromBufferAttribute(t,n),wh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sh,r.x),o.addScaledVector(Th,r.y),o.addScaledVector(wh,r.z),o}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),ki.subVectors(t,e),ci.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ci.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,n),_r.subVectors(r,n),vh.subVectors(t,n);let l=xr.dot(vh),c=_r.dot(vh);if(l<=0&&c<=0)return e.copy(n);Mh.subVectors(t,s);let u=xr.dot(Mh),h=_r.dot(Mh);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(xr,o);bh.subVectors(t,r);let f=xr.dot(bh),m=_r.dot(bh);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(_r,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Rf.subVectors(r,s),a=(h-u)/(h-u+(f-m)),e.copy(s).addScaledVector(Rf,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(xr,o).addScaledVector(_r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function Ah(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Ip(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ah(o,r,t+1/3),this.g=Ah(o,r,t),this.b=Ah(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=Dd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Ae.workingToColorSpace(gn.copy(this),t),Math.round(ye(gn.r*255,0,255))*65536+Math.round(ye(gn.g*255,0,255))*256+Math.round(ye(gn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Mn){Ae.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(Wa);let n=lh(ls.h,Wa.h,e),s=lh(ls.s,Wa.s,e),r=lh(ls.l,Wa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new ce;ce.NAMES=Dd;var Vp=0,Ai=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Ls,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=hl,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cl&&(n.blendSrc=this.blendSrc),this.blendDst!==hl&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},se=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ke=new N,Xa=new _t,Gp=0,cn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dl,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Si(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Si(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Si(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dl&&(t.usage=this.usage),t}};var Do=class extends cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Uo=class extends cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hp=0,Yn=new Ie,Eh=new tn,yr=new N,Ln=new Ti,_o=new Ti,sn=new N,ke=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ou(t)?Uo:Do)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return Eh.lookAt(t),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Ln.min,_o.min),Ln.expandByPoint(sn),sn.addVectors(Ln.max,_o.max),Ln.expandByPoint(sn)):(Ln.expandByPoint(_o.min),Ln.expandByPoint(_o.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),l&&(yr.fromBufferAttribute(t,c),sn.add(yr)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new N,l[R]=new N;let c=new N,u=new N,h=new N,d=new _t,f=new _t,m=new _t,x=new N,g=new N;function p(R,M,S){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,S),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let A=1/(f.x*m.y-m.x*f.y);isFinite(A)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(A),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(A),a[R].add(x),a[M].add(x),a[S].add(x),l[R].add(g),l[M].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,M=y.length;R<M;++R){let S=y[R],A=S.start,D=S.count;for(let L=A,U=A+D;L<U;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new N,b=new N,T=new N,E=new N;function _(R){T.fromBufferAttribute(s,R),E.copy(T);let M=a[R];v.copy(M),v.sub(T.multiplyScalar(T.dot(M))).normalize(),b.crossVectors(E,M);let A=b.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,A)}for(let R=0,M=y.length;R<M;++R){let S=y[R],A=S.start,D=S.count;for(let L=A,U=A+D;L<U;L+=3)_(t.getX(L+0)),_(t.getX(L+1)),_(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new cn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cf=new Ie,Cs=new _l,qa=new wi,If=new N,Ya=new N,Za=new N,Ja=new N,Rh=new N,$a=new N,Pf=new N,Ka=new N,rn=class extends tn{constructor(t=new ke,e=new se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){$a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Rh.fromBufferAttribute(h,t),o?$a.addScaledVector(Rh,u):$a.addScaledVector(Rh.sub(e),u))}e.add($a)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(qa.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(qa,If)===null||Cs.origin.distanceToSquared(If)>(t.far-t.near)**2))&&(Cf.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(Cf),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,T=v;b<T;b+=3){let E=a.getX(b),_=a.getX(b+1),R=a.getX(b+2);s=ja(this,p,t,n,c,u,h,E,_,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),b=a.getX(g+2);s=ja(this,o,t,n,c,u,h,y,v,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,T=v;b<T;b+=3){let E=b,_=b+1,R=b+2;s=ja(this,p,t,n,c,u,h,E,_,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,b=g+2;s=ja(this,o,t,n,c,u,h,y,v,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Wp(i,t,e,n,s,r,o,a){let l;if(t.side===hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Xi,a),l===null)return null;Ka.copy(a),Ka.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ka);return c<e.near||c>e.far?null:{distance:c,point:Ka.clone(),object:i}}function ja(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ya),i.getVertexPosition(l,Za),i.getVertexPosition(c,Ja);let u=Wp(i,t,e,n,Ya,Za,Ja,Pf);if(u){let h=new N;Gi.getBarycoord(Pf,Ya,Za,Ja,h),s&&(u.uv=Gi.getInterpolatedAttribute(s,a,l,c,h,new _t)),r&&(u.uv1=Gi.getInterpolatedAttribute(r,a,l,c,h,new _t)),o&&(u.normal=Gi.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};Gi.getNormal(Ya,Za,Ja,d.normal),u.face=d,u.barycoord=h}return u}var An=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(h,2));function m(x,g,p,y,v,b,T,E,_,R,M){let S=b/_,A=T/R,D=b/2,L=T/2,U=E/2,k=_+1,F=R+1,B=0,O=0,$=new N;for(let et=0;et<F;et++){let ut=et*A-L;for(let ht=0;ht<k;ht++){let Dt=ht*S-D;$[x]=Dt*y,$[g]=ut*v,$[p]=U,c.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[p]=E>0?1:-1,u.push($.x,$.y,$.z),h.push(ht/_),h.push(1-et/R),B+=1}}for(let et=0;et<R;et++)for(let ut=0;ut<_;ut++){let ht=d+ut+k*et,Dt=d+ut+k*(et+1),Nt=d+(ut+1)+k*(et+1),Ht=d+(ut+1)+k*et;l.push(ht,Dt,Ht),l.push(Dt,Nt,Ht),O+=6}a.addGroup(f,O,M),f+=O,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=Gs(i[e]);for(let s in n)t[s]=n[s]}return t}function Xp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function au(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Ud={clone:Gs,merge:xn},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=Xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},No=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new N,Lf=new _t,Df=new _t,ln=class extends No{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ah*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(ah*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Lf,Df),e.subVectors(Df,Lf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ah*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vr=-90,Mr=1,Lr=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(vr,Mr,t,e);s.layers=this.layers,this.add(s);let r=new ln(vr,Mr,t,e);r.layers=this.layers,this.add(r);let o=new ln(vr,Mr,t,e);o.layers=this.layers,this.add(o);let a=new ln(vr,Mr,t,e);a.layers=this.layers,this.add(a);let l=new ln(vr,Mr,t,e);l.layers=this.layers,this.add(l);let c=new ln(vr,Mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Fo=class extends bn{constructor(t=[],e=ks,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dr=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:$i});r.uniforms.tEquirect.value=e;let o=new rn(s,r),a=e.minFilter;return e.minFilter===ps&&(e.minFilter=ui),new Lr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Me=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ce(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Oo=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},zo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dl,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new N,Nr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Si(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fr=class extends Ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},br,yo=new N,Sr=new N,Tr=new N,wr=new _t,vo=new _t,Nd=new Ie,Qa=new N,Mo=new N,tl=new N,Uf=new _t,Ch=new _t,Nf=new _t,ko=class extends tn{constructor(t=new Fr){if(super(),this.isSprite=!0,this.type="Sprite",br===void 0){br=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zo(e,5);br.setIndex([0,1,2,0,2,3]),br.setAttribute("position",new Nr(n,3,0,!1)),br.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=br,this.material=t,this.center=new _t(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),Nd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-Tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;el(Qa.set(-.5,-.5,0),Tr,o,Sr,s,r),el(Mo.set(.5,-.5,0),Tr,o,Sr,s,r),el(tl.set(.5,.5,0),Tr,o,Sr,s,r),Uf.set(0,0),Ch.set(1,0),Nf.set(1,1);let a=t.ray.intersectTriangle(Qa,Mo,tl,!1,yo);if(a===null&&(el(Mo.set(-.5,.5,0),Tr,o,Sr,s,r),Ch.set(0,1),a=t.ray.intersectTriangle(Qa,tl,Mo,!1,yo),a===null))return;let l=t.ray.origin.distanceTo(yo);l<t.near||l>t.far||e.push({distance:l,point:yo.clone(),uv:Gi.getInterpolation(yo,Qa,Mo,tl,Uf,Ch,Nf,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function el(i,t,e,n,s,r){wr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(vo.x=r*wr.x-s*wr.y,vo.y=s*wr.x+r*wr.y):vo.copy(wr),i.copy(t),i.x+=vo.x,i.y+=vo.y,i.applyMatrix4(Nd)}var yl=class extends bn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=wn,u=wn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new Ie,Ff=new Ie,nl=[],Bf=new Ti,Jp=new Ie,bo=new rn,So=new wi,Ns=class extends rn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),Bf.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Bf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),So.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),t.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),Ff.multiplyMatrices(n,Ar),bo.matrixWorld=Ff,bo.raycast(t,nl);for(let o=0,a=nl.length;o<a;o++){let l=nl[o];l.instanceId=r,l.object=this,e.push(l)}nl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yl(new Float32Array(s*this.count),s,this.count,$l,mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ih=new N,$p=new N,Kp=new de,bi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ih.subVectors(n,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ih),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kp.getNormalMatrix(t),s=this.coplanarPoint(Ih).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new wi,jp=new _t(.5,.5),il=new N,Or=class{constructor(t=new bi,e=new bi,n=new bi,s=new bi,r=new bi,o=new bi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],v=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-o,f-u,p-m,T-y).normalize(),s[1].setComponents(c+o,f+u,p+m,T+y).normalize(),s[2].setComponents(c+a,f+h,p+x,T+v).normalize(),s[3].setComponents(c-a,f-h,p-x,T-v).normalize(),n)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,f-d,p-g,T-b).normalize();else if(s[4].setComponents(c-l,f-d,p-g,T-b).normalize(),e===hi)s[5].setComponents(c+l,f+d,p+g,T+b).normalize();else if(e===Co)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=jp.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(il.x=s.normal.x>0?t.max.x:t.min.x,il.y=s.normal.y>0?t.max.y:t.min.y,il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vo=class extends bn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Go=class extends bn{constructor(t,e,n=ms,s,r,o,a=wn,l=wn,c,u=Cr,h=1){if(u!==Cr&&u!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ho=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ei=class i extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,u=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fs=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ue(h,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function y(){let b=new N,T=new N,E=0,_=(e-t)/n;for(let R=0;R<=r;R++){let M=[],S=R/r,A=S*(e-t)+t;for(let D=0;D<=s;D++){let L=D/s,U=L*l+a,k=Math.sin(U),F=Math.cos(U);T.x=A*k,T.y=-S*n+g,T.z=A*F,h.push(T.x,T.y,T.z),b.set(k,_,F).normalize(),d.push(b.x,b.y,b.z),f.push(L,1-S),M.push(m++)}x.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let S=x[M][R],A=x[M+1][R],D=x[M+1][R+1],L=x[M][R+1];(t>0||M!==0)&&(u.push(S,A,L),E+=3),(e>0||M!==r-1)&&(u.push(A,D,L),E+=3)}c.addGroup(p,E,0),p+=E}function v(b){let T=m,E=new _t,_=new N,R=0,M=b===!0?t:e,S=b===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;let A=m;for(let D=0;D<=s;D++){let U=D/s*l+a,k=Math.cos(U),F=Math.sin(U);_.x=M*F,_.y=g*S,_.z=M*k,h.push(_.x,_.y,_.z),d.push(0,S,0),E.x=k*.5+.5,E.y=F*.5*S+.5,f.push(E.x,E.y),m++}for(let D=0;D<s;D++){let L=T+D,U=A+D;b===!0?u.push(U,U+1,L):u.push(U+1,U,L),R+=3}c.addGroup(p,R,b===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new Ie;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},zr=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vl=class extends zr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var sl=new N,Ph=new lu,Lh=new lu,Dh=new lu,fi=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(sl.subVectors(s[0],s[1]).add(s[0]),c=sl);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(sl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=sl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ph.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,x,g),Lh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,x,g),Dh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Lh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Dh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Ph.calc(l),Lh.calc(l),Dh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Of(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Qp(i,t){let e=1-i;return e*e*t}function tm(i,t){return 2*(1-i)*i*t}function em(i,t){return i*i*t}function wo(i,t,e,n){return Qp(i,t)+tm(i,e)+em(i,n)}function nm(i,t){let e=1-i;return e*e*e*t}function im(i,t){let e=1-i;return 3*e*e*i*t}function sm(i,t){return 3*(1-i)*i*i*t}function rm(i,t){return i*i*i*t}function Ao(i,t,e,n,s){return nm(i,t)+im(i,e)+sm(i,n)+rm(i,s)}var Wo=class extends Un{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ao(t,s.x,r.x,o.x,a.x),Ao(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ml=class extends Un{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ao(t,s.x,r.x,o.x,a.x),Ao(t,s.y,r.y,o.y,a.y),Ao(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xo=class extends Un{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends Un{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Un{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wo(t,s.x,r.x,o.x),wo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends Un{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wo(t,s.x,r.x,o.x),wo(t,s.y,r.y,o.y),wo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Of(a,l.x,c.x,u.x,h.x),Of(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},zh=Object.freeze({__proto__:null,ArcCurve:vl,CatmullRomCurve3:fi,CubicBezierCurve:Wo,CubicBezierCurve3:Ml,EllipseCurve:zr,LineCurve:Xo,LineCurve3:bl,QuadraticBezierCurve:qo,QuadraticBezierCurve3:Yo,SplineCurve:Zo}),Sl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new zh[s.type]().fromJSON(s))}return this}},Jo=class extends Sl{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xo(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new qo(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Wo(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Zo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new zr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kr=class extends Jo{constructor(t){super(t),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Jo().fromJSON(s))}return this}};function om(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Fd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=um(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return $o(r,o,e,a,l,c,0),o}function Fd(i,t,e,n,s){let r;if(s===bm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=zf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=zf(o/n|0,i[o],i[o+1],r);return r&&Vr(r,r.next)&&(jo(r),r=r.next),r}function Bs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vr(e,e.next)||qe(e.prev,e,e.next)===0)){if(jo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $o(i,t,e,n,s,r,o){if(!i)return;!o&&r&&gm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?lm(i,n,s,r):am(i)){t.push(l.i,i.i,c.i),jo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=cm(Bs(i),t),$o(i,t,e,n,s,r,2)):o===2&&hm(i,t,e,n,s,r):$o(Bs(i),t,e,n,s,r,1);break}}}function am(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&To(s,a,r,l,o,c,m.x,m.y)&&qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function lm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(qe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(u,h,d),x=Math.max(a,l,c),g=Math.max(u,h,d),p=kh(f,m,t,e,n),y=kh(x,g,t,e,n),v=i.prevZ,b=i.nextZ;for(;v&&v.z>=p&&b&&b.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&To(a,u,l,h,c,d,v.x,v.y)&&qe(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&To(a,u,l,h,c,d,b.x,b.y)&&qe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&To(a,u,l,h,c,d,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&To(a,u,l,h,c,d,b.x,b.y)&&qe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function cm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Vr(n,s)&&Od(n,e,e.next,s)&&Ko(n,s)&&Ko(s,n)&&(t.push(n.i,e.i,s.i),jo(e),jo(e.next),e=i=s),e=e.next}while(e!==i);return Bs(e)}function hm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ym(o,a)){let l=zd(o,a);o=Bs(o,o.next),l=Bs(l,l.next),$o(o,t,e,n,s,r,0),$o(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function um(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Fd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_m(c))}s.sort(fm);for(let r=0;r<s.length;r++)e=dm(s[r],e);return e}function fm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function dm(i,t){let e=pm(i,t);if(!e)return t;let n=zd(e,i);return Bs(n,n.next),Bs(e,e.next)}function pm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Vr(i,e))return e;do{if(Vr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Bd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Ko(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&mm(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function mm(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function gm(i,t,e,n){let s=i;do s.z===0&&(s.z=kh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xm(s)}function xm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function kh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _m(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function To(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Bd(i,t,e,n,s,r,o,a)}function ym(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vm(i,t)&&(Ko(i,t)&&Ko(t,i)&&Mm(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||Vr(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vr(i,t){return i.x===t.x&&i.y===t.y}function Od(i,t,e,n){let s=ol(qe(i,t,e)),r=ol(qe(i,t,n)),o=ol(qe(e,n,i)),a=ol(qe(e,n,t));return!!(s!==r&&o!==a||s===0&&rl(i,e,t)||r===0&&rl(i,n,t)||o===0&&rl(e,i,n)||a===0&&rl(e,t,n))}function rl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ol(i){return i>0?1:i<0?-1:0}function vm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Od(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ko(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Mm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zd(i,t){let e=Vh(i.i,i.x,i.y),n=Vh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zf(i,t,e,n){let s=Vh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Gh=class{static triangulate(t,e,n=2){return om(t,e,n)}},Rr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];kf(t),Vf(n,t);let o=t.length;e.forEach(kf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Vf(n,e[l]);let a=Gh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var di=class i extends ke{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new N,d=new _t,f=new N,m=new N,x=new N,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){let v=n+y*u*s,b=Math.sin(v),T=Math.cos(v);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*b,h.y=t[E].y,h.z=t[E].x*T,o.push(h.x,h.y,h.z),d.x=y/e,d.y=E/(t.length-1),a.push(d.x,d.y);let _=l[3*E+0]*b,R=l[3*E+1],M=l[3*E+0]*T;c.push(_,R,M)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let b=v+y*t.length,T=b,E=b+t.length,_=b+t.length+1,R=b+1;r.push(T,E,R),r.push(_,R,E)}this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var we=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*d-o;for(let v=0;v<c;v++){let b=v*h-r;m.push(b,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,b=y+c*(p+1),T=y+1+c*(p+1),E=y+1+c*p;f.push(v,b,E),f.push(b,T,E)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Qo=class i extends ke{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/s,f=new N,m=new _t;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,v=y,b=y+n+1,T=y+n+2,E=y+1;a.push(v,b,E),a.push(b,T,E)}}this.setIndex(a),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ta=class i extends ke{constructor(t=new kr([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(o,2));function c(u){let h=s.length/3,d=u.extractPoints(e),f=d.shape,m=d.holes;Rr.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];Rr.isClockWise(y)===!0&&(m[g]=y.reverse())}let x=Rr.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];f=f.concat(y)}for(let g=0,p=f.length;g<p;g++){let y=f[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=x.length;g<p;g++){let y=x[g],v=y[0]+h,b=y[1]+h,T=y[2]+h;n.push(v,b,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Sm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Sm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Os=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new N,d=new N,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],v=p/n,b=0;p===0&&o===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let T=0;T<=e;T++){let E=T/e;h.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(E+b,1-v),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=u[p][y+1],b=u[p][y],T=u[p+1][y],E=u[p+1][y+1];(p!==0||o>0)&&f.push(v,b,E),(p!==n-1||l<Math.PI)&&f.push(b,T,E)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zi=class i extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new N,h=new N,d=new N;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ea=class i extends ke{constructor(t=new Yo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new _t,u=new N,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ue(h,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),y(),p()}function g(v){u=t.getPointAt(v/e,u);let b=o.normals[v],T=o.binormals[v];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,R=Math.sin(_),M=-Math.cos(_);l.x=M*b.x+R*T.x,l.y=M*b.y+R*T.y,l.z=M*b.z+R*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let b=1;b<=s;b++){let T=(s+1)*(v-1)+(b-1),E=(s+1)*v+(b-1),_=(s+1)*v+b,R=(s+1)*(v-1)+b;m.push(T,E,R),m.push(E,_,R)}}function y(){for(let v=0;v<=e;v++)for(let b=0;b<=s;b++)c.x=v/e,c.y=b/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new zh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ji=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},na=class extends Ji{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Kn=class extends Ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Tl=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function al(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Al=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fh:r=t,a=2*e-n;break;case Bh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fh:o=t,l=2*n-e;break;case Bh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,b=f*g-f*x;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+y*o[c+T]+v*o[l+T]+b*o[h+T];return r}},El=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Rl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=al(e,this.TimeBufferType),this.values=al(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:al(t.times,Array),values:al(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Eo:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Tm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=e[h+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=fl;var fs=class extends Nn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Eo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="color";var Il=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="number";var Pl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Yi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ia=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Nn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Eo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},kd=new Dl,Ul=class{constructor(t){this.manager=t!==void 0?t:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var sa=class extends tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ra=class extends sa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uh=new Ie,Gf=new N,Hf=new N,Hh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gf),Hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hf),e.updateMatrixWorld(),Uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var oa=class extends No{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wh=class extends Hh{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},aa=class extends sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Wh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Nl=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var cu="\\[\\]\\.:\\/",wm=new RegExp("["+cu+"]","g"),hu="[^"+cu+"]",Am="[^"+cu.replace("\\.","")+"]",Em=/((?:WC+[\/:])*)/.source.replace("WC",hu),Rm=/(WCOD+)?/.source.replace("WCOD",Am),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),Im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),Pm=new RegExp("^"+Em+Rm+Cm+Im+"$"),Lm=["material","materials","bones","map"],Xh=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(t){let e=Pm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Xh;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);function uu(i,t,e,n){let s=Dm(n);switch(e){case eu:return i*t;case $l:return i*t/s.components*s.byteLength;case Kl:return i*t/s.components*s.byteLength;case iu:return i*t*2/s.components*s.byteLength;case jl:return i*t*2/s.components*s.byteLength;case nu:return i*t*3/s.components*s.byteLength;case jn:return i*t*4/s.components*s.byteLength;case Ql:return i*t*4/s.components*s.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(i,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(i,8)*Math.max(t,8)/2;case sc:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mc:case bc:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ac:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dm(i){switch(i){case pi:case Kh:return{byteLength:1,components:1};case Gr:case jh:case Hr:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case ms:case Yl:case mi:return{byteLength:4,components:1};case Qh:case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function h0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Om(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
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
#endif`,Zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l1=`#define PI 3.141592653589793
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
} // validated`,c1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h1=`vec3 transformedNormal = objectNormal;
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
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m1="gl_FragColor = linearToOutputTexel( gl_FragColor );",g1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,v1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A1=`#ifdef USE_GRADIENTMAP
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
}`,E1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I1=`uniform bool receiveShadow;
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
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,L1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F1=`PhysicalMaterial material;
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
#endif`,B1=`struct PhysicalMaterial {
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
}`,O1=`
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
#endif`,z1=`#if defined( RE_IndirectDiffuse )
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z1=`#if defined( USE_POINTS_UV )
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
#endif`,J1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t2=`#ifdef USE_MORPHTARGETS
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
#endif`,e2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a2=`#ifdef USE_NORMALMAP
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
#endif`,l2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S2=`float getShadowMask() {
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
}`,T2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w2=`#ifdef USE_SKINNING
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
#endif`,A2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E2=`#ifdef USE_SKINNING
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
#endif`,R2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L2=`#ifdef USE_TRANSMISSION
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
#endif`,D2=`#ifdef USE_TRANSMISSION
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
#endif`,U2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z2=`uniform sampler2D t2D;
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
}`,k2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W2=`#include <common>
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
}`,X2=`#if DEPTH_PACKING == 3200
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
}`,q2=`#define DISTANCE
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
}`,Y2=`#define DISTANCE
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
}`,Z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$2=`uniform float scale;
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
}`,K2=`uniform vec3 diffuse;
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
}`,j2=`#include <common>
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
}`,Q2=`uniform vec3 diffuse;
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
}`,tg=`#define LAMBERT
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define MATCAP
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
}`,ig=`#define MATCAP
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
}`,sg=`#define NORMAL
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
}`,rg=`#define NORMAL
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
}`,og=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,lg=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,hg=`#define TOON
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
}`,ug=`#define TOON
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
}`,fg=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 color;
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
}`,gg=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:zm,alphahash_pars_fragment:km,alphamap_fragment:Vm,alphamap_pars_fragment:Gm,alphatest_fragment:Hm,alphatest_pars_fragment:Wm,aomap_fragment:Xm,aomap_pars_fragment:qm,batching_pars_vertex:Ym,batching_vertex:Zm,begin_vertex:Jm,beginnormal_vertex:$m,bsdfs:Km,iridescence_fragment:jm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:t1,clipping_planes_pars_fragment:e1,clipping_planes_pars_vertex:n1,clipping_planes_vertex:i1,color_fragment:s1,color_pars_fragment:r1,color_pars_vertex:o1,color_vertex:a1,common:l1,cube_uv_reflection_fragment:c1,defaultnormal_vertex:h1,displacementmap_pars_vertex:u1,displacementmap_vertex:f1,emissivemap_fragment:d1,emissivemap_pars_fragment:p1,colorspace_fragment:m1,colorspace_pars_fragment:g1,envmap_fragment:x1,envmap_common_pars_fragment:_1,envmap_pars_fragment:y1,envmap_pars_vertex:v1,envmap_physical_pars_fragment:P1,envmap_vertex:M1,fog_vertex:b1,fog_pars_vertex:S1,fog_fragment:T1,fog_pars_fragment:w1,gradientmap_pars_fragment:A1,lightmap_pars_fragment:E1,lights_lambert_fragment:R1,lights_lambert_pars_fragment:C1,lights_pars_begin:I1,lights_toon_fragment:L1,lights_toon_pars_fragment:D1,lights_phong_fragment:U1,lights_phong_pars_fragment:N1,lights_physical_fragment:F1,lights_physical_pars_fragment:B1,lights_fragment_begin:O1,lights_fragment_maps:z1,lights_fragment_end:k1,logdepthbuf_fragment:V1,logdepthbuf_pars_fragment:G1,logdepthbuf_pars_vertex:H1,logdepthbuf_vertex:W1,map_fragment:X1,map_pars_fragment:q1,map_particle_fragment:Y1,map_particle_pars_fragment:Z1,metalnessmap_fragment:J1,metalnessmap_pars_fragment:$1,morphinstance_vertex:K1,morphcolor_vertex:j1,morphnormal_vertex:Q1,morphtarget_pars_vertex:t2,morphtarget_vertex:e2,normal_fragment_begin:n2,normal_fragment_maps:i2,normal_pars_fragment:s2,normal_pars_vertex:r2,normal_vertex:o2,normalmap_pars_fragment:a2,clearcoat_normal_fragment_begin:l2,clearcoat_normal_fragment_maps:c2,clearcoat_pars_fragment:h2,iridescence_pars_fragment:u2,opaque_fragment:f2,packing:d2,premultiplied_alpha_fragment:p2,project_vertex:m2,dithering_fragment:g2,dithering_pars_fragment:x2,roughnessmap_fragment:_2,roughnessmap_pars_fragment:y2,shadowmap_pars_fragment:v2,shadowmap_pars_vertex:M2,shadowmap_vertex:b2,shadowmask_pars_fragment:S2,skinbase_vertex:T2,skinning_pars_vertex:w2,skinning_vertex:A2,skinnormal_vertex:E2,specularmap_fragment:R2,specularmap_pars_fragment:C2,tonemapping_fragment:I2,tonemapping_pars_fragment:P2,transmission_fragment:L2,transmission_pars_fragment:D2,uv_pars_fragment:U2,uv_pars_vertex:N2,uv_vertex:F2,worldpos_vertex:B2,background_vert:O2,background_frag:z2,backgroundCube_vert:k2,backgroundCube_frag:V2,cube_vert:G2,cube_frag:H2,depth_vert:W2,depth_frag:X2,distanceRGBA_vert:q2,distanceRGBA_frag:Y2,equirect_vert:Z2,equirect_frag:J2,linedashed_vert:$2,linedashed_frag:K2,meshbasic_vert:j2,meshbasic_frag:Q2,meshlambert_vert:tg,meshlambert_frag:eg,meshmatcap_vert:ng,meshmatcap_frag:ig,meshnormal_vert:sg,meshnormal_frag:rg,meshphong_vert:og,meshphong_frag:ag,meshphysical_vert:lg,meshphysical_frag:cg,meshtoon_vert:hg,meshtoon_frag:ug,points_vert:fg,points_frag:dg,shadow_vert:pg,shadow_frag:mg,sprite_vert:gg,sprite_frag:xg},Tt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ci={basic:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ce(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:xn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:xn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ce(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:xn([Tt.points,Tt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:xn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:xn([Tt.common,Tt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:xn([Tt.sprite,Tt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:xn([Tt.common,Tt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:xn([Tt.lights,Tt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Ci.physical={uniforms:xn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Cc={r:0,b:0,g:0},Hs=new $n,_g=new Ie;function yg(i,t,e,n,s,r,o){let a=new ce(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?e:t).get(b)),b}function x(v){let b=!1,T=m(v);T===null?p(a,l):T&&T.isColor&&(p(T,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,b){let T=m(b);T&&(T.isCubeTexture||T.mapping===ca)?(u===void 0&&(u=new rn(new An(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Gs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,_,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Hs.copy(b.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(Hs)),u.material.toneMapped=Ae.getTransfer(T.colorSpace)!==Le,(h!==T||d!==T.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new rn(new we(2,2),new Dn({name:"BackgroundMaterial",uniforms:Gs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ae.getTransfer(T.colorSpace)!==Le,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,b){v.getRGB(Cc,au(i)),n.buffers.color.setClear(Cc.r,Cc.g,Cc.b,b,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:g,dispose:y}}function vg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,A,D,L,U){let k=!1,F=h(L,D,A);r!==F&&(r=F,c(r.object)),k=f(S,L,D,U),k&&m(S,L,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,b(S,A,D,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,A,D){let L=D.wireframe===!0,U=n[S.id];U===void 0&&(U={},n[S.id]=U);let k=U[A.id];k===void 0&&(k={},U[A.id]=k);let F=k[L];return F===void 0&&(F=d(l()),k[L]=F),F}function d(S){let A=[],D=[],L=[];for(let U=0;U<e;U++)A[U]=0,D[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:L,object:S,attributes:{},index:null}}function f(S,A,D,L){let U=r.attributes,k=A.attributes,F=0,B=D.getAttributes();for(let O in B)if(B[O].location>=0){let et=U[O],ut=k[O];if(ut===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor)),et===void 0||et.attribute!==ut||ut&&et.data!==ut.data)return!0;F++}return r.attributesNum!==F||r.index!==L}function m(S,A,D,L){let U={},k=A.attributes,F=0,B=D.getAttributes();for(let O in B)if(B[O].location>=0){let et=k[O];et===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(et=S.instanceColor));let ut={};ut.attribute=et,et&&et.data&&(ut.data=et.data),U[O]=ut,F++}r.attributes=U,r.attributesNum=F,r.index=L}function x(){let S=r.newAttributes;for(let A=0,D=S.length;A<D;A++)S[A]=0}function g(S){p(S,0)}function p(S,A){let D=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;D[S]=1,L[S]===0&&(i.enableVertexAttribArray(S),L[S]=1),U[S]!==A&&(i.vertexAttribDivisor(S,A),U[S]=A)}function y(){let S=r.newAttributes,A=r.enabledAttributes;for(let D=0,L=A.length;D<L;D++)A[D]!==S[D]&&(i.disableVertexAttribArray(D),A[D]=0)}function v(S,A,D,L,U,k,F){F===!0?i.vertexAttribIPointer(S,A,D,U,k):i.vertexAttribPointer(S,A,D,L,U,k)}function b(S,A,D,L){x();let U=L.attributes,k=D.getAttributes(),F=A.defaultAttributeValues;for(let B in k){let O=k[B];if(O.location>=0){let $=U[B];if($===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){let et=$.normalized,ut=$.itemSize,ht=t.get($);if(ht===void 0)continue;let Dt=ht.buffer,Nt=ht.type,Ht=ht.bytesPerElement,it=Nt===i.INT||Nt===i.UNSIGNED_INT||$.gpuType===Yl;if($.isInterleavedBufferAttribute){let rt=$.data,At=rt.stride,Kt=$.offset;if(rt.isInstancedInterleavedBuffer){for(let Et=0;Et<O.locationSize;Et++)p(O.location+Et,rt.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Et=0;Et<O.locationSize;Et++)g(O.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let Et=0;Et<O.locationSize;Et++)v(O.location+Et,ut/O.locationSize,Nt,et,At*Ht,(Kt+ut/O.locationSize*Et)*Ht,it)}else{if($.isInstancedBufferAttribute){for(let rt=0;rt<O.locationSize;rt++)p(O.location+rt,$.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let rt=0;rt<O.locationSize;rt++)g(O.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let rt=0;rt<O.locationSize;rt++)v(O.location+rt,ut/O.locationSize,Nt,et,ut*Ht,ut/O.locationSize*rt*Ht,it)}}else if(F!==void 0){let et=F[B];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(O.location,et);break;case 3:i.vertexAttrib3fv(O.location,et);break;case 4:i.vertexAttrib4fv(O.location,et);break;default:i.vertexAttrib1fv(O.location,et)}}}}y()}function T(){R();for(let S in n){let A=n[S];for(let D in A){let L=A[D];for(let U in L)u(L[U].object),delete L[U];delete A[D]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let A=n[S.id];for(let D in A){let L=A[D];for(let U in L)u(L[U].object),delete L[U];delete A[D]}delete n[S.id]}function _(S){for(let A in n){let D=n[A];if(D[S.id]===void 0)continue;let L=D[S.id];for(let U in L)u(L[U].object),delete L[U];delete D[S.id]}}function R(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Mg(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let R=_===Hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==pi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==mi&&!R)}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:T,maxSamples:E}}function Sg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new bi,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,v=y*4,b=p.clippingState||null;l.value=b,b=u(m,d,v,f);for(let T=0;T!==v;++T)b[T]=e[T];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,b=f;v!==x;++v,b+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Tg(i){let t=new WeakMap;function e(o,a){return a===Wl?o.mapping=ks:a===Xl&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wl||a===Xl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Dr(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Yr=4,Vd=[.125,.215,.35,.446,.526,.582],qs=20,fu=new oa,Gd=new ce,du=null,pu=0,mu=0,gu=!1,Xs=(1+Math.sqrt(5))/2,qr=1/Xs,Hd=[new N(-Xs,qr,0),new N(Xs,qr,0),new N(-qr,0,Xs),new N(qr,0,Xs),new N(0,Xs,-qr),new N(0,Xs,qr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],wg=new N,Jr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=wg}=r;du=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(du,pu,mu),this._renderer.xr.enabled=gu,t.scissorTest=!1,Ic(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ks||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),du=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Hr,format:jn,colorSpace:Us,depthBuffer:!1},s=Wd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ag(r)),this._blurMaterial=Eg(r,t,e)}return s}_compileMaterial(t){let e=new rn(this._lodPlanes[0],t);this._renderer.compile(e,fu)}_sceneToCubeUV(t,e,n,s,r){let l=new ln(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Gd),h.toneMapping=Ki,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new se({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new rn(new An,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(Gd),p=!0);for(let v=0;v<6;v++){let b=v%3;b===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):b===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let T=this._cubeSize;Ic(s,b*T,v>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ks||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new rn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ic(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,fu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hd[(s-r-1)%Hd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new rn(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*qs-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):qs;g>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qs}`);let p=[],y=0;for(let _=0;_<qs;++_){let R=_/x,M=Math.exp(-R*R/2);p.push(M),_===0?y+=M:_<g&&(y+=2*M)}for(let _=0;_<p.length;_++)p[_]=p[_]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let b=this._sizeLods[s],T=3*b*(s>v-Yr?s-v+Yr:0),E=4*(this._cubeSize-b);Ic(e,T,E,3*b,2*b),l.setRenderTarget(e),l.render(h,fu)}};function Ag(i){let t=[],e=[],n=[],s=i,r=i-Yr+1+Vd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Yr?l=Vd[o-i+Yr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),v=new Float32Array(g*m*f),b=new Float32Array(p*m*f);for(let E=0;E<f;E++){let _=E%3*2/3-1,R=E>2?0:-1,M=[_,R,0,_+2/3,R,0,_+2/3,R+1,0,_,R,0,_+2/3,R+1,0,_,R+1,0];y.set(M,x*m*E),v.set(d,g*m*E);let S=[E,E,E,E,E,E];b.set(S,p*m*E)}let T=new ke;T.setAttribute("position",new cn(y,x)),T.setAttribute("uv",new cn(v,g)),T.setAttribute("faceIndex",new cn(b,p)),t.push(T),s>Yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wd(i,t,e){let n=new Jn(i,t,e);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ic(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Eg(i,t,e){let n=new Float32Array(qs),s=new N(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Au(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Xd(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Au(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function qd(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Au(){return`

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
	`}function Rg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wl||l===Xl,u=l===ks||l===Vs;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Jr(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Jr(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Cg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ig(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,b=y.length;v<b;v+=3){let T=y[v+0],E=y[v+1],_=y[v+2];d.push(T,E,E,_,_,T)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let T=v+0,E=v+1,_=v+2;d.push(T,E,E,_,_,T)}}else return;let g=new(ou(d)?Uo:Do)(d,1);g.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Pg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function u(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function h(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Lg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dg(i,t,e){let n=new WeakMap,s=new Ye;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let M=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let b=a.attributes.position.count*v,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*T*4*h),_=new Po(E,b,T,h);_.type=mi,_.needsUpdate=!0;let R=v*4;for(let S=0;S<h;S++){let A=g[S],D=p[S],L=y[S],U=b*T*4*S;for(let k=0;k<A.count;k++){let F=k*R;f===!0&&(s.fromBufferAttribute(A,k),E[U+F+0]=s.x,E[U+F+1]=s.y,E[U+F+2]=s.z,E[U+F+3]=0),m===!0&&(s.fromBufferAttribute(D,k),E[U+F+4]=s.x,E[U+F+5]=s.y,E[U+F+6]=s.z,E[U+F+7]=0),x===!0&&(s.fromBufferAttribute(L,k),E[U+F+8]=s.x,E[U+F+9]=s.y,E[U+F+10]=s.z,E[U+F+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new _t(b,T)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ug(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var u0=new bn,Yd=new Go(1,1),f0=new Po,d0=new xl,p0=new Fo,Zd=[],Jd=[],$d=new Float32Array(16),Kd=new Float32Array(9),jd=new Float32Array(4);function $r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zd[s];if(r===void 0&&(r=new Float32Array(s),Zd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dc(i,t){let e=Jd[t];e===void 0&&(e=new Int32Array(t),Jd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;jd.set(n),i.uniformMatrix2fv(this.addr,!1,jd),nn(e,n)}}function kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Kd.set(n),i.uniformMatrix3fv(this.addr,!1,Kd),nn(e,n)}}function Vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;$d.set(n),i.uniformMatrix4fv(this.addr,!1,$d),nn(e,n)}}function Gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yd.compareFunction=su,r=Yd):r=u0,e.setTexture2D(t||r,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||d0,s)}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||p0,s)}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||f0,s)}function t3(i){switch(i){case 5126:return Ng;case 35664:return Fg;case 35665:return Bg;case 35666:return Og;case 35674:return zg;case 35675:return kg;case 35676:return Vg;case 5124:case 35670:return Gg;case 35667:case 35671:return Hg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Qg}}function e3(i,t){i.uniform1fv(this.addr,t)}function n3(i,t){let e=$r(t,this.size,2);i.uniform2fv(this.addr,e)}function i3(i,t){let e=$r(t,this.size,3);i.uniform3fv(this.addr,e)}function s3(i,t){let e=$r(t,this.size,4);i.uniform4fv(this.addr,e)}function r3(i,t){let e=$r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function o3(i,t){let e=$r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function a3(i,t){let e=$r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l3(i,t){i.uniform1iv(this.addr,t)}function c3(i,t){i.uniform2iv(this.addr,t)}function h3(i,t){i.uniform3iv(this.addr,t)}function u3(i,t){i.uniform4iv(this.addr,t)}function f3(i,t){i.uniform1uiv(this.addr,t)}function d3(i,t){i.uniform2uiv(this.addr,t)}function p3(i,t){i.uniform3uiv(this.addr,t)}function m3(i,t){i.uniform4uiv(this.addr,t)}function g3(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||u0,r[o])}function x3(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||d0,r[o])}function _3(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||p0,r[o])}function y3(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||f0,r[o])}function v3(i){switch(i){case 5126:return e3;case 35664:return n3;case 35665:return i3;case 35666:return s3;case 35674:return r3;case 35675:return o3;case 35676:return a3;case 5124:case 35670:return l3;case 35667:case 35671:return c3;case 35668:case 35672:return h3;case 35669:case 35673:return u3;case 5125:return f3;case 36294:return d3;case 36295:return p3;case 36296:return m3;case 35678:case 36198:case 36298:case 36306:case 35682:return g3;case 35679:case 36299:case 36307:return x3;case 35680:case 36300:case 36308:case 36293:return _3;case 36289:case 36303:case 36311:case 36292:return y3}}var _u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=t3(e.type)}},yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v3(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},xu=/(\w+)(\])?(\[|\.)?/g;function Qd(i,t){i.seq.push(t),i.map[t.id]=t}function M3(i,t,e){let n=i.name,s=n.length;for(xu.lastIndex=0;;){let r=xu.exec(n),o=xu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qd(e,c===void 0?new _u(a,i,t):new yu(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new vu(a),Qd(e,h)),e=h}}}var Zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);M3(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function t0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var b3=37297,S3=0;function T3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var e0=new de;function w3(i){Ae._getMatrix(e0,Ae.workingColorSpace,i);let t=`mat3( ${e0.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Ro:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function n0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+T3(i.getShaderSource(t),a)}else return r}function A3(i,t){let e=w3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function E3(i,t){let e;switch(t){case dd:e="Linear";break;case pd:e="Reinhard";break;case md:e="Cineon";break;case gd:e="ACESFilmic";break;case _d:e="AgX";break;case yd:e="Neutral";break;case xd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pc=new N;function R3(){Ae.getLuminanceCoefficients(Pc);let i=Pc.x.toFixed(4),t=Pc.y.toFixed(4),e=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function I3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function P3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ma(i){return i!==""}function i0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function s0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(i){return i.replace(L3,U3)}var D3=new Map;function U3(i,t){let e=_e[t];if(e===void 0){let n=D3.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mu(e)}var N3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r0(i){return i.replace(N3,F3)}function F3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function o0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function B3(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ri&&(t="SHADOWMAP_TYPE_VSM"),t}function O3(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case Vs:t="ENVMAP_TYPE_CUBE";break;case ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z3(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vs&&(t="ENVMAP_MODE_REFRACTION"),t}function k3(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hl:t="ENVMAP_BLENDING_MULTIPLY";break;case ud:t="ENVMAP_BLENDING_MIX";break;case fd:t="ENVMAP_BLENDING_ADD";break}return t}function V3(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function G3(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=B3(e),c=O3(e),u=z3(e),h=k3(e),d=V3(e),f=C3(e),m=I3(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ma).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ma).join(`
`),p.length>0&&(p+=`
`)):(g=[o0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),p=[o0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?_e.tonemapping_pars_fragment:"",e.toneMapping!==Ki?E3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,A3("linearToOutputTexel",e.outputColorSpace),R3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),o=Mu(o),o=i0(o,e),o=s0(o,e),a=Mu(a),a=i0(a,e),a=s0(a,e),o=r0(o),a=r0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,b=y+p+a,T=t0(s,s.VERTEX_SHADER,v),E=t0(s,s.FRAGMENT_SHADER,b);s.attachShader(x,T),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function _(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(E)||"",k=D.trim(),F=L.trim(),B=U.trim(),O=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,E);else{let et=n0(s,T,"vertex"),ut=n0(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+et+`
`+ut)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||B==="")&&($=!1);$&&(A.diagnostics={runnable:O,programLog:k,vertexShader:{log:F,prefix:g},fragmentShader:{log:B,prefix:p}})}s.deleteShader(T),s.deleteShader(E),R=new Zr(s,x),M=P3(s,x)}let R;this.getUniforms=function(){return R===void 0&&_(this),R};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,b3)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S3++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var H3=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Su(t),e.set(t,n)),n}},Su=class{constructor(t){this.id=H3++,this.code=t,this.usedTimes=0}};function W3(i,t,e,n,s,r,o){let a=new Lo,l=new bu,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,A,D,L){let U=D.fog,k=L.geometry,F=M.isMeshStandardMaterial?D.environment:null,B=(M.isMeshStandardMaterial?e:t).get(M.envMap||F),O=B&&B.mapping===ca?B.image.height:null,$=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ut=et!==void 0?et.length:0,ht=0;k.morphAttributes.position!==void 0&&(ht=1),k.morphAttributes.normal!==void 0&&(ht=2),k.morphAttributes.color!==void 0&&(ht=3);let Dt,Nt,Ht,it;if($){let Ce=Ci[$];Dt=Ce.vertexShader,Nt=Ce.fragmentShader}else Dt=M.vertexShader,Nt=M.fragmentShader,l.update(M),Ht=l.getVertexShaderID(M),it=l.getFragmentShaderID(M);let rt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Kt=L.isInstancedMesh===!0,Et=L.isBatchedMesh===!0,jt=!!M.map,Oe=!!M.matcap,P=!!B,X=!!M.aoMap,nt=!!M.lightMap,H=!!M.bumpMap,J=!!M.normalMap,Rt=!!M.displacementMap,ct=!!M.emissiveMap,Y=!!M.metalnessMap,zt=!!M.roughnessMap,vt=M.anisotropy>0,I=M.clearcoat>0,w=M.dispersion>0,V=M.iridescence>0,Z=M.sheen>0,st=M.transmission>0,Q=vt&&!!M.anisotropyMap,Ot=I&&!!M.clearcoatMap,Mt=I&&!!M.clearcoatNormalMap,kt=I&&!!M.clearcoatRoughnessMap,Wt=V&&!!M.iridescenceMap,mt=V&&!!M.iridescenceThicknessMap,It=Z&&!!M.sheenColorMap,ne=Z&&!!M.sheenRoughnessMap,Xt=!!M.specularMap,Pt=!!M.specularColorMap,me=!!M.specularIntensityMap,z=st&&!!M.transmissionMap,xt=st&&!!M.thicknessMap,bt=!!M.gradientMap,Ft=!!M.alphaMap,dt=M.alphaTest>0,at=!!M.alphaHash,Gt=!!M.extensions,fe=Ki;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Ve={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:Dt,fragmentShader:Nt,defines:M.defines,customVertexShaderID:Ht,customFragmentShaderID:it,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Et,batchingColor:Et&&L._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&L.instanceColor!==null,instancingMorph:Kt&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Us,alphaToCoverage:!!M.alphaToCoverage,map:jt,matcap:Oe,envMap:P,envMapMode:P&&B.mapping,envMapCubeUVHeight:O,aoMap:X,lightMap:nt,bumpMap:H,normalMap:J,displacementMap:d&&Rt,emissiveMap:ct,normalMapObjectSpace:J&&M.normalMapType===Sd,normalMapTangentSpace:J&&M.normalMapType===Rc,metalnessMap:Y,roughnessMap:zt,anisotropy:vt,anisotropyMap:Q,clearcoat:I,clearcoatMap:Ot,clearcoatNormalMap:Mt,clearcoatRoughnessMap:kt,dispersion:w,iridescence:V,iridescenceMap:Wt,iridescenceThicknessMap:mt,sheen:Z,sheenColorMap:It,sheenRoughnessMap:ne,specularMap:Xt,specularColorMap:Pt,specularIntensityMap:me,transmission:st,transmissionMap:z,thicknessMap:xt,gradientMap:bt,opaque:M.transparent===!1&&M.blending===Ls&&M.alphaToCoverage===!1,alphaMap:Ft,alphaTest:dt,alphaHash:at,combine:M.combine,mapUv:jt&&x(M.map.channel),aoMapUv:X&&x(M.aoMap.channel),lightMapUv:nt&&x(M.lightMap.channel),bumpMapUv:H&&x(M.bumpMap.channel),normalMapUv:J&&x(M.normalMap.channel),displacementMapUv:Rt&&x(M.displacementMap.channel),emissiveMapUv:ct&&x(M.emissiveMap.channel),metalnessMapUv:Y&&x(M.metalnessMap.channel),roughnessMapUv:zt&&x(M.roughnessMap.channel),anisotropyMapUv:Q&&x(M.anisotropyMap.channel),clearcoatMapUv:Ot&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:It&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ne&&x(M.sheenRoughnessMap.channel),specularMapUv:Xt&&x(M.specularMap.channel),specularColorMapUv:Pt&&x(M.specularColorMap.channel),specularIntensityMapUv:me&&x(M.specularIntensityMap.channel),transmissionMapUv:z&&x(M.transmissionMap.channel),thicknessMapUv:xt&&x(M.thicknessMap.channel),alphaMapUv:Ft&&x(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(J||vt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(jt||Ft),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:At,skinning:L.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:ht,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:jt&&M.map.isVideoTexture===!0&&Ae.getTransfer(M.map.colorSpace)===Le,decodeVideoTextureEmissive:ct&&M.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(M.emissiveMap.colorSpace)===Le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Je,flipSided:M.side===hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Gt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&M.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)S.push(A),S.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(y(S,M),v(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function b(M){let S=m[M.type],A;if(S){let D=Ci[S];A=Ud.clone(D.uniforms)}else A=M.uniforms;return A}function T(M,S){let A;for(let D=0,L=u.length;D<L;D++){let U=u[D];if(U.cacheKey===S){A=U,++A.usedTimes;break}}return A===void 0&&(A=new G3(i,S,M,r),u.push(A)),A}function E(M){if(--M.usedTimes===0){let S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function _(M){l.remove(M)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:T,releaseProgram:E,releaseShaderCache:_,programs:u,dispose:R}}function X3(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function q3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function a0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function l0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,m,x,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),t++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||q3),n.length>1&&n.sort(d||a0),s.length>1&&s.sort(d||a0)}function u(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Y3(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new l0,i.set(n,[o])):s>=r.length?(o=new l0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Z3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ce};break;case"SpotLight":e={position:new N,direction:new N,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function J3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $3=0;function K3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function j3(i){let t=new Z3,e=J3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new Ie,o=new Ie;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,v=0,b=0,T=0,E=0,_=0;c.sort(K3);for(let M=0,S=c.length;M<S;M++){let A=c[M],D=A.color,L=A.intensity,U=A.distance,k=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=D.r*L,h+=D.g*L,d+=D.b*L;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],L);_++}else if(A.isDirectionalLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,O=e.get(A);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=A.shadow.matrix,y++}n.directional[f]=F,f++}else if(A.isSpotLight){let F=t.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(D).multiplyScalar(L),F.distance=U,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[x]=F;let B=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,B.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[x]=B.matrix,A.castShadow){let O=e.get(A);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=k,b++}x++}else if(A.isRectAreaLight){let F=t.get(A);F.color.copy(D).multiplyScalar(L),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=F,g++}else if(A.isPointLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let B=A.shadow,O=e.get(A);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,O.shadowCameraNear=B.camera.near,O.shadowCameraFar=B.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=A.shadow.matrix,v++}n.point[m]=F,m++}else if(A.isHemisphereLight){let F=t.get(A);F.skyColor.copy(A.color).multiplyScalar(L),F.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[p]=F,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==b||R.numSpotMaps!==T||R.numLightProbes!==_)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=_,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=b,R.numSpotMaps=T,R.numLightProbes=_,n.version=$3++)}function l(c,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),h++}else if(v.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function c0(i){let t=new j3(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Q3(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new c0(i),t.set(s,[a])):r>=o.length?(a=new c0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`;function nx(i,t,e){let n=new Or,s=new _t,r=new _t,o=new Ye,a=new Tl({depthPacking:bd}),l=new wl,c={},u=e.maxTextureSize,h={[Xi]:hn,[hn]:Xi,[Je]:Je},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ke;m.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rn(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yh;let p=this.type;this.render=function(E,_,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending($i),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=p!==Ri&&this.type===Ri,U=p===Ri&&this.type!==Ri;for(let k=0,F=E.length;k<F;k++){let B=E[k],O=B.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let $=O.getFrameExtents();if(s.multiply($),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,O.mapSize.y=r.y)),O.map===null||L===!0||U===!0){let ut=this.type!==Ri?{minFilter:wn,magFilter:wn}:{};O.map!==null&&O.map.dispose(),O.map=new Jn(s.x,s.y,ut),O.map.texture.name=B.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let et=O.getViewportCount();for(let ut=0;ut<et;ut++){let ht=O.getViewport(ut);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),D.viewport(o),O.updateMatrices(B,ut),n=O.getFrustum(),b(_,R,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===Ri&&y(O,R),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,S,A)};function y(E,_){let R=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Jn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,R,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,R,f,x,null)}function v(E,_,R,M){let S=null,A=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)S=A;else if(S=R.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=S.uuid,L=_.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let k=U[L];k===void 0&&(k=S.clone(),U[L]=k,_.addEventListener("dispose",T)),S=k}if(S.visible=_.visible,S.wireframe=_.wireframe,M===Ri?S.side=_.shadowSide!==null?_.shadowSide:_.side:S.side=_.shadowSide!==null?_.shadowSide:h[_.side],S.alphaMap=_.alphaMap,S.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,S.map=_.map,S.clipShadows=_.clipShadows,S.clippingPlanes=_.clippingPlanes,S.clipIntersection=_.clipIntersection,S.displacementMap=_.displacementMap,S.displacementScale=_.displacementScale,S.displacementBias=_.displacementBias,S.wireframeLinewidth=_.wireframeLinewidth,S.linewidth=_.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=i.properties.get(S);D.light=R}return S}function b(E,_,R,M,S){if(E.visible===!1)return;if(E.layers.test(_.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Ri)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let L=t.update(E),U=E.material;if(Array.isArray(U)){let k=L.groups;for(let F=0,B=k.length;F<B;F++){let O=k[F],$=U[O.materialIndex];if($&&$.visible){let et=v(E,$,M,S);E.onBeforeShadow(i,E,_,R,L,et,O),i.renderBufferDirect(R,null,L,et,E,O),E.onAfterShadow(i,E,_,R,L,et,O)}}}else if(U.visible){let k=v(E,U,M,S);E.onBeforeShadow(i,E,_,R,L,k,null),i.renderBufferDirect(R,null,L,k,E,null),E.onAfterShadow(i,E,_,R,L,k,null)}}let D=E.children;for(let L=0,U=D.length;L<U;L++)b(D[L],_,R,M,S)}function T(E){E.target.removeEventListener("dispose",T);for(let R in c){let M=c[R],S=E.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var ix={[Fl]:Bl,[Ol]:Vl,[zl]:Gl,[Ds]:kl,[Bl]:Fl,[Vl]:Ol,[Gl]:zl,[kl]:Ds};function sx(i,t){function e(){let z=!1,xt=new Ye,bt=null,Ft=new Ye(0,0,0,0);return{setMask:function(dt){bt!==dt&&!z&&(i.colorMask(dt,dt,dt,dt),bt=dt)},setLocked:function(dt){z=dt},setClear:function(dt,at,Gt,fe,Ve){Ve===!0&&(dt*=fe,at*=fe,Gt*=fe),xt.set(dt,at,Gt,fe),Ft.equals(xt)===!1&&(i.clearColor(dt,at,Gt,fe),Ft.copy(xt))},reset:function(){z=!1,bt=null,Ft.set(-1,0,0,0)}}}function n(){let z=!1,xt=!1,bt=null,Ft=null,dt=null;return{setReversed:function(at){if(xt!==at){let Gt=t.get("EXT_clip_control");at?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),xt=at;let fe=dt;dt=null,this.setClear(fe)}},getReversed:function(){return xt},setTest:function(at){at?rt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(at){bt!==at&&!z&&(i.depthMask(at),bt=at)},setFunc:function(at){if(xt&&(at=ix[at]),Ft!==at){switch(at){case Fl:i.depthFunc(i.NEVER);break;case Bl:i.depthFunc(i.ALWAYS);break;case Ol:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case zl:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case Vl:i.depthFunc(i.GREATER);break;case Gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=at}},setLocked:function(at){z=at},setClear:function(at){dt!==at&&(xt&&(at=1-at),i.clearDepth(at),dt=at)},reset:function(){z=!1,bt=null,Ft=null,dt=null,xt=!1}}}function s(){let z=!1,xt=null,bt=null,Ft=null,dt=null,at=null,Gt=null,fe=null,Ve=null;return{setTest:function(Ce){z||(Ce?rt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Ce){xt!==Ce&&!z&&(i.stencilMask(Ce),xt=Ce)},setFunc:function(Ce,Fi,Mi){(bt!==Ce||Ft!==Fi||dt!==Mi)&&(i.stencilFunc(Ce,Fi,Mi),bt=Ce,Ft=Fi,dt=Mi)},setOp:function(Ce,Fi,Mi){(at!==Ce||Gt!==Fi||fe!==Mi)&&(i.stencilOp(Ce,Fi,Mi),at=Ce,Gt=Fi,fe=Mi)},setLocked:function(Ce){z=Ce},setClear:function(Ce){Ve!==Ce&&(i.clearStencil(Ce),Ve=Ce)},reset:function(){z=!1,xt=null,bt=null,Ft=null,dt=null,at=null,Gt=null,fe=null,Ve=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,v=null,b=null,T=null,E=null,_=new ce(0,0,0),R=0,M=!1,S=null,A=null,D=null,L=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,B=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=B>=2);let $=null,et={},ut=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),Dt=new Ye().fromArray(ut),Nt=new Ye().fromArray(ht);function Ht(z,xt,bt,Ft){let dt=new Uint8Array(4),at=i.createTexture();i.bindTexture(z,at),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<bt;Gt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(xt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return at}let it={};it[i.TEXTURE_2D]=Ht(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=Ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=Ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=Ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Ds),H(!1),J(qh),rt(i.CULL_FACE),X($i);function rt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function At(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Kt(z,xt){return h[z]!==xt?(i.bindFramebuffer(z,xt),h[z]=xt,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=xt),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function Et(z,xt){let bt=f,Ft=!1;if(z){bt=d.get(xt),bt===void 0&&(bt=[],d.set(xt,bt));let dt=z.textures;if(bt.length!==dt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Gt=dt.length;at<Gt;at++)bt[at]=i.COLOR_ATTACHMENT0+at;bt.length=dt.length,Ft=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(bt)}function jt(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let Oe={[us]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};Oe[$f]=i.MIN,Oe[Kf]=i.MAX;let P={[jf]:i.ZERO,[Qf]:i.ONE,[td]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[od]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[ed]:i.ONE_MINUS_SRC_COLOR,[hl]:i.ONE_MINUS_SRC_ALPHA,[rd]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[ad]:i.CONSTANT_COLOR,[ld]:i.ONE_MINUS_CONSTANT_COLOR,[cd]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function X(z,xt,bt,Ft,dt,at,Gt,fe,Ve,Ce){if(z===$i){x===!0&&(At(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),z!==Yf){if(z!==g||Ce!==M){if((p!==us||b!==us)&&(i.blendEquation(i.FUNC_ADD),p=us,b=us),Ce)switch(z){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case la:i.blendFunc(i.ONE,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case la:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,v=null,T=null,E=null,_.set(0,0,0),R=0,g=z,M=Ce}return}dt=dt||xt,at=at||bt,Gt=Gt||Ft,(xt!==p||dt!==b)&&(i.blendEquationSeparate(Oe[xt],Oe[dt]),p=xt,b=dt),(bt!==y||Ft!==v||at!==T||Gt!==E)&&(i.blendFuncSeparate(P[bt],P[Ft],P[at],P[Gt]),y=bt,v=Ft,T=at,E=Gt),(fe.equals(_)===!1||Ve!==R)&&(i.blendColor(fe.r,fe.g,fe.b,Ve),_.copy(fe),R=Ve),g=z,M=!1}function nt(z,xt){z.side===Je?At(i.CULL_FACE):rt(i.CULL_FACE);let bt=z.side===hn;xt&&(bt=!bt),H(bt),z.blending===Ls&&z.transparent===!1?X($i):X(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ft=z.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ct(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function H(z){S!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),S=z)}function J(z){z!==Wf?(rt(i.CULL_FACE),z!==A&&(z===qh?i.cullFace(i.BACK):z===Xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),A=z}function Rt(z){z!==D&&(F&&i.lineWidth(z),D=z)}function ct(z,xt,bt){z?(rt(i.POLYGON_OFFSET_FILL),(L!==xt||U!==bt)&&(i.polygonOffset(xt,bt),L=xt,U=bt)):At(i.POLYGON_OFFSET_FILL)}function Y(z){z?rt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function zt(z){z===void 0&&(z=i.TEXTURE0+k-1),$!==z&&(i.activeTexture(z),$=z)}function vt(z,xt,bt){bt===void 0&&($===null?bt=i.TEXTURE0+k-1:bt=$);let Ft=et[bt];Ft===void 0&&(Ft={type:void 0,texture:void 0},et[bt]=Ft),(Ft.type!==z||Ft.texture!==xt)&&($!==bt&&(i.activeTexture(bt),$=bt),i.bindTexture(z,xt||it[z]),Ft.type=z,Ft.texture=xt)}function I(){let z=et[$];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function kt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Wt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(z){Dt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Dt.copy(z))}function ne(z){Nt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Nt.copy(z))}function Xt(z,xt){let bt=c.get(xt);bt===void 0&&(bt=new WeakMap,c.set(xt,bt));let Ft=bt.get(z);Ft===void 0&&(Ft=i.getUniformBlockIndex(xt,z.name),bt.set(z,Ft))}function Pt(z,xt){let Ft=c.get(xt).get(z);l.get(xt)!==Ft&&(i.uniformBlockBinding(xt,Ft,z.__bindingPointIndex),l.set(xt,Ft))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},$=null,et={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,v=null,b=null,T=null,E=null,_=new ce(0,0,0),R=0,M=!1,S=null,A=null,D=null,L=null,U=null,Dt.set(0,0,i.canvas.width,i.canvas.height),Nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:At,bindFramebuffer:Kt,drawBuffers:Et,useProgram:jt,setBlending:X,setMaterial:nt,setFlipSided:H,setCullFace:J,setLineWidth:Rt,setPolygonOffset:ct,setScissorTest:Y,activeTexture:zt,bindTexture:vt,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:Wt,texImage3D:mt,updateUBOMapping:Xt,uniformBlockBinding:Pt,texStorage2D:Mt,texStorage3D:kt,texSubImage2D:Z,texSubImage3D:st,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ot,scissor:It,viewport:ne,reset:me}}function rx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return f?new OffscreenCanvas(I,w):Io("canvas")}function x(I,w,V){let Z=1,st=vt(I);if((st.width>V||st.height>V)&&(Z=V/Math.max(st.width,st.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(Z*st.width),Ot=Math.floor(Z*st.height);h===void 0&&(h=m(Q,Ot));let Mt=w?m(Q,Ot):h;return Mt.width=Q,Mt.height=Ot,Mt.getContext("2d").drawImage(I,0,0,Q,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Q+"x"+Ot+")."),Mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,w,V,Z,st=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=w;if(w===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),w===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),w===i.RGBA){let Ot=st?Ro:Ae.getTransfer(Z);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Ot===Le?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function b(I,w){let V;return I?w===null||w===ms||w===Wr?V=i.DEPTH24_STENCIL8:w===mi?V=i.DEPTH32F_STENCIL8:w===Gr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ms||w===Wr?V=i.DEPTH_COMPONENT24:w===mi?V=i.DEPTH_COMPONENT32F:w===Gr&&(V=i.DEPTH_COMPONENT16),V}function T(I,w){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==wn&&I.minFilter!==ui?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function E(I){let w=I.target;w.removeEventListener("dispose",E),R(w),w.isVideoTexture&&u.delete(w)}function _(I){let w=I.target;w.removeEventListener("dispose",_),S(w)}function R(I){let w=n.get(I);if(w.__webglInit===void 0)return;let V=I.source,Z=d.get(V);if(Z){let st=Z[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&M(I),Object.keys(Z).length===0&&d.delete(V)}n.remove(I)}function M(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let V=I.source,Z=d.get(V);delete Z[w.__cacheKey],o.memory.textures--}function S(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let st=0;st<w.__webglFramebuffer[Z].length;st++)i.deleteFramebuffer(w.__webglFramebuffer[Z][st]);else i.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[Z]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=I.textures;for(let Z=0,st=V.length;Z<st;Z++){let Q=n.get(V[Z]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(V[Z])}n.remove(I)}let A=0;function D(){A=0}function L(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function U(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function k(I,w){let V=n.get(I);if(I.isVideoTexture&&Y(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(V,I,w);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function F(I,w){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){it(V,I,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function B(I,w){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){it(V,I,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function O(I,w){let V=n.get(I);if(I.version>0&&V.__version!==I.version){rt(V,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let $={[Zn]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[ul]:i.MIRRORED_REPEAT},et={[wn]:i.NEAREST,[vd]:i.NEAREST_MIPMAP_NEAREST,[ha]:i.NEAREST_MIPMAP_LINEAR,[ui]:i.LINEAR,[ql]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},ut={[Td]:i.NEVER,[Id]:i.ALWAYS,[wd]:i.LESS,[su]:i.LEQUAL,[Ad]:i.EQUAL,[Cd]:i.GEQUAL,[Ed]:i.GREATER,[Rd]:i.NOTEQUAL};function ht(I,w){if(w.type===mi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ui||w.magFilter===ql||w.magFilter===ha||w.magFilter===ps||w.minFilter===ui||w.minFilter===ql||w.minFilter===ha||w.minFilter===ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,$[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,$[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,$[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,et[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,et[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ut[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===wn||w.minFilter!==ha&&w.minFilter!==ps||w.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Dt(I,w){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",E));let Z=w.source,st=d.get(Z);st===void 0&&(st={},d.set(Z,st));let Q=U(w);if(Q!==I.__cacheKey){st[Q]===void 0&&(st[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),st[Q].usedTimes++;let Ot=st[I.__cacheKey];Ot!==void 0&&(st[I.__cacheKey].usedTimes--,Ot.usedTimes===0&&M(w)),I.__cacheKey=Q,I.__webglTexture=st[Q].texture}return V}function Nt(I,w,V){return Math.floor(Math.floor(I/V)/w)}function Ht(I,w,V,Z){let Q=I.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,V,Z,w.data);else{Q.sort((mt,It)=>mt.start-It.start);let Ot=0;for(let mt=1;mt<Q.length;mt++){let It=Q[Ot],ne=Q[mt],Xt=It.start+It.count,Pt=Nt(ne.start,w.width,4),me=Nt(It.start,w.width,4);ne.start<=Xt+1&&Pt===me&&Nt(ne.start+ne.count-1,w.width,4)===Pt?It.count=Math.max(It.count,ne.start+ne.count-It.start):(++Ot,Q[Ot]=ne)}Q.length=Ot+1;let Mt=i.getParameter(i.UNPACK_ROW_LENGTH),kt=i.getParameter(i.UNPACK_SKIP_PIXELS),Wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let mt=0,It=Q.length;mt<It;mt++){let ne=Q[mt],Xt=Math.floor(ne.start/4),Pt=Math.ceil(ne.count/4),me=Xt%w.width,z=Math.floor(Xt/w.width),xt=Pt,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,me),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,me,z,xt,bt,V,Z,w.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Wt)}}function it(I,w,V){let Z=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=i.TEXTURE_3D);let st=Dt(I,w),Q=w.source;e.bindTexture(Z,I.__webglTexture,i.TEXTURE0+V);let Ot=n.get(Q);if(Q.version!==Ot.__version||st===!0){e.activeTexture(i.TEXTURE0+V);let Mt=Ae.getPrimaries(Ae.workingColorSpace),kt=w.colorSpace===ji?null:Ae.getPrimaries(w.colorSpace),Wt=w.colorSpace===ji||Mt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let mt=x(w.image,!1,s.maxTextureSize);mt=zt(w,mt);let It=r.convert(w.format,w.colorSpace),ne=r.convert(w.type),Xt=v(w.internalFormat,It,ne,w.colorSpace,w.isVideoTexture);ht(Z,w);let Pt,me=w.mipmaps,z=w.isVideoTexture!==!0,xt=Ot.__version===void 0||st===!0,bt=Q.dataReady,Ft=T(w,mt);if(w.isDepthTexture)Xt=b(w.format===Xr,w.type),xt&&(z?e.texStorage2D(i.TEXTURE_2D,1,Xt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,Xt,mt.width,mt.height,0,It,ne,null));else if(w.isDataTexture)if(me.length>0){z&&xt&&e.texStorage2D(i.TEXTURE_2D,Ft,Xt,me[0].width,me[0].height);for(let dt=0,at=me.length;dt<at;dt++)Pt=me[dt],z?bt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Pt.width,Pt.height,It,ne,Pt.data):e.texImage2D(i.TEXTURE_2D,dt,Xt,Pt.width,Pt.height,0,It,ne,Pt.data);w.generateMipmaps=!1}else z?(xt&&e.texStorage2D(i.TEXTURE_2D,Ft,Xt,mt.width,mt.height),bt&&Ht(w,mt,It,ne)):e.texImage2D(i.TEXTURE_2D,0,Xt,mt.width,mt.height,0,It,ne,mt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){z&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Xt,me[0].width,me[0].height,mt.depth);for(let dt=0,at=me.length;dt<at;dt++)if(Pt=me[dt],w.format!==jn)if(It!==null)if(z){if(bt)if(w.layerUpdates.size>0){let Gt=uu(Pt.width,Pt.height,w.format,w.type);for(let fe of w.layerUpdates){let Ve=Pt.data.subarray(fe*Gt/Pt.data.BYTES_PER_ELEMENT,(fe+1)*Gt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,fe,Pt.width,Pt.height,1,It,Ve)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Pt.width,Pt.height,mt.depth,It,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Xt,Pt.width,Pt.height,mt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Pt.width,Pt.height,mt.depth,It,ne,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Xt,Pt.width,Pt.height,mt.depth,0,It,ne,Pt.data)}else{z&&xt&&e.texStorage2D(i.TEXTURE_2D,Ft,Xt,me[0].width,me[0].height);for(let dt=0,at=me.length;dt<at;dt++)Pt=me[dt],w.format!==jn?It!==null?z?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Pt.width,Pt.height,It,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Xt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?bt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Pt.width,Pt.height,It,ne,Pt.data):e.texImage2D(i.TEXTURE_2D,dt,Xt,Pt.width,Pt.height,0,It,ne,Pt.data)}else if(w.isDataArrayTexture)if(z){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Xt,mt.width,mt.height,mt.depth),bt)if(w.layerUpdates.size>0){let dt=uu(mt.width,mt.height,w.format,w.type);for(let at of w.layerUpdates){let Gt=mt.data.subarray(at*dt/mt.data.BYTES_PER_ELEMENT,(at+1)*dt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,mt.width,mt.height,1,It,ne,Gt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,It,ne,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,mt.width,mt.height,mt.depth,0,It,ne,mt.data);else if(w.isData3DTexture)z?(xt&&e.texStorage3D(i.TEXTURE_3D,Ft,Xt,mt.width,mt.height,mt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,It,ne,mt.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,mt.width,mt.height,mt.depth,0,It,ne,mt.data);else if(w.isFramebufferTexture){if(xt)if(z)e.texStorage2D(i.TEXTURE_2D,Ft,Xt,mt.width,mt.height);else{let dt=mt.width,at=mt.height;for(let Gt=0;Gt<Ft;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,Xt,dt,at,0,It,ne,null),dt>>=1,at>>=1}}else if(me.length>0){if(z&&xt){let dt=vt(me[0]);e.texStorage2D(i.TEXTURE_2D,Ft,Xt,dt.width,dt.height)}for(let dt=0,at=me.length;dt<at;dt++)Pt=me[dt],z?bt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,It,ne,Pt):e.texImage2D(i.TEXTURE_2D,dt,Xt,It,ne,Pt);w.generateMipmaps=!1}else if(z){if(xt){let dt=vt(mt);e.texStorage2D(i.TEXTURE_2D,Ft,Xt,dt.width,dt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,ne,mt)}else e.texImage2D(i.TEXTURE_2D,0,Xt,It,ne,mt);g(w)&&p(Z),Ot.__version=Q.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function rt(I,w,V){if(w.image.length!==6)return;let Z=Dt(I,w),st=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let Q=n.get(st);if(st.version!==Q.__version||Z===!0){e.activeTexture(i.TEXTURE0+V);let Ot=Ae.getPrimaries(Ae.workingColorSpace),Mt=w.colorSpace===ji?null:Ae.getPrimaries(w.colorSpace),kt=w.colorSpace===ji||Ot===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Wt=w.isCompressedTexture||w.image[0].isCompressedTexture,mt=w.image[0]&&w.image[0].isDataTexture,It=[];for(let at=0;at<6;at++)!Wt&&!mt?It[at]=x(w.image[at],!0,s.maxCubemapSize):It[at]=mt?w.image[at].image:w.image[at],It[at]=zt(w,It[at]);let ne=It[0],Xt=r.convert(w.format,w.colorSpace),Pt=r.convert(w.type),me=v(w.internalFormat,Xt,Pt,w.colorSpace),z=w.isVideoTexture!==!0,xt=Q.__version===void 0||Z===!0,bt=st.dataReady,Ft=T(w,ne);ht(i.TEXTURE_CUBE_MAP,w);let dt;if(Wt){z&&xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,me,ne.width,ne.height);for(let at=0;at<6;at++){dt=It[at].mipmaps;for(let Gt=0;Gt<dt.length;Gt++){let fe=dt[Gt];w.format!==jn?Xt!==null?z?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Gt,0,0,fe.width,fe.height,Xt,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Gt,me,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Gt,0,0,fe.width,fe.height,Xt,Pt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Gt,me,fe.width,fe.height,0,Xt,Pt,fe.data)}}}else{if(dt=w.mipmaps,z&&xt){dt.length>0&&Ft++;let at=vt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,me,at.width,at.height)}for(let at=0;at<6;at++)if(mt){z?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,It[at].width,It[at].height,Xt,Pt,It[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,me,It[at].width,It[at].height,0,Xt,Pt,It[at].data);for(let Gt=0;Gt<dt.length;Gt++){let Ve=dt[Gt].image[at].image;z?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Gt+1,0,0,Ve.width,Ve.height,Xt,Pt,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Gt+1,me,Ve.width,Ve.height,0,Xt,Pt,Ve.data)}}else{z?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Xt,Pt,It[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,me,Xt,Pt,It[at]);for(let Gt=0;Gt<dt.length;Gt++){let fe=dt[Gt];z?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Gt+1,0,0,Xt,Pt,fe.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Gt+1,me,Xt,Pt,fe.image[at])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),Q.__version=st.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function At(I,w,V,Z,st,Q){let Ot=r.convert(V.format,V.colorSpace),Mt=r.convert(V.type),kt=v(V.internalFormat,Ot,Mt,V.colorSpace),Wt=n.get(w),mt=n.get(V);if(mt.__renderTarget=w,!Wt.__hasExternalTextures){let It=Math.max(1,w.width>>Q),ne=Math.max(1,w.height>>Q);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,Q,kt,It,ne,w.depth,0,Ot,Mt,null):e.texImage2D(st,Q,kt,It,ne,0,Ot,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,st,mt.__webglTexture,0,Rt(w)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,st,mt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(I,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let Z=w.depthTexture,st=Z&&Z.isDepthTexture?Z.type:null,Q=b(w.stencilBuffer,st),Ot=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=Rt(w);ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,Q,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,I)}else{let Z=w.textures;for(let st=0;st<Z.length;st++){let Q=Z[st],Ot=r.convert(Q.format,Q.colorSpace),Mt=r.convert(Q.type),kt=v(Q.internalFormat,Ot,Mt,Q.colorSpace),Wt=Rt(w);V&&ct(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,kt,w.width,w.height):ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,kt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,kt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k(w.depthTexture,0);let st=Z.__webglTexture,Q=Rt(w);if(w.depthTexture.format===Cr)ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(w.depthTexture.format===Xr)ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function jt(I){let w=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){let st=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",st)};Z.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=Z}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?Et(w.__webglFramebuffer[0],I):Et(w.__webglFramebuffer,I)}else if(V){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=i.createRenderbuffer(),Kt(w.__webglDepthbuffer[Z],I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Q)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Kt(w.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(I,w,V){let Z=n.get(I);w!==void 0&&At(Z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&jt(I)}function P(I){let w=I.texture,V=n.get(I),Z=n.get(w);I.addEventListener("dispose",_);let st=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Ot=st.length>1;if(Ot||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=w.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[Mt]=[];for(let kt=0;kt<w.mipmaps.length;kt++)V.__webglFramebuffer[Mt][kt]=i.createFramebuffer()}else V.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)V.__webglFramebuffer[Mt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let Mt=0,kt=st.length;Mt<kt;Mt++){let Wt=n.get(st[Mt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ct(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Mt=0;Mt<st.length;Mt++){let kt=st[Mt];V.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Mt]);let Wt=r.convert(kt.format,kt.colorSpace),mt=r.convert(kt.type),It=v(kt.internalFormat,Wt,mt,kt.colorSpace,I.isXRRenderTarget===!0),ne=Rt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,It,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,V.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ht(i.TEXTURE_CUBE_MAP,w);for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let kt=0;kt<w.mipmaps.length;kt++)At(V.__webglFramebuffer[Mt][kt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,kt);else At(V.__webglFramebuffer[Mt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);g(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let Mt=0,kt=st.length;Mt<kt;Mt++){let Wt=st[Mt],mt=n.get(Wt),It=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(It=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,mt.__webglTexture),ht(It,Wt),At(V.__webglFramebuffer,I,Wt,i.COLOR_ATTACHMENT0+Mt,It,0),g(Wt)&&p(It)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Mt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Z.__webglTexture),ht(Mt,w),w.mipmaps&&w.mipmaps.length>0)for(let kt=0;kt<w.mipmaps.length;kt++)At(V.__webglFramebuffer[kt],I,w,i.COLOR_ATTACHMENT0,Mt,kt);else At(V.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,Mt,0);g(w)&&p(Mt),e.unbindTexture()}I.depthBuffer&&jt(I)}function X(I){let w=I.textures;for(let V=0,Z=w.length;V<Z;V++){let st=w[V];if(g(st)){let Q=y(I),Ot=n.get(st).__webglTexture;e.bindTexture(Q,Ot),p(Q),e.unbindTexture()}}}let nt=[],H=[];function J(I){if(I.samples>0){if(ct(I)===!1){let w=I.textures,V=I.width,Z=I.height,st=i.COLOR_BUFFER_BIT,Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(I),Mt=w.length>1;if(Mt)for(let Wt=0;Wt<w.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);let kt=I.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Wt=0;Wt<w.length;Wt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Wt]);let mt=n.get(w[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,st,i.NEAREST),l===!0&&(nt.length=0,H.length=0,nt.push(i.COLOR_ATTACHMENT0+Wt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(nt.push(Q),H.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Wt=0;Wt<w.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Wt]);let mt=n.get(w[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Rt(I){return Math.min(s.maxSamples,I.samples)}function ct(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Y(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function zt(I,w){let V=I.colorSpace,Z=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Us&&V!==ji&&(Ae.getTransfer(V)===Le?(Z!==jn||st!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function vt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=F,this.setTexture3D=B,this.setTextureCube=O,this.rebindTextures=Oe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=ct}function ox(i,t){function e(n,s=ji){let r,o=Ae.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kh)return i.BYTE;if(n===jh)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===ms)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===Hr)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===nu)return i.RGB;if(n===jn)return i.RGBA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===Xr)return i.DEPTH_STENCIL;if(n===$l)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===iu)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===Ql)return i.RGBA_INTEGER;if(n===ua||n===fa||n===da||n===pa)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===bc||n===Sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===wc||n===Ac||n===Ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:ax,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rn(new we(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Tu,p={},y=e.getContextAttributes(),v=null,b=null,T=[],E=[],_=new _t,R=null,M=new ln;M.viewport=new Ye;let S=new ln;S.viewport=new Ye;let A=[M,S],D=new Nl,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let rt=T[it];return rt===void 0&&(rt=new Ur,T[it]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(it){let rt=T[it];return rt===void 0&&(rt=new Ur,T[it]=rt),rt.getGripSpace()},this.getHand=function(it){let rt=T[it];return rt===void 0&&(rt=new Ur,T[it]=rt),rt.getHandSpace()};function k(it){let rt=E.indexOf(it.inputSource);if(rt===-1)return;let At=T[rt];At!==void 0&&(At.update(it.inputSource,it.frame,c||o),At.dispatchEvent({type:it.type,data:it.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",B);for(let it=0;it<T.length;it++){let rt=E[it];rt!==null&&(E[it]=null,T[it].disconnect(rt))}L=null,U=null,g.reset();for(let it in p)delete p[it];t.setRenderTarget(v),f=null,d=null,h=null,s=null,b=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Kt=null,Et=null;y.depth&&(Et=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?Xr:Cr,Kt=y.stencil?Wr:ms);let jt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(jt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Jn(d.textureWidth,d.textureHeight,{format:jn,type:pi,depthTexture:new Go(d.textureWidth,d.textureHeight,Kt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Jn(f.framebufferWidth,f.framebufferHeight,{format:jn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(it){for(let rt=0;rt<it.removed.length;rt++){let At=it.removed[rt],Kt=E.indexOf(At);Kt>=0&&(E[Kt]=null,T[Kt].disconnect(At))}for(let rt=0;rt<it.added.length;rt++){let At=it.added[rt],Kt=E.indexOf(At);if(Kt===-1){for(let jt=0;jt<T.length;jt++)if(jt>=E.length){E.push(At),Kt=jt;break}else if(E[jt]===null){E[jt]=At,Kt=jt;break}if(Kt===-1)break}let Et=T[Kt];Et&&Et.connect(At)}}let O=new N,$=new N;function et(it,rt,At){O.setFromMatrixPosition(rt.matrixWorld),$.setFromMatrixPosition(At.matrixWorld);let Kt=O.distanceTo($),Et=rt.projectionMatrix.elements,jt=At.projectionMatrix.elements,Oe=Et[14]/(Et[10]-1),P=Et[14]/(Et[10]+1),X=(Et[9]+1)/Et[5],nt=(Et[9]-1)/Et[5],H=(Et[8]-1)/Et[0],J=(jt[8]+1)/jt[0],Rt=Oe*H,ct=Oe*J,Y=Kt/(-H+J),zt=Y*-H;if(rt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(zt),it.translateZ(Y),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Et[10]===-1)it.projectionMatrix.copy(rt.projectionMatrix),it.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let vt=Oe+Y,I=P+Y,w=Rt-zt,V=ct+(Kt-zt),Z=X*P/I*vt,st=nt*P/I*vt;it.projectionMatrix.makePerspective(w,V,Z,st,vt,I),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function ut(it,rt){rt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(rt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let rt=it.near,At=it.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),D.near=S.near=M.near=rt,D.far=S.far=M.far=At,(L!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,U=D.far),D.layers.mask=it.layers.mask|6,M.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;let Kt=it.parent,Et=D.cameras;ut(D,Kt);for(let jt=0;jt<Et.length;jt++)ut(Et[jt],Kt);Et.length===2?et(D,M,S):D.projectionMatrix.copy(M.projectionMatrix),ht(it,D,Kt)};function ht(it,rt,At){At===null?it.matrix.copy(rt.matrixWorld):(it.matrix.copy(At.matrixWorld),it.matrix.invert(),it.matrix.multiply(rt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(rt.projectionMatrix),it.projectionMatrixInverse.copy(rt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=pl*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(it){l=it,d!==null&&(d.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(it){return p[it]};let Dt=null;function Nt(it,rt){if(u=rt.getViewerPose(c||o),m=rt,u!==null){let At=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Kt=!1;At.length!==D.cameras.length&&(D.cameras.length=0,Kt=!0);for(let P=0;P<At.length;P++){let X=At[P],nt=null;if(f!==null)nt=f.getViewport(X);else{let J=h.getViewSubImage(d,X);nt=J.viewport,P===0&&(t.setRenderTargetTextures(b,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(b))}let H=A[P];H===void 0&&(H=new ln,H.layers.enable(P),H.viewport=new Ye,A[P]=H),H.matrix.fromArray(X.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(X.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(nt.x,nt.y,nt.width,nt.height),P===0&&(D.matrix.copy(H.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Kt===!0&&D.cameras.push(H)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let P=h.getDepthInformation(At[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(Et&&Et.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let P=0;P<At.length;P++){let X=At[P].camera;if(X){let nt=p[X];nt||(nt=new Ho,p[X]=nt);let H=h.getCameraImage(X);nt.sourceTexture=H}}}}for(let At=0;At<T.length;At++){let Kt=E[At],Et=T[At];Kt!==null&&Et!==void 0&&Et.update(Kt,rt,c||o)}Dt&&Dt(it,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}let Ht=new h0;Ht.setAnimationLoop(Nt),this.setAnimationLoop=function(it){Dt=it},this.dispose=function(){}}},Ws=new $n,cx=new Ie;function hx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,au(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,b=y.envMapRotation;v&&(g.envMap.value=v,Ws.copy(b),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),g.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(Ws)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ux(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let b=v.program;n.uniformBlockBinding(y,b)}function c(y,v){let b=s[y.id];b===void 0&&(m(y),b=u(y),s[y.id]=b,y.addEventListener("dispose",g));let T=v.program;n.updateUBOMapping(y,T);let E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function u(y){let v=h();y.__bindingPointIndex=v;let b=i.createBuffer(),T=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=s[y.id],b=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,_=b.length;E<_;E++){let R=Array.isArray(b[E])?b[E]:[b[E]];for(let M=0,S=R.length;M<S;M++){let A=R[M];if(f(A,E,M,T)===!0){let D=A.__offset,L=Array.isArray(A.value)?A.value:[A.value],U=0;for(let k=0;k<L.length;k++){let F=L[k],B=x(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,D+U,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,U),U+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,v,b,T){let E=y.value,_=v+"_"+b;if(T[_]===void 0)return typeof E=="number"||typeof E=="boolean"?T[_]=E:T[_]=E.clone(),!0;{let R=T[_];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return T[_]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(y){let v=y.uniforms,b=0,T=16;for(let _=0,R=v.length;_<R;_++){let M=Array.isArray(v[_])?v[_]:[v[_]];for(let S=0,A=M.length;S<A;S++){let D=M[S],L=Array.isArray(D.value)?D.value:[D.value];for(let U=0,k=L.length;U<k;U++){let F=L[U],B=x(F),O=b%T,$=O%B.boundary,et=O+$;b+=$,et!==0&&T-et<B.storage&&(b+=T-et),D.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=B.storage}}}let E=b%T;return E>0&&(b+=T-E),y.__size=b,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Lc=class{constructor(t={}){let{canvas:e=Pd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1;this._outputColorSpace=Mn;let E=0,_=0,R=null,M=-1,S=null,A=new Ye,D=new Ye,L=null,U=new ce(0),k=0,F=e.width,B=e.height,O=1,$=null,et=null,ut=new Ye(0,0,F,B),ht=new Ye(0,0,F,B),Dt=!1,Nt=new Or,Ht=!1,it=!1,rt=new Ie,At=new N,Kt=new Ye,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Oe(){return R===null?O:1}let P=n;function X(C,G){return e.getContext(C,G)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",dt,!1),P===null){let G="webgl2";if(P=X(G,C),P===null)throw X(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let nt,H,J,Rt,ct,Y,zt,vt,I,w,V,Z,st,Q,Ot,Mt,kt,Wt,mt,It,ne,Xt,Pt,me;function z(){nt=new Cg(P),nt.init(),Xt=new ox(P,nt),H=new bg(P,nt,t,Xt),J=new sx(P,nt),H.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),Rt=new Lg(P),ct=new X3,Y=new rx(P,nt,J,ct,H,Xt,Rt),zt=new Tg(b),vt=new Rg(b),I=new Om(P),Pt=new vg(P,I),w=new Ig(P,I,Rt,Pt),V=new Ug(P,w,I,Rt),mt=new Dg(P,H,Y),Mt=new Sg(ct),Z=new W3(b,zt,vt,nt,H,Pt,Mt),st=new hx(b,ct),Q=new Y3,Ot=new Q3(nt),Wt=new yg(b,zt,vt,J,V,f,l),kt=new nx(b,V,H),me=new ux(P,Rt,H,J),It=new Mg(P,nt,Rt),ne=new Pg(P,nt,Rt),Rt.programs=Z.programs,b.capabilities=H,b.extensions=nt,b.properties=ct,b.renderLists=Q,b.shadowMap=kt,b.state=J,b.info=Rt}z();let xt=new wu(b,P);this.xr=xt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=nt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=nt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(F,B,!1))},this.getSize=function(C){return C.set(F,B)},this.setSize=function(C,G,K=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,B=G,e.width=Math.floor(C*O),e.height=Math.floor(G*O),K===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(F*O,B*O).floor()},this.setDrawingBufferSize=function(C,G,K){F=C,B=G,O=K,e.width=Math.floor(C*K),e.height=Math.floor(G*K),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(ut)},this.setViewport=function(C,G,K,j){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,G,K,j),J.viewport(A.copy(ut).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy(ht)},this.setScissor=function(C,G,K,j){C.isVector4?ht.set(C.x,C.y,C.z,C.w):ht.set(C,G,K,j),J.scissor(D.copy(ht).multiplyScalar(O).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(C){J.setScissorTest(Dt=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){et=C},this.getClearColor=function(C){return C.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,K=!0){let j=0;if(C){let W=!1;if(R!==null){let gt=R.texture.format;W=gt===Ql||gt===jl||gt===Kl}if(W){let gt=R.texture.type,Lt=gt===pi||gt===ms||gt===Gr||gt===Wr||gt===Zl||gt===Jl,Vt=Wt.getClearColor(),Ut=Wt.getClearAlpha(),oe=Vt.r,le=Vt.g,te=Vt.b;Lt?(m[0]=oe,m[1]=le,m[2]=te,m[3]=Ut,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=oe,x[1]=le,x[2]=te,x[3]=Ut,P.clearBufferiv(P.COLOR,0,x))}else j|=P.COLOR_BUFFER_BIT}G&&(j|=P.DEPTH_BUFFER_BIT),K&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Wt.dispose(),Q.dispose(),Ot.dispose(),ct.dispose(),zt.dispose(),vt.dispose(),V.dispose(),Pt.dispose(),me.dispose(),Z.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Mi),xt.removeEventListener("sessionend",uf),ws.stop()};function bt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=Rt.autoReset,G=kt.enabled,K=kt.autoUpdate,j=kt.needsUpdate,W=kt.type;z(),Rt.autoReset=C,kt.enabled=G,kt.autoUpdate=K,kt.needsUpdate=j,kt.type=W}function dt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function at(C){let G=C.target;G.removeEventListener("dispose",at),Gt(G)}function Gt(C){fe(C),ct.remove(C)}function fe(C){let G=ct.get(C).programs;G!==void 0&&(G.forEach(function(K){Z.releaseProgram(K)}),C.isShaderMaterial&&Z.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,K,j,W,gt){G===null&&(G=Et);let Lt=W.isMesh&&W.matrixWorld.determinant()<0,Vt=Tp(C,G,K,j,W);J.setMaterial(j,Lt);let Ut=K.index,oe=1;if(j.wireframe===!0){if(Ut=w.getWireframeAttribute(K),Ut===void 0)return;oe=2}let le=K.drawRange,te=K.attributes.position,Se=le.start*oe,Fe=(le.start+le.count)*oe;gt!==null&&(Se=Math.max(Se,gt.start*oe),Fe=Math.min(Fe,(gt.start+gt.count)*oe)),Ut!==null?(Se=Math.max(Se,0),Fe=Math.min(Fe,Ut.count)):te!=null&&(Se=Math.max(Se,0),Fe=Math.min(Fe,te.count));let Ze=Fe-Se;if(Ze<0||Ze===1/0)return;Pt.setup(W,j,Vt,K,Ut);let Ge,ze=It;if(Ut!==null&&(Ge=I.get(Ut),ze=ne,ze.setIndex(Ge)),W.isMesh)j.wireframe===!0?(J.setLineWidth(j.wireframeLinewidth*Oe()),ze.setMode(P.LINES)):ze.setMode(P.TRIANGLES);else if(W.isLine){let ie=j.linewidth;ie===void 0&&(ie=1),J.setLineWidth(ie*Oe()),W.isLineSegments?ze.setMode(P.LINES):W.isLineLoop?ze.setMode(P.LINE_LOOP):ze.setMode(P.LINE_STRIP)}else W.isPoints?ze.setMode(P.POINTS):W.isSprite&&ze.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ze.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ze.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ie=W._multiDrawStarts,We=W._multiDrawCounts,Ee=W._multiDrawCount,Cn=Ut?I.get(Ut).bytesPerElement:1,cr=ct.get(j).currentProgram.getUniforms();for(let In=0;In<Ee;In++)cr.setValue(P,"_gl_DrawID",In),ze.render(ie[In]/Cn,We[In])}else if(W.isInstancedMesh)ze.renderInstances(Se,Ze,W.count);else if(K.isInstancedBufferGeometry){let ie=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,We=Math.min(K.instanceCount,ie);ze.renderInstances(Se,Ze,We)}else ze.render(Se,Ze)};function Ve(C,G,K){C.transparent===!0&&C.side===Je&&C.forceSinglePass===!1?(C.side=hn,C.needsUpdate=!0,Fa(C,G,K),C.side=Xi,C.needsUpdate=!0,Fa(C,G,K),C.side=Je):Fa(C,G,K)}this.compile=function(C,G,K=null){K===null&&(K=C),p=Ot.get(K),p.init(G),v.push(p),K.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),C!==K&&C.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let j=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let gt=W.material;if(gt)if(Array.isArray(gt))for(let Lt=0;Lt<gt.length;Lt++){let Vt=gt[Lt];Ve(Vt,K,W),j.add(Vt)}else Ve(gt,K,W),j.add(gt)}),p=v.pop(),j},this.compileAsync=function(C,G,K=null){let j=this.compile(C,G,K);return new Promise(W=>{function gt(){if(j.forEach(function(Lt){ct.get(Lt).currentProgram.isReady()&&j.delete(Lt)}),j.size===0){W(C);return}setTimeout(gt,10)}nt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Ce=null;function Fi(C){Ce&&Ce(C)}function Mi(){ws.stop()}function uf(){ws.start()}let ws=new h0;ws.setAnimationLoop(Fi),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(C){Ce=C,xt.setAnimationLoop(C),C===null?ws.stop():ws.start()},xt.addEventListener("sessionstart",Mi),xt.addEventListener("sessionend",uf),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(G),G=xt.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,G,R),p=Ot.get(C,v.length),p.init(G),v.push(p),rt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Nt.setFromProjectionMatrix(rt,hi,G.reversedDepth),it=this.localClippingEnabled,Ht=Mt.init(this.clippingPlanes,it),g=Q.get(C,y.length),g.init(),y.push(g),xt.enabled===!0&&xt.isPresenting===!0){let gt=b.xr.getDepthSensingMesh();gt!==null&&rh(gt,G,-1/0,b.sortObjects)}rh(C,G,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort($,et),jt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,jt&&Wt.addToRenderList(g,C),this.info.render.frame++,Ht===!0&&Mt.beginShadows();let K=p.state.shadowsArray;kt.render(K,C,G),Ht===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,W=g.transmissive;if(p.setupLights(),G.isArrayCamera){let gt=G.cameras;if(W.length>0)for(let Lt=0,Vt=gt.length;Lt<Vt;Lt++){let Ut=gt[Lt];df(j,W,C,Ut)}jt&&Wt.render(C);for(let Lt=0,Vt=gt.length;Lt<Vt;Lt++){let Ut=gt[Lt];ff(g,C,Ut,Ut.viewport)}}else W.length>0&&df(j,W,C,G),jt&&Wt.render(C),ff(g,C,G);R!==null&&_===0&&(Y.updateMultisampleRenderTarget(R),Y.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(b,C,G),Pt.resetDefaultState(),M=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],Ht===!0&&Mt.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function rh(C,G,K,j){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Nt.intersectsSprite(C)){j&&Kt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(rt);let Lt=V.update(C),Vt=C.material;Vt.visible&&g.push(C,Lt,Vt,K,Kt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Nt.intersectsObject(C))){let Lt=V.update(C),Vt=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Kt.copy(C.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Kt.copy(Lt.boundingSphere.center)),Kt.applyMatrix4(C.matrixWorld).applyMatrix4(rt)),Array.isArray(Vt)){let Ut=Lt.groups;for(let oe=0,le=Ut.length;oe<le;oe++){let te=Ut[oe],Se=Vt[te.materialIndex];Se&&Se.visible&&g.push(C,Lt,Se,K,Kt.z,te)}}else Vt.visible&&g.push(C,Lt,Vt,K,Kt.z,null)}}let gt=C.children;for(let Lt=0,Vt=gt.length;Lt<Vt;Lt++)rh(gt[Lt],G,K,j)}function ff(C,G,K,j){let W=C.opaque,gt=C.transmissive,Lt=C.transparent;p.setupLightsView(K),Ht===!0&&Mt.setGlobalState(b.clippingPlanes,K),j&&J.viewport(A.copy(j)),W.length>0&&Na(W,G,K),gt.length>0&&Na(gt,G,K),Lt.length>0&&Na(Lt,G,K),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function df(C,G,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Jn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Hr:pi,minFilter:ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));let gt=p.state.transmissionRenderTarget[j.id],Lt=j.viewport||A;gt.setSize(Lt.z*b.transmissionResolutionScale,Lt.w*b.transmissionResolutionScale);let Vt=b.getRenderTarget(),Ut=b.getActiveCubeFace(),oe=b.getActiveMipmapLevel();b.setRenderTarget(gt),b.getClearColor(U),k=b.getClearAlpha(),k<1&&b.setClearColor(16777215,.5),b.clear(),jt&&Wt.render(K);let le=b.toneMapping;b.toneMapping=Ki;let te=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Ht===!0&&Mt.setGlobalState(b.clippingPlanes,j),Na(C,K,j),Y.updateMultisampleRenderTarget(gt),Y.updateRenderTargetMipmap(gt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Fe=0,Ze=G.length;Fe<Ze;Fe++){let Ge=G[Fe],ze=Ge.object,ie=Ge.geometry,We=Ge.material,Ee=Ge.group;if(We.side===Je&&ze.layers.test(j.layers)){let Cn=We.side;We.side=hn,We.needsUpdate=!0,pf(ze,K,j,ie,We,Ee),We.side=Cn,We.needsUpdate=!0,Se=!0}}Se===!0&&(Y.updateMultisampleRenderTarget(gt),Y.updateRenderTargetMipmap(gt))}b.setRenderTarget(Vt,Ut,oe),b.setClearColor(U,k),te!==void 0&&(j.viewport=te),b.toneMapping=le}function Na(C,G,K){let j=G.isScene===!0?G.overrideMaterial:null;for(let W=0,gt=C.length;W<gt;W++){let Lt=C[W],Vt=Lt.object,Ut=Lt.geometry,oe=Lt.group,le=Lt.material;le.allowOverride===!0&&j!==null&&(le=j),Vt.layers.test(K.layers)&&pf(Vt,G,K,Ut,le,oe)}}function pf(C,G,K,j,W,gt){C.onBeforeRender(b,G,K,j,W,gt),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(b,G,K,j,C,gt),W.transparent===!0&&W.side===Je&&W.forceSinglePass===!1?(W.side=hn,W.needsUpdate=!0,b.renderBufferDirect(K,G,j,W,C,gt),W.side=Xi,W.needsUpdate=!0,b.renderBufferDirect(K,G,j,W,C,gt),W.side=Je):b.renderBufferDirect(K,G,j,W,C,gt),C.onAfterRender(b,G,K,j,W,gt)}function Fa(C,G,K){G.isScene!==!0&&(G=Et);let j=ct.get(C),W=p.state.lights,gt=p.state.shadowsArray,Lt=W.state.version,Vt=Z.getParameters(C,W.state,gt,G,K),Ut=Z.getProgramCacheKey(Vt),oe=j.programs;j.environment=C.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(C.isMeshStandardMaterial?vt:zt).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,oe===void 0&&(C.addEventListener("dispose",at),oe=new Map,j.programs=oe);let le=oe.get(Ut);if(le!==void 0){if(j.currentProgram===le&&j.lightsStateVersion===Lt)return gf(C,Vt),le}else Vt.uniforms=Z.getUniforms(C),C.onBeforeCompile(Vt,b),le=Z.acquireProgram(Vt,Ut),oe.set(Ut,le),j.uniforms=Vt.uniforms;let te=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(te.clippingPlanes=Mt.uniform),gf(C,Vt),j.needsLights=Ap(C),j.lightsStateVersion=Lt,j.needsLights&&(te.ambientLightColor.value=W.state.ambient,te.lightProbe.value=W.state.probe,te.directionalLights.value=W.state.directional,te.directionalLightShadows.value=W.state.directionalShadow,te.spotLights.value=W.state.spot,te.spotLightShadows.value=W.state.spotShadow,te.rectAreaLights.value=W.state.rectArea,te.ltc_1.value=W.state.rectAreaLTC1,te.ltc_2.value=W.state.rectAreaLTC2,te.pointLights.value=W.state.point,te.pointLightShadows.value=W.state.pointShadow,te.hemisphereLights.value=W.state.hemi,te.directionalShadowMap.value=W.state.directionalShadowMap,te.directionalShadowMatrix.value=W.state.directionalShadowMatrix,te.spotShadowMap.value=W.state.spotShadowMap,te.spotLightMatrix.value=W.state.spotLightMatrix,te.spotLightMap.value=W.state.spotLightMap,te.pointShadowMap.value=W.state.pointShadowMap,te.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=le,j.uniformsList=null,le}function mf(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Zr.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function gf(C,G){let K=ct.get(C);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function Tp(C,G,K,j,W){G.isScene!==!0&&(G=Et),Y.resetTextureUnits();let gt=G.fog,Lt=j.isMeshStandardMaterial?G.environment:null,Vt=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Us,Ut=(j.isMeshStandardMaterial?vt:zt).get(j.envMap||Lt),oe=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,le=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),te=!!K.morphAttributes.position,Se=!!K.morphAttributes.normal,Fe=!!K.morphAttributes.color,Ze=Ki;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ze=b.toneMapping);let Ge=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ze=Ge!==void 0?Ge.length:0,ie=ct.get(j),We=p.state.lights;if(Ht===!0&&(it===!0||C!==S)){let yn=C===S&&j.id===M;Mt.setState(j,C,yn)}let Ee=!1;j.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==We.state.version||ie.outputColorSpace!==Vt||W.isBatchedMesh&&ie.batching===!1||!W.isBatchedMesh&&ie.batching===!0||W.isBatchedMesh&&ie.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ie.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ie.instancing===!1||!W.isInstancedMesh&&ie.instancing===!0||W.isSkinnedMesh&&ie.skinning===!1||!W.isSkinnedMesh&&ie.skinning===!0||W.isInstancedMesh&&ie.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ie.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ie.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ie.instancingMorph===!1&&W.morphTexture!==null||ie.envMap!==Ut||j.fog===!0&&ie.fog!==gt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Mt.numPlanes||ie.numIntersection!==Mt.numIntersection)||ie.vertexAlphas!==oe||ie.vertexTangents!==le||ie.morphTargets!==te||ie.morphNormals!==Se||ie.morphColors!==Fe||ie.toneMapping!==Ze||ie.morphTargetsCount!==ze)&&(Ee=!0):(Ee=!0,ie.__version=j.version);let Cn=ie.currentProgram;Ee===!0&&(Cn=Fa(j,G,W));let cr=!1,In=!1,po=!1,Xe=Cn.getUniforms(),Xn=ie.uniforms;if(J.useProgram(Cn.program)&&(cr=!0,In=!0,po=!0),j.id!==M&&(M=j.id,In=!0),cr||S!==C){J.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Xe.setValue(P,"projectionMatrix",C.projectionMatrix),Xe.setValue(P,"viewMatrix",C.matrixWorldInverse);let Tn=Xe.map.cameraPosition;Tn!==void 0&&Tn.setValue(P,At.setFromMatrixPosition(C.matrixWorld)),H.logarithmicDepthBuffer&&Xe.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Xe.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,In=!0,po=!0)}if(W.isSkinnedMesh){Xe.setOptional(P,W,"bindMatrix"),Xe.setOptional(P,W,"bindMatrixInverse");let yn=W.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Xe.setValue(P,"boneTexture",yn.boneTexture,Y))}W.isBatchedMesh&&(Xe.setOptional(P,W,"batchingTexture"),Xe.setValue(P,"batchingTexture",W._matricesTexture,Y),Xe.setOptional(P,W,"batchingIdTexture"),Xe.setValue(P,"batchingIdTexture",W._indirectTexture,Y),Xe.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&Xe.setValue(P,"batchingColorTexture",W._colorsTexture,Y));let qn=K.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&mt.update(W,K,Cn),(In||ie.receiveShadow!==W.receiveShadow)&&(ie.receiveShadow=W.receiveShadow,Xe.setValue(P,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Xn.envMap.value=Ut,Xn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(Xn.envMapIntensity.value=G.environmentIntensity),In&&(Xe.setValue(P,"toneMappingExposure",b.toneMappingExposure),ie.needsLights&&wp(Xn,po),gt&&j.fog===!0&&st.refreshFogUniforms(Xn,gt),st.refreshMaterialUniforms(Xn,j,O,B,p.state.transmissionRenderTarget[C.id]),Zr.upload(P,mf(ie),Xn,Y)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Zr.upload(P,mf(ie),Xn,Y),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Xe.setValue(P,"center",W.center),Xe.setValue(P,"modelViewMatrix",W.modelViewMatrix),Xe.setValue(P,"normalMatrix",W.normalMatrix),Xe.setValue(P,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let yn=j.uniformsGroups;for(let Tn=0,oh=yn.length;Tn<oh;Tn++){let As=yn[Tn];me.update(As,Cn),me.bind(As,Cn)}}return Cn}function wp(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Ap(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,G,K){let j=ct.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ct.get(C.texture).__webglTexture=G,ct.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let K=ct.get(C);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};let Ep=P.createFramebuffer();this.setRenderTarget=function(C,G=0,K=0){R=C,E=G,_=K;let j=!0,W=null,gt=!1,Lt=!1;if(C){let Ut=ct.get(C);if(Ut.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(P.FRAMEBUFFER,null),j=!1;else if(Ut.__webglFramebuffer===void 0)Y.setupRenderTarget(C);else if(Ut.__hasExternalTextures)Y.rebindTextures(C,ct.get(C.texture).__webglTexture,ct.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let te=C.depthTexture;if(Ut.__boundDepthTexture!==te){if(te!==null&&ct.has(te)&&(C.width!==te.image.width||C.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(C)}}let oe=C.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Lt=!0);let le=ct.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(le[G])?W=le[G][K]:W=le[G],gt=!0):C.samples>0&&Y.useMultisampledRTT(C)===!1?W=ct.get(C).__webglMultisampledFramebuffer:Array.isArray(le)?W=le[K]:W=le,A.copy(C.viewport),D.copy(C.scissor),L=C.scissorTest}else A.copy(ut).multiplyScalar(O).floor(),D.copy(ht).multiplyScalar(O).floor(),L=Dt;if(K!==0&&(W=Ep),J.bindFramebuffer(P.FRAMEBUFFER,W)&&j&&J.drawBuffers(C,W),J.viewport(A),J.scissor(D),J.setScissorTest(L),gt){let Ut=ct.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ut.__webglTexture,K)}else if(Lt){let Ut=G;for(let oe=0;oe<C.textures.length;oe++){let le=ct.get(C.textures[oe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+oe,le.__webglTexture,K,Ut)}}else if(C!==null&&K!==0){let Ut=ct.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ut.__webglTexture,K)}M=-1},this.readRenderTargetPixels=function(C,G,K,j,W,gt,Lt,Vt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut){J.bindFramebuffer(P.FRAMEBUFFER,Ut);try{let oe=C.textures[Vt],le=oe.format,te=oe.type;if(!H.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!H.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-j&&K>=0&&K<=C.height-W&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Vt),P.readPixels(G,K,j,W,Xt.convert(le),Xt.convert(te),gt))}finally{let oe=R!==null?ct.get(R).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(C,G,K,j,W,gt,Lt,Vt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut)if(G>=0&&G<=C.width-j&&K>=0&&K<=C.height-W){J.bindFramebuffer(P.FRAMEBUFFER,Ut);let oe=C.textures[Vt],le=oe.format,te=oe.type;if(!H.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Se),P.bufferData(P.PIXEL_PACK_BUFFER,gt.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Vt),P.readPixels(G,K,j,W,Xt.convert(le),Xt.convert(te),0);let Fe=R!==null?ct.get(R).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,Fe);let Ze=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ld(P,Ze,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Se),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,gt),P.deleteBuffer(Se),P.deleteSync(Ze),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,K=0){let j=Math.pow(2,-K),W=Math.floor(C.image.width*j),gt=Math.floor(C.image.height*j),Lt=G!==null?G.x:0,Vt=G!==null?G.y:0;Y.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,Lt,Vt,W,gt),J.unbindTexture()};let Rp=P.createFramebuffer(),Cp=P.createFramebuffer();this.copyTextureToTexture=function(C,G,K=null,j=null,W=0,gt=null){gt===null&&(W!==0?(Ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=W,W=0):gt=0);let Lt,Vt,Ut,oe,le,te,Se,Fe,Ze,Ge=C.isCompressedTexture?C.mipmaps[gt]:C.image;if(K!==null)Lt=K.max.x-K.min.x,Vt=K.max.y-K.min.y,Ut=K.isBox3?K.max.z-K.min.z:1,oe=K.min.x,le=K.min.y,te=K.isBox3?K.min.z:0;else{let qn=Math.pow(2,-W);Lt=Math.floor(Ge.width*qn),Vt=Math.floor(Ge.height*qn),C.isDataArrayTexture?Ut=Ge.depth:C.isData3DTexture?Ut=Math.floor(Ge.depth*qn):Ut=1,oe=0,le=0,te=0}j!==null?(Se=j.x,Fe=j.y,Ze=j.z):(Se=0,Fe=0,Ze=0);let ze=Xt.convert(G.format),ie=Xt.convert(G.type),We;G.isData3DTexture?(Y.setTexture3D(G,0),We=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Y.setTexture2DArray(G,0),We=P.TEXTURE_2D_ARRAY):(Y.setTexture2D(G,0),We=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let Ee=P.getParameter(P.UNPACK_ROW_LENGTH),Cn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),cr=P.getParameter(P.UNPACK_SKIP_PIXELS),In=P.getParameter(P.UNPACK_SKIP_ROWS),po=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ge.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ge.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,oe),P.pixelStorei(P.UNPACK_SKIP_ROWS,le),P.pixelStorei(P.UNPACK_SKIP_IMAGES,te);let Xe=C.isDataArrayTexture||C.isData3DTexture,Xn=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let qn=ct.get(C),yn=ct.get(G),Tn=ct.get(qn.__renderTarget),oh=ct.get(yn.__renderTarget);J.bindFramebuffer(P.READ_FRAMEBUFFER,Tn.__webglFramebuffer),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,oh.__webglFramebuffer);for(let As=0;As<Ut;As++)Xe&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ct.get(C).__webglTexture,W,te+As),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ct.get(G).__webglTexture,gt,Ze+As)),P.blitFramebuffer(oe,le,Lt,Vt,Se,Fe,Lt,Vt,P.DEPTH_BUFFER_BIT,P.NEAREST);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||ct.has(C)){let qn=ct.get(C),yn=ct.get(G);J.bindFramebuffer(P.READ_FRAMEBUFFER,Rp),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,Cp);for(let Tn=0;Tn<Ut;Tn++)Xe?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qn.__webglTexture,W,te+Tn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qn.__webglTexture,W),Xn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yn.__webglTexture,gt,Ze+Tn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yn.__webglTexture,gt),W!==0?P.blitFramebuffer(oe,le,Lt,Vt,Se,Fe,Lt,Vt,P.COLOR_BUFFER_BIT,P.NEAREST):Xn?P.copyTexSubImage3D(We,gt,Se,Fe,Ze+Tn,oe,le,Lt,Vt):P.copyTexSubImage2D(We,gt,Se,Fe,oe,le,Lt,Vt);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Xn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(We,gt,Se,Fe,Ze,Lt,Vt,Ut,ze,ie,Ge.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(We,gt,Se,Fe,Ze,Lt,Vt,Ut,ze,Ge.data):P.texSubImage3D(We,gt,Se,Fe,Ze,Lt,Vt,Ut,ze,ie,Ge):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,gt,Se,Fe,Lt,Vt,ze,ie,Ge.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,gt,Se,Fe,Ge.width,Ge.height,ze,Ge.data):P.texSubImage2D(P.TEXTURE_2D,gt,Se,Fe,Lt,Vt,ze,ie,Ge);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ee),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Cn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,cr),P.pixelStorei(P.UNPACK_SKIP_ROWS,In),P.pixelStorei(P.UNPACK_SKIP_IMAGES,po),gt===0&&G.generateMipmaps&&P.generateMipmap(We),J.unbindTexture()},this.initRenderTarget=function(C){ct.get(C).__webglFramebuffer===void 0&&Y.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Y.setTextureCube(C,0):C.isData3DTexture?Y.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Y.setTexture2DArray(C,0):Y.setTexture2D(C,0),J.unbindTexture()},this.resetState=function(){E=0,_=0,R=null,J.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var Uc=6438.2322,Ys=[322054,322082,322110,322138,322166,322195,322225,322256,322288,322320,322352,322383,322412,322439,322465,322489,322511,322532,322551,322570,322587,322603,322618,322633,322647,322661,322675,322690,322705,322720,322736,322752,322767,322782,322797,322810,322824,322836,322847,322858,322869,322880,322890,322900,322911,322922,322934,322945,322957,322970,322982,322995,323007,323019,323031,323041,323051,323060,323068,323075,323081,323087,323091,323095,323098,323100,323102,323103,323103,323103,323103,323102,323101,323100,323099,323098,323098,323097,323097,323096,323096,323096,323097,323097,323098,323099,323099,323099,323098,323096,323093,323088,323083,323075,323066,323056,323044,323031,323017,323003,322987,322971,322955,322939,322922,322904,322886,322869,322852,322834,322818,322801,322783,322766,322748,322729,322709,322690,322670,322649,322629,322608,322587,322567,322547,322527,322508,322490,322472,322455,322438,322422,322407,322392,322377,322362,322347,322332,322318,322303,322289,322276,322263,322250,322239,322228,322217,322207,322197,322188,322179,322171,322163,322156,322151,322146,322143,322141,322139,322139,322139,322140,322141,322143,322146,322149,322152,322156,322161,322166,322172,322179,322187,322195,322203,322211,322220,322227,322234,322241,322248,322254,322261,322267,322274,322281,322287,322294,322299,322304,322308,322311,322313,322315,322317,322319,322321,322323,322324,322325,322324,322323,322321,322319,322318,322317,322316,322317,322318,322320,322322,322324,322326,322328,322329,322330,322331,322332,322333,322333,322334,322335,322337,322339,322341,322345,322349,322355,322361,322367,322375,322382,322390,322397,322404,322411,322417,322422,322427,322430,322432,322432,322432,322430,322427,322424,322422,322419,322418,322417,322417,322418,322418,322419,322420,322421,322420,322419,322417,322412,322407,322400,322391,322380,322368,322354,322339,322322,322305,322286,322267,322246,322226,322205,322184,322162,322141,322118,322095,322071,322046,322020,321992,321963,321933,321902,321870,321836,321802,321766,321729,321691,321653,321615,321577,321540,321504,321471,321440,321411,321385,321361,321338,321316,321295,321274,321254,321235,321216,321199,321183,321167,321153,321139,321127,321115,321104,321094,321084,321075,321066,321059,321052,321046,321041,321036,321031,321027,321023,321019,321016,321013,321011,321008,321005,321002,320999,320996,320994,320992,320992,320992,320993,320996,321e3,321005,321013,321021,321030,321039,321049,321059,321069,321080,321091,321104,321117,321132,321149,321167,321187,321208,321230,321252,321274,321294,321313,321330,321346,321360,321374,321386,321397,321406,321414,321420,321424,321427,321427,321426,321423,321419,321413,321405,321395,321384,321370,321354,321336,321316,321294,321270,321244,321216,321186,321154,321121,321085,321048,321008,320967,320923,320878,320831,320782,320731,320677,320621,320562,320500,320436,320369,320299,320226,320150,320071,319987,319900,319809,319714,319615,319513,319407,319298,319187,319073,318958,318841,318722,318603,318484,318363,318242,318120,317997,317873,317747,317620,317491,317362,317232,317102,316972,316841,316710,316579,316449,316318,316187,316057,315927,315798,315670,315543,315418,315294,315171,315050,314930,314812,314695,314580,314466,314353,314241,314130,314020,313910,313801,313692,313583,313474,313366,313258,313150,313042,312934,312827,312721,312615,312510,312406,312303,312202,312102,312004,311907,311812,311719,311626,311535,311445,311354,311264,311173,311082,310990,310898,310806,310715,310624,310533,310444,310356,310269,310184,310100,310018,309937,309857,309778,309699,309621,309543,309464,309385,309304,309221,309137,309052,308966,308879,308792,308705,308618,308532,308446,308361,308276,308192,308109,308028,307949,307871,307796,307723,307654,307588,307525,307467,307412,307362,307316,307273,307234,307199,307167,307138,307114,307093,307076,307063,307053,307046,307040,307036,307033,307031,307029,307028,307028,307027,307026,307024,307022,307018,307013,307008,307001,306993,306983,306971,306957,306942,306924,306906,306887,306868,306849,306831,306813,306795,306779,306764,306750,306738,306727,306719,306713,306709,306707,306706,306707,306709,306712,306716,306720,306725,306730,306735,306740,306745,306750,306754,306759,306762,306766,306769,306772,306775,306777,306778,306779,306780,306781,306782,306783,306784,306786,306787,306789,306792,306795,306798,306803,306808,306815,306822,306831,306842,306853,306866,306880,306895,306911,306929,306947,306966,306985,307005,307024,307043,307062,307081,307099,307118,307137,307156,307176,307198,307220,307243,307267,307292,307317,307343,307369,307395,307422,307449,307477,307506,307535,307565,307596,307627,307658,307690,307721,307753,307785,307817,307850,307883,307915,307948,307981,308014,308046,308078,308109,308139,308169,308198,308227,308256,308284,308312,308340,308367,308394,308420,308445,308469,308494,308518,308541,308564,308587,308609,308632,308654,308675,308697,308719,308741,308763,308786,308810,308834,308858,308884,308909,308935,308961,308987,309012,309037,309061,309083,309103,309122,309140,309155,309170,309183,309195,309206,309216,309225,309233,309239,309244,309247,309249,309251,309251,309251,309250,309248,309245,309240,309235,309228,309221,309212,309202,309191,309179,309166,309153,309139,309125,309110,309095,309081,309066,309051,309036,309020,309004,308987,308970,308954,308937,308921,308905,308890,308876,308863,308850,308838,308826,308814,308802,308790,308778,308765,308751,308737,308722,308706,308690,308672,308654,308634,308613,308591,308568,308545,308524,308505,308490,308478,308468,308461,308453,308446,308437,308426,308413,308400,308385,308370,308355,308339,308324,308308,308292,308276,308260,308244,308228,308213,308197,308180,308164,308147,308129,308111,308092,308073,308054,308034,308015,307996,307977,307958,307940,307924,307908,307893,307879,307866,307853,307841,307829,307817,307805,307793,307780,307768,307754,307741,307726,307712,307698,307684,307670,307657,307644,307631,307617,307603,307589,307573,307556,307539,307521,307503,307485,307466,307448,307431,307413,307395,307377,307359,307340,307321,307300,307280,307259,307239,307218,307199,307179,307161,307144,307127,307112,307098,307084,307070,307057,307043,307029,307015,307001,306986,306970,306955,306939,306923,306907,306891,306875,306859,306842,306826,306810,306793,306776,306759,306741,306723,306705,306687,306669,306651,306634,306617,306600,306583,306568,306553,306538,306524,306510,306496,306482,306468,306454,306439,306424,306409,306394,306380,306365,306350,306336,306322,306308,306293,306280,306266,306253,306241,306229,306218,306207,306196,306184,306173,306161,306148,306134,306119,306102,306084,306064,306044,306023,306003,305982,305962,305942,305921,305901,305880,305857,305834,305810,305785,305760,305734,305707,305681,305655,305628,305602,305576,305550,305524,305498,305472,305446,305421,305395,305369,305342,305316,305290,305264,305239,305214,305189,305165,305141,305117,305093,305069,305045,305021,304997,304973,304950,304927,304905,304883,304861,304839,304815,304791,304765,304738,304709,304678,304646,304613,304579,304545,304510,304476,304441,304406,304372,304337,304301,304265,304229,304193,304155,304117,304078,304039,303998,303955,303912,303866,303819,303770,303720,303668,303615,303561,303505,303448,303391,303332,303272,303212,303151,303089,303026,302963,302898,302833,302766,302698,302629,302559,302489,302419,302348,302277,302207,302136,302064,301992,301918,301843,301766,301687,301606,301524,301440,301355,301268,301181,301092,301002,300910,300818,300724,300628,300532,300434,300335,300235,300134,300032,299931,299829,299727,299625,299523,299421,299319,299216,299112,299008,298903,298798,298692,298586,298481,298375,298270,298166,298062,297959,297856,297754,297653,297552,297452,297352,297253,297154,297057,296961,296867,296774,296683,296594,296507,296421,296338,296257,296178,296101,296027,295955,295886,295821,295759,295702,295649,295602,295558,295519,295485,295454,295427,295403,295380,295360,295340,295320,295299,295278,295255,295232,295208,295183,295157,295130,295103,295075,295047,295021,294996,294974,294955,294938,294924,294912,294901,294892,294885,294879,294874,294871,294870,294871,294874,294879,294886,294896,294908,294922,294938,294957,294977,295e3,295024,295050,295077,295106,295136,295169,295204,295242,295283,295327,295376,295427,295482,295541,295603,295669,295739,295811,295887,295967,296050,296136,296226,296321,296419,296521,296627,296737,296851,296969,297091,297216,297346,297479,297617,297759,297906,298057,298213,298373,298538,298708,298882,299060,299242,299427,299614,299804,299996,300189,300385,300581,300779,300978,301178,301379,301581,301784,301988,302193,302399,302605,302812,303018,303225,303431,303636,303840,304043,304244,304444,304642,304839,305033,305224,305413,305599,305781,305958,306131,306298,306459,306612,306757,306895,307024,307146,307260,307368,307471,307569,307662,307752,307837,307918,307995,308066,308132,308193,308248,308298,308344,308384,308421,308454,308483,308509,308532,308553,308570,308584,308595,308603,308609,308611,308611,308608,308602,308592,308579,308561,308540,308515,308486,308454,308418,308379,308337,308293,308245,308195,308142,308088,308032,307975,307917,307860,307803,307748,307694,307641,307589,307539,307490,307441,307394,307348,307303,307260,307218,307178,307139,307102,307066,307031,306997,306963,306930,306898,306867,306837,306808,306780,306754,306729,306705,306681,306659,306636,306614,306591,306568,306544,306521,306497,306473,306448,306424,306399,306374,306349,306324,306298,306272,306244,306216,306186,306154,306121,306087,306052,306016,305980,305942,305904,305865,305826,305785,305743,305700,305656,305611,305565,305519,305472,305424,305377,305329,305281,305233,305183,305133,305082,305030,304977,304925,304872,304821,304770,304721,304672,304625,304579,304533,304488,304443,304399,304354,304309,304264,304218,304172,304126,304080,304035,303989,303944,303898,303852,303806,303758,303709,303658,303605,303548,303489,303426,303361,303293,303222,303150,303077,303004,302930,302856,302784,302712,302642,302572,302504,302438,302372,302308,302245,302182,302120,302059,301998,301937,301876,301815,301754,301692,301630,301568,301505,301441,301377,301312,301246,301180,301114,301047,300979,300910,300841,300770,300699,300627,300554,300480,300406,300331,300256,300180,300105,300030,299954,299879,299803,299727,299651,299574,299498,299421,299344,299267,299190,299113,299036,298960,298884,298807,298731,298655,298578,298502,298424,298346,298268,298189,298109,298029,297949,297868,297787,297706,297625,297544,297462,297380,297299,297217,297135,297052,296969,296886,296802,296717,296632,296546,296460,296374,296286,296198,296110,296021,295932,295842,295753,295663,295574,295484,295394,295304,295214,295123,295031,294939,294847,294754,294660,294566,294471,294376,294279,294182,294084,293985,293884,293782,293678,293573,293468,293362,293256,293150,293044,292938,292832,292725,292619,292512,292406,292301,292196,292091,291987,291884,291781,291678,291577,291476,291375,291276,291177,291080,290983,290888,290794,290701,290611,290522,290437,290353,290272,290194,290119,290046,289976,289908,289841,289777,289714,289653,289594,289536,289481,289428,289377,289328,289281,289236,289192,289150,289108,289066,289026,288985,288945,288905,288866,288828,288791,288755,288722,288692,288664,288640,288618,288600,288584,288570,288557,288546,288536,288526,288517,288507,288497,288486,288475,288463,288449,288434,288418,288402,288385,288368,288351,288336,288321,288307,288294,288281,288269,288257,288246,288236,288227,288218,288211,288205,288200,288195,288192,288190,288190,288190,288193,288197,288204,288212,288223,288235,288248,288263,288278,288293,288308,288322,288337,288350,288364,288378,288391,288404,288416,288429,288441,288453,288466,288478,288490,288501,288513,288523,288534,288544,288554,288564,288575,288585,288596,288608,288619,288630,288642,288653,288665,288677,288688,288699,288709,288717,288724,288730,288736,288744,288755,288768,288785,288802,288819,288835,288849,288860,288869,288877,288882,288886,288887,288887,288884,288880,288873,288865,288855,288844,288832,288818,288805,288791,288777,288762,288749,288735,288722,288710,288699,288690,288683,288677,288673,288671,288670,288671,288673,288677,288681,288685,288690,288694,288698,288701,288703,288704,288704,288704,288703,288703,288702,288702,288703,288704,288705,288708,288710,288713,288717,288721,288726,288729,288732,288732,288730,288726,288720,288712,288701,288689,288673,288656,288635,288611,288585,288555,288523,288488,288451,288414,288376,288337,288299,288261,288223,288185,288146,288106,288065,288023,287979,287933,287886,287837,287786,287734,287681,287627,287571,287514,287454,287392,287327,287258,287187,287113,287037,286958,286876,286793,286707,286619,286529,286438,286344,286250,286153,286055,285956,285855,285753,285650,285546,285442,285338,285235,285133,285032,284931,284831,284730,284629,284528,284426,284324,284220,284116,284011,283904,283796,283687,283577,283466,283354,283240,283125,283009,282892,282774,282654,282534,282413,282292,282171,282051,281933,281817,281703,281591,281482,281375,281270,281168,281068,280971,280876,280782,280691,280602,280514,280427,280343,280261,280182,280105,280032,279960,279891,279824,279758,279692,279627,279561,279495,279427,279358,279288,279216,279145,279072,278999,278925,278851,278778,278705,278633,278563,278494,278428,278364,278303,278246,278192,278143,278099,278059,278024,277993,277965,277940,277917,277895,277875,277856,277838,277822,277806,277791,277777,277763,277748,277733,277718,277701,277685,277668,277651,277633,277615,277596,277577,277558,277538,277517,277497,277475,277454,277432,277409,277385,277360,277334,277307,277279,277250,277220,277190,277159,277128,277096,277064,277031,276997,276962,276925,276887,276848,276808,276767,276726,276684,276643,276601,276560,276519,276479,276439,276400,276361,276322,276284,276245,276206,276168,276129,276089,276050,276010,275971,275932,275893,275854,275816,275779,275741,275704,275667,275629,275590,275550,275510,275468,275427,275385,275342,275298,275253,275207,275160,275113,275065,275016,274968,274920,274872,274823,274775,274726,274677,274628,274578,274529,274479,274430,274381,274333,274283,274234,274184,274132,274080,274027,273972,273917,273860,273802,273744,273686,273628,273571,273515,273459,273405,273352,273300,273248,273197,273145,273094,273043,272991,272938,272885,272831,272776,272720,272663,272604,272543,272482,272420,272357,272294,272232,272169,272107,272045,271984,271923,271863,271804,271746,271691,271637,271585,271535,271488,271444,271403,271365,271331,271299,271269,271242,271217,271193,271170,271148,271127,271108,271090,271073,271058,271043,271030,271017,271005,270993,270982,270971,270961,270952,270943,270935,270927,270920,270914,270909,270904,270899,270894,270889,270882,270874,270865,270854,270843,270830,270815,270800,270784,270768,270751,270735,270719,270704,270690,270677,270664,270652,270642,270632,270623,270615,270606,270597,270588,270578,270569,270561,270553,270546,270539,270533,270528,270522,270517,270511,270504,270496,270487,270476,270465,270452,270438,270423,270407,270390,270372,270354,270334,270315,270295,270275,270256,270237,270219,270203,270188,270174,270162,270152,270143,270135,270129,270123,270118,270114,270111,270108,270106,270105,270104,270104,270104,270105,270106,270108,270109,270111,270112,270113,270115,270116,270117,270117,270118,270119,270119,270119,270120,270120,270121,270121,270122,270123,270124,270124,270125,270125,270126,270127,270129,270132,270135,270140,270146,270152,270159,270167,270174,270180,270186,270191,270194,270196,270197,270197,270196,270194,270191,270188,270184,270179,270175,270169,270164,270159,270154,270149,270145,270140,270136,270132,270128,270124,270120,270116,270112,270108,270103,270099,270094,270088,270082,270074,270066,270057,270047,270036,270025,270012,269999,269986,269971,269957,269942,269927,269912,269898,269883,269869,269856,269843,269830,269818,269805,269792,269780,269767,269755,269744,269734,269724,269716,269708,269702,269696,269691,269687,269682,269678,269674,269670,269667,269665,269664,269665,269667,269671,269676,269681,269687,269693,269699,269706,269714,269721,269729,269737,269744,269752,269759,269767,269774,269781,269788,269796,269804,269812,269820,269829,269838,269847,269856,269864,269871,269877,269883,269887,269891,269894,269896,269897,269898,269899,269899,269898,269898,269898,269897,269897,269897,269897,269897,269896,269896,269895,269894,269894,269893,269892,269891,269890,269888,269887,269885,269883,269881,269878,269875,269871,269867,269863,269858,269852,269847,269841,269836,269831,269827,269823,269819,269815,269812,269809,269807,269805,269803,269802,269802,269802,269802,269803,269804,269806,269809,269812,269818,269825,269833,269843,269854,269867,269880,269895,269909,269924,269939,269954,269969,269984,269998,270011,270024,270037,270049,270061,270072,270083,270093,270103,270112,270121,270129,270137,270144,270151,270158,270164,270171,270178,270186,270195,270205,270216,270228,270241,270254,270268,270282,270296,270311,270326,270342,270358,270373,270389,270403,270417,270429,270440,270450,270459,270467,270475,270483,270491,270498,270505,270511,270517,270522,270526,270530,270533,270536,270538,270541,270543,270546,270549,270553,270558,270565,270573,270583,270594,270607,270622,270637,270653,270670,270688,270706,270725,270744,270764,270783,270802,270820,270837,270852,270867,270881,270894,270906,270918,270929,270940,270951,270962,270972,270982,270992,271002,271012,271022,271032,271042,271053,271064,271075,271087,271100,271114,271128,271144,271160,271176,271193,271211,271228,271246,271263,271281,271298,271315,271332,271350,271368,271386,271405,271424,271445,271466,271488,271512,271537,271563,271591,271619,271649,271680,271713,271746,271781,271817,271853,271891,271929,271968,272008,272050,272094,272140,272188,272238,272291,272345,272402,272462,272524,272588,272655,272724,272794,272866,272938,273010,273083,273155,273228,273301,273373,273446,273519,273591,273665,273738,273813,273889,273966,274046,274127,274209,274293,274378,274464,274552,274640,274728,274817,274907,274996,275085,275175,275265,275355,275445,275536,275627,275718,275810,275902,275994,276087,276181,276274,276368,276460,276552,276643,276732,276820,276907,276992,277076,277159,277241,277322,277402,277481,277559,277637,277714,277792,277871,277950,278031,278113,278196,278281,278366,278453,278540,278629,278719,278810,278901,278993,279086,279180,279274,279369,279465,279561,279657,279754,279850,279947,280044,280140,280236,280332,280427,280522,280617,280713,280808,280905,281003,281101,281201,281303,281405,281507,281610,281714,281818,281924,282031,282139,282250,282364,282479,282596,282714,282832,282951,283070,283189,283308,283428,283548,283670,283793,283918,284045,284174,284304,284437,284571,284705,284840,284974,285107,285239,285370,285500,285629,285758,285888,286018,286149,286281,286416,286552,286690,286829,286969,287109,287249,287388,287527,287665,287802,287937,288070,288201,288328,288453,288575,288693,288807,288918,289026,289130,289231,289330,289426,289519,289611,289701,289790,289878,289965,290052,290138,290225,290311,290396,290482,290569,290655,290741,290827,290913,290999,291085,291172,291258,291345,291431,291516,291600,291684,291766,291847,291927,292006,292083,292159,292233,292304,292373,292439,292503,292564,292622,292678,292731,292783,292832,292879,292924,292969,293012,293054,293096,293137,293178,293218,293258,293297,293335,293371,293408,293443,293476,293509,293540,293568,293595,293618,293639,293657,293672,293686,293697,293708,293717,293724,293731,293735,293739,293741,293742,293741,293739,293736,293733,293729,293725,293722,293719,293717,293716,293716,293717,293718,293719,293721,293724,293729,293735,293742,293750,293758,293766,293774,293781,293788,293795,293802,293808,293814,293819,293823,293826,293829,293832,293835,293839,293843,293848,293853,293859,293865,293871,293877,293883,293888,293893,293898,293902,293905,293908,293911,293913,293914,293915,293916,293916,293914,293912,293909,293904,293898,293891,293882,293871,293859,293846,293831,293816,293800,293784,293769,293754,293740,293727,293713,293700,293687,293673,293660,293647,293635,293623,293612,293602,293594,293586,293579,293573,293568,293564,293560,293557,293555,293554,293553,293553,293553,293553,293552,293551,293549,293547,293545,293544,293544,293545,293547,293552,293558,293566,293577,293590,293606,293623,293643,293663,293685,293707,293731,293755,293782,293809,293839,293870,293903,293939,293976,294014,294054,294095,294138,294182,294228,294274,294322,294370,294419,294467,294515,294563,294610,294656,294701,294746,294789,294831,294873,294913,294952,294992,295030,295069,295108,295147,295186,295224,295262,295299,295335,295371,295407,295442,295479,295515,295554,295594,295635,295678,295723,295768,295814,295860,295905,295948,295991,296032,296072,296110,296147,296184,296219,296255,296290,296325,296360,296396,296432,296468,296506,296544,296583,296624,296666,296709,296754,296800,296847,296896,296946,296998,297051,297106,297163,297223,297285,297349,297417,297488,297562,297640,297723,297810,297902,297999,298101,298208,298321,298438,298561,298690,298824,298964,299109,299261,299418,299582,299752,299928,300111,300298,300491,300690,300893,301100,301312,301528,301748,301972,302200,302431,302665,302902,303141,303382,303625,303869,304113,304359,304605,304851,305097,305342,305585,305828,306068,306307,306543,306777,307008,307236,307462,307684,307905,308123,308339,308553,308765,308975,309182,309387,309590,309790,309986,310180,310370,310558,310743,310924,311103,311279,311451,311620,311786,311949,312109,312266,312419,312569,312715,312857,312996,313131,313263,313392,313518,313642,313763,313882,313998,314112,314224,314334,314441,314545,314647,314746,314843,314938,315030,315120,315209,315295,315379,315461,315541,315619,315695,315771,315845,315918,315991,316064,316136,316208,316280,316351,316423,316495,316566,316638,316711,316783,316857,316930,317004,317079,317153,317227,317301,317373,317445,317516,317587,317657,317726,317796,317865,317934,318004,318074,318144,318215,318286,318356,318427,318498,318567,318636,318704,318771,318836,318901,318965,319029,319091,319153,319214,319274,319333,319392,319449,319506,319563,319619,319675,319731,319786,319840,319892,319944,319994,320044,320092,320139,320186,320232,320278,320323,320370,320417,320465,320514,320565,320616,320669,320723,320778,320834,320890,320946,321001,321056,321110,321163,321215,321266,321317,321368,321419,321469,321518,321566,321613,321659,321704,321747,321788,321828,321865,321901,321934,321966,321996,322025];function m0(i,t){let e=s=>i[s-1].s,n=[[0,0],[e(1),660],[e(3),1107],[e(5),2300],[e(6)-200,2391],[e(6),2591],[e(7),2839],[e(8),3248],[e(11),4262],[e(12),5098],[e(14),5743],[t-520,Uc-520],[t,Uc]];return s=>{let r=1;for(;s>n[r][0];)r++;let[o,a]=n[r-1],[l,c]=n[r],u=(s-o)/(l-o),h=u*u*(3-2*u);return s+(a-o)*(1-h)+(c-l)*h}}function g0(i,t,e){let n=Ys.length,s=Math.min(...Ys);i.forEach((r,o)=>{let l=t(o*e/i.length)*n/Uc,c=Math.floor(l),u=l-c,h=Ys[(c+n-1)%n],d=Ys[c],f=Ys[(c+1)%n],m=Ys[(c+2)%n],x=(h*(1-u)**3+d*(4-6*u*u+3*u**3)+f*(1+3*u+3*u*u-3*u**3)+m*u**3)/6;r.y=(x-s)/1e3})}var Te=4048*1.609344,En=i=>(i%Te+Te)%Te,he=(i,t,e)=>Math.max(t,Math.min(i,e)),Qn=(i,t,e)=>i+(t-i)*e,fx=[[630,944],[320,944],[112,944],[78,936],[52,913],[39,878],[18,723],[11,650],[11,578],[17,552],[36,535],[65,531],[300,565],[386,584],[477,618],[758,717],[910,760],[957,764],[977,757],[985,740],[977,543],[974,525],[960,507],[941,503],[810,504],[778,498],[753,482],[567,246],[550,234],[534,235],[518,245],[455,298],[420,316],[379,323],[341,314],[305,292],[282,258],[274,212],[282,170],[307,133],[348,108],[409,93],[614,55],[665,50],[693,55],[726,74],[913,243],[965,283],[1087,353],[1167,381],[1249,405],[1270,416],[1280,439],[1274,466],[1235,562],[1176,628],[1162,663],[1162,707],[1193,813],[1198,878],[1190,915],[1163,940],[1126,947],[883,946]],Ru=new fi(fx.map(([i,t])=>new N(i-630,0,t-944)),!0);Ru.arcLengthDivisions=12e3;var Kr=Te/Ru.getLength(),gs=6500,Nc=Array.from({length:gs},(i,t)=>Ru.getPointAt(t/gs).multiplyScalar(Kr)),ga=i=>Nc[(i+gs)%gs],Ii=[[55,915,"Turn One"],[15,710,"Turn Two"],[25,542,"Turn Three"],[394,585,"Moraine Sweep"],[978,756,"Turn Five"],[965,511,"Turn Six"],[764,490,"Hurry Downs"],[548,233,"Turn Eight"],[434,311,"Carousel"],[302,136,"Carousel Exit"],[691,55,"The Kink"],[1275,422,"Canada Corner"],[1161,686,"Bill Mitchell Bend"],[1185,924,"Turn Fourteen"]].map(([i,t,e],n)=>{let s=new N(i-630,0,t-944).multiplyScalar(Kr);return{s:Nc.reduce((o,a,l)=>a.distanceToSquared(s)<ga(o).distanceToSquared(s)?l:o,0)*Te/gs,name:e,n:n+1}}),_0=m0(Ii,Te);g0(Nc,_0,Te);var Eu=[[0,9.4],[130,9.55],[420,9.55],[515,8.9],[590,8.9],[655,9.3],[720,9],[830,8.9],[1040,9.05],[1107,9.45],[1160,9.4],[1220,8.95],[1350,8.85],[1610,9],[1870,8.8],[2050,8.8],[2130,9],[2240,8.9],[2300,9.35],[2350,9.05],[2470,8.85],[2540,9],[2591,9.4],[2660,9],[2760,8.9],[2839,9.2],[2920,8.9],[3060,8.8],[3170,9],[3248,9.3],[3320,8.9],[3410,9.1],[3580,8.9],[3700,9.05],[3860,9.1],[4040,8.95],[4170,8.95],[4250,9.2],[4350,9.1],[4430,8.85],[4590,8.95],[4670,8.85],[4800,8.95],[4950,8.8],[5050,9.1],[5098,9.35],[5170,9.2],[5250,9],[5400,8.9],[5550,9],[5660,9.15],[5743,9.35],[5830,8.95],[6060,8.85],[6190,9.25],[6300,9.25],[6439,9.4]];function Zs(i){let t=_0(En(i)),e=Eu.findIndex(l=>l[0]>t),[n,s]=Eu[e-1],[r,o]=Eu[e],a=(t-n)/(r-n);return Qn(s,o,a*a*(3-2*a))/2}var xs=i=>Zs(i)+.12,Js=2.3,x0=Nc.map((i,t)=>{let e=ga(t+3).clone().sub(ga(t-3)).normalize(),n=new N(-e.z,0,e.x).normalize(),s=ga(t+12).clone().add(ga(t-12)).addScaledVector(i,-2).dot(n)/(12*Te/gs)**2;return{p:i,dir:e,right:n,k:s}});function ge(i,t=0){let e=En(i)*gs/Te,n=Math.floor(e),s=e-n,r=x0[n],o=x0[(n+1)%gs],a=r.right.clone().lerp(o.right,s).normalize();return{p:r.p.clone().lerp(o.p,s).addScaledVector(a,t),dir:r.dir.clone().lerp(o.dir,s).normalize(),right:a,k:Qn(r.k,o.k,s)}}function y0(i){return Ii.find(t=>t.s>En(i)-27)||Ii[0]}function xa(i){let{x:t,z:e}=ge(i).p;return[+(t/Kr+630).toFixed(1),+(e/Kr+944).toFixed(1)]}var v0=i=>[i.x/Kr+630,i.z/Kr+944];var Qi=[[64,-63],[64,34],[57,39],[30,39],[30,65],[-70,121],[-74,48],[-77,49],[-77,119],[-91,141],[-128,141],[-135,130],[-135,78],[-113,73],[-113,54],[-230,54],[-230,37],[-222,37],[-222,-46],[-230,-46],[-230,-65],[-78,-65]],Cu=[[-158,35,114,5],[-181,-49,70,4],[-73,80,4,66],[42,17,10,25],[30,24,6,6],[-64,13,7,3]],Iu=[[21,8,0,2634564],[-18,8,2,15000542],[11,34,4,7876648],[-31,52,1,3424593],[-102.5,-24.75,3,12174027],[-180.5,-1.25,5,2573147]],_a=[];for(let i of[-10,-46])for(let t of[34,70])(i!==-10||t<65)&&_a.push([i,t]);for(let i of[-106,-151,-198])for(let t of[-37,14])_a.push([i,t]);var Pu=[9,13,17,21,25,29],dx=[[-11,-28,114,48],[-61,-27,23,54],[0,-2,10,5],[24,-3,20,4],[-24,-3,20,4],...[-1,1].flatMap(i=>[[i*24,-.25,13,.8],[i*5.6,5,.38,.38],[i*4,1.6,1.1,1.1],...Pu.map(t=>[i*t,3.7,.12,.12])]),...Iu.map(([i,t])=>[i,t,1.95,5,t>20?-.31:0]),..._a.map(([i,t])=>[i,t,.65,.65])],px=Qi.map(([i,t],e)=>{let[n,s]=Qi[(e+1)%Qi.length];return[i,t,n-i,s-t]});function mx(i,t,e){for(let[n,s,r,o,a=0]of dx){let l=Math.cos(a),c=Math.sin(a),u=Math.max(0,Math.abs((i-n)*l-(t-s)*c)-r/2),h=Math.max(0,Math.abs((t-s)*l+(i-n)*c)-o/2);if(u*u+h*h<e*e)return!0}return!1}function M0(i,t){let e=!1,n=1/0;for(let[s,r,o,a]of px){let l=he(((i-s)*o+(t-r)*a)/(o*o+a*a),0,1);n=Math.min(n,(i-s-o*l)**2+(t-r-a*l)**2),r>t!=r+a>t&&i<s+o*(t-r)/a&&(e=!e)}return Math.sqrt(n)*(e?-1:1)}function gx(i,t){let e=M0(i,t),n=.15*he(1-Math.abs(e)/.49,0,1)-.075*he(e/.49,0,1);for(let[s,r,o,a]of xx){let l=Math.min(o/2-Math.abs(s-i),a/2-Math.abs(r-t));n=Math.max(n,.17*he(.5+l/.64,0,1))}return n}var xx=[...Cu,[0,3,16,6],[-21,1.7,26,5],[21,1.7,26,5]];function Bc({x:i,z:t,yaw:e},n){let s=Math.sin(e),r=-Math.cos(e),o=n.base,a=n.width*.84,l=(x,g)=>gx(i+(x*s*o-g*r*a)/2,t+(x*r*o+g*s*a)/2),c=l(1,-1),u=l(1,1),h=l(-1,-1),d=l(-1,1),f=new N(s,(c+u-h-d)/(2*o),r).normalize(),m=new N(-r,(u+d-c-h)/(2*a),s);return m.addScaledVector(f,-f.dot(m)).normalize(),{p:new N(i,(c+u+h+d)/4,t),dir:f,right:m,k:0}}var Fc=class{free=!0;bots=[];player={x:0,z:41,yaw:0,v:0,steer:0,cooldown:0,reverse:!1};constructor(t){this.spec=t}update(t,{gas:e,brake:n,steer:s}){let r=this.player,o=this.spec;r.cooldown=Math.max(0,r.cooldown-t),r.steer+=(s-r.steer)*(1-Math.exp(-t*8)),r.v||(r.reverse=n&&!e),r.braking=r.reverse?e:n;let a=r.reverse?n:e,l=r.braking?-12*o.braking:a?r.reverse?3:o.power:-1.1-.03*r.v;r.v=he(r.v+t*l,0,r.reverse?7:o.top);let c=t*r.v*(r.reverse?-1:1),u=r.yaw+c*r.steer*Math.min(.59/o.base,11*o.grip/Math.max(1,r.v*r.v)),h=Math.sin(u),d=-Math.cos(u),f=r.x+h*c,m=r.z+d*c;if(M0(f,m)>8){r.v=0;return}for(let x=-2;x<=2;x++){let g=x*(o.length-o.width)/4;if(mx(f+g*h,m+g*d,o.width/2)){r.v>2&&(r.cooldown=1),r.v=0;return}}Object.assign(r,{x:f,z:m,yaw:u})}};var b0={type:"Open-wheel",length:5.3,width:2.06,height:1.33,base:3.33,radius:.37,top:93,power:16,grip:1,braking:1},un={...b0,id:"formula",name:"McLaren MCL40",team:"McLaren",driver:"Oscar Piastri",number:"81",paint:"Papaya",color:16740608},Oc={...b0,id:"redbull",name:"Red Bull RB22",team:"Red Bull Racing",driver:"Max Verstappen",number:"3",paint:"Racing blue",color:1193643},zc=[un,Oc,{id:"passat",name:"Volkswagen Passat",year:2013,paint:"Black",color:1382432,type:"Sedan",length:4.87,width:1.83,height:1.49,base:2.8,radius:.33,top:59,power:5.8,grip:.87,braking:.85},{id:"atlas",name:"Volkswagen Atlas",year:2018,paint:"White",color:15987953,type:"SUV",length:5.04,width:1.99,height:1.77,base:2.98,radius:.38,top:53,power:5.3,grip:.73,braking:.74},{id:"odyssey",name:"Honda Odyssey",year:2009,paint:"Light blue",color:8896229,type:"Minivan",length:5.13,width:1.96,height:1.75,base:3,radius:.35,top:51,power:5,grip:.71,braking:.72},{id:"element",name:"Honda Element",year:2003,paint:"Gray",color:9541275,type:"SUV",length:4.3,width:1.82,height:1.79,base:2.58,radius:.35,top:48,power:4.6,grip:.75,braking:.76},{id:"camry",name:"Toyota Camry",year:1999,paint:"Gray",color:8554643,type:"Sedan",length:4.79,width:1.78,height:1.41,base:2.67,radius:.31,top:55,power:5.1,grip:.82,braking:.8},{id:"tempo",name:"Ford Tempo",year:1992,paint:"White",color:16184812,type:"2-door coupe",length:4.49,width:1.73,height:1.34,base:2.54,radius:.3,top:49,power:4.6,grip:.81,braking:.76},{id:"prizm",name:"Geo Prizm",year:1992,paint:"Mauve",color:11829143,type:"4-door sedan",plate:"MIKYFOO",length:4.335,width:1.655,height:1.33,base:2.43,radius:.287,top:48,power:4.45,grip:.81,braking:.77},{id:"crown",plate:"GETOCRZR",name:"Ford Crown Victoria",year:1989,paint:"Light gray",color:12501444,type:"Sedan",length:5.36,width:1.97,height:1.41,base:2.9,radius:.34,top:54,power:4.9,grip:.7,braking:.7}],Lu=zc.filter(i=>i.year);function jr(i,t){let e=Lu[i%Lu.length];return e.id===t?.id?Lu.at(-1):e}function $s(i){let t={passat:.26,atlas:.32,odyssey:.36,element:.34,camry:.25,tempo:.235,prizm:.23,crown:.24};return[-i.width*.202,i.height-t[i.id],i.id==="odyssey"?-.21:i.id==="atlas"?-.07:.035]}function T0(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ke,c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=S0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let m=S0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function S0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new cn(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<e;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function Jt(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new Vo(n);return r.colorSpace=Mn,r.anisotropy=4,r}function $t(i,t,e,n=0,s=0,r=0){let o=new rn(t,e);return o.position.set(n,s,r),i.add(o),o}var Du=new Map;function Qr(i){return i.isMaterial?i:(Du.has(i)||Du.set(i,new Ji({color:i,roughness:.63})),Du.get(i))}var _x=new An,yx=new Os(1,20,14);function q(i,t,e,n,s,r,o,a){let l=$t(i,_x,Qr(t),e,n,s);return l.scale.set(r,o,a),l}function Zt(i,t,e,n,s,r,o,a){let l=$t(i,yx,Qr(t),e,n,s);return l.scale.set(r,o,a),l}var vx=new Fs(1,1,1,10);function Bt(i,t,e,n,s){let r=new N(...e),o=new N(...n),a=o.clone().sub(r),l=$t(i,vx,Qr(t),...r.lerp(o,.5).toArray());return l.scale.set(s,a.length(),s),l.quaternion.setFromUnitVectors(new N(0,1,0),a.normalize()),l}function be(i,t,e,n,s,r,o,a,l){let c=Jt(768,Math.max(64,Math.round(768*l/a)),(u,h,d)=>{u.fillStyle=n,u.fillRect(0,0,h,d),u.fillStyle=e,u.textAlign="center",u.textBaseline="middle",u.font="italic 900 "+d*.78+"px Arial",u.fillText(t,h/2,d*.54,h*.92)});return $t(i,new we(a,l),new se({map:c,transparent:n==="transparent"}),s,r,o)}function qt(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.material.transparent)continue;e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix),e.material.map||n.deleteAttribute("uv"),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e)}for(let[e,n]of t)$t(i,T0(n),e)}function Ks(i,t){i.position.copy(t.p),i.quaternion.setFromRotationMatrix(new Ie().makeBasis(t.right,t.right.clone().cross(t.dir),t.dir.clone().negate()))}function on(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}var Mx=[["American History X","#ddd9ce","#fff"],["Fight Club","#250d24","#ffd7ec"],["The Matrix","#010e12","#aeffcd"],["Office Space","#fffaf0","#262222"],["A Night at the Roxbury","#180933","#64f9ff"],["Gladiator","#e8b361","#ffe8b0"],["There's Something About Mary","#fff6eb","#ab1536"],["Blade","#110e18","#ddd"],["Rush Hour","#f5251e","#ffe051"],["American Pie","#fff1cc","#492629"],["Eyes Wide Shut","#220d40","#ffda93"],["Mission: Impossible 2","#211619","#ffdeaf"],["American Psycho","#e6e5de","#1b2532"],["Snatch","#ffd321","#181716"]];function w0(i){let[t,e,n]=Mx[i],s=on(272+i),r=Jt(400,600,o=>{o.scale(4/3,4/3);let a=(d,f,m,x,g,p=0)=>{o.fillStyle=d,o.beginPath(),o.roundRect(f,m,x,g,p),o.fill()},l=(d,f)=>{o.fillStyle=d,o.fill(new Path2D(f))},c=(d,f,m,x)=>{o.fillStyle=d,o.beginPath(),o.arc(f,m,x,0,Math.PI*2),o.fill()};function u(d,f,m,x=n,g="Arial",p=268){o.fillStyle=x,o.font="900 "+m+"px "+g,o.textAlign="center",o.fillText(d,150,f,p)}function h(d,f,m=195){o.save(),o.translate(150,m),o.rotate(d),o.translate(-150,-m),f(),o.restore()}switch(a(e,0,0,300,450),t){case"American History X":for(let d=0;d<12;d++)a("#66635e",0,20+d*24,300,1);l("#191919","M0 0H90L150 97 217 0H300L199 151 300 284H202L146 207 91 284H0L99 144Z"),a("#181818",0,284,300,166),u("AMERICAN",339,48),u("HISTORY",391,54,"#ece9df","Arial",196),h(-.12,()=>u("X",265,230,"#b4181d"));break;case"Fight Club":for(let d=0;d<120;d++){let f=s()*300,m=s()*450,x=s()*17;c("#ff8abe38",f,m,x),c(e,f+1,m+1,x*.87)}h(-.28,()=>{a("#9b245e",21,112,258,186,37),a("#fd61ad",21,94,258,182,37),a("#ff96cc",32,104,236,160,28),a("#ee509e",36,110,228,150,25),u("FIGHT",181,75,"#ffe1ee","Arial",202),u("CLUB",244,75,"#ffe1ee","Arial",202)});break;case"The Matrix":o.font="bold 14px monospace";for(let d=0;d<300;d+=13){let f=s()*260+36;for(let m=f;m>0;m-=14)o.fillStyle=m===f?"white":"rgba(35,253,134,"+s()+")",o.fillText(s()>.5?"1":"0",d,m)}u("T H E",313,24),u("MATRIX",384,74,n,"Georgia");break;case"Office Space":a("#222838",102,85,96,172,42);for(let d=0;d<43;d++){let f=81+s()*99,m=68+s()*190;h(s()*.4-.2,()=>{a("#241b1c33",f+2,m+4,43,43),a(d%2?"#ffdc27":"#ffed65",f,m,43,43),a("#a7752566",f+6,m+11,27,1)})}u("office",351,69,"#cb241c"),u("space",397,67);break;case"A Night at the Roxbury":for(let d=0;d<24;d++)h(d*Math.PI/12,()=>a("#c028912e",149,-90,13,285));c("#ff40b1",150,163,102);for(let d=-9;d<=9;d++)for(let f=-9;f<=9;f++)d*d+f*f<80&&a(["#70f5ff","#fbf7ff","#525dcf","#d42bad"][Math.floor(s()*4)],144+d*11,157+f*11,10,10);u("A NIGHT AT THE",319,29),u("ROXBURY",383,69,"#ff5cca");break;case"Gladiator":c("#fff0be",151,135,89),l("#995726","M0 160L300 82V450H0Z");for(let d=0;d<8;d++){let f=145-10*d;a("#492c1d",d*40,f+60,29,180,15),a("#492c1d",d*40,f+10,29,44,14)}l("#221d1a","M0 273L300 222V450H0Z"),u("GLADIATOR",359,48,n,"Georgia");break;case"There's Something About Mary":for(let d=0;d<12;d++)h(d*Math.PI/6,()=>a("#ffc527",132,29,36,108,18),160);c("#e94157",150,160,51),o.save(),o.translate(0,-35),l("#fff","M150 228C74 171 139 151 150 181C161 151 226 171 150 228"),o.restore(),u("there\u2019s something",304,29),u("about",333,30),u("Mary",399,83,"#eb324a","Georgia");break;case"Blade":c("#b21426",150,158,111);for(let d=0;d<4;d++)l(d%2?"#181520":"#fff3ec","M"+(d*60+80)+" 0l32 0 -127 316Z");u("B L A D E",377,65);break;case"Rush Hour":for(let d=0;d<17;d++)h(-.55,()=>a("#ffad28",-100,20+d*19,s()*420,5));o.save(),o.translate(0,-27),c("#191418",150,157,111),c("#ffdd42",150,157,99),l("#15151a","M141 73H159V151L223 180 216 196 141 165Z"),o.restore(),h(-.1,()=>{u("RUSH",324,78,"#15151a"),u("HOUR",392,83,"white")});break;case"American Pie":c("#774335",150,161,119),c("#eb9b37",150,155,117),c("#af3b22",150,155,99);for(let d of[-.72,.72])h(d,()=>{for(let f=-3;f<=3;f++){let m=Math.sqrt(1e4-(f*29)**2);a("#ffca6a",143+f*29,155-m,14,m*2,6)}},155);u("AMERICAN",331,46,"#234e89"),u("PIE",398,83,"#c62428");break;case"Eyes Wide Shut":for(let d=0;d<9;d++)c("#4f1d64",d*39,0,83);l("#e4ad54","M15 111Q105 98 150 150Q195 98 285 111Q274 223 186 204L150 244 114 204Q26 223 15 111");for(let d of[-1,1])h(d*.23,()=>a(e,150+d*69-38,151,76,33,17));u("EYES",294,51,n,"Georgia"),u("WIDE",345,51,n,"Georgia"),u("SHUT",395,51,n,"Georgia");break;case"Mission: Impossible 2":for(let d=0;d<165;d++)h(-.48,()=>a(d%2?"#ff4113":"#ff9d13",s()*330,s()*299,s()*164,s()*6));u("2",269,280,"#ff5411"),u("MISSION:",340,51),u("IMPOSSIBLE",387,47,"white");break;case"American Psycho":l("#202635","M0 36L150 283 300 36V450H0Z"),l("#ab1627","M117 54H183L162 94 182 239 150 286 118 239 138 94Z");for(let d=0;d<51;d++)c("#b01a29",s()*150,s()*172,s()**3*10);u("AMERICAN",333,47,"white","Georgia"),u("PSYCHO",384,55,"#ff393c","Georgia");break;case"Snatch":h(-.17,()=>{l(n,"M25 133L75 76H225L275 133 150 278Z"),l(e,"M53 126L78 95 103 126ZM119 126L150 94 181 126ZM197 126L222 95 247 126ZM54 142H101L131 233ZM117 142H183L150 249ZM199 142H246L169 233Z")}),u("snatch.",374,92)}for(let d=0;d<9500;d++)a(d%2?"#ffffff1a":"#00000015",s()*300,s()*450,1,1);for(let d=0;d<3;d++)for(let f=49;f<250;f+=4)a(n,f,417+d*5,s()*3,3)});return r.name=t,r}var an=5.85,Uu=[[0,13,an],[310,17,an],[440,16,13],[530,18,21],[625,25,31],[720,49,38],[800,30,27],[920,14,19],[1080,16,25],[1160,46,38],[1240,26,28],[1370,17,28],[1530,13,13],[1640,15,16],[1800,14,12],[2050,13,12],[2250,14,17],[2300,20,22],[2360,17,54],[2430,19,27],[2550,14,17],[2600,12,12],[2660,16,38],[2720,18,28],[2820,19,23],[2930,36,31],[3040,22,24],[3230,16,17],[3315,17,43],[3380,15,27],[3430,12,13],[3510,29,23],[3660,41,32],[3840,39,32],[3980,18,22],[4140,14,14],[4340,23,27],[4450,13,14],[4650,10,11],[4960,11,12],[5100,13,12],[5190,44,16],[5280,22,12],[5420,12,16],[5550,16,34],[5640,20,32],[5750,19,25],[5840,43,30],[5920,22,17],[6030,15,14],[6160,12,an],[6300,12,an],[Te,13,an]];function fn(i,t){if(t>0&&Fu(gi(i)))return an;let e=En(i),n=Uu.findIndex(a=>a[0]>e),s=t<0?1:2,r=Uu[n-1],o=Uu[n];return Qn(r[s],o[s],(e-r[0])/(o[0]-r[0]))}var gi=i=>En(i+Te/2)-Te/2,Re=i=>(i=he(i,0,1),i*i*(3-2*i)),C0=i=>3+11*Re((i+545)/146)*Re((531-i)/170),Fu=i=>i>=-398&&i<=348,Bu=i=>i>=-541&&i<=520;function Qs(i){let t=xs(i);return Qn(t,20.56,Re((i+545)/146)*Re((529-i)/180))}var Fn=5,re=521,Pi=-1300,Li=-1800,$e=new Float32Array(re*re),js=new Float32Array(re*re).fill(9999),Nu=new Float32Array(re*re),I0=(i,t)=>Math.round((t-Li)/Fn)*re+Math.round((i-Pi)/Fn),A0=(i,t,e,n,s,r)=>Math.exp(-(((i-e)/s)**2+((t-n)/r)**2)),E0=!1;function bx(){if(E0)return;E0=!0;for(let e=0;e<Te;e+=4){let{p:n,right:s}=ge(e),r=I0(n.x,n.z);for(let o=-38;o<=38;o++)for(let a=-38;a<=38;a++){let l=r+o*re+a,c=Pi+l%re*Fn-n.x,u=Li+(l/re|0)*Fn-n.z,h=c*c+u*u;if(h>=js[l]**2)continue;let d=Math.sqrt(h),f=Math.sign(c*s.x+u*s.z);js[l]=d,Nu[l]=e;let m=fn(e,f)+6,x=Re((d-m)/37)*3.2;e>2170&&e<2640&&f>0&&(x+=10*Re((d-m)/47)),e>4340&&e<5290&&f>0&&(x+=15*Re((d-m)/60)),e>3400&&e<4e3&&f<0&&(x+=6*Re((d-m)/45)),Math.abs(gi(e))<520&&f>0&&(x=0),e>2750&&e<3390&&f>0&&(x*=.25),$e[l]=n.y+x}}let i=new Float32Array(re*re),t=$e.slice();for(let e=0;e<re*re;e++){let n=Pi+e%re*Fn,s=Li+(e/re|0)*Fn,o=24+(7*Math.sin(n*.021+s*.009)+5*Math.cos(n*.033-s*.018)+7*Math.sin(s*.035))+14*A0(n,s,-420,-65,450,280)-20*A0(n,s,350,-896,720,420);$e[e]=Qn($e[e],o,Re((js[e]-72)/115)),i[e]=$e[e]}for(let e=0;e<56;e++){for(let n=re+1;n<re*(re-1)-1;n++){let s=Re((js[n]-9)/38);s&&(i[n]=Qn($e[n],($e[n-1]+$e[n+1]+$e[n+re]+$e[n-re])*.25,s))}$e.set(i)}for(let e=0;e<re*re;e++){if(js[e]<70){let s=Nu[e],r=ge(s),o=Pi+e%re*Fn-r.p.x,a=Li+(e/re|0)*Fn-r.p.z,l=Math.sign(o*r.right.x+a*r.right.z),c=l>0&&Bu(gi(s))?Math.max(22,fn(s,l)):fn(s,l),u=Re((js[e]-c-3)/14);$e[e]=Qn(t[e]-.37,$e[e]-.12,u)}let n=Math.min(e%re,re-e%re-1,e/re|0,re-1-(e/re|0));$e[e]=Qn(-23,$e[e],Re(n/34))}}function Bn(i,t){let e=he((i-Pi)/Fn,0,re-1.001),n=he((t-Li)/Fn,0,re-1.001),s=Math.floor(e),r=Math.floor(n),o=r*re+s,a=e-s,l=n-r;return a+l<=1?$e[o]*(1-a-l)+$e[o+1]*a+$e[o+re]*l:$e[o+re+1]*(a+l-1)+$e[o+re]*(1-a)+$e[o+1]*(1-l)}var P0=[[[720,-950],[885,-720],[917,-386],[905,100],[858,216],[522,274],[0,283],[-820,278],[-960,162]],[[-980,180],[-954,-390],[-919,-651],[-900,-1240]],[[870,117],[630,113],[378,122],[300,54],[285,-117],[370,-150],[502,-178],[570,-271],[554,-438],[493,-511],[440,-524],[425,-646],[354,-695]],[[-880,-538],[-648,-590],[-423,-564],[-236,-516],[-212,-400],[-188,-268],[-121,-196],[0,-139],[285,-117]],[[-746,-278],[-584,-268],[-432,-211],[-386,-99],[-258,-92],[-60,-123],[160,-145],[283,-201],[318,-295],[372,-330],[418,-450]],[[-236,-516],[-192,-670],[-195,-779],[-193,-913],[-174,-1046],[-193,-1181]],[[-361,-902],[-308,-830],[-194,-854],[-44,-933],[26,-901],[92,-799]],[[-800,88],[-551,114],[-250,126],[-213,57],[-8,64],[124,75],[287,54]],[[-453,95],[-524,27],[-560,-160],[-581,-265]],[[-328,-27],[-329,-121],[-210,-132],[-210,-21]],[[476,-63],[639,-102],[775,-90],[873,29]]],R0=[[-300,-127,495,102],[-238,-176,235,55],[-57,-203,92,38],[161,-105,101,80],[471,-107,103,68],[511,-302,36,38],[13,-708,145,50]],kc=[[42,-846],[10,-875],[-24,-900],[-51,-918],[-62,-901],[-22,-851],[37,-793],[66,-757],[102,-739],[147,-737],[171,-755],[157,-775],[109,-775],[81,-788],[85,-810],[103,-827],[121,-807],[155,-794],[187,-789],[207,-811],[184,-834],[142,-863],[113,-878],[87,-870],[71,-885],[86,-907],[68,-923],[44,-917],[53,-882],[63,-858],[46,-839],[10,-820]];function Sx(i,t){for(let e of P0)for(let n=1;n<e.length;n++){let[s,r]=e[n-1],o=e[n][0]-s,a=e[n][1]-r,l=he(((i-s)*o+(t-r)*a)/(o*o+a*a),0,1);if((s+l*o-i)**2+(r+l*a-t)**2<81)return!0}return!1}function L0(i){bx();let t=on(1839),e=[];for(let l=-1430;l<400;l+=9)for(let c=-1070;c<1070;c+=9){let u=c+t()*8,h=l+t()*8,d=I0(u,h),f=js[d],m=Nu[d],x=t();if(f<fn(m,1)&&f<fn(m,-1))continue;let g=ge(m),p=(u-g.p.x)*g.right.x+(h-g.p.z)*g.right.z>0?1:-1;if(f<fn(m,p)+7||u>-490&&u<306&&h>-240&&h<72||u>260&&u<750&&h>-432&&h<145||u>-160&&u<290&&h<-541&&h>-962||u<-472&&h<-65&&h>-436&&u>-723&&t()>.08||R0.some(([T,E,_,R])=>u>T-8&&u<T+_+8&&h>E-8&&h<E+R+8))continue;let y=m>4370&&m<5360||m>3490&&m<4230&&p<0||m>1690&&m<2190&&p>0,v=Math.sin(u*.029+h*.018)+Math.sin(h*.047)+Math.cos(u*.056-h*.008),b=f<82&&(m<850||m>5550||m>1040&&m<1630||m>2190&&m<3530||m>3540&&m<4050&&p>0);x>(y&&f<146?.9:b?.035:v>.1?.77:.065)||Sx(u,h)||f<62&&[702,1165,2358,2908,3314,5839].some(T=>Math.abs(T-m)<80)||m>5050&&m<5350&&f<fn(m,p)+22||e.push({x:u,z:h,h:10+t()*12,tint:.65+t()*.49})}let n=(re-1)*Fn,s=Jt(3072,3072,(l,c)=>{l.scale(c/n,c/n),l.translate(-Pi,-Li),l.fillStyle="#849846",l.fillRect(Pi,Li,n,n);for(let h=0;h<36e3;h++)l.fillStyle=t()<.5?"#62713924":"#b5b96920",l.beginPath(),l.ellipse(Pi+t()*n,Li+t()*n,5+t()*23,5+t()*18,0,0,6.29),l.fill();l.lineJoin="round",l.lineCap="round";function u(h,d,f){l.lineWidth=d,l.strokeStyle=f,l.beginPath(),h.forEach(([m,x])=>l.lineTo(m,x)),l.stroke()}for(let h of P0)u(h,9,"#a7a28b"),u(h,6.5,"#797973");for(let[h,d,f,m]of R0){l.fillStyle="#818182",l.fillRect(h,d,f,m);for(let x=h+5;x<h+f;x+=6)l.fillStyle="#cccac1",l.fillRect(x,d+2,.55,11),l.fillRect(x,d+m-13,.55,11)}u([...kc,kc[0]],10,"#c7baa3"),u([...kc,kc[0]],7,"#545553");for(let{x:h,z:d,h:f}of e)l.fillStyle="#19241169",l.beginPath(),l.ellipse(h+4,d+3,f*.52,f*.37,.5,0,6.29),l.fill()});s.flipY=!1;let r=new we(n,n,re-1,re-1);r.rotateX(-Math.PI/2),r.translate(Pi+n/2,0,Li+n/2);for(let l=0;l<re*re;l++)r.attributes.position.setY(l,$e[l]),r.attributes.uv.setY(l,(l/re|0)/(re-1));r.computeVertexNormals();let o=new Kn({map:s});for(let l=0;l<re-1;l+=65)for(let c=0;c<re-1;c+=65){let u=new ke,h=[];for(let d of["position","normal","uv"])u.setAttribute(d,r.attributes[d]);for(let d=l;d<l+65;d++)for(let f=c;f<c+65;f++){let m=d*re+f;h.push(m,m+re,m+1,m+re,m+re+1,m+1)}u.setIndex(h),u.boundingSphere=new wi(new N(Pi+(c+32.5)*Fn,20,Li+(l+32.5)*Fn),241),$t(i,u,o)}let a=$t(i,new we(16e3,16e3),new se({color:7439180}),0,-23,0);return a.rotation.x=-Math.PI/2,a.userData.ground=!0,e}var Vc=(i,t)=>[[645,810,-1],[1115,1243,-1],[2298,2416,1],[2614,2724,1],[2890,3e3,-1],[3260,3371,1],[3500,3912,-1],[5140,5260,-1],[5794,5930,-1]].some(([e,n,s])=>s===t&&i>=e&&i<n);var On=-106,Ou=16.35,zu=4.2,Tx=22.352;function D0(i,t){let e=i.player;if(i.inPit||e.crash>0||t<-629||t>-480)return;let n=t>=-540&&e.x>Zs(e.s)&&e.steer>.35;!i.pitRequested&&!n||(i.inPit=!0,i.pitRequested=!1,i.entryX=e.x,i.entryAt=t,i.pitShift=0,i.serviced=!1,i.service=0)}function U0(i,t,e){let n=i.player,s=n.v;t<348&&(n.v=Math.min(n.v,Math.sqrt(Tx**2+Math.max(0,-398-t)*46)));let r=On-t;i.serviced||(n.v=Math.min(n.v,Math.sqrt(20*Math.max(0,r))),r<=n.v*e+.001&&(n.s+=r,n.v=0,i.service+=e,i.service>=zu&&(i.serviced=!0,i.service=0,n.wear=0,n.damage=0,i.stops++))),n.braking=n.braking||s>n.v||i.service>0;let o=Re((t-i.entryAt)/(-420-i.entryAt)),a=Re((t-On+43)/39)*Re((On+42-t)/38);i.pitShift=he(i.pitShift+n.steer*e*Math.min(4,n.v*.24),-3.4,2.6);let l=C0(t)+i.pitShift*Re((t+399)/46)*Re((355-t)/46),c=n.x;n.x=Qn(i.entryX,Qn(l,Ou,a),o),n.side=(n.x-c)/e,n.steer*=1-a,t>=533&&(i.inPit=!1)}var wx=[[521,-34,86,13,6],[558,-370,32,23,8],[524,-331,20,12,5,3234627],[22,-81,34,21,7],[-45,-74,21,14,4,9258289],[-218,-165,32,49,7],[-278,-48,37,14,5],[367,-415,27,16,6,4812359],[722,-181,27,14,5],[714,-272,28,19,6],...Array.from({length:8},(i,t)=>[-99-t*11,48,8,11,4,8869698])];function N0(i,t){let e=on(12321),n=6383218,s=12105390,r=2703442,o=15790061,a=2303530,l=[16119016,3164795,13055521,15963928,3749697,4355444,15263713],c=()=>l[Math.floor(e()*l.length)],u=new Map,h=new tn;function d(_,R,M,S,A,D,L,U=0){let k=Math.floor(_/190)+":"+Math.floor(M/190);u.has(k)||u.set(k,[]),h.position.set(_,R,M),h.rotation.y=U,h.scale.set(S,A,D),h.updateMatrix(),u.get(k).push([h.matrix.clone(),L])}function f(_,R,M,S,A,D,L){let{p:U,right:k}=ge(_,R);d(U.x,U.y+M,U.z,S,A,D,L,Math.atan2(-k.z,k.x))}function m(_,R,M,S,A=27,D=!1){let L=t(_);for(let U of[-1,1]){let k=U*A*.5;q(L,s,k,3,0,2.2,7,8),q(L,s,k+U*3.6,2.68,0,6,7,7.4),q(L,6717753,k+U*8,2.4,0,11,6,10).rotation.z=-U*.4}q(L,n,0,6.66,0,A+7,2.55,8),q(L,o,0,8,0,A+7,.18,8.4);for(let U of[-1,1]){be(L,R,S,M,0,6.67,U*4.03,A+6.98,2.58).rotation.y=U===1?0:Math.PI,q(L,n,0,8.9,3.6*U,A+7,.11,.1);for(let k=-A/2;k<A/2;k+=3)q(L,n,k,8.5,3.6*U,.1,.9,.1)}if(D){q(L,16300580,-1,10.74,0,16,3.52,2.65),be(L,"SARGENTO","#fff0a8","#291710",-1,10.7,1.36,10,2.5),q(L,15381287,8.6,10,0,3.12,3,2.65),q(L,r,9.14,10.64,0,2.11,1.16,2.72);for(let U of[-7.9,-6.6,5.6,6.8,9.52])Bt(L,a,[U,8.68,-1.3],[U,8.68,1.3],.65)}qt(L)}m(1530,"WE\u2019RE REAL CHEESE PEOPLE","#251c13","#ffda52",30,!0),m(2594,"C O R V E T T E","#19202a","#ffffff",26),m(3432,"ROAD  AMERICA    /    CAROUSEL","#1d4634","#ffffff",27),m(4145,"M I S S I O N","#af2220","#fff3dc",30);let x=t(Te-292);for(let _ of[-12,an+.22,24])q(x,s,_,3,0,_===an+.22?.42:1.8,7,6);q(x,n,6,6.82,0,39,2.47,6),q(x,o,6,8.12,0,40,.17,6.1);for(let _ of[-1,1])be(x,"ROAD AMERICA","#191b20","#ffffff",-2.3,6.82,3.02*_,20,2.48).rotation.y=_===1?0:Math.PI,be(x,"RA   /   ELKHART LAKE","#fff","#151619",16,6.82,3.02*_,16.5,2.48).rotation.y=_===1?0:Math.PI;qt(x);let g=t(-28);q(g,s,-23,5,0,13,11,59);for(let _=0;_<3;_++){q(g,r,-22,4.5+3.7*_,0,15,2.7,61),q(g,14802648,-22,6+3.7*_,0,16,.73,62);for(let R=-29;R<31;R+=4)q(g,n,-14.44,4.5+3.7*_,R,.25,2.7,.16)}q(g,11777459,-22,14,0,17,.53,63),be(g,"ROAD AMERICA","#fafafa","#26262b",-22,9.2,31.14,14,2.4),qt(g);let p=t(0);for(let _ of[-1.5,1.5])q(p,a,-13,4,_,.56,8,.52),Bt(p,n,[-13,2.3,_],[-6.5,6.25,_],.2);q(p,o,-9.4,6.6,0,10,1.53,4),be(p,"ROAD AMERICA","#222","#eee",-9.4,6.6,2.02,10,1.53),q(p,n,-9.4,8.26,0,10,.08,4.1);for(let _=0;_<=6;_++)q(p,n,-14+_*1.54,7.8,1.99,.082,1,.092);qt(p);for(let _=-202;_<=265;_+=12){let R=_===On?16740352:c();if(_!==On)for(let M=0;M<3;M++){let S=_-2+M*1.8,A=19.35+e()*.3;for(let D of[-1,1])f(S+D*.13,A,.43,.21,.78,.18,R),f(S+D*.13,A-.062,.09,.33,.18,.205,a),f(S+D*.31,A-.04,1.2,.19,.48,.14,R),f(S+D*.31,A-.16,.99,.26,.16,.14,a);f(S,A,1.13,.33,.69,.49,R),f(S,A,1.31,.346,.066,.505,o),f(S,A,1.656,.31,.35,.307,a),f(S,A-.155,1.666,.037,.108,.28,r)}if(_===On){let M=t(_),S=be(M,"81   /   PIASTRI","#151515","#ff7800",19.14,3.02,0,7.6,.53);S.rotation.y=-Math.PI/2,i.userData.pitBoard=S.material.map;for(let A of[-1,1])q(M,16741888,16,.032,A*3.17,5.7,.025,.14)}f(_,19.42,.015,2.18,.015,8.47,4737358),f(_,23,1.38,4.2,2.82,9.7,a),f(_,22,2.98,5.6,.32,10.46,R),f(_,22.4,1.86,3.55,1.32,8.86,r),f(_,20.51,2.59,.08,.34,9.1,R),f(_+4,20.5,2.16,.1,4.42,.1,n),f(_+4,19.84,4.22,1.58,.61,.18,R);for(let M of[-1,1]){let S=t(_+4*M);for(let A=0;A<3;A++)Bt(S,a,[18.71,A*.295,0],[18.71,A*.295+.28,0],.37),Bt(S,n,[18.71,A*.295+.28,0],[18.71,A*.295+.29,0],.208);qt(S)}}for(let _ of[-397,346]){let R=t(_);q(R,16222481,an+.22,.59,0,.74,1.18,2.5),q(R,n,20.8,1.9,0,.22,3.8,.22),be(R,_<0?"PIT IN    50":"PIT OUT","#fff","#00653b",20.8,3.24,.2,4.4,1.38),qt(R)}let y=t(-541);q(y,n,10.7,1,0,.16,2,.16),be(y,"PIT  \u2197","#fff","#167040",10.7,1.97,.15,3.75,1.42),qt(y);for(let _=-175;_<220;_+=24)f(_,28,5.38,.16,11,.16,n),f(_,28,11,.94,.51,1.05,o);function v(_,R,M,S,A,D=n){let L=Bn(_,R);d(_,L+A/2-1,R,M,A+2,S,s),d(_,L+A-.99,R,M+.12,1.2,S+.16,r),d(_,L+A,R,M+1,.58,S+1,D);for(let U=0;U<M-5;U+=9)d(_-M/2+U+4,L+1.47,R+S*.5,5.8,3.2,.22,n)}for(let _ of wx)v(..._);function b(_,R,M){let S=Bn(_,R);for(let A of[-2.4,2.4])for(let D of[-2.4,2.4])d(_+A,S+1.02,R+D,.09,3.35,.09,n);for(let A=0;A<5;A++)d(_,S+2.65+A*.23,R,5.45-A,.24,5.45-A,M);d(_,S+.46,R,1.6,.18,3,n)}for(let[_,R,M,S]of[[70,-1,34,8],[660,1,44,7],[1150,-1,65,6],[2354,1,83,3],[2440,1,49,7],[3320,1,61,6],[5770,-1,64,7]])for(let A=0;A<S;A++){let D=ge(_+10*A,R*(M+e()*3)).p;b(D.x,D.z,e()>.42?o:c())}for(let[_,R,M]of[[2405,-1,7],[2410,1,31],[604,1,7],[220,-1,17]])for(let S=0;S<160;S++){let A=_+e()*95,{p:D}=ge(A,R*(fn(A,R)+M+e()*15)),L=Bn(D.x,D.z),U=c();for(let k of[-1,1])d(D.x+.123*k,L+.355,D.z,.17,.71,.24,4278617);d(D.x,L+1.054,D.z,.526,.742,.331,U),d(D.x,L+1.55,D.z,.265,.29,.27,12883829),d(D.x,L+1.708,D.z,.29,.094,.32,U)}for(let[_,R,M]of[[-290,-34,78],[-176,-118,58],[-236,-167,26],[166,-71,19],[479,-73,20],[-291,72,44],[154,78,37]])for(let S=0;S<M;S++){if(e()<.33)continue;let A=_+3.57*S,D=R+e(),L=Bn(A,D),U=c();d(A,L+.5,D,1.94,1.04,4.62,U),d(A,L+1.21,D,1.81,.53,2.64,r),d(A,L+1.52,D,1.8,.1,2.45,U)}function T(_,R,M=o){let S=Bn(_,R);d(_,S+1.32,R,3.25,3,9,M),d(_,S+1.94,R,3.33,.86,8.79,r),d(_,S+2.98,R,2,.45,2.2,12172472),d(_+2.86,S+2.35,R,2.9,.18,6.35,c())}for(let _=-288;_<186;_+=10)for(let R of[-110,-87,-54])_>-66&&_<49||_<-249&&R===-54||e()<.22||T(_,R,e()<.6?o:c());for(let[_,R,M,S]of[[100,-1,40,13],[610,1,62,10],[1220,-1,56,9],[1420,-1,36,12],[1860,-1,31,13],[2970,1,63,8],[3330,1,78,7],[5870,-1,75,5]])for(let A=0;A<S;A++){let D=ge(_+A*13,R*M).p;T(D.x,D.z)}function E(_,R,M,S,A=8,D=!1){for(let L=0;L<M;L++){let U=_+(L-(M-1)/2)*23,k=fn(U,R)+A,F=ge(U,R*k),B=Math.atan2(-F.right.z,F.right.x),O=Bn(F.p.x,F.p.z);for(let $=0;$<S;$++){let et=F.p.clone().addScaledVector(F.right,R*$*.91),ut=Math.max(O+$*.54,Bn(et.x,et.z)+$*.25)+.55;d(et.x,ut-.12,et.z,.94,.27,21.4,D?12036504:12830406,B);for(let ht=-10;ht<=10;ht+=2.5)d(et.x+ht*F.dir.x,ut/2+O/2-1,et.z+ht*F.dir.z,.2,ut-O+2,.16,n,B);for(let ht=-10;ht<10;ht+=.65)if(e()<.73){let Dt=et.x+F.dir.x*ht,Nt=et.z+F.dir.z*ht;d(Dt,ut+.34,Nt,.38,.69,.43,c(),B),d(Dt,ut+.794,Nt,.24,.24,.23,e()<.6?12552553:8805446,B)}}}}E(103,-1,5,7,5),E(229,-1,4,6,6),E(641,-1,2,8,9),E(726,1,2,5,7),E(1112,-1,2,6),E(2279,1,3,10,6),E(2360,1,3,11,9),E(2490,1,4,6,14,!0),E(2884,-1,2,6,7),E(3520,1,2,5,5),E(5127,1,2,7,7,!0),E(5250,1,2,7,6,!0);for(let[_,R]of[[675,-1],[1170,-1],[2352,1],[2488,1],[2930,1],[5184,-1]]){let M=ge(_,R*(fn(_,R)+15)).p,S=new Me;S.position.set(M.x,Bn(M.x,M.z),M.z),i.add(S);let A=ge(_-62).p;S.rotation.y=Math.atan2(A.x-M.x,A.z-M.z),q(S,n,0,3,0,.73,14,.73),q(S,a,0,9.9,0,10,6,.5),be(S,"RA","#fff","#263846",0,9.9,.26,9.5,5.52),qt(S)}for(let _ of u.values()){let R=new Ns(new An,new Kn,_.length);_.forEach(([M,S],A)=>{R.setMatrixAt(A,M),R.setColorAt(A,new ce(S))}),i.add(R)}}function Ax(){let i=on(712);function t(n){let s=Jt(512,512,(r,o,a)=>{let l=r.createImageData(o,a);for(let c=0;c<o*a;c++){let u=c%o/o,h=(c/o|0)/a,d=i()*17+i()*17-17;n?d+=(u<.5?8:0)+Math.sin(h*80+u*40)*3:d+=10*Math.abs(2*u-1)+Math.sin(u*84)*1.5-14*(Math.exp(-((u-.36)**2)/.002)+Math.exp(-((u-.64)**2)/.002));let f=n?[127,148,67]:[98,98,101];l.data.set([...f.map(m=>m+d),255],c*4)}if(r.putImageData(l,0,0),!n)for(let c=0;c<2200;c++)r.fillStyle="rgba(10,11,13,"+i()*.12+")",r.fillRect(i()*512,i()*512,i()*2,i()*45)});return s.wrapT=s.wrapS=Zn,new Kn({map:s,side:Je})}let e=Jt(128,128,(n,s,r)=>{n.strokeStyle="#46474b",n.lineWidth=1.2,n.beginPath();for(let o=-128;o<=256;o+=16)n.moveTo(o,0),n.lineTo(o+128,128),n.moveTo(o,0),n.lineTo(o-128,128);n.stroke(),n.fillStyle="#646569",n.fillRect(0,0,4,r),n.fillRect(0,0,s,3)});return e.wrapT=e.wrapS=Zn,{grass:t(!0),road:t(!1),fence:new se({map:e,side:Je,transparent:!0,opacity:.69,depthWrite:!1})}}function Ex(i){let t=on(i);return Jt(384,512,(e,n,s)=>{let r=["#20352a","#26452b","#325830","#416635","#547837","#708f3e","#819e45","#a7b951"];function o(l,c,u,h){e.fillStyle=h,e.beginPath(),e.arc(l,c,u,0,Math.PI*2),e.fill()}e.fillStyle="#473b2b",e.fillRect(184,180,16,332);let a=[];for(let l=0;l<250;l++){let c=t()*6.28,u=Math.sqrt(t()),h=192+Math.sin(c)*u*134,d=202+Math.cos(c)*u*148;a.push({x:h,y:d}),e.strokeStyle="#332e24",e.lineWidth=4,e.beginPath(),e.moveTo(192,240+t()*155),e.lineTo(h,d),e.stroke()}a.sort((l,c)=>c.y-l.y);for(let{x:l,y:c}of a){let u=(1-c/400)*3+l/170+t()*2;for(let h=0;h<105;h++){let d=t()*6.28,f=t()*39,m=Math.sin(d)*f,x=r[he(Math.floor(u-m/17+t()*2-2.5),0,7)];o(l+Math.cos(d)*f,c+m,1.3+t()*5,x)}}})}function ku(i,t,e=Bn){let n=[[],[],[]];for(let{x:s,z:r,h:o,tint:a}of t){let l=new N(s,e(s,r)+o*.5-.55,r);n[Math.floor(o*13)%3].push({p:l,h:o,tint:a})}n.forEach((s,r)=>{let o=new se({map:Ex(409+r),alphaTest:.38,side:Je});o.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <project_vertex>",`
       vec3 center = instanceMatrix[3].xyz;
       vec3 side = vec3(viewMatrix[0].x, 0., viewMatrix[2].x);
       vec3 pos = center + side * position.x * instanceMatrix[0].x +
         mix(vec3(0.,1.,0.), vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y),
           smoothstep(.26,.86,viewMatrix[1].z)) * position.y * instanceMatrix[1].y;
       vec4 mvPosition = viewMatrix * vec4(pos,1.);
       gl_Position = projectionMatrix * mvPosition;
     `)};let a=new Ns(new we,o,s.length);s.forEach(({p:l,h:c,tint:u},h)=>{a.setMatrixAt(h,new Ie().makeScale(c*.79,c,1).setPosition(l)),a.setColorAt(h,new ce(u,u,u))}),i.add(a)})}function Rx(i){let{road:t,grass:e,fence:n}=Ax(),s=g=>new Kn({color:g,side:Je}),r=s(16775403),o=s(14166814),a=s(16761895),l=s(12303034),c=s(7501688),u=s(12821115),h=3240,d=Te/h,f=[Te-292,1530,2594,3432,4145],m=Jt(512,512,(g,p,y)=>{let v=on(662);g.fillStyle="white",g.fillRect(0,0,p,y);for(let b=0;b<80;b++){let T=v()*512,E=v()*512;for(let _=0;_<180;_++){let R=v()*6.28,M=v()*44,S=T+Math.cos(R)*M,A=E+Math.sin(R)*M;g.fillStyle="rgba(70,85,116,.26)",g.beginPath(),g.arc(S,A,2+v()*6,0,6.29),g.fill()}}});m.wrapS=m.wrapT=Zn;for(let g of[t,e,r,o,a,l,c,u])g.vertexColors=!0,g.onBeforeCompile=p=>{p.uniforms.dapple={value:m},p.vertexShader=`varying vec2 groundPos;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPos=position.xz;`),p.fragmentShader=`varying vec2 groundPos; uniform sampler2D dapple;
`+p.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 d = texture2D(dapple,groundPos*.014).rgb;
      float scale = smoothstep(.2,.8,sin(groundPos.x*.032)+cos(groundPos.y*.071));
      diffuseColor.rgb *= mix(vec3(1.),d,scale*.42);`)};let x=g=>f.some(p=>Math.abs(g-p-3)<3.8)?.52:1;for(let g=0;g<h;g+=81){let p=new Map;for(let y=g;y<g+81;y++){let R=function(B,O,$,et,ut,ht=12,Dt=1,Nt=O,Ht=et){p.has(B)||p.set(B,{p:[],tex:[],idx:[],rgb:[]});let{p:it,tex:rt,idx:At,rgb:Kt}=p.get(B),Et=it.length/3;for(let[jt,Oe,P]of[[b,O,$],[b,et,ut],[T,Nt,$],[T,Ht,ut]]){let X=(jt===b?E:_)*(B===l&&y%3===0?.91:1);Kt.push(X,X,X);let nt=jt.p.x+jt.right.x*Oe,H=jt.p.z+jt.right.z*Oe;it.push(nt,jt.p.y+P,H)}rt.push(0,v/ht,Dt,v/ht,0,(v+d)/ht,Dt,(v+d)/ht),At.push(Et,Et+1,Et+2,Et+1,Et+3,Et+2)},v=y*d,b=ge(v),T=ge((y+1)*d),E=x(v),_=x(v+d),M=gi(v),S=Bu(M),A=Fu(M),D=y%4<2?o:a,L=xs(v),U=xs(v+d),k=Zs(v),F=Zs(v+d);if(R(t,-L,0,L,0,12,1,-U,U),S){let B=Qs(M),O=Qs(M+d);if(R(t,L-.02,.002,B,.002,12,1,U-.02,O),R(r,B-.26,.025,B-.08,.025,12,1,O-.26,O-.08),M>-451&&M<-397){let $=an-.6+Math.min(3.5,(M+451)*.06);R(e,L,.018,$,.018,12,1,U,$+d*.06)}if(A&&(R(l,an,0,an,1.05),R(l,an+.44,0,an+.44,1.05),R(r,an,1.05,an+.44,1.05),R(r,9,.027,9.14,.027),R(r,16,.025,16.16,.025),M>-210&&M<275&&y%6===0)){let $=p.get(r);R(r,16,.024,20.45,.024);for(let et=$.p.length-6;et<$.p.length;et++)$.p[et]=$.p[et-6]+($.p[et]-$.p[et-6])*.073}}for(let B of[-1,1]){let O=B*b.k>.004||ge(v-64).k*B<-.007&&Math.abs(b.k)<.006;R(B>0&&S&&!A?a:r,(k-.09)*B,.022,(k+.09)*B,.022,12,1,(F-.09)*B,(F+.09)*B),O&&!(S&&B>0)&&R(D,B*L,.044,B*(L+.92),.09,12,1,B*U,B*(U+.92));let $=S&&B>0,et=fn(v,B),ut=fn(v+d,B),ht=B*($?Qs(M):L-.01),Dt=B*($?Qs(M+d):U-.01),Nt=B*($?Math.max(et,Qs(M)+.26):et),Ht=B*($?Math.max(ut,Qs(M+d)+.26):ut),it=!$&&Vc(v,B);it?(R(t,ht,-.009,B*11,-.01,12,1,Dt,B*11),R(u,B*11,-.01,Nt,0,12,1,B*11,Ht)):R(e,ht,-.01,Nt,0,14,Math.abs(Nt-ht)/12,Dt,Ht),R(e,Nt,0,Nt,-1.45,12,1,Ht,Ht),!($&&!A)&&(R(l,Nt,-1.06,Nt,1,12,1,Ht,Ht),R(r,Nt,1,Nt+B*.33,1,12,1,Ht,Ht+B*.33),R(l,Nt+B*.33,-.56,Nt+B*.33,1,12,1,Ht+B*.33,Ht+B*.33),R(c,Nt-B*.02,0,Nt-B*.02,.16,12,1,Ht-B*.02,Ht-B*.02),!$&&(v>1730&&v<2390||v>3080&&v<3320&&B>0||v>5190&&v<5580||v<330&&B<0||it)&&R(n,Nt,1,Nt,3.7,2.7,1,Ht,Ht))}}for(let[y,{p:v,tex:b,idx:T,rgb:E}]of p){let _=new ke;_.setAttribute("position",new ue(v,3)),_.setAttribute("color",new ue(E,3)),_.setAttribute("uv",new ue(b,2)),_.setIndex(T),_.computeVertexNormals(),$t(i,_,y)}}}function Vu(i){i.background=new ce(14280428),i.fog=new Bo(14280169,.0026),i.add(new ra(16775935,11971993,1.85));let t=new aa(16772306,2.09);return t.position.set(-100,120,-60),i.add(t),$t(i,new Os(5500,48,24),new Dn({side:hn,depthWrite:!1,vertexShader:"varying vec3 d;void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d;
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
   }`}))}function F0(i){let t=Vu(i);ku(i,L0(i)),Rx(i);function e(r){let o=new Me;return Ks(o,ge(r)),i.add(o),o}N0(i,e);for(let r of[0,2,4,5,7,10,11,13]){let{s:o}=Ii[r],a=-Math.sign(ge(o).k);for(let l=1;l<=(r===5?3:5);l++){let c=e(o-42-l*30.48),u=a*Math.min(9.4,fn(o-42-l*30.48,a)-1.3);q(c,7435897,u,.65,-.1,.12,1.3,.12),be(c,String(l),"#111318","#fffdf1",u,1.8,0,1.55,1.67)}}for(let r=0;r<14;r++){let o=Ii[r],a=e(o.s-12);q(a,7040613,-Math.sign(ge(o.s).k)*9.6,.62,-.1,.1,1.3,.1),be(a,"T"+o.n,"white","#006345",-Math.sign(ge(o.s).k)*9.6,1.42,0,2.12,1.16)}let n=e(0),s=Zs(0)/12;for(let r=0;r<3;r++)for(let o=0;o<24;o++)q(n,(r+o)%2?16777215:1579290,(o-11.5)*s,.019,s*r,s,.019,s);for(let r=1;r<=18;r++){let o=r%2?-Js:Js,a=e(-r*8);q(a,16777215,o,.023,-2.9,3,.02,.14);for(let l of[-1,1])q(a,16777215,o+1.44*l,.023,-2.24,.12,.02,1.23);qt(a)}return qt(n),t}var ya=new N;function ti(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ya.copy(t),ya[n]=0,ya.normalize();let c=.5*o/(o+a),u=1-ya.angleTo(i)/l;return Math.sign(ya[e])===1?u*c:a/(o+a)+c+c*(1-u)}var to=class i extends An{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,u=new N(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,x=new N,g=.5/o;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[y+0]=ti(x,c,"z","y",r,n),f[y+1]=1-ti(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[y+0]=1-ti(x,c,"z","y",r,n),f[y+1]=1-ti(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[y+0]=1-ti(x,c,"x","z",r,t),f[y+1]=ti(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-ti(x,c,"x","z",r,t),f[y+1]=1-ti(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-ti(x,c,"x","y",r,t),f[y+1]=1-ti(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[y+0]=ti(x,c,"x","y",r,t),f[y+1]=1-ti(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var xe=(i,t,e)=>i+(t-i)*e,Qt=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i)),wt=[-1,1];function ae(i,t,e,n=0,s={}){let r=new na({color:t,roughness:e,metalness:n,side:Je,...s});return r.name=i,r}var pt=ae("Brightwork",15002095,.17,.89),pe=ae("Satin aluminium",13883097,.3,.62),lt=ae("Black ABS",1184793,.48),ft=ae("Rubber",526603,.76),_s=ae("Piano black",1053465,.18,.25,{clearcoat:1}),De=ae("Reflector",13884390,.14,.64,{clearcoat:1}),ei=ae("Running lights",14741247,.21,.3,{emissive:12244731}),zn=ae("Red lens",8979220,.19,.27,{clearcoat:1,emissive:3538945}),tr=ae("Tinted safety glass",4546677,.085,.24,{transparent:!0,opacity:.44,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04});function xi(i,t,e){let n=on(301),s=Jt(256,256,(r,o,a)=>{let l=r.createImageData(o,a);for(let c=0;c<o*a;c++){let u=208+n()*47;l.data.set([u,u,u,255],4*c)}r.putImageData(l,0,0)});return s.wrapS=s.wrapT=Zn,ae(i,t,e,0,{map:s,bumpMap:s,bumpScale:19e-5})}var Ue=xi("Anthracite leatherette",2631985,.61),ni=xi("Soft touch dash",3158326,.76);function ee(i,t){let e=new Me;return e.name=t,i.add(e),e}function tt(i,t,e,n,s,r,o,a,l){return $t(i,new to(r,o,a,2,l),t,e,n,s)}function Yt(i,t,e){let n=new ke,s=e[0].length,r=[],o=[];for(let a=0;a<e.length;a++)for(let l=0;l<s;l++){let c=a*s+l;o.push(l/(s-1),a/(e.length-1)),a&&l&&r.push(c-s-1,c-s,c,c,c-1,c-s-1)}return n.setAttribute("position",new ue(e.flat(2),3)),n.setAttribute("uv",new ue(o,2)),n.setIndex(r),n.computeVertexNormals(),$t(i,n,t)}function yt(i,t,e,n,s=e.length*2){let r=new fi(e.map(o=>new N(...o)));return $t(i,new ea(r,s,n,6),t)}function ve(i,t,e,n,s,r,o){return $t(i,new Zi(r,o,8,56),t,e,n,s)}function Ct(i,t,e,n,s,r,o){let a=$t(i,new Fs(r,r,o,48),t,e,n,s);return a.rotation.x=Math.PI/2,a}function ii(i,t,e,n,s,r,o){return $t(i,new we(r,o),new se({map:t,transparent:!0}),e,n,s)}function ts(i,t,e,n,s,r=0){let o=ee(i,"Volkswagen roundel");o.position.set(t,e,n),o.rotation.y=r,Ct(o,_s,0,0,0,s,.13*s),ve(o,pt,0,0,.09*s,.93*s,.075*s);for(let a of wt)for(let[l,c,u,h]of[[.45,.79,.045,.08],[.02,-.1,.34,-.8],[.34,-.8,.84,.27]]){let d=tt(o,pt,a*(l+u)*s/2,(c+h)*s/2,.119*s,.13*s,Math.hypot(u-l,h-c)*s,.088*s,.02*s);d.rotation.z=-a*Math.atan2(u-l,h-c)}return o}var _i=ae("Textured graphite",4540753,.62,.09),ys=xi("Burgundy vinyl",7610668,.62),eo=ae("Light gray vinyl",11249826,.64),no=ae("Slate blue",3163738,.65),io=ae("Walnut",16777215,.32,.07,{clearcoat:.75,map:Jt(512,128,i=>{let t=on(66);i.fillStyle="#733d22",i.fillRect(0,0,512,128);for(let e=0;e<500;e++){let n=t()*148-10;i.beginPath(),i.moveTo(0,n),i.bezierCurveTo(143,n-9,328,n+17,512,n-2),i.strokeStyle=e%3?"#32160533":"#f4994d42",i.stroke()}})});function yi(i,t,e,n,s,r,o=!1){let a=o?Math.PI:0;if(t==="atlas")return ts(i,e,n,s,r,a);let l=ee(i,"Emblem");if(l.position.set(e,n,s),l.rotation.y=a,l.scale.setScalar(r),t==="prizm"){let c=Jt(320,132,u=>{u.fillStyle="#e2e5ed",u.font="italic bold 128px Arial",u.textAlign="center",u.fillText("Ge",107,111,182),u.strokeStyle=u.fillStyle,u.lineWidth=8,u.beginPath(),u.arc(246,71,45,0,Math.PI*2),u.stroke(),u.lineWidth=4,u.beginPath(),u.ellipse(246,71,20,45,0,0,Math.PI*2),u.stroke(),u.fillRect(203,68,86,6),u.fillRect(208,49,76,4),u.fillRect(208,90,76,4)});$t(l,new we(2,.825),new se({map:c,transparent:!0}),0,0,.1)}else if(t==="camry"){Zt(l,ft,0,0,0,1,.666,.093);for(let[c,u,h]of[[.944,.61,0],[.32,.56,-.018],[.804,.293,.238]])ve(l,pt,0,h,.097,1,.081).scale.set(c,u,1)}else if(t==="crown"||t==="tempo"){Zt(l,pt,0,0,0,1,.441,.132),Zt(l,468311,0,0,.049,.919,.373,.11);let c=Jt(256,108,u=>{u.font="italic bold 83px Georgia",u.textAlign="center",u.fillStyle="white",u.fillText("Ford",128,83,203)});$t(l,new we(1.66,.68),new se({map:c,transparent:!0}),0,0,.17)}else{tt(l,pt,0,0,0,2,1.645,.19,.09),tt(l,ft,0,0,.084,1.78,1.45,.094,.045);for(let c of wt)yt(l,pt,[[c*.607,.736,.143],[c*.48,.54,.143],[c*.332,-.016,.143],[c*.443,-.695,.143]],.129);q(l,pt,0,0,.137,.713,.258,.229)}return l}var Cx=ae("Touring tire",1513242,.83),va=ae("Turned steel",8685195,.39,.69);function B0(i,t,e,n){let{id:s,radius:r,width:o}=n,a=s==="crown",l=s==="atlas",c=ee(i,(t<0?"Left":"Right")+(e<0?" front":" rear")),u=s==="prizm",h=u||s==="tempo",d=s==="camry",f=l?.123:h?.091:d?.098:.106,m=o/2-f-.018,x=l?.241:u?.17:h?.178:a||d?.191:.203;c.position.set(t*m,r,e);let g=ee(c,"Rim and tire");g.rotation.y=t*Math.PI/2;let p=[[x,-f],[r*.84,-f],[r*.973,-f*.86],[r,-f*.7]];for(let v of[-.5,-.18,.18,.5])p.push([r,v*f-.004],[r-.007,v*f-.002],[r-.007,v*f+.002],[r,v*f+.004]);p.push([r,f*.7],[r*.98,f*.863],[r*.921,f],[r*.81,f+.005],[x,f],[x,-f]),$t(g,new di(p.map(([v,b])=>new _t(v,b)),64),Cx).rotation.x=Math.PI/2;for(let v of[.76,.79,.879])ve(g,ft,0,0,f+.004,r*v,.0016);Ct(g,ft,0,0,0,x,.064),Ct(g,va,0,0,.041,x*.753,.014);for(let v of[.53,.64,.72])ve(g,lt,0,0,.049,x*v,.0011);ve(g,pe,0,0,f-.012,x-.01,.014),ve(g,pt,0,0,f+.001,x,.004);let y=a?30:u?16:h?12:d?8:l?5:s==="odyssey"?7:5;h&&(Ct(g,pe,0,0,f-.009,x-.014,.013),ve(g,pt,0,0,f,.089,.004)),Ct(g,a?pt:pe,0,0,f-.019,a?.106:.072,.029);for(let v=0;v<y;v++){let b=v*Math.PI*2/y,T=(E,_,R)=>[E*Math.sin(b)+_*Math.cos(b),E*Math.cos(b)-_*Math.sin(b),R];if(h){let[E,_]=T(.128,0,0);if(Zt(g,lt,E,_,f-.002,.019,.026,.006).rotation.z=-b,v%(y/4)===0){let[R,M]=T(.054,0,0);Ct(g,va,R,M,f,.009,.009)}}else if(a)for(let E of wt)yt(g,pt,[T(.065,0,f),T(.129,E*.024,f-.021),T(.179,E*.039,f-.006)],.003,4);else{for(let R of l?wt:[0])Yt(g,pe,[[.058,.021],[.102,.03],[x*.84,.023],[x-.009,.028]].map(([M,S])=>{let A=R*(M-.043)*.247,D=f+.014*Math.sin(Math.PI*M/x);return[T(M,A-S,D-.036),T(M,A-S,D-.005),T(M,A-S*.75,D),T(M,A+S*.75,D),T(M,A+S,D-.005),T(M,A+S,D-.036)]}));let[E,_]=T(.052,0,0);Ct(g,ft,E,_,f,.01,.006),Ct(g,va,E,_,f+.005,.006,.005)}}if(d)for(let v=0;v<5;v++){let b=v*2*Math.PI/5;Ct(g,va,.052*Math.sin(b),.052*Math.cos(b),f,.008,.011)}return a&&ve(g,pt,0,0,f+.002,.097,.008),qt(g),qt(yi(g,s,0,0,f+.007,a?.061:.032)),tt(i,va,t*(m+.056),r,e+.127,.035,.117,.055,.012),c}var vs=ae("Amber reflector",16746260,.23,.17,{clearcoat:1});function Ix(i){let t=Jt(1024,512,(e,n,s)=>{e.fillStyle="#fafaf6",e.fillRect(0,0,n,s),e.strokeStyle="#acafb2",e.lineWidth=5,e.beginPath(),e.roundRect(5,5,n-10,s-10,26),e.stroke(),e.textAlign="center",e.fillStyle="#be2229",e.font="bold 78px Arial",e.fillText("WISCONSIN",512,98,484),e.font="bold 48px Arial",e.fillText("America\u2019s Dairyland",512,475),e.fillStyle="#ca302a",e.fillRect(112,69,80,39),e.fillRect(81,52,23,56),e.fill(new Path2D("M104 70 L132 45 L166 45 L201 70 Z M81 52 Q92 28 104 52 Z")),e.fillStyle="white",e.fillRect(143,83,19,25),e.fillStyle="#f2b631",e.beginPath(),e.arc(868,69,30,0,2*Math.PI),e.fill(),e.strokeStyle="#183863",e.lineWidth=5,e.stroke(new Path2D("M794 55 Q807 51 817 63 Q822 49 838 47 M897 77 Q910 71 919 84 Q928 72 942 74")),e.fillStyle="#183863",e.fillRect(41,109,942,6),e.fillRect(41,120,942,3),e.font="bold 281px Arial",e.fillStyle="#101216",e.fillText(i,512,374,936);for(let r of[194,830])for(let o of[28,484])e.fillStyle="#55595e",e.beginPath(),e.arc(r,o,11,0,2*Math.PI),e.fill(),e.fillStyle="#c1c3c5",e.fillRect(r-7,o-2,14,4)});return t.name="Wisconsin "+i,t}function Gu(i,t,e,n){tt(i,ft,0,e,n,.352,.185,.021,.01),tt(i,pt,0,e,n+.011,.326,.166,.011,.005);let s=t.plate?Ix(t.plate):Jt(512,256,(r,o,a)=>{r.fillStyle="#f6f6ed",r.fillRect(0,0,o,a),r.textAlign="center",r.fillStyle="#a62d27",r.font="bold 38px Arial",r.fillText("WISCONSIN",256,49),r.fillStyle="#1e2736",r.font="bold 111px Arial",r.fillText("WI \u2022 "+t.year,256,174,472),r.font="bold 25px Arial",r.fillText("America\u2019s Dairyland",256,222)});$t(i,new we(.315,.156),new se({map:s}),0,e,n+.018)}function O0(i,t,e,n,{edge:s,span:r,bow:o,belt:a,pillar:l,base:c}){let{id:u,length:h}=t,d=u==="atlas",f=u==="odyssey",m=u==="element",x=u==="crown",g=h/2-.065,p=r(s);for(let y of wt){let v=y>0,b=y*s,T=a(b),E=L=>(g-s)*Math.sqrt(Math.max(0,1-Math.abs(L)**(x?9:f?3.6:5))),_=(L,U,k=0)=>{let F=.059*Math.max(0,Math.min(1,(U-T+.091)/.091))**2+.02*Math.max(0,1-(U-c)/.106);return[L*(p-F+k*.36),U,b+y*(E(L)+k)]},R=(L,U,k,F,B,O)=>Yt(i,L,Qt(40,$=>{let et=xe(U,k,$);return[_(et,F,O),_(et,B,O)]})),M=Qt(60,L=>Math.sin((L-.5)*Math.PI)),S=(L,U)=>[L*(p-.059),T+o(L)-.019*U*U,b+y*U*E(L)];Yt(i,e,M.map(L=>[c,c+.09,c+.18,T-.129,T-.086,T-.035,T].map(U=>_(L,U)))),Yt(i,e,M.map(L=>Qt(8,U=>S(L,U)))),Yt(i,e,M.map(L=>[S(L,1),_(L,T)])),R(ft,-.994,.994,c-.012,c+.051,.007);let A=x?.38:c+.134,D=x?pt:m?_i:e;Yt(i,D,M.map(L=>[[A-.109,.005],[A-.091,.037],[A-.075,.046],[A+.072,.046],[A+.104,.026],[A+.12,.001]].map(([U,k])=>_(L,U,k)))),(x||m)&&R(lt,-.999,.999,A-.031,A+.031,.051),d&&(R(lt,-.986,.986,c+.028,A+.068,.049),R(pe,-.691,.691,c+.035,c+.106,.054));for(let L of wt){let U=Qt(20,k=>xe(s,t.base/2+t.radius+.045,k));Yt(i,D,U.map((k,F)=>[[A-.109,.005],[A-.091,.037],[A-.075,.046],[A+.072,.046],[A+.104,.026],[A+.12,.001]].map(([B,O])=>{let $=Math.min(1,F/5);return[L*(r(k)+O*.36-.02*Math.max(0,1-(B-c)/.106)),B,y*(k+O*(1-$))]}))),(x||m)&&Yt(i,lt,U.map((k,F)=>[A-.031,A+.031].map(B=>[L*(r(k)+.019),B,y*(k+.051*Math.max(0,1-F/5))]))),d&&Yt(i,lt,U.map((k,F)=>[c+.028,A+.068].map(B=>[L*(r(k)+.019),B,y*(k+.049*Math.max(0,1-F/5))])))}if(u==="prizm"){Lx(i,t,n,{face:_,strip:R,rear:v,d:T,l:g,y:A});continue}if(u==="camry"||u==="tempo"){Px(i,t,e,n,{face:_,strip:R,rear:v,d:T,l:g,y:A,w:p});continue}if(v){let L=d?.986:f?.936:x?.748:.835;for(let k of wt){if(m){let F=B=>{let[O,$,et]=l(k,!0,B);return[O,$,et+.027]};for(let[B,O,$]of[[-.14,.95,ft],[-.127,.275,n],[.28,.433,De],[.44,.94,n]])yt(i,$,Qt(12,et=>{let[ut,ht,Dt]=F(xe(B,O,et));return[ut,ht,Dt+($===ft?0:.025)]}),$===ft?.083:.073)}else{let F=x?.431:f?.37:.333,B=(O,$,et,ut,ht,Dt)=>Yt(i,O,Qt(36,Nt=>{let Ht=xe($,et,Nt),it=f?.083*Ht:d?.021*Ht:0;return[ut,ht].map(rt=>_(k*xe(F,1,Ht),L+it+rt*(f?.235:.19),Dt))}));if(B(x?pt:ft,0,1,-.57,.557,.015),B(zn,.014,.984,-.5,.5,.021),B(n,.026,.968,-.402,.421,.025),x){for(let O=1;O<=6;O++)B(pt,O/7-.009,O/7+.009,-.493,.497,.029);B(De,.02,.137,-.412,.416,.031)}else{B(De,.041,.565,f?.025:-.253,f?.383:-.086,.03),B(ft,.501,.511,-.51,.512,.034);for(let O of[0,1,2])B(zn,.592,.959,-.33+.23*O,-.271+.23*O,.031)}}x||R(zn,k*.689,k*.884,A+.084,A+.119,.046),d&&tt(i,pt,k*.706,A,g-.018,.233,.081,.138,.035),d&&tt(i,ft,k*.706,A,g+.039,.202,.063,.041,.02),k<0&&!d&&(Ct(i,pt,k*.597,c,g-.048,.042,.162),Ct(i,ft,k*.597,c,g+.035,.035,.005))}x||R(m?_i:pt,-.748,.748,L-.101,L-.063,.034),m&&R(ft,-.946,.946,.675,.689,.023),yi(i,u,0,L+.019,g+.031,d?.077:x?.052:.058),be(i,d?"A T L A S":f?"ODYSSEY":x?"LTD CROWN VICTORIA":"ELEMENT","#f2f2f2","transparent",-.485,L-.166,g+.034,x?.362:.219,.032),Gu(i,t,L-.228,g+.048)}else{let L=d?.6:f?.418:x?.441:.498,U=d?.851:f?.651:x?.628:.724,k=d?.269:f?.151:x?.263:.203;if(R(ft,-L,L,U-k/2,U+k/2,.011),x){for(let F=-15;F<=15;F++)R(pt,F*.027-.005,F*.027+.005,U-.127,U+.127,.022);for(let F of wt)R(pt,-L,L,U+F*.131-.01,U+F*.131+.01,.029),R(pt,F*L-.014,F*L+.014,U-.14,U+.14,.03);yt(i,pt,[[0,T,-g+.093],[0,T+.106,-g+.093]],.009),ve(i,pt,0,T+.107,-g+.093,.027,.004)}else{for(let B=-4;B<=4;B++)R(lt,-L,L,U+B*k/10-.005,U+B*k/10+.005,.017);let F=d?[-.116,-.009,.107]:f?[.054]:[-.088,.092];for(let B of F)R(m?_i:pt,-L,L,U+B-.017,U+B+.017,.027);R(ft,-.798,.798,A-.049,A+.071,.056);for(let B=-1;B<=1;B++)R(lt,-.593,.593,A+B*.033,A+B*.033+.008,.06);for(let B of wt){R(m?_i:e,B*.538,B*.622,A-.053,A+.076,.061);let O=ee(i,"Lower lamp");O.position.set(..._(B*.714,A+.013,.064)),O.rotation.y=Math.PI-B*.254,d?tt(O,De,0,0,0,.141,.043,.018,.009):(Ct(O,De,0,0,0,.042,.015),ve(O,pt,0,0,.009,.045,.006))}}yi(i,u,0,U,-g-.039,d?.103:x?.058:.074,!0);for(let F of wt){let B=d?.981:f?.746:x?.739:.848,O=d?.769:f?.574:x?.548:.615,$=(ut,ht,Dt)=>_(F*xe(L,1,ut),xe(O,B,ht)+(f?.067:d?.028:0)*ut,Dt),et=(ut,ht,Dt,Nt,Ht,it)=>Yt(i,ut,Qt(36,rt=>[Nt,Ht].map(At=>$(xe(ht,Dt,rt),At,it))));et(ft,0,1,-.047,1.037,.014),et(De,.012,.995,0,1,.019),et(lt,.043,.87,.106,.897,.022);for(let ut of[.243,.638]){let ht=ee(i,"Headlamp");if(ht.position.set(...$(ut,.507,.029)),ht.rotation.y=Math.PI-F*(x?.049:ut<.5?.084:.311),x||d){let Dt=(1-L)*p*.359;if(tt(ht,pt,0,0,0,Dt,.145,.028,.013),tt(ht,x?De:lt,0,0,.013,Dt-.017,.127,.014,.007),x)for(let Nt=-6;Nt<=6;Nt++)q(ht,Nt%2?pe:De,Nt*Dt/15,0,.022,.005,.114,.004);else{Ct(ht,De,0,0,.024,.052,.016),Ct(ht,lt,0,0,.032,.038,.008),Ct(ht,ei,0,0,.039,.022,.007);for(let Nt of wt)q(ht,ei,Nt*(Dt-.026)/2,-.017,.036,.008,.096,.006);q(ht,ei,0,-.063,.036,Dt-.018,.008,.006)}}else{let Dt=m?.082:.067;Ct(ht,De,0,0,0,Dt,.018),ve(ht,pt,0,0,.013,Dt,.006),Ct(ht,pe,0,0,.013,Dt*.69,.009),Ct(ht,ei,0,0,.021,Dt*.43,.008)}}et(vs,.858,.996,.073,.897,.032),et(d?ei:pt,.016,.87,.021,.095,.033),m&&et(vs,.034,.86,.793,.944,.034)}}}}function Px(i,t,e,n,{face:s,strip:r,rear:o,d:a,l,y:c,w:u}){let h=t.id==="tempo",d=(g,p,y,v,b,T,E)=>{Yt(i,p,Qt(32,_=>{let R=xe(y,v,_),M=(h?.019:o?.026:.065)*R*R;return[s(g*R,b+M,E),s(g*R,T+M,E)]}))};if(h&&r(lt,-.993,.993,.389,.433,.021),!o){let g=h?.434:.393,p=a-.098,y=h?.037:.061;r(ft,-g,g,p-y,p+y,.019);for(let v=-1;v<=1;v++)r(h?lt:pe,-g,g,p+v*y*.56-.004,p+v*y*.56+.004,.023);if(!h)for(let v of wt)r(pt,-g,g,p+v*y-.005,p+v*y+.005,.021);yi(i,t.id,0,p,-l-.033,h?.061:.067,!0),r(ft,-.65,.65,c-.044,c+.061,.052);for(let v of[-.023,.004,.031])r(lt,-.641,.641,c+v,c+v+.008,.058);for(let v of wt){let b=p-(h?.079:.093),T=p+.06;d(v,ft,g,1,b-.008,T+.006,.013),d(v,De,g+.007,.996,b,T,.019);for(let E of[g+.113,g+.329]){let _=ee(i,"Halogen reflector");_.position.set(...s(E*v,p+(h?.008:.063)*E*E-.016,.023)),_.rotation.y=Math.PI-v*(E<.65?.086:h?.239:.403);let R=u*.194;tt(_,pe,0,0,0,R,.109,.024,.011),Ct(_,De,0,0,.013,.049,.009),Ct(_,ei,0,0,.019,.022,.006);for(let M=-5;M<=5;M++)q(_,De,M*R/12,0,.023,.003,.092,.003)}d(v,vs,h?.855:.921,.995,b+.007,T-.009,.027),h?(d(v,ei,g,.854,b,b+.02,.031),r(vs,v*.69,v*.896,c-.013,c+.031,.057)):(d(v,pt,g,.921,T-.011,T,.028),r(lt,v*.68,v*.816,c-.035,c+.052,.055),r(De,v*.701,v*.797,c-.018,c+.034,.06))}return}let f=a-(h?.13:.144),m=h?.413:.391;r(h?lt:zn,-m,m,f-.073,f+.061,.013),r(zn,-m,m,f-.017,f+.046,.017),h||r(pt,-.477,.477,f-.089,f-.08,.019);for(let g of wt){d(g,ft,m,1,f-.094,f+.084,.014),d(g,zn,m+.004,.996,f-.085,f+.078,.019),d(g,n,m+.026,.971,f-.072,f+.05,.025),d(g,h?vs:De,h?.803:m+.029,h?.989:.644,f-.067,f-.012,.029),h&&d(g,De,m+.011,.527,f-.061,f+.025,.03);for(let p of[-.048,-.024,0,.024,.048])d(g,zn,h?.537:.642,.986,f+p,f+p+.004,.032);d(g,ft,.627,.635,f-.088,f+.082,.034),yt(i,ft,[s(g*.63,a-.038,.007),s(g*.632,f-.081,.008),s(g*.567,f-.13,.007),s(g*.533,f-.296,.008),s(g*.401,f-.31,.008),s(0,f-.314,.008)],.003)}let x=h?.252:0;yi(i,t.id,x,f+.002,l+.034,h?.066:.064),be(i,h?"TEMPO GL":"CAMRY","#f5f5f5","transparent",-.487,f-.147,l+.031,.167,.031),Gu(i,t,f-.205,l+.047),Ct(i,pt,-.478,.158,l-.031,.038,.109),Ct(i,ft,-.478,.158,l+.026,.031,.007)}function Lx(i,t,e,{face:n,strip:s,rear:r,d:o,l:a,y:l}){if(s(lt,-.998,.998,.379,.41,.033),!r){let u=o-.087;s(ft,-.361,.361,u-.047,u+.049,.015);for(let h of[-.026,0,.026])s(lt,-.36,.36,u+h,u+h+.008,.022);yi(i,t.id,0,u,-a-.029,.062,!0),s(ft,-.577,.577,l-.05,l+.046,.051);for(let h of[-.031,-.004,.023])s(lt,-.574,.574,l+h,l+h+.008,.057);for(let h of wt){let d=(f,m,x,g,p,y)=>s(f,h*m,h*x,u+g,u+p,y);d(lt,.361,.997,-.078,.064,.014),d(De,.372,.865,-.067,.055,.02),d(vs,.87,.992,-.064,.053,.021);for(let f of[.48,.719]){let m=ee(i,"Halogen reflector");m.position.set(...n(h*f,u-.006,.024)),m.rotation.y=Math.PI-h*(f<.6?.037:.19),Ct(m,pt,0,0,0,.052,.011),Ct(m,ei,0,0,.008,.026,.005)}for(let f=0;f<24;f++)d(De,.38+f*.02,.384+f*.02,-.061,.05,.038);s(ft,h*.655,h*.916,l-.036,l+.038,.052),s(vs,h*.667,h*.907,l-.026,l+.029,.057)}return}let c=o-.128;s(lt,-.994,.994,c-.087,c+.077,.012);for(let u of wt){s(e,u*.409,u*.987,c-.078,c+.068,.02),s(vs,u*.69,u*.986,c+.005,c+.067,.025),s(De,u*.416,u*.565,c-.073,c-.018,.026);for(let h=-3;h<=3;h++)s(ft,u*.406,u*.989,c+h*.02,c+h*.02+.002,.029);yt(i,ft,[n(u*.664,o-.014,.007),n(u*.664,c-.091,.031),n(u*.567,c-.287,.009),n(0,c-.29,.009)],.003)}yi(i,t.id,-.236,c,a+.023,.064),be(i,"P R I Z M","#ededee","transparent",.17,c,a+.024,.204,.035),Gu(i,t,c-.19,a+.016),Ct(i,pt,-.47,.153,a-.027,.032,.093),Ct(i,ft,-.47,.153,a+.021,.027,.005)}var Dx=new se({color:16449535}),Ux=new se({color:16724e3}),Hu=i=>Math.PI*(.737+1.526*i);function Nx(i){return Jt(768,768,(t,e,n)=>{t.translate(e/2,n/2);let s=t.createRadialGradient(0,0,10,0,0,380);s.addColorStop(0,"#2d3137"),s.addColorStop(.7,"#171b21"),s.addColorStop(1,"#030609"),t.fillStyle=s,t.fillRect(-384,-384,e,n),t.textAlign="center",t.textBaseline="middle";for(let r=0;r<=40;r++){let o=Hu(r/40),a=r%5===0;t.fillStyle=i&&r>=32?"#ff3724":"#fcfcff",t.save(),t.rotate(o),t.fillRect(a?300:332,-5,a?56:23,a?13:7),t.restore(),a&&(t.font="bold 60px Arial",t.fillText(r/5*(i?1:20),244*Math.cos(o),244*Math.sin(o)))}t.fillStyle="#e1e4ea",t.font="bold 31px Arial",t.fillText(i?"1/min x1000":"mph",0,-113),t.translate(0,209),t.fillStyle="#111418",t.beginPath(),t.arc(0,0,132,0,Math.PI*2),t.fill(),t.lineWidth=5,t.strokeStyle="#777f89",t.stroke();for(let r=0;r<=8;r++)t.save(),t.rotate(Math.PI*(1+r/8)),t.fillStyle=r===0&&!i?"#f32212":"#eee",t.fillRect(88,-3,25,6),t.restore();t.font="bold 27px Arial",t.fillText(i?"\xB0F":"FUEL",0,55),t.rotate(i?-1.57:-.72),t.fillStyle="#ff2812",t.fillRect(-9,-5,111,10)})}function Gc(i,t="PASSAT"){let e=ee(i,"Instruments");e.position.set(0,-.271,-.755),tt(e,lt,0,0,-.023,.409,.204,.041,.02);let n=wt.map(o=>{let a=o*.112;Ct(e,ft,a,0,0,.081,.021),ve(e,pt,a,0,.014,.077,.003),$t(e,new Ei(.074,64),new se({map:Nx(o<0)}),a,0,.013);let l=ee(e,"Needle");l.position.set(a,0,.016);let c=q(l,Ux,.029,0,0,.078,.003,.002);return c.name=o<0?"Tachometer":"Speedometer",Ct(e,pe,a,0,.018,.013,.005),Ct(e,ft,a,0,.022,.01,.004),l}),s=Jt(320,448,()=>{});ii(e,s,0,0,.014,.074,.104),qt(e);let r="";return(o,a,l)=>{if(n[0].rotation.z=-Hu((.8+5.7*l)/8),n[1].rotation.z=-Hu(Math.min(1,a/160)),r===o+" "+a)return;r=o+" "+a;let c=s.image.getContext("2d");c.fillStyle="#0c1016",c.fillRect(0,0,320,448),c.textAlign="center",c.fillStyle="#f3f6ff",c.font="bold 46px Arial",c.fillText("D"+o,160,57);for(let u of[80,353])c.fillRect(13,u,294,4);c.font="bold 116px Arial",c.fillText(a,160,233),c.font="bold 43px Arial",c.fillText("mph",160,303),c.font="34px Arial",c.fillText(t,160,412),s.needsUpdate=!0}}function Hc(i){let t=ee(i,"Steering column");t.position.set(0,-.306,-.568),t.rotation.x=-.235;let e=ee(t,"Steering wheel");Ct(t,lt,0,-.022,-.097,.038,.133),ve(e,Ue,0,0,0,.18,.019),ve(e,lt,0,0,.01,.165,.0015);for(let s of wt){Zt(e,Ue,s*.163,.044,.002,.021,.037,.02);let r=tt(e,Ue,s*.12,.005,0,.109,.065,.045,.021);r.rotation.z=s*.139;let o=tt(e,_s,s*.122,.007,.021,.068,.047,.011,.005);o.rotation.z=s*.139;let a=Jt(320,224,l=>{l.fillStyle="#151619",l.fillRect(0,0,320,224),l.textAlign="center",l.font="bold 51px Arial",l.fillStyle="#f6f6fa",l.fillText(s<0?"+":"\u25B2",160,55),l.fillText(s<0?"\u2212":"\u25BC",160,209),l.fillText(s<0?"\u25C0  \u266A  \u25B6":"\u25C0 OK \u25B6",160,131),l.strokeStyle="#696971",l.lineWidth=4,l.strokeRect(98,72,124,76)});ii(e,a,s*.122,.007,.027,.06,.042).rotation.z=s*.139,yt(e,pt,[[s*.165,-.01,.019],[s*.092,-.028,.024],[s*.061,-.072,.022],[s*.027,-.162,.016]],.0045),yt(e,Ue,[[s*.055,-.049,0],[s*.037,-.098,0],[s*.016,-.17,0]],.021),yt(e,pe,[[s*.057,-.059,.019],[s*.037,-.104,.02],[s*.014,-.159,.02]],.007),yt(t,lt,[[s*.064,.009,-.094],[s*.154,.028,-.09],[s*.209,.046,-.072]],.009),tt(t,lt,s*.193,.044,-.077,.062,.022,.027,.01).rotation.z=s*.23;for(let l=0;l<4;l++)q(t,Dx,s*(.185+l*.006),.044,-.062,.003,.004,.001)}tt(e,Ue,0,-.007,.009,.18,.127,.05,.025),ts(e,0,.001,.036,.035);let n=Jt(256,48,s=>{s.fillStyle="#797a7e",s.font="bold 36px Arial",s.textAlign="center",s.fillText("AIRBAG",128,38)});return ii(e,n,0,-.048,.035,.047,.008),qt(e),qt(t),e}function Fx(i,t){let e=ee(i,"Seating and door cards");q(e,ft,0,.251,.07,1.62,.067,3.24),tt(e,Ue,0,.483,.986,1.473,.182,.483,.088),tt(e,Ue,0,.728,1.246,1.457,.601,.207,.082).rotation.x=.22,tt(e,lt,0,.933,1.468,1.445,.078,.498,.037),tt(e,t,0,.999,1.578,.336,.035,.039,.014),tt(e,Ue,0,.541,.031,.23,.158,.494,.069),tt(e,lt,0,.427,-.343,.249,.192,.63,.046),tt(e,pe,0,.524,-.386,.183,.013,.264,.006),tt(e,_s,0,.533,-.386,.157,.013,.232,.006),Bt(e,pt,[0,.54,-.427],[0,.647,-.441],.019),tt(e,Ue,0,.66,-.441,.071,.067,.092,.027),tt(e,pt,0,.686,-.441,.059,.013,.063,.006);for(let n of wt){let s=n*.377;tt(e,Ue,s,.448,-.068,.512,.157,.514,.067),tt(e,Ue,s,.773,.214,.472,.659,.163,.079).rotation.x=.19;for(let r of wt)Zt(e,Ue,s+r*.203,.772,.156,.064,.321,.102).rotation.x=.19,Bt(e,pt,[s+r*.074,1.03,.271],[s+r*.074,1.181,.286],.008),yt(e,lt,[[s+r*.154,.561,.08],[s+r*.16,.75,.103],[s+r*.123,1.044,.185]],.004);tt(e,Ue,s,1.168,.285,.277,.196,.17,.067).rotation.x=-.109,tt(e,Ue,n*.481,1.058,1.288,.251,.181,.143,.061),tt(e,ni,n*.818,.612,.113,.125,.565,2.45,.058),tt(e,Ue,n*.78,.633,-.026,.139,.114,1.72,.042);for(let r of[-.469,.683])tt(e,pe,n*.753,.787,r,.018,.044,.931,.008),tt(e,lt,n*.745,.746,r-.21,.038,.093,.214,.018),tt(e,pt,n*.719,.76,r-.21,.031,.024,.16,.011);yt(e,lt,[[n*.819,.782,.154],[n*.779,1.031,.127],[n*.69,1.387,.081]],.051)}qt(e)}function so(i,t,e,n,s){tt(i,pt,t,e,n,s,.083,.034,.014),tt(i,ft,t,e,n+.006,s-.007,.076,.031,.013);for(let r=-3;r<=3;r++)q(i,lt,t,e+r*.009,n+.022,s-.021,.004,.012),q(i,4211012,t,e+r*.009+.002,n+.028,s-.022,.001,.001);for(let r of wt)q(i,ft,t+r*.031,e,n+.023,.004,.063,.006);tt(i,pe,t,e,n+.03,.029,.006,.006,.003)}function Bx(i){let t=ee(i,"Centre stack");t.position.set(.37,-.318,-.645),tt(t,_s,0,-.118,0,.328,.385,.068,.028);for(let s of wt)so(t,s*.098,.015,.042,.135),yt(t,pt,[[s*.167,.052,.03],[s*.157,-.139,.034],[s*.141,-.307,.031]],.003);let e=Jt(256,256,s=>{s.translate(128,128),s.fillStyle="#07090a",s.fillRect(-128,-128,256,256),s.fillStyle="#fff";for(let r=0;r<12;r++)s.fillRect(-4,-113,8,21),s.rotate(Math.PI/6);s.rotate(-1.03),s.fillRect(-5,-66,10,68),s.rotate(2.1),s.fillRect(-4,-96,8,98)});ve(t,pt,0,.014,.067,.026,.003),$t(t,new Ei(.024,48),new se({map:e}),0,.014,.067);let n=Jt(640,360,(s,r,o)=>{s.fillStyle="#0f131a",s.fillRect(0,0,r,o),s.fillStyle="#9f1b19",s.fillRect(0,0,r,55),s.fillStyle="#fff",s.font="bold 32px Arial",s.fillText("FM",21,41),s.font="bold 61px Arial",s.textAlign="center",s.fillText("98.5 MHz",320,179),s.font="27px Arial",s.fillText("Band      Stations      Seek      Setup",320,334)});ii(t,n,0,-.122,.037,.193,.109);for(let s of wt){Ct(t,pt,s*.123,-.161,.042,.021,.018),Ct(t,lt,s*.123,-.161,.047,.019,.018);for(let r=0;r<3;r++)tt(t,lt,s*.123,-.064-r*.026,.037,.044,.023,.006,.003)}for(let s of[-.09,0,.09])Ct(t,pe,s,-.247,.041,.037,.02),Ct(t,ft,s,-.247,.05,.033,.025),q(t,16316671,s,-.221,.063,.003,.011,.003);qt(t)}function z0(i,t,e,n){Fx(i,n);let s=ee(i,"Cockpit"),r=new N(...$s(t));s.position.copy(r);let o=-r.x;if(!e){tt(s,lt,o,-.438,-.889,1.547,.266,.526,.092),ve(s,Ue,0,-.297,-.568,.18,.019),qt(s);return}let a=ae("Headliner",7236968,.86),l=Qt(32,h=>{let d=1.64*h-.82,f=.116*Math.exp(-(((d-o)/.238)**4));return[[d+o,-.308,-1.235],[d+o,-.284,-1.036],[d+o,-.31+f*.52,-.897],[d+o,-.319+f,-.796],[d+o,-.336+f,-.723],[d+o,-.371+f,-.689],[d+o,-.469,-.666],[d+o,-.737,-.723]]});for(let h of l)if(Math.abs(h[0][0])<.237)for(let d of h)d[2]=Math.min(d[2],-.796);Yt(s,ni,l),tt(s,ni,0,-.301,-.819,.473,.237,.133,.065),tt(s,ft,0,-.293,-.779,.427,.208,.046,.022);for(let h of wt){let d=[o+h*.829,-.337,-1.227],f=[o+h*.673,.139,-.329];yt(s,lt,[d,[o+h*.77,-.042,-.789],f],.037),yt(s,lt,[[d[0],-.282,-1.19],[o+h*.747,-.033,-.765],f],.029),yt(s,lt,[[o+h*.812,-.331,-1.206],[o+h*.813,-.307,-.329],[o+h*.812,-.283,.106]],.043)}tt(s,a,o,.134,.218,1.321,.039,1.065,.018),yt(s,lt,[[o-.68,.137,-.326],[o,.169,-.351],[o+.68,.137,-.326]],.026);for(let h of wt){let d=o+h*.367;yt(s,ft,[[d-.262,-.289,-1.071],[d,-.28,-1.075],[d+.278,-.286,-1.08]],.007)}tt(s,lt,o,-.566,-.692,1.573,.349,.148,.061),tt(s,pe,o+.427,-.346,-.657,.491,.069,.054,.013),tt(s,pe,-.316,-.346,-.65,.213,.071,.053,.012),so(s,-.301,-.337,-.61,.166),so(s,1.017,-.337,-.61,.153),Ct(s,pt,-.299,-.453,-.604,.043,.024),Ct(s,lt,-.299,-.453,-.585,.039,.022),tt(s,pe,-.299,-.453,-.567,.015,.055,.016,.005).rotation.z=.47,Bx(s);let c=Gc(s),u=Hc(s);return Wu(i,s,r,c,u)}function Wu(i,t,e,n,s,r=-.335,o=.166){let a=-e.x,l=ee(t,"Rear view mirror");l.position.set(a,.108,Math.min(-.574,r-.043)),l.rotation.y=-.265,tt(l,lt,0,0,0,.264,.081,.03,.014),yt(l,lt,[[0,.019,-.016],[0,.051,-.033],[0,.059,.064],[0,(o-.122)/.865,(r-l.position.z)/.865]],.009),l.scale.setScalar(.865);let c=ae("Mirror glass",8753301,.1,.85),u=tt(l,c,0,0,.014,.246,.066,.005,.002);qt(t);let h=ee(i,"Driver view"),d=Jt(16,256,(x,g,p)=>{let y=x.createLinearGradient(0,0,0,p);y.addColorStop(0,"#122838aa"),y.addColorStop(.22,"#34506510"),y.addColorStop(1,"#50607900"),x.fillStyle=y,x.fillRect(0,0,g,p)}),f=ii(h,d,a,.011,-.549,1.46,.291);f.material.depthWrite=!1,h.visible=!1;let m=l.position.x;return n(1,0,0),{group:h,eye:e,screen:u,update(x,g,p,y,v){l.position.x=Math.min(m,Math.max(0,.434*v-.129)),l.rotation.y=-l.position.x*.62,s.rotation.z=-y*1.05,n(x,g,p)}}}var Wc=new se({color:16733994}),Ma=i=>Math.PI*(.754+1.492*i);function Xu(i,t,e,n,s){let r=s==="speed",o=s==="fuel",a=o?4:r?n?120:140:8,l=r?20:1,c=Jt(512,512,(h,d,f)=>{h.translate(d/2,f/2);let m=h.createRadialGradient(0,0,12,0,0,251);m.addColorStop(0,n?"#ebece7":"#182339"),m.addColorStop(.88,n?"#bbbdb2":"#0b101d"),m.addColorStop(1,n?"#686864":"#3c6db3"),h.fillStyle=m,h.fillRect(-256,-256,512,512),h.textAlign="center",h.textBaseline="middle";let x=n?"#1a1c1e":"#f0f7ff";for(let g=0;g<=a/l*5;g++){let p=g*l/(5*a),y=Ma(p),v=g%5===0;if(h.fillStyle=s==="tach"&&p>.79?"#e73816":x,h.save(),h.rotate(y),h.fillRect(v?196:214,-3,v?36:16,v?7:4),h.restore(),v){h.font="bold "+(r?39:45)+"px Arial";let b=o?["E","","\xBD","","F"][g/5]:g*l/5;h.fillText(b,153*Math.cos(y),153*Math.sin(y))}}h.font="bold 25px Arial",h.fillStyle=x,h.fillText(r?"MPH":o?"FUEL":"\xD71000",0,-66),r&&(h.fillStyle="#0e1a1f",h.fillRect(-96,91,192,52),h.fillStyle=n?"#ffc850":"#c4eaff",h.font="bold 32px monospace",h.fillText("P R N D",0,118))});Ct(i,ft,t,0,0,e+.007,.02),ve(i,n?pe:pt,t,0,.011,e+.002,.0036),$t(i,new Ei(e,64),new se({map:c}),t,0,.012);let u=ee(i,r?"Speedometer":o?"Fuel":"Tachometer");return u.position.set(t,0,.016),q(u,Wc,e*.373,0,0,e*.953,.0032,.002),Ct(i,ft,t,0,.02,.01,.006),u.rotation.z=-Ma(.78),h=>u.rotation.z=-Ma(Math.min(1,h/a))}function Ox(i){let t=ee(i,"Horizontal speedometer");t.position.set(0,-.28,-.74),tt(t,io,0,0,-.026,.51,.178,.052,.012),tt(t,pt,0,0,.001,.456,.142,.008,.004);let e=Jt(1100,320,(s,r,o)=>{s.fillStyle="#10151a",s.fillRect(0,0,r,o),s.textAlign="center",s.fillStyle="#e9e7d0",s.font="bold 42px Arial";for(let a=0;a<=85;a++){let l=80+a*11;s.fillRect(l-1,105,a%5?2:4,a%5?12:27),a%10===0&&s.fillText(a,l,84)}s.fillStyle="#c4b16d",s.fillRect(66,139,964,4),s.font="27px Arial";for(let a=0;a<=130;a+=10)s.fillText(a,80+11*a/1.609,174);s.fillText("km/h",1015,174),s.font="bold 28px Arial",s.fillStyle="#e9e7d0",s.fillText("MPH",550,37),s.fillText("E   \u25B0\u25B0\u25B0\u25B0   F",196,255),s.fillText("P   R   N   D   2   1",546,255),s.fillText("C   \u25B0\u25B0   H",904,255)});ii(t,e,0,0,.007,.361,.132);let n=q(t,Wc,0,.02,.011,.004,.054,.003);return n.name="Speedometer",q(t,Wc,.009,-.045,.011,.014,.003,.002),(s,r)=>{n.position.x=(80+11*Math.min(85,r)-550)*.361/1100}}function k0(i,t){if(t==="atlas")return{update:Gc(i,"ATLAS"),wheel:Hc(i)};if(t==="prizm"||t==="camry"||t==="tempo")return zx(i,t);let e=t==="crown",n=t==="element",s;if(e)s=Ox(i);else{let l=ee(i,"Instruments");l.position.set(0,-.269,-.756);let c=Xu(l,0,.082,n,"speed"),u=Xu(l,-.145,.054,n,"tach");Xu(l,.145,.054,n,"fuel"),qt(l),s=(h,d,f)=>{c(d),u(.72+5.71*f)}}let r=ee(i,"Column"),o=ee(r,"Steering wheel");r.position.set(0,-.308,-.563),r.rotation.x=-.21;let a=e?eo:Ue;ve(o,a,0,0,0,e?.19:.181,e?.014:.019),ve(o,e?eo:ft,0,0,.009,e?.182:.165,.0015),Ct(r,lt,0,-.023,-.083,.046,.114);for(let l of wt)if(Bt(r,lt,[0,0,-.091],[l*.197,.023,-.087],.01),tt(r,lt,l*.189,.023,-.087,.059,.025,.026,.011),e)tt(o,a,l*.125,.011,0,.138,.048,.033,.012).rotation.z=l*.17,tt(o,a,l*.091,-.098,0,.039,.137,.031,.012).rotation.z=l*.49;else{tt(o,Ue,l*.128,0,0,.113,.066,.041,.019).rotation.z=l*.12,tt(o,n?no:pe,l*.126,.004,.021,.069,.045,.013,.006);for(let c=-1;c<=1;c++)tt(o,lt,l*(.121+c*.016),.006,.028,.013,.019,.006,.002);yt(o,Ue,[[l*.045,-.018,0],[l*(n?.041:.069),-.103,.002],[l*(n?.024:.093),n?-.173:-.149,0]],.022),yt(o,pe,[[l*.052,-.041,.02],[l*(n?.038:.073),-.101,.021],[l*(n?.023:.088),n?-.154:-.139,.018]],.005)}return e&&(yt(r,pt,[[.041,0,-.137],[.144,.016,-.109],[.237,.052,-.097]],.007),tt(r,pt,.237,.052,-.097,.062,.028,.033,.013).rotation.z=.48),tt(o,a,0,-.008,.012,e?.207:.169,e?.12:.132,.056,.027),e&&(tt(o,ae("Horn pad piping",8947329,.64),0,-.006,.04,.176,.088,.009,.004),tt(o,a,0,-.006,.044,.172,.084,.009,.004)),yi(o,t,0,0,e?.05:.047,e?.023:.026),qt(r),qt(o),{wheel:o,update:s}}function zx(i,t){let e=t==="tempo"?ys:Ue,n=t==="prizm",s=n||t==="tempo",r=n?"#ffefd4":s?"#c2f6db":"#eff4e6",o=ee(i,"Analog instruments");o.position.set(0,-.266,-.754);let a=(d,f,m,x,g)=>{let p=d==="Speedometer",y=d==="Tachometer",v=Jt(512,512,T=>{T.translate(256,256),T.textAlign="center",T.textBaseline="middle",T.fillStyle=s?"#101619":"#111216",T.fillRect(-256,-256,512,512);let E=5*x/g;for(let _=0;_<=E;_++){let R=Ma(_/E),M=_%5===0;if(T.fillStyle=y&&_/E>=.8?"#ed5427":r,T.save(),T.rotate(R),T.fillRect(M?199:219,-2,M?39:17,M?6:4),T.restore(),M){let S=_/5*g,A=p||y?S:S===0?d==="Fuel"?"E":"C":S===x?d==="Fuel"?"F":"H":"";T.font="bold "+(p?36:41)+"px Arial",T.fillText(A,157*Math.cos(R),157*Math.sin(R))}}T.font="bold 26px Arial",T.fillStyle=r,T.fillText(p?"MPH":y?"\xD71000 r/min":d.toUpperCase(),0,p&&!s?57:-68),p&&(s||(T.strokeStyle=r,T.lineWidth=4,T.beginPath(),T.arc(0,-45,51,Math.PI,2*Math.PI),T.stroke(),T.fillText("E",-65,-49),T.fillText("F",65,-49),T.strokeStyle="#ff6930",T.lineWidth=6,T.beginPath(),T.moveTo(0,-45),T.lineTo(32,-75),T.stroke()),T.fillStyle="#040505",T.fillRect(-105,87,210,49),T.font="bold 35px monospace",T.fillStyle=r,T.fillText(s?"0 1 9 9 2":"0 1 9 9 9",0,112))});Ct(o,ft,f,0,0,m+.005,.015),ve(o,s?lt:Ue,f,0,.009,m+.001,.003),$t(o,new Ei(m,64),new se({map:v}),f,0,.011);let b=ee(o,d);return b.position.set(f,0,.016),q(b,Wc,m*.38,0,0,m*.985,.003,.002),Ct(o,lt,f,0,.018,.009,.005),T=>b.rotation.z=-Ma(Math.min(1,T/x))},l=a("Speedometer",s?0:.069,s?.084:.072,n?110:s?100:140,s?10:20),c=s?null:a("Tachometer",-.084,.066,8,1);s&&a("Fuel",.138,.041,4,1)(3),s&&a("Temp",-.138,.041,4,1)(1.9),qt(o);let u=ee(i,"Column"),h=ee(u,"Steering wheel");u.position.set(0,-.307,-.566),u.rotation.x=-.205,ve(h,e,0,0,0,.184,s?.015:.018),ve(h,ft,0,0,.009,.17,.0017),Ct(u,lt,0,-.023,-.089,.047,.125);for(let d of wt)if(Bt(u,lt,[0,0,-.089],[d*.206,.032,-.079],.009),tt(u,lt,d*.193,.031,-.079,.066,.024,.026,.01).rotation.z=d*.151,tt(h,e,d*.126,.002,0,.119,s?.059:.048,.042,.018).rotation.z=d*(s?.065:.173),s){tt(h,lt,d*.134,.001,.019,.048,.039,.009,.004);for(let f of[-.009,.009])q(h,e,d*.134,f,.024,.041,.014,.005)}else yt(h,e,[[d*.053,-.046,0],[d*.048,-.099,.002],[d*.026,-.173,0]],.02);return tt(h,e,0,-.007,.01,s?.211:.181,s?.122:.137,.059,s?.015:.029),tt(h,lt,0,-.005,.04,s?.182:.166,s?.099:.111,.009,.004),tt(h,e,0,-.005,.044,s?.178:.162,s?.095:.107,.009,.004),yi(h,t,0,0,.052,s?.036:.029),qt(h),qt(u),{wheel:h,update(d,f,m){l(f),c&&c(.78+5.65*m)}}}var kx=xi("Gray upholstery",7501435,.81),qu=xi("Burgundy cloth",9513784,.86),ba=xi("Dark red dash pad",6035490,.79),ro=xi("Graphite cloth",4343892,.83),Yu=xi("Light gray velour",12368308,.85),Zu=xi("Warm gray dash pad",10000016,.78);function Vx(i,t,e,n){let{id:s,width:r}=t,o=s==="crown",a=s==="odyssey",l=s==="element",c=s==="camry"||s==="prizm"||s==="tempo",u=s==="tempo",h=ee(i,"Upholstery"),d=o?Yu:u?qu:c||l||a?kx:Ue,f=r/2-.107,m=n.y-1.23,x=c?[.205,s==="prizm"?.91:u?.957:1.026]:o?[.206,1.136]:l?[.186,1.111]:a?[.011,.927,1.826]:[.191,1.097,1.91];q(h,u?ba:ft,0,.274,.274,f*2,.072,3.44);for(let[g,p]of x.entries()){let y=m+.466+(g?.026:0),v=o||c&&g===1||g===2||g===1&&s==="atlas";v&&(tt(h,d,0,y,p-.252,Math.min(1.471,2*f),.183,.51,.081),tt(h,d,0,y+.291,p,Math.min(1.471,2*f),.624,.197,.073).rotation.x=.148);for(let b of wt){let T=b*(g===2?.447:-n.x);if(o){for(let E=-3;E<=3;E++){let _=T+E*.068;yt(h,Zu,[[_,y+.109,p-.128],[_,y+.326,p-.095],[_,y+.531,p-.064]],.002),yt(h,Zu,[[_,y+.085,p-.446],[_,y+.092,p-.352],[_,y+.092,p-.128]],.002)}!g&&b===1&&tt(h,Yu,0,y+.156,p-.24,.209,.135,.408,.052)}if(!v){tt(h,d,T,y,p-.246,.507,.166,.511,.073),tt(h,d,T,y+.301,p,.487,.671,.179,.076).rotation.x=.167;for(let E of wt)Zt(h,l?no:d,T+E*.21,y+.314,p-.067,.059,.314,.101).rotation.x=.164,yt(h,lt,[[T+E*.161,y+.056,p-.118],[T+E*.141,y+.471,p-.067],[T+E*.114,y+.578,p-.021]],.003);tt(h,ft,T,y-.122,p-.152,.338,.166,.36,.042)}if(c)for(let E=-2;E<=2;E++){let _=T+E*.057;yt(h,u?ba:ni,[[_,y+.101,p-.122],[_,y+.4,p-.071],[_,y+.539,p-.053]],.0026)}if(!((o||u)&&g)){for(let E of wt)Bt(h,pt,[T+E*.069,y+.574,p+.052],[T+E*.069,y+.696,p+.052],.008);tt(h,d,T,y+.703,p+.054,.277,.179,.154,.055)}}}for(let g of wt){tt(h,o?eo:u?ys:ni,g*f,e.cowl-.322,.125,.096,.632,2.48,.046),tt(h,d,g*(f-.036),e.cowl-.289,.108,.147,.098,1.914,.041);for(let p of u?[-.34]:[-.5,.715])tt(h,o?io:u?ba:c?ro:pe,g*(f-.053),e.cowl-.099,p,.026,.054,.954,.01),tt(h,ft,g*(f-.069),e.cowl-.151,p-.146,.027,.068,.221,.012),tt(h,pt,g*(f-.089),e.cowl-.146,p-.146,.021,.024,.149,.01)}if(c){let g=e.tail-.04;tt(h,u?qu:ni,0,g,1.323,1.287,.047,.43,.022);for(let p of wt)Ct(h,lt,p*.465,g+.026,1.332,.083,.008).rotation.x=0}!o&&!l&&(tt(h,u?ys:Ue,0,.484+m,.053,.243,.233,.52,.054),tt(h,u?ba:lt,0,.481+m,-.421,.254,.193,.524,.039),a||(tt(h,pe,0,.586+m,-.389,.173,.022,.206,.011),Bt(h,pt,[0,.592+m,-.377],[0,.699+m,-.391],.018),tt(h,u?ys:Ue,0,.711+m,-.391,.072,.071,.092,.035))),qt(h)}function V0(i,t,e,n){Ct(i,pe,t,e,n,.063,.026),Ct(i,ft,t,e,n+.013,.056,.014),ve(i,pt,t,e,n+.022,.054,.003);for(let s=-3;s<=3;s++)q(i,ni,t,e+s*.013,n+.023,.101-s*s*.004,.005,.01);tt(i,pe,t,e,n+.029,.029,.008,.006,.003)}function Gx(i,t,e){let n=ee(i,"Radio and climate controls"),s=t==="atlas",r=t==="odyssey",o=t==="crown",a=t==="element";if(n.position.set(e,-.322,-.64),t==="tempo"||t==="camry"||t==="prizm"){let h=t==="tempo";tt(n,h?ys:ni,0,-.108,0,.325,.359,.079,h?.012:.032);for(let f of wt){let m=f*.078;tt(n,ft,m,.006,.041,.137,.07,.017,.008);for(let x=-3;x<=3;x++)q(n,ro,m,.006+x*.009,.053,.129,.004,.014);q(n,lt,m,.006,.065,.025,.01,.007)}let d=Jt(800,244,(f,m,x)=>{f.fillStyle="#121416",f.fillRect(0,0,m,x),f.fillStyle="#081914",f.fillRect(52,22,m-104,82),f.font="bold 55px monospace",f.textAlign="center",f.fillStyle=h?"#76e7bd":"#b5eda1",f.fillText("FM  98.5   ST",400,81),f.fillStyle="#030303",f.fillRect(165,119,470,31),f.font="bold 25px Arial",f.fillStyle="#d7d8d7",f.fillText("AM   FM    1    2    3    4    5    6    TAPE",400,212)});tt(n,lt,0,-.093,.045,.292,.111,.032,.008),ii(n,d,0,-.093,.063,.237,.093);for(let f of wt)Ct(n,ft,f*.126,-.103,.067,.018,.019),q(n,pe,f*.126,-.092,.078,.002,.009,.003);if(h)for(let f=0;f<2;f++){let m=-.188-f*.04;tt(n,lt,0,m,.048,.252,.033,.014,.004);for(let x=-6;x<=6;x++)q(n,f?pe:x<0?4492484:13455418,x*.018,m+.009,.056,.013,.003,.002);tt(n,ro,f?.04:-.04,m,.065,.026,.031,.024,.005)}else for(let f of[-.085,0,.085])Ct(n,ft,f,-.209,.046,.034,.023),ve(n,h?lt:ro,f,-.209,.064,.034,.004),q(n,pe,f,-.185,.063,.004,.012,.003);qt(n);return}if(tt(n,o?io:s?_s:a?no:pe,0,-.092,0,o?.396:.362,.369,.076,o?.009:.03),a)for(let h of wt)V0(n,h*.145,.005,.046);else if(s)for(let h of wt){tt(n,pt,h*.165,-.065,.049,.061,.158,.021,.009),q(n,ft,h*.165,-.065,.062,.053,.151,.012);for(let d=-5;d<=5;d++)q(n,ni,h*.165,-.065+d*.012,.071,.046,.004,.006)}else for(let h of wt)so(n,h*.087,.009,.042,.154);let c=Jt(600,288,(h,d,f)=>{h.fillStyle=s?"#101c30":o?"#0c1616":"#18212b",h.fillRect(0,0,d,f),h.textAlign="center",h.font="bold 88px monospace",h.fillStyle=o?"#74db9a":a?"#ff9844":r?"#95d3ec":"#ecf5ff",h.fillText(o?"FM  98.5":"98.5 MHz",300,143),h.font="bold 32px Arial",h.fillText(s?"Radio        Media        Setup":o?"AM     FM     TAPE":"FM1    1    2    3    4    5    6",300,244)}),u=s?-.06:a?.006:-.094;tt(n,ft,0,u,.049,a?.163:.253,s?.149:.096,.026,.009),ii(n,c,0,u,.064,a?.137:.199,s?.121:.077);for(let h of wt)Ct(n,pt,h*(a?.065:.114),u-.039,.071,.016,.016),Ct(n,lt,h*(a?.065:.114),u-.039,.081,.014,.017);for(let h of[-.083,0,.083]){let d=a?-.116:-.199;Ct(n,pt,h,d,.045,.032,.021),Ct(n,lt,h,d,.057,.029,.022),q(n,14870255,h,d+.021,.07,.004,.011,.003)}if(r||a){let h=r?-.134:0,d=r?-.132:-.213;Bt(n,pt,[h,d,.023],[h,d+.054,.132],.012),tt(n,Ue,h,d+.051,.149,.049,.078,.061,.022)}qt(n)}function G0(i,t,e){let{id:n,width:s,height:r}=t,o=n==="crown",a=n==="element",l=new N(...$s(t)),c=-l.x,u=s/2,h=e.a-l.z,d=l.z-e.front,f=r-l.y-(o?.054:.093),m=ee(i,"Cockpit");m.position.copy(l),Vx(i,t,e,l);let x=n==="tempo"||n==="camry"||n==="prizm",g=o?Zu:n==="tempo"?ba:ni,p=n==="tempo"?ys:x?ro:o?io:a?no:pe;Yt(m,g,Qt(44,T=>{let E=u*(T*2-1)+c,_=.112*Math.exp(-((E/.241)**6));return[[E,e.cowl-l.y+.032,-d-.019],[E,-.286,-d*.86],[E,-.277+_*.62,-.921],[E,-.329+_,-.802],[E,-.376,-.788],[E,-.434,-.671]]})),tt(m,o?eo:g,c,-.549,-.696,s-.151,.324,.173,.05);let y=o?.243:.209;for(let T of wt){let E=c+T*(u-.085),_=T*y;tt(m,p,(_+E)/2,-.346,-.67,Math.abs(E-_),o?.145:.088,.061,.018)}tt(m,g,0,-.295,-.862,o?.538:.474,.233,.158,o||n==="tempo"?.021:.066),tt(m,ft,0,-.277,-.818,.434,.207,.047,.016);for(let T of wt){let E=[c+T*(u-.068),e.cowl-l.y,-d],_=[c+T*(u*e.roof-.012),f,h],R=E.map((S,A)=>(S+_[A])/2);R[0]+=T*.02,R[2]-=.04,yt(m,g,[E,R,_],o?.03:.041),yt(m,lt,[E,[c+T*(u-.095),e.cowl-l.y,.158]],.031);let M=c+T*u*.43;yt(m,ft,[[M-.238,-.273,-d*.89],[M,-.269,-d*.89],[M+.238,-.273,-d*.89]],.006)}if(tt(m,o?Yu:n==="tempo"?qu:ft,c,f+.007,(h+e.b-l.z)/2,u*e.roof*1.96,.034,e.b-e.a,.016),yt(m,g,[[c-u*e.roof,f,h],[c,f+.018,h],[c+u*e.roof,f,h]],.027),a)V0(m,-.308,-.324,-.604);else if(x){tt(m,ft,-.294,-.331,-.616,.121,.076,.026,.009);for(let T=-3;T<=3;T++)q(m,ro,-.294,-.331+T*.009,-.599,.112,.004,.012);tt(m,lt,-.294,-.331,-.59,.028,.012,.009,.004)}else so(m,-.319,-.334,-.623,.142);Ct(m,pt,-.315,-.452,-.601,.036,.027),Ct(m,lt,-.315,-.452,-.584,.032,.02),Gx(m,n,c);let{wheel:v,update:b}=k0(m,n);return Wu(i,m,l,b,v,h,x?f+.024:f)}var Hx={prizm:{nose:.624,cowl:.77,tail:.84,front:-1.013,back:1.44,a:-.384,b:.725,roof:.784,corner:.211,split:.117,post:.969,base:.149},camry:{nose:.675,cowl:.828,tail:.912,front:-1.162,back:1.638,a:-.323,b:.818,roof:.763,corner:.292,split:.154,post:1.113,base:.152},tempo:{nose:.642,cowl:.794,tail:.869,front:-1.039,back:1.521,a:-.368,b:.743,roof:.779,corner:.218,split:.477,base:.159},atlas:{nose:1.026,cowl:1.104,tail:1.147,front:-1.293,back:2.307,a:-.542,b:2.019,roof:.852,corner:.185,split:.236,post:1.304,base:.226},element:{nose:.892,cowl:1.012,tail:1.048,front:-1.118,back:2.004,a:-.602,b:1.89,roof:.893,corner:.126,split:.398,post:1.09,base:.222},odyssey:{nose:.781,cowl:1.012,tail:1.103,front:-1.674,back:2.29,a:-.646,b:2.079,roof:.81,corner:.248,split:.093,post:1.316,base:.185},crown:{nose:.799,cowl:.849,tail:.894,front:-1.103,back:1.481,a:-.567,b:.973,roof:.84,corner:.124,split:.181,post:.815,base:.176}},Wx=new se({transparent:!0,depthWrite:!1,map:Jt(128,256,i=>{i.filter="blur(6px)",i.fillStyle="#000c",i.fillRect(11,14,106,228)})});function H0(i){let t=new Me,e=ee(t,"Coachwork"),n=ee(t,"Windshields"),{id:s,width:r,length:o,height:a,radius:l}=i;t.name=i.year+" "+i.name;let c=Hx[s],{front:u,back:h,a:d,b:f,roof:m,split:x,post:g,corner:p,base:y,cowl:v,tail:b,nose:T}=c,E=s==="atlas",_=s==="element",R=s==="odyssey",M=s==="crown",S=s==="camry",A=s==="tempo",D=s==="prizm",L=S||A||D,U=r/2,k=o/2,F=k-p,B=i.base/2,O=l+(E?.054:.046),$=ae(i.paint+" enamel",i.color,M?.286:.236,E?.19:.39,{clearcoat:1,clearcoatRoughness:.116}),et=ae("Brake lamp",10093841,.177,.18,{emissive:4259841,clearcoat:1}),ut=P=>P<u?xe(v,T,((u-P)/(u+F))**(M?1.18:1.79)):xe(v,b,(P-u)/(F-u)),ht=P=>U-.014+.015*Math.exp(-((Math.abs(P)-B)**2)/.165)-(S?.092:D?.073:A?.065:R?.074:M?.019:.041)*Math.max(0,(Math.abs(P)-F+.45)/.45)**2,Dt=P=>(1-P*P)*(M?.022:.042)+.011*Math.sin(P*Math.PI)**2,Nt=P=>Math.abs(Math.abs(P)-B)<=O+1e-5?l+Math.sqrt(Math.max(0,O**2-(Math.abs(P)-B)**2)):y,Ht=[],it=new Set([...Qt(72,P=>xe(-F,F,P)),u,h,-F,F]);for(let P of[-B,B]){for(let X of Qt(36,nt=>Math.cos(Math.PI*nt)))it.add(P+O*X);for(let X of wt)it.add(P+X*(O+.006))}let rt=[...it].sort((P,X)=>P-X),At=$t(t,new we(r+.71,o+1.02),Wx,0,.022,0);At.name="Ground shadow",At.rotation.x=-Math.PI/2,q(e,ft,0,y+.021,0,r-.473,.064,o-.31);for(let P of wt){let X=(Y,zt,vt=0)=>[P*(ht(Y)-vt),zt,Y],nt=rt.map(Y=>{let zt=Nt(Y),vt=ut(Y),I=vt-(M?.055:L?.073:.105);return[[.229,zt],[.021,zt],[.008,y+.067],[.017,y+.152],[.012,_?.685:y+.265],[.002,I-.046],[0,I],[.014,I+.016],[.016,vt-.028],[.033,vt-.009],[.059,vt]].map(([w,V],Z)=>X(Y,Z<2?V:Math.max(zt+Z*5e-4,V),w))});Yt(e,ft,nt.map(Y=>Y.slice(0,2))),Yt(e,ft,rt.map(Y=>[X(Y,y,.229),X(Y,Nt(Y),.229)])),Yt(e,_?_i:$,nt.map(Y=>Y.slice(1,5))),Yt(e,$,nt.map(Y=>Y.slice(4,7))),Yt(e,$,nt.map(Y=>Y.slice(6)));for(let Y of[-B,B]){let zt=_?.114:E?.063:.029;Yt(e,_?_i:E?lt:$,Qt(44,vt=>{let I=vt*Math.PI;return[[0,.021],[.09,-.005],[.53,-.014],[.91,-.006],[1,.012]].map(([w,V])=>X(Y+(O+w*zt)*Math.cos(I),l+(O+w*zt)*Math.sin(I),V))})),Ht.push(B0(t,P,Y,i))}let H=B-O;if(yt(e,E?lt:_?_i:$,[-H,0,H].map(Y=>X(Y,y+.044,.011)),.043),(E||R)&&yt(e,pt,[-H,0,H].map(Y=>X(Y,y+.083,-.012)),.008),M||L)for(let[Y,zt]of[[-F,-B-O],[-H,H],[B+O,F]]){let vt=Qt(18,I=>xe(Y,zt,I));if(L){let I=D?.397:A?.413:.449;Yt(e,A||D?lt:$,vt.map(w=>[X(w,I-.032,.009),X(w,I-.022,-.005),X(w,I+.019,-.006),X(w,I+.028,.008)])),A&&yt(e,$,vt.map(w=>X(w,.583,-.004)),.003);continue}Yt(e,lt,vt.map(I=>[X(I,.437,-.009),X(I,.505,-.008)]));for(let I of[.433,.51])yt(e,pt,vt.map(w=>X(w,I,-.012)),.006)}for(let Y of[-H+.048,x,...A?[]:[_?.93:g]]){let zt=Y>H-.011;yt(e,ft,[X(Y,ut(Y),.057),X(Y,ut(Y)-.038,.012),X(Y,ut(Y)-.105,-.003),...zt?[X(Y-.048,S||D?.669:.777,-.004),X(H-.012,S||D?.514:.609,-.004)]:[],X(zt?H-.025:Y,y+.209,-.001),X(zt?H-.025:Y,y+.071,.005)],.004)}for(let Y of _||A?[x-.151]:[x-.142,R?x+.17:g-.151]){let zt=ut(Y)-.139;Zt(e,ft,P*ht(Y),zt,Y,.014,.037,.102),tt(e,_||A||D?lt:M||R?pt:$,P*(ht(Y)+.014),zt+.005,Y,.042,.033,.181,.014),E&&q(e,pt,P*(ht(Y)+.036),zt+.01,Y,.004,.006,.149)}if(R&&yt(e,ft,Qt(16,Y=>X(1.206+Y*.977,.958,-.007)),.012),_)for(let Y of wt)Yt(e,_i,Qt(20,zt=>{let vt=Y*xe(B-.52,F,zt);return[X(vt,Math.max(.68,Nt(vt)),-.007),X(vt,.824+.055*Math.sin(Math.PI*zt),-.006)]}));let J=u+(R?.627:.312),Rt=ut(J)+.087,ct=U+.094;yt(e,lt,[[P*(U-.091),Rt-.104,J],[P*U,Rt-.043,J],[P*ct,Rt,J]],.031),tt(e,M?pt:A||D?lt:_?_i:$,P*ct,Rt,J,.251,E||_?.175:.138,.163,.06),tt(e,lt,P*ct,Rt,J+.076,.228,E||_?.152:.119,.029,.014),Zt(e,pt,P*ct,Rt,J+.086,.106,E||_?.069:.054,.017),(E||R)&&tt(e,De,P*ct,Rt-.014,J-.082,.18,.014,.012,.006)}for(let P of[!1,!0]){let X=rt.filter(H=>P?H>=h:H<=u),nt=(H,J)=>[J*(ht(H)-.059),ut(H)+Dt(J),H];if(Yt(e,$,X.map(H=>Qt(36,J=>nt(H,J*2-1)))),!P||M||L)for(let H of wt)yt(e,ft,X.map(J=>nt(J,H*(P?.78:xe(.68,.9,(J+F)/(u+F))))),.003),P||yt(e,$,X.map(J=>nt(J,H*(M?.042:.546))),.006)}let Kt=a-(M?.061:.078),Et=(P,X)=>[P*(U*m+.012*Math.sin(Math.PI*X)),Kt+.032*Math.sin(Math.PI*X),xe(d,f,X)],jt=(P,X,nt)=>{let H=X?h:u,[J,Rt,ct]=Et(P,+X),Y=Math.sin(nt*Math.PI);return[xe(P*(ht(H)-.059),J,nt)+P*.018*Y,xe(ut(H),Rt,nt)+.018*Y,xe(H,ct,nt)+(X?1:-1)*Y*(L?.076:M?.027:.039)]};Yt(e,$,Qt(32,P=>Qt(32,X=>{let[nt,H,J]=Et(1,P);return[(2*X-1)*nt,H+Dt(2*X-1),J]})));for(let P of[!1,!0]){let X=(nt,H)=>{let[J,Rt,ct]=jt(1,P,nt);return[H*J,Rt+Dt(H),ct+(P?1:-1)*.054*(1-H*H)*Math.sin(Math.PI*nt)]};for(let[nt,H,J]of[[0,.067,ft],[.067,.941,tr],[.941,1,ft]])Yt(J===tr?n:e,J,Qt(14,Rt=>Qt(28,ct=>X(xe(nt,H,Rt),ct*2-1))));if(P){for(let nt=1;nt<=10;nt++)yt(e,lt,Qt(16,H=>X(.084*nt,1.77*H-.885)),9e-4);L?(tt(e,lt,0,b+.028,h-.154,.341,.061,.16,.028),tt(e,et,0,b+.033,h-.073,.293,.026,.009,.004)):M||(tt(e,$,0,Kt+.014,f+.066,U*m*2,.06,.179,.029),tt(e,et,0,Kt+.009,f+.156,.37,.024,.011,.005),yt(e,lt,[X(.101,0),X(.153,.31),X(.193,.652)],.012))}else for(let nt of[-.42,.41])yt(e,lt,Qt(9,H=>X(.084+.021*H,nt+H*.746-.373)),.008)}for(let P of wt){let X=Qt(24,H=>{let[J,Rt,ct]=jt(P,!1,H),[Y,zt,vt]=jt(P,!0,H),I=Z=>{let st=(Z-ct)/(vt-ct);return[xe(J,Y,st)+P*.011*Math.sin(Math.PI*st),xe(Rt,zt,st),Z]},w=vt-(L?xe(A?.291:.346,.137,H):M?.189:_?.151:.203)-.061*H**8-.047*(1-H)**10;if(L){let Z=x-H*(A?.107:.066),st=ct+.069+.051*H**7+.034*(1-H)**7,Q=[ct,st,Z-.051,Z+.051];return(S||D)&&Q.push(w-.215*(1-H)-.056,w-.215*(1-H)-.026),[...Q,w,vt].map(I)}let V=M?xe(.884,.639,H):g-.045*H;return[ct,ct+.075+.047*H**8+.048*(1-H)**10,x-.054-.062*H,x+.054-.062*H,V-.051,V+.051,w,vt].map(I)}),nt=X[0].length-1;for(let H=0;H<nt;H++)Yt(e,H===0||H===nt-1?$:H%2?tr:lt,X.map(J=>J.slice(H,H+2)));for(let H of[0,nt])yt(e,$,X.map(J=>J[H]),.021);for(let H of[1,nt-1])yt(e,M?pt:ft,X.map(J=>J[H]),.013);yt(e,$,Qt(22,H=>Et(P,H)),.023);for(let H of[X[0],X.at(-1)])yt(e,ft,H.slice(1,-1),.015),(M||E||S)&&yt(e,pt,H.slice(1,-1).map(([J,Rt,ct])=>[J+P*.014,Rt,ct]),.007);if(R||E){yt(e,E?pt:lt,Qt(22,H=>{let[J,Rt,ct]=Et(P,H);return[J-P*.089,Rt+.063-.042*(2*H-1)**10,ct]}),.024);for(let H of[.085,.51,.915]){let[J,Rt,ct]=Et(P,H);tt(e,lt,J-P*.089,Rt+.029,ct,.062,.064,.117,.026)}}}O0(e,i,$,et,{edge:F,span:ht,bow:Dt,belt:ut,pillar:jt,base:y});for(let P of e.children)P.isGroup&&qt(P);qt(e);let Oe=G0(t,i,c);return{root:t,wheels:Ht,dash:Oe,hide:[n],brake(P){et.emissive.setHex(P?16717842:4259841)}}}var Xx=ae("Touring tire",1513242,.81),Ju=ae("Brushed steel",8488074,.39,.68);function W0(i,t,e){let n=ee(i,(t<0?"Left":"Right")+(e<0?" front":" rear"));n.position.set(t*.789,.333,e);let s=ee(n,"215/55 R17");s.rotation.y=t*Math.PI/2;let r=[[.214,-.09],[.26,-.106],[.296,-.107],[.322,-.096],[.332,-.08]];for(let a of[-.062,-.024,.024,.062])r.push([.333,a-.004],[.326,a-.003],[.326,a+.003],[.333,a+.004]);r.push([.332,.08],[.322,.096],[.296,.107],[.26,.11],[.222,.102],[.214,.09]),$t(s,new di(r.map(([a,l])=>new _t(a,l)),64),Xx).rotation.x=Math.PI/2;for(let a of[.232,.238,.303])ve(s,ft,0,0,.106,a,.0019);Ct(s,lt,0,0,-.012,.216,.087),Ct(s,Ju,0,0,.037,.164,.012);for(let a of[.122,.135,.157])ve(s,lt,0,0,.043,a,.001);Ct(s,lt,0,0,.056,.081,.024),ve(s,pe,0,0,.087,.208,.012),ve(s,pt,0,0,.097,.213,.004),Ct(s,pe,0,0,.078,.075,.024);for(let a=0;a<5;a++){let l=a*Math.PI*.4,c=(d,f,m)=>[d*Math.sin(l)+f*Math.cos(l),d*Math.cos(l)-f*Math.sin(l),m];for(let d of wt)Yt(s,pe,[[.052,.018,.017,.09],[.097,.023,.02,.105],[.17,.035,.015,.11],[.207,.047,.018,.096]].map(([m,x,g,p])=>[c(m,d*x-g,p-.031),c(m,d*x-g,p-.004),c(m,d*x-g*.75,p),c(m,d*x+g*.76,p),c(m,d*x+g,p-.005),c(m,d*x+g,p-.031)]));let[u,h]=c(.054,0,0);Ct(s,ft,u,h,.092,.012,.005),Ct(s,Ju,u,h,.095,.007,.004)}qt(s);let o=ts(s,0,0,.101,.034);return qt(o),tt(i,Ju,t*.838,.333,e+.132,.037,.124,.057,.014),n}var qx=ae("Amber side marker",16085268,.24,.22,{clearcoat:1}),Yx=new se({transparent:!0,depthWrite:!1,map:Jt(128,256,i=>{i.filter="blur(6px)",i.fillStyle="#000d",i.fillRect(12,15,104,226)})}),Sa=-1.19,$u=1.73,er=2.13,oo=.373,qc=i=>Math.min(1,Math.max(0,i)),kn=i=>.917+.029*i-.1*qc((Sa-i)/.94)**1.7,Di=i=>.905+.011*Math.exp(-((Math.abs(i)-1.4)**2)/.15)-.057*qc((Math.abs(i)-1.65)/.48)**2,Xc=i=>Math.abs(Math.abs(i)-1.4)<=oo+1e-5?.333+Math.sqrt(Math.max(0,oo**2-(Math.abs(i)-1.4)**2)):.158,Yc=i=>.046*(1-i*i)+.015*Math.sin(Math.PI*i)**2,Ku=i=>Di(i)-.067;function Zx(i,t){let e=new Set([...Qt(76,r=>xe(-er,er,r)),Sa,$u,-er,er]);for(let r of[-1.4,1.4]){for(let o of Qt(32,a=>Math.cos(Math.PI*a)))e.add(r+oo*o);for(let o of wt)e.add(r+o*(oo+.008))}let n=[...e].sort((r,o)=>r-o),s=(r,o)=>[[.205,Xc(r)],[.023,Xc(r)],[.009,.22],[.019,.315],[.004,.52],[.001,.7],[0,kn(r)-.101],[.013,kn(r)-.082],[.018,kn(r)-.043],[.037,kn(r)-.014],[.067,kn(r)]].map(([a,l],c)=>[o*(Di(r)-a),c<2?l:Math.max(Xc(r)+.001*c,l),r]);for(let r of wt){let o=n.map(l=>s(l,r));Yt(i,ft,o.map(l=>l.slice(0,2))),Yt(i,t,o.map(l=>l.slice(1,7))),Yt(i,t,o.map(l=>l.slice(6))),Yt(i,ft,n.map(l=>[[r*(Di(l)-.205),.15,l],[r*(Di(l)-.205),Xc(l),l]]));for(let l of[-1.4,1.4])Yt(i,t,Qt(40,c=>[[0,.023],[.004,.001],[.019,-.003],[.032,.005]].map(([u,h])=>{let d=l+(oo+u)*Math.cos(Math.PI*c);return[r*(Di(d)-h),.333+(oo+u)*Math.sin(Math.PI*c),d]})));let a=(l,c,u)=>[r*(Di(l)-u),c,l];for(let[l,c]of[[-.982,-.976],[.153,.124],[1.178,.974]]){let u=l>1;yt(i,ft,[a(l,kn(l),.064),a(l,kn(l)-.035,.018),a(l,kn(l)-.1,-.002),...u?[a(1.132,.644,-.003),a(1.034,.53,-.003)]:[],a(c,.38,.008),a(c,.22,.008)],.004)}for(let l of[-.021,1.012]){let c=kn(l)-.11;Zt(i,ft,r*(Di(l)-.004),c,l,.009,.033,.093),tt(i,t,r*(Di(l)+.012),c,l,.039,.032,.185,.014),tt(i,pt,r*(Di(l)+.031),c+.006,l,.004,.006,.158,.002)}yt(i,t,[a(-1.046,.196,.022),a(-.92,.187,-.006),a(.94,.187,-.006),a(1.054,.196,.024)],.027),yt(i,pt,[a(-1.01,.224,.002),a(0,.217,.003),a(1.01,.224,.002)],.005)}for(let r of wt){let o=n.filter(a=>r<0?a<=Sa:a>=$u);Yt(i,t,o.map(a=>Qt(32,l=>{let c=l*2-1;return[c*Ku(a),kn(a)+Yc(c),a]})));for(let a of wt)yt(i,ft,o.map(l=>{let c=a*(r<0?xe(.65,.885,(l+er)/(Sa+er)):.71);return[Ku(l)*c,kn(l)+Yc(c)+.001,l]}),.0032)}q(i,ft,0,.157,0,1.4,.035,4.31)}function Jx(i,t,e){let n=o=>[.699+.016*Math.sin(Math.PI*o),1.396+.048*Math.sin(Math.PI*o)-.018*o,xe(-.305,.786,o)],s=(o,a,l)=>{let c=a?$u:Sa,[u,h,d]=n(+a),f=Math.sin(Math.PI*l);return[o*(xe(Ku(c),u,l)+.027*f),xe(kn(c),h,l)+.037*f,xe(c,d,l)+(a?.055:-.039)*f]},r=(o,a)=>[a*o[0],o[1]+Yc(a),o[2]];Yt(i,e,Qt(24,o=>Qt(32,a=>r(n(o),a*2-1))));for(let o of[!1,!0]){let a=(l,c)=>{let u=r(s(1,o,c),l);return u[2]+=(o?1:-1)*.072*(1-l*l)*Math.sin(Math.PI*c),u};Yt(t,tr,Qt(16,l=>Qt(32,c=>a(c*2-1,xe(.057,.956,l)))));for(let[l,c]of[[0,.057],[.956,1]])Yt(i,lt,[l,c].map(u=>Qt(32,h=>a(h*2-1,u))));if(o)for(let l=1;l<12;l++)yt(i,lt,Qt(12,c=>a(c*1.8-.9,l/13)),9e-4);else for(let l of[-.36,.35])yt(i,lt,[[l-.322,.931,-1.15],[l,.946,-1.162],[l+.301,.946,-1.151]],.008)}for(let o of wt){let a=Qt(24,c=>{let[u,h,d]=s(o,!1,c),[f,m,x]=s(o,!0,c),g=b=>{let T=(b-d)/(x-d);return[xe(u,f,T)+o*.013*Math.sin(T*Math.PI),xe(h,m,T)+.016*Math.sin(T*Math.PI)*Math.sin(c*Math.PI),b]},p=d+.07+.044*c**6+.048*(1-c)**12,y=x-.32+.089*c-.09*c**6-.064*(1-c)**9,v=.156-.078*c;return[g(d),g(p),g(v-.063),g(v+.063),g(y-.237*(1-c)-.029),g(y-.237*(1-c)),g(y),g(x)]});for(let c=0;c<7;c++)Yt(i,c===0||c===6?e:c===2||c===4?lt:tr,a.map(h=>h.slice(c,c+2)));for(let c of[0,7])yt(i,e,a.map(u=>u[c]),c?.024:.018);for(let c of[1,6])yt(i,lt,a.map(u=>u[c]),.016),yt(i,pt,a.map(u=>[u[c][0]+o*.014,...u[c].slice(1)]),.007);let l=Qt(16,c=>{let[u,h,d]=n(c);return[o*u,h,d]});yt(i,e,l,.023);for(let c of[a[0].slice(1,7),a.at(-1).slice(1,7)])yt(i,lt,c,.016),yt(i,pt,c.map(([u,h,d])=>[u+o*.014,h,d]),.007);yt(i,lt,[[o*.815,.917,-.845],[o*.886,.954,-.849],[o*.989,.973,-.85]],.03),Zt(i,lt,o*.982,.993,-.85,.13,.066,.091),Zt(i,e,o*.982,1.009,-.859,.129,.061,.088),yt(i,De,[[o*.923,.989,-.936],[o*1.038,.987,-.938],[o*1.101,.989,-.893]],.008),Zt(i,pt,o*.982,.993,-.785,.106,.052,.024)}}function $x(i,t,e,n){let s=e>0,r=er*e,o=kn(r),a=Di(r),l=f=>.289*Math.sqrt(Math.max(0,1-Math.abs(f)**4)),c=(f,m,x=0)=>{let p=.067*qc((m-o+.098)/.098)**2+.022*qc((.32-m)/.16);return[(a-p+x)*f,m,r+e*(l(f)*(1-.045*Math.cos(m*13))+x)]},u=Qt(56,f=>Math.sin((f-.5)*Math.PI));Yt(i,t,u.map(f=>[.16,.192,.218,.27,.322,.391,.427,.476,o-.097,o-.066,o-.036,o].map(m=>c(f,m))));let h=(f,m)=>[f*(a-.067),o+Yc(f)-.034*m*m,r+e*l(f)*m*(1-.045*Math.cos(o*13))];Yt(i,t,u.map(f=>Qt(10,m=>h(f,m)))),Yt(i,t,u.map(f=>[h(f,1),c(f,o)]));let d=(f,m,x,g,p,y)=>Yt(i,f,Qt(30,v=>{let b=xe(m,x,v);return[c(b,g,y),c(b,p,y)]}));if(d(ft,-.987,.987,.151,.203,.005),s){d(pt,-.539,.539,.645,.658,.02),d(pt,-.922,.922,.272,.283,.014);for(let f of wt)d(zn,f*.597,f*.875,.345,.382,.022);ts(i,0,.791,2.446,.064),be(i,"P A S S A T","#eceff3","transparent",-.501,.625,2.423,.198,.032),tt(i,ft,0,.526,2.432,.355,.185,.031,.014),tt(i,pt,0,.526,2.449,.319,.161,.009,.004),$t(i,new we(.315,.156),new se({map:Kx()}),0,.526,2.454);for(let f of[-.648,-.547])Ct(i,pt,f,.178,2.345,.046,.142),Ct(i,ft,f,.178,2.419,.037,.006);yt(i,ft,[c(-.584,.94,.007),c(-.57,.703,.009),c(-.519,.438,.011),c(-.412,.419,.01),c(0,.418,.01),c(.412,.419,.01),c(.519,.438,.011),c(.57,.703,.009),c(.584,.94,.007)],.004,48)}else{d(lt,-.564,.564,.549,.765,.009);for(let f=0;f<10;f++)d(ft,-.56,.56,.558+f*.021,.566+f*.021,.014);for(let f of[.554,.627,.697,.758])d(pt,-.566,.566,f,f+.015,.021);d(ft,-.864,.864,.231,.403,.013);for(let f=0;f<5;f++)d(lt,-.848,.848,.249+f*.031,.258+f*.031,.018);d(pt,-.845,.845,.391,.401,.026);for(let f of wt){d(t,f*.504,f*.569,.224,.408,.03);let[m,x,g]=c(f*.711,.315,.023),p=ee(i,"Fog lamp");p.position.set(m,x,g),p.rotation.y=Math.PI-f*.323,Ct(p,lt,0,0,0,.076,.025),Ct(p,De,0,0,.013,.046,.008),X0(p)}ts(i,0,.659,-2.453,.092,Math.PI)}for(let f of wt){let x=function(g,p,y,v,b,T){Yt(i,g,Qt(28,E=>[v,b].map(_=>m(xe(p,y,E),_,T))))},m=(g,p,y)=>{let v=s?.376+.624*g:.55+.45*g,b=s?.903-.043*g+.014*Math.sin(Math.PI*g):.766+.013*Math.sin(g*Math.PI)-.025*g,T=s?.745-.061*Math.sin(g*Math.PI)+.009*g:.554+.084*g**1.7;return c(f*v,xe(T,b,p),y)};if(x(ft,0,1,-.05,1.04,.015),x(s?zn:De,.008,.995,0,1,.019),s){x(n,.025,.974,.54,.925,.022),x(De,.033,.531,.18,.428,.023),x(zn,.04,.49,.27,.29,.025),x(ft,.303,.311,.01,.99,.026);for(let g=0;g<3;g++)x(zn,.038,.943,.58+g*.119,.61+g*.119,.026)}else{x(lt,.024,.855,.115,.88,.023);for(let g of[.195,.563]){let p=m(g,.495,.029),y=ee(i,"Headlamp");y.position.set(...p),y.rotation.y=Math.PI-f*(g<.3?.206:.44);let v=g<.3?.065:.061;Ct(y,De,0,0,0,v,.022),Ct(y,pe,0,0,.012,v*.83,.004);for(let b=0;b<18;b++){let T=b*Math.PI/9;q(y,De,Math.sin(T)*v*.574,Math.cos(T)*v*.574,.015,v*.134,v*.609,.003).rotation.set(.17,.12,-T)}Ct(y,lt,0,0,.018,v*.338,.006),Zt(y,ei,0,0,.023,v*.25,v*.25,.012),X0(y,v)}x(qx,.837,.994,.095,.76,.025),x(ei,.018,.855,.045,.113,.031),x(pt,0,.994,.926,1,.028)}}}function Kx(){let i=Jt(1024,512,(t,e,n)=>{let s=t.createLinearGradient(0,0,e,n);s.addColorStop(0,"#050609"),s.addColorStop(.76,"#202124"),s.addColorStop(1,"#101113"),t.fillStyle=s,t.fillRect(0,0,e,n),t.lineWidth=5,t.strokeStyle="#adb2b4",t.beginPath(),t.roundRect(4,4,e-8,n-8,21),t.stroke(),t.beginPath();for(let o=0;o<700;o++){let[a,l]=xa(Te*o/700);t.lineTo(35+l*.221,111+(1280-a)*.221)}t.closePath(),t.lineJoin="round",t.lineWidth=7,t.strokeStyle="#ffffff",t.stroke();function r(o,a,l,c,u){t.save(),t.font="bold 160px Arial",t.textAlign="center";let h=t.measureText(o);t.translate(a,l),t.scale(c/h.width,u/h.actualBoundingBoxAscent),t.fillStyle="#030407",t.fillText(o,-4,4),t.fillStyle="#abafb3",t.fillText(o,1,2),t.fillStyle="#ffffff",t.fillText(o,0,0),t.restore()}r("WISCONSIN",512,94,528,63),r("HURYDW",629,373,708,243),r("ROAD AMERICA",512,478,492,47);for(let o of[210,814])for(let a of[54,458]){let l=t.createRadialGradient(o-4,a-6,2,o,a,17);l.addColorStop(0,"#f1f1ef"),l.addColorStop(.62,"#93969a"),l.addColorStop(1,"#0b0d10"),t.fillStyle=l,t.beginPath(),t.arc(o,a,17,0,Math.PI*2),t.fill(),t.fillStyle="#575757",t.fillRect(o-7,a-2,14,4)}});return i.name="Wisconsin Road America HURYDW",i}function X0(i,t=.053){$t(i,new Zi(t,.005,6,32),pt,0,0,.016)}function q0(i,t=!0){let e=new Me;e.name="2013 Passat SE";let n=ee(e,"Bodywork"),s=ee(e,"Glass"),r=ae("Black pearl",i.color,.255,.69,{clearcoat:1,clearcoatRoughness:.107}),o=ae("Stop lamps",11337744,.17,.23,{emissive:5701893,clearcoat:1}),a=$t(e,new we(2.57,5.92),Yx,0,.02,0);a.name="Ground shadow",a.rotation.x=-Math.PI/2,Zx(n,r),Jx(n,s,r);for(let u of wt)$x(n,r,u,o);let l=wt.flatMap(u=>wt.map(h=>W0(e,u,h*i.base/2)));for(let u of n.children)u.isGroup&&qt(u);qt(n);let c=z0(e,i,t,o);return{root:e,wheels:l,hide:[s],dash:c,brake(u){o.emissive.setHex(u?16715792:5701893)}}}var _n=1382432,Rn=12174282,Z0=4211530,Y0=new Ji({color:2308425,roughness:.21,metalness:.22,side:Je}),jx=new se({transparent:!0,depthWrite:!1,map:Jt(128,256,i=>{i.filter="blur(7px)",i.fillStyle="#000c",i.fillRect(14,19,100,218)})});function Ms(i,t,e,n,s,r,o,a,l){return $t(i,new to(r,o,a,2,l),Qr(t),e,n,s)}function Qx(i,t,e,n,s){let r=new Me,o=Math.sign(t);i.add(r),r.position.set(t,n,e);let a=(c,u,h,d)=>Bt(r,c,[o*d,0,0],[o*(d+h),0,0],u),l=$t(r,new di([[0,-.11],[n*.86,-.11],[n,-.086],[n,.086],[n*.93,.108],[n*.75,.116],[0,.11]].map(([c,u])=>new _t(c,u)),40),Qr(1250328));l.rotation.z=Math.PI/2,a(Rn,n*.69,.014,.108),a(_n,n*.6,.01,.122),a(Rn,n*.18,.025,.132);for(let c=0;c<s;c++){let u=c*2*Math.PI/s;q(r,Rn,o*.14,Math.cos(u)*n*.34,Math.sin(u)*n*.34,.018,n*.56,.042).rotation.x=u}return qt(r),r}var t_={passat:[.76,.91,1.01,-1.17,1.72,-.31,.88,.772,.155,.22],atlas:[1.02,1.13,1.17,-1.26,2.37,-.5,2.04,.865,.108,.32],odyssey:[.78,1.01,1.11,-1.68,2.46,-.62,2.12,.846,.185,.16],element:[.89,1.02,1.02,-1.1,2.08,-.62,1.95,.914,.103,.42],camry:[.65,.84,.93,-1.15,1.62,-.33,.79,.761,.202,.16],tempo:[.63,.79,.85,-1.07,1.54,-.38,.78,.795,.165,.52],prizm:[.624,.77,.84,-1.013,1.44,-.384,.725,.784,.146,.117],crown:[.81,.86,.89,-1.07,1.43,-.55,.97,.873,.068,.18]},Vn=(i,t,e)=>i+(t-i)*e;function Sn(i,t,e){let n=new ke,s=[],r=e[0].length;for(let o=1;o<e.length;o++)for(let a=1;a<r;a++){let l=o*r+a;s.push(l-r-1,l-r,l,l,l-1,l-r-1)}return n.setAttribute("position",new ue(e.flat(2),3)),n.setIndex(s),n.computeVertexNormals(),$t(i,n,t)}var es=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i));function Ta(i,t=.42,e=.12){return new Ji({color:i,roughness:t,metalness:e,side:Je})}var nr=Ta(_n),Zc=Ta(Z0),e_=Ta(12109520,.16,.4),n_=Ta(16418074),ir=new se({color:16120575,side:Je});function wa(i,t=!0){if(i.id==="passat")return q0(i,t);if(t)return H0(i);let{id:e,name:n,width:s,height:r,base:o,radius:a}=i,l=s/2,c=i.length/2,u=e==="element",h=e==="atlas",d=e==="odyssey",f=e==="camry",m=e==="tempo",x=e==="crown",g=m||x,p=e==="passat",y=r>1.6,v=Ta(i.color,.24,.31),b=new Me,T=new Me,E=new Me,_=[];b.add(T,E);let[R,M,S,A,D,L,U,k,F,B]=t_[e],O=l*k,$=y?.237:.164,et=X=>Vn(M,S,(X-A)/(c-A)),ut=X=>X<A?Vn(M,R,((A-X)/(A+c))**(x?1.2:1.8)):et(X),ht=X=>l-F*Math.max(0,1-(c-Math.abs(X))/(x?.23:.52))**2,Dt=a+.049,Nt=X=>Math.sqrt(Math.max(0,Dt**2-(Math.abs(X)-o/2)**2)),Ht=X=>Math.abs(Math.abs(X)-o/2)>Dt?$:a+Nt(X);$t(b,new we(s+.63,i.length+.95),jx,0,.022,0).rotation.x=-Math.PI/2,q(T,_n,0,$+.025,0,s-.56,.08,i.length-.14);let it=new Set([...es(44,X=>Vn(-c,c,X)),A,D,-c,c]);for(let X of[-o/2,o/2]){for(let nt of es(24,H=>Dt*Math.cos(H*Math.PI)))it.add(X+nt);for(let nt of[-1,1])it.add(X+nt*(Dt+.012))}let rt=[...it].sort((X,nt)=>X-nt);for(let X of[-1,1]){let nt=(Y,zt,vt)=>[X*(ht(Y)-zt),vt,Y],H=rt.map(Y=>{let zt=Ht(Y),vt=ut(Y),I=vt-(x?.044:.083);return[nt(Y,.25,zt),nt(Y,.017,zt),nt(Y,.006,Vn(zt,I,.17)),nt(Y,.014,Vn(zt,I,.58)),nt(Y,0,I),nt(Y,.015,vt-.034),nt(Y,.059,vt)]});Sn(T,nr,H.map(Y=>Y.slice(0,2))),Sn(T,u?Zc:v,H.map(Y=>Y.slice(1,4))),Sn(T,v,H.map(Y=>Y.slice(3))),Sn(T,nr,rt.map(Y=>[nt(Y,.25,$),nt(Y,.25,Ht(Y))]));for(let Y of[-o/2,o/2]){let zt=u?.085:h?.047:.023;Sn(T,u?Zc:h?nr:v,es(28,vt=>{let I=vt*Math.PI;return[[0,.016],[.4,-.014],[1,.011]].map(([w,V])=>nt(Y+(Dt+zt*w)*Math.cos(I),V,a+(Dt+zt*w)*Math.sin(I)))})),_.push(Qx(b,X*(l-.125),Y,a,x?16:m?8:h?10:f?7:5))}let J=g?.54:y?.39:.32;Sn(T,u?Zc:g||h?nr:v,rt.filter(Y=>Math.abs(Y)<o/2-Dt).map(Y=>[nt(Y,.013,J-.04),nt(Y,-.006,J),nt(Y,.012,J+.032)]));for(let Y of[A+.23,B,...m?[]:[o/2-.32]]){let zt=Math.abs(Y)>o/2-Dt?a+Nt(Y):$+.07;Sn(T,nr,[[Y-.005,Y+.005].map(vt=>nt(vt,-.002,zt)),[Y-.005,Y+.005].map(vt=>nt(vt,-.002,et(Y)-.061))])}for(let Y of m?[B-.16]:[B-.16,d?B+.17:o/2-.49])Zt(T,_n,X*(l-.008),et(Y)-.135,Y,.017,.031,.102),Ms(T,g||d?Rn:v,X*l,et(Y)-.126,Y,.039,.029,.169,.014);d&&q(T,_n,X*(l-.005),.952,1.61,.012,.026,.92);let Rt=A+(d?.59:.34),ct=et(Rt);Bt(T,_n,[X*(l-.088),ct,Rt],[X*(l+.075),ct+.094,Rt],.029),Zt(T,u||g?_n:v,X*(l+.099),ct+.099,Rt,.134,.069,.092),Zt(T,Rn,X*(l+.099),ct+.099,Rt+.057,.111,.051,.039)}let At=X=>(1-X*X)*(x?.016:.038);for(let X of[-1,1]){let nt=X>0;Sn(T,v,rt.filter(H=>nt?H>=D:H<=A).map(H=>es(16,J=>{let Rt=2*J-1;return[Rt*(ht(H)-.059),ut(H)+At(Rt),H]})))}let Kt=[0,.055,.27,.55,.78,.9,.96,1],Et=r-.054,jt=(X,nt,H)=>{let J=Vn(nt?D:A,nt?U:L,H)+(nt?1:-1)*Math.sin(H*Math.PI)*(y?.044:.087);return[X*Vn(ht(nt?D:A)-.059,O,H),Vn(et(nt?D:A),Et,H),J]};for(let X of[!1,!0]){let nt=Kt.map(H=>es(16,J=>{let Rt=2*J-1,[ct,Y,zt]=jt(1,X,H);return[Rt*ct,Y+At(Rt),zt+(X?1:-1)*(1-Rt*Rt)*Math.sin(Math.PI*H)*.071]}));Sn(E,Y0,nt),Sn(E,v,nt.slice(-2).map(H=>H.map(([J,Rt,ct])=>[J,Rt,ct+(X?.003:-.003)])))}Sn(E,v,es(12,X=>es(16,nt=>{let H=2*nt-1;return[O*H,Et+At(H)+Math.sin(X*Math.PI)*(r-Et-At(0)),Vn(L,U,X)]})));for(let X of[-1,1]){let nt=Kt.map(J=>{let[Rt,ct,Y]=jt(X,!1,J),[,zt,vt]=jt(X,!0,J),I=(st,Q=0)=>[Rt+X*Q,Vn(ct,zt,(st-Y)/(vt-Y)),st],w=B-.068*J,V=y?Vn(D-.22,U-.13,J):Vn(D-.46,U-.16,J),Z=[I(Y),I(Y+.069),I(w-.048),I(w+.048)];if(y||x){let st=u?1.05:x?.71:1.27;Z.push(I(st-.04),I(st+.04))}return Z.push(I(Math.max(Z.at(-1)[2]+.035,V)),I(vt)),Z});for(let J=1;J<nt[0].length;J++){let Rt=J===1||J===nt[0].length-1;Sn(E,Rt?v:J%2?nr:Y0,nt.map(ct=>ct.slice(J-1,J+1)))}let H=u||m?_n:Rn;for(let J of[nt[0],nt.at(-1)])Bt(E,H,J[0],J.at(-1),.012);for(let J=1;J<Kt.length;J++)for(let Rt of[0,-1])Bt(E,v,nt[J-1].at(Rt),nt[J].at(Rt),.019);if(h||d){Bt(E,_n,[X*(O-.09),r+.037,L+.1],[X*(O-.09),r+.037,U-.11],.024);for(let J of[L+.13,U-.14])q(E,_n,X*(O-.09),r,J,.058,.107,.085)}}let Oe=new se({color:9965852,side:Je});for(let X of[-1,1]){let nt=X>0,H=nt?S:R,J=ht(c),Rt=(vt,I,w=0)=>[vt,I,X*(c+w)];Sn(T,v,es(16,vt=>{let I=2*vt-1;return[Rt(I*(J-.017),$),Rt(I*J,H-(x?.044:.083)),Rt(I*(J-.015),H-.034),Rt(I*(J-.059),H+At(I))]}));let ct=$+(x?.21:.134);if(!x)for(let vt of[-1,1])Sn(T,u?Zc:v,es(10,I=>{let w=c-.38*I,V=ht(w),Z=ct;return[[vt*(V-.012),Z-.115,X*w],[vt*(V+.012),Z-.079,X*w],[vt*(V+.013),Z+.082,X*w],[vt*(V-.008),Z+.129,X*w]]}));if(Ms(T,x?Rn:u?Z0:v,0,ct,X*(c-.112),s-F*.68,x?.141:.247,.327,Math.min(.119,F*.76)),(g||u)&&Ms(T,_n,0,ct,X*(c-.062),s-F*.58,.052,.246,.024),!nt){let vt=x?.258:h?.267:u?.205:m?.059:d?.118:.149,I=J*(x?.92:h?1.17:d?.86:f?.73:.98),w=H-.127;if(Ms(T,_n,0,w,-c-.007,I,vt,.043,.02),x){for(let Z=-10;Z<=10;Z++)q(T,Rn,Z*.041,w,-c-.033,.012,vt,.015);Bt(T,Rn,[0,H,-c+.11],[0,H+.105,-c+.11],.01)}let V=x?2:h?3:p?4:1;for(let Z=0;Z<V;Z++)q(T,Rn,0,w+vt*(V===1?.32:Z/(V-1)-.5),-c-.035,I,h||d?.036:.014,.012);Ms(T,_n,0,ct,-c-.05,s*(p?.79:f?.52:.64),h?.144:.088,.031,.015);for(let Z of[-1,1])q(T,Rn,0,ct+Z*.017,-c-.068,s*.46,.005,.01)}for(let vt of[-1,1]){let I=nt?u?.83:f?.31:d?.38:h?.39:m?.32:.45:h?.585:f?.37:d?.435:.49,w=nt?d?.22:m?.119:.165:h||u||x?.174:f?.104:.126,V=x||u||h||m?0:f||d?.065:.03,Z=x?.075:p||f?.33:.218,st=(Q,Ot,Mt,kt)=>{let Wt=[[I*J,0,0],[J-.04,0,.75],[J+.009,.043,.87],[ht(c-Z)+.004,Z,1]];Sn(T,Q,Wt.map(([mt,It,ne])=>[Ot,Mt].map(Xt=>[vt*(mt+kt*ne),H-.054+V*(ne-.6)-w*Xt*(ne===1?.58:1),X*(c-It+kt)])))};if(st(nr,-.069,1.07,.009),st(nt?Oe:e_,0,1,.014),nt&&h?(st(ir,.24,.38,.018),st(ir,.62,.73,.018)):nt&&d?st(ir,.14,.48,.018):!nt&&p?st(ir,.72,.82,.018):st(nt?ir:n_,nt?.56:.88,nt?.73:1,.018),nt){if(u){let Q=jt(vt,!0,.03),Ot=jt(vt,!0,.91);Bt(E,Oe,Q,Ot,.071),Bt(E,ir,jt(vt,!0,.35),jt(vt,!0,.48),.073)}if(x)for(let Q of[.55,.7,.85])q(T,Rn,vt*J*Q,H-.135,c+.024,.012,.171,.016);(h||vt<0)&&Bt(T,_n,[vt*l*.6,$,.95*c],[vt*l*.6,$,c+.052],.046),q(T,11733261,vt*l*.66,ct,c+.054,.16,.026,.013)}else for(let Q of[.24,.68]){let Ot=vt*J*Vn(I,.95,Q);Ms(T,ir,Ot,H-.109+V*(Q-.6),-c-.022,J*(1-I)*.344,w*.49,.025,.012)}}let Y=h||p?"VW":u||d?"H":g?"Ford":"T",zt=H-.123;Zt(T,Rn,0,zt,X*(c+.046),.076,.055,.019),be(T,Y,"#15171a","transparent",0,zt,X*(c+.067),.108,.064).rotation.y=nt?0:Math.PI}(h||d||p)&&Ms(T,Rn,0,S-.202,c+.027,ht(c)*(h?1.84:.95),h?.035:.017,.023,.008),(m||f)&&q(T,Oe,0,S-.11,c+.008,ht(c)*.94,.083,.037),y&&(Ms(E,v,0,Et+.009,U+.063,O*2,.059,.19,.025),Bt(E,_n,[0,S+.065,D+.047],[.47,S+.104,D+.033],.014)),q(E,Oe,0,Et-.021,U+.065,.35,.024,.026);let P=S-.314;return q(T,_n,0,P,c+.059,.395,.18,.025),be(T,i.plate||"WI  "+i.year,"#18253c","#f5f5ef",0,P,c+.074,.36,.146),be(T,n.split(" ").slice(1).join(" ").toUpperCase(),"#ffffff","transparent",-.46,S-.25,c+.018,x?.48:.259,.046),qt(T),qt(E),{root:b,wheels:_,hide:[E],brake(X){Oe.color.setHex(X?16724004:8918048)}}}var ns=14337706,Ui=11704448,vi=16772305,si=3157810,Aa=15308089;function i_(i){let t=(e,n,s,r,o,a)=>q(i,a,e,o/2,n,s,o,r);t(-11,-28,114,48,6.35,Ui),t(-11,-38,114,28,8.2,Ui);for(let e of[-1,1])for(let n=0;n<5;n++){let s=e>0?46.05:-72.55,r=-6-n*10;q(i,ns,s,e>0?3.15:5,r,.24,e>0?6.3:10,1.05),q(i,si,s+e*.16,1.28,r-3,.15,2.55,2.35),q(i,vi,s+e*.34,2.73,r-3,.53,.14,2.66)}for(let e=0;e<8;e++){let n=40-e*13;q(i,ns,n,4,-52.12,.73,8,.34),q(i,si,n-3,1.36,-52.08,2.5,2.72,.18),q(i,vi,n-3,2.86,-52.29,2.8,.18,.62)}t(-61,-27,23,54,12,11439475),t(-41,-27,14,44,8.1,ns);for(let e=0;e<4;e++)q(i,ns,0,4+e*.48,-3.96,29,.14,.1);t(0,-2,10,5,11.6,ns),q(i,vi,0,11.62,-2,10.2,.22,5.2);for(let e of[-1,1]){let n=e*24;t(n,-3,20,4,8.1,ns),q(i,vi,n,8.1,-3,20.2,.22,4.1);for(let r=-1;r<=1;r++){let o=n+r*6.4;q(i,9465689,o,4,-.94,5.45,6.3,.17),q(i,ns,o,4,-.83,4.77,5.6,.14),q(i,13138754,o+2.98,4,-.89,.52,6.35,.24),q(i,vi,o+2.98,4,-.7,.2,1.2,.22)}be(i,e<0?"Take Five":"ZAFFIRO\u2019S","#302f32","#ead4ac",n,5.3,.12,4,1.3),e<0&&be(i,"SuperScreen DLX","#341c21","#d7bfa4",n,7.63,-.64,7,.84),q(i,9451564,n,.53,-.24,13,1,.7);for(let r=0;r<7;r++){let o=n+(r-3)*1.77;q(i,vi,o,2.2,-.28,1.72,2.5,.54),q(i,si,o,2.2,.01,1.43,2.09,.07);let a=w0((e<0?0:7)+r);$t(i,new we(1.32,1.98),new se({map:a}),o,2.2,.06),Bt(i,si,[o,3.6,-.9],[o,3.8,.21],.045),Zt(i,si,o,3.77,.21,.18,.09,.18)}for(let r=0;r<3;r++)q(i,Ui,e*4,7+r*1.4,.56,2,.28,.16);for(let r=0;r<6;r++)Zt(i,r%2?6584631:4413483,e*(6+r*1.32),.62,-.9,.95,.48+r%3*.23,1);let s=e*5.6;Bt(i,si,[s,.12,5],[s,6,5],.09),Bt(i,si,[s,.12,5],[s,.94,5],.19),Zt(i,vi,s,6.13,5,.35,.49,.35),Zt(i,si,s,6.62,5,.1,.12,.1),Bt(i,Ui,[e*4,0,1.6],[e*4,.85,1.6],.56),Zt(i,6320184,e*4,.98,1.6,.66,.4,.66),q(i,vi,e*3.65,2.55,.63,.3,1.2,.22);for(let r of Pu)Bt(i,si,[e*r,0,3.7],[e*r,3.1,3.7],.054),be(i,"\u267F","white","#153675",e*r,2.72,3.79,.48,.68)}for(let e of[-1,1])for(let n=0;n<5;n++){let s=e*(6+n*1.56);q(i,3030336,s,1.69,-3.89,1.49,3.31,.12),q(i,Ui,s,1.44,-3.79,1.51,.065,.1)}for(let e=0;e<4;e++){let n=(e-1.5)*1.32;q(i,vi,n,1.85,.54,1.32,3.55,.16),q(i,2372668,n,1.83,.64,1.16,3.12,.06),q(i,4674651,n,2.56,.68,1.15,1.56,.04),q(i,vi,n,1.4,.73,1.18,.067,.12)}q(i,vi,0,5.28,1.54,13.6,1.72,4.35),q(i,Aa,0,5.28,3.75,13.4,1.49,.12);for(let[e,n,s,r,o]of[["MARCUS",10.21,.61,5.6,1.32],["SOUTH",8.78,.61,5.6,1.65],["SHORE",7.4,.61,5.6,1.65],["CINEMA",5.28,3.84,5.7,1.47]]){let a=Jt(768,192,(l,c,u)=>{l.textAlign="center",l.font="900 167px Arial",l.shadowColor="#362222",l.shadowBlur=8,l.shadowOffsetY=10,l.shadowOffsetX=6,l.fillStyle=e==="CINEMA"?"#fff9e9":"#c52123",l.fillText(e,c/2,150,c-24)});$t(i,new we(r,o),new se({map:a,transparent:!0}),0,n,s)}}function J0(i){let t=Vu(i),e=new Me,n=on(712);i.add(e),i.children.find(h=>h.isDirectionalLight).position.set(-85,120,80),q(e,7833670,0,-.3,0,1800,.45,1800);let s=Jt(512,512,(h,d,f)=>{h.fillStyle="#898681",h.fillRect(0,0,d,f);for(let m=0;m<62e3;m++)h.fillStyle=m%2?"#241f2530":"#fff6e42a",h.fillRect(n()*d,n()*f,2,2);for(let m=0;m<13;m++){let x=n()*d,g=n()*f;h.strokeStyle="#39333088",h.lineWidth=1+n()*2,h.beginPath(),h.moveTo(x,g);for(let p=0;p<22;p++)h.lineTo(x+=n()*15-6,g+=n()*12-2);h.stroke()}});s.wrapS=s.wrapT=Zn,s.repeat.set(1/18,1/18);let r=new kr(Qi.map(([h,d])=>new _t(h,-d)));$t(e,new ta(r),new Kn({map:s})).rotation.x=-Math.PI/2;let o=15657178,a=new se({map:Jt(256,128,h=>{h.filter="blur(7px)",h.fillStyle="#241e1acc",h.fillRect(9,9,238,110)}),transparent:!0,depthWrite:!1});function l(h,d,f,m,x){$t(e,new we(m,x),a,h,d,f).rotation.x=-Math.PI/2}l(.85,.137,1.68,15,4.4);for(let h of[-1,1])l(h*24,.122,.95,16,2.65),l(h*5.6,.136,5,1.02,.87),l(h*10,.122,0,9,3);for(let h=0;h<Qi.length;h++){let[d,f]=Qi[h],[m,x]=Qi[(h+1)%Qi.length];q(e,Ui,(d+m)/2,.06,(f+x)/2,Math.hypot(m-d,x-f),.18,.26).rotation.y=Math.atan2(f-x,m-d)}for(let[h,d,f,m]of Cu)q(e,Ui,h,.055,d,f,.18,m),q(e,8557133,h,.15,d,f-.45,.04,m-.45);for(let h of[-1,1]){q(e,ns,h*21,.052,1.68,26,.13,5),q(e,Aa,h*21,.09,4.22,26,.17,.14);for(let d=0;d<=6;d++)q(e,Aa,h*(8+d*4),.006,7.5,.13,.012,6.3);for(let d=0;d<12;d++)q(e,Aa,h*(8.83+d*.015),.008,4.8+d*.48,1.8,.012,.094).rotation.y=h*.6}q(e,ns,0,.06,3,16,.14,6),q(e,Aa,0,.07,6,16,.16,.17);for(let h=0;h<5;h++){let d=34+h*18;for(let f=-65.5;f<=26;f+=3)d+6>80-f*.56||Math.abs(f)<5||(q(e,o,f,.004,d,.098,.008,11).rotation.y=-.31)}for(let[h,d,f]of[[-215,-86,-40],[-215,-86,-22],[-215,-86,-4],[-215,-86,14],[-121,-86,76],[-121,-86,94],[-121,-86,112]]){for(let m=h;m<=d;m+=3)q(e,o,m,.004,f,.093,.008,11);q(e,o,(h+d)/2,.005,f,d-h,.01,.1)}for(let[h,d]of _a){Bt(e,Ui,[h,0,d],[h,.92,d],.33),Bt(e,si,[h,.9,d],[h,11,d],.093),q(e,si,h,11,d,2.7,.1,.1);for(let f of[-1,1])q(e,si,h+f*1.18,11,d,.75,.27,.52);q(e,6512990,h+3.7,.009,d-3.45,10.1,.007,.13).rotation.y=.75}for(let[h,d,f,m]of Iu){let{root:x}=wa({...jr(f),color:m},!1);x.position.set(h,0,d),x.rotation.y=(f%2?Math.PI:0)+(d>20?-.31:0),i.add(x)}i_(e);let c=[];function u(h,d){c.push({x:h,z:d,h:6+n()*11,tint:.75+n()*.35})}for(let h=0;h<180;h++)u(n()*340-252,-73-n()*11),u(24-h*.55,78+h*.31+n()*14),u(129+n()*25,n()*360-180);for(let h=0;h<35;h++)u(71+n()*5,n()*102-62);for(let h=0;h<8;h++)u(-110-h*14,35);ku(i,c,()=>0);for(let h of[96,116]){q(e,8618627,h,-.05,0,17,.12,850);for(let d=-200;d<200;d+=11)q(e,o,h,.02,d,.15,.02,4)}for(let h=0;h<4;h++)q(e,Ui,-170-h*38,4,101,32,8,43);return q(e,Ui,-256,5,0,36,10,135),qt(e),t}var $0=16740352,dn=1119519,ju=4212304;function K0(i=!1,t=!1,e=16740352){let n=new Me,s=new Me,r=new Me;n.add(s,r);let o=i?.43:.92;for(let l of[-1,1]){let c=l*.135,u=[c,i?.13:.51,i?.25:.042],h=[c,.09,i?-.21:l*.08];Bt(s,dn,[c,o,0],u,.104),Bt(s,dn,u,h,.087),Zt(s,ju,...u,.101,.107,.108),q(s,dn,c,.067,h[2]+.046,.17,.125,.31),q(s,e,c,.044,h[2]+.046,.176,.022,.317)}let a=new Me;a.position.y=o,n.add(a),a.rotation.x=i?.32:.015,Zt(a,dn,0,.209,0,.245,.345,.162),Zt(a,e,0,.36,0,.269,.214,.179),q(a,dn,0,.15,0,.436,.068,.31);for(let l of[-1,1]){let c=[l*.242,.418,0],u=[l*.307,.16,.107],h=[l*.127,.125,.27];if(i&&(u[1]=.237,u[2]=.23,h[1]=.13,h[2]=.44),t&&l===1){r.position.set(...c),a.add(r),Bt(r,e,[0,0,0],[.24,.08,0],.082),Bt(r,dn,[.24,.08,0],[.32,.375,.05],.065),Zt(r,e,.32,.402,.05,.068,.105,.07);continue}Bt(a,e,c,u,.083),Zt(a,e,...c,.089,.089,.092),Bt(a,dn,u,h,.071),Zt(a,dn,...h,.073,.069,.09)}Zt(a,dn,0,.561,0,.126,.12,.12),Zt(a,e,0,.719,.014,.166,.192,.175),Zt(a,dn,0,.724,.052,.17,.115,.168),Zt(a,2576489,0,.743,.082,.151,.065,.145),Zt(a,e,0,.623,.094,.137,.064,.111);for(let l of[-1,1])Zt(a,dn,l*.16,.703,0,.037,.08,.073);return q(a,dn,0,.898,.018,.055,.024,.126),i&&(q(a,ju,0,.114,.5,.285,.13,.28),Bt(a,dn,[0,.11,.55],[0,.11,.79],.056)),qt(s),qt(a),qt(r),{g:n,arm:r,body:a}}function j0(i,t,e){let n=e.id==="redbull"?1061783:$0,s=new Me;Ks(s,ge(On,Ou)),i.add(s);let r=K0(!1,!0,n);s.add(r.g);let o=new Me;s.add(o),Bt(o,dn,[0,.1,0],[0,2.16,0],.028),q(o,dn,0,2.22,0,1.17,.81,.07);let a=[(e.number||81)+"  PIT","STOP","GO"].map((h,d)=>be(o,h,"#fff",["#dc5300","#c91319","#008e46"][d],0,2.22,.04,1.04,.65)),l=new Me;s.add(l),q(l,ju,0,.05,-2.82,.45,.09,.86),Bt(l,dn,[0,.075,-3.07],[.5,1.02,-4.23],.047);for(let h of[-.24,.24])Bt(l,dn,[h-.055,.104,-3],[h+.055,.104,-3],.106);let c=q(l,$0,0,.08,-2.54,.38,.06,.24),u=t.wheels.map(h=>{let d=K0(!0,!1,n),f=h.clone(),{x:m,z:x}=h.position,g=Math.sign(m);return d.g.rotation.y=-g*Math.PI/2,s.add(d.g,f),{crew:d,spare:f,wheel:h,x:m,z:x,side:g}});return h=>{if(h.flight){s.visible=!1;return}let d=h.player,f=gi(d.s)-On,m=h.service;if(s.visible=h.inPit&&Math.abs(f)<175,!s.visible){for(let{wheel:y,x:v,z:b}of u)y.position.set(v,y.position.y,b);return}let x=h.serviced?Re(f/5):0,g=h.serviced?1:Re((m-3.15)/.85);r.g.position.set(.63+1.96*g,0,-4.4),r.arm.rotation.z=g?1.15:m?.64:Math.sin(h.time*7)*.85+.44,o.position.set(2.58*g,0,-4),a.forEach((y,v)=>y.visible=v===(g>.95?2:m?1:0));let p=Re((m-.08)/.44)*(1-Re((m-3.1)/.46));t.root.position.y+=p*.14,c.position.y=.08+p*.14,l.position.x=2.57*Re((g-.32)/.68),l.position.z=(h.spec.year?2.54-h.spec.length/2:0)-.58*(1-Re(m/.25)+Re((m-3.41)/.25));for(let{crew:y,spare:v,wheel:b,x:T,z:E,side:_}of u){let R=Re((m-.65)/.74),M=h.serviced?1:Re((m-1.39)/.84),S=Re((m-2.23)/.78),A=R-S;y.g.position.set(_*(1.64+.58*A+.66*g),0,E+.06),y.body.rotation.x=.32+.19*A-.24*g,b.position.x=T+_*.66*A;let D=1.02*Math.min(M,1-M);b.position.z=E+Math.sign(E)*(M<.5?D:-D),v.position.set(T+_*.66,b.position.y+.14*p,E+Math.sign(E)*(M<.5?D-1.02:1.02-D)),v.rotation.x=M*2.76,v.visible=x<.9}}}function Qu(i){return Math.asin(he(i.side/Math.max(1,i.v),-.95,.95))+(i.slip??0)}function Q0({player:i,inPit:t,spec:e,free:n},s,r){if(n){let{p:m,dir:x}=Bc(i,e),g=m.clone().addScaledVector(x,s?0:r<1?-9:-7.5);g.y=m.y+(s?1.15:e.height+1.85);let p=m.addScaledVector(x,12);return p.y=g.y-(s?1.15-6*x.y:2.25),{pos:g,aim:p,fov:(s?69:55)+(r<1?12:0)}}let o=ge(i.s,i.x),a=r<1.17,l=!!e?.year,c;if(s){let m=o.right.clone().cross(o.dir),[x,g,p]=l?$s(e):[0,1.098,-.035];c=o.p.addScaledVector(m,g).addScaledVector(o.dir,-p).addScaledVector(o.right,x)}else{let m=(a?8.6:6.85)+(l?e.height-.76:0);c=ge(i.s-m,i.x*(t?1:.95)).p,c.y+=l?e.height+1.65:2.52}let u=ge(i.s+(s?13:7.8),i.x*(t?1:.91)).p;if(t)u.addScaledVector(o.right,i.side*.058+(l&&s?$s(e)[0]:0));else{let m=Qu(i);s?u.copy(o.p).addScaledVector(o.dir,13*Math.cos(m)).addScaledVector(o.right,13*Math.sin(m)):u.addScaledVector(o.right,7*Math.sin(m))}let h=(ge(i.s+21).p.y-ge(i.s-15).p.y)/36,d=(s?-.095:l?-.193:-.143)+h*(s?.45:.32);u.y=c.y+Math.hypot(u.x-c.x,u.z-c.z)*d;let f=(s?69:51)+(a?10:0)+i.v*.052;return{pos:c,aim:u,fov:f}}var sr=1800,tf=Te/sr;function ep(i,t,e){let n=Array.from({length:sr},(s,r)=>{let o=Math.abs(ge(r*tf).k);return Math.min(i,Math.sqrt(t/(o+1e-4)))});for(let s=sr*2-1;s>=0;s--)n[s%sr]=Math.min(n[s%sr],Math.sqrt(n[(s+1)%sr]**2+tf*2*e));return s=>n[Math.floor(En(s)/tf)%sr]}var s_=ep(91,54,22),rr=i=>1+[22,32,43,53,63,74,84].filter(t=>i>t).length;function ao(i){let t=rr(i);return he((i-[0,22,32,43,53,63,74,84][t-1])/(t===1?22:10),0,1)}function bs(i){let t=Math.floor(i*1e3);return Math.floor(t/6e4)+":"+String(Math.floor(t/1e3)%60).padStart(2,"0")+"."+String(t%1e3).padStart(3,"0")}function tp(i,t,e){return{s:i,x:t,pace:e,v:0,side:0,slip:0,steer:0,finish:0,braking:!1,wear:0,damage:0,crash:0,cooldown:0,surface:""}}function np(i,t,e){i.cooldown>0||(i.impactSide=t,i.cooldown=1.6,i.damage=he(i.damage+e*.27,0,1),i.wear=he(i.wear+e*.07,0,1),i.v*=1-.66*e,i.side=-t*Math.min(i.v*.65,3+e*6),i.slip=0,i.crash=e>.55?1.35:0)}var r_={easy:{follow:.9,stability:5,slide:.23},normal:{follow:.6,stability:4.5,slide:.65},hard:{follow:0,stability:0,slide:1}};function o_(i,t){let e=Math.abs(i.x),n=xs(i.s),s=a=>he(.5+(e-a)/t.width,0,1),r=s(n),o=r&&Vc(En(i.s),Math.sign(i.x))?s(11):0;return i.surface=o>.5?"Gravel":r>.5?"Grass":"",{loose:r,gravel:o,grip:1-.48*r-.18*o}}function a_(i,t,e,n,s,r,o,a,l){let{loose:c,gravel:u}=a,h=(1-.19*i.wear)*a.grip,d=!!r.year,f=i.v,m=(d?12*r.grip+9e-4*f*f:31+.009*f*f)*h,x=t*f*f*Math.cos(l)/he(1-i.x*t,.75,1.35),g=Math.min(f*f*.42/r.base,d?15:o.follow?37+.004*f*f:40+.009*f*f),p=o.follow*x-o.stability*i.side,y=he(i.steer*g+p,-g,g),v=m*(n?.84:e?.93:1),b=m*(n?.58:e?.89:1),T=he(y,-v,v),_=Math.sign(T)*Math.max(0,Math.abs(T)-b)/Math.max(f,6)*o.slide,R=i.steer*i.slip<0?Math.abs(i.steer):0;i.slip=he(i.slip+s*(_-(1.7+R*7+o.stability)*i.slip),-.38,.38);let M=he(T+f*i.slip*1.8,-m,m),S=Math.max(0,Math.abs(y)-v),A=(c*.35+u*.48)*Math.max(0,f-4);i.v=Math.max(0,f-s*(A+S*.09+Math.abs(i.slip)*f*.35));let D=he(l+(M-x)*s/Math.max(f,1),-1.24,1.24);i.side=i.v*Math.sin(D),i.x+=i.side*s,i.wear=Math.min(1,i.wear+i.v*s/Te*(.115+.003*Math.abs(M)+.014*S+c*.47));let L=Math.sign(i.x),U=fn(i.s,L)-r.width/2-.12;if(Math.abs(i.x)>U){let k=he((Math.abs(i.side)+i.v*.23)/22,.09,1);np(i,L,k),i.x=L*(U-.08),i.side*L>0&&(i.side=0)}}var Jc=class{constructor(t,e=un,n="normal"){this.difficulty=n,this.spec=e,this.target=e.year?ep(e.top*.94,11*e.grip,11*e.braking):s_,this.race=t,this.pitRequested=!1,this.inPit=!1,this.service=0,this.serviced=!1,this.stops=0,this.player=tp(t?-64:0,t?Js:0,1),this.bots=t?Array.from({length:7},(s,r)=>tp(-(r+1)*8,r%2?Js:-Js,.962-r*.024)):[],this.time=0,this.splits=[],this.lapStart=0,this.last=0,this.flash=""}togglePit(){this.inPit||(this.pitRequested=!this.pitRequested)}get rank(){return this.bots.filter(t=>this.ended?t.finish&&t.finish<this.player.finish:t.s>this.player.s).length+1}get lap(){return this.splits.length+1}get ended(){return!!this.player.finish}update(t,e){if(this.ended)return;this.time+=t;let n=this.player,s=n.s,r=this.spec,o=!!r.year,{k:a,dir:l}=ge(n.s),c=e.gas&&!e.brake,u=gi(n.s);n.cooldown=Math.max(0,n.cooldown-t),n.crash=Math.max(0,n.crash-t),D0(this,u),n.braking=!!e.brake;let h=this.inPit?{grip:1}:o_(n,r),d=Math.asin(he(n.side/Math.max(n.v,.1),-.95,.95)),f=(.65+.35*h.grip)*r.power*(1-.79*(n.v/r.top)**2)*(1-.32*n.damage),m=h.grip*(o?13*r.braking:30+5*n.v/93)*(1-.22*n.wear),x=n.crash?-12:c?f:e.brake?-m:o?-1.15-n.v*.02:-3.7-n.v*.035;n.v=he(n.v+(x-l.y*10)*t,0,r.top*(1-.195*n.damage)),n.steer+=((n.crash?0:e.steer)-n.steer)*(1-Math.exp(-t*9)),this.inPit?(n.surface="",n.slip=0,U0(this,u,t)):a_(n,a,c,e.brake,t,r,r_[this.difficulty],h,d);let g=this.inPit?n.v:Math.sqrt(Math.max(0,n.v*n.v-n.side*n.side));n.s+=g*t/he(1-n.x*a,.75,1.35);for(let[p,y]of this.bots.entries()){let v=y.s-n.s,b=y.pace+he(-v*11e-5,-.045,.055),T=this.target(y.s)*b;y.braking=y.v>T+.1;let E=o?r.power*(.91-p*.014-.72*(y.v/r.top)**2):14.1-p*.26-.0012*y.v*y.v;y.v+=he(T-y.v,-(o?12*r.braking:26)*t,E*t);let _=o?jr(p,r):un,R=xs(y.s)-_.width/2-.07,M=(p%2?2.25:-2.25)+Math.sin(y.s*.01+p*1.1)*.93;for(let L of[n,...this.bots]){if(L===y)continue;let U=L.s-y.s;U>0&&U<19&&Math.abs(L.x-y.x)<2.42&&(M=he(L.x+(y.x>=L.x?3:-3),-R,R),U<6&&(y.v=Math.min(y.v,L.v)))}y.x+=he(M-y.x,-3.8*t,3.8*t),y.s+=y.v*t,y.s>=3*Te&&!y.finish&&(y.finish=this.time-(y.s-3*Te)/y.v);let S=n.x-y.x,A=En(n.s-y.s+Te/2)-Te/2,D=(r.width+_.width)/2+.04;if(!(this.inPit&&u>=-530&&u<=512)&&Math.abs(S)<D-.02&&Math.abs(A)<(r.length+_.length)/2-.16){let L=S<0?-1:1;!this.inPit&&Math.abs(n.v-y.v)>10&&np(n,-L,Math.min(1,Math.abs(n.v-y.v)/34)),y.x=he(y.x-L*(D-Math.abs(S)),-R,R),n.x=y.x+L*D,A<0&&n.v>y.v&&(n.v=Math.max(y.v,n.v-4))}}if(s<0&&n.s>=0&&(this.lapStart=this.time-t*n.s/(n.s-s)),n.s>=this.lap*Te){let p=this.time-t*(n.s-this.lap*Te)/(n.s-s);this.last=p-this.lapStart,this.splits.push(this.last),this.lapStart=p,this.race&&this.splits.length===3&&(n.finish=p)}}};var Pe=ae("Carbon composite",1579552,.37,.33),pn=ae("Matte black",658449,.66),ri=ae("Titanium",8422801,.27,.75),lo=ae("Signal yellow",16763909,.23,.27),Ss=ae("Racing red",15928370,.24,.25),ef=ae("Carbon twill",16777215,.39,.36,{map:Jt(256,256,i=>{for(let t=-1;t<65;t++)for(let e=-2;e<64;e++)i.fillStyle=(t+e)%4<2?"#18191e":"#2c3036",i.fillRect(t*4,e*4,4,4)})}),ip=ae("Slick compound",2236967,.84,0,{map:Jt(256,256,i=>{let t=on(891);for(let e=0;e<256;e++){let n=188+38*t();i.fillStyle="rgb("+n+","+n+","+n+")",i.fillRect(0,e,256,1)}})});function Ea(i,t,e,n,s){i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,Math.PI*2),i.fill()}function sp(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,n),Ea(i,0,0,142,"#ffcb00");let s=new Path2D("M-264 7 Q-230 28 -201 -3 L-169 -20 Q-155 -70 -104 -74 L-38 -60 Q12 -78 67 -73 L119 -98 L174 -94 L224 -132 L207 -111 L149 -74 L106 -70 L149 -55 L195 -68 L247 -110 Q298 -104 322 -146 Q322 -106 255 -96 L212 -45 L138 -21 L93 14 L28 24 L-24 13 L-3 46 L-22 81 L-65 119 L-103 119 L-91 100 L-47 60 L-57 40 L-102 61 L-144 67 L-200 45 L-181 25 Q-230 49 -264 7 Z");i.lineWidth=8,i.strokeStyle="#ffd84d",i.stroke(s),i.fillStyle="#ed0035",i.fill(s),i.fillStyle="#ffdf55",i.fillRect(-168,12,14,6),i.restore()}function nf(i,t,e){let n=i.id==="redbull",s=Jt(1536,512,(r,o,a)=>{r.fillStyle=n?"#1032a0":t?"#ff7100":"#10131a",r.fillRect(0,0,o,a),r.save(),e>0&&(r.translate(o,0),r.scale(-1,1)),n?(r.fillStyle="#081952",r.fill(new Path2D("M0 400 Q430 435 1536 122 L1536 512 H0Z")),r.fillStyle="#ed0036",r.fill(new Path2D("M0 445 Q510 480 1536 137 Q568 506 0 497 Z")),t&&(r.save(),r.translate(608,221),r.scale(1.27,.73),sp(r,0,0,1.33),r.restore())):(r.fillStyle=t?"#12151b":"#ff7100",r.fill(new Path2D(t?"M0 493 Q613 401 1536 52 V512 H0Z":"M0 0 H1536 V356 Q878 146 0 108Z")),r.strokeStyle="#31dfce",r.lineWidth=10,r.stroke(new Path2D(t?"M0 493 Q613 401 1536 52":"M0 108 Q878 146 1536 356")),t&&(r.save(),r.translate(0,69),r.scale(1,.64),Ea(r,415,185,105,"#e81724"),Ea(r,553,185,105,"#ffbe08"),r.fillStyle="#ff6711",r.beginPath(),r.arc(415,185,105,-.855,.855),r.arc(553,185,105,2.287,3.997),r.fill(),r.restore())),r.restore(),r.textAlign="center",r.textBaseline="middle",r.fillStyle="white",t?(r.font="italic 1000 166px Arial",r.fillStyle=n?"#ffffff":"#12151b",r.fillText(i.number,e<0?1017:519,123)):(r.font=n?"bold 171px Arial":"italic bold 156px Arial",r.fillText(n?"O R A C L E":"McLaren",e<0?542:994,254,749))});return ae(i.team+" graphics",16777215,n?.235:.31,.29,{map:s,clearcoat:n?.98:.58,clearcoatRoughness:.14})}function rp(){let i=Jt(768,768,t=>{t.translate(384,384),t.strokeStyle="#ffcf16",t.lineWidth=6;for(let e of[276,338])t.beginPath(),t.arc(0,0,e,0,Math.PI*2),t.stroke();t.fillStyle="#ffcf16",t.textAlign="center",t.font="italic bold 47px Arial";for(let e of["P I R E L L I","P   Z E R O"]){t.save(),t.rotate(-(e.length-1)*.057);for(let n of e)t.fillText(n,0,-291),t.rotate(.114);t.restore(),t.rotate(Math.PI)}});return new se({map:i,transparent:!0,depthWrite:!1})}function op(i){let t=i.id==="redbull",e=Jt(384,1536,n=>{n.fillStyle=t?"#1235a8":"#ff7100",n.fillRect(0,0,384,1536),n.fillStyle=t?"#ffca00":"#181a23",n.fill(new Path2D("M0 0 H384 V412 L192 554 L0 412 Z")),n.textAlign="center",n.textBaseline="middle",n.fillStyle=t?"#e60132":"#ff7600",n.font="bold italic 96px Arial",n.fillText(t?"Red Bull":"McLaren",192,270,338),n.fillStyle=t?"#fff":"#13151d",n.font="italic bold 315px Arial",n.fillText(i.number,192,806,350),n.font="bold 96px Arial",n.fillText(t?"ORACLE":"OKX",192,1145,339),t?sp(n,184,1360,.47):(Ea(n,142,1366,73,"#ec1029"),Ea(n,241,1366,73,"#ffcf11"))});return ae("Nose graphics",16777215,.27,.22,{map:e,clearcoat:.65})}var l_=Jt(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.24,"#ff3018bf"),t.addColorStop(1,"#ff000000"),i.fillStyle=t,i.fillRect(0,0,64,64)}),c_=new se({map:Jt(128,256,(i,t,e)=>{i.fillStyle="black",i.filter="blur(6px)",i.fillRect(15,22,98,212)}),transparent:!0,opacity:.68,depthWrite:!1});function $c(i,t,e,n=!1,s=null){let r=e.map(([c,u,h,d,f])=>new N(u,h,c)),o=new fi(r),a=new fi(e.map(([c,u,h,d,f])=>new N(d,f,c))),l=c=>Math.sign(c)*Math.abs(c)**.72;for(let c of wt){let u=Qt((e.length-1)*(n?4:1),x=>{let{x:g,y:p,z:y}=o.getPoint(x),v=a.getPoint(x);return Qt(n?18:7,b=>{let T=(b-.5)*Math.PI;return[g+c*v.x*l(Math.cos(T)),p+v.y*l(Math.sin(T)),y]})}),d=Yt(i,s?.(c)||t,u).geometry.attributes.uv,f=e[0][0],m=e.at(-1)[0]-f;for(let x=0;x<u.length;x++)for(let g=0;g<u[0].length;g++){let p=(u[x][g][2]-f)/m,y=g/(u[0].length-1);t.name==="Nose graphics"?d.setXY(x*u[0].length+g,.5-c*Math.min(.5,(1-y)*1.44),p):d.setXY(x*u[0].length+g,c<0?p:1-p,y)}}}var h_=rp();function u_(i,t,e,n){let s=e>0,r=s?.411:.323,o=ee(i,(t<0?"Left":"Right")+(s?" rear":" front"));o.position.set(t*(1.003-r/2),.37,e);let a=[[0,-.5],[.241,-.5],[.293,-.516],[.334,-.501],[.361,-.449],[.369,-.389],[.37,-.31],[.37,.31],[.369,.389],[.361,.449],[.334,.501],[.293,.516],[.241,.5],[0,.5]];if($t(o,new di(a.map(([l,c])=>new _t(l,c*r)),n?64:28),ip).rotation.z=Math.PI/2,n){let l=ee(o,"Wheel face");l.rotation.y=t*Math.PI/2,l.position.x=t*r*.5,$t(l,new Qo(.247,.337,64),h_,0,0,r*.021),ve(l,ri,0,0,.001,.232,.006),ve(l,Pe,0,0,.003,.213,.013),Bt(l,pn,[0,0,-.004],[0,0,.001],.21);for(let c=0;c<10;c++){let u=c*Math.PI/5;for(let h of[-.05,.05]){let d=q(l,Pe,.133*Math.cos(u+h),.133*Math.sin(u+h),.007,.164,.016,.013);d.rotation.z=u+h*2.8}}Bt(l,ri,[0,0,0],[0,0,.021],.063),Bt(l,t<0?Ss:lo,[0,0,.021],[0,0,.028],.042),Bt(l,pn,[0,0,.028],[0,0,.031],.026),qt(l)}return o}function co(i,t,e,n,s,r,o,a,l){let c=[[0,0],[.04,.011],[.22,.015],[.58,.011],[1,.002],[.58,-.009],[.22,-.016],[.04,-.01],[0,0]];Yt(i,t,Qt(26,u=>{let h=2*u-1;return c.map(([d,f])=>[h*e,s+f+d*o+a*h*h,r+d*n+l*h*h])}))}function f_(i,t,e,n,s,r){for(let o=0;o<3;o++)co(i,o===1?t:Pe,.965,.236-o*.022,.087+o*.062,-2.77+o*.156,.044+o*.017,.035+o*.02,.078);for(let o of wt){let a=Qt(13,l=>{let c=-2.688+l*.617,u=.166+.236*Math.sin(l*Math.PI*.56);return[[o*.969,.085,c],[o*.968,u-.018,c],[o*.956,u,c],[o*.92,u+.012,c]]});if(Yt(i,t,a),s){let l=be(i,r.number,"#ffffff","transparent",o*.975,.213,-2.31,.215,.148);l.rotation.y=o*Math.PI/2}Yt(i,e,a.map(l=>l.slice(-2))),yt(i,Pe,[[o*.975,.09,-2.693],[o*.984,.077,-2.327],[o*1.012,.084,-2.07]],.015);for(let l=0;l<3;l++){let c=o*(.312+l*.235);yt(i,Pe,[[c,.12,-2.66],[c,.204,-2.47],[c,.296,-2.319]],.008)}Yt(i,Pe,Qt(16,l=>{let c=xe(-1.107,1.365,l),u=.706+.182*Math.sin(Math.PI*l)**.47;return[[o*.16,.103,c],[o*u,.104,c],[o*(u+.024),.118,c],[o*(u+.033),.153,c]]})),yt(i,e,[[o*.79,.147,-.96],[o*.902,.16,-.215],[o*.897,.162,.56],[o*.788,.131,1.246]],.009);for(let l=0;l<4;l++){let c=o*(.31+l*.143);yt(i,Pe,[[c,.114,-1.041],[c+.046*o,.209,-.75],[c+.104*o,.116,-.55]],.019)}for(let l of[-1.68,1.65]){for(let c of[.241,.503])for(let u of wt){let h=[o*.183,c+.041*u,l+.475*u],d=[o*.763,c-.034,l];Bt(i,Pe,h,d,.021),s&&Bt(i,Pe,[h[0],h[1],h[2]+.042],[d[0],d[1],l+.029],.016)}Bt(i,ri,[o*.188,.611,l+.12],[o*.762,.208,l],.016),Bt(i,pn,[o*.266,.365,l+.02],[o*.769,.36,l],.027),s&&tt(i,Pe,o*.615,.349,l,.098,.214,.239,.042)}if(Yt(i,t,Qt(18,l=>{let c=1.935+.565*l,u=.745+.314*l**.59;return[[o*.51,.544+.082*l,c],[o*.553,u-.09,c],[o*.55,u-.03,c],[o*.53,u,c],[o*.477,u+.018,c]]})),yt(i,Pe,[[o*.185,.399,1.973],[o*.176,.797,2.019],[o*.176,.881,2.212]],.025),s){let l=be(i,n?"FORD":"OKX","#ffffff","transparent",o*.555,.81,2.332,.267,.099);l.rotation.y=o*Math.PI/2}}co(i,Pe,.527,.244,.494,2.018,.12,.023,.024),co(i,Pe,.53,.321,.756,1.959,.101,.017,.019),co(i,t,.53,.209,.859,2.187,.151,.008,.018),co(i,e,.535,.1,1.014,2.395,.038,.002,.007),tt(i,n?Pe:t,0,.957,2.434,1.055,.192,.061,.03),s&&(be(i,n?"O R A C L E":"McLaren",n?"#ffffff":"#10131a","transparent",-.088,.958,2.466,.734,.148),be(i,r.number,"#ffffff","transparent",.391,.958,2.467,.169,.143));for(let o=-4;o<=4;o++){let a=o*.126;Yt(i,Pe,[[[a,.07,1.55],[a,.14,1.55]],[[a,.066,2.349],[a,.278,2.349]]])}co(i,pn,.561,.73,.099,1.61,.145,0,0),tt(i,Pe,0,.317,2.13,.209,.322,.383,.039),Bt(i,ri,[0,.531,1.844],[0,.531,2.287],.073),Bt(i,pn,[0,.531,2.272],[0,.531,2.293],.061)}function d_(i,t,e,n){let s=t.id==="redbull",r=n?op(t):e;$c(i,r,[[-2.737,0,.164,.069,.056],[-2.686,0,.19,.106,.078],[-2.482,0,.245,.121,.102],[-2.169,0,.341,.146,.124],[-1.738,0,.434,.178,.159],[-1.302,0,.476,.204,.196],[-.996,0,.488,.254,.217],[-.735,0,.492,.326,.235]],n),Zt(i,s?lo:Pe,0,.164,-2.736,.069,.057,.032),$c(i,e,[[-.74,0,.492,.326,.235],[-.322,0,.456,.36,.249],[.48,0,.397,.359,.238],[1.36,0,.33,.255,.183],[2.052,0,.312,.144,.121]],n);for(let o of wt){let a=s?-.552:-.467;if($c(i,n?pn:e,[[a,.544*o,.572,.211,.087],[-.289,.563*o,.514,.295,.171],[.013,.57*o,.486,.308,.187],[.37,.565*o,.455,.289,.18],[.872,.501*o,s?.355:.396,.257,.158],[1.23,.387*o,.292,.22,.134],[1.603,.267*o,.262,.156,.087],[1.882,.224*o,.249,.058,.033]],n,n?()=>nf(t,!1,o):null),Zt(i,pn,o*.544,.569,a,.211,.088,.025),yt(i,s?Ss:e,[[o*.321,.581,a+.001],[o*.432,.649,a-.013],[o*.677,.645,a],[o*.778,.593,a+.007]],.016),yt(i,Pe,[[o*.35,.529,a-.01],[o*.549,.487,a-.043],[o*.754,.546,a-.013]],.015),n)for(let l=0;l<7;l++){let c=.282+l*.064;tt(i,pn,o*(.512-l*.008),.643-l*(s?.014:.01),c,.224,.013,.033,.006).rotation.y=-o*.24}}if($c(i,e,[[.255,0,.827,.216,.324],[.378,0,.831,.264,.395],[.51,0,.809,.29,.432],[.824,0,.753,.268,.409],[1.205,0,.653,s?.218:.204,.347],[1.603,0,.534,.166,.259],[2.061,0,.448,.114,.103]],n,n?o=>nf(t,!0,o):null),Zt(i,Pe,0,1.108,.33,.157,.126,.102),Zt(i,pn,0,1.114,.278,.131,.102,.069),Bt(i,ri,[0,1.014,.219],[0,1.207,.219],.009),tt(i,Pe,0,1.27,.463,.403,.063,.123,.029),tt(i,s?pn:lo,0,1.306,.463,.151,.026,.081,.012),n){let o=s?e:Pe,a=[[.595,1.182,1.231],[.941,1.039,1.214],[1.34,.855,1.168],[1.597,.764,.995],[1.758,.646,.714]];for(let l of wt)Yt(i,o,a.map(([c,u,h])=>[[l*.008,u,c],[l*.008,h,c]])),be(i,t.number,"#ffffff","transparent",l*.013,1.097,1.256,.194,.123).rotation.y=l*Math.PI/2;yt(i,s?Ss:e,a.map(([l,c,u])=>[0,u,l]),.009)}}function p_(i,t,e,n,s){let r=n.id==="redbull",o=[],a=ee(i,"Helmet and seat");Zt(a,pn,0,.713,-.05,.333,.115,.533),Zt(a,r?16054010:lo,0,.954,.048,.177,.199,.207),Zt(a,r?Ss:e,0,.994,.039,.181,.153,.213),Zt(a,pn,0,.972,-.013,.183,.103,.196),Zt(a,ae("Visor",r?7815971:2317449,.097,.75),0,.977,-.046,.179,.073,.175),Zt(a,r?e:Pe,0,1.13,.04,.107,.033,.123),qt(a);let l=ee(i,"Halo post");Bt(l,Pe,[0,.701,-.699],[0,1.253,-.745],.022);for(let c of wt){let u=[[c*.345,.728,.349],[c*.315,1.173,.145],[c*.314,1.251,-.058],[c*.25,1.261,-.551],[0,1.253,-.745]];if(yt(t,Pe,u,.034,26),s&&yt(t,r?Ss:e,u.map(([h,d,f])=>[h,d+.03,f]),.008,26),yt(t,s?ef:Pe,[[c*.259,.731,.413],[c*.318,.753,.062],[c*.32,.751,-.387],[c*.222,.731,-.638],[0,.714,-.717]],.053,20),Bt(t,Pe,[c*.312,.654,-.444],[c*.53,.867,-.839],.018),Bt(t,e,[c*.316,.718,-.524],[c*.557,.889,-.841],.014),tt(t,r?Ss:e,c*.545,.899,-.854,.25,.093,.107,.042),s){tt(t,pn,c*.545,.9,-.803,.225,.077,.031,.014);let h=$t(i,new we(.206,.061),ri,c*.545,.9,-.785);o.push(h),yt(t,ri,[[c*.165,.724,-.792],[c*.152,.775,-.803],[c*.115,.782,-.82]],.004)}}return{hide:[a,l],screens:o}}function Kc(i=un,t=!1){let e=new Me,n=ee(e,"Aero and chassis"),s=[];e.name=i.name+" "+(i.number||"");let r=i.id==="redbull",o=ae(i.paint||"Paint",i.color,r?.218:.304,.3,{clearcoat:r?.94:.64,clearcoatRoughness:.157}),a=r?Ss:o,l=$t(e,new we(2.95,6.5),c_,0,.037,0);l.name="Ground shadow",l.rotation.x=-Math.PI/2,q(n,Pe,0,.115,.18,.615,.084,3.25),d_(n,i,o,t),f_(n,o,a,r,t,i);for(let f of wt)for(let m of[-1.68,1.65])s.push(u_(e,f,m,t));let{hide:c,screens:u}=p_(e,n,o,i,t),h=new se({color:6489364}),d=ee(e,"Brake glow");for(let f of[-1,0,1]){let m=new ko(new Fr({map:l_,transparent:!0,depthWrite:!1,blending:la}));m.position.set(f*.538,f?.826:.32,f?2.544:2.399),m.scale.set(f?.32:.64,.68,1),d.add(m);let x=t?7:1;for(let g=0;g<x;g++)q(n,h,f*.538,(f?.826:.32)+.029*(g-(x-1)/2),f?2.512:2.33,f?.025:.127,t?.024:.19,.013)}return d.visible=!1,qt(n),{root:e,wheels:s,hide:c,screens:u,brake(f){d.visible=f,h.color.setHex(f?16718598:6489364)}}}function ap(i=un){let t=i.id==="redbull",e=t?lo:ae("Papaya controls",16742400,.32),n=new Me;n.name="Formula steering wheel",tt(n,ef,0,0,0,.365,.164,.044,.018);for(let l of wt){tt(n,ri,l*.135,.011,-.035,.136,.099,.012,.006).rotation.z=l*.181,yt(n,e,[[l*.15,.083,.012],[l*.177,.092,.013],[l*.199,.065,.025]],.005);for(let c=0;c<5;c++)q(n,Pe,l*.209,.023-c*.02,.014,.02,.006,.038).rotation.z=l*.157}for(let l of[-1,1]){Zt(n,pn,l*.185,-.013,0,.039,.112,.045),q(n,Pe,l*.147,.004,.022,.067,.155,.026);for(let c=0;c<3;c++){let u=(l===1?[2744784,13962260,16772120]:[2386413,16744960,6610259])[c],h=.057-.049*c;Bt(n,pn,[l*.15,h,.034],[l*.15,h,.042],.019),$t(n,new Zi(.015,.002,6,24),ri,l*.15,h,.042),Zt(n,u,l*.15,h,.043,.013,.013,.006),be(n,(l===1?["N","P","R"]:["D","+","\u2212"])[c],"#fff","transparent",l*.15,h,.05,.016,.014)}}for(let l of[-.086,0,.086])Bt(n,ri,[l,-.078,.021],[l,-.078,.033],.022),Bt(n,pn,[l,-.078,.033],[l,-.078,.046],.017),q(n,e,l,-.069,.047,.004,.012,.003);q(n,ri,0,.002,.022,.235,.122,.005),qt(n);let s=Jt(512,256,()=>{}),r=s.image.getContext("2d");$t(n,new we(.228,.115),new se({map:s}),0,.002,.026),n.position.set(0,.854,-.49),n.rotation.x=-.27;let o="";function a(l,c,u,h){n.rotation.z=-h*.36;let d=Math.round(u*14),f=[l,c,d].join();if(f!==o){o=f,r.fillStyle=t?"#061e5a":"#101421",r.fillRect(0,0,512,256);for(let m=0;m<14;m++)r.fillStyle=m>d?"#242939":m<5?"#2cff88":m<10?"#ff2245":"#69d7ff",r.beginPath(),r.arc(22+m*36,21,12,0,6.29),r.fill();r.fillStyle=t?"#ffd100":"#fa800a",r.fillRect(185,52,142,167),r.fillStyle="#111217",r.textAlign="center",r.font="bold 158px Arial",r.fillText(l,256,192),r.fillStyle="#9badba",r.font="bold 29px Arial",r.fillText("MPH",88,107),r.fillText("CAR",418,107),r.fillStyle="#fefeff",r.font="bold 68px Arial",r.fillText(c,88,179),r.fillText(i.number,418,179),r.fillStyle=t?"#ffd100":"#fa800a",r.font="bold 24px Arial",r.fillText(i.name.toUpperCase(),256,248),s.needsUpdate=!0}}return a(1,0,0,0),{group:n,eye:new N(0,1.098,-.035),update:a}}function cp(i){let t=new Lc({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),e,n;return(s,r,o)=>{(s.free?n??=lp(t,!0):e??=lp(t,!1))(s,r,o)}}function lp(i,t){let e=new Oo,n=new ln(63,1,.08,5800),s=t?J0(e):F0(e),r=[14555172,1853343,43407,15592947,7288521,1477329,13902905],o=new Map,a=new Map,l=[],c,u,h,d;function f(_){if(d===_)return;for(let A of l)A.root.visible=!1;h&&h({flight:!0}),d=_;let R=!!_.year;if(!t){let A=e.userData.pitBoard,D=A.image.getContext("2d"),L=_===Oc,{width:U,height:k}=A.image;D.fillStyle=L?"#1032a0":"#ff7800",D.fillRect(0,0,U,k),D.fillStyle=L?"white":"#151515",D.fillText(R?"DRIVERA   /   PIT":_.number+"   /   "+_.driver.split(" ")[1].toUpperCase(),U/2,k*.54,U*.92),A.needsUpdate=!0}if(!o.has(_)){let A=R?wa(_):Kc(_,!0),D=R?A.dash:ap(_);R||A.root.add(D.group),e.add(A.root),o.set(_,{car:A,dash:D,team:!t&&j0(e,A,_)})}let M=o.get(_);if(c=M.car,u=M.dash,h=M.team,t){l=[c];return}if(R){let A=r.map((D,L)=>{let U=jr(L,_);if(!a.has(U)){let k=wa({...U,color:U.id==="prizm"?U.color:D},!1);e.add(k.root),a.set(U,k)}return a.get(U)});l=[c,...A];return}if(!a.has(r)){let A=r.slice(1).map(D=>Kc({color:D}));A.forEach(D=>e.add(D.root)),a.set(r,A)}let S=_===un?Oc:un;if(!a.has(S)){let A=Kc(S,!0);e.add(A.root),a.set(S,A)}l=[c,a.get(S),...a.get(r)]}let m=t?[]:e.children.filter(_=>_.isGroup||_.isMesh&&!_.isInstancedMesh&&_!==s).filter(_=>!_.userData.ground).map(_=>{let R=_.position.clone();return _.isMesh&&(_.geometry.boundingSphere||_.geometry.computeBoundingSphere(),R.copy(_.geometry.boundingSphere.center)),{child:_,center:R}}),x=new Me;e.add(x);for(let _=0;_<24;_++){let R=new rn(new An(.033,.033,.19),new se({color:_%3?16761166:16775899}));x.add(R)}let g,p,y=-1;function v(_){if(!g){let R=new Dr(128),M=new Lr(.1,5800,R);M.position.copy(_.position),M.position.y+=1.43,_.visible=!1,M.update(i,e),_.visible=!0;let S=new Jr(i);g=S.fromCubemap(R.texture),S.dispose(),R.dispose()}_.traverse(R=>{R.material?.isMeshPhysicalMaterial&&(R.material.envMap=g.texture,R.material.envMapIntensity=.81,R.material.needsUpdate=!0)}),_.userData.lit=!0}function b(){if(!p){let S=new Jn(384,104);S.texture.repeat.x=-1,S.texture.offset.x=1,p={rt:S,cam:new ln(19,384/104,.22,5800)}}if(!u.mirrorBound){let S=u.screen?[u.screen]:c.screens;for(let A of S)if(A.material=new se({map:p.rt.texture}),S.length===2){let D=A.geometry.attributes.uv;for(let L=0;L<D.count;L++)D.setX(L,D.getX(L)*.61+(A.position.x>0?.39:0));D.needsUpdate=!0}u.mirrorBound=!0}let _=performance.now();if(_-y<67&&y>=0)return;y=_;let{rt:R,cam:M}=p;M.aspect=u.screen?384/104:5.55,M.updateProjectionMatrix(),M.position.copy(c.root.localToWorld(new N(0,u.screen?u.eye.y+.06:.91,.1))),M.lookAt(c.root.localToWorld(new N(0,.77,11))),c.root.visible=!1,i.setRenderTarget(R),i.render(e,M),i.setRenderTarget(null),c.root.visible=!0}let T,E;return(_,R,M)=>{if((T!==innerWidth||E!==innerHeight)&&(T=innerWidth,E=innerHeight,i.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((matchMedia("(pointer:coarse)").matches?105e4:21e5)/T/E))),i.setSize(T,E,!1),n.aspect=T/E),!!_.flight){h&&h(_),x.visible=!1;for(let F of l)F.root.visible=!1;n.position.copy(_.position),n.rotation.set(_.pitch,_.yaw,0,"YXZ"),n.fov=Math.max(62,_.overview?2*Math.atan(.78/n.aspect)*180/Math.PI:62),n.near=.36,n.updateProjectionMatrix(),e.fog.density=41e-5;for(let F of m)F.child.visible=!0;s.position.copy(n.position),i.render(e,n);return}f(_.spec),e.fog.density=.00245,n.near=R?.08:.22;let A=_.player,D=R&&!_.service&&!A.crash;if(l.forEach(({root:F,wheels:B,brake:O},$)=>{let et=$?_.bots[$-1]:A;if(F.visible=t||!!et&&Math.abs(En(et.s-A.s+Te/2)-Te/2)<450,!F.visible)return;let ut=t?Bc(et,_.spec):ge(et.s,et.x);Ks(F,ut),O(et.braking),et.crash?F.rotateY(et.impactSide*Math.PI*2*Re(et.crash/1.35)):$||_.inPit?F.rotateY(-he(et.side/(et.v+10),-.16,.16)):t||F.rotateY(-Qu(et)),F.rotateZ(-he(ut.k*et.v*et.v*62e-5,-.055,.055));for(let ht of B)ht.rotation.order="YXZ",ht.rotation.x-=M*(et.reverse?-1:1)*et.v/ht.position.y,ht.position.z<0&&(ht.rotation.y=$||_.inPit?-ut.k*2.8:-et.steer*Math.min(.42,65*_.spec.base/Math.max(1,et.v*et.v)))}),h&&h(_),x.visible=A.cooldown>1.02,x.visible){Ks(x,ge(A.s,A.x));let F=1.6-A.cooldown;x.children.forEach((B,O)=>{B.position.set(A.impactSide*(.95-F*(O%7)),.23+F*(1+O%5)-5*F*F,F*(4+O*.47)+Math.sin(O)),B.rotation.x=.14*(O%5)-F,B.scale.setScalar(1-F/.59)})}if(u.group.visible=D,R||u.screen){let F=u.screen?A.v*un.top/_.spec.top:A.v;u.update(A.reverse?"R":rr(F),Math.round(A.v*2.23694),ao(F),A.steer,D?n.aspect:2)}c.hide.forEach(F=>F.visible=!D);let{pos:L,aim:U,fov:k}=Q0(_,D,n.aspect);if(D){let F=c.root.localToWorld(u.eye.clone()).sub(L);L.add(F),U.add(F)}if(_.service){let F=ge(A.s,A.x);L=F.p.clone().addScaledVector(F.right,-6.55).addScaledVector(F.dir,-3.85),L.y+=3.75,U=F.p,U.y+=.65,k=Math.max(49,2*Math.atan(.56/n.aspect)*180/Math.PI)}else A.cooldown>1.2&&(L.y+=.12*(A.cooldown-1.2)*Math.sin(A.cooldown*78));n.position.copy(L);for(let F of m)F.child.visible=F.center.distanceToSquared(L)<660**2;n.lookAt(U),n.fov=k,n.updateProjectionMatrix(),s.position.copy(L),(!_.spec.year||u.screen)&&!c.root.userData.lit&&v(c.root),D&&(u.screen||c.screens)&&b(),i.render(e,n)}}var jc=class{constructor(){this.flight=!0,this.position=new N,this.jump("pits")}jump(t){if(this.overview=t==="overview",this.overview)this.position.set(0,1210,-543),this.yaw=0,this.pitch=-1.565;else{let e=t==="pits",n=e?0:Ii[Number(t)-1].s,s=ge(n-(e?144:90),e?68:-29);this.position.copy(s.p),this.position.y+=e?75:54;let r=ge(n+(e?40:16)).p.sub(this.position);this.yaw=Math.atan2(-r.x,-r.z),this.pitch=Math.atan2(r.y,Math.hypot(r.x,r.z))}}look(t,e){this.yaw-=t,this.pitch=he(this.pitch-e,-1.565,1.55)}update(t,e,n,s){let r=(m,x)=>Number(e.has(m))-Number(e.has(x));this.look(r("ArrowRight","ArrowLeft")*t*1.6,r("ArrowDown","ArrowUp")*t*1.25);let o=he(r("KeyD","KeyA")+n.x,-1,1),a=he(r("KeyW","KeyS")-n.y,-1,1),l=t*(s||e.has("ShiftLeft")||e.has("ShiftRight")?165:40),{position:c,yaw:u}=this,h=Math.sin(u),d=Math.cos(u);c.x=he(c.x+(o*d-a*h)*l,-1060,1060),c.z=he(c.z-(a*d+o*h)*l,-1440,435);let f=Bn(c.x,c.z)+1.75;c.y=he(c.y+r("KeyE","KeyQ")*l*.8,f,1250),this.altitude=c.y-f+1.75}};var Ne,Ra,hp,sf;function rf(){if(window.AudioContext){if(!Ne){Ne=new AudioContext,Ra=Ne.createGain(),Ra.gain.value=0,Ra.connect(Ne.destination);let i=Ne.createBiquadFilter();i.type="lowpass",i.frequency.value=1280,i.connect(Ra),hp=["sawtooth","triangle","sine"].map(e=>{let n=Ne.createOscillator();return n.type=e,n.connect(i),n.start(),n}),sf=Ne.createBuffer(1,Ne.sampleRate*.45,Ne.sampleRate);let t=sf.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}Ne.resume().catch(()=>{})}}function up(){if(!Ne)return;let i=Ne.createBufferSource(),t=Ne.createGain(),e=Ne.createBiquadFilter();i.buffer=sf,e.type="lowpass",e.frequency.setValueAtTime(2300,Ne.currentTime),e.frequency.exponentialRampToValueAtTime(95,Ne.currentTime+.35),t.gain.setValueAtTime(.38,Ne.currentTime),t.gain.exponentialRampToValueAtTime(.001,Ne.currentTime+.41),i.connect(e),e.connect(t),t.connect(Ne.destination),i.start()}function Qc(i){if(!Ne)return;let t=Ne.createOscillator(),e=Ne.createGain();t.frequency.value=i?1e3:520,e.gain.setValueAtTime(.09,Ne.currentTime),e.gain.exponentialRampToValueAtTime(.001,Ne.currentTime+.21),t.connect(e),e.connect(Ne.destination),t.start(),t.stop(Ne.currentTime+.23)}function Ca(i,t,e){if(!Ne)return;let n=rr(i)===1?58+i*10:210+ao(i)*85;hp.forEach((s,r)=>s.frequency.setTargetAtTime(n*[1,1.014,2.996][r],Ne.currentTime,.034)),Ra.gain.setTargetAtTime(e?t?.048:.021:0,Ne.currentTime,.028)}var ot=i=>document.getElementById(i),m_=i=>'<svg><use href="#'+i+'"/></svg>',Gn=ot("panel"),ar="race",Hn=!0,Ni=0,Pa=!1,th,St,Qe="menu",oi=0,La=0,eh=0,lr=new Set,Da=new Map;function uo(){lr.clear(),Da.clear(),document.querySelectorAll(".pressed").forEach(i=>i.classList.remove("pressed"))}var of={easy:"Strong steering help smooths out turns and catches slides.",normal:"Light cornering help. Steer through bends and brake before turning.",hard:"No steering help. Unwind the wheel on exit and countersteer to catch slides."},Ia="normal",Wn=un,fp,dp=()=>Wn===un?"ra-best":"ra-best-"+Wn.id;try{let i=localStorage.getItem("ra-handling");Object.hasOwn(of,i)&&(Ia=i);let t=localStorage.getItem("ra-car");Wn=zc.find(e=>e.id===(t==="escort"?"tempo":t))||un,Hn=localStorage.getItem("ra-audio")!=="off"}catch{}function pp(i){Wn=i,Ni=0;try{Ni=Number(localStorage.getItem(dp()))||0}catch{}ot("menu").dataset.car=i.id,ot("modelYear").textContent=i.year||i.number,ot("driverName").textContent=i.driver||i.name,ot("driverInfo").textContent=i.year?i.paint+" \xB7 "+i.type:i.team+" \xB7 "+i.name.split(" ").at(-1),fo()}function mp(i){fp=i,ot("carPreview").dataset.car=i.id,ot("carYear").textContent=i.year||"No. "+i.number,ot("carName").textContent=i.name,ot("carFinish").textContent=i.paint+"  \xB7  "+(i.driver||i.type);for(let t of ot("carOptions").children)t.setAttribute("aria-pressed",t.dataset.id===i.id)}for(let i of zc){let t=document.createElement("button");t.dataset.id=i.id,t.innerHTML="<i></i><span>"+i.name+"</span><small>"+(i.year||"#"+i.number)+"</small>",t.firstElementChild.style.backgroundColor="#"+i.color.toString(16).padStart(6,"0"),t.onclick=()=>mp(i),ot("carOptions").append(t)}ot("garageBtn").onclick=()=>{mp(Wn),ot("garage").showModal(),ot("carOptions").querySelector("[aria-pressed=true]").focus()};ot("closeGarage").onclick=()=>ot("garage").close();ot("chooseCar").onclick=()=>{pp(fp),nh("ra-car",Wn.id),ot("garage").close()};function nh(i,t){try{localStorage.setItem(i,t)}catch{}}var is=()=>ot("venue").value==="cinema";ot("venue").onchange=fo;function fo(){let i=is();ot("menu").classList.toggle("cinema",i),ot("town").textContent=i?"Oak Creek, WI":"Elkhart Lake, WI",document.querySelector("h1").innerHTML=i?"South Shore<br><em>Cinema</em>":"Road<br><em>America</em>",document.querySelector(".stats").innerHTML=i?"Marcus Theatres<i></i>7261 S 13th St":"4.048 miles<i></i>14 turns<i></i>172 ft drop",document.querySelector(".modes").hidden=i,document.querySelector(".circuit").hidden=i,ot("freeInfo").hidden=!i;for(let t of["race","trial","fly"])ot(t).setAttribute("aria-pressed",ar===t);ot("start").firstElementChild.textContent=i?"Start Free Drive":ar==="fly"?"Start Free Flight":ar==="race"?"Start Race":"Start Time Trial",ot("pb").textContent=Ni?"Best "+bs(Ni):"Unlimited laps",document.querySelectorAll(".sound").forEach(t=>{t.innerHTML=m_(Hn?"sound":"mute")+(t.closest("dialog")?"Sound "+(Hn?"on":"off"):""),t.title=Hn?"Mute audio":"Enable audio",t.setAttribute("aria-label",t.title)})}function lf(){Hn=!Hn,nh("ra-audio",Hn?"on":"off"),Hn&&(rf(),Qc(!1)),fo()}function Ua(i,t,e){Gn.innerHTML="<h2>"+i+"</h2>"+t,e.forEach(([n,s,r])=>{let o=document.createElement("button");o.textContent=n,o.onclick=s,o.className=r||"",Gn.append(o)}),Gn.open||Gn.showModal(),Gn.scrollTop=0,fo()}function gp(){let i=document.createElement("fieldset");i.id="handling",i.innerHTML='<legend>Driving difficulty</legend><div></div><p aria-live="polite"></p>';let t=i.querySelector("div");function e(){for(let n of t.children)n.setAttribute("aria-pressed",n.value===Ia);i.querySelector("p").textContent=of[Ia]}for(let n of Object.keys(of)){let s=document.createElement("button");s.value=n,s.textContent=n[0].toUpperCase()+n.slice(1),s.onclick=()=>{Ia=n,Qe==="paused"&&(St.difficulty=n),nh("ra-handling",n),e()},t.append(s)}e(),Gn.querySelector("h2").after(i)}function xp(){if(is()){Ua("Controls","<p>W / \u2191 accelerates. Hold S / \u2193 or the brake pedal to stop and reverse. A / D or \u2190 / \u2192 steers.</p><p>C switches cameras. P or Esc pauses. Restart returns you to the entrance aisle.</p>",[["Back",af,"start"]]);return}Ua("Controls",[["Accelerate","W &nbsp; / &nbsp; \u2191"],["Brake","S &nbsp; / &nbsp; \u2193"],["Steer","A D &nbsp; / &nbsp; \u2190 \u2192"],["Change camera","C"],["Request / cancel pit lane","B"],["Pause / resume","Esc &nbsp; / &nbsp; P"],["Sound","M"]].map(([i,t])=>'<div class="row">'+i+"<em>"+t+"</em></div>").join("")+'<p>Press B or tap Pit anytime to book the next stop. Or steer right into the marked lane after Turn 14. Keep accelerating. The crew guides you in, changes all four tires and repairs damage. Wait for the green board.</p><p>In Free Flight, use WASD to move, Q/E to descend or climb, and drag to look around. On touchscreens use the joystick and height arrows.</p><p>On touchscreens, hold the pedals and steering arrows together. Tap the camera to switch views.</p><p>Brake before turning. Grass and gravel reduce grip. Hard impacts cause spins and damage. Watch tire condition beside the speedometer. The numbered boards count down in 100-foot steps.</p><small>Track outline adapted from <a href="https://commons.wikimedia.org/wiki/File:Road_America.svg" target="_blank" rel="noopener">Will Pittenger</a> \xB7 <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a><br>Elevations from USGS 3DEP along a route by <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">\xA9 OpenStreetMap contributors</a>.</small>',[["Back",af,"start"]]),gp()}function _p(){return St.player.s<0?0:St.time-St.lapStart}function af(){Qe==="paused"?yp():Gn.close()}function ho(){Gn.close(),uo(),hf(),Qe="menu",ot("flight").hidden=!0,ot("hud").hidden=!0,ot("menu").hidden=!1,Ca(0,!1,!1),fo()}function ih(){Qe!=="loading"&&(Gn.close(),uo(),Qe="loading",ot("start").firstElementChild.textContent=is()?"Loading cinema\u2026":"Preparing grid\u2026",Hn&&(is()||ar!=="fly")&&rf(),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{if(th??=cp(ot("view")),!is()&&ar==="fly"){St=new jc,Qe="flying",ot("menu").hidden=!0,ot("flight").hidden=!1,ot("flight").classList.remove("clean"),ot("boost").setAttribute("aria-pressed","false"),ot("jump").value="",Sp(0),La=performance.now();return}St=is()?new Fc(Wn):new Jc(ar==="race",Wn,Ia);for(let i of document.querySelectorAll(".readouts,#record,#map,#pit,#hint,#center,#condition"))i.hidden=is();ot("hud").querySelector('[data-key="ArrowDown"]').textContent=is()?"Brake / R":"Brake",ot("placeBox").hidden=!St.race,ot("dots").innerHTML=St.bots.map(()=>'<circle r="30"/>').join(""),eh=1+Math.random()*1.8,oi=is()?-1:St.race?4.5+eh:3.2,Qe="running",th(St,Pa,0),Mp(),ot("menu").hidden=!0,ot("hud").hidden=!1,La=performance.now()}catch(i){console.error(i),ho(),Ua("3D unavailable","<p>Enable WebGL 2 and hardware acceleration in your browser, then reload the game.</p>",[["Back",ho]])}})))}function yp(){Ua("Paused",St.free?"<p>South Shore Cinema \xB7 Free Drive</p>":"<p>"+(St.race?"Race":"Time Trial")+" &nbsp; / &nbsp; Lap "+St.lap+" &nbsp; / &nbsp; "+bs(_p())+"</p>",[["Resume",cf,"start"],["Restart",ih],["Controls",xp],["Sound",lf,"sound"],["Main menu",ho]]),St.free||gp()}function sh(){Qe==="running"&&(Qe="paused",Ca(0,!1,!1),uo(),yp())}function cf(){Gn.close(),Qe="running",La=performance.now(),uo()}function g_(){Qe="finished",Ca(0,!1,!1),uo(),Ua(St.rank===1?"Race won":"Race complete",'<div class="row">Position<em>'+St.rank+" / 8</em></div>"+St.splits.map((i,t)=>'<div class="row">Lap '+(t+1)+"<span>"+bs(i)+"</span></div>").join("")+'<div class="row">Race time<em>'+bs(St.player.finish)+"</em></div>",[["Race again",ih,"start"],["Main menu",ho]])}function vp(){Pa=!Pa}function Mp(){let i=St.player;ot("speed").textContent=Math.round(i.v*2.23694);let t=i.v*un.top/Wn.top;if(ot("gear").textContent=i.reverse?"R":rr(t),ot("rpm").style.transform="scaleX("+ao(t)+")",ot("hud").classList.toggle("openSeat",Pa&&!Wn.year&&!i.crash),St.free){ot("lights").hidden=!0,ot("service").hidden=!0,ot("hud").classList.remove("working");return}let e=y0(i.s),n=En(e.s-i.s);ot("place").innerHTML=St.rank+"<em> / 8</em>",ot("lap").innerHTML=(St.ended?3:St.lap)+(St.race?"<em> / 3</em>":""),ot("time").textContent=bs(_p()),ot("record").textContent=(St.last?"Last "+bs(St.last)+"  ":"")+(!St.race&&Ni?"Best "+bs(Ni):"");let s=ge(e.s).k>0?"\u21B1":"\u21B0",r=s+"  "+(e.name.startsWith("Turn ")?e.name:"T"+e.n+" \xB7 "+e.name)+(n<Te/2?"  /  "+Math.round(n*3.28084)+" ft":""),o=i.v>St.target(i.s+15)*(1-.09*i.wear)+1||!!i.surface||i.cooldown>0;o&&(r=i.surface?i.surface+"  /  LOW GRIP":s+"  BRAKE   /   T"+e.n),i.cooldown>0&&(r=i.crash?"SPIN  /  Recovering":"Contact  /  "+Math.round(i.damage*100)+"% damage"),ot("condition").textContent="Tires "+Math.round(100-i.wear*100)+"%"+(i.damage?"   DMG "+Math.round(i.damage*100)+"%":""),ot("condition").classList.toggle("worn",i.wear>.6||i.damage>.2);let a=gi(i.s),l=St.inPit?"In pit":St.pitRequested?"Pit \u2713":"Pit";ot("pit").textContent=l,ot("pit").setAttribute("aria-label",St.inPit?"In pit lane":St.pitRequested?"Cancel pit request":"Request pit lane"),ot("pit").setAttribute("aria-pressed",St.inPit||St.pitRequested),ot("pit").disabled=St.inPit;let c=St.service;St.inPit?r=a<-398?"Pit entry":a>348?"Pit exit  /  Merge":St.serviced?a<On+26?"GO  /  Fresh tires":"Pit lane  /  50 mph":c?"STOP  /  Hold":"Box "+(Wn.number||81)+"  /  "+Math.max(0,Math.round((On-a)*3.28084))+" ft":!o&&St.pitRequested&&a<-480&&a>-900?r="Pit booked  /  Next entry":!o&&a>=-732&&a<-480&&(r="Pit lane  /  B or tap Pit"),ot("hint").textContent=r,ot("hint").classList.toggle("warn",o&&!St.inPit),ot("service").hidden=!c,ot("hud").classList.toggle("working",!!c),c&&(ot("task").textContent=c<.6?"Jacks up":c<1.7?"Wheels off":c<3?"New tires":c<3.7?"Tightening":"Clear",ot("stopTime").textContent=c.toFixed(2)+" s",ot("service").querySelector("i").style.transform="scaleX("+c/zu+")"),ot("lights").hidden=!(St.race&&oi>0),ot("lights").hidden||Array.from(ot("lights").children).forEach((h,d)=>h.classList.toggle("on",oi<=eh+4-d)),ot("center").textContent=oi>0?St.race?"":Math.min(3,Math.ceil(oi)):oi>-.82?"GO!":St.flash&&St.time-St.lapStart<1.8?St.flash:"";function u(h,d){let[f,m]=xa(d.s);h.setAttribute("cx",f),h.setAttribute("cy",m)}u(ot("me"),i),St.bots.forEach((h,d)=>u(ot("dots").children[d],h))}function bp(i){if(requestAnimationFrame(bp),Qe!=="running"&&Qe!=="flying")return;let t=Math.min(.1,Math.max(0,(i-La)/1e3));if(La=i,Qe==="flying")return Sp(t);let e=(u,h)=>lr.has(u)||lr.has(h)||[...Da.values()].includes(u),n={gas:e("ArrowUp","KeyW"),brake:e("ArrowDown","KeyS"),steer:+e("ArrowRight","KeyD")-e("ArrowLeft","KeyA")},s=oi;oi-=t;let r=u=>St.race?Math.max(0,Math.ceil(u-eh)):Math.ceil(u);Hn&&s>0&&(oi<=0||r(s)!==r(oi))&&Qc(oi<=0);let o=St.player.cooldown,a=St.stops,l=St.lap,c=Math.min(t,-oi);for(;c>0;){let u=Math.min(.01,c);St.update(u,n),c-=u}if(!St.free&&St.lap>l&&!St.race){let u=!Ni||St.last<Ni;u&&(Ni=St.last,nh(dp(),Ni)),St.flash=u?"New best!":"Lap "+l+" complete"}Hn&&St.player.cooldown>o&&up(),Hn&&St.stops>a&&Qc(!0),Ca(St.player.v*un.top/Wn.top,(St.player.reverse?n.brake:n.gas)&&!St.player.braking&&!St.service&&!St.player.crash,Hn),Mp(),th(St,Pa,t),St.ended&&g_()}ot("track").setAttribute("d","M"+Array.from({length:1300},(i,t)=>xa(t*Te/1300)).join("L")+"Z");ot("start").onclick=ih;ot("controls").onclick=xp;ot("cam").onclick=vp;ot("pauseBtn").onclick=sh;document.querySelector(".sound").onclick=lf;for(let i of["race","trial","fly"])ot(i).onclick=()=>{ar=i,fo()};document.fullscreenEnabled||(ot("full").hidden=!0);ot("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();Gn.oncancel=i=>{i.preventDefault(),Qe==="paused"&&Gn.querySelector(".sound")?cf():Qe!=="finished"&&af()};window.addEventListener("keydown",i=>{if(!ot("garage").open&&!(i.repeat||i.metaKey||i.altKey||i.ctrlKey)){if(Qe==="flying"){if(i.code==="Escape")return ho();if(i.code==="KeyH"&&ot("flight").classList.toggle("clean"),i.target===ot("jump")||i.code==="Tab")return;i.code.startsWith("Arrow")&&i.preventDefault(),lr.add(i.code);return}if(i.code==="KeyM"&&lf(),i.code==="KeyP"&&Qe==="paused")return cf();if(Qe==="menu"&&!Gn.open&&i.code==="Enter"&&!i.target.closest("button"))return ih();Qe==="running"&&(i.code==="Tab"||i.code==="Enter"&&i.target.closest("button")||(i.preventDefault(),i.code==="Escape"||i.code==="KeyP"?sh():i.code==="KeyC"?vp():i.code==="KeyB"&&!St.free?St.togglePit():lr.add(i.code)))}});window.addEventListener("keyup",i=>lr.delete(i.code));window.addEventListener("blur",()=>{uo(),hf(),sh()});document.addEventListener("visibilitychange",()=>{document.hidden&&sh()});document.querySelectorAll("[data-key]").forEach(i=>{i.onpointerdown=t=>{t.preventDefault(),i.setPointerCapture(t.pointerId),Da.set(t.pointerId,i.dataset.key),i.classList.add("pressed")},i.onpointerup=i.onpointercancel=i.onlostpointercapture=t=>{Da.delete(t.pointerId),i.classList.remove("pressed")},i.oncontextmenu=t=>t.preventDefault()});ot("pit").onclick=()=>St.togglePit();ot("exitFly").onclick=ho;ot("boost").onclick=()=>ot("boost").setAttribute("aria-pressed",ot("boost").getAttribute("aria-pressed")!=="true");for(let i of Ii)ot("jump").add(new Option("T"+i.n+" \xB7 "+i.name,i.n));ot("jump").onchange=()=>{St.jump(ot("jump").value),ot("jump").value="",ot("jump").blur()};var or={x:0,y:0},Ts=null;function hf(){or.x=or.y=0,Ts=null,ot("stick").firstElementChild.style.transform=""}ot("stick").onpointerdown=i=>{ot("stick").setPointerCapture(i.pointerId),ot("stick").onpointermove(i)};ot("stick").onpointermove=i=>{if(!ot("stick").hasPointerCapture(i.pointerId))return;let t=ot("stick").getBoundingClientRect(),e=i.clientX-t.left-t.width/2,n=i.clientY-t.top-t.height/2,s=Math.max(34,Math.hypot(e,n));or.x=e/s,or.y=n/s,ot("stick").firstElementChild.style.transform="translate("+or.x*34+"px,"+or.y*34+"px)"};ot("stick").onlostpointercapture=hf;ot("flight").onpointerdown=i=>{i.target.closest("button,select,#stick,.flightPanel")||(ot("jump").blur(),ot("flight").setPointerCapture(i.pointerId),Ts=i)};ot("flight").onpointermove=i=>{if(Ts?.pointerId!==i.pointerId)return;let t=2.35/Math.max(460,Math.min(innerWidth,innerHeight));St.look((i.clientX-Ts.clientX)*t,(i.clientY-Ts.clientY)*t),Ts=i};ot("flight").onlostpointercapture=i=>{Ts?.pointerId===i.pointerId&&(Ts=null)};function Sp(i){let t=new Set([...lr,...Da.values()]);St.update(i,t,or,ot("boost").getAttribute("aria-pressed")==="true");let[e,n]=v0(St.position);ot("pointer").setAttribute("transform","translate("+e+","+n+") rotate("+-St.yaw*180/Math.PI+")"),ot("altitude").textContent=Math.round(St.altitude*3.28084)+" ft AGL",th(St,!1,i)}pp(Wn);requestAnimationFrame(bp);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
