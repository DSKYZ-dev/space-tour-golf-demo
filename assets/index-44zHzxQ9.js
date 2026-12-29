const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./main-C9AC_Ywb.js","./main-Dgk229au.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Zd="modulepreload",Kd=function(s,e){return new URL(s,e).href},Tc={},jd=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");i=c(t.map(h=>{if(h=Kd(h,n),h in Tc)return;Tc[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(n)for(let p=o.length-1;p>=0;p--){const _=o[p];if(_.href===h&&(!u||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":Zd,u||(d.as="script"),d.crossOrigin="",d.href=h,l&&d.setAttribute("nonce",l),document.head.appendChild(d),u)return new Promise((p,_)=>{d.addEventListener("load",p),d.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const Hl="180",Jd=0,Ec=1,Qd=2,vu=1,ef=2,Xn=3,Qn=0,sn=1,gn=2,vi=0,vs=1,Ac=2,Rc=3,Cc=4,tf=5,Ui=100,nf=101,sf=102,rf=103,of=104,af=200,lf=201,cf=202,hf=203,Fa=204,ka=205,uf=206,df=207,ff=208,pf=209,mf=210,gf=211,_f=212,vf=213,yf=214,Oa=0,Ba=1,za=2,Ms=3,Ha=4,Va=5,Ga=6,Wa=7,Io=0,xf=1,Mf=2,yi=0,bf=1,wf=2,Sf=3,yu=4,Tf=5,Ef=6,Af=7,Lc="attached",Rf="detached",xu=300,bs=301,ws=302,Xa=303,$a=304,Do=306,Nn=1e3,gi=1001,yo=1002,Zt=1003,Mu=1004,$s=1005,nn=1006,co=1007,Pn=1008,Tn=1009,bu=1010,wu=1011,nr=1012,Vl=1013,Oi=1014,Sn=1015,mr=1016,Gl=1017,Wl=1018,ir=1020,Su=35902,Tu=35899,Eu=1021,Au=1022,cn=1023,sr=1026,rr=1027,Xl=1028,$l=1029,Ru=1030,ql=1031,Yl=1033,ho=33776,uo=33777,fo=33778,po=33779,qa=35840,Ya=35841,Za=35842,Ka=35843,ja=36196,Ja=37492,Qa=37496,el=37808,tl=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,ll=37816,cl=37817,hl=37818,ul=37819,dl=37820,fl=37821,pl=36492,ml=36494,gl=36495,_l=36283,vl=36284,yl=36285,xl=36286,Ml=2200,bl=2201,Cf=2202,or=2300,ar=2301,Ho=2302,ms=2400,gs=2401,xo=2402,Zl=2500,Lf=2501,Pf=0,Cu=1,wl=2,If=3200,Df=3201,No=0,Nf=1,qn="",zt="srgb",Kt="srgb-linear",Mo="linear",_t="srgb",Xi=7680,Pc=519,Uf=512,Ff=513,kf=514,Lu=515,Of=516,Bf=517,zf=518,Hf=519,Sl=35044,Ux=35048,Ic="300 es",In=2e3,bo=2001;class Gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Dc=1234567;const Ks=Math.PI/180,Ss=180/Math.PI;function vn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[s&255]+Ht[s>>8&255]+Ht[s>>16&255]+Ht[s>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function et(s,e,t){return Math.max(e,Math.min(t,s))}function Kl(s,e){return(s%e+e)%e}function Vf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Gf(s,e,t){return s!==e?(t-s)/(e-s):0}function js(s,e,t){return(1-t)*s+t*e}function Wf(s,e,t,n){return js(s,e,1-Math.exp(-t*n))}function Xf(s,e=1){return e-Math.abs(Kl(s,e*2)-e)}function $f(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function qf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Yf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Zf(s,e){return s+Math.random()*(e-s)}function Kf(s){return s*(.5-Math.random())}function jf(s){s!==void 0&&(Dc=s);let e=Dc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jf(s){return s*Ks}function Qf(s){return s*Ss}function e0(s){return(s&s-1)===0&&s!==0}function t0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function n0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function i0(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function wn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Pu={DEG2RAD:Ks,RAD2DEG:Ss,generateUUID:vn,clamp:et,euclideanModulo:Kl,mapLinear:Vf,inverseLerp:Gf,lerp:js,damp:Wf,pingpong:Xf,smoothstep:$f,smootherstep:qf,randInt:Yf,randFloat:Zf,randFloatSpread:Kf,seededRandom:jf,degToRad:Jf,radToDeg:Qf,isPowerOfTwo:e0,ceilPowerOfTwo:t0,floorPowerOfTwo:n0,setQuaternionFromProperEuler:i0,normalize:mt,denormalize:wn};class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class It{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==p){let g=1-a;const m=l*f+c*d+h*p+u*_,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const S=Math.sqrt(x),A=Math.atan2(S,m*y);g=Math.sin(g*A)/S,a=Math.sin(a*A)/S}const v=a*y;if(l=l*g+f*v,c=c*g+d*v,h=h*g+p*v,u=u*g+_*v,g===1-a){const S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vo.copy(this).projectOnVector(e),this.sub(Vo)}reflect(e){return this.sub(Vo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vo=new R,Nc=new It;class je{constructor(e,t,n,i,r,o,a,l,c){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=i[0],g=i[3],m=i[6],y=i[1],x=i[4],v=i[7],S=i[2],A=i[5],L=i[8];return r[0]=o*_+a*y+l*S,r[3]=o*g+a*x+l*A,r[6]=o*m+a*v+l*L,r[1]=c*_+h*y+u*S,r[4]=c*g+h*x+u*A,r[7]=c*m+h*v+u*L,r[2]=f*_+d*y+p*S,r[5]=f*g+d*x+p*A,r[8]=f*m+d*v+p*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Go.makeScale(e,t)),this}rotate(e){return this.premultiply(Go.makeRotation(-e)),this}translate(e,t){return this.premultiply(Go.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Go=new je;function Iu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function s0(){const s=lr("canvas");return s.style.display="block",s}const Uc={};function cr(s){s in Uc||(Uc[s]=!0,console.warn(s))}function r0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Fc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o0(){const s={enabled:!0,workingColorSpace:Kt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(i.r=jn(i.r),i.g=jn(i.g),i.b=jn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?Mo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Kt]:{primaries:e,whitePoint:n,transfer:Mo,toXYZ:Fc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Fc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),s}const lt=o0();function jn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let $i;class a0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=lr("canvas")),$i.width=e.width,$i.height=e.height;const i=$i.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=lr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let l0=0;class jl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=vn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Wo(i[o].image)):r.push(Wo(i[o]))}else r=Wo(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Wo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?a0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let c0=0;const Xo=new R;class Ut extends Gi{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=gi,i=gi,r=nn,o=Pn,a=cn,l=Tn,c=Ut.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=vn(),this.name="",this.source=new jl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xo).x}get height(){return this.source.getSize(Xo).y}get depth(){return this.source.getSize(Xo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nn:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nn:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=xu;Ut.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,n=0,i=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,v=(d+1)/2,S=(m+1)/2,A=(h+f)/4,L=(u+_)/4,P=(p+g)/4;return x>v&&x>S?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=A/n,r=L/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=A/i,r=P/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=L/r,i=P/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class h0 extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new Ut(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new jl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bi extends h0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Du extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class u0 extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Un{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ds),Sr.subVectors(this.max,Ds),qi.subVectors(e.a,Ds),Yi.subVectors(e.b,Ds),Zi.subVectors(e.c,Ds),ei.subVectors(Yi,qi),ti.subVectors(Zi,Yi),Si.subVectors(qi,Zi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-Si.z,Si.y,ei.z,0,-ei.x,ti.z,0,-ti.x,Si.z,0,-Si.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-Si.y,Si.x,0];return!$o(t,qi,Yi,Zi,Sr)||(t=[1,0,0,0,1,0,0,0,1],!$o(t,qi,Yi,Zi,Sr))?!1:(Tr.crossVectors(ei,ti),t=[Tr.x,Tr.y,Tr.z],$o(t,qi,Yi,Zi,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bn=[new R,new R,new R,new R,new R,new R,new R,new R],xn=new R,wr=new Un,qi=new R,Yi=new R,Zi=new R,ei=new R,ti=new R,Si=new R,Ds=new R,Sr=new R,Tr=new R,Ti=new R;function $o(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ti.fromArray(s,r);const a=i.x*Math.abs(Ti.x)+i.y*Math.abs(Ti.y)+i.z*Math.abs(Ti.z),l=e.dot(Ti),c=t.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const d0=new Un,Ns=new R,qo=new R;class Fn{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):d0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);const t=Ns.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ns,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(qo)),this.expandByPoint(Ns.copy(e.center).sub(qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const zn=new R,Yo=new R,Er=new R,ni=new R,Zo=new R,Ar=new R,Ko=new R;class gr{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yo.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(Yo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Er),a=ni.dot(this.direction),l=-ni.dot(Er),c=ni.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Yo).addScaledVector(Er,f),d}intersectSphere(e,t){zn.subVectors(e.center,this.origin);const n=zn.dot(this.direction),i=zn.dot(zn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,i,r){Zo.subVectors(t,e),Ar.subVectors(n,e),Ko.crossVectors(Zo,Ar);let o=this.direction.dot(Ko),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,e);const l=a*this.direction.dot(Ar.crossVectors(ni,Ar));if(l<0)return null;const c=a*this.direction.dot(Zo.cross(ni));if(c<0||l+c>o)return null;const h=-a*ni.dot(Ko);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,p,_,g){Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,p,_,g)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,p,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),o=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,p=c*h,_=c*u;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,p=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-_*u}else if(e.order==="XZY"){const f=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f0,e,p0)}lookAt(e,t,n){const i=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),ii.crossVectors(n,an),ii.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ii.crossVectors(n,an)),ii.normalize(),Rr.crossVectors(an,ii),i[0]=ii.x,i[4]=Rr.x,i[8]=an.x,i[1]=ii.y,i[5]=Rr.y,i[9]=an.y,i[2]=ii.z,i[6]=Rr.z,i[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],y=n[3],x=n[7],v=n[11],S=n[15],A=i[0],L=i[4],P=i[8],b=i[12],w=i[1],N=i[5],B=i[9],X=i[13],G=i[2],K=i[6],Y=i[10],ce=i[14],F=i[3],_e=i[7],we=i[11],Ce=i[15];return r[0]=o*A+a*w+l*G+c*F,r[4]=o*L+a*N+l*K+c*_e,r[8]=o*P+a*B+l*Y+c*we,r[12]=o*b+a*X+l*ce+c*Ce,r[1]=h*A+u*w+f*G+d*F,r[5]=h*L+u*N+f*K+d*_e,r[9]=h*P+u*B+f*Y+d*we,r[13]=h*b+u*X+f*ce+d*Ce,r[2]=p*A+_*w+g*G+m*F,r[6]=p*L+_*N+g*K+m*_e,r[10]=p*P+_*B+g*Y+m*we,r[14]=p*b+_*X+g*ce+m*Ce,r[3]=y*A+x*w+v*G+S*F,r[7]=y*L+x*N+v*K+S*_e,r[11]=y*P+x*B+v*Y+S*we,r[15]=y*b+x*X+v*ce+S*Ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+_*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],_=e[13],g=e[14],m=e[15],y=u*g*c-_*f*c+_*l*d-a*g*d-u*l*m+a*f*m,x=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,v=h*_*c-p*u*c+p*a*d-o*_*d-h*a*m+o*u*m,S=p*u*l-h*_*l-p*a*f+o*_*f+h*a*g-o*u*g,A=t*y+n*x+i*v+r*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/A;return e[0]=y*L,e[1]=(_*f*r-u*g*r-_*i*d+n*g*d+u*i*m-n*f*m)*L,e[2]=(a*g*r-_*l*r+_*i*c-n*g*c-a*i*m+n*l*m)*L,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*L,e[4]=x*L,e[5]=(h*g*r-p*f*r+p*i*d-t*g*d-h*i*m+t*f*m)*L,e[6]=(p*l*r-o*g*r-p*i*c+t*g*c+o*i*m-t*l*m)*L,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*L,e[8]=v*L,e[9]=(p*u*r-h*_*r-p*n*d+t*_*d+h*n*m-t*u*m)*L,e[10]=(o*_*r-p*a*r+p*n*c-t*_*c-o*n*m+t*a*m)*L,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*L,e[12]=S*L,e[13]=(h*_*i-p*u*i+p*n*f-t*_*f-h*n*g+t*u*g)*L,e[14]=(p*a*i-o*_*i-p*n*l+t*_*l+o*n*g-t*a*g)*L,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*L,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,_=o*h,g=o*u,m=a*u,y=l*c,x=l*h,v=l*u,S=n.x,A=n.y,L=n.z;return i[0]=(1-(_+m))*S,i[1]=(d+v)*S,i[2]=(p-x)*S,i[3]=0,i[4]=(d-v)*A,i[5]=(1-(f+m))*A,i[6]=(g+y)*A,i[7]=0,i[8]=(p+x)*L,i[9]=(g-y)*L,i[10]=(1-(f+_))*L,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ki.set(i[0],i[1],i[2]).length();const o=Ki.set(i[4],i[5],i[6]).length(),a=Ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Mn.copy(this);const c=1/r,h=1/o,u=1/a;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=In,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===In)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===bo)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=In,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===In)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===bo)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ki=new R,Mn=new Xe,f0=new R(0,0,0),p0=new R(1,1,1),ii=new R,Rr=new R,an=new R,Oc=new Xe,Bc=new It;class un{constructor(e=0,t=0,n=0,i=un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class Jl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let m0=0;const zc=new R,ji=new It,Hn=new Xe,Cr=new R,Us=new R,g0=new R,_0=new It,Hc=new R(1,0,0),Vc=new R(0,1,0),Gc=new R(0,0,1),Wc={type:"added"},v0={type:"removed"},Ji={type:"childadded",child:null},jo={type:"childremoved",child:null};class Mt extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new R,t=new un,n=new It,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new je}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(Gc,e)}translateOnAxis(e,t){return zc.copy(e).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(Gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Us,Cr,this.up):Hn.lookAt(Cr,Us,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),ji.setFromRotationMatrix(Hn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v0),jo.child=e,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,g0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,_0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Mt.DEFAULT_UP=new R(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new R,Vn=new R,Jo=new R,Gn=new R,Qi=new R,es=new R,Xc=new R,Qo=new R,ea=new R,ta=new R,na=new ut,ia=new ut,sa=new ut;class _n{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bn.subVectors(e,t),i.cross(bn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){bn.subVectors(i,t),Vn.subVectors(n,t),Jo.subVectors(e,t);const o=bn.dot(bn),a=bn.dot(Vn),l=bn.dot(Jo),c=Vn.dot(Vn),h=Vn.dot(Jo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return na.setScalar(0),ia.setScalar(0),sa.setScalar(0),na.fromBufferAttribute(e,t),ia.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(na,r.x),o.addScaledVector(ia,r.y),o.addScaledVector(sa,r.z),o}static isFrontFacing(e,t,n,i){return bn.subVectors(n,t),Vn.subVectors(e,t),bn.cross(Vn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),bn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return _n.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return _n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Qi.subVectors(i,n),es.subVectors(r,n),Qo.subVectors(e,n);const l=Qi.dot(Qo),c=es.dot(Qo);if(l<=0&&c<=0)return t.copy(n);ea.subVectors(e,i);const h=Qi.dot(ea),u=es.dot(ea);if(h>=0&&u<=h)return t.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Qi,o);ta.subVectors(e,r);const d=Qi.dot(ta),p=es.dot(ta);if(p>=0&&d<=p)return t.copy(r);const _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(es,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Xc.subVectors(r,i),a=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(Xc,a);const m=1/(g+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(Qi,o).addScaledVector(es,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function ra(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Re{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=Kl(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ra(o,r,e+1/3),this.g=ra(o,r,e),this.b=ra(o,r,e-1/3)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const n=Nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return lt.workingToColorSpace(Vt.copy(this),e),Math.round(et(Vt.r*255,0,255))*65536+Math.round(et(Vt.g*255,0,255))*256+Math.round(et(Vt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Vt.copy(this),t);const n=Vt.r,i=Vt.g,r=Vt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=zt){lt.workingToColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,i=Vt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Lr);const n=js(si.h,Lr.h,t),i=js(si.s,Lr.s,t),r=js(si.l,Lr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Re;Re.NAMES=Nu;let y0=0;class hn extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=vs,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=ka,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class _i extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lt=new R,Pr=new he;let x0=0;class Ft{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sl,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sl&&(e.usage=this.usage),e}}class Uu extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Fu extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class We extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}}let M0=0;const pn=new Xe,oa=new Mt,ts=new R,ln=new Un,Fs=new Un,Bt=new R;class yt extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Iu(e)?Fu:Uu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return oa.lookAt(e),oa.updateMatrix(),this.applyMatrix4(oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(ln.min,Fs.min),ln.expandByPoint(Bt),Bt.addVectors(ln.max,Fs.max),ln.expandByPoint(Bt)):(ln.expandByPoint(Fs.min),ln.expandByPoint(Fs.max))}ln.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bt.fromBufferAttribute(a,c),l&&(ts.fromBufferAttribute(e,c),Bt.add(ts)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new R,l[P]=new R;const c=new R,h=new R,u=new R,f=new he,d=new he,p=new he,_=new R,g=new R;function m(P,b,w){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,w),h.sub(c),u.sub(c),d.sub(f),p.sub(f);const N=1/(d.x*p.y-p.x*d.y);isFinite(N)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(N),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(N),a[P].add(_),a[b].add(_),a[w].add(_),l[P].add(g),l[b].add(g),l[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,b=y.length;P<b;++P){const w=y[P],N=w.start,B=w.count;for(let X=N,G=N+B;X<G;X+=3)m(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const x=new R,v=new R,S=new R,A=new R;function L(P){S.fromBufferAttribute(i,P),A.copy(S);const b=a[P];x.copy(b),x.sub(S.multiplyScalar(S.dot(b))).normalize(),v.crossVectors(A,b);const N=v.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,N)}for(let P=0,b=y.length;P<b;++P){const w=y[P],N=w.start,B=w.count;for(let X=N,G=N+B;X<G;X+=3)L(e.getX(X+0)),L(e.getX(X+1)),L(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Ft(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $c=new Xe,Ei=new gr,Ir=new Fn,qc=new R,Dr=new R,Nr=new R,Ur=new R,aa=new R,Fr=new R,Yc=new R,kr=new R;class tt extends Mt{constructor(e=new yt,t=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(aa.fromBufferAttribute(u,e),o?Fr.addScaledVector(aa,h):Fr.addScaledVector(aa.sub(t),h))}t.add(Fr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(Ir.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Ir,qc)===null||Ei.origin.distanceToSquared(qc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Ei.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,S=x;v<S;v+=3){const A=a.getX(v),L=a.getX(v+1),P=a.getX(v+2);i=Or(this,m,e,n,c,h,u,A,L,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const y=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);i=Or(this,o,e,n,c,h,u,y,x,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,S=x;v<S;v+=3){const A=v,L=v+1,P=v+2;i=Or(this,m,e,n,c,h,u,A,L,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const y=g,x=g+1,v=g+2;i=Or(this,o,e,n,c,h,u,y,x,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function b0(s,e,t,n,i,r,o,a){let l;if(e.side===sn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Qn,a),l===null)return null;kr.copy(a),kr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(kr);return c<t.near||c>t.far?null:{distance:c,point:kr.clone(),object:s}}function Or(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Dr),s.getVertexPosition(l,Nr),s.getVertexPosition(c,Ur);const h=b0(s,e,t,n,Dr,Nr,Ur,Yc);if(h){const u=new R;_n.getBarycoord(Yc,Dr,Nr,Ur,u),i&&(h.uv=_n.getInterpolatedAttribute(i,a,l,c,u,new he)),r&&(h.uv1=_n.getInterpolatedAttribute(r,a,l,c,u,new he)),o&&(h.normal=_n.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new R,materialIndex:0};_n.getNormal(Dr,Nr,Ur,f.normal),h.face=f,h.barycoord=u}return h}class Be extends yt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function p(_,g,m,y,x,v,S,A,L,P,b){const w=v/L,N=S/P,B=v/2,X=S/2,G=A/2,K=L+1,Y=P+1;let ce=0,F=0;const _e=new R;for(let we=0;we<Y;we++){const Ce=we*N-X;for(let te=0;te<K;te++){const ye=te*w-B;_e[_]=ye*y,_e[g]=Ce*x,_e[m]=G,c.push(_e.x,_e.y,_e.z),_e[_]=0,_e[g]=0,_e[m]=A>0?1:-1,h.push(_e.x,_e.y,_e.z),u.push(te/L),u.push(1-we/P),ce+=1}}for(let we=0;we<P;we++)for(let Ce=0;Ce<L;Ce++){const te=f+Ce+K*we,ye=f+Ce+K*(we+1),$e=f+(Ce+1)+K*(we+1),He=f+(Ce+1)+K*we;l.push(te,ye,He),l.push(ye,$e,He),F+=6}a.addGroup(d,F,b),d+=F,f+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Be(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ts(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function qt(s){const e={};for(let t=0;t<s.length;t++){const n=Ts(s[t]);for(const i in n)e[i]=n[i]}return e}function w0(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ku(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const S0={clone:Ts,merge:qt};var T0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xi extends hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T0,this.fragmentShader=E0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=w0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ou extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new R,Zc=new he,Kc=new he;class Yt extends Ou{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Zc,Kc),t.subVectors(Kc,Zc)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ns=-90,is=1;class A0 extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Yt(ns,is,e,t);i.layers=this.layers,this.add(i);const r=new Yt(ns,is,e,t);r.layers=this.layers,this.add(r);const o=new Yt(ns,is,e,t);o.layers=this.layers,this.add(o);const a=new Yt(ns,is,e,t);a.layers=this.layers,this.add(a);const l=new Yt(ns,is,e,t);l.layers=this.layers,this.add(l);const c=new Yt(ns,is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Bu extends Ut{constructor(e=[],t=bs,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class R0 extends Bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Bu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Be(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:vi});r.uniforms.tEquirect.value=t;const o=new tt(i,r),a=t.minFilter;return t.minFilter===Pn&&(t.minFilter=nn),new A0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class wt extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C0={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class zu{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new zu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class L0 extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Hu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sl,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xt=new R;class hr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new hr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Vu extends hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ss;const ks=new R,rs=new R,os=new R,as=new he,Os=new he,Gu=new Xe,Br=new R,Bs=new R,zr=new R,jc=new he,ca=new he,Jc=new he;class P0 extends Mt{constructor(e=new Vu){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new yt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hu(t,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new hr(n,3,0,!1)),ss.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=ss,this.material=e,this.center=new he(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),Gu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-os.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Hr(Br.set(-.5,-.5,0),os,o,rs,i,r),Hr(Bs.set(.5,-.5,0),os,o,rs,i,r),Hr(zr.set(.5,.5,0),os,o,rs,i,r),jc.set(0,0),ca.set(1,0),Jc.set(1,1);let a=e.ray.intersectTriangle(Br,Bs,zr,!1,ks);if(a===null&&(Hr(Bs.set(-.5,.5,0),os,o,rs,i,r),ca.set(0,1),a=e.ray.intersectTriangle(Br,zr,Bs,!1,ks),a===null))return;const l=e.ray.origin.distanceTo(ks);l<e.near||l>e.far||t.push({distance:l,point:ks.clone(),uv:_n.getInterpolation(ks,Br,Bs,zr,jc,ca,Jc,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Hr(s,e,t,n,i,r){as.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Os.x=r*as.x-i*as.y,Os.y=i*as.x+r*as.y):Os.copy(as),s.copy(e),s.x+=Os.x,s.y+=Os.y,s.applyMatrix4(Gu)}const Qc=new R,eh=new ut,th=new ut,I0=new R,nh=new Xe,Vr=new R,ha=new Fn,ih=new Xe,ua=new gr;class D0 extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lc,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vr),this.boundingBox.expandByPoint(Vr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vr),this.boundingSphere.expandByPoint(Vr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(i),e.ray.intersectsSphere(ha)!==!1&&(ih.copy(i).invert(),ua.copy(e.ray).applyMatrix4(ih),!(this.boundingBox!==null&&ua.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ua)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;eh.fromBufferAttribute(i.attributes.skinIndex,e),th.fromBufferAttribute(i.attributes.skinWeight,e),Qc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=th.getComponent(r);if(o!==0){const a=eh.getComponent(r);nh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(I0.copy(Qc).applyMatrix4(nh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Wu extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ql extends Ut{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Zt,h=Zt,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const sh=new Xe,N0=new Xe;class Uo{constructor(e=[],t=[]){this.uuid=vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:N0;sh.multiplyMatrices(a,t[r]),sh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Uo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ql(t,e,e,cn,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Wu),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Tl extends Ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ls=new Xe,rh=new Xe,Gr=[],oh=new Un,U0=new Xe,zs=new tt,Hs=new Fn;class F0 extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,U0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),oh.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(oh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),Hs.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),e.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ls),rh.multiplyMatrices(n,ls),zs.matrixWorld=rh,zs.raycast(e,Gr);for(let o=0,a=Gr.length;o<a;o++){const l=Gr[o];l.instanceId=r,l.object=this,t.push(l)}Gr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Tl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ql(new Float32Array(i*this.count),i,this.count,Xl,Sn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const da=new R,k0=new R,O0=new je;class Di{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=da.subVectors(n,t).cross(k0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(da),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||O0.getNormalMatrix(e),i=this.coplanarPoint(da).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new Fn,B0=new he(.5,.5),Wr=new R;class ec{constructor(e=new Di,t=new Di,n=new Di,i=new Di,r=new Di,o=new Di){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],y=r[12],x=r[13],v=r[14],S=r[15];if(i[0].setComponents(c-o,d-h,m-p,S-y).normalize(),i[1].setComponents(c+o,d+h,m+p,S+y).normalize(),i[2].setComponents(c+a,d+u,m+_,S+x).normalize(),i[3].setComponents(c-a,d-u,m-_,S-x).normalize(),n)i[4].setComponents(l,f,g,v).normalize(),i[5].setComponents(c-l,d-f,m-g,S-v).normalize();else if(i[4].setComponents(c-l,d-f,m-g,S-v).normalize(),t===In)i[5].setComponents(c+l,d+f,m+g,S+v).normalize();else if(t===bo)i[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);const t=B0.distanceTo(e.center);return Ai.radius=.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Wr.x=i.normal.x>0?e.max.x:e.min.x,Wr.y=i.normal.y>0?e.max.y:e.min.y,Wr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fo extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const wo=new R,So=new R,ah=new Xe,Vs=new gr,Xr=new Fn,fa=new R,lh=new R;class tc extends Mt{constructor(e=new yt,t=new Fo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)wo.fromBufferAttribute(t,i-1),So.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=wo.distanceTo(So);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Xr.radius+=r,e.ray.intersectsSphere(Xr)===!1)return;ah.copy(i).invert(),Vs.copy(e.ray).applyMatrix4(ah);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){const m=h.getX(_),y=h.getX(_+1),x=$r(this,e,Vs,l,m,y,_);x&&t.push(x)}if(this.isLineLoop){const _=h.getX(p-1),g=h.getX(d),m=$r(this,e,Vs,l,_,g,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){const m=$r(this,e,Vs,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=$r(this,e,Vs,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $r(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(wo.fromBufferAttribute(a,i),So.fromBufferAttribute(a,r),t.distanceSqToSegment(wo,So,fa,lh)>n)return;fa.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(fa);if(!(c<e.near||c>e.far))return{distance:c,point:lh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const ch=new R,hh=new R;class Xu extends tc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ch.fromBufferAttribute(t,i),hh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ch.distanceTo(hh);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class z0 extends tc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class $u extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const uh=new Xe,El=new gr,qr=new Fn,Yr=new R;class H0 extends Mt{constructor(e=new yt,t=new $u){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;uh.copy(i).invert(),El.copy(e.ray).applyMatrix4(uh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const g=c.getX(p);Yr.fromBufferAttribute(u,g),dh(Yr,g,l,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++)Yr.fromBufferAttribute(u,p),dh(Yr,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function dh(s,e,t,n,i,r,o){const a=El.distanceSqToPoint(s);if(a<t){const l=new R;El.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class qu extends Ut{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yu extends Ut{constructor(e,t,n=Oi,i,r,o,a=Zt,l=Zt,c,h=sr,u=1){if(h!==sr&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Zu extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Gt extends yt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,_=i+1,g=new R,m=new R;for(let y=0;y<=p;y++){let x=0,v=0,S=0,A=0;if(y<=n){const b=y/n,w=b*Math.PI/2;v=-h-e*Math.cos(w),S=e*Math.sin(w),A=-e*Math.cos(w),x=b*u}else if(y<=n+r){const b=(y-n)/r;v=-h+b*t,S=e,A=0,x=u+b*f}else{const b=(y-n-r)/n,w=b*Math.PI/2;v=h+e*Math.sin(w),S=e*Math.cos(w),A=e*Math.sin(w),x=u+f+b*u}const L=Math.max(0,Math.min(1,x/d));let P=0;y===0?P=.5/i:y===p&&(P=-.5/i);for(let b=0;b<=i;b++){const w=b/i,N=w*Math.PI*2,B=Math.sin(N),X=Math.cos(N);m.x=-S*X,m.y=v,m.z=S*B,a.push(m.x,m.y,m.z),g.set(-S*X,A,S*B),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+P,L)}if(y>0){const b=(y-1)*_;for(let w=0;w<i;w++){const N=b+w,B=b+w+1,X=y*_+w,G=y*_+w+1;o.push(N,B,X),o.push(B,G,X)}}}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ct extends yt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new R,h=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class rt extends yt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const _=[],g=n/2;let m=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function y(){const v=new R,S=new R;let A=0;const L=(t-e)/n;for(let P=0;P<=r;P++){const b=[],w=P/r,N=w*(t-e)+e;for(let B=0;B<=i;B++){const X=B/i,G=X*l+a,K=Math.sin(G),Y=Math.cos(G);S.x=N*K,S.y=-w*n+g,S.z=N*Y,u.push(S.x,S.y,S.z),v.set(K,L,Y).normalize(),f.push(v.x,v.y,v.z),d.push(X,1-w),b.push(p++)}_.push(b)}for(let P=0;P<i;P++)for(let b=0;b<r;b++){const w=_[b][P],N=_[b+1][P],B=_[b+1][P+1],X=_[b][P+1];(e>0||b!==0)&&(h.push(w,N,X),A+=3),(t>0||b!==r-1)&&(h.push(N,B,X),A+=3)}c.addGroup(m,A,0),m+=A}function x(v){const S=p,A=new he,L=new R;let P=0;const b=v===!0?e:t,w=v===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),p++;const N=p;for(let B=0;B<=i;B++){const G=B/i*l+a,K=Math.cos(G),Y=Math.sin(G);L.x=b*Y,L.y=g*w,L.z=b*K,u.push(L.x,L.y,L.z),f.push(0,w,0),A.x=K*.5+.5,A.y=Y*.5*w+.5,d.push(A.x,A.y),p++}for(let B=0;B<i;B++){const X=S+B,G=N+B;v===!0?h.push(G,G+1,X):h.push(G+1,G,X),P+=3}c.addGroup(m,P,v===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pt extends rt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new pt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _r extends yt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new R,v=new R,S=new R;for(let A=0;A<t.length;A+=3)d(t[A+0],x),d(t[A+1],v),d(t[A+2],S),l(x,v,S,y)}function l(y,x,v,S){const A=S+1,L=[];for(let P=0;P<=A;P++){L[P]=[];const b=y.clone().lerp(v,P/A),w=x.clone().lerp(v,P/A),N=A-P;for(let B=0;B<=N;B++)B===0&&P===A?L[P][B]=b:L[P][B]=b.clone().lerp(w,B/N)}for(let P=0;P<A;P++)for(let b=0;b<2*(A-P)-1;b++){const w=Math.floor(b/2);b%2===0?(f(L[P][w+1]),f(L[P+1][w]),f(L[P][w])):(f(L[P][w+1]),f(L[P+1][w+1]),f(L[P+1][w]))}}function c(y){const x=new R;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const y=new R;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const v=g(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;o.push(v,1-S)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){const x=o[y+0],v=o[y+2],S=o[y+4],A=Math.max(x,v,S),L=Math.min(x,v,S);A>.9&&L<.1&&(x<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,x){const v=y*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function p(){const y=new R,x=new R,v=new R,S=new R,A=new he,L=new he,P=new he;for(let b=0,w=0;b<r.length;b+=9,w+=6){y.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),A.set(o[w+0],o[w+1]),L.set(o[w+2],o[w+3]),P.set(o[w+4],o[w+5]),S.copy(y).add(x).add(v).divideScalar(3);const N=g(S);_(A,w+0,y,N),_(L,w+2,x,N),_(P,w+4,v,N)}}function _(y,x,v,S){S<0&&y.x===1&&(o[x]=y.x-1),v.x===0&&v.z===0&&(o[x]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.vertices,e.indices,e.radius,e.details)}}class Ku extends _r{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ku(e.radius,e.detail)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new he:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new R,i=[],r=[],o=[],a=new R,l=new Xe;for(let d=0;d<=e;d++){const p=d/e;i[d]=this.getTangentAt(p,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(et(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class nc extends kn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class V0 extends nc{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ic(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Zr=new R,pa=new ic,ma=new ic,ga=new ic;class ju extends kn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Zr.subVectors(i[0],i[1]).add(i[0]),c=Zr);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Zr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),pa.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,g),ma.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,g),ga.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(pa.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ma.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ga.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(pa.calc(l),ma.calc(l),ga.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function fh(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function G0(s,e){const t=1-s;return t*t*e}function W0(s,e){return 2*(1-s)*s*e}function X0(s,e){return s*s*e}function Js(s,e,t,n){return G0(s,e)+W0(s,t)+X0(s,n)}function $0(s,e){const t=1-s;return t*t*t*e}function q0(s,e){const t=1-s;return 3*t*t*s*e}function Y0(s,e){return 3*(1-s)*s*s*e}function Z0(s,e){return s*s*s*e}function Qs(s,e,t,n,i){return $0(s,e)+q0(s,t)+Y0(s,n)+Z0(s,i)}class Ju extends kn{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(e,i.x,r.x,o.x,a.x),Qs(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class K0 extends kn{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(e,i.x,r.x,o.x,a.x),Qs(e,i.y,r.y,o.y,a.y),Qs(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qu extends kn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class j0 extends kn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ed extends kn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Js(e,i.x,r.x,o.x),Js(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class td extends kn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Js(e,i.x,r.x,o.x),Js(e,i.y,r.y,o.y),Js(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sc extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(fh(a,l.x,c.x,h.x,u.x),fh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new he().fromArray(i))}return this}}var To=Object.freeze({__proto__:null,ArcCurve:V0,CatmullRomCurve3:ju,CubicBezierCurve:Ju,CubicBezierCurve3:K0,EllipseCurve:nc,LineCurve:Qu,LineCurve3:j0,QuadraticBezierCurve:ed,QuadraticBezierCurve3:td,SplineCurve:sc});class J0 extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new To[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new To[i.type]().fromJSON(i))}return this}}class ph extends J0{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Qu(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new ed(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Ju(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new sc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new nc(e,t,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class rc extends ph{constructor(e){super(e),this.uuid=vn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new ph().fromJSON(i))}return this}}function Q0(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=nd(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=sp(s,e,r,t)),s.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){const d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ur(r,o,t,a,l,c,0),o}function nd(s,e,t,n,i){let r;if(i===mp(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=mh(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=mh(o/n|0,s[o],s[o+1],r);return r&&Es(r,r.next)&&(fr(r),r=r.next),r}function zi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Es(t,t.next)||Et(t.prev,t,t.next)===0)){if(fr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ur(s,e,t,n,i,r,o){if(!s)return;!o&&r&&cp(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?tp(s,n,i,r):ep(s)){e.push(l.i,s.i,c.i),fr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=np(zi(s),e),ur(s,e,t,n,i,r,2)):o===2&&ip(s,e,t,n,i,r):ur(zi(s),e,t,n,i,r,1);break}}}function ep(s){const e=s.prev,t=s,n=s.next;if(Et(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&qs(i,a,r,l,o,c,p.x,p.y)&&Et(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tp(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Et(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),_=Math.max(a,l,c),g=Math.max(h,u,f),m=Al(d,p,e,t,n),y=Al(_,g,e,t,n);let x=s.prevZ,v=s.nextZ;for(;x&&x.z>=m&&v&&v.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&qs(a,h,l,u,c,f,x.x,x.y)&&Et(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&qs(a,h,l,u,c,f,v.x,v.y)&&Et(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&qs(a,h,l,u,c,f,x.x,x.y)&&Et(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&qs(a,h,l,u,c,f,v.x,v.y)&&Et(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function np(s,e){let t=s;do{const n=t.prev,i=t.next.next;!Es(n,i)&&sd(n,t,t.next,i)&&dr(n,i)&&dr(i,n)&&(e.push(n.i,t.i,i.i),fr(t),fr(t.next),t=s=i),t=t.next}while(t!==s);return zi(t)}function ip(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dp(o,a)){let l=rd(o,a);o=zi(o,o.next),l=zi(l,l.next),ur(o,e,t,n,i,r,0),ur(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function sp(s,e,t,n){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=nd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(up(c))}i.sort(rp);for(let r=0;r<i.length;r++)t=op(i[r],t);return t}function rp(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function op(s,e){const t=ap(s,e);if(!t)return e;const n=rd(t,s);return zi(n,n.next),zi(t,t.next)}function ap(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;if(Es(s,t))return t;do{if(Es(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&id(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){const u=Math.abs(i-t.y)/(n-t.x);dr(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&lp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function lp(s,e){return Et(s.prev,s,e.prev)<0&&Et(e.next,s,s.next)<0}function cp(s,e,t,n){let i=s;do i.z===0&&(i.z=Al(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,hp(i)}function hp(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Al(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function up(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function id(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function qs(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&id(s,e,t,n,i,r,o,a)}function dp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!fp(s,e)&&(dr(s,e)&&dr(e,s)&&pp(s,e)&&(Et(s.prev,s,e.prev)||Et(s,e.prev,e))||Es(s,e)&&Et(s.prev,s,s.next)>0&&Et(e.prev,e,e.next)>0)}function Et(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Es(s,e){return s.x===e.x&&s.y===e.y}function sd(s,e,t,n){const i=jr(Et(s,e,t)),r=jr(Et(s,e,n)),o=jr(Et(t,n,s)),a=jr(Et(t,n,e));return!!(i!==r&&o!==a||i===0&&Kr(s,t,e)||r===0&&Kr(s,n,e)||o===0&&Kr(t,s,n)||a===0&&Kr(t,e,n))}function Kr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function jr(s){return s>0?1:s<0?-1:0}function fp(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&sd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function dr(s,e){return Et(s.prev,s,s.next)<0?Et(s,e,s.next)>=0&&Et(s,s.prev,e)>=0:Et(s,e,s.prev)<0||Et(s,s.next,e)<0}function pp(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function rd(s,e){const t=Rl(s.i,s.x,s.y),n=Rl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mh(s,e,t,n){const i=Rl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Rl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mp(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class gp{static triangulate(e,t,n=2){return Q0(e,t,n)}}class Yn{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Yn.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];gh(e),_h(n,e);let o=e.length;t.forEach(gh);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,_h(n,t[l]);const a=gp.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function gh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function _h(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class oc extends yt{constructor(e=new rc([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new We(i,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:_p;let x,v=!1,S,A,L,P;m&&(x=m.getSpacedPoints(h),v=!0,f=!1,S=m.computeFrenetFrames(h,!1),A=new R,L=new R,P=new R),f||(g=0,d=0,p=0,_=0);const b=a.extractPoints(c);let w=b.shape;const N=b.holes;if(!Yn.isClockWise(w)){w=w.reverse();for(let le=0,se=N.length;le<se;le++){const ne=N[le];Yn.isClockWise(ne)&&(N[le]=ne.reverse())}}function X(le){const ne=10000000000000001e-36;let ee=le[0];for(let C=1;C<=le.length;C++){const I=C%le.length,U=le[I],j=U.x-ee.x,me=U.y-ee.y,E=j*j+me*me,M=Math.max(Math.abs(U.x),Math.abs(U.y),Math.abs(ee.x),Math.abs(ee.y)),O=ne*M*M;if(E<=O){le.splice(I,1),C--;continue}ee=U}}X(w),N.forEach(X);const G=N.length,K=w;for(let le=0;le<G;le++){const se=N[le];w=w.concat(se)}function Y(le,se,ne){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(se,ne)}const ce=w.length;function F(le,se,ne){let ee,C,I;const U=le.x-se.x,j=le.y-se.y,me=ne.x-le.x,E=ne.y-le.y,M=U*U+j*j,O=U*E-j*me;if(Math.abs(O)>Number.EPSILON){const W=Math.sqrt(M),Q=Math.sqrt(me*me+E*E),$=se.x-j/W,be=se.y+U/W,ue=ne.x-E/Q,Ee=ne.y+me/Q,Se=((ue-$)*E-(Ee-be)*me)/(U*E-j*me);ee=$+U*Se-le.x,C=be+j*Se-le.y;const oe=ee*ee+C*C;if(oe<=2)return new he(ee,C);I=Math.sqrt(oe/2)}else{let W=!1;U>Number.EPSILON?me>Number.EPSILON&&(W=!0):U<-Number.EPSILON?me<-Number.EPSILON&&(W=!0):Math.sign(j)===Math.sign(E)&&(W=!0),W?(ee=-j,C=U,I=Math.sqrt(M)):(ee=U,C=j,I=Math.sqrt(M/2))}return new he(ee/I,C/I)}const _e=[];for(let le=0,se=K.length,ne=se-1,ee=le+1;le<se;le++,ne++,ee++)ne===se&&(ne=0),ee===se&&(ee=0),_e[le]=F(K[le],K[ne],K[ee]);const we=[];let Ce,te=_e.concat();for(let le=0,se=G;le<se;le++){const ne=N[le];Ce=[];for(let ee=0,C=ne.length,I=C-1,U=ee+1;ee<C;ee++,I++,U++)I===C&&(I=0),U===C&&(U=0),Ce[ee]=F(ne[ee],ne[I],ne[U]);we.push(Ce),te=te.concat(Ce)}let ye;if(g===0)ye=Yn.triangulateShape(K,N);else{const le=[],se=[];for(let ne=0;ne<g;ne++){const ee=ne/g,C=d*Math.cos(ee*Math.PI/2),I=p*Math.sin(ee*Math.PI/2)+_;for(let U=0,j=K.length;U<j;U++){const me=Y(K[U],_e[U],I);Ie(me.x,me.y,-C),ee===0&&le.push(me)}for(let U=0,j=G;U<j;U++){const me=N[U];Ce=we[U];const E=[];for(let M=0,O=me.length;M<O;M++){const W=Y(me[M],Ce[M],I);Ie(W.x,W.y,-C),ee===0&&E.push(W)}ee===0&&se.push(E)}}ye=Yn.triangulateShape(le,se)}const $e=ye.length,He=p+_;for(let le=0;le<ce;le++){const se=f?Y(w[le],te[le],He):w[le];v?(L.copy(S.normals[0]).multiplyScalar(se.x),A.copy(S.binormals[0]).multiplyScalar(se.y),P.copy(x[0]).add(L).add(A),Ie(P.x,P.y,P.z)):Ie(se.x,se.y,0)}for(let le=1;le<=h;le++)for(let se=0;se<ce;se++){const ne=f?Y(w[se],te[se],He):w[se];v?(L.copy(S.normals[le]).multiplyScalar(ne.x),A.copy(S.binormals[le]).multiplyScalar(ne.y),P.copy(x[le]).add(L).add(A),Ie(P.x,P.y,P.z)):Ie(ne.x,ne.y,u/h*le)}for(let le=g-1;le>=0;le--){const se=le/g,ne=d*Math.cos(se*Math.PI/2),ee=p*Math.sin(se*Math.PI/2)+_;for(let C=0,I=K.length;C<I;C++){const U=Y(K[C],_e[C],ee);Ie(U.x,U.y,u+ne)}for(let C=0,I=N.length;C<I;C++){const U=N[C];Ce=we[C];for(let j=0,me=U.length;j<me;j++){const E=Y(U[j],Ce[j],ee);v?Ie(E.x,E.y+x[h-1].y,x[h-1].x+ne):Ie(E.x,E.y,u+ne)}}}J(),re();function J(){const le=i.length/3;if(f){let se=0,ne=ce*se;for(let ee=0;ee<$e;ee++){const C=ye[ee];De(C[2]+ne,C[1]+ne,C[0]+ne)}se=h+g*2,ne=ce*se;for(let ee=0;ee<$e;ee++){const C=ye[ee];De(C[0]+ne,C[1]+ne,C[2]+ne)}}else{for(let se=0;se<$e;se++){const ne=ye[se];De(ne[2],ne[1],ne[0])}for(let se=0;se<$e;se++){const ne=ye[se];De(ne[0]+ce*h,ne[1]+ce*h,ne[2]+ce*h)}}n.addGroup(le,i.length/3-le,0)}function re(){const le=i.length/3;let se=0;Le(K,se),se+=K.length;for(let ne=0,ee=N.length;ne<ee;ne++){const C=N[ne];Le(C,se),se+=C.length}n.addGroup(le,i.length/3-le,1)}function Le(le,se){let ne=le.length;for(;--ne>=0;){const ee=ne;let C=ne-1;C<0&&(C=le.length-1);for(let I=0,U=h+g*2;I<U;I++){const j=ce*I,me=ce*(I+1),E=se+ee+j,M=se+C+j,O=se+C+me,W=se+ee+me;nt(E,M,O,W)}}}function Ie(le,se,ne){l.push(le),l.push(se),l.push(ne)}function De(le,se,ne){ot(le),ot(se),ot(ne);const ee=i.length/3,C=y.generateTopUV(n,i,ee-3,ee-2,ee-1);D(C[0]),D(C[1]),D(C[2])}function nt(le,se,ne,ee){ot(le),ot(se),ot(ee),ot(se),ot(ne),ot(ee);const C=i.length/3,I=y.generateSideWallUV(n,i,C-6,C-3,C-2,C-1);D(I[0]),D(I[1]),D(I[3]),D(I[1]),D(I[2]),D(I[3])}function ot(le){i.push(l[le*3+0]),i.push(l[le*3+1]),i.push(l[le*3+2])}function D(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new To[i.type]().fromJSON(i)),new oc(n,e.options)}}const _p={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new he(r,o),new he(a,l),new he(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-u),new he(f,1-p),new he(_,1-m)]:[new he(a,1-l),new he(h,1-u),new he(d,1-p),new he(g,1-m)]}};function vp(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Eo extends _r{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Eo(e.radius,e.detail)}}class ac extends yt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=et(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,f=new he,d=new R,p=new R,_=new R;let g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let y=0;y<=t;y++){const x=n+y*h*i,v=Math.sin(x),S=Math.cos(x);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*v,u.y=e[A].y,u.z=e[A].x*S,o.push(u.x,u.y,u.z),f.x=y/t,f.y=A/(e.length-1),a.push(f.x,f.y);const L=l[3*A+0]*v,P=l[3*A+1],b=l[3*A+0]*S;c.push(L,P,b)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){const v=x+y*e.length,S=v,A=v+e.length,L=v+e.length+1,P=v+1;r.push(S,A,P),r.push(L,P,A)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ac(e.points,e.segments,e.phiStart,e.phiLength)}}class tn extends _r{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new tn(e.radius,e.detail)}}class vr extends yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],_=[],g=[];for(let m=0;m<h;m++){const y=m*f-o;for(let x=0;x<c;x++){const v=x*u-r;p.push(v,-y,0),_.push(0,0,1),g.push(x/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const x=y+c*m,v=y+c*(m+1),S=y+1+c*(m+1),A=y+1+c*m;d.push(x,v,A),d.push(v,S,A)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vr(e.width,e.height,e.widthSegments,e.heightSegments)}}class od extends yt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=e;const f=(t-e)/i,d=new R,p=new he;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<i;_++){const g=_*(n+1);for(let m=0;m<n;m++){const y=m+g,x=y,v=y+n+1,S=y+n+2,A=y+1;a.push(x,v,A),a.push(v,S,A)}}this.setIndex(a),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new od(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ad extends yt{constructor(e=new rc([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(i,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2));function c(h){const u=i.length/3,f=h.extractPoints(t);let d=f.shape;const p=f.holes;Yn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){const y=p[g];Yn.isClockWise(y)===!0&&(p[g]=y.reverse())}const _=Yn.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){const y=p[g];d=d.concat(y)}for(let g=0,m=d.length;g<m;g++){const y=d[g];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,m=_.length;g<m;g++){const y=_[g],x=y[0]+u,v=y[1]+u,S=y[2]+u;n.push(x,v,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return yp(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new ad(n,e.curveSegments)}}function yp(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class ae extends yt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new R,f=new R,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){const y=[],x=m/n;let v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const A=S/t;u.x=-e*Math.cos(i+A*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+A*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(A+v,1-x),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){const x=h[m][y+1],v=h[m][y],S=h[m+1][y],A=h[m+1][y+1];(m!==0||o>0)&&d.push(x,v,A),(m!==n-1||l<Math.PI)&&d.push(v,S,A)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ae(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qe extends yt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new R,u=new R,f=new R;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const _=p/i*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const _=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,y=(i+1)*d+p;o.push(_,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qe(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ld extends yt{constructor(e=new td(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,l=new R,c=new he;let h=new R;const u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function _(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),y(),m()}function g(x){h=e.getPointAt(x/t,h);const v=o.normals[x],S=o.binormals[x];for(let A=0;A<=i;A++){const L=A/i*Math.PI*2,P=Math.sin(L),b=-Math.cos(L);l.x=b*v.x+P*S.x,l.y=b*v.y+P*S.y,l.z=b*v.z+P*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=t;x++)for(let v=1;v<=i;v++){const S=(i+1)*(x-1)+(v-1),A=(i+1)*x+(v-1),L=(i+1)*x+v,P=(i+1)*(x-1)+v;p.push(S,A,P),p.push(A,L,P)}}function y(){for(let x=0;x<=t;x++)for(let v=0;v<=i;v++)c.x=x/t,c.y=v/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ld(new To[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Pt extends hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class On extends Pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class xp extends hn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Re(16777215),this.specular=new Re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mp extends hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bp extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wp extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Fx extends Fo{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function Jr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Sp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Tp(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function vh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function cd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class yr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ep extends yr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ms,endingEnd:ms}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case gs:r=e,a=2*t-n;break;case xo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gs:o=e,l=2*n-t;break;case xo:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,y=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,x=(-1-d)*g+(1.5+d)*_+.5*p,v=d*g-d*_;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+y*o[c+S]+x*o[l+S]+v*o[u+S];return r}}class hd extends yr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}}class Ap extends yr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class En{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ep(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case ar:t=this.InterpolantFactoryMethodLinear;break;case Ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return ar;case this.InterpolantFactoryMethodSmooth:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Sp(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ho,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const _=t[u+p];if(_!==t[f+p]||_!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ar;class Rs extends En{constructor(e,t,n){super(e,t,n)}}Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=or;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;class ud extends En{constructor(e,t,n,i){super(e,t,n,i)}}ud.prototype.ValueTypeName="color";class As extends En{constructor(e,t,n,i){super(e,t,n,i)}}As.prototype.ValueTypeName="number";class Rp extends yr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)It.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Hi extends En{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Rp(this.times,this.values,this.getValueSize(),e)}}Hi.prototype.ValueTypeName="quaternion";Hi.prototype.InterpolantFactoryMethodSmooth=void 0;class Cs extends En{constructor(e,t,n){super(e,t,n)}}Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=or;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;class Vi extends En{constructor(e,t,n,i){super(e,t,n,i)}}Vi.prototype.ValueTypeName="vector";class Ao{constructor(e="",t=-1,n=[],i=Zl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=vn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Lp(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(En.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=Tp(l);l=vh(l,1,h),c=vh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new As(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,_){if(d.length!==0){const g=[],m=[];cd(d,g,m,p),g.length!==0&&_.push(new u(f,g,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let _=0;_<f[p].morphTargets.length;_++)d[f[p].morphTargets[_]]=-1;for(const _ in d){const g=[],m=[];for(let y=0;y!==f[p].morphTargets.length;++y){const x=f[p];g.push(x.time),m.push(x.morphTarget===_?1:0)}i.push(new As(".morphTargetInfluence["+_+"]",g,m))}l=d.length*o}else{const d=".bones["+t[u].name+"]";n(Vi,d+".position",f,"pos",i),n(Hi,d+".quaternion",f,"rot",i),n(Vi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Cp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return As;case"vector":case"vector2":case"vector3":case"vector4":return Vi;case"color":return ud;case"quaternion":return Hi;case"bool":case"boolean":return Rs;case"string":return Cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Lp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Cp(s.type);if(s.times===void 0){const t=[],n=[];cd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Zn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Pp{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Ip=new Pp;class Ls{constructor(e){this.manager=e!==void 0?e:Ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wn={};class Dp extends Error{constructor(e,t){super(e),this.response=t}}class dd extends Ls{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Zn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Wn[e]!==void 0){Wn[e].push({onLoad:t,onProgress:n,onError:i});return}Wn[e]=[],Wn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Wn[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let _=0;const g=new ReadableStream({start(m){y();function y(){u.read().then(({done:x,value:v})=>{if(x)m.close();else{_+=v.byteLength;const S=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let A=0,L=h.length;A<L;A++){const P=h[A];P.onProgress&&P.onProgress(S)}m.enqueue(v),y()}},x=>{m.error(x)})}}});return new Response(g)}else throw new Dp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Zn.add(`file:${e}`,c);const h=Wn[e];delete Wn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Wn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Wn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const cs=new WeakMap;class Np extends Ls{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Zn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=cs.get(o);u===void 0&&(u=[],cs.set(o,u)),u.push({onLoad:t,onError:i})}return o}const a=lr("img");function l(){h(),t&&t(this);const u=cs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}cs.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),Zn.remove(`image:${e}`);const f=cs.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}cs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Zn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class Up extends Ls{constructor(e){super(e)}load(e,t,n,i){const r=new Ut,o=new Np(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class xr extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Fp extends xr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const _a=new Xe,yh=new R,xh=new R;class lc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ec,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(yh),xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xh),t.updateMatrixWorld(),_a.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class kp extends lc{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ss*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Op extends xr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new kp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Mh=new Xe,Gs=new R,va=new R;class Bp extends lc{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Gs),va.copy(n.position),va.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(va),n.updateMatrixWorld(),i.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Mh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mh,n.coordinateSystem,n.reversedDepth)}}class zp extends xr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Bp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class cc extends Ou{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hp extends lc{constructor(){super(new cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cl extends xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Hp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class kx extends xr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class er{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const ya=new WeakMap;class Vp extends Ls{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Zn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(ya.has(o)===!0)i&&i(ya.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Zn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ya.set(l,c),Zn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Zn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Gp extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Wp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Xp{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){It.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;It.multiplyQuaternionsFlat(e,o,e,t,e,n),It.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const hc="\\[\\]\\.:\\/",$p=new RegExp("["+hc+"]","g"),uc="[^"+hc+"]",qp="[^"+hc.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",uc),Zp=/(WCOD+)?/.source.replace("WCOD",qp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),Jp=new RegExp("^"+Yp+Zp+Kp+jp+"$"),Qp=["material","materials","bones","map"];class em{constructor(e,t,n){const i=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ft{constructor(e,t,n){this.path=t,this.parsedPath=n||ft.parseTrackName(t),this.node=ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ft.Composite(e,t,n):new ft(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($p,"")}static parseTrackName(e){const t=Jp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ft.Composite=em;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class tm{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:ms,endingEnd:ms};for(let c=0;c!==o;++c){const h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=bl,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Lf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Zl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===Cf;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Ml){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=gs,i.endingEnd=gs):(e?i.endingStart=this.zeroSlopeAtStart?gs:ms:i.endingStart=xo,t?i.endingEnd=this.zeroSlopeAtEnd?gs:ms:i.endingEnd=xo)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}}const nm=new Float32Array(1);class fd extends Gi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const f=i[u],d=f.name;let p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}const _=t&&t._propertyBindings[u].binding.parsedPath;p=new Xp(ft.create(n,d,_),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new hd(new Float32Array(2),new Float32Array(2),1,nm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?Ao.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Zl),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new tm(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?Ao.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const bh=new Xe;class Ox{constructor(e,t,n=0,i=1/0){this.ray=new gr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Jl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(e,t=!0,n=[]){return Ll(e,this,n,t),n.sort(wh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ll(e[i],this,n,t);return n.sort(wh),n}}function wh(s,e){return s.distance-e.distance}function Ll(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Ll(r[o],e,t,!0)}}const oi=new R,Qr=new Xe,xa=new Xe;class im extends Xu{constructor(e){const t=pd(e),n=new yt,i=[],r=[];for(let c=0;c<t.length;c++){const h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new We(i,3)),n.setAttribute("color",new We(r,3));const o=new Fo({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;const a=new Re(255),l=new Re(65280);this.setColors(a,l)}updateMatrixWorld(e){const t=this.bones,n=this.geometry,i=n.getAttribute("position");xa.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){const a=t[r];a.parent&&a.parent.isBone&&(Qr.multiplyMatrices(xa,a.matrixWorld),oi.setFromMatrixPosition(Qr),i.setXYZ(o,oi.x,oi.y,oi.z),Qr.multiplyMatrices(xa,a.parent.matrixWorld),oi.setFromMatrixPosition(Qr),i.setXYZ(o+1,oi.x,oi.y,oi.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){const i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function pd(s){const e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...pd(s.children[t]));return e}function Sh(s,e,t,n){const i=sm(n);switch(t){case Eu:return s*e;case Xl:return s*e/i.components*i.byteLength;case $l:return s*e/i.components*i.byteLength;case Ru:return s*e*2/i.components*i.byteLength;case ql:return s*e*2/i.components*i.byteLength;case Au:return s*e*3/i.components*i.byteLength;case cn:return s*e*4/i.components*i.byteLength;case Yl:return s*e*4/i.components*i.byteLength;case ho:case uo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fo:case po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ya:case Ka:return Math.max(s,16)*Math.max(e,8)/4;case qa:case Za:return Math.max(s,8)*Math.max(e,8)/2;case ja:case Ja:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case pl:case ml:case gl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case _l:case vl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case yl:case xl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sm(s){switch(s){case Tn:case bu:return{byteLength:1,components:1};case nr:case wu:case mr:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case Oi:case Vl:case Sn:return{byteLength:4,components:1};case Su:case Tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hl);function md(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function rm(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pm=`#ifdef USE_BATCHING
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
#endif`,mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cm=`#define PI 3.141592653589793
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
} // validated`,Lm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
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
#endif`,sg=`struct PhysicalMaterial {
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
}`,rg=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const r1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o1=`uniform sampler2D t2D;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
}`,f1=`#define DISTANCE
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
}`,p1=`#define DISTANCE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,x1=`uniform vec3 diffuse;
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
}`,M1=`#define LAMBERT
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
}`,b1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,S1=`#define MATCAP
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
}`,T1=`#define NORMAL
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
}`,E1=`#define NORMAL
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
}`,A1=`#define PHONG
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
}`,R1=`#define PHONG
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
}`,C1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,P1=`#define TOON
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
}`,I1=`#define TOON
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
}`,D1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,F1=`uniform vec3 color;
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
}`,k1=`uniform float rotation;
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
}`,O1=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:om,alphahash_pars_fragment:am,alphamap_fragment:lm,alphamap_pars_fragment:cm,alphatest_fragment:hm,alphatest_pars_fragment:um,aomap_fragment:dm,aomap_pars_fragment:fm,batching_pars_vertex:pm,batching_vertex:mm,begin_vertex:gm,beginnormal_vertex:_m,bsdfs:vm,iridescence_fragment:ym,bumpmap_pars_fragment:xm,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Sm,color_fragment:Tm,color_pars_fragment:Em,color_pars_vertex:Am,color_vertex:Rm,common:Cm,cube_uv_reflection_fragment:Lm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Im,displacementmap_vertex:Dm,emissivemap_fragment:Nm,emissivemap_pars_fragment:Um,colorspace_fragment:Fm,colorspace_pars_fragment:km,envmap_fragment:Om,envmap_common_pars_fragment:Bm,envmap_pars_fragment:zm,envmap_pars_vertex:Hm,envmap_physical_pars_fragment:Jm,envmap_vertex:Vm,fog_vertex:Gm,fog_pars_vertex:Wm,fog_fragment:Xm,fog_pars_fragment:$m,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Ym,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:Km,lights_pars_begin:jm,lights_toon_fragment:Qm,lights_toon_pars_fragment:eg,lights_phong_fragment:tg,lights_phong_pars_fragment:ng,lights_physical_fragment:ig,lights_physical_pars_fragment:sg,lights_fragment_begin:rg,lights_fragment_maps:og,lights_fragment_end:ag,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:dg,map_pars_fragment:fg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:_g,morphinstance_vertex:vg,morphcolor_vertex:yg,morphnormal_vertex:xg,morphtarget_pars_vertex:Mg,morphtarget_vertex:bg,normal_fragment_begin:wg,normal_fragment_maps:Sg,normal_pars_fragment:Tg,normal_pars_vertex:Eg,normal_vertex:Ag,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Ig,opaque_fragment:Dg,packing:Ng,premultiplied_alpha_fragment:Ug,project_vertex:Fg,dithering_fragment:kg,dithering_pars_fragment:Og,roughnessmap_fragment:Bg,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Gg,shadowmask_pars_fragment:Wg,skinbase_vertex:Xg,skinning_pars_vertex:$g,skinning_vertex:qg,skinnormal_vertex:Yg,specularmap_fragment:Zg,specularmap_pars_fragment:Kg,tonemapping_fragment:jg,tonemapping_pars_fragment:Jg,transmission_fragment:Qg,transmission_pars_fragment:e1,uv_pars_fragment:t1,uv_pars_vertex:n1,uv_vertex:i1,worldpos_vertex:s1,background_vert:r1,background_frag:o1,backgroundCube_vert:a1,backgroundCube_frag:l1,cube_vert:c1,cube_frag:h1,depth_vert:u1,depth_frag:d1,distanceRGBA_vert:f1,distanceRGBA_frag:p1,equirect_vert:m1,equirect_frag:g1,linedashed_vert:_1,linedashed_frag:v1,meshbasic_vert:y1,meshbasic_frag:x1,meshlambert_vert:M1,meshlambert_frag:b1,meshmatcap_vert:w1,meshmatcap_frag:S1,meshnormal_vert:T1,meshnormal_frag:E1,meshphong_vert:A1,meshphong_frag:R1,meshphysical_vert:C1,meshphysical_frag:L1,meshtoon_vert:P1,meshtoon_frag:I1,points_vert:D1,points_frag:N1,shadow_vert:U1,shadow_frag:F1,sprite_vert:k1,sprite_frag:O1},Te={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Cn={basic:{uniforms:qt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:qt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Re(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:qt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:qt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:qt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Re(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:qt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:qt([Te.points,Te.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:qt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:qt([Te.common,Te.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:qt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:qt([Te.sprite,Te.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:qt([Te.common,Te.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:qt([Te.lights,Te.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Cn.physical={uniforms:qt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const eo={r:0,b:0,g:0},Ri=new un,B1=new Xe;function z1(s,e,t,n,i,r,o){const a=new Re(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1;const S=p(x);S===null?m(a,l):S&&S.isColor&&(m(S,1),v=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,v){const S=p(v);S&&(S.isCubeTexture||S.mapping===Do)?(h===void 0&&(h=new tt(new Be(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:Ts(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ri.copy(v.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(Ri)),h.material.toneMapped=lt.getTransfer(S.colorSpace)!==_t,(u!==S||f!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new tt(new vr(2,2),new xi({name:"BackgroundMaterial",uniforms:Ts(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=lt.getTransfer(S.colorSpace)!==_t,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,v){x.getRGB(eo,ku(s)),n.buffers.color.setClear(eo.r,eo.g,eo.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:_,addToRenderList:g,dispose:y}}function H1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(w,N,B,X,G){let K=!1;const Y=u(X,B,N);r!==Y&&(r=Y,c(r.object)),K=d(w,X,B,G),K&&p(w,X,B,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(w,N,B,X),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,N,B){const X=B.wireframe===!0;let G=n[w.id];G===void 0&&(G={},n[w.id]=G);let K=G[N.id];K===void 0&&(K={},G[N.id]=K);let Y=K[X];return Y===void 0&&(Y=f(l()),K[X]=Y),Y}function f(w){const N=[],B=[],X=[];for(let G=0;G<t;G++)N[G]=0,B[G]=0,X[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:X,object:w,attributes:{},index:null}}function d(w,N,B,X){const G=r.attributes,K=N.attributes;let Y=0;const ce=B.getAttributes();for(const F in ce)if(ce[F].location>=0){const we=G[F];let Ce=K[F];if(Ce===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(Ce=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(Ce=w.instanceColor)),we===void 0||we.attribute!==Ce||Ce&&we.data!==Ce.data)return!0;Y++}return r.attributesNum!==Y||r.index!==X}function p(w,N,B,X){const G={},K=N.attributes;let Y=0;const ce=B.getAttributes();for(const F in ce)if(ce[F].location>=0){let we=K[F];we===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(we=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(we=w.instanceColor));const Ce={};Ce.attribute=we,we&&we.data&&(Ce.data=we.data),G[F]=Ce,Y++}r.attributes=G,r.attributesNum=Y,r.index=X}function _(){const w=r.newAttributes;for(let N=0,B=w.length;N<B;N++)w[N]=0}function g(w){m(w,0)}function m(w,N){const B=r.newAttributes,X=r.enabledAttributes,G=r.attributeDivisors;B[w]=1,X[w]===0&&(s.enableVertexAttribArray(w),X[w]=1),G[w]!==N&&(s.vertexAttribDivisor(w,N),G[w]=N)}function y(){const w=r.newAttributes,N=r.enabledAttributes;for(let B=0,X=N.length;B<X;B++)N[B]!==w[B]&&(s.disableVertexAttribArray(B),N[B]=0)}function x(w,N,B,X,G,K,Y){Y===!0?s.vertexAttribIPointer(w,N,B,G,K):s.vertexAttribPointer(w,N,B,X,G,K)}function v(w,N,B,X){_();const G=X.attributes,K=B.getAttributes(),Y=N.defaultAttributeValues;for(const ce in K){const F=K[ce];if(F.location>=0){let _e=G[ce];if(_e===void 0&&(ce==="instanceMatrix"&&w.instanceMatrix&&(_e=w.instanceMatrix),ce==="instanceColor"&&w.instanceColor&&(_e=w.instanceColor)),_e!==void 0){const we=_e.normalized,Ce=_e.itemSize,te=e.get(_e);if(te===void 0)continue;const ye=te.buffer,$e=te.type,He=te.bytesPerElement,J=$e===s.INT||$e===s.UNSIGNED_INT||_e.gpuType===Vl;if(_e.isInterleavedBufferAttribute){const re=_e.data,Le=re.stride,Ie=_e.offset;if(re.isInstancedInterleavedBuffer){for(let De=0;De<F.locationSize;De++)m(F.location+De,re.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let De=0;De<F.locationSize;De++)g(F.location+De);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let De=0;De<F.locationSize;De++)x(F.location+De,Ce/F.locationSize,$e,we,Le*He,(Ie+Ce/F.locationSize*De)*He,J)}else{if(_e.isInstancedBufferAttribute){for(let re=0;re<F.locationSize;re++)m(F.location+re,_e.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let re=0;re<F.locationSize;re++)g(F.location+re);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let re=0;re<F.locationSize;re++)x(F.location+re,Ce/F.locationSize,$e,we,Ce*He,Ce/F.locationSize*re*He,J)}}else if(Y!==void 0){const we=Y[ce];if(we!==void 0)switch(we.length){case 2:s.vertexAttrib2fv(F.location,we);break;case 3:s.vertexAttrib3fv(F.location,we);break;case 4:s.vertexAttrib4fv(F.location,we);break;default:s.vertexAttrib1fv(F.location,we)}}}}y()}function S(){P();for(const w in n){const N=n[w];for(const B in N){const X=N[B];for(const G in X)h(X[G].object),delete X[G];delete N[B]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;const N=n[w.id];for(const B in N){const X=N[B];for(const G in X)h(X[G].object),delete X[G];delete N[B]}delete n[w.id]}function L(w){for(const N in n){const B=n[N];if(B[w.id]===void 0)continue;const X=B[w.id];for(const G in X)h(X[G].object),delete X[G];delete B[w.id]}}function P(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function V1(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*f[_];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function G1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(L){return!(L!==cn&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const P=L===mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Tn&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Sn&&!P)}function l(L){if(L==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:S,maxSamples:A}}function W1(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Di,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{const y=r?0:n,x=y*4;let v=m.clippingState||null;l.value=v,v=h(p,f,x,d);for(let S=0;S!==x;++S)v[S]=t[S];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const m=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,v=d;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function X1(s){let e=new WeakMap;function t(o,a){return a===Xa?o.mapping=bs:a===$a&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Xa||a===$a)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new R0(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const _s=4,Th=[.125,.215,.35,.446,.526,.582],Fi=20,Ma=new cc,Eh=new Re;let ba=null,wa=0,Sa=0,Ta=!1;const Ni=(1+Math.sqrt(5))/2,hs=1/Ni,Ah=[new R(-Ni,hs,0),new R(Ni,hs,0),new R(-hs,0,Ni),new R(hs,0,Ni),new R(0,Ni,-hs),new R(0,Ni,hs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],$1=new R;class Rh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=$1}=r;ba=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ba,wa,Sa),this._renderer.xr.enabled=Ta,e.scissorTest=!1,to(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ba=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:mr,format:cn,colorSpace:Kt,depthBuffer:!1},i=Ch(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q1(r)),this._blurMaterial=Y1(r,e,t)}return i}_compileMaterial(e){const t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Ma)}_sceneToCubeUV(e,t,n,i,r){const l=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Eh),u.toneMapping=yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new _i({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new tt(new Be,_);let m=!1;const y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,m=!0):(_.color.copy(Eh),m=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const S=this._cubeSize;to(i,v*S,x>2?S:0,S,S),u.setRenderTarget(i),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===bs||e.mapping===ws;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;to(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ma)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ah[(i-r-1)%Ah.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new tt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fi-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):Fi;g>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fi}`);const m=[];let y=0;for(let L=0;L<Fi;++L){const P=L/_,b=Math.exp(-P*P/2);m.push(b),L===0?y+=b:L<g&&(y+=2*b)}for(let L=0;L<m.length;L++)m[L]=m[L]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=p,f.mipInt.value=x-n;const v=this._sizeLods[i],S=3*v*(i>x-_s?i-x+_s:0),A=4*(this._cubeSize-v);to(t,S,A,3*v,2*v),l.setRenderTarget(t),l.render(u,Ma)}}function q1(s){const e=[],t=[],n=[];let i=s;const r=s-_s+1+Th.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-_s?l=Th[o-s+_s-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,_=3,g=2,m=1,y=new Float32Array(_*p*d),x=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let A=0;A<d;A++){const L=A%3*2/3-1,P=A>2?0:-1,b=[L,P,0,L+2/3,P,0,L+2/3,P+1,0,L,P,0,L+2/3,P+1,0,L,P+1,0];y.set(b,_*p*A),x.set(f,g*p*A);const w=[A,A,A,A,A,A];v.set(w,m*p*A)}const S=new yt;S.setAttribute("position",new Ft(y,_)),S.setAttribute("uv",new Ft(x,g)),S.setAttribute("faceIndex",new Ft(v,m)),e.push(S),i>_s&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ch(s,e,t){const n=new Bi(s,e,t);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function to(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Y1(s,e,t){const n=new Float32Array(Fi),i=new R(0,1,0);return new xi({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:dc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Lh(){return new xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Ph(){return new xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}function Z1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Xa||l===$a,h=l===bs||l===ws;if(c||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Rh(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Rh(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function K1(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&cr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function j1(s,e,t,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,p=u.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let x=0,v=y.length;x<v;x+=3){const S=y[x+0],A=y[x+1],L=y[x+2];f.push(S,A,A,L,L,S)}}else if(p!==void 0){const y=p.array;_=p.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const S=x+0,A=x+1,L=x+2;f.push(S,A,A,L,L,S)}}else return;const g=new(Iu(f)?Fu:Uu)(f,1);g.version=_;const m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function J1(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,_){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*_[y];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Q1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function e_(s,e,t){const n=new WeakMap,i=new ut;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let b=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;d===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const A=new Float32Array(v*S*4*u),L=new Du(A,v,S,u);L.type=Sn,L.needsUpdate=!0;const P=x*4;for(let w=0;w<u;w++){const N=g[w],B=m[w],X=y[w],G=v*S*4*w;for(let K=0;K<N.count;K++){const Y=K*P;d===!0&&(i.fromBufferAttribute(N,K),A[G+Y+0]=i.x,A[G+Y+1]=i.y,A[G+Y+2]=i.z,A[G+Y+3]=0),p===!0&&(i.fromBufferAttribute(B,K),A[G+Y+4]=i.x,A[G+Y+5]=i.y,A[G+Y+6]=i.z,A[G+Y+7]=0),_===!0&&(i.fromBufferAttribute(X,K),A[G+Y+8]=i.x,A[G+Y+9]=i.y,A[G+Y+10]=i.z,A[G+Y+11]=X.itemSize===4?i.w:1)}}f={count:u,texture:L,size:new he(v,S)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function t_(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const gd=new Ut,Ih=new Yu(1,1),_d=new Du,vd=new u0,yd=new Bu,Dh=[],Nh=[],Uh=new Float32Array(16),Fh=new Float32Array(9),kh=new Float32Array(4);function Ps(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Dh[i];if(r===void 0&&(r=new Float32Array(i),Dh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function kt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ot(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ko(s,e){let t=Nh[e];t===void 0&&(t=new Int32Array(e),Nh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function n_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function i_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;s.uniform2fv(this.addr,e),Ot(t,e)}}function s_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;s.uniform3fv(this.addr,e),Ot(t,e)}}function r_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;s.uniform4fv(this.addr,e),Ot(t,e)}}function o_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,n))return;kh.set(n),s.uniformMatrix2fv(this.addr,!1,kh),Ot(t,n)}}function a_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,n))return;Fh.set(n),s.uniformMatrix3fv(this.addr,!1,Fh),Ot(t,n)}}function l_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,n))return;Uh.set(n),s.uniformMatrix4fv(this.addr,!1,Uh),Ot(t,n)}}function c_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function h_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;s.uniform2iv(this.addr,e),Ot(t,e)}}function u_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;s.uniform3iv(this.addr,e),Ot(t,e)}}function d_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;s.uniform4iv(this.addr,e),Ot(t,e)}}function f_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function p_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;s.uniform2uiv(this.addr,e),Ot(t,e)}}function m_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;s.uniform3uiv(this.addr,e),Ot(t,e)}}function g_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;s.uniform4uiv(this.addr,e),Ot(t,e)}}function __(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ih.compareFunction=Lu,r=Ih):r=gd,t.setTexture2D(e||r,i)}function v_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||vd,i)}function y_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||yd,i)}function x_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||_d,i)}function M_(s){switch(s){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return d_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return x_}}function b_(s,e){s.uniform1fv(this.addr,e)}function w_(s,e){const t=Ps(e,this.size,2);s.uniform2fv(this.addr,t)}function S_(s,e){const t=Ps(e,this.size,3);s.uniform3fv(this.addr,t)}function T_(s,e){const t=Ps(e,this.size,4);s.uniform4fv(this.addr,t)}function E_(s,e){const t=Ps(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function A_(s,e){const t=Ps(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function R_(s,e){const t=Ps(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function C_(s,e){s.uniform1iv(this.addr,e)}function L_(s,e){s.uniform2iv(this.addr,e)}function P_(s,e){s.uniform3iv(this.addr,e)}function I_(s,e){s.uniform4iv(this.addr,e)}function D_(s,e){s.uniform1uiv(this.addr,e)}function N_(s,e){s.uniform2uiv(this.addr,e)}function U_(s,e){s.uniform3uiv(this.addr,e)}function F_(s,e){s.uniform4uiv(this.addr,e)}function k_(s,e,t){const n=this.cache,i=e.length,r=ko(t,i);kt(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||gd,r[o])}function O_(s,e,t){const n=this.cache,i=e.length,r=ko(t,i);kt(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||vd,r[o])}function B_(s,e,t){const n=this.cache,i=e.length,r=ko(t,i);kt(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||yd,r[o])}function z_(s,e,t){const n=this.cache,i=e.length,r=ko(t,i);kt(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||_d,r[o])}function H_(s){switch(s){case 5126:return b_;case 35664:return w_;case 35665:return S_;case 35666:return T_;case 35674:return E_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return L_;case 35668:case 35672:return P_;case 35669:case 35673:return I_;case 5125:return D_;case 36294:return N_;case 36295:return U_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return z_}}class V_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=M_(t.type)}}class G_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H_(t.type)}}class W_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Ea=/(\w+)(\])?(\[|\.)?/g;function Oh(s,e){s.seq.push(e),s.map[e.id]=e}function X_(s,e,t){const n=s.name,i=n.length;for(Ea.lastIndex=0;;){const r=Ea.exec(n),o=Ea.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Oh(t,c===void 0?new V_(a,s,e):new G_(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new W_(a),Oh(t,u)),t=u}}}class mo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);X_(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Bh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const $_=37297;let q_=0;function Y_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const zh=new je;function Z_(s){lt._getMatrix(zh,lt.workingColorSpace,s);const e=`mat3( ${zh.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case Mo:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Hh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Y_(s.getShaderSource(e),a)}else return r}function K_(s,e){const t=Z_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function j_(s,e){let t;switch(e){case bf:t="Linear";break;case wf:t="Reinhard";break;case Sf:t="Cineon";break;case yu:t="ACESFilmic";break;case Ef:t="AgX";break;case Af:t="Neutral";break;case Tf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const no=new R;function J_(){lt.getLuminanceCoefficients(no);const s=no.x.toFixed(4),e=no.y.toFixed(4),t=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function ev(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tv(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ys(s){return s!==""}function Vh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(s){return s.replace(nv,sv)}const iv=new Map;function sv(s,e){let t=Je[e];if(t===void 0){const n=iv.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pl(t)}const rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(s){return s.replace(rv,ov)}function ov(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function av(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===vu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ef?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function lv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case bs:case ws:e="ENVMAP_TYPE_CUBE";break;case Do:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cv(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ws&&(e="ENVMAP_MODE_REFRACTION"),e}function hv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Io:e="ENVMAP_BLENDING_MULTIPLY";break;case xf:e="ENVMAP_BLENDING_MIX";break;case Mf:e="ENVMAP_BLENDING_ADD";break}return e}function uv(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function dv(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=av(t),c=lv(t),h=cv(t),u=hv(t),f=uv(t),d=Q_(t),p=ev(r),_=i.createProgram();let g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ys).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ys).join(`
`),m.length>0&&(m+=`
`)):(g=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),m=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?Je.tonemapping_pars_fragment:"",t.toneMapping!==yi?j_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,K_("linearToOutputTexel",t.outputColorSpace),J_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),o=Pl(o),o=Vh(o,t),o=Gh(o,t),a=Pl(a),a=Vh(a,t),a=Gh(a,t),o=Wh(o),a=Wh(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=y+g+o,v=y+m+a,S=Bh(i,i.VERTEX_SHADER,x),A=Bh(i,i.FRAGMENT_SHADER,v);i.attachShader(_,S),i.attachShader(_,A),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function L(N){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(_)||"",X=i.getShaderInfoLog(S)||"",G=i.getShaderInfoLog(A)||"",K=B.trim(),Y=X.trim(),ce=G.trim();let F=!0,_e=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,S,A);else{const we=Hh(i,S,"vertex"),Ce=Hh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+K+`
`+we+`
`+Ce)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Y===""||ce==="")&&(_e=!1);_e&&(N.diagnostics={runnable:F,programLog:K,vertexShader:{log:Y,prefix:g},fragmentShader:{log:ce,prefix:m}})}i.deleteShader(S),i.deleteShader(A),P=new mo(i,_),b=tv(i,_)}let P;this.getUniforms=function(){return P===void 0&&L(this),P};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(_,$_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=A,this}let fv=0;class pv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new mv(e),t.set(e,n)),n}}class mv{constructor(e){this.id=fv++,this.code=e,this.usedTimes=0}}function gv(s,e,t,n,i,r,o){const a=new Jl,l=new pv,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,w,N,B,X){const G=B.fog,K=X.geometry,Y=b.isMeshStandardMaterial?B.environment:null,ce=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),F=ce&&ce.mapping===Do?ce.image.height:null,_e=p[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const we=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ce=we!==void 0?we.length:0;let te=0;K.morphAttributes.position!==void 0&&(te=1),K.morphAttributes.normal!==void 0&&(te=2),K.morphAttributes.color!==void 0&&(te=3);let ye,$e,He,J;if(_e){const ct=Cn[_e];ye=ct.vertexShader,$e=ct.fragmentShader}else ye=b.vertexShader,$e=b.fragmentShader,l.update(b),He=l.getVertexShaderID(b),J=l.getFragmentShaderID(b);const re=s.getRenderTarget(),Le=s.state.buffers.depth.getReversed(),Ie=X.isInstancedMesh===!0,De=X.isBatchedMesh===!0,nt=!!b.map,ot=!!b.matcap,D=!!ce,le=!!b.aoMap,se=!!b.lightMap,ne=!!b.bumpMap,ee=!!b.normalMap,C=!!b.displacementMap,I=!!b.emissiveMap,U=!!b.metalnessMap,j=!!b.roughnessMap,me=b.anisotropy>0,E=b.clearcoat>0,M=b.dispersion>0,O=b.iridescence>0,W=b.sheen>0,Q=b.transmission>0,$=me&&!!b.anisotropyMap,be=E&&!!b.clearcoatMap,ue=E&&!!b.clearcoatNormalMap,Ee=E&&!!b.clearcoatRoughnessMap,Se=O&&!!b.iridescenceMap,oe=O&&!!b.iridescenceThicknessMap,xe=W&&!!b.sheenColorMap,Oe=W&&!!b.sheenRoughnessMap,Fe=!!b.specularMap,Me=!!b.specularColorMap,Ze=!!b.specularIntensityMap,k=Q&&!!b.transmissionMap,fe=Q&&!!b.thicknessMap,ve=!!b.gradientMap,ge=!!b.alphaMap,de=b.alphaTest>0,ie=!!b.alphaHash,Ne=!!b.extensions;let Ye=yi;b.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ye=s.toneMapping);const dt={shaderID:_e,shaderType:b.type,shaderName:b.name,vertexShader:ye,fragmentShader:$e,defines:b.defines,customVertexShaderID:He,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:De,batchingColor:De&&X._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&X.instanceColor!==null,instancingMorph:Ie&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Kt,alphaToCoverage:!!b.alphaToCoverage,map:nt,matcap:ot,envMap:D,envMapMode:D&&ce.mapping,envMapCubeUVHeight:F,aoMap:le,lightMap:se,bumpMap:ne,normalMap:ee,displacementMap:f&&C,emissiveMap:I,normalMapObjectSpace:ee&&b.normalMapType===Nf,normalMapTangentSpace:ee&&b.normalMapType===No,metalnessMap:U,roughnessMap:j,anisotropy:me,anisotropyMap:$,clearcoat:E,clearcoatMap:be,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ee,dispersion:M,iridescence:O,iridescenceMap:Se,iridescenceThicknessMap:oe,sheen:W,sheenColorMap:xe,sheenRoughnessMap:Oe,specularMap:Fe,specularColorMap:Me,specularIntensityMap:Ze,transmission:Q,transmissionMap:k,thicknessMap:fe,gradientMap:ve,opaque:b.transparent===!1&&b.blending===vs&&b.alphaToCoverage===!1,alphaMap:ge,alphaTest:de,alphaHash:ie,combine:b.combine,mapUv:nt&&_(b.map.channel),aoMapUv:le&&_(b.aoMap.channel),lightMapUv:se&&_(b.lightMap.channel),bumpMapUv:ne&&_(b.bumpMap.channel),normalMapUv:ee&&_(b.normalMap.channel),displacementMapUv:C&&_(b.displacementMap.channel),emissiveMapUv:I&&_(b.emissiveMap.channel),metalnessMapUv:U&&_(b.metalnessMap.channel),roughnessMapUv:j&&_(b.roughnessMap.channel),anisotropyMapUv:$&&_(b.anisotropyMap.channel),clearcoatMapUv:be&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(b.sheenRoughnessMap.channel),specularMapUv:Fe&&_(b.specularMap.channel),specularColorMapUv:Me&&_(b.specularColorMap.channel),specularIntensityMapUv:Ze&&_(b.specularIntensityMap.channel),transmissionMapUv:k&&_(b.transmissionMap.channel),thicknessMapUv:fe&&_(b.thicknessMap.channel),alphaMapUv:ge&&_(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ee||me),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!K.attributes.uv&&(nt||ge),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Le,skinning:X.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:te,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ye,decodeVideoTexture:nt&&b.map.isVideoTexture===!0&&lt.getTransfer(b.map.colorSpace)===_t,decodeVideoTextureEmissive:I&&b.emissiveMap.isVideoTexture===!0&&lt.getTransfer(b.emissiveMap.colorSpace)===_t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gn,flipSided:b.side===sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ne&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&b.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function m(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const N in b.defines)w.push(N),w.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(y(w,b),x(w,b),w.push(s.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function y(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function x(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const w=p[b.type];let N;if(w){const B=Cn[w];N=S0.clone(B.uniforms)}else N=b.uniforms;return N}function S(b,w){let N;for(let B=0,X=h.length;B<X;B++){const G=h[B];if(G.cacheKey===w){N=G,++N.usedTimes;break}}return N===void 0&&(N=new dv(s,w,b,r),h.push(N)),N}function A(b){if(--b.usedTimes===0){const w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function L(b){l.remove(b)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:S,releaseProgram:A,releaseShaderCache:L,programs:h,dispose:P}}function _v(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function vv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function $h(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function qh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,p,_,g){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},s[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),e++,m}function a(u,f,d,p,_,g){const m=o(u,f,d,p,_,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function l(u,f,d,p,_,g){const m=o(u,f,d,p,_,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||vv),n.length>1&&n.sort(f||$h),i.length>1&&i.sort(f||$h)}function h(){for(let u=e,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function yv(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new qh,s.set(n,[o])):i>=r.length?(o=new qh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function xv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Re};break;case"SpotLight":t={position:new R,direction:new R,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function Mv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let bv=0;function wv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Sv(s){const e=new xv,t=Mv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,r=new Xe,o=new Xe;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,y=0,x=0,v=0,S=0,A=0,L=0;c.sort(wv);for(let b=0,w=c.length;b<w;b++){const N=c[b],B=N.color,X=N.intensity,G=N.distance,K=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=B.r*X,u+=B.g*X,f+=B.b*X;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(N.sh.coefficients[Y],X);L++}else if(N.isDirectionalLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ce=N.shadow,F=t.get(N);F.shadowIntensity=ce.intensity,F.shadowBias=ce.bias,F.shadowNormalBias=ce.normalBias,F.shadowRadius=ce.radius,F.shadowMapSize=ce.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=N.shadow.matrix,y++}n.directional[d]=Y,d++}else if(N.isSpotLight){const Y=e.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(B).multiplyScalar(X),Y.distance=G,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[_]=Y;const ce=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,ce.updateMatrices(N),N.castShadow&&A++),n.spotLightMatrix[_]=ce.matrix,N.castShadow){const F=t.get(N);F.shadowIntensity=ce.intensity,F.shadowBias=ce.bias,F.shadowNormalBias=ce.normalBias,F.shadowRadius=ce.radius,F.shadowMapSize=ce.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=K,v++}_++}else if(N.isRectAreaLight){const Y=e.get(N);Y.color.copy(B).multiplyScalar(X),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=Y,g++}else if(N.isPointLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){const ce=N.shadow,F=t.get(N);F.shadowIntensity=ce.intensity,F.shadowBias=ce.bias,F.shadowNormalBias=ce.normalBias,F.shadowRadius=ce.radius,F.shadowMapSize=ce.mapSize,F.shadowCameraNear=ce.camera.near,F.shadowCameraFar=ce.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=N.shadow.matrix,x++}n.point[p]=Y,p++}else if(N.isHemisphereLight){const Y=e.get(N);Y.skyColor.copy(N.color).multiplyScalar(X),Y.groundColor.copy(N.groundColor).multiplyScalar(X),n.hemi[m]=Y,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==d||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==v||P.numSpotMaps!==S||P.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=L,P.directionalLength=d,P.pointLength=p,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=v,P.numSpotMaps=S,P.numLightProbes=L,n.version=bv++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0;const g=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const x=c[m];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Yh(s){const e=new Sv(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Tv(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Yh(s),e.set(i,[a])):r>=o.length?(a=new Yh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`;function Rv(s,e,t){let n=new ec;const i=new he,r=new he,o=new ut,a=new bp({depthPacking:Df}),l=new wp,c={},h=t.maxTextureSize,u={[Qn]:sn,[sn]:Qn,[gn]:gn},f=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Ev,fragmentShader:Av}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new yt;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new tt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vu;let m=this.type;this.render=function(A,L,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const b=s.getRenderTarget(),w=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),B=s.state;B.setBlending(vi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const X=m!==Xn&&this.type===Xn,G=m===Xn&&this.type!==Xn;for(let K=0,Y=A.length;K<Y;K++){const ce=A[K],F=ce.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const _e=F.getFrameExtents();if(i.multiply(_e),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/_e.x),i.x=r.x*_e.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/_e.y),i.y=r.y*_e.y,F.mapSize.y=r.y)),F.map===null||X===!0||G===!0){const Ce=this.type!==Xn?{minFilter:Zt,magFilter:Zt}:{};F.map!==null&&F.map.dispose(),F.map=new Bi(i.x,i.y,Ce),F.map.texture.name=ce.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();const we=F.getViewportCount();for(let Ce=0;Ce<we;Ce++){const te=F.getViewport(Ce);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),B.viewport(o),F.updateMatrices(ce,Ce),n=F.getFrustum(),v(L,P,F.camera,ce,this.type)}F.isPointLightShadow!==!0&&this.type===Xn&&y(F,P),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(b,w,N)};function y(A,L){const P=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Bi(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(L,null,P,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(L,null,P,d,_,null)}function x(A,L,P,b){let w=null;const N=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)w=N;else if(w=P.isPointLight===!0?l:a,s.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const B=w.uuid,X=L.uuid;let G=c[B];G===void 0&&(G={},c[B]=G);let K=G[X];K===void 0&&(K=w.clone(),G[X]=K,L.addEventListener("dispose",S)),w=K}if(w.visible=L.visible,w.wireframe=L.wireframe,b===Xn?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:u[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const B=s.properties.get(w);B.light=P}return w}function v(A,L,P,b,w){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Xn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const X=e.update(A),G=A.material;if(Array.isArray(G)){const K=X.groups;for(let Y=0,ce=K.length;Y<ce;Y++){const F=K[Y],_e=G[F.materialIndex];if(_e&&_e.visible){const we=x(A,_e,b,w);A.onBeforeShadow(s,A,L,P,X,we,F),s.renderBufferDirect(P,null,X,we,A,F),A.onAfterShadow(s,A,L,P,X,we,F)}}}else if(G.visible){const K=x(A,G,b,w);A.onBeforeShadow(s,A,L,P,X,K,null),s.renderBufferDirect(P,null,X,K,A,null),A.onAfterShadow(s,A,L,P,X,K,null)}}const B=A.children;for(let X=0,G=B.length;X<G;X++)v(B[X],L,P,b,w)}function S(A){A.target.removeEventListener("dispose",S);for(const P in c){const b=c[P],w=A.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const Cv={[Oa]:Ba,[za]:Ga,[Ha]:Wa,[Ms]:Va,[Ba]:Oa,[Ga]:za,[Wa]:Ha,[Va]:Ms};function Lv(s,e){function t(){let k=!1;const fe=new ut;let ve=null;const ge=new ut(0,0,0,0);return{setMask:function(de){ve!==de&&!k&&(s.colorMask(de,de,de,de),ve=de)},setLocked:function(de){k=de},setClear:function(de,ie,Ne,Ye,dt){dt===!0&&(de*=Ye,ie*=Ye,Ne*=Ye),fe.set(de,ie,Ne,Ye),ge.equals(fe)===!1&&(s.clearColor(de,ie,Ne,Ye),ge.copy(fe))},reset:function(){k=!1,ve=null,ge.set(-1,0,0,0)}}}function n(){let k=!1,fe=!1,ve=null,ge=null,de=null;return{setReversed:function(ie){if(fe!==ie){const Ne=e.get("EXT_clip_control");ie?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),fe=ie;const Ye=de;de=null,this.setClear(Ye)}},getReversed:function(){return fe},setTest:function(ie){ie?re(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(ie){ve!==ie&&!k&&(s.depthMask(ie),ve=ie)},setFunc:function(ie){if(fe&&(ie=Cv[ie]),ge!==ie){switch(ie){case Oa:s.depthFunc(s.NEVER);break;case Ba:s.depthFunc(s.ALWAYS);break;case za:s.depthFunc(s.LESS);break;case Ms:s.depthFunc(s.LEQUAL);break;case Ha:s.depthFunc(s.EQUAL);break;case Va:s.depthFunc(s.GEQUAL);break;case Ga:s.depthFunc(s.GREATER);break;case Wa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=ie}},setLocked:function(ie){k=ie},setClear:function(ie){de!==ie&&(fe&&(ie=1-ie),s.clearDepth(ie),de=ie)},reset:function(){k=!1,ve=null,ge=null,de=null,fe=!1}}}function i(){let k=!1,fe=null,ve=null,ge=null,de=null,ie=null,Ne=null,Ye=null,dt=null;return{setTest:function(ct){k||(ct?re(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(ct){fe!==ct&&!k&&(s.stencilMask(ct),fe=ct)},setFunc:function(ct,yn,jt){(ve!==ct||ge!==yn||de!==jt)&&(s.stencilFunc(ct,yn,jt),ve=ct,ge=yn,de=jt)},setOp:function(ct,yn,jt){(ie!==ct||Ne!==yn||Ye!==jt)&&(s.stencilOp(ct,yn,jt),ie=ct,Ne=yn,Ye=jt)},setLocked:function(ct){k=ct},setClear:function(ct){dt!==ct&&(s.clearStencil(ct),dt=ct)},reset:function(){k=!1,fe=null,ve=null,ge=null,de=null,ie=null,Ne=null,Ye=null,dt=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,y=null,x=null,v=null,S=null,A=null,L=new Re(0,0,0),P=0,b=!1,w=null,N=null,B=null,X=null,G=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ce=0;const F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(F)[1]),Y=ce>=1):F.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),Y=ce>=2);let _e=null,we={};const Ce=s.getParameter(s.SCISSOR_BOX),te=s.getParameter(s.VIEWPORT),ye=new ut().fromArray(Ce),$e=new ut().fromArray(te);function He(k,fe,ve,ge){const de=new Uint8Array(4),ie=s.createTexture();s.bindTexture(k,ie),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ne=0;Ne<ve;Ne++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(fe+Ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return ie}const J={};J[s.TEXTURE_2D]=He(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=He(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=He(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=He(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(s.DEPTH_TEST),o.setFunc(Ms),ne(!1),ee(Ec),re(s.CULL_FACE),le(vi);function re(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function Le(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Ie(k,fe){return u[k]!==fe?(s.bindFramebuffer(k,fe),u[k]=fe,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=fe),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=fe),!0):!1}function De(k,fe){let ve=d,ge=!1;if(k){ve=f.get(fe),ve===void 0&&(ve=[],f.set(fe,ve));const de=k.textures;if(ve.length!==de.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let ie=0,Ne=de.length;ie<Ne;ie++)ve[ie]=s.COLOR_ATTACHMENT0+ie;ve.length=de.length,ge=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,ge=!0);ge&&s.drawBuffers(ve)}function nt(k){return p!==k?(s.useProgram(k),p=k,!0):!1}const ot={[Ui]:s.FUNC_ADD,[nf]:s.FUNC_SUBTRACT,[sf]:s.FUNC_REVERSE_SUBTRACT};ot[rf]=s.MIN,ot[of]=s.MAX;const D={[af]:s.ZERO,[lf]:s.ONE,[cf]:s.SRC_COLOR,[Fa]:s.SRC_ALPHA,[mf]:s.SRC_ALPHA_SATURATE,[ff]:s.DST_COLOR,[uf]:s.DST_ALPHA,[hf]:s.ONE_MINUS_SRC_COLOR,[ka]:s.ONE_MINUS_SRC_ALPHA,[pf]:s.ONE_MINUS_DST_COLOR,[df]:s.ONE_MINUS_DST_ALPHA,[gf]:s.CONSTANT_COLOR,[_f]:s.ONE_MINUS_CONSTANT_COLOR,[vf]:s.CONSTANT_ALPHA,[yf]:s.ONE_MINUS_CONSTANT_ALPHA};function le(k,fe,ve,ge,de,ie,Ne,Ye,dt,ct){if(k===vi){_===!0&&(Le(s.BLEND),_=!1);return}if(_===!1&&(re(s.BLEND),_=!0),k!==tf){if(k!==g||ct!==b){if((m!==Ui||v!==Ui)&&(s.blendEquation(s.FUNC_ADD),m=Ui,v=Ui),ct)switch(k){case vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ac:s.blendFunc(s.ONE,s.ONE);break;case Rc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ac:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,x=null,S=null,A=null,L.set(0,0,0),P=0,g=k,b=ct}return}de=de||fe,ie=ie||ve,Ne=Ne||ge,(fe!==m||de!==v)&&(s.blendEquationSeparate(ot[fe],ot[de]),m=fe,v=de),(ve!==y||ge!==x||ie!==S||Ne!==A)&&(s.blendFuncSeparate(D[ve],D[ge],D[ie],D[Ne]),y=ve,x=ge,S=ie,A=Ne),(Ye.equals(L)===!1||dt!==P)&&(s.blendColor(Ye.r,Ye.g,Ye.b,dt),L.copy(Ye),P=dt),g=k,b=!1}function se(k,fe){k.side===gn?Le(s.CULL_FACE):re(s.CULL_FACE);let ve=k.side===sn;fe&&(ve=!ve),ne(ve),k.blending===vs&&k.transparent===!1?le(vi):le(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const ge=k.stencilWrite;a.setTest(ge),ge&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),I(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function ne(k){w!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),w=k)}function ee(k){k!==Jd?(re(s.CULL_FACE),k!==N&&(k===Ec?s.cullFace(s.BACK):k===Qd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),N=k}function C(k){k!==B&&(Y&&s.lineWidth(k),B=k)}function I(k,fe,ve){k?(re(s.POLYGON_OFFSET_FILL),(X!==fe||G!==ve)&&(s.polygonOffset(fe,ve),X=fe,G=ve)):Le(s.POLYGON_OFFSET_FILL)}function U(k){k?re(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function j(k){k===void 0&&(k=s.TEXTURE0+K-1),_e!==k&&(s.activeTexture(k),_e=k)}function me(k,fe,ve){ve===void 0&&(_e===null?ve=s.TEXTURE0+K-1:ve=_e);let ge=we[ve];ge===void 0&&(ge={type:void 0,texture:void 0},we[ve]=ge),(ge.type!==k||ge.texture!==fe)&&(_e!==ve&&(s.activeTexture(ve),_e=ve),s.bindTexture(k,fe||J[k]),ge.type=k,ge.texture=fe)}function E(){const k=we[_e];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function M(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(k){ye.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),ye.copy(k))}function Oe(k){$e.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),$e.copy(k))}function Fe(k,fe){let ve=c.get(fe);ve===void 0&&(ve=new WeakMap,c.set(fe,ve));let ge=ve.get(k);ge===void 0&&(ge=s.getUniformBlockIndex(fe,k.name),ve.set(k,ge))}function Me(k,fe){const ge=c.get(fe).get(k);l.get(fe)!==ge&&(s.uniformBlockBinding(fe,ge,k.__bindingPointIndex),l.set(fe,ge))}function Ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},_e=null,we={},u={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,y=null,x=null,v=null,S=null,A=null,L=new Re(0,0,0),P=0,b=!1,w=null,N=null,B=null,X=null,G=null,ye.set(0,0,s.canvas.width,s.canvas.height),$e.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:Le,bindFramebuffer:Ie,drawBuffers:De,useProgram:nt,setBlending:le,setMaterial:se,setFlipSided:ne,setCullFace:ee,setLineWidth:C,setPolygonOffset:I,setScissorTest:U,activeTexture:j,bindTexture:me,unbindTexture:E,compressedTexImage2D:M,compressedTexImage3D:O,texImage2D:Se,texImage3D:oe,updateUBOMapping:Fe,uniformBlockBinding:Me,texStorage2D:ue,texStorage3D:Ee,texSubImage2D:W,texSubImage3D:Q,compressedTexSubImage2D:$,compressedTexSubImage3D:be,scissor:xe,viewport:Oe,reset:Ze}}function Pv(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,M){return d?new OffscreenCanvas(E,M):lr("canvas")}function _(E,M,O){let W=1;const Q=me(E);if((Q.width>O||Q.height>O)&&(W=O/Math.max(Q.width,Q.height)),W<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const $=Math.floor(W*Q.width),be=Math.floor(W*Q.height);u===void 0&&(u=p($,be));const ue=M?p($,be):u;return ue.width=$,ue.height=be,ue.getContext("2d").drawImage(E,0,0,$,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+be+")."),ue}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function g(E){return E.generateMipmaps}function m(E){s.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(E,M,O,W,Q=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let $=M;if(M===s.RED&&(O===s.FLOAT&&($=s.R32F),O===s.HALF_FLOAT&&($=s.R16F),O===s.UNSIGNED_BYTE&&($=s.R8)),M===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.R8UI),O===s.UNSIGNED_SHORT&&($=s.R16UI),O===s.UNSIGNED_INT&&($=s.R32UI),O===s.BYTE&&($=s.R8I),O===s.SHORT&&($=s.R16I),O===s.INT&&($=s.R32I)),M===s.RG&&(O===s.FLOAT&&($=s.RG32F),O===s.HALF_FLOAT&&($=s.RG16F),O===s.UNSIGNED_BYTE&&($=s.RG8)),M===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.RG8UI),O===s.UNSIGNED_SHORT&&($=s.RG16UI),O===s.UNSIGNED_INT&&($=s.RG32UI),O===s.BYTE&&($=s.RG8I),O===s.SHORT&&($=s.RG16I),O===s.INT&&($=s.RG32I)),M===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.RGB8UI),O===s.UNSIGNED_SHORT&&($=s.RGB16UI),O===s.UNSIGNED_INT&&($=s.RGB32UI),O===s.BYTE&&($=s.RGB8I),O===s.SHORT&&($=s.RGB16I),O===s.INT&&($=s.RGB32I)),M===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.RGBA8UI),O===s.UNSIGNED_SHORT&&($=s.RGBA16UI),O===s.UNSIGNED_INT&&($=s.RGBA32UI),O===s.BYTE&&($=s.RGBA8I),O===s.SHORT&&($=s.RGBA16I),O===s.INT&&($=s.RGBA32I)),M===s.RGB&&(O===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),M===s.RGBA){const be=Q?Mo:lt.getTransfer(W);O===s.FLOAT&&($=s.RGBA32F),O===s.HALF_FLOAT&&($=s.RGBA16F),O===s.UNSIGNED_BYTE&&($=be===_t?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(E,M){let O;return E?M===null||M===Oi||M===ir?O=s.DEPTH24_STENCIL8:M===Sn?O=s.DEPTH32F_STENCIL8:M===nr&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Oi||M===ir?O=s.DEPTH_COMPONENT24:M===Sn?O=s.DEPTH_COMPONENT32F:M===nr&&(O=s.DEPTH_COMPONENT16),O}function S(E,M){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Zt&&E.minFilter!==nn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function A(E){const M=E.target;M.removeEventListener("dispose",A),P(M),M.isVideoTexture&&h.delete(M)}function L(E){const M=E.target;M.removeEventListener("dispose",L),w(M)}function P(E){const M=n.get(E);if(M.__webglInit===void 0)return;const O=E.source,W=f.get(O);if(W){const Q=W[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(E),Object.keys(W).length===0&&f.delete(O)}n.remove(E)}function b(E){const M=n.get(E);s.deleteTexture(M.__webglTexture);const O=E.source,W=f.get(O);delete W[M.__cacheKey],o.memory.textures--}function w(E){const M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(M.__webglFramebuffer[W]))for(let Q=0;Q<M.__webglFramebuffer[W].length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[W][Q]);else s.deleteFramebuffer(M.__webglFramebuffer[W]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[W])}else{if(Array.isArray(M.__webglFramebuffer))for(let W=0;W<M.__webglFramebuffer.length;W++)s.deleteFramebuffer(M.__webglFramebuffer[W]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let W=0;W<M.__webglColorRenderbuffer.length;W++)M.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[W]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=E.textures;for(let W=0,Q=O.length;W<Q;W++){const $=n.get(O[W]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(O[W])}n.remove(E)}let N=0;function B(){N=0}function X(){const E=N;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),N+=1,E}function G(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function K(E,M){const O=n.get(E);if(E.isVideoTexture&&U(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){const W=E.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(O,E,M);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+M)}function Y(E,M){const O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){J(O,E,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+M)}function ce(E,M){const O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){J(O,E,M);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+M)}function F(E,M){const O=n.get(E);if(E.version>0&&O.__version!==E.version){re(O,E,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+M)}const _e={[Nn]:s.REPEAT,[gi]:s.CLAMP_TO_EDGE,[yo]:s.MIRRORED_REPEAT},we={[Zt]:s.NEAREST,[Mu]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[co]:s.LINEAR_MIPMAP_NEAREST,[Pn]:s.LINEAR_MIPMAP_LINEAR},Ce={[Uf]:s.NEVER,[Hf]:s.ALWAYS,[Ff]:s.LESS,[Lu]:s.LEQUAL,[kf]:s.EQUAL,[zf]:s.GEQUAL,[Of]:s.GREATER,[Bf]:s.NOTEQUAL};function te(E,M){if(M.type===Sn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===nn||M.magFilter===co||M.magFilter===$s||M.magFilter===Pn||M.minFilter===nn||M.minFilter===co||M.minFilter===$s||M.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,_e[M.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,_e[M.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,_e[M.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,we[M.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,we[M.minFilter]),M.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Zt||M.minFilter!==$s&&M.minFilter!==Pn||M.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ye(E,M){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",A));const W=M.source;let Q=f.get(W);Q===void 0&&(Q={},f.set(W,Q));const $=G(M);if($!==E.__cacheKey){Q[$]===void 0&&(Q[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[$].usedTimes++;const be=Q[E.__cacheKey];be!==void 0&&(Q[E.__cacheKey].usedTimes--,be.usedTimes===0&&b(M)),E.__cacheKey=$,E.__webglTexture=Q[$].texture}return O}function $e(E,M,O){return Math.floor(Math.floor(E/O)/M)}function He(E,M,O,W){const $=E.updateRanges;if($.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,O,W,M.data);else{$.sort((oe,xe)=>oe.start-xe.start);let be=0;for(let oe=1;oe<$.length;oe++){const xe=$[be],Oe=$[oe],Fe=xe.start+xe.count,Me=$e(Oe.start,M.width,4),Ze=$e(xe.start,M.width,4);Oe.start<=Fe+1&&Me===Ze&&$e(Oe.start+Oe.count-1,M.width,4)===Me?xe.count=Math.max(xe.count,Oe.start+Oe.count-xe.start):(++be,$[be]=Oe)}$.length=be+1;const ue=s.getParameter(s.UNPACK_ROW_LENGTH),Ee=s.getParameter(s.UNPACK_SKIP_PIXELS),Se=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let oe=0,xe=$.length;oe<xe;oe++){const Oe=$[oe],Fe=Math.floor(Oe.start/4),Me=Math.ceil(Oe.count/4),Ze=Fe%M.width,k=Math.floor(Fe/M.width),fe=Me,ve=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ze),s.pixelStorei(s.UNPACK_SKIP_ROWS,k),t.texSubImage2D(s.TEXTURE_2D,0,Ze,k,fe,ve,O,W,M.data)}E.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ue),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ee),s.pixelStorei(s.UNPACK_SKIP_ROWS,Se)}}function J(E,M,O){let W=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(W=s.TEXTURE_3D);const Q=ye(E,M),$=M.source;t.bindTexture(W,E.__webglTexture,s.TEXTURE0+O);const be=n.get($);if($.version!==be.__version||Q===!0){t.activeTexture(s.TEXTURE0+O);const ue=lt.getPrimaries(lt.workingColorSpace),Ee=M.colorSpace===qn?null:lt.getPrimaries(M.colorSpace),Se=M.colorSpace===qn||ue===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let oe=_(M.image,!1,i.maxTextureSize);oe=j(M,oe);const xe=r.convert(M.format,M.colorSpace),Oe=r.convert(M.type);let Fe=x(M.internalFormat,xe,Oe,M.colorSpace,M.isVideoTexture);te(W,M);let Me;const Ze=M.mipmaps,k=M.isVideoTexture!==!0,fe=be.__version===void 0||Q===!0,ve=$.dataReady,ge=S(M,oe);if(M.isDepthTexture)Fe=v(M.format===rr,M.type),fe&&(k?t.texStorage2D(s.TEXTURE_2D,1,Fe,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,Fe,oe.width,oe.height,0,xe,Oe,null));else if(M.isDataTexture)if(Ze.length>0){k&&fe&&t.texStorage2D(s.TEXTURE_2D,ge,Fe,Ze[0].width,Ze[0].height);for(let de=0,ie=Ze.length;de<ie;de++)Me=Ze[de],k?ve&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Me.width,Me.height,xe,Oe,Me.data):t.texImage2D(s.TEXTURE_2D,de,Fe,Me.width,Me.height,0,xe,Oe,Me.data);M.generateMipmaps=!1}else k?(fe&&t.texStorage2D(s.TEXTURE_2D,ge,Fe,oe.width,oe.height),ve&&He(M,oe,xe,Oe)):t.texImage2D(s.TEXTURE_2D,0,Fe,oe.width,oe.height,0,xe,Oe,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){k&&fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Fe,Ze[0].width,Ze[0].height,oe.depth);for(let de=0,ie=Ze.length;de<ie;de++)if(Me=Ze[de],M.format!==cn)if(xe!==null)if(k){if(ve)if(M.layerUpdates.size>0){const Ne=Sh(Me.width,Me.height,M.format,M.type);for(const Ye of M.layerUpdates){const dt=Me.data.subarray(Ye*Ne/Me.data.BYTES_PER_ELEMENT,(Ye+1)*Ne/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,Ye,Me.width,Me.height,1,xe,dt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Me.width,Me.height,oe.depth,xe,Me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,Fe,Me.width,Me.height,oe.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ve&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Me.width,Me.height,oe.depth,xe,Oe,Me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,Fe,Me.width,Me.height,oe.depth,0,xe,Oe,Me.data)}else{k&&fe&&t.texStorage2D(s.TEXTURE_2D,ge,Fe,Ze[0].width,Ze[0].height);for(let de=0,ie=Ze.length;de<ie;de++)Me=Ze[de],M.format!==cn?xe!==null?k?ve&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,Me.width,Me.height,xe,Me.data):t.compressedTexImage2D(s.TEXTURE_2D,de,Fe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ve&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Me.width,Me.height,xe,Oe,Me.data):t.texImage2D(s.TEXTURE_2D,de,Fe,Me.width,Me.height,0,xe,Oe,Me.data)}else if(M.isDataArrayTexture)if(k){if(fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Fe,oe.width,oe.height,oe.depth),ve)if(M.layerUpdates.size>0){const de=Sh(oe.width,oe.height,M.format,M.type);for(const ie of M.layerUpdates){const Ne=oe.data.subarray(ie*de/oe.data.BYTES_PER_ELEMENT,(ie+1)*de/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ie,oe.width,oe.height,1,xe,Oe,Ne)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,xe,Oe,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Fe,oe.width,oe.height,oe.depth,0,xe,Oe,oe.data);else if(M.isData3DTexture)k?(fe&&t.texStorage3D(s.TEXTURE_3D,ge,Fe,oe.width,oe.height,oe.depth),ve&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,xe,Oe,oe.data)):t.texImage3D(s.TEXTURE_3D,0,Fe,oe.width,oe.height,oe.depth,0,xe,Oe,oe.data);else if(M.isFramebufferTexture){if(fe)if(k)t.texStorage2D(s.TEXTURE_2D,ge,Fe,oe.width,oe.height);else{let de=oe.width,ie=oe.height;for(let Ne=0;Ne<ge;Ne++)t.texImage2D(s.TEXTURE_2D,Ne,Fe,de,ie,0,xe,Oe,null),de>>=1,ie>>=1}}else if(Ze.length>0){if(k&&fe){const de=me(Ze[0]);t.texStorage2D(s.TEXTURE_2D,ge,Fe,de.width,de.height)}for(let de=0,ie=Ze.length;de<ie;de++)Me=Ze[de],k?ve&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,xe,Oe,Me):t.texImage2D(s.TEXTURE_2D,de,Fe,xe,Oe,Me);M.generateMipmaps=!1}else if(k){if(fe){const de=me(oe);t.texStorage2D(s.TEXTURE_2D,ge,Fe,de.width,de.height)}ve&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,xe,Oe,oe)}else t.texImage2D(s.TEXTURE_2D,0,Fe,xe,Oe,oe);g(M)&&m(W),be.__version=$.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function re(E,M,O){if(M.image.length!==6)return;const W=ye(E,M),Q=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+O);const $=n.get(Q);if(Q.version!==$.__version||W===!0){t.activeTexture(s.TEXTURE0+O);const be=lt.getPrimaries(lt.workingColorSpace),ue=M.colorSpace===qn?null:lt.getPrimaries(M.colorSpace),Ee=M.colorSpace===qn||be===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Se=M.isCompressedTexture||M.image[0].isCompressedTexture,oe=M.image[0]&&M.image[0].isDataTexture,xe=[];for(let ie=0;ie<6;ie++)!Se&&!oe?xe[ie]=_(M.image[ie],!0,i.maxCubemapSize):xe[ie]=oe?M.image[ie].image:M.image[ie],xe[ie]=j(M,xe[ie]);const Oe=xe[0],Fe=r.convert(M.format,M.colorSpace),Me=r.convert(M.type),Ze=x(M.internalFormat,Fe,Me,M.colorSpace),k=M.isVideoTexture!==!0,fe=$.__version===void 0||W===!0,ve=Q.dataReady;let ge=S(M,Oe);te(s.TEXTURE_CUBE_MAP,M);let de;if(Se){k&&fe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,Ze,Oe.width,Oe.height);for(let ie=0;ie<6;ie++){de=xe[ie].mipmaps;for(let Ne=0;Ne<de.length;Ne++){const Ye=de[Ne];M.format!==cn?Fe!==null?k?ve&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne,0,0,Ye.width,Ye.height,Fe,Ye.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne,Ze,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne,0,0,Ye.width,Ye.height,Fe,Me,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne,Ze,Ye.width,Ye.height,0,Fe,Me,Ye.data)}}}else{if(de=M.mipmaps,k&&fe){de.length>0&&ge++;const ie=me(xe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,Ze,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(oe){k?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,xe[ie].width,xe[ie].height,Fe,Me,xe[ie].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ze,xe[ie].width,xe[ie].height,0,Fe,Me,xe[ie].data);for(let Ne=0;Ne<de.length;Ne++){const dt=de[Ne].image[ie].image;k?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne+1,0,0,dt.width,dt.height,Fe,Me,dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne+1,Ze,dt.width,dt.height,0,Fe,Me,dt.data)}}else{k?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Fe,Me,xe[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ze,Fe,Me,xe[ie]);for(let Ne=0;Ne<de.length;Ne++){const Ye=de[Ne];k?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne+1,0,0,Fe,Me,Ye.image[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne+1,Ze,Fe,Me,Ye.image[ie])}}}g(M)&&m(s.TEXTURE_CUBE_MAP),$.__version=Q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Le(E,M,O,W,Q,$){const be=r.convert(O.format,O.colorSpace),ue=r.convert(O.type),Ee=x(O.internalFormat,be,ue,O.colorSpace),Se=n.get(M),oe=n.get(O);if(oe.__renderTarget=M,!Se.__hasExternalTextures){const xe=Math.max(1,M.width>>$),Oe=Math.max(1,M.height>>$);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,$,Ee,xe,Oe,M.depth,0,be,ue,null):t.texImage2D(Q,$,Ee,xe,Oe,0,be,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),I(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,Q,oe.__webglTexture,0,C(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,Q,oe.__webglTexture,$),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(E,M,O){if(s.bindRenderbuffer(s.RENDERBUFFER,E),M.depthBuffer){const W=M.depthTexture,Q=W&&W.isDepthTexture?W.type:null,$=v(M.stencilBuffer,Q),be=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=C(M);I(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,$,M.width,M.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,$,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,$,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,E)}else{const W=M.textures;for(let Q=0;Q<W.length;Q++){const $=W[Q],be=r.convert($.format,$.colorSpace),ue=r.convert($.type),Ee=x($.internalFormat,be,ue,$.colorSpace),Se=C(M);O&&I(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se,Ee,M.width,M.height):I(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se,Ee,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=n.get(M.depthTexture);W.__renderTarget=M,(!W.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),K(M.depthTexture,0);const Q=W.__webglTexture,$=C(M);if(M.depthTexture.format===sr)I(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(M.depthTexture.format===rr)I(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function nt(E){const M=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const W=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),W){const Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,W.removeEventListener("dispose",Q)};W.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=W}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const W=E.texture.mipmaps;W&&W.length>0?De(M.__webglFramebuffer[0],E):De(M.__webglFramebuffer,E)}else if(O){M.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[W]),M.__webglDepthbuffer[W]===void 0)M.__webglDepthbuffer[W]=s.createRenderbuffer(),Ie(M.__webglDepthbuffer[W],E,!1);else{const Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,$)}}else{const W=E.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Ie(M.__webglDepthbuffer,E,!1);else{const Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,$)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(E,M,O){const W=n.get(E);M!==void 0&&Le(W.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&nt(E)}function D(E){const M=E.texture,O=n.get(E),W=n.get(M);E.addEventListener("dispose",L);const Q=E.textures,$=E.isWebGLCubeRenderTarget===!0,be=Q.length>1;if(be||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=M.version,o.memory.textures++),$){O.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ue]=[];for(let Ee=0;Ee<M.mipmaps.length;Ee++)O.__webglFramebuffer[ue][Ee]=s.createFramebuffer()}else O.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)O.__webglFramebuffer[ue]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(be)for(let ue=0,Ee=Q.length;ue<Ee;ue++){const Se=n.get(Q[ue]);Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&I(E)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ue=0;ue<Q.length;ue++){const Ee=Q[ue];O.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ue]);const Se=r.convert(Ee.format,Ee.colorSpace),oe=r.convert(Ee.type),xe=x(Ee.internalFormat,Se,oe,Ee.colorSpace,E.isXRRenderTarget===!0),Oe=C(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,xe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,O.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),te(s.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)Le(O.__webglFramebuffer[ue][Ee],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ee);else Le(O.__webglFramebuffer[ue],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(M)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ue=0,Ee=Q.length;ue<Ee;ue++){const Se=Q[ue],oe=n.get(Se);let xe=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(xe=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(xe,oe.__webglTexture),te(xe,Se),Le(O.__webglFramebuffer,E,Se,s.COLOR_ATTACHMENT0+ue,xe,0),g(Se)&&m(xe)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,W.__webglTexture),te(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)Le(O.__webglFramebuffer[Ee],E,M,s.COLOR_ATTACHMENT0,ue,Ee);else Le(O.__webglFramebuffer,E,M,s.COLOR_ATTACHMENT0,ue,0);g(M)&&m(ue),t.unbindTexture()}E.depthBuffer&&nt(E)}function le(E){const M=E.textures;for(let O=0,W=M.length;O<W;O++){const Q=M[O];if(g(Q)){const $=y(E),be=n.get(Q).__webglTexture;t.bindTexture($,be),m($),t.unbindTexture()}}}const se=[],ne=[];function ee(E){if(E.samples>0){if(I(E)===!1){const M=E.textures,O=E.width,W=E.height;let Q=s.COLOR_BUFFER_BIT;const $=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=n.get(E),ue=M.length>1;if(ue)for(let Se=0;Se<M.length;Se++)t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);const Ee=E.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);const oe=n.get(M[Se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,O,W,0,0,O,W,Q,s.NEAREST),l===!0&&(se.length=0,ne.length=0,se.push(s.COLOR_ATTACHMENT0+Se),E.depthBuffer&&E.resolveDepthBuffer===!1&&(se.push($),ne.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ne)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let Se=0;Se<M.length;Se++){t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);const oe=n.get(M[Se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,oe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const M=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function C(E){return Math.min(i.maxSamples,E.samples)}function I(E){const M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function U(E){const M=o.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function j(E,M){const O=E.colorSpace,W=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==Kt&&O!==qn&&(lt.getTransfer(O)===_t?(W!==cn||Q!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function me(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=B,this.setTexture2D=K,this.setTexture2DArray=Y,this.setTexture3D=ce,this.setTextureCube=F,this.rebindTextures=ot,this.setupRenderTarget=D,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=I}function Iv(s,e){function t(n,i=qn){let r;const o=lt.getTransfer(i);if(n===Tn)return s.UNSIGNED_BYTE;if(n===Gl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bu)return s.BYTE;if(n===wu)return s.SHORT;if(n===nr)return s.UNSIGNED_SHORT;if(n===Vl)return s.INT;if(n===Oi)return s.UNSIGNED_INT;if(n===Sn)return s.FLOAT;if(n===mr)return s.HALF_FLOAT;if(n===Eu)return s.ALPHA;if(n===Au)return s.RGB;if(n===cn)return s.RGBA;if(n===sr)return s.DEPTH_COMPONENT;if(n===rr)return s.DEPTH_STENCIL;if(n===Xl)return s.RED;if(n===$l)return s.RED_INTEGER;if(n===Ru)return s.RG;if(n===ql)return s.RG_INTEGER;if(n===Yl)return s.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Za||n===Ka)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===Ja||n===Qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ja||n===Ja)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===vl||n===yl||n===xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nv=`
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

}`;class Uv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Zu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new xi({vertexShader:Dv,fragmentShader:Nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fv extends Gi{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",g=new Uv,m={},y=t.getContextAttributes();let x=null,v=null;const S=[],A=[],L=new he;let P=null;const b=new Yt;b.viewport=new ut;const w=new Yt;w.viewport=new ut;const N=[b,w],B=new Gp;let X=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let re=S[J];return re===void 0&&(re=new la,S[J]=re),re.getTargetRaySpace()},this.getControllerGrip=function(J){let re=S[J];return re===void 0&&(re=new la,S[J]=re),re.getGripSpace()},this.getHand=function(J){let re=S[J];return re===void 0&&(re=new la,S[J]=re),re.getHandSpace()};function K(J){const re=A.indexOf(J.inputSource);if(re===-1)return;const Le=S[re];Le!==void 0&&(Le.update(J.inputSource,J.frame,c||o),Le.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",ce);for(let J=0;J<S.length;J++){const re=A[J];re!==null&&(A[J]=null,S[J].disconnect(re))}X=null,G=null,g.reset();for(const J in m)delete m[J];e.setRenderTarget(x),d=null,f=null,u=null,i=null,v=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(L),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Ie=null,De=null;y.depth&&(De=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=y.stencil?rr:sr,Ie=y.stencil?ir:Oi);const nt={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(nt),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Bi(f.textureWidth,f.textureHeight,{format:cn,type:Tn,depthTexture:new Yu(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Le),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Bi(d.framebufferWidth,d.framebufferHeight,{format:cn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),He.setContext(i),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(J){for(let re=0;re<J.removed.length;re++){const Le=J.removed[re],Ie=A.indexOf(Le);Ie>=0&&(A[Ie]=null,S[Ie].disconnect(Le))}for(let re=0;re<J.added.length;re++){const Le=J.added[re];let Ie=A.indexOf(Le);if(Ie===-1){for(let nt=0;nt<S.length;nt++)if(nt>=A.length){A.push(Le),Ie=nt;break}else if(A[nt]===null){A[nt]=Le,Ie=nt;break}if(Ie===-1)break}const De=S[Ie];De&&De.connect(Le)}}const F=new R,_e=new R;function we(J,re,Le){F.setFromMatrixPosition(re.matrixWorld),_e.setFromMatrixPosition(Le.matrixWorld);const Ie=F.distanceTo(_e),De=re.projectionMatrix.elements,nt=Le.projectionMatrix.elements,ot=De[14]/(De[10]-1),D=De[14]/(De[10]+1),le=(De[9]+1)/De[5],se=(De[9]-1)/De[5],ne=(De[8]-1)/De[0],ee=(nt[8]+1)/nt[0],C=ot*ne,I=ot*ee,U=Ie/(-ne+ee),j=U*-ne;if(re.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(j),J.translateZ(U),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),De[10]===-1)J.projectionMatrix.copy(re.projectionMatrix),J.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const me=ot+U,E=D+U,M=C-j,O=I+(Ie-j),W=le*D/E*me,Q=se*D/E*me;J.projectionMatrix.makePerspective(M,O,W,Q,me,E),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Ce(J,re){re===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(re.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let re=J.near,Le=J.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(Le=g.depthFar)),B.near=w.near=b.near=re,B.far=w.far=b.far=Le,(X!==B.near||G!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),X=B.near,G=B.far),B.layers.mask=J.layers.mask|6,b.layers.mask=B.layers.mask&3,w.layers.mask=B.layers.mask&5;const Ie=J.parent,De=B.cameras;Ce(B,Ie);for(let nt=0;nt<De.length;nt++)Ce(De[nt],Ie);De.length===2?we(B,b,w):B.projectionMatrix.copy(b.projectionMatrix),te(J,B,Ie)};function te(J,re,Le){Le===null?J.matrix.copy(re.matrixWorld):(J.matrix.copy(Le.matrixWorld),J.matrix.invert(),J.matrix.multiply(re.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(re.projectionMatrix),J.projectionMatrixInverse.copy(re.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ss*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(J){return m[J]};let ye=null;function $e(J,re){if(h=re.getViewerPose(c||o),p=re,h!==null){const Le=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ie=!1;Le.length!==B.cameras.length&&(B.cameras.length=0,Ie=!0);for(let D=0;D<Le.length;D++){const le=Le[D];let se=null;if(d!==null)se=d.getViewport(le);else{const ee=u.getViewSubImage(f,le);se=ee.viewport,D===0&&(e.setRenderTargetTextures(v,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(v))}let ne=N[D];ne===void 0&&(ne=new Yt,ne.layers.enable(D),ne.viewport=new ut,N[D]=ne),ne.matrix.fromArray(le.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(le.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(se.x,se.y,se.width,se.height),D===0&&(B.matrix.copy(ne.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ie===!0&&B.cameras.push(ne)}const De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const D=u.getDepthInformation(Le[0]);D&&D.isValid&&D.texture&&g.init(D,i.renderState)}if(De&&De.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<Le.length;D++){const le=Le[D].camera;if(le){let se=m[le];se||(se=new Zu,m[le]=se);const ne=u.getCameraImage(le);se.sourceTexture=ne}}}}for(let Le=0;Le<S.length;Le++){const Ie=A[Le],De=S[Le];Ie!==null&&De!==void 0&&De.update(Ie,re,c||o)}ye&&ye(J,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}const He=new md;He.setAnimationLoop($e),this.setAnimationLoop=function(J){ye=J},this.dispose=function(){}}}const Ci=new un,kv=new Xe;function Ov(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ku(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,x,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,x):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=e.get(m),x=y.envMap,v=y.envMapRotation;x&&(g.envMap.value=x,Ci.copy(v),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),g.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(Ci)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=x*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Bv(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function c(y,x){let v=i[y.id];v===void 0&&(p(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",g));const S=x.program;n.updateUBOMapping(y,S);const A=e.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){const x=u();y.__bindingPointIndex=x;const v=s.createBuffer(),S=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,S,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=i[y.id],v=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let A=0,L=v.length;A<L;A++){const P=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,w=P.length;b<w;b++){const N=P[b];if(d(N,A,b,S)===!0){const B=N.__offset,X=Array.isArray(N.value)?N.value:[N.value];let G=0;for(let K=0;K<X.length;K++){const Y=X[K],ce=_(Y);typeof Y=="number"||typeof Y=="boolean"?(N.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,B+G,N.__data)):Y.isMatrix3?(N.__data[0]=Y.elements[0],N.__data[1]=Y.elements[1],N.__data[2]=Y.elements[2],N.__data[3]=0,N.__data[4]=Y.elements[3],N.__data[5]=Y.elements[4],N.__data[6]=Y.elements[5],N.__data[7]=0,N.__data[8]=Y.elements[6],N.__data[9]=Y.elements[7],N.__data[10]=Y.elements[8],N.__data[11]=0):(Y.toArray(N.__data,G),G+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,x,v,S){const A=y.value,L=x+"_"+v;if(S[L]===void 0)return typeof A=="number"||typeof A=="boolean"?S[L]=A:S[L]=A.clone(),!0;{const P=S[L];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return S[L]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function p(y){const x=y.uniforms;let v=0;const S=16;for(let L=0,P=x.length;L<P;L++){const b=Array.isArray(x[L])?x[L]:[x[L]];for(let w=0,N=b.length;w<N;w++){const B=b[w],X=Array.isArray(B.value)?B.value:[B.value];for(let G=0,K=X.length;G<K;G++){const Y=X[G],ce=_(Y),F=v%S,_e=F%ce.boundary,we=F+_e;v+=_e,we!==0&&S-we<ce.storage&&(v+=S-we),B.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=ce.storage}}}const A=v%S;return A>0&&(v+=S-A),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class zv{constructor(e={}){const{canvas:t=s0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let S=!1;this._outputColorSpace=zt;let A=0,L=0,P=null,b=-1,w=null;const N=new ut,B=new ut;let X=null;const G=new Re(0);let K=0,Y=t.width,ce=t.height,F=1,_e=null,we=null;const Ce=new ut(0,0,Y,ce),te=new ut(0,0,Y,ce);let ye=!1;const $e=new ec;let He=!1,J=!1;const re=new Xe,Le=new R,Ie=new ut,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function ot(){return P===null?F:1}let D=n;function le(T,z){return t.getContext(T,z)}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hl}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",de,!1),D===null){const z="webgl2";if(D=le(z,T),D===null)throw le(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let se,ne,ee,C,I,U,j,me,E,M,O,W,Q,$,be,ue,Ee,Se,oe,xe,Oe,Fe,Me,Ze;function k(){se=new K1(D),se.init(),Fe=new Iv(D,se),ne=new G1(D,se,e,Fe),ee=new Lv(D,se),ne.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),C=new Q1(D),I=new _v,U=new Pv(D,se,ee,I,ne,Fe,C),j=new X1(v),me=new Z1(v),E=new rm(D),Me=new H1(D,E),M=new j1(D,E,C,Me),O=new t_(D,M,E,C),oe=new e_(D,ne,U),ue=new W1(I),W=new gv(v,j,me,se,ne,Me,ue),Q=new Ov(v,I),$=new yv,be=new Tv(se),Se=new z1(v,j,me,ee,O,d,l),Ee=new Rv(v,O,ne),Ze=new Bv(D,C,ne,ee),xe=new V1(D,se,C),Oe=new J1(D,se,C),C.programs=W.programs,v.capabilities=ne,v.extensions=se,v.properties=I,v.renderLists=$,v.shadowMap=Ee,v.state=ee,v.info=C}k();const fe=new Fv(v,D);this.xr=fe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(Y,ce,!1))},this.getSize=function(T){return T.set(Y,ce)},this.setSize=function(T,z,q=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,ce=z,t.width=Math.floor(T*F),t.height=Math.floor(z*F),q===!0&&(t.style.width=T+"px",t.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(Y*F,ce*F).floor()},this.setDrawingBufferSize=function(T,z,q){Y=T,ce=z,F=q,t.width=Math.floor(T*q),t.height=Math.floor(z*q),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy(Ce)},this.setViewport=function(T,z,q,Z){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,z,q,Z),ee.viewport(N.copy(Ce).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(te)},this.setScissor=function(T,z,q,Z){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,z,q,Z),ee.scissor(B.copy(te).multiplyScalar(F).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(T){ee.setScissorTest(ye=T)},this.setOpaqueSort=function(T){_e=T},this.setTransparentSort=function(T){we=T},this.getClearColor=function(T){return T.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,q=!0){let Z=0;if(T){let H=!1;if(P!==null){const pe=P.texture.format;H=pe===Yl||pe===ql||pe===$l}if(H){const pe=P.texture.type,Ae=pe===Tn||pe===Oi||pe===nr||pe===ir||pe===Gl||pe===Wl,ke=Se.getClearColor(),Ue=Se.getClearAlpha(),Ge=ke.r,qe=ke.g,ze=ke.b;Ae?(p[0]=Ge,p[1]=qe,p[2]=ze,p[3]=Ue,D.clearBufferuiv(D.COLOR,0,p)):(_[0]=Ge,_[1]=qe,_[2]=ze,_[3]=Ue,D.clearBufferiv(D.COLOR,0,_))}else Z|=D.COLOR_BUFFER_BIT}z&&(Z|=D.DEPTH_BUFFER_BIT),q&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Se.dispose(),$.dispose(),be.dispose(),I.dispose(),j.dispose(),me.dispose(),O.dispose(),Me.dispose(),Ze.dispose(),W.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",jt),fe.removeEventListener("sessionend",yc),bi.stop()};function ve(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const T=C.autoReset,z=Ee.enabled,q=Ee.autoUpdate,Z=Ee.needsUpdate,H=Ee.type;k(),C.autoReset=T,Ee.enabled=z,Ee.autoUpdate=q,Ee.needsUpdate=Z,Ee.type=H}function de(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ie(T){const z=T.target;z.removeEventListener("dispose",ie),Ne(z)}function Ne(T){Ye(T),I.remove(T)}function Ye(T){const z=I.get(T).programs;z!==void 0&&(z.forEach(function(q){W.releaseProgram(q)}),T.isShaderMaterial&&W.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,q,Z,H,pe){z===null&&(z=De);const Ae=H.isMesh&&H.matrixWorld.determinant()<0,ke=Gd(T,z,q,Z,H);ee.setMaterial(Z,Ae);let Ue=q.index,Ge=1;if(Z.wireframe===!0){if(Ue=M.getWireframeAttribute(q),Ue===void 0)return;Ge=2}const qe=q.drawRange,ze=q.attributes.position;let st=qe.start*Ge,gt=(qe.start+qe.count)*Ge;pe!==null&&(st=Math.max(st,pe.start*Ge),gt=Math.min(gt,(pe.start+pe.count)*Ge)),Ue!==null?(st=Math.max(st,0),gt=Math.min(gt,Ue.count)):ze!=null&&(st=Math.max(st,0),gt=Math.min(gt,ze.count));const At=gt-st;if(At<0||At===1/0)return;Me.setup(H,Z,ke,q,Ue);let xt,vt=xe;if(Ue!==null&&(xt=E.get(Ue),vt=Oe,vt.setIndex(xt)),H.isMesh)Z.wireframe===!0?(ee.setLineWidth(Z.wireframeLinewidth*ot()),vt.setMode(D.LINES)):vt.setMode(D.TRIANGLES);else if(H.isLine){let Ve=Z.linewidth;Ve===void 0&&(Ve=1),ee.setLineWidth(Ve*ot()),H.isLineSegments?vt.setMode(D.LINES):H.isLineLoop?vt.setMode(D.LINE_LOOP):vt.setMode(D.LINE_STRIP)}else H.isPoints?vt.setMode(D.POINTS):H.isSprite&&vt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))vt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ve=H._multiDrawStarts,St=H._multiDrawCounts,ht=H._multiDrawCount,rn=Ue?E.get(Ue).bytesPerElement:1,Wi=I.get(Z).currentProgram.getUniforms();for(let on=0;on<ht;on++)Wi.setValue(D,"_gl_DrawID",on),vt.render(Ve[on]/rn,St[on])}else if(H.isInstancedMesh)vt.renderInstances(st,At,H.count);else if(q.isInstancedBufferGeometry){const Ve=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,St=Math.min(q.instanceCount,Ve);vt.renderInstances(st,At,St)}else vt.render(st,At)};function dt(T,z,q){T.transparent===!0&&T.side===gn&&T.forceSinglePass===!1?(T.side=sn,T.needsUpdate=!0,br(T,z,q),T.side=Qn,T.needsUpdate=!0,br(T,z,q),T.side=gn):br(T,z,q)}this.compile=function(T,z,q=null){q===null&&(q=T),m=be.get(q),m.init(z),x.push(m),q.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),T!==q&&T.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const Z=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const pe=H.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){const ke=pe[Ae];dt(ke,q,H),Z.add(ke)}else dt(pe,q,H),Z.add(pe)}),m=x.pop(),Z},this.compileAsync=function(T,z,q=null){const Z=this.compile(T,z,q);return new Promise(H=>{function pe(){if(Z.forEach(function(Ae){I.get(Ae).currentProgram.isReady()&&Z.delete(Ae)}),Z.size===0){H(T);return}setTimeout(pe,10)}se.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ct=null;function yn(T){ct&&ct(T)}function jt(){bi.stop()}function yc(){bi.start()}const bi=new md;bi.setAnimationLoop(yn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(T){ct=T,fe.setAnimationLoop(T),T===null?bi.stop():bi.start()},fe.addEventListener("sessionstart",jt),fe.addEventListener("sessionend",yc),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(z),z=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,z,P),m=be.get(T,x.length),m.init(z),x.push(m),re.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),$e.setFromProjectionMatrix(re,In,z.reversedDepth),J=this.localClippingEnabled,He=ue.init(this.clippingPlanes,J),g=$.get(T,y.length),g.init(),y.push(g),fe.enabled===!0&&fe.isPresenting===!0){const pe=v.xr.getDepthSensingMesh();pe!==null&&Bo(pe,z,-1/0,v.sortObjects)}Bo(T,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(_e,we),nt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,nt&&Se.addToRenderList(g,T),this.info.render.frame++,He===!0&&ue.beginShadows();const q=m.state.shadowsArray;Ee.render(q,T,z),He===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=g.opaque,H=g.transmissive;if(m.setupLights(),z.isArrayCamera){const pe=z.cameras;if(H.length>0)for(let Ae=0,ke=pe.length;Ae<ke;Ae++){const Ue=pe[Ae];Mc(Z,H,T,Ue)}nt&&Se.render(T);for(let Ae=0,ke=pe.length;Ae<ke;Ae++){const Ue=pe[Ae];xc(g,T,Ue,Ue.viewport)}}else H.length>0&&Mc(Z,H,T,z),nt&&Se.render(T),xc(g,T,z);P!==null&&L===0&&(U.updateMultisampleRenderTarget(P),U.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(v,T,z),Me.resetDefaultState(),b=-1,w=null,x.pop(),x.length>0?(m=x[x.length-1],He===!0&&ue.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Bo(T,z,q,Z){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$e.intersectsSprite(T)){Z&&Ie.setFromMatrixPosition(T.matrixWorld).applyMatrix4(re);const Ae=O.update(T),ke=T.material;ke.visible&&g.push(T,Ae,ke,q,Ie.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$e.intersectsObject(T))){const Ae=O.update(T),ke=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ie.copy(T.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Ie.copy(Ae.boundingSphere.center)),Ie.applyMatrix4(T.matrixWorld).applyMatrix4(re)),Array.isArray(ke)){const Ue=Ae.groups;for(let Ge=0,qe=Ue.length;Ge<qe;Ge++){const ze=Ue[Ge],st=ke[ze.materialIndex];st&&st.visible&&g.push(T,Ae,st,q,Ie.z,ze)}}else ke.visible&&g.push(T,Ae,ke,q,Ie.z,null)}}const pe=T.children;for(let Ae=0,ke=pe.length;Ae<ke;Ae++)Bo(pe[Ae],z,q,Z)}function xc(T,z,q,Z){const H=T.opaque,pe=T.transmissive,Ae=T.transparent;m.setupLightsView(q),He===!0&&ue.setGlobalState(v.clippingPlanes,q),Z&&ee.viewport(N.copy(Z)),H.length>0&&Mr(H,z,q),pe.length>0&&Mr(pe,z,q),Ae.length>0&&Mr(Ae,z,q),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Mc(T,z,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new Bi(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?mr:Tn,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const pe=m.state.transmissionRenderTarget[Z.id],Ae=Z.viewport||N;pe.setSize(Ae.z*v.transmissionResolutionScale,Ae.w*v.transmissionResolutionScale);const ke=v.getRenderTarget(),Ue=v.getActiveCubeFace(),Ge=v.getActiveMipmapLevel();v.setRenderTarget(pe),v.getClearColor(G),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),nt&&Se.render(q);const qe=v.toneMapping;v.toneMapping=yi;const ze=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),He===!0&&ue.setGlobalState(v.clippingPlanes,Z),Mr(T,q,Z),U.updateMultisampleRenderTarget(pe),U.updateRenderTargetMipmap(pe),se.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let gt=0,At=z.length;gt<At;gt++){const xt=z[gt],vt=xt.object,Ve=xt.geometry,St=xt.material,ht=xt.group;if(St.side===gn&&vt.layers.test(Z.layers)){const rn=St.side;St.side=sn,St.needsUpdate=!0,bc(vt,q,Z,Ve,St,ht),St.side=rn,St.needsUpdate=!0,st=!0}}st===!0&&(U.updateMultisampleRenderTarget(pe),U.updateRenderTargetMipmap(pe))}v.setRenderTarget(ke,Ue,Ge),v.setClearColor(G,K),ze!==void 0&&(Z.viewport=ze),v.toneMapping=qe}function Mr(T,z,q){const Z=z.isScene===!0?z.overrideMaterial:null;for(let H=0,pe=T.length;H<pe;H++){const Ae=T[H],ke=Ae.object,Ue=Ae.geometry,Ge=Ae.group;let qe=Ae.material;qe.allowOverride===!0&&Z!==null&&(qe=Z),ke.layers.test(q.layers)&&bc(ke,z,q,Ue,qe,Ge)}}function bc(T,z,q,Z,H,pe){T.onBeforeRender(v,z,q,Z,H,pe),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(v,z,q,Z,T,pe),H.transparent===!0&&H.side===gn&&H.forceSinglePass===!1?(H.side=sn,H.needsUpdate=!0,v.renderBufferDirect(q,z,Z,H,T,pe),H.side=Qn,H.needsUpdate=!0,v.renderBufferDirect(q,z,Z,H,T,pe),H.side=gn):v.renderBufferDirect(q,z,Z,H,T,pe),T.onAfterRender(v,z,q,Z,H,pe)}function br(T,z,q){z.isScene!==!0&&(z=De);const Z=I.get(T),H=m.state.lights,pe=m.state.shadowsArray,Ae=H.state.version,ke=W.getParameters(T,H.state,pe,z,q),Ue=W.getProgramCacheKey(ke);let Ge=Z.programs;Z.environment=T.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(T.isMeshStandardMaterial?me:j).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",ie),Ge=new Map,Z.programs=Ge);let qe=Ge.get(Ue);if(qe!==void 0){if(Z.currentProgram===qe&&Z.lightsStateVersion===Ae)return Sc(T,ke),qe}else ke.uniforms=W.getUniforms(T),T.onBeforeCompile(ke,v),qe=W.acquireProgram(ke,Ue),Ge.set(Ue,qe),Z.uniforms=ke.uniforms;const ze=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=ue.uniform),Sc(T,ke),Z.needsLights=Xd(T),Z.lightsStateVersion=Ae,Z.needsLights&&(ze.ambientLightColor.value=H.state.ambient,ze.lightProbe.value=H.state.probe,ze.directionalLights.value=H.state.directional,ze.directionalLightShadows.value=H.state.directionalShadow,ze.spotLights.value=H.state.spot,ze.spotLightShadows.value=H.state.spotShadow,ze.rectAreaLights.value=H.state.rectArea,ze.ltc_1.value=H.state.rectAreaLTC1,ze.ltc_2.value=H.state.rectAreaLTC2,ze.pointLights.value=H.state.point,ze.pointLightShadows.value=H.state.pointShadow,ze.hemisphereLights.value=H.state.hemi,ze.directionalShadowMap.value=H.state.directionalShadowMap,ze.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ze.spotShadowMap.value=H.state.spotShadowMap,ze.spotLightMatrix.value=H.state.spotLightMatrix,ze.spotLightMap.value=H.state.spotLightMap,ze.pointShadowMap.value=H.state.pointShadowMap,ze.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=qe,Z.uniformsList=null,qe}function wc(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=mo.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Sc(T,z){const q=I.get(T);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Gd(T,z,q,Z,H){z.isScene!==!0&&(z=De),U.resetTextureUnits();const pe=z.fog,Ae=Z.isMeshStandardMaterial?z.environment:null,ke=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Kt,Ue=(Z.isMeshStandardMaterial?me:j).get(Z.envMap||Ae),Ge=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qe=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ze=!!q.morphAttributes.position,st=!!q.morphAttributes.normal,gt=!!q.morphAttributes.color;let At=yi;Z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(At=v.toneMapping);const xt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,vt=xt!==void 0?xt.length:0,Ve=I.get(Z),St=m.state.lights;if(He===!0&&(J===!0||T!==w)){const Wt=T===w&&Z.id===b;ue.setState(Z,T,Wt)}let ht=!1;Z.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==St.state.version||Ve.outputColorSpace!==ke||H.isBatchedMesh&&Ve.batching===!1||!H.isBatchedMesh&&Ve.batching===!0||H.isBatchedMesh&&Ve.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ve.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ve.instancing===!1||!H.isInstancedMesh&&Ve.instancing===!0||H.isSkinnedMesh&&Ve.skinning===!1||!H.isSkinnedMesh&&Ve.skinning===!0||H.isInstancedMesh&&Ve.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ve.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ve.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ve.instancingMorph===!1&&H.morphTexture!==null||Ve.envMap!==Ue||Z.fog===!0&&Ve.fog!==pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ue.numPlanes||Ve.numIntersection!==ue.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==qe||Ve.morphTargets!==ze||Ve.morphNormals!==st||Ve.morphColors!==gt||Ve.toneMapping!==At||Ve.morphTargetsCount!==vt)&&(ht=!0):(ht=!0,Ve.__version=Z.version);let rn=Ve.currentProgram;ht===!0&&(rn=br(Z,z,H));let Wi=!1,on=!1,Is=!1;const Tt=rn.getUniforms(),dn=Ve.uniforms;if(ee.useProgram(rn.program)&&(Wi=!0,on=!0,Is=!0),Z.id!==b&&(b=Z.id,on=!0),Wi||w!==T){ee.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Tt.setValue(D,"projectionMatrix",T.projectionMatrix),Tt.setValue(D,"viewMatrix",T.matrixWorldInverse);const Jt=Tt.map.cameraPosition;Jt!==void 0&&Jt.setValue(D,Le.setFromMatrixPosition(T.matrixWorld)),ne.logarithmicDepthBuffer&&Tt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Tt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,on=!0,Is=!0)}if(H.isSkinnedMesh){Tt.setOptional(D,H,"bindMatrix"),Tt.setOptional(D,H,"bindMatrixInverse");const Wt=H.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Tt.setValue(D,"boneTexture",Wt.boneTexture,U))}H.isBatchedMesh&&(Tt.setOptional(D,H,"batchingTexture"),Tt.setValue(D,"batchingTexture",H._matricesTexture,U),Tt.setOptional(D,H,"batchingIdTexture"),Tt.setValue(D,"batchingIdTexture",H._indirectTexture,U),Tt.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Tt.setValue(D,"batchingColorTexture",H._colorsTexture,U));const fn=q.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&oe.update(H,q,rn),(on||Ve.receiveShadow!==H.receiveShadow)&&(Ve.receiveShadow=H.receiveShadow,Tt.setValue(D,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(dn.envMap.value=Ue,dn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(dn.envMapIntensity.value=z.environmentIntensity),on&&(Tt.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights&&Wd(dn,Is),pe&&Z.fog===!0&&Q.refreshFogUniforms(dn,pe),Q.refreshMaterialUniforms(dn,Z,F,ce,m.state.transmissionRenderTarget[T.id]),mo.upload(D,wc(Ve),dn,U)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(mo.upload(D,wc(Ve),dn,U),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Tt.setValue(D,"center",H.center),Tt.setValue(D,"modelViewMatrix",H.modelViewMatrix),Tt.setValue(D,"normalMatrix",H.normalMatrix),Tt.setValue(D,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Wt=Z.uniformsGroups;for(let Jt=0,zo=Wt.length;Jt<zo;Jt++){const wi=Wt[Jt];Ze.update(wi,rn),Ze.bind(wi,rn)}}return rn}function Wd(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Xd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,z,q){const Z=I.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),I.get(T.texture).__webglTexture=z,I.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){const q=I.get(T);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0};const $d=D.createFramebuffer();this.setRenderTarget=function(T,z=0,q=0){P=T,A=z,L=q;let Z=!0,H=null,pe=!1,Ae=!1;if(T){const Ue=I.get(T);if(Ue.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(Ue.__webglFramebuffer===void 0)U.setupRenderTarget(T);else if(Ue.__hasExternalTextures)U.rebindTextures(T,I.get(T.texture).__webglTexture,I.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ze=T.depthTexture;if(Ue.__boundDepthTexture!==ze){if(ze!==null&&I.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(T)}}const Ge=T.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ae=!0);const qe=I.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[z])?H=qe[z][q]:H=qe[z],pe=!0):T.samples>0&&U.useMultisampledRTT(T)===!1?H=I.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?H=qe[q]:H=qe,N.copy(T.viewport),B.copy(T.scissor),X=T.scissorTest}else N.copy(Ce).multiplyScalar(F).floor(),B.copy(te).multiplyScalar(F).floor(),X=ye;if(q!==0&&(H=$d),ee.bindFramebuffer(D.FRAMEBUFFER,H)&&Z&&ee.drawBuffers(T,H),ee.viewport(N),ee.scissor(B),ee.setScissorTest(X),pe){const Ue=I.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ue.__webglTexture,q)}else if(Ae){const Ue=z;for(let Ge=0;Ge<T.textures.length;Ge++){const qe=I.get(T.textures[Ge]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ge,qe.__webglTexture,q,Ue)}}else if(T!==null&&q!==0){const Ue=I.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ue.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(T,z,q,Z,H,pe,Ae,ke=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=I.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ue=Ue[Ae]),Ue){ee.bindFramebuffer(D.FRAMEBUFFER,Ue);try{const Ge=T.textures[ke],qe=Ge.format,ze=Ge.type;if(!ne.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Z&&q>=0&&q<=T.height-H&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ke),D.readPixels(z,q,Z,H,Fe.convert(qe),Fe.convert(ze),pe))}finally{const Ge=P!==null?I.get(P).__webglFramebuffer:null;ee.bindFramebuffer(D.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,z,q,Z,H,pe,Ae,ke=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=I.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ue=Ue[Ae]),Ue)if(z>=0&&z<=T.width-Z&&q>=0&&q<=T.height-H){ee.bindFramebuffer(D.FRAMEBUFFER,Ue);const Ge=T.textures[ke],qe=Ge.format,ze=Ge.type;if(!ne.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,st),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ke),D.readPixels(z,q,Z,H,Fe.convert(qe),Fe.convert(ze),0);const gt=P!==null?I.get(P).__webglFramebuffer:null;ee.bindFramebuffer(D.FRAMEBUFFER,gt);const At=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await r0(D,At,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,st),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.deleteBuffer(st),D.deleteSync(At),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,q=0){const Z=Math.pow(2,-q),H=Math.floor(T.image.width*Z),pe=Math.floor(T.image.height*Z),Ae=z!==null?z.x:0,ke=z!==null?z.y:0;U.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,Ae,ke,H,pe),ee.unbindTexture()};const qd=D.createFramebuffer(),Yd=D.createFramebuffer();this.copyTextureToTexture=function(T,z,q=null,Z=null,H=0,pe=null){pe===null&&(H!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=H,H=0):pe=0);let Ae,ke,Ue,Ge,qe,ze,st,gt,At;const xt=T.isCompressedTexture?T.mipmaps[pe]:T.image;if(q!==null)Ae=q.max.x-q.min.x,ke=q.max.y-q.min.y,Ue=q.isBox3?q.max.z-q.min.z:1,Ge=q.min.x,qe=q.min.y,ze=q.isBox3?q.min.z:0;else{const fn=Math.pow(2,-H);Ae=Math.floor(xt.width*fn),ke=Math.floor(xt.height*fn),T.isDataArrayTexture?Ue=xt.depth:T.isData3DTexture?Ue=Math.floor(xt.depth*fn):Ue=1,Ge=0,qe=0,ze=0}Z!==null?(st=Z.x,gt=Z.y,At=Z.z):(st=0,gt=0,At=0);const vt=Fe.convert(z.format),Ve=Fe.convert(z.type);let St;z.isData3DTexture?(U.setTexture3D(z,0),St=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(U.setTexture2DArray(z,0),St=D.TEXTURE_2D_ARRAY):(U.setTexture2D(z,0),St=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const ht=D.getParameter(D.UNPACK_ROW_LENGTH),rn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Wi=D.getParameter(D.UNPACK_SKIP_PIXELS),on=D.getParameter(D.UNPACK_SKIP_ROWS),Is=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ge),D.pixelStorei(D.UNPACK_SKIP_ROWS,qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ze);const Tt=T.isDataArrayTexture||T.isData3DTexture,dn=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){const fn=I.get(T),Wt=I.get(z),Jt=I.get(fn.__renderTarget),zo=I.get(Wt.__renderTarget);ee.bindFramebuffer(D.READ_FRAMEBUFFER,Jt.__webglFramebuffer),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,zo.__webglFramebuffer);for(let wi=0;wi<Ue;wi++)Tt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,I.get(T).__webglTexture,H,ze+wi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,I.get(z).__webglTexture,pe,At+wi)),D.blitFramebuffer(Ge,qe,Ae,ke,st,gt,Ae,ke,D.DEPTH_BUFFER_BIT,D.NEAREST);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||I.has(T)){const fn=I.get(T),Wt=I.get(z);ee.bindFramebuffer(D.READ_FRAMEBUFFER,qd),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,Yd);for(let Jt=0;Jt<Ue;Jt++)Tt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fn.__webglTexture,H,ze+Jt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fn.__webglTexture,H),dn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wt.__webglTexture,pe,At+Jt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wt.__webglTexture,pe),H!==0?D.blitFramebuffer(Ge,qe,Ae,ke,st,gt,Ae,ke,D.COLOR_BUFFER_BIT,D.NEAREST):dn?D.copyTexSubImage3D(St,pe,st,gt,At+Jt,Ge,qe,Ae,ke):D.copyTexSubImage2D(St,pe,st,gt,Ge,qe,Ae,ke);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else dn?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(St,pe,st,gt,At,Ae,ke,Ue,vt,Ve,xt.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(St,pe,st,gt,At,Ae,ke,Ue,vt,xt.data):D.texSubImage3D(St,pe,st,gt,At,Ae,ke,Ue,vt,Ve,xt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pe,st,gt,Ae,ke,vt,Ve,xt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pe,st,gt,xt.width,xt.height,vt,xt.data):D.texSubImage2D(D.TEXTURE_2D,pe,st,gt,Ae,ke,vt,Ve,xt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ht),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wi),D.pixelStorei(D.UNPACK_SKIP_ROWS,on),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Is),pe===0&&z.generateMipmaps&&D.generateMipmap(St),ee.unbindTexture()},this.initRenderTarget=function(T){I.get(T).__webglFramebuffer===void 0&&U.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?U.setTextureCube(T,0):T.isData3DTexture?U.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?U.setTexture2DArray(T,0):U.setTexture2D(T,0),ee.unbindTexture()},this.resetState=function(){A=0,L=0,P=null,ee.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}function xd(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new yt;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Zh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const p=Zh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Zh(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Ft(o,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const _=h.getComponent(f,p);a.setComponent(f+u,p,_)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Bx(s,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let o=0;const a=Object.keys(s.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let y=0,x=a.length;y<x;y++){const v=a[y],S=s.attributes[v];l[v]=new S.constructor(new S.array.constructor(S.count*S.itemSize),S.itemSize,S.normalized);const A=s.morphAttributes[v];A&&(c[v]||(c[v]=[]),A.forEach((L,P)=>{const b=new L.array.constructor(L.count*L.itemSize);c[v][P]=new L.constructor(b,L.itemSize,L.normalized)}))}const d=e*.5,p=Math.log10(1/e),_=Math.pow(10,p),g=d*_;for(let y=0;y<r;y++){const x=n?n.getX(y):y;let v="";for(let S=0,A=a.length;S<A;S++){const L=a[S],P=s.getAttribute(L),b=P.itemSize;for(let w=0;w<b;w++)v+=`${~~(P[u[w]](x)*_+g)},`}if(v in t)h.push(t[v]);else{for(let S=0,A=a.length;S<A;S++){const L=a[S],P=s.getAttribute(L),b=s.morphAttributes[L],w=P.itemSize,N=l[L],B=c[L];for(let X=0;X<w;X++){const G=u[X],K=f[X];if(N[K](o,P[G](x)),b)for(let Y=0,ce=b.length;Y<ce;Y++)B[Y][K](o,b[Y][G](x))}}t[v]=o,h.push(o),o++}}const m=s.clone();for(const y in s.attributes){const x=l[y];if(m.setAttribute(y,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),y in c)for(let v=0;v<c[y].length;v++){const S=c[y][v];m.morphAttributes[y][v]=new S.constructor(S.array.slice(0,o*S.itemSize),S.itemSize,S.normalized)}}return m.setIndex(h),m}function Kh(s,e){if(e===Pf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===wl||e===Cu){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===wl)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Hv extends Ls{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $v(t)}),this.register(function(t){return new qv(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new Zv(t)}),this.register(function(t){return new Kv(t)}),this.register(function(t){return new jv(t)}),this.register(function(t){return new Jv(t)}),this.register(function(t){return new Xv(t)}),this.register(function(t){return new Qv(t)}),this.register(function(t){return new Yv(t)}),this.register(function(t){return new ty(t)}),this.register(function(t){return new ey(t)}),this.register(function(t){return new Gv(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new oy(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=er.extractUrlBase(e);o=er.resolveURL(c,this.path)}else o=er.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new dd(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Md){try{o[it.KHR_BINARY_GLTF]=new ay(e)}catch(u){i&&i(u);return}r=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new xy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:o[u]=new Wv;break;case it.KHR_DRACO_MESH_COMPRESSION:o[u]=new ly(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[u]=new cy;break;case it.KHR_MESH_QUANTIZATION:o[u]=new hy;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Vv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Gv{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Kt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Cl(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zp(h),c.distance=u;break;case"spot":c=new Op(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Rn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class Wv{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return _i}extendParams(e,t,n){const i=[];e.color=new Re(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Kt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(i)}}class Xv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class $v{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(a,a)}return Promise.all(r)}}class qv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Yv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Zv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Kt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,zt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Kv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class jv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],Kt),Promise.all(r)}}class Jv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Qv{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],Kt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,zt)),Promise.all(r)}}class ey{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class ty{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class ny{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class iy{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class sy{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class ry{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class oy{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==mn.TRIANGLES&&c.mode!==mn.TRIANGLE_STRIP&&c.mode!==mn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const _=new Xe,g=new R,m=new It,y=new R(1,1,1),x=new F0(p.geometry,p.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),x.setMatrixAt(v,_.compose(g,m,y));for(const v in l)if(v==="_COLOR_0"){const S=l[v];x.instanceColor=new Tl(S.array,S.itemSize,S.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,l[v]);Mt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Md="glTF",Ws=12,jh={JSON:1313821514,BIN:5130562};class ay{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ws),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Md)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ws,r=new DataView(e,Ws);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===jh.JSON){const c=new Uint8Array(e,Ws+o,a);this.content=n.decode(c)}else if(l===jh.BIN){const c=Ws+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ly{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Il[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=Il[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=xs[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const p in d.attributes){const _=d.attributes[p],g=l[p];g!==void 0&&(_.normalized=g)}u(d)},a,c,Kt,f)})})}}class cy{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class hy{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class bd extends yr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,_=p-c,g=-2*d+3*f,m=d-f,y=1-g,x=m-f+u;for(let v=0;v!==a;v++){const S=o[_+v+a],A=o[_+v+l]*h,L=o[p+v+a],P=o[p+v]*h;r[v]=y*S+x*A+g*L+m*P}return r}}const uy=new It;class dy extends bd{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return uy.fromArray(r).normalize().toArray(r),r}}const mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},xs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jh={9728:Zt,9729:nn,9984:Mu,9985:co,9986:$s,9987:Pn},Qh={33071:gi,33648:yo,10497:Nn},Aa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Il={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ai={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fy={CUBICSPLINE:void 0,LINEAR:ar,STEP:or},Ra={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function py(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qn})),s.DefaultMaterial}function Li(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Rn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function my(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function gy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _y(s){let e;const t=s.extensions&&s.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ca(t.attributes):e=s.indices+":"+Ca(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ca(s.targets[n]);return e}function Ca(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Dl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const yy=new Xe;class xy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Vv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Up(this.options.manager):this.textureLoader=new Vp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new dd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Li(r,a,i),Rn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(er.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Aa[i.type],a=xs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ft(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Aa[i.type],c=xs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let _,g;if(d&&d!==u){const m=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let x=t.cache.get(y);x||(_=new c(a,m*d,i.count*d/h),x=new Hu(_,d/h),t.cache.add(y,x)),g=new hr(x,l,f%d/h,p)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),g=new Ft(_,l,p);if(i.sparse!==void 0){const m=Aa.SCALAR,y=xs[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,S=new y(o[1],x,i.sparse.count*m),A=new c(o[2],v,i.sparse.count*l);a!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let L=0,P=S.length;L<P;L++){const b=S[L];if(g.setX(b,A[L*l]),l>=2&&g.setY(b,A[L*l+1]),l>=3&&g.setZ(b,A[L*l+2]),l>=4&&g.setW(b,A[L*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Jh[f.magFilter]||nn,h.minFilter=Jh[f.minFilter]||Pn,h.wrapS=Qh[f.wrapS]||Nn,h.wrapT=Qh[f.wrapT]||Nn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Zt&&h.minFilter!==nn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(_){const g=new Ut(_);g.needsUpdate=!0,f(g)}),t.load(er.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Rn(u,o),u.userData.mimeType=o.mimeType||vy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new $u,hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Fo,hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Pt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){const u=i[it.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Kt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,zt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=gn);const h=r.alphaMode||Ra.OPAQUE;if(h===Ra.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ra.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==_i&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==_i&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==_i){const u=r.emissiveFactor;a.emissive=new Re().setRGB(u[0],u[1],u[2],Kt)}return r.emissiveTexture!==void 0&&o!==_i&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,zt)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Rn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Li(i,u,r),u})}createUniqueName(e){const t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return eu(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=_y(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=eu(new yt,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?py(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const _=h[d],g=o[d];let m;const y=c[d];if(g.mode===mn.TRIANGLES||g.mode===mn.TRIANGLE_STRIP||g.mode===mn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new D0(_,y):new tt(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===mn.TRIANGLE_STRIP?m.geometry=Kh(m.geometry,Cu):g.mode===mn.TRIANGLE_FAN&&(m.geometry=Kh(m.geometry,wl));else if(g.mode===mn.LINES)m=new Xu(_,y);else if(g.mode===mn.LINE_STRIP)m=new tc(_,y);else if(g.mode===mn.LINE_LOOP)m=new z0(_,y);else if(g.mode===mn.POINTS)m=new H0(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&gy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Rn(m,r),g.extensions&&Li(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Li(i,u[0],r),u[0];const f=new wt;r.extensions&&Li(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(Pu.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new cc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Rn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new Xe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Uo(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],p=i.samplers[d.sampler],_=d.target,g=_.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],_=u[3],g=u[4],m=[];for(let x=0,v=f.length;x<v;x++){const S=f[x],A=d[x],L=p[x],P=_[x],b=g[x];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const w=n._createAnimationTracks(S,A,L,P,b);if(w)for(let N=0;N<w.length;N++)m.push(w[N])}const y=new Ao(r,void 0,m);return Rn(y,i),y})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,yy)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Wu:c.length>1?h=new wt:c.length===1?h=c[0]:h=new Mt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Rn(h,r),r.extensions&&Li(n,h,r),r.matrix!==void 0){const u=new Xe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new wt;n.name&&(r.name=i.createUniqueName(n.name)),Rn(r,n),n.extensions&&Li(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof hn||f instanceof Ut)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];ai[r.path]===ai.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ai[r.path]){case ai.weights:c=As;break;case ai.rotation:c=Hi;break;case ai.translation:case ai.scale:c=Vi;break;default:n.itemSize===1?c=As:c=Vi;break}const h=i.interpolation!==void 0?fy[i.interpolation]:ar,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const p=new c(l[f]+"."+ai[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Dl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Hi?dy:bd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function My(s,e,t){const n=e.attributes,i=new Un;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){const h=Dl(xs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new R,l=new R;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const _=Dl(xs[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Fn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function eu(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=Il[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return lt.workingColorSpace!==Kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),Rn(s,e),My(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?my(s,e.targets,t):s})}function Nl(s,e){return e.getBoneName!==void 0?e.getBoneName(s):e.names[s.name]}function by(s,e,t={}){const n=new It,i=new R,r=new Xe,o=new Xe;t.preserveBoneMatrix=t.preserveBoneMatrix!==void 0?t.preserveBoneMatrix:!0,t.preserveBonePositions=t.preserveBonePositions!==void 0?t.preserveBonePositions:!0,t.useTargetMatrix=t.useTargetMatrix!==void 0?t.useTargetMatrix:!1,t.hip=t.hip!==void 0?t.hip:"hip",t.hipInfluence=t.hipInfluence!==void 0?t.hipInfluence:new R(1,1,1),t.scale=t.scale!==void 0?t.scale:1,t.names=t.names||{};const a=e.isObject3D?e.skeleton.bones:Ro(e),l=s.isObject3D?s.skeleton.bones:Ro(s);let c,h,u,f;if(s.isObject3D?s.skeleton.pose():(t.useTargetMatrix=!0,t.preserveBoneMatrix=!1),t.preserveBonePositions){f=[];for(let d=0;d<l.length;d++)f.push(l[d].position.clone())}if(t.preserveBoneMatrix){s.updateMatrixWorld(),s.matrixWorld.identity();for(let d=0;d<s.children.length;++d)s.children[d].updateMatrixWorld(!0)}for(let d=0;d<l.length;++d)c=l[d],h=Nl(c,t),u=wd(h,a),o.copy(c.matrixWorld),u&&(u.updateMatrixWorld(),t.useTargetMatrix?r.copy(u.matrixWorld):(r.copy(s.matrixWorld).invert(),r.multiply(u.matrixWorld)),i.setFromMatrixScale(r),r.scale(i.set(1/i.x,1/i.y,1/i.z)),o.makeRotationFromQuaternion(n.setFromRotationMatrix(r)),s.isObject3D&&t.localOffsets&&t.localOffsets[c.name]&&o.multiply(t.localOffsets[c.name]),o.copyPosition(r)),h===t.hip&&(o.elements[12]*=t.scale*t.hipInfluence.x,o.elements[13]*=t.scale*t.hipInfluence.y,o.elements[14]*=t.scale*t.hipInfluence.z,t.hipPosition!==void 0&&(o.elements[12]+=t.hipPosition.x*t.scale,o.elements[13]+=t.hipPosition.y*t.scale,o.elements[14]+=t.hipPosition.z*t.scale)),c.parent?(c.matrix.copy(c.parent.matrixWorld).invert(),c.matrix.multiply(o)):c.matrix.copy(o),c.matrix.decompose(c.position,c.quaternion,c.scale),c.updateMatrixWorld();if(t.preserveBonePositions)for(let d=0;d<l.length;++d)c=l[d],h=Nl(c,t)||c.name,h!==t.hip&&c.position.copy(f[d]);t.preserveBoneMatrix&&s.updateMatrixWorld(!0)}function wy(s,e,t,n={}){n.useFirstFramePosition=n.useFirstFramePosition!==void 0?n.useFirstFramePosition:!1,n.fps=n.fps!==void 0?n.fps:Math.max(...t.tracks.map(m=>m.times.length))/t.duration,n.names=n.names||[],e.isObject3D||(e=Sy(e));const i=Math.round(t.duration*(n.fps/1e3)*1e3),r=t.duration/(i-1),o=[],a=new fd(e),l=Ro(s.skeleton),c=[];let h,u,f,d,p;a.clipAction(t).play();let _=0,g=i;n.trim!==void 0?(_=Math.round(n.trim[0]*n.fps),g=Math.min(Math.round(n.trim[1]*n.fps),i)-_,a.update(n.trim[0])):a.update(0),e.updateMatrixWorld();for(let m=0;m<g;++m){const y=m*r;by(s,e,n);for(let x=0;x<l.length;++x)u=l[x],p=Nl(u,n)||u.name,f=wd(p,e.skeleton),f&&(d=c[x]=c[x]||{bone:u},n.hip===p&&(d.pos||(d.pos={times:new Float32Array(g),values:new Float32Array(g*3)}),n.useFirstFramePosition&&(m===0&&(h=u.position.clone()),u.position.sub(h)),d.pos.times[m]=y,u.position.toArray(d.pos.values,m*3)),d.quat||(d.quat={times:new Float32Array(g),values:new Float32Array(g*4)}),d.quat.times[m]=y,u.quaternion.toArray(d.quat.values,m*4));m===g-2?a.update(r-1e-7):a.update(r),e.updateMatrixWorld()}for(let m=0;m<c.length;++m)d=c[m],d&&(d.pos&&o.push(new Vi(".bones["+d.bone.name+"].position",d.pos.times,d.pos.values)),o.push(new Hi(".bones["+d.bone.name+"].quaternion",d.quat.times,d.quat.values)));return a.uncacheAction(t),new Ao(t.name,-1,o)}function tu(s){const e=new Map,t=new Map,n=s.clone();return Sd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function wd(s,e){for(let t=0,n=Ro(e);t<n.length;t++)if(s===n[t].name)return n[t]}function Ro(s){return Array.isArray(s)?s:s.bones}function Sy(s){const e=new im(s.bones[0]);return e.skeleton=s,e}function Sd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Sd(s.children[n],e.children[n],t)}async function Ty(s){try{const e=await fetch(s,{method:"HEAD",cache:"no-cache"});return e.ok?!(e.headers.get("content-type")??"").includes("text/html"):!1}catch{return!1}}function nu(s){return/^[a-z][a-z0-9+.-]*:|^\/\//i.test(s)?s:new URL(s.replace(/^\/+/,""),document.baseURI).href}const Ey=["idle","walk","run","strafe","backpedal","address","golfWindup","golfSwing","golfPutt","swing","swingLeft","swingHeavy","swingFinisher","swingClub","guard","block","parry","dodge","hit","hitHeavy","cheer","cheerFist","cheerClap","down","getUp","jump"],iu=new Set(["clavicle","shoulder","arm","upperarm","forearm","lowerarm","hand","thigh","upleg","upperleg","leg","calf","lowerleg","shin","foot","toe","toebase"]);function Ay(s){return s.toLowerCase().replace(/^mixamorig[:_]?/,"").replace(/^armature[_:]?/,"").replace(/[^a-z0-9]/g,"")}function Co(s){const e=Ay(s);let t="",n=e;switch(n.startsWith("left")?(t="L",n=n.slice(4)):n.startsWith("right")?(t="R",n=n.slice(5)):n.length>3&&n.endsWith("l")&&iu.has(n.slice(0,-1))?(t="L",n=n.slice(0,-1)):n.length>3&&n.endsWith("r")&&iu.has(n.slice(0,-1))&&(t="R",n=n.slice(0,-1)),n){case"hips":case"hip":case"pelvis":case"root":return"hips";case"spine":return"spine";case"spine1":return"spine1";case"spine2":case"spine3":case"chest":case"upperchest":return"chest";case"neck":return"neck";case"head":return"head"}if(!t)return s;switch(n){case"clavicle":case"shoulder":return`shoulder${t}`;case"arm":case"upperarm":return`upperArm${t}`;case"forearm":case"lowerarm":return`lowerArm${t}`;case"hand":return`hand${t}`;case"thigh":case"upleg":case"upperleg":return`upperLeg${t}`;case"leg":case"calf":case"lowerleg":case"shin":return`lowerLeg${t}`;case"foot":return`foot${t}`;case"toe":case"toebase":return`toe${t}`;default:return s}}function Ul(s){const e=[];return s.traverse(t=>{t.isBone&&e.push(t)}),e}function Fl(s){let e=null;return s.traverse(t=>{const n=t;!e&&n.isSkinnedMesh&&(e=n)}),e}function Ry(s,e){return e.some(n=>n.tracks.some(i=>i.name.startsWith(".bones[")))?Fl(s)??s:s}function Cy(s){const e=new Map;for(const t of s){const n=Co(t.name);e.has(n)||e.set(n,t.name)}return e}const Ly=[["idle",/idle|breath|stand|relax/i],["walk",/walk|stride|stroll/i],["run",/run|jog|sprint/i],["strafe",/strafe|shuffle/i],["backpedal",/backpedal|backward|retreat/i],["golfWindup",/golf.*(wind|back)|windup|backswing|charge/i],["golfPutt",/putt/i],["golfSwing",/golf|drive|fullswing|swingsport/i],["address",/address|readystance|golfready|setup/i],["parry",/parry|deflect/i],["block",/block|brace/i],["guard",/guard|defend/i],["dodge",/dodge|weave|duck|slip/i],["getUp",/get.?up|stand.?up|rise/i],["hitHeavy",/hit.?heavy|heavy.?hit|big.?hit|stagger/i],["hit",/hit|impact|recoil|stun|damage/i],["cheerClap",/clap|applause/i],["cheerFist",/fist.?pump|fistpump/i],["cheer",/cheer|celebrat|victory|taunt|wave/i],["down",/down|knock|death|defeat|ko\b|lying/i],["jump",/jump|hop|vault|air/i],["swingClub",/swing.?club|club.?swing|bat.?swing/i],["swingFinisher",/finisher|slam|smash/i],["swingHeavy",/swing.?heavy|heavy.?swing|haymaker/i],["swingLeft",/swing.?left|jab|backhand/i],["swing",/punch|hook|cross|attack|melee|swing|kick/i]];function Py(s,e){const t=e.toLowerCase();let n=null;for(const i of s){const r=i.name.toLowerCase();if(r===t)return i;!n&&(r.includes(t)||t.includes(r))&&(n=i)}return n}function Iy(s,e){const t=new Map,n=new Set;if(e)for(const i of Ey){const r=e[i];if(!r)continue;const o=Array.isArray(r)?r:[r];for(const a of o){const l=Py(s,a);if(l){t.set(i,l),n.add(l);break}}}for(const[i,r]of Ly)if(!t.has(i)){for(const o of s)if(!n.has(o)&&r.test(o.name)){t.set(i,o),n.add(o);break}}return t}class Dy{root=new wt;model;entry;height;boneCount;available=new Set;mixer;actions=new Map;actionClips=new Map;boneByRole=new Map;boneByName=new Map;meshes=[];current=null;currentName=null;clock={t:0};morphTargets=new Map;morphCur=new Map;smileT=0;mouthT=0;overlayActive=[];overlayTargets=new Map;overlayEuler=new un;overlayWeight=0;overlayDrop=0;overlayDropApplied=0;constructor(e,t,n){this.model=e,this.entry=n,this.root.name=`rig:${n.id}`,this.root.add(e);const i=Ul(e);this.boneCount=i.length;for(const l of i){this.boneByName.set(l.name,l);const c=Co(l.name);this.boneByRole.has(c)||this.boneByRole.set(c,l)}e.traverse(l=>{const c=l;c.isMesh&&(this.meshes.push(c),c.castShadow=!0,c.receiveShadow=!0,c.isSkinnedMesh&&(c.frustumCulled=!1))});const r=new Un().setFromObject(e),o=r.getSize(new R);this.height=Number.isFinite(o.y)&&o.y>.05?o.y:1.75,Number.isFinite(r.min.y)&&(this.model.position.y-=r.min.y);for(const l of this.meshes){const c=l,h=c.morphTargetDictionary,u=c.morphTargetInfluences;if(!(!h||!u))for(const f of Object.keys(h)){const d=f.toLowerCase();if(d!=="blink"&&d!=="smile"&&d!=="mouthopen")continue;const p=this.morphTargets.get(d)??[];p.push({mesh:c,index:h[f]}),this.morphTargets.set(d,p)}}const a=[...t.values()];this.mixer=new fd(Ry(e,a));for(const[l,c]of t)this.actionClips.set(l,c),this.actions.set(l,this.mixer.clipAction(c)),this.available.add(l)}fit(e,t=1,n=0,i=0){const r=e/this.height*t;this.root.scale.setScalar(r),this.root.position.y=n,this.root.rotation.y=i}has(e){return this.actions.has(e)}clipDuration(e){return this.actionClips.get(e)?.duration??0}get currentAction(){return this.currentName}get currentTime(){return this.current?.time??0}get mixerTime(){return this.clock.t}bone(e){return this.boneByRole.get(e)??this.boneByName.get(e)??null}playFirst(e,t={}){for(const n of e){const i=this.actions.get(n);if(!i)continue;const r=this.current!==i,o=t.fade??.18,a=t.once??!1,l=r||t.restart===!0||a;return r?(i.enabled=!0,i.setEffectiveWeight(1),i.setLoop(a?Ml:bl,a?1:1/0),i.clampWhenFinished=a,i.timeScale=t.timeScale??1,l&&i.reset(),i.play(),this.current&&this.current!==i&&(o>0?(this.current.fadeOut(o),i.fadeIn(o)):this.current.stop()),this.current=i,this.currentName=n,{action:n,restarted:!0}):t.restart===!0?(i.enabled=!0,i.setEffectiveWeight(1),i.setLoop(a?Ml:bl,a?1:1/0),i.clampWhenFinished=a,i.timeScale=t.timeScale??1,i.reset(),i.play(),{action:n,restarted:!0}):(i.timeScale=t.timeScale??1,{action:n,restarted:!1})}return{action:null,restarted:!1}}hasMorph(e){return this.morphTargets.has(e.toLowerCase())}pulseMorph(e,t){e==="smile"?this.smileT=Math.max(this.smileT,t):e==="mouthOpen"&&(this.mouthT=Math.max(this.mouthT,t))}applyMorph(e,t,n){const i=this.morphTargets.get(e);if(!i)return;const r=this.morphCur.get(e)??0,o=r+(t-r)*Math.min(1,n*14);if(!(Math.abs(o-r)<.003&&Math.abs(o-t)>.01)){this.morphCur.set(e,o);for(const a of i)a.mesh.morphTargetInfluences&&(a.mesh.morphTargetInfluences[a.index]=o)}}setOverlay(e,t,n=0){this.overlayActive.length=0;const i=Math.max(0,Math.min(1,t));if(!(!e||i<=5e-4)){for(const r in e){const o=e[r],a=this.bone(r);if(!a||!o)continue;let l=this.overlayTargets.get(r);(!l||l.bone!==a)&&(l={bone:a,quat:new It},this.overlayTargets.set(r,l)),l.quat.setFromEuler(this.overlayEuler.set(o[0],o[1],o[2],"XYZ")),this.overlayActive.push(l)}this.overlayWeight=i,this.overlayDrop=n*i*(this.height/1.8)}}update(e){this.clock.t+=e,this.mixer.update(e);const t=this.bone("hips");if(t&&this.overlayDropApplied!==0&&(t.position.y+=this.overlayDropApplied,this.overlayDropApplied=0),this.overlayActive.length>0){for(const r of this.overlayActive)r.bone.quaternion.slerp(r.quat,this.overlayWeight);this.overlayDrop!==0&&t&&(t.position.y-=this.overlayDrop,this.overlayDropApplied=this.overlayDrop),this.overlayActive.length=0}if(this.morphTargets.size===0)return;this.smileT=Math.max(0,this.smileT-e),this.mouthT=Math.max(0,this.mouthT-e);const n=this.clock.t%4.2,i=n>3.42&&n<3.64?Math.sin((n-3.42)/.22*Math.PI):0;this.applyMorph("blink",i,e),this.applyMorph("smile",this.smileT>0?.9:0,e),this.applyMorph("mouthopen",this.mouthT>0?.9:0,e)}setShadow(e){for(const t of this.meshes)t.castShadow=e}meshCount(){return this.meshes.length}dispose(){this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.model),this.root.removeFromParent()}}class pr{static shared=new pr;templates=new Map;entries=new Map;failed=new Set;absent=new Set;loadingTemplates=new Map;subscribers=new Set;attachedCounts=new Map;attachedHosts=new Map;errors=[];manifestLoaded=!1;loading=null;get loaded(){return this.manifestLoaded}register(e){const t=e.look.rigId;if(!t||this.subscribers.has(e))return;this.subscribers.add(e);const n=this.templates.get(t);n?this.attachTo(e,n):this.entries.has(t)&&this.ensureTemplate(t)}unregister(e){if(!this.subscribers.delete(e))return;const t=this.attachedHosts.get(e);if(!t)return;this.attachedHosts.delete(e);const n=(this.attachedCounts.get(t)??0)-1;n>0?this.attachedCounts.set(t,n):this.attachedCounts.delete(t)}hasTemplate(e){return this.templates.has(e)}loadManifest(e=nu("/models/manifest.json")){return this.loading?this.loading:(this.loading=this.doLoad(e),this.loading)}async doLoad(e){try{const t=await fetch(e,{cache:"no-cache"});if(!t.ok||!(t.headers.get("content-type")??"").includes("json"))return;const i=await t.json();this.manifestLoaded=!0;const r=Array.isArray(i?.models)?i.models:[];for(const a of r)!a||typeof a.id!="string"||typeof a.url!="string"||(a.url=nu(a.url),this.entries.set(a.id,a));const o=new Set;for(const a of this.subscribers){const l=a.look.rigId;l&&this.entries.has(l)&&o.add(l)}await Promise.all([...o].map(a=>this.ensureTemplate(a)))}catch(t){this.errors.push(t instanceof Error?t.message:String(t))}}ensureTemplate(e){if(this.templates.has(e)||this.failed.has(e)||this.absent.has(e))return Promise.resolve();const t=this.loadingTemplates.get(e);if(t)return t;const n=this.entries.get(e);if(!n)return Promise.resolve();const i=this.loadTemplate(n).finally(()=>this.loadingTemplates.delete(e));return this.loadingTemplates.set(e,i),i}async loadTemplate(e){try{if(e.optional&&!await Ty(e.url)){this.absent.add(e.id);return}const t=new Hv,n=await t.loadAsync(e.url),i=n.scene;let r=n.animations.slice(),o=null;if(typeof e.animationsUrl=="string"&&e.animationsUrl.length>0){const c=await t.loadAsync(e.animationsUrl);r=c.animations.slice(),o=c.scene}i.traverse(c=>{const h=c;h.isSkinnedMesh&&(h.frustumCulled=!1)});const a={entry:e,source:i,clips:r,donorRoot:o},l=e.retargetFrom;if(typeof l=="string"&&l.length>0&&l!==e.id){await this.ensureTemplate(l);const c=this.templates.get(l);c?(a.donorRoot=c.source,a.clips=c.clips,a.retargeted=void 0):this.errors.push(`${e.id}: retargetFrom "${l}" is not a loaded model`)}this.templates.set(e.id,a),this.attachPending(e.id)}catch(t){this.failed.add(e.id),this.errors.push(`${e.id}: ${t instanceof Error?t.message:String(t)}`)}}attachPending(e){const t=this.templates.get(e);if(t)for(const n of[...this.subscribers])n.look.rigId===e&&this.attachTo(n,t)}retargetClips(e){if(e.retargeted)return e.retargeted;const t=[];if(!e.donorRoot)return e.clips;const n=tu(e.source),i=Fl(n);if(!i)return this.errors.push(`${e.entry.id}: model has no SkinnedMesh to retarget onto`),e.retargeted=[],t;const r=Fl(e.donorRoot),o=r?r.skeleton:new Uo(Ul(e.donorRoot)),a=Cy(o.bones),l=f=>{const d=Co(f.name);return a.get(d)??f.name},c=i.skeleton.bones.find(f=>Co(f.name)==="hips"),h=c?l(c):"hips",u=e.entry.fps??30;for(const f of e.clips)try{const d=wy(i,o,f,{fps:u,hip:h,getBoneName:l,useFirstFramePosition:!1});d.name=f.name,t.push(d)}catch(d){this.errors.push(`${e.entry.id} clip "${f.name}": ${d instanceof Error?d.message:String(d)}`)}return e.retargeted=t,t}attachTo(e,t){try{const n=tu(t.source),i=t.donorRoot?this.retargetClips(t):t.clips,r=Iy(i,t.entry.clips);r.size===0&&this.errors.push(`${t.entry.id}: no animation clips matched any action`);const o=new Dy(n,r,t.entry);e.attachRig(o),this.attachedHosts.set(e,t.entry.id),this.attachedCounts.set(t.entry.id,(this.attachedCounts.get(t.entry.id)??0)+1)}catch(n){this.errors.push(`${t.entry.id}: attach failed: ${n instanceof Error?n.message:String(n)}`)}}report(){const e=[];for(const t of this.templates.values()){const n=Ul(t.source).length;e.push({id:t.entry.id,url:t.entry.url,clips:(t.donorRoot?t.retargeted??t.clips:t.clips).map(i=>i.name),bones:n,attribution:t.entry.attribution??null})}return{manifestLoaded:this.manifestLoaded,templates:e,attached:Object.fromEntries(this.attachedCounts),subscribers:this.subscribers.size,errors:this.errors.slice()}}reset(){this.templates.clear(),this.entries.clear(),this.failed.clear(),this.absent.clear(),this.loadingTemplates.clear(),this.attachedHosts.clear(),this.attachedCounts.clear(),this.subscribers.clear(),this.errors.length=0,this.manifestLoaded=!1,this.loading=null}}const Ny=1500,zx=540,Hx=1.35,Uy=512,kl={uCloudMap:{value:null},uCloudDrift:{value:new he},uCloudScale:{value:1/Ny},uCloudShift:{value:new he},uCloudThreshold:{value:.4},uCloudSoft:{value:.16},uCloudShadow:{value:0}};function io(s,e,t,n,i){const r=(s%t+t)%t,o=(e%n+n)%n,a=Math.sin(r*127.1+o*311.7+i*74.7)*43758.5453123;return a-Math.floor(a)}function Fy(s,e,t,n,i){const r=Math.floor(s),o=Math.floor(e),a=s-r,l=e-o,c=a*a*(3-2*a),h=l*l*(3-2*l),u=io(r,o,t,n,i),f=io(r+1,o,t,n,i),d=io(r,o+1,t,n,i),p=io(r+1,o+1,t,n,i);return(u+(f-u)*c)*(1-h)+(d+(p-d)*c)*h}function Pi(s,e,t,n,i,r,o=.5){let a=1,l=0,c=0,h=t,u=n;for(let f=0;f<i;f++)l+=a*Fy(s*h,e*u,h,u,r+f*19.7),c+=a,a*=o,h*=2,u*=2;return l/c}const La=s=>s<0?0:s>1?1:s;function ky(){const s=Uy,e=new Uint8Array(s*s*4);for(let n=0;n<s;n++){const i=n/s;for(let r=0;r<s;r++){const o=r/s,a=Pi(o,i,2,2,3,11.3)-.5,l=Pi(o,i,2,2,3,47.9)-.5,c=Pi(o+a*.11,i+l*.11,4,4,5,3.7,.52),h=Pi(o+a*.07,i+l*.07,8,8,4,19.1,.5),u=c*.7+h*.3,f=Pi(o,i,16,16,4,31.7,.55),d=Pi(o,i,2,3,2,53.1)-.5,p=Pi(o+d*.16,i,3,10,4,71.3,.58),_=(n*s+r)*4;e[_]=Math.round(La((u-.27)/.46)*255),e[_+1]=Math.round(La((f-.22)/.56)*255),e[_+2]=Math.round(La((p-.26)/.48)*255),e[_+3]=255}}const t=new Ql(e,s,s,cn,Tn);return t.name="cloud-field",t.wrapS=Nn,t.wrapT=Nn,t.magFilter=nn,t.minFilter=Pn,t.generateMipmaps=!0,t.colorSpace=qn,t.needsUpdate=!0,t}const Oy=`
  uniform sampler2D uCloudMap;
  uniform vec2 uCloudDrift;
  uniform float uCloudScale;
  uniform float uCloudThreshold;
  uniform float uCloudSoft;
  vec3 drCloudLayers(vec2 uv) {
    return vec3(
      texture2D(uCloudMap, uv).r,
      texture2D(uCloudMap, uv * 0.47 + vec2(0.13, 0.71)).r,
      texture2D(uCloudMap, uv * 2.31 + vec2(0.37, 0.59)).r
    );
  }
  float drCloudMass(vec3 layers) {
    return layers.x * 0.55 + layers.y * 0.27 + layers.z * 0.18;
  }
`,By=`
  ${Oy}
  uniform vec2 uCloudShift;
  uniform float uCloudShadow;
  float drCloudShadow(vec2 worldXZ) {
    // As in the sky shader, the deck moves WITH the wind, so the
    // lookup moves upwind as the drift grows.
    vec2 uv = (worldXZ + uCloudShift - uCloudDrift) * uCloudScale;
    float mass = drCloudMass(drCloudLayers(uv));
    return smoothstep(uCloudThreshold, uCloudThreshold + uCloudSoft, mass) * uCloudShadow;
  }
`;function zy(s){const{vertexShader:e,fragmentShader:t}=s;e.includes("vDrCloudWP")||!e.includes("#include <project_vertex>")||!e.includes("#include <common>")||!t.includes("#include <common>")||!t.includes("#include <lights_fragment_begin>")||(Object.assign(s.uniforms,kl),s.vertexShader=e.replace("#include <common>",`#include <common>
varying vec3 vDrCloudWP;`).replace("#include <project_vertex>",`#include <project_vertex>
       {
         vec4 drCloudWP4 = vec4( transformed, 1.0 );
         #ifdef USE_BATCHING
           drCloudWP4 = batchingMatrix * drCloudWP4;
         #endif
         #ifdef USE_INSTANCING
           drCloudWP4 = instanceMatrix * drCloudWP4;
         #endif
         vDrCloudWP = ( modelMatrix * drCloudWP4 ).xyz;
       }`),s.fragmentShader=t.replace("#include <common>",`#include <common>
varying vec3 vDrCloudWP;
${By}`).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
       {
         float drCloudSh = drCloudShadow( vDrCloudWP.xz );
         reflectedLight.directDiffuse *= 1.0 - drCloudSh;
         reflectedLight.directSpecular *= 1.0 - drCloudSh;
       }`))}const su=new WeakSet;function Td(s){if(su.has(s))return;su.add(s);const e=s.onBeforeCompile;s.onBeforeCompile=function(t,n){e.call(this,t,n),zy(t)}}let ru=!1;function Vx(){kl.uCloudMap.value||(kl.uCloudMap.value=ky())}function Gx(){if(!ru){ru=!0;for(const s of[Pt,Mp,xp])Td(s.prototype)}}const Wx=.9144,Xx=.3048,$x=.44704,Hy=(s,e,t)=>s<e?e:s>t?t:s,go=(s,e,t)=>s+(e-s)*t,qx=(s,e,t)=>{const n=Hy((t-s)/(e-s),0,1);return n*n*(3-2*n)},Yx=s=>s*Math.PI/180,Zx=s=>s*180/Math.PI,Kx=(s,e,t,n)=>go(s,e,1-Math.exp(-t*n));function Vy(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}function jx(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Jx(s){let e=0,t=0;for(;e===0;)e=s();for(;t===0;)t=s();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t)}function so(s,e){let t=Math.imul(s|0,374761393)+Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function Gy(s,e){const t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,o=i*i*(3-2*i),a=r*r*(3-2*r),l=so(t,n),c=so(t+1,n),h=so(t,n+1),u=so(t+1,n+1);return go(go(l,c,o),go(h,u,o),a)}function Qx(s,e,t=4,n=2.03,i=.5){let r=.5,o=0,a=0;for(let l=0;l<t;l++)o+=Gy(s,e)*r,a+=r,s=s*n+17.13,e=e*n-9.71,r*=i;return o/a}function eM(s){return s===0?"E":s>0?`+${s}`:`${s}`}let Ed=!1;function tM(s){Ed=s}const Wy=[[/Enjoy the view\./gi,"Enjoy the view, asshole."],[/Nice outfit\./gi,"Nice fucking outfit."],[/They let anybody into this tournament now\./gi,"They let any dumb bastard into this tournament now."],[/This course eats guys like you for breakfast\./gi,"This course eats bastards like you for breakfast."],[/That speech won't add a yard/gi,"That bullshit speech won't add a yard"],[/You're louder at /gi,"You're a louder prick at "],[/I'll play the carry\. You can play to the cameras\./gi,"I'll play the carry. You can fuck off to the cameras."],[/Try saving some breath/gi,"Try saving some damn breath"],[/That fairway gets tighter every time you open your mouth\./gi,"That fairway gets tighter every time you open your fucking mouth."],[/I'll leave enough room on the trophy for your excuses\./gi,"I'll leave enough room on the trophy for your bullshit excuses."],[/I'm done taking this from the Coles\./gi,"I'm done taking this shit from the Coles."],[/I'm done taking this from you\./gi,"I'm done taking this shit from you."],[/Who is this clown\?/gi,"Who is this dumbass?"],[/Where did you learn to swing\?/gi,"Where the hell did you learn to swing?"],[/Watch it, pal\./gi,"Watch it, asshole."],[/Talk to my fists, champ!/gi,"Talk to my fists, asshole!"],[/Move, or I move you\./gi,"Move, or I'll knock you on your ass."],[/Let's teach the qualifier some manners\./gi,"Let's teach the little bastard some manners."],[/Dex! Flank him!/gi,"Dex! Flank this prick!"],[/I got him, Vince!/gi,"I got the asshole, Vince!"],[/Stay down\./gi,"Stay down, bitch."],[/That is my /gi,"That's my damn "],[/You did not just take my driver\./gi,"You did not just take my fucking driver."],[/Now I am going to enjoy this\./gi,"Now I am going to fucking enjoy this."],[/Hey! Get off me!/gi,"Hey! Get your damn hands off me!"],[/Let go of me!/gi,"Let go of me, asshole!"],[/Whoa, whoa, easy!/gi,"Whoa, whoa, what the fuck!"],[/I'm just the caddie!/gi,"I'm just the damn caddie!"],[/I'm done\.\.\. I'm done\.\.\./gi,"I'm done... I'm fucking done..."],[/Okay\.\.\. okay\.\.\. enough\./gi,"Okay... okay... fucking enough."],[/You made your point\./gi,"You made your fucking point."],[/Not now\. My ribs\./gi,"Not now, asshole. My ribs."],[/Security! SECURITY!/gi,"Security! Fucking SECURITY!"],[/Somebody call the marshal!/gi,"Somebody call the goddamn marshal!"],[/This is not in the brochure!/gi,"This shit is not in the brochure!"],[/He's got a club!/gi,"He's got a goddamn club!"],[/Run for the carts!/gi,"Run for the fucking carts!"],[/My back!/gi,"My fucking back!"],[/You maniac!/gi,"You crazy bastard!"],[/That was my good shirt!/gi,"That was my good fucking shirt!"],[/Nice of Dex to carry your excuses/gi,"Nice of Dex to carry your bullshit excuses"],[/You carry a sponsor's charity case/gi,"You carry a sponsor's charity case, prick"],[/Careful\. I know where the pond is/gi,"Careful, asshole. I know where the pond is"],[/Keep talking\. I swing better when I'm angry\./gi,"Keep fucking talking. I swing better when I'm angry."],[/Finally, something smart out of your mouth\./gi,"Finally, something smart out of your fucking mouth."],[/Then you must be the appetizer\./gi,"Then you must be the fucking appetizer."],[/I'm the house special, pal\./gi,"I'm the house special, asshole."],[/Your swing is already scrambled\./gi,"Your swing is already fucked."],[/Touch the clubhouse and security will remodel your face\./gi,"Touch the clubhouse and security will remodel your fucking face."],[/I would rather hit fairways\./gi,"I'd rather hit fairways, dumbass."],[/That was a practice swing, genius\./gi,"That was a practice swing, genius. Shit."],[/Sure it was\. Practice for what, bowling\?/gi,"Sure it was. Practice for what, fucking bowling?"],[/Judge me at the turn\./gi,"Judge me at the fucking turn."],[/I'll bring a blindfold\./gi,"I'll bring a fucking blindfold."],[/They let you in, so yes\./gi,"They let your ass in, so yes."],[/I earned my spot\. You bought yours/gi,"I earned my fucking spot. You bought yours"],[/Then start swinging\. This crowd is asleep\./gi,"Then start swinging, asshole. This crowd is asleep."],[/My card is fine\. Your future is not\./gi,"My card is fine. Your future is fucked."],[/Big talk from a guy/gi,"Big talk from a bastard"],[/I'm here to golf, not to model\./gi,"I'm here to golf, not to fucking model."],[/Good\. Because the modeling agency called\. They passed\./gi,"Good. Because the modeling agency called. They passed, asshole."],[/The ninth\? You won't last three holes\./gi,"The ninth? You won't last three fucking holes."],[/And yours is your face\./gi,"And yours is your ugly fucking face."],[/Still lower than your IQ\./gi,"Still lower than your shit IQ."],[/Talk is cheap\. Tee it up\./gi,"Talk is cheap. Tee the fuck up."],[/Polite\. The board loves polite\. It won't save your card\./gi,"Polite. The board loves a polite little bitch. It won't save your fucking card."],[/Silence\? Smart\. Less for me to use later\./gi,"Silence? Smart. Less shit for me to use later."],[/You just put hands on a Cole at Dawn Ridge\./gi,"You just put your fucking hands on a Cole at Dawn Ridge."],[/That exemption had Cole written on it, Rook\./gi,"That exemption had Cole written on it, you lucky bastard."],[/It lasts one round\./gi,"It lasts one fucking round."],[/I'm glad to be here\./gi,"I'm damn glad to be here."],[/May the better golfer win, Vince\./gi,"May the better bastard win, Vince."],[/Smart\. Less for me to use later\./gi,"Smart. Less shit for me to use later."],[/\bheck\b/gi,"hell"],[/\bdarn(ed)?\b/gi,"damn$1"],[/\bgarbage\b/gi,"shit"],[/\bnonsense\b/gi,"bullshit"],[/\bcrap\b/gi,"shit"],[/\bsucks\b/gi,"sucks ass"],[/\bguy\b/gi,"bastard"],[/\bguys\b/gi,"bastards"],[/\bpal\b/gi,"asshole"],[/\bchamp\b/gi,"asshole"],[/\bclown\b/gi,"dumbass"],[/\bidiot\b/gi,"stupid prick"],[/\bfreak(ing)?\b/gi,"fuck$1"],[/\bshut up\b/gi,"shut the fuck up"]];function Xy(s){if(!Ed||!s)return s;let e=s;for(const[t,n]of Wy)e=e.replace(t,n);return e}function $y(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,256,256);for(let r=0;r<64;r++)for(let o=0;o<64;o++){const a=(o+r)%2===0?142:112;e.fillStyle=`rgb(${a},${a},${a})`,e.fillRect(o*4,r*4,4,4)}let t=1234567;const n=()=>(t=t*1664525+1013904223>>>0,t/4294967296);for(let r=0;r<5200;r++){const o=96+Math.floor(n()*72);e.fillStyle=`rgba(${o},${o},${o},0.55)`,e.fillRect(Math.floor(n()*256),Math.floor(n()*256),1+n()*2,1)}for(let r=0;r<90;r++){const o=100+Math.floor(n()*50);e.fillStyle=`rgba(${o},${o},${o},0.5)`,e.fillRect(Math.floor(n()*256),Math.floor(n()*256),5+n()*14,1)}const i=new qu(s);return i.wrapS=Nn,i.wrapT=Nn,i.repeat.set(3,3),i}const qy=typeof document<"u"?$y():null;function Ad(s=!1){const e=new Pt({vertexColors:!0,roughness:1,metalness:1,bumpMap:qy,bumpScale:.34,envMapIntensity:.7});return e.onBeforeCompile=t=>{t.vertexShader=`attribute float aRough;
attribute float aMetal;
varying float vPbrRough;
varying float vPbrMetal;
varying vec3 vPbrPos;
`+t.vertexShader,t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPbrRough = aRough;
vPbrMetal = aMetal;
vPbrPos = position;`),t.fragmentShader=`varying float vPbrRough;
varying float vPbrMetal;
varying vec3 vPbrPos;
`+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(vPbrRough, 0.05, 1.0);`),t.fragmentShader=t.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = clamp(vPbrMetal, 0.0, 1.0);`),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
       ${s?`
       // Screen-filtered chevrons on the trouser panels and upper polo.
       if (abs(vPbrRough - 0.88) < 0.001 || (abs(vPbrRough - 0.80) < 0.001 && vPbrPos.y > 0.32)) {
         vec2 p = vec2(vPbrPos.x + 0.7 * vPbrPos.z, vPbrPos.y) * vec2(6.0, 9.0);
         float band = p.y + 1.3 * abs(fract(p.x + 0.32 * p.y) - 0.5);
         float stripe = abs(fract(band) - 0.5);
         float aa = max(fwidth(band), 0.008);
         float k = mod(floor(band), 3.0);
         vec3 ink = k < 1.0 ? vec3(0.01,0.64,0.93) : k < 2.0 ? vec3(0.96,0.018,0.29) : vec3(0.87,0.96,0.09);
         diffuseColor.rgb = mix(vec3(0.012,0.018,0.065), ink, (1.0-smoothstep(0.07,0.07+aa,stripe)) * (1.0-smoothstep(0.25,0.8,aa)));
       }`:""}
       float pbrCloth = smoothstep(0.64, 0.84, vPbrRough) * (1.0 - smoothstep(0.04, 0.2, vPbrMetal));
       float pbrAA = clamp(1.0 - max(fwidth(vPbrPos.x * 540.0), fwidth(vPbrPos.y * 420.0)) * 0.55, 0.0, 1.0);
       float pbrWeave = sin(vPbrPos.x * 540.0 + vPbrPos.y * 120.0) * sin(vPbrPos.z * 540.0 - vPbrPos.y * 150.0);
       float pbrTwill = sin((vPbrPos.x + vPbrPos.y * 0.6 - vPbrPos.z) * 310.0 + sin(vPbrPos.y * 80.0) * 1.5);
       diffuseColor.rgb *= 1.0 + (pbrWeave * 0.05 + pbrTwill * 0.03) * pbrCloth * pbrAA;
       // Skin micro-tone: warm cheeks, softer orbital sockets and a touch of nose/chin warmth.
       float pbrWarm = smoothstep(0.03, 0.13, diffuseColor.r - diffuseColor.b) * smoothstep(0.05, 0.16, diffuseColor.r);
       float pbrSkin = smoothstep(0.4, 0.5, vPbrRough) * (1.0 - smoothstep(0.6, 0.72, vPbrRough))
                    * (1.0 - smoothstep(0.04, 0.16, vPbrMetal)) * pbrWarm;
       float pbrFace = pbrSkin * step(0.0, vPbrPos.z) * step(abs(vPbrPos.x), 0.12)
                    * step(vPbrPos.y, 0.135) * step(-0.135, vPbrPos.y);
       vec2 faceP = vPbrPos.xy;
       float cheek = exp(-dot((faceP - vec2(0.05, -0.012)) / vec2(0.03, 0.026), (faceP - vec2(0.05, -0.012)) / vec2(0.03, 0.026)))
                   + exp(-dot((faceP - vec2(-0.05, -0.012)) / vec2(0.03, 0.026), (faceP - vec2(-0.05, -0.012)) / vec2(0.03, 0.026)));
       diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 0.93, 0.91) + vec3(0.016, 0.0, 0.0), clamp(cheek, 0.0, 1.0) * pbrFace * 0.45);
       float orbit = exp(-dot((faceP - vec2(0.036, 0.021)) / vec2(0.026, 0.016), (faceP - vec2(0.036, 0.021)) / vec2(0.026, 0.016)))
                   + exp(-dot((faceP - vec2(-0.036, 0.021)) / vec2(0.026, 0.016), (faceP - vec2(-0.036, 0.021)) / vec2(0.026, 0.016)));
       diffuseColor.rgb *= 1.0 - clamp(orbit, 0.0, 1.0) * pbrFace * 0.1;
       float browShadow = exp(-dot((faceP - vec2(0.0, 0.038)) / vec2(0.06, 0.01), (faceP - vec2(0.0, 0.038)) / vec2(0.06, 0.01)));
       diffuseColor.rgb *= 1.0 - browShadow * pbrFace * 0.05;`),t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
       {
         float ndvP = saturate(dot(geometryNormal, geometryViewDir));
         float fresP = pow(1.0 - ndvP, 3.0);
         vec3 baseP = diffuseColor.rgb;
         float skinP = pbrSkin;
         // Warm subsurface scatter at skin and leather silhouettes.
         reflectedLight.directDiffuse += baseP * vec3(1.0, 0.44, 0.26) * skinP * fresP * 0.34;
         // Velvet-like cloth sheen and fuzz lift.
         float fuzzP = pow(1.0 - ndvP, 2.2) * pbrCloth;
         reflectedLight.indirectDiffuse += baseP * vec3(0.62, 0.7, 0.82) * fuzzP * 0.3;
         // Soft wrapped key light on skin fills the shadow side without flattening form.
         reflectedLight.directDiffuse += baseP * vec3(1.0, 0.6, 0.44) * skinP * 0.045 * (1.0 - ndvP);
         // Cool sky rim on cloth, warm rim on skin, crisp edge on metal.
         vec3 rimP = mix(vec3(0.5, 0.72, 1.0), vec3(1.0, 0.86, 0.7), clamp(skinP + vPbrMetal * 0.7, 0.0, 1.0));
         float rimAmt = fresP * (0.26 + 0.55 * vPbrMetal + 0.2 * pbrCloth);
         reflectedLight.directDiffuse += (baseP * 1.45 + vec3(0.026)) * rimP * rimAmt;
       }`)},e.customProgramCacheKey=()=>s?"golfer-prism":"pbr-vertex-rough-metal-v3",Td(e),e}const Yy=Ad();function Ol(s,e){const t=s.children.filter(a=>a.isMesh),n=(a,l)=>{const c=a.attributes.position.count,h=a.attributes.position,u=a.attributes.normal,f=new Float32Array(c*3);for(let d=0;d<c;d++){const _=.9+.1*((u?u.getY(d):1)*.5+.5),g=Math.sin(h.getX(d)*31.7+h.getY(d)*17.3)*Math.sin(h.getY(d)*23.9-h.getZ(d)*27.1)*Math.sin(h.getZ(d)*29.3+h.getX(d)*13.7),m=_*(1+g*.025);f[d*3]=l.r*m,f[d*3+1]=l.g*m,f[d*3+2]=l.b*m}a.setAttribute("color",new Ft(f,3))};if(t.length===1){const a=t[0],l=Array.isArray(a.material)?a.material[0]:a.material,c=l.color??new Re(16777215),h=a.geometry.attributes.position.count;return a.geometry.attributes.color||n(a.geometry,c),ou(a.geometry,h,l.roughness??.8,l.metalness??.02),a.material=e,!1}if(t.length<2)return!1;const i=[];for(const a of t){a.updateMatrix();const l=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();l.applyMatrix4(a.matrix),l.deleteAttribute("uv1"),l.deleteAttribute("tangent");const c=Array.isArray(a.material)?a.material[0]:a.material,h=c.color??new Re(16777215),u=l.attributes.position.count;n(l,h),ou(l,u,c.roughness??.8,c.metalness??.02),i.push(l),s.remove(a),a.geometry.dispose()}const r=xd(i,!1);for(const a of i)a.dispose();if(!r)return!1;const o=new tt(r,e);return o.castShadow=!0,o.receiveShadow=!0,s.add(o),!0}function ou(s,e,t,n){const i=new Float32Array(e),r=new Float32Array(e);i.fill(t),r.fill(n),s.setAttribute("aRough",new Ft(i,1)),s.setAttribute("aMetal",new Ft(r,1))}const Zy={cinderkin:"Cinderkin",veilborn:"Veilborn",ionid:"Ionid",europan:"Europan",titanid:"Titanid",riftborn:"Riftborn",abyssal:"Abyssal",plutonid:"Plutonid"},Ky="species-";function jy(s){return`${Ky}${s}`}const Zs={skin:13211247,shirt:1986426,pants:15129797,cap:15920349,shoes:2499616,accent:14202218,hairColor:3877149,hairStyle:"swept",hat:"cap",rigId:"player"},Bl={clubhouse:Zs,alpine:{...Zs,shirt:6892354,pants:3750731,cap:14404009,glasses:"wire",hat:"beanie",longSleeve:!0},links:{...Zs,shirt:3299405,pants:13873277,cap:5785658,hat:"visor",hairStyle:"wavy",glasses:"aviator"},orbital:{...Zs,shirt:10379829,pants:2634311,cap:11784410,hat:"cap",longSleeve:!0}},nM={skin:10645578,shirt:1842466,pants:3027515,cap:10235687,shoes:1381653,accent:14729584,sunglasses:!0,glasses:"aviator",hairColor:1972502,hairStyle:"short",hat:"cap",rigId:"rival"};function Ke(s,e=.8,t=.02){return new Pt({color:s,roughness:e,metalness:t})}const Rt={steel:new Pt({color:13819102,roughness:.2,metalness:.92}),grip:new Pt({color:1382935,roughness:.94}),head:new Pt({color:2304042,roughness:.32,metalness:.7}),titanium:new Pt({color:4806762,roughness:.24,metalness:.88}),shaft:new Pt({color:14276557,roughness:.22,metalness:.85}),red:new Pt({color:11680814,roughness:.72}),white:new Pt({color:15657693,roughness:.68}),blue:new Pt({color:2774397,roughness:.68}),wood:new Pt({color:7229746,roughness:.86}),lens:new Pt({color:7128280,roughness:.12,metalness:.5})};function iM(s){const e=new wt;if(s==="driver"){const t=new tt(new rt(.011,.007,1.02,8),Rt.shaft);t.position.y=.51;const n=new tt(new rt(.021,.019,.25,8),Rt.grip);n.position.y=.9;const i=new tt(new ae(.135,14,10),Rt.titanium);i.scale.set(1.05,.72,1.25),i.position.set(.05,.03,.04);const r=new tt(new Be(.02,.1,.2),Rt.steel);r.position.set(.16,.03,.04),e.add(t,n,i,r)}else if(s==="putter"){const t=new tt(new rt(.012,.009,.94,7),Rt.shaft);t.position.y=.47;const n=new tt(new rt(.02,.02,.22,8),Rt.grip);n.position.y=.86;const i=new tt(new Be(.12,.045,.2),Rt.steel);i.position.set(0,.025,.07),e.add(t,n,i)}else if(s==="retriever"){const t=new tt(new rt(.015,.014,1.5,7),Rt.shaft);t.position.y=.75;const n=new tt(new rt(.025,.025,.24,7),Rt.grip);n.position.y=1.28;const i=new tt(new Qe(.095,.022,6,14),Rt.steel);i.rotation.x=Math.PI/2,i.position.y=.02,e.add(t,n,i)}else if(s==="umbrella"){const t=new tt(new rt(.018,.014,1.25,7),Rt.grip);t.position.y=.62;const n=new tt(new pt(.58,.36,14,1,!0),Rt.red);n.position.y=1.26;const i=new tt(new rt(.012,.008,.2,5),Rt.steel);i.position.y=1.5,e.add(t,n,i)}else if(s==="rangefinder"){const t=new tt(new Be(.18,.12,.22),Rt.head);t.position.y=.09;const n=new tt(new rt(.048,.052,.06,12),Rt.lens);n.rotation.x=Math.PI/2,n.position.set(0,.09,.13),e.add(t,n)}else if(s==="ball"){const t=new tt(new ae(.065,12,10),Rt.white);t.position.y=.065,e.add(t)}else if(s==="flagstick"){const t=new tt(new rt(.014,.012,1.85,7),Rt.shaft);t.position.y=.92;const n=new tt(new vr(.56,.32),Rt.red);n.position.set(.29,1.68,0),e.add(t,n)}else{const t=new tt(new Be(.6,.4,.38),Rt.blue);t.position.y=.21;const n=new tt(new Be(.62,.075,.4),Rt.white);n.position.y=.44;const i=new tt(new Qe(.13,.022,5,12),Rt.steel);i.rotation.x=Math.PI/2,i.position.y=.52,e.add(t,n,i)}return Ol(e,Yy),e.traverse(t=>{const n=t;n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0)}),e}function V(s,e,t=0,n=0,i=0){const r=new tt(s,e);return r.position.set(t,n,i),r.castShadow=!0,r.receiveShadow=!0,r}function ro(s,e,t,n=0){s.computeBoundingBox();const i=s.boundingBox,r=Math.max(1e-4,i.max.y-i.min.y),o=s.attributes.position;for(let a=0;a<o.count;a++){const l=(o.getY(a)-i.min.y)/r,c=e+(t-e)*l+Math.sin(l*Math.PI)*n;o.setX(a,o.getX(a)*c),o.setZ(a,o.getZ(a)*c)}return o.needsUpdate=!0,s.computeVertexNormals(),s}function ui(s,e,t,n=0){const i=s.attributes.position,r=s.attributes.normal;for(let o=0;o<i.count;o++){const a=i.getX(o),l=i.getY(o),c=i.getZ(o),u=(Math.sin(l*t+n)*.55+Math.sin((a+c)*t*.7+l*t*.35+n*2.1)*.3+Math.sin(Math.atan2(c,a)*3+l*t*.5+n)*.25)*e;i.setXYZ(o,a+r.getX(o)*u,l+r.getY(o)*u,c+r.getZ(o)*u)}return i.needsUpdate=!0,s.computeVertexNormals(),s}function di(s,e,t){const n=new sc(s.map(([i,r])=>new he(i,r)));return new ac(n.getPoints(t),e)}function Jy(){const s=di([[.004,0],[.15,0],[.167,.038],[.161,.1],[.159,.18],[.17,.28],[.189,.38],[.207,.46],[.217,.515],[.208,.568],[.177,.615],[.123,.642],[.072,.658]],36,34);return s.scale(1.04,1,.78),ui(s,.0028,30,1.7)}function Kn(s,e,t){const n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)}function bt(s,e,t,n,i,r){const o=(s-t)/i,a=(e-n)/r;return Math.exp(-(o*o+a*a))}const Rd=.095,Cd=.122,Ld=.108,Pd=.006;function Id(s,e){const t=Math.abs(s);let n=0;n+=.0072*bt(s,e,.053,-.006,.025,.019),n+=.0072*bt(s,e,-.053,-.006,.025,.019),n+=.0082*bt(s,e,.034,.038,.031,.0105),n+=.0082*bt(s,e,-.034,.038,.031,.0105),n+=.0026*bt(s,e,0,.038,.014,.012),n-=.0105*bt(s,e,.035,.018,.024,.0145),n-=.0105*bt(s,e,-.035,.018,.024,.0145),n-=.0028*bt(s,e,.074,.036,.018,.024),n-=.0028*bt(s,e,-.074,.036,.018,.024);const i=Kn(.058,.033,e)*Kn(-.055,-.036,e);return n+=.0115*i*Math.exp(-(s*s)/(.012*.012)),n+=.021*bt(s,e,0,-.038,.016,.0135),n+=.0068*bt(t,e,.0135,-.0435,.008,.007),n-=.0028*bt(t,e,.0215,-.0455,.0045,.0075),n-=.004*bt(t,e,.029,-.056,.006,.018),n+=.0048*bt(s,e,0,-.061,.035,.021),n-=.0024*bt(s,e,0,-.0525,.005,.01),n+=.0042*bt(s,e,0,-.0615,.023,.0055),n+=.004*bt(s,e,0,-.074,.019,.006),n-=.0024*bt(s,e,0,-.0675,.028,.0022),n+=.0085*bt(s,e,0,-.099,.023,.016),n-=.002*bt(s,e,0,-.083,.018,.006),n}function fi(s,e){const t=Math.max(-.995,Math.min(.995,s/Rd)),n=Math.max(-.995,Math.min(.995,(e-Pd)/Cd)),i=Math.sqrt(Math.max(0,1-t*t-n*n));return i*Ld+Id(s,e)*Kn(.02,.55,i)}function Qy(){const s=new ae(1,52,40),e=s.attributes.position;for(let t=0;t<e.count;t++){const n=e.getX(t),i=e.getY(t),r=e.getZ(t),o=Kn(.02,.55,r),a=n*Rd,l=i*Cd+Pd;let c=a,h=l,u=r*Ld;const f=Kn(-.1,-.92,i);c*=1-.14*f*(.45+.55*o),u-=.01*Kn(-.15,-.9,i)*Kn(.15,.85,-r),c+=Math.sign(c)*.009*bt(Math.abs(a),l,.072,-.072,.022,.021)*o,c+=Math.sign(c)*.005*bt(Math.abs(a),l,.03,-.098,.022,.018)*o,c*=1-.085*bt(Math.abs(a),l,.054,-.052,.018,.024)*o,u+=Id(a,l)*o,h-=.003*bt(a,l,0,-.11,.024,.016)*o,e.setXYZ(t,c,h,u)}return e.needsUpdate=!0,s.computeVertexNormals(),s}function ex(s,e,t){const n=new ju(s.map(([_,g,m])=>new R(_,g,m))),i=8,r=6,o=[],a=[],l=[],c=new R(0,.02,-.012),h=new R,u=new R,f=new R,d=new R;for(let _=0;_<=i;_++){const g=_/i,m=n.getPoint(g);h.copy(n.getTangent(g)).normalize(),d.copy(m).sub(c).normalize(),u.crossVectors(h,d),u.lengthSq()<1e-5&&u.set(1,0,0),u.normalize(),f.crossVectors(u,h).normalize();const y=(.36+.64*Math.sin(Math.PI*g))*(1-.86*Math.pow(g,7));for(let x=0;x<=r;x++){const v=x/r*Math.PI*2,S=Math.cos(v)*e*y,A=Math.sin(v)*t*y;o.push(m.x+u.x*S+f.x*A,m.y+u.y*S+f.y*A,m.z+u.z*S+f.z*A),a.push(g,x/r)}}for(let _=0;_<i;_++)for(let g=0;g<r;g++){const m=_*(r+1)+g,y=m+1,x=m+r+1,v=x+1;l.push(m,x,y,y,x,v)}const p=new yt;return p.setAttribute("position",new We(o,3)),p.setAttribute("uv",new We(a,2)),p.setIndex(l),p.computeVertexNormals(),p}function Pe(s,e,t,n,i){const r=V(ex(t,n,i),e);return s.add(r),r}function Xs(s,e,t,n){const o=[],a=[],l=[],u=(_,g,m)=>{const y=_*e,x=.082+s*g*(.72+.28*Math.cos(y*.9)),v=Math.abs(_),S=-t*(Math.pow(v,1.8)*.86+.2*g*g)-n*m;return[Math.sin(y)*x,S,Math.cos(y)*x+.012]};for(let _=0;_<2;_++)for(let g=0;g<=6;g++)for(let m=0;m<=22;m++){const[y,x,v]=u(m/22*2-1,g/6,_);o.push(y,x,v),a.push(m/22,g/6)}const f=(_,g,m)=>_*161+g*23+m;for(let _=0;_<2;_++)for(let g=0;g<6;g++)for(let m=0;m<22;m++){const y=f(_,g,m),x=y+1,v=y+23,S=v+1;_===0?l.push(y,v,x,x,v,S):l.push(y,x,v,x,S,v)}const d=(_,g,m,y)=>{l.push(_,g,m,g,y,m,_,m,g,g,m,y)};for(let _=0;_<22;_++)d(f(0,0,_),f(0,0,_+1),f(1,0,_),f(1,0,_+1)),d(f(0,6,_),f(0,6,_+1),f(1,6,_),f(1,6,_+1));for(let _=0;_<6;_++)d(f(0,_,0),f(0,_+1,0),f(1,_,0),f(1,_+1,0)),d(f(0,_,22),f(0,_+1,22),f(1,_,22),f(1,_+1,22));const p=new yt;return p.setAttribute("position",new We(o,3)),p.setAttribute("uv",new We(a,2)),p.setIndex(l),p.computeVertexNormals(),p}function Pa(s,e,t,n){const i=new rt(s,s*1.015,e,t*4,3,!0),r=i.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),l=r.getZ(o),c=Math.atan2(l,a),h=Math.hypot(a,l)||1,u=1+n/s*(.55+.45*Math.cos(c*t));r.setX(o,a/h*h*u),r.setZ(o,l/h*h*u)}return r.needsUpdate=!0,i.computeVertexNormals(),i}function tx(){const t=[],n=[],i=[];for(let a=0;a<=12;a++){const l=a/12,c=.04+.019*Math.sin(Math.PI*Math.pow(l,.75))*(1-.25*l),h=.074-.05*Math.pow(l,2.2)+.01*Math.sin(Math.PI*l);for(let u=0;u<=12;u++){const f=u/12*Math.PI;t.push(-Math.cos(f)*c,Math.sin(f)*h,-.082+l*.285),n.push(u/12,l)}}for(let a=0;a<12;a++)for(let l=0;l<12;l++){const c=a*13+l,h=c+1,u=c+13,f=u+1;i.push(c,u,h,h,u,f)}const o=new yt;return o.setAttribute("position",new We(t,3)),o.setAttribute("uv",new We(n,2)),o.setIndex(i),o.computeVertexNormals(),o}function au(){const s=new rc;s.moveTo(-.036,-.086),s.quadraticCurveTo(0,-.099,.036,-.086),s.bezierCurveTo(.06,-.064,.063,.018,.055,.068),s.bezierCurveTo(.066,.108,.064,.168,.038,.195),s.quadraticCurveTo(0,.214,-.038,.195),s.bezierCurveTo(-.064,.168,-.066,.108,-.055,.068),s.bezierCurveTo(-.063,.018,-.06,-.064,-.036,-.086);const e=new oc(s,{depth:.026,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2,curveSegments:10});return e.rotateX(Math.PI/2),e.translate(0,.006,0),e}function sM(s){switch(s){case"DR":return"driver";case"3W":case"5W":return"wood";case"3H":case"4H":return"hybrid";case"PW":case"GW":case"SW":case"LW":return"wedge";case"PT":return"putter";default:return s.endsWith("I")?"iron":"driver"}}const An=Dd(),fc=["grip","swingArc","torsoX","torsoY","torsoZ","torsoPy","headX","headY","headZ","armLX","armLY","armLZ","armRX","armRY","armRZ","elbowLX","elbowLY","elbowRX","elbowRY","legLX","legLZ","legRX","legRZ","kneeLX","kneeRX","clubX","clubY","clubZ"];function Dd(){return{grip:0,swingArc:0,torsoX:.02,torsoY:0,torsoZ:0,torsoPy:1.03,headX:0,headY:0,headZ:0,armLX:.04,armLY:0,armLZ:-.08,armRX:.04,armRY:0,armRZ:.08,elbowLX:-.14,elbowLY:0,elbowRX:-.14,elbowRY:0,legLX:0,legLZ:0,legRX:0,legRZ:0,kneeLX:0,kneeRX:0,clubX:-.44,clubY:0,clubZ:0}}function us(){return Dd()}function Qt(s,e){for(const t of fc)s[t]=e[t]}function en(s,e,t,n){for(const i of fc)s[i]=e[i]+(t[i]-e[i])*n}const $n=s=>s<0?0:s>1?1:s,Dt=(s,e,t)=>s<e?e:s>t?t:s,Nt=s=>{const e=$n(s);return e*e*(3-2*e)},ds=s=>1-Math.pow(1-$n(s),3),Oo=["hips","spine","chest","neck","head","upperArmL","lowerArmL","upperArmR","lowerArmR","upperLegL","lowerLegL","footL","upperLegR","lowerLegR","footR"],nx={hips:[-.9,0,0],spine:[-.24,0,0],chest:[-.18,0,0],neck:[.32,0,0],head:[.44,0,0],upperArmL:[-.22,.24,-.62],lowerArmL:[0,-.38,0],upperArmR:[-.22,-.24,.62],lowerArmR:[0,.38,0],upperLegL:[-.5,0,.06],lowerLegL:[1.06,0,0],footL:[.34,0,0],upperLegR:[-.5,0,-.06],lowerLegR:[1.06,0,0],footR:[.34,0,0]},ix=.36,sx={hips:[.06,0,0],spine:[.22,0,0],chest:[.2,0,0],neck:[-.16,0,0],head:[-.14,0,0],upperArmL:[-2.28,.22,-.34],lowerArmL:[0,-1.32,0],upperArmR:[-2.28,-.22,.34],lowerArmR:[0,1.32,0],upperLegL:[-.16,0,.05],lowerLegL:[.32,0,0],footL:[-.14,0,0],upperLegR:[-.16,0,-.05],lowerLegR:[.32,0,0],footR:[-.14,0,0]},rx={hips:[-1.5,.06,.08],spine:[.14,.02,.02],chest:[.1,0,0],neck:[.12,.04,0],head:[.14,.06,.04],upperArmL:[.1,.05,-.55],lowerArmL:[0,-.55,0],handL:[0,0,-.06],upperArmR:[.1,-.05,.5],lowerArmR:[0,.65,0],handR:[0,0,.06],upperLegL:[-.2,-.06,.14],lowerLegL:[.38,0,0],footL:[.12,0,0],upperLegR:[-.3,.06,-.1],lowerLegR:[.62,0,0],footR:[.16,0,0]},li=s=>({...rx,...s}),oo=[{roll:0,pose:li({spine:[.04,-.05,.02],chest:[.02,-.04,0],neck:[.05,.32,0],head:[.06,.55,.08],upperArmL:[.02,.28,-1.25],lowerArmL:[0,-.16,0],upperArmR:[.04,-.3,1.18],lowerArmR:[0,.2,0],upperLegL:[-.06,-.08,.36],lowerLegL:[.12,0,0],footL:[.2,.2,0],upperLegR:[-.1,.08,-.32],lowerLegR:[.18,0,0],footR:[.2,-.2,0]})},{roll:.06,pose:li({spine:[.08,.2,.05],chest:[.05,.18,.03],neck:[.08,-.3,0],head:[.1,-.5,.04],upperArmL:[-.3,.65,-.42],lowerArmL:[0,-1.45,0],upperArmR:[.06,-.34,.95],lowerArmR:[0,.5,0],upperLegL:[-.6,-.1,.24],lowerLegL:[1.1,0,0],footL:[.25,0,0],upperLegR:[-.14,.12,-.16],lowerLegR:[.3,0,0]})},{roll:-.06,pose:li({spine:[.04,.1,-.05],chest:[-.03,.1,-.04],neck:[.04,.25,0],head:[.05,.36,.12],upperArmL:[-2.55,.2,-.35],lowerArmL:[0,-.4,0],upperArmR:[.06,-.25,.85],lowerArmR:[0,.45,0],upperLegL:[-.04,-.05,.14],lowerLegL:[.08,0,0],footL:[.24,.1,0],upperLegR:[-.22,.12,-.2],lowerLegR:[.46,0,0]})},{roll:-1.3,pose:li({spine:[.34,.05,0],chest:[.3,.05,0],neck:[.16,.1,0],head:[.2,.2,.06],upperArmL:[-.7,.5,-.3],lowerArmL:[0,-1.5,0],upperArmR:[-.5,-.3,.45],lowerArmR:[0,1.35,0],upperLegL:[-.95,-.05,.12],lowerLegL:[1.35,0,0],upperLegR:[-.8,.05,-.12],lowerLegR:[1.2,0,0]})},{roll:1.25,pose:li({spine:[.16,-.12,-.06],chest:[.1,-.1,-.04],neck:[.08,-.2,0],head:[.12,-.36,.05],upperArmL:[-.9,.3,-.5],lowerArmL:[0,-1.1,0],upperArmR:[.05,-.4,.8],lowerArmR:[0,.4,0],upperLegL:[-.5,0,.15],lowerLegL:[.95,0,0],upperLegR:[-.1,.08,-.16],lowerLegR:[.22,0,0]})},{roll:Math.PI-.08,pose:li({spine:[.04,.06,.03],chest:[0,.04,.02],neck:[.1,-.35,0],head:[.06,-.6,-.06],upperArmL:[-.25,.5,-1.05],lowerArmL:[0,-.7,0],upperArmR:[-.2,-.55,1],lowerArmR:[0,.75,0],upperLegL:[-.08,-.06,.26],lowerLegL:[.3,0,0],upperLegR:[-.14,.08,-.22],lowerLegR:[.5,0,0]})},{roll:Math.PI+.1,pose:li({spine:[.08,-.2,.05],chest:[.05,-.14,.03],neck:[.1,.3,0],head:[.08,.5,.05],upperArmL:[-1,.55,-.5],lowerArmL:[0,-1.7,0],upperArmR:[-.7,-.5,.55],lowerArmR:[0,1.55,0],upperLegL:[-.2,-.12,.5],lowerLegL:[.9,0,0],upperLegR:[-.04,.06,-.1],lowerLegR:[.14,0,0]})},{roll:.14,pose:li({spine:[.08,.42,-.08],chest:[.04,.34,-.06],neck:[.06,-.2,0],head:[.1,-.3,.08],upperArmL:[-2.3,.3,-.7],lowerArmL:[0,-.9,0],upperArmR:[.1,-.5,1.1],lowerArmR:[0,1,0],upperLegL:[-.42,-.2,.3],lowerLegL:[.95,0,0],upperLegR:[-.06,.25,-.36],lowerLegR:[.05,0,0]})}];function ox(s){return Nt(s/.09)*(1-Nt((s-.64)/.36))}const Nd={hips:[.04,.12,0],spine:[.04,.05,0],chest:[.02,.04,0],neck:[-.04,-.08,0],head:[-.04,-.12,0],upperArmL:[-.78,-.14,-1],lowerArmL:[0,-1.68,0],upperArmR:[-.58,.16,1.02],lowerArmR:[0,1.78,0],upperLegL:[-.12,0,.05],lowerLegL:[.24,0,0],footL:[-.1,0,0],upperLegR:[-1.42,.08,-.06],lowerLegR:[1.78,0,0],footR:[.35,0,0]},Ud={hips:[-.16,.34,0],spine:[-.16,.1,0],chest:[-.06,.1,0],neck:[.1,-.2,0],head:[.08,-.3,0],upperArmL:[-.42,-.3,-1.05],lowerArmL:[0,-1.15,0],upperArmR:[.42,-.32,1.2],lowerArmR:[0,.95,0],upperLegL:[.1,0,.05],lowerLegL:[.1,0,0],footL:[-.06,0,0],upperLegR:[-1.8,.1,-.05],lowerLegR:[.04,0,0],footR:[.4,0,0]},Fd={hips:[-.04,.18,0],spine:[-.02,.05,0],chest:[0,.04,0],neck:[-.02,-.1,0],head:[-.02,-.16,0],upperArmL:[-.62,-.2,-1],lowerArmL:[0,-1.45,0],upperArmR:[-.2,.05,1.08],lowerArmR:[0,1.3,0],upperLegL:[-.06,0,.05],lowerLegL:[.18,0,0],footL:[-.08,0,0],upperLegR:[-.62,.06,-.05],lowerLegR:[.95,0,0],footR:[.15,0,0]};function pc(s){const e={};for(const t of Oo){const n=t.endsWith("L")?`${t.slice(0,-1)}R`:t.endsWith("R")?`${t.slice(0,-1)}L`:t,i=s[n];i&&(e[t]=[i[0],-i[1],-i[2]])}return e}const ax=pc(Nd),lx=pc(Ud),cx=pc(Fd),fs={};for(const s of Oo)fs[s]=[0,0,0];function lu(s,e,t,n){for(const i of Oo){const r=e[i],o=t[i],a=s[i];!r||!o||(a[0]=r[0]+(o[0]-r[0])*n,a[1]=r[1]+(o[1]-r[1])*n,a[2]=r[2]+(o[2]-r[2])*n)}}function cu(s,e){for(const t of Oo){const n=e[t],i=s[t];n&&(i[0]=n[0],i[1]=n[1],i[2]=n[2])}}function hx(s,e){const t=s.species;if(!t)return;const n=(l,c=.6,h=.1)=>{const u=Ke(l,c,h);return e.materials.push(u),u},i=(l,c)=>new Re(l).multiplyScalar(c).getHex(),r=(l,c,h)=>new Re(l).lerp(new Re(c),h).getHex(),o=(l,c,h,u=0,f=0,d=0,p=0,_=0,g=0,m=1,y=1,x=1)=>{const v=V(c,h,u,f,d);return v.rotation.set(p,_,g),v.scale.set(m,y,x),l.add(v),v},a=r(s.accent,16777215,.52);switch(t){case"cinderkin":{const l=n(2169372,.45,.35),c=n(3813427,.38,.3),h=n(s.accent,.28,.45),u=n(a,.2,.25),f=n(i(s.skin,.7),.56,.08);o(e.head,new Eo(.108,1),e.skin,0,.005,0,0,0,0,.86,1.12,.92),o(e.head,new Be(.09,.05,.07),f,0,-.078,.032,.22,0,0),Pe(e.head,l,[[-.085,.045,.032],[-.04,.058,.076],[0,.06,.088],[.04,.058,.076],[.085,.045,.032]],.013,.008);for(const d of[-1,1])o(e.head,new Be(.038,.011,.012),u,d*.038,.022,.094,0,d*.3,d*-.24),o(e.head,new Be(.04,.017,.008),l,d*.038,.033,.094,0,d*.3,d*-.24),Pe(e.head,h,[[d*.07,.04,.052],[d*.086,0,.062],[d*.06,-.045,.08]],.0045,.0035);o(e.head,new Be(.054,.009,.01),l,0,-.054,.098,.08,0,0);for(const d of[-1,1])Pe(e.head,l,[[d*.055,.082,.008],[d*.1,.14,-.01],[d*.12,.198,-.05],[d*.104,.248,-.098]],.024,.018),Pe(e.head,c,[[d*.062,.09,.018],[d*.098,.142,0],[d*.112,.188,-.032]],.008,.006),Pe(e.head,l,[[d*.078,.058,-.028],[d*.122,.108,-.062],[d*.144,.164,-.105]],.016,.012),Pe(e.head,h,[[d*.06,.095,.022],[d*.088,.14,.012],[d*.103,.186,-.02],[d*.101,.214,-.052]],.0045,.0035),o(e.torso,new ae(.1,10,8),l,d*.232,.56,0,0,0,d*.18,1.12,.52,1.04),o(e.torso,new ae(.072,8,6),c,d*.215,.6,-.01,0,0,d*.25,1.05,.5,1),Pe(e.torso,h,[[d*.19,.552,.072],[d*.236,.568,.03],[d*.262,.542,-.022]],.0055,.0035);o(e.head,new pt(.042,.12,5),l,0,.162,-.03,-.42,0,0,1,1,.62),Pe(e.torso,h,[[-.03,.585,.128],[-.008,.53,.153],[.018,.47,.164],[-.02,.41,.166],[.012,.34,.16],[-.008,.265,.148]],.008,.0042),Pe(e.torso,h,[[.018,.47,.164],[.075,.448,.142],[.118,.412,.112]],.0055,.0032),Pe(e.torso,h,[[-.02,.41,.166],[-.08,.385,.14],[-.122,.35,.106]],.0055,.0032),o(e.torso,new tn(.032,0),u,0,.47,.172,0,0,0,.72,1.15,.45);for(let d=0;d<4;d++)o(e.torso,new pt(.036-d*.005,.105-d*.012,5),d%2?c:l,0,.56-d*.09,-.145-d*.006,-1-d*.06,0,0,1,1,.7);for(const d of[-1,1]){const p=d<0?e.elbowL:e.elbowR;o(p,new Qe(.048,.007,6,14),h,0,-.115,.003,Math.PI/2,0,0,1,1,.78),o(p,new pt(.026,.09,5),l,d*.058,-.085,-.004,-.2,0,d*-1.25,.7,1,.8)}break}case"veilborn":{const l=n(13141566,.32,.7),c=n(8345128,.4,.62),h=n(15770684,.16,.5),u=n(16765562,.14,.45),f=n(2055782,.5,.35),d=n(a,.12,.4),p=n(1450788,.38,.35);o(e.head,new ae(.1,16,12),e.skin,0,-.005,.01,0,0,0,1.08,.96,1.04),o(e.head,new rt(.042,.05,.05,12),f,0,-.058,.082,Math.PI/2,0,0,1,1,.8),o(e.head,new Ct(.026,12),p,0,-.058,.111);for(const g of[-.046,-.058,-.07])o(e.head,new Be(.036,.005,.008),l,0,g,.114);for(const g of[-1,1])Pe(e.head,f,[[g*.043,-.055,.085],[g*.085,-.04,.06],[g*.115,-.01,.012]],.009,.007);o(e.head,new ae(1,20,12,0,Math.PI*2,0,Math.PI*.5),h,0,.078,-.008,0,0,0,.132,.115,.142),o(e.head,new Qe(.126,.013,8,24),l,0,.083,-.006,Math.PI/2,0,0,1,1,1.06),Pe(e.head,c,[[0,.105,.125],[0,.185,.04],[0,.172,-.075],[0,.105,-.14]],.012,.006);for(const g of[-1,1]){o(e.head,new rt(.034,.038,.032,12),l,g*.128,.025,-.008,0,0,Math.PI/2),o(e.head,new rt(.02,.024,.04,10),f,g*.14,.025,-.008,0,0,Math.PI/2),o(e.head,new ae(.028,10,8),l,g*.074,-.045,.072,0,g*.35,0,1,.75,.7);const m=g*.038,y=.02,x=.102;o(e.head,new Qe(.019,.0045,6,14),l,m,y,x,0,g*.14,0,1,1,.7),o(e.head,new ae(.015,10,8),d,m,y,x-.001,0,g*.14,0,1,1,.55)}const _=.101;o(e.head,new Qe(.017,.0045,6,14),l,0,.05,_,0,0,0,1,1,.7),o(e.head,new ae(.013,10,8),d,0,.05,_-.001,0,0,0,1,1,.55),o(e.torso,new Qe(.098,.028,8,22),l,0,.648,0,Math.PI/2,0,0,1,1,.92),o(e.torso,new Qe(.086,.012,6,20),f,0,.676,0,Math.PI/2,0,0,1,1,.9);for(const g of[-1,1])o(e.torso,new Gt(.055,.16,6,12),l,g*.09,.39,-.185,0,0,0,1,1,.9),o(e.torso,new Qe(.056,.01,6,14),f,g*.09,.43,-.185,Math.PI/2,0,0,1,1,.9),o(e.torso,new Qe(.056,.01,6,14),f,g*.09,.35,-.185,Math.PI/2,0,0,1,1,.9),Pe(e.torso,f,[[g*.09,.52,-.175],[g*.16,.575,-.105],[g*.205,.55,-.03]],.015,.013);o(e.torso,new rt(.038,.042,.028,14),l,.09,.43,.158,Math.PI/2,0,0),o(e.torso,new Ct(.026,14),u,.09,.43,.176);break}case"ionid":{const l=n(2763868,.45,.3),c=n(4870028,.38,.28),h=n(15770682,.42,.25),u=n(s.accent,.18,.4),f=n(a,.14,.3),d=n(i(s.skin,.86),.55,.05);o(e.head,new ae(.094,14,10),e.skin,0,.008,0,0,0,0,.86,1.16,.9),o(e.head,new pt(.05,.085,6),d,0,-.1,.032,Math.PI,0,0,.82,1,.72),o(e.head,new Be(.032,.006,.01),l,0,-.044,.083,.1,0,0);for(const p of[-1,1])o(e.head,new tn(.038,0),l,p*.038,.022,.068,0,p*.32,p*-.2,.95,.42,.35),o(e.head,new tn(.03,0),u,p*.038,.022,.076,0,p*.32,p*-.2,.95,.38,.32),o(e.head,new tn(.014,0),f,p*.038,.022,.084,0,p*.32,p*-.2,.95,.3,.25);for(const p of[-1,1]){Pe(e.head,l,[[p*.036,.1,.03],[p*.06,.19,.042],[p*.105,.27,.015],[p*.14,.315,-.03]],.016,.013),o(e.head,new ae(.028,10,8),u,p*.143,.32,-.032),o(e.head,new ae(.014,8,6),f,p*.143,.32,-.032),Pe(e.head,u,[[p*.042,.108,.04],[p*.064,.17,.05],[p*.092,.222,.032]],.004,.003),o(e.head,new pt(.04,.13,4),h,p*.112,.045,-.02,.1,0,p*-1.25,1,1,.3),o(e.head,new ae(.012,8,6),u,p*.058,.05,.07,0,0,0,1,1,.4),o(e.torso,new pt(.032,.15,5),h,p*.225,.605,0,0,0,p*-.5,1,1,.85),o(e.torso,new ae(.024,10,8),u,p*.26,.67,0),o(e.torso,new Qe(.088,.012,6,16),c,p*.228,.535,0,0,Math.PI/2,0);const _=p<0?e.elbowL:e.elbowR;o(_,new Qe(.046,.008,6,14),h,0,-.06,.003,Math.PI/2,0,0,1,1,.82),o(_,new Qe(.046,.008,6,14),u,0,-.14,.003,Math.PI/2,0,0,1,1,.82),o(_,new pt(.022,.1,4),l,p*.055,-.17,0,0,0,p*-1.9,.8,1,.5)}o(e.head,new pt(.028,.11,5),u,0,.18,.025,.28,0,0,1,1,.45),o(e.head,new pt(.034,.15,5),u,0,.19,-.025,-.08,0,0,1,1,.45),o(e.head,new pt(.03,.12,5),c,0,.16,-.075,-.55,0,0,1,1,.5),o(e.head,new tn(.024,0),f,0,.075,.08,0,0,0,.65,1.05,.45),o(e.head,new Qe(.021,.004,6,12),h,0,.075,.076,0,0,0,1,1,.6),Pe(e.torso,u,[[-.205,.575,-.075],[-.12,.69,-.125],[0,.715,-.155],[.12,.69,-.125],[.205,.575,-.075]],.013,.008),o(e.torso,new Qe(.038,.009,6,16),l,0,.46,.168,0,0,0,1,1,.55),o(e.torso,new ae(.028,10,8),u,0,.46,.163,0,0,0,1,1,.5),o(e.torso,new ae(.013,8,6),f,0,.46,.174,0,0,0,1,1,.5);break}case"europan":{const l=n(s.accent,.32,.22),c=n(i(s.accent,.62),.36,.2),h=n(r(s.accent,16777215,.55),.14,.35),u=n(1923688,.45,.18),f=n(532779,.12,.3),d=n(r(s.skin,16777215,.14),.5,.03);o(e.head,new ae(.098,20,14),e.skin,0,0,.005,0,0,0,1.02,1,1.06),o(e.head,new ae(.068,16,12),d,0,-.04,.076,0,0,0,.86,.55,.72),Pe(e.head,u,[[-.04,-.05,.073],[0,-.055,.091],[.04,-.05,.073]],.006,.004);for(const p of[-1,1])o(e.head,new ae(.027,14,10),f,p*.045,.025,.076,0,p*.25,0,.86,1.05,.42),o(e.head,new ae(.014,10,8),l,p*.045,.025,.086,0,p*.25,0,.9,1,.25),o(e.head,new ae(.004,8,6),h,p*.04,.032,.091,0,0,0,1,1,.5),o(e.head,new ae(.007,8,6),u,p*.013,-.025,.094,0,0,0,1,.7,.5);o(e.head,new pt(.085,.24,3),l,0,.175,-.03,-.58,0,0,.26,1,1),o(e.head,new pt(.06,.16,3),c,0,.155,-.085,-.95,0,0,.24,1,1);for(const p of[-1,1]){o(e.head,new pt(.07,.19,3),l,p*.118,.07,-.012,-.12,0,p*-1.08,1,1,.26),o(e.head,new pt(.052,.14,3),c,p*.1,.005,-.03,0,0,p*-1.55,1,1,.24);for(let m=0;m<3;m++)Pe(e.head,u,[[p*.086,-.025-m*.018,.026],[p*.096,-.035-m*.018,-.008],[p*.088,-.04-m*.018,-.042]],.006,.004);Pe(e.torso,u,[[p*.07,.655,.03],[p*.13,.63,.045],[p*.175,.59,.02]],.009,.006),Pe(e.torso,c,[[p*.072,.62,0],[p*.135,.6,0],[p*.18,.565,-.02]],.008,.005),o(e.torso,new pt(.04,.12,5),h,p*.175,.6,-.03,-.3,0,p*-.65),o(e.torso,new pt(.034,.1,5),l,p*.225,.575,-.06,-.4,0,p*-1.15);const _=p<0?e.elbowL:e.elbowR;o(_,new pt(.05,.15,3),l,p*.066,-.115,-.012,.05,0,p*-1.95,1,1,.25),o(_,new ae(.013,8,6),h,p*.06,-.075,.022,0,0,0,1,1,.5);const g=p<0?e.kneeL:e.kneeR;o(g,new pt(.045,.12,3),c,p*.076,-.14,-.02,.05,0,p*-1.95,1,1,.26);for(let m=0;m<3;m++)o(e.head,new ae(.009-m*.0015,8,6),h,p*(.06+m*.011),.05-m*.014,.082-m*.006,0,0,0,1,1,.4)}for(let p=0;p<4;p++)o(e.torso,new pt(.04-p*.004,.115-p*.012,5),p%2?l:h,0,.55-p*.09,-.152-p*.004,-1.15-p*.05,0,0,1,1,.8);o(e.head,new tn(.022,0),h,0,.06,.092,0,0,0,.6,1,.45);break}case"titanid":{const l=n(3877922,.34,.3),c=n(6967605,.32,.24),h=n(s.accent,.24,.38),u=n(a,.16,.28),f=n(2366230,.4,.25),d=n(1511179,.16,.32);o(e.head,new ae(.092,14,10),l,0,0,.01,0,0,0,.96,1.05,.98),o(e.head,new ae(.066,12,10),e.skin,0,-.038,.055,0,0,0,1,.78,.58);for(const p of[-1,1])o(e.head,new ae(.025,12,9),d,p*.042,.024,.075,0,p*.22,0,.82,1.25,.5),o(e.head,new ae(.016,10,8),h,p*.042,.024,.085,0,p*.22,0,.8,1.2,.3),o(e.head,new ae(.007,8,6),u,p*.042,.024,.091,0,p*.22,0,.8,1.1,.25);o(e.head,new ae(1,20,12,0,Math.PI*2,0,Math.PI*.52),l,0,.082,-.012,0,0,0,.121,.102,.13),Pe(e.head,c,[[-.08,.08,.06],[-.04,.103,.088],[0,.112,.1],[.04,.103,.088],[.08,.08,.06]],.015,.008);for(const p of[-1,1]){Pe(e.head,f,[[p*.034,.108,.04],[p*.06,.185,.075],[p*.105,.24,.06],[p*.15,.275,.012]],.013,.011),o(e.head,new ae(.023,10,8),h,p*.152,.278,.008),o(e.head,new ae(.011,8,6),u,p*.152,.278,.008),o(e.head,new ae(.016,8,6),c,p*.095,.225,.066),Pe(e.head,c,[[p*.05,-.062,.065],[p*.072,-.09,.095],[p*.05,-.112,.115],[p*.012,-.12,.12]],.015,.012),Pe(e.head,h,[[p*.052,-.068,.068],[p*.068,-.092,.09],[p*.05,-.106,.106]],.004,.003);const _=p*.036,g=.052,m=.076;o(e.head,new ae(.013,10,8),u,_,g,m,0,p*.15,0,1,.85,.5),o(e.head,new Qe(.014,.0035,6,12),c,_,g,m-.001,0,p*.15,0,1,.9,.6),o(e.torso,new ae(.094,12,9),l,p*.232,.558,0,0,0,p*.18,1.14,.52,1.08),o(e.torso,new ae(.075,10,8),c,p*.212,.602,-.012,0,0,p*.24,1.05,.5,1),o(e.torso,new pt(.032,.095,5),l,p*.27,.61,-.02,-.2,0,p*-.85,1,1,.8),o(e.torso,new ae(.017,8,6),h,p*.236,.575,.078,0,0,0,1,1,.5),o(e.torso,new ae(.1,12,10),l,p*.062,.44,-.158,.08,0,p*.16,.48,1.28,.24),Pe(e.torso,c,[[p*.02,.56,-.168],[p*.052,.44,-.188],[p*.03,.31,-.176]],.006,.004);const y=p<0?e.elbowL:e.elbowR;o(y,new ae(.05,10,8),l,p*.008,-.115,.004,0,0,0,.72,1.55,.96),o(y,new pt(.022,.085,5),c,p*.056,-.09,0,-.1,0,p*-1.45,.8,1,.7)}Pe(e.torso,l,[[-.16,.59,.06],[-.085,.505,.135],[0,.458,.163],[.085,.505,.135],[.16,.59,.06]],.026,.013),Pe(e.torso,c,[[-.135,.575,.075],[-.07,.51,.142],[0,.472,.17],[.07,.51,.142],[.135,.575,.075]],.007,.004),Pe(e.torso,l,[[-.125,.27,.112],[0,.238,.148],[.125,.27,.112]],.02,.009),Pe(e.torso,l,[[-.118,.18,.118],[0,.15,.152],[.118,.18,.118]],.018,.008);break}case"riftborn":{const l=n(s.accent,.15,.38),c=n(i(s.accent,.55),.2,.34),h=n(7038080,.62,.12),u=n(a,.12,.3),f=n(2762296,.34,.28);o(e.head,new Eo(.104,1),e.skin,0,0,0,0,0,0,.86,1.06,.9),Pe(e.head,h,[[-.075,.045,.04],[-.035,.058,.062],[0,.062,.068],[.035,.058,.062],[.075,.045,.04]],.012,.007),o(e.head,new Be(.045,.006,.01),h,0,-.048,.088,.12,0,0);for(const p of[-1,1])o(e.head,new tn(.034,0),f,p*.037,.022,.07,0,p*.28,p*-.2,1,.52,.35),o(e.head,new tn(.026,0),u,p*.037,.022,.077,0,p*.28,p*-.2,.95,.42,.32);const d=(p,_,g,m,y,x=1,v=1,S=1,A=0,L=0,P=0)=>o(p,new tn(.05,0),_,g,m,y,A,L,P,x,v,S);d(e.head,l,0,.2,-.015,.72,1.85,.72,.05,0,0),d(e.head,c,-.068,.158,-.03,.52,1.35,.52,0,0,.42),d(e.head,l,.07,.165,-.035,.55,1.45,.55,0,0,-.38),d(e.head,c,0,.16,-.105,.55,1.4,.55,-.62,0,0),d(e.head,l,-.055,.13,.045,.38,.9,.38,.35,0,.4),d(e.head,c,.05,.13,.05,.36,.82,.36,.3,0,-.35),d(e.head,u,0,.058,.086,.5,.85,.38);for(const p of[-1,1]){d(e.head,l,p*.095,.015,-.01,.36,.95,.36,0,0,p*-1),d(e.torso,l,p*.222,.605,0,.68,1.7,.68,0,0,p*-.38),d(e.torso,c,p*.282,.56,-.015,.5,1.35,.5,0,0,p*-.82),d(e.torso,l,p*.198,.625,-.05,.42,1.1,.42,-.2,0,p*.15);const _=p<0?e.elbowL:e.elbowR;d(_,c,p*.06,-.13,-.018,.34,.92,.34,0,0,p*-1),o(_,new Qe(.047,.008,6,6),h,0,-.1,.003,Math.PI/2,0,0,1,1,.82)}d(e.torso,l,0,.555,-.16,.55,1.35,.55,-.9,0,0),d(e.torso,c,0,.435,-.175,.46,1.12,.46,-1.1,0,0),d(e.torso,l,0,.315,-.17,.36,.88,.36,-1.25,0,0),o(e.torso,new Ct(.038,6),h,0,.47,.166),d(e.torso,l,0,.47,.17,.62,1.3,.35),d(e.torso,c,-.15,.08,.04,.3,.7,.3,0,0,.8),d(e.torso,l,.15,.08,.04,.3,.7,.3,0,0,-.8);break}case"abyssal":{const l=n(1387338,.52,.18),c=n(2377325,.46,.2),h=n(s.accent,.3,.2),u=n(i(s.accent,.58),.34,.2),f=n(a,.14,.3),d=n(397599,.12,.35),p=n(r(s.skin,16777215,.08),.5,.05),_=n(16052712,.5,.02);o(e.head,new ae(.102,18,12),e.skin,0,0,.005,0,0,0,.95,.98,1.02),o(e.head,new ae(.06,14,10),p,0,-.056,.046,0,0,0,1.05,.55,.95),Pe(e.head,d,[[-.04,-.055,.078],[0,-.062,.096],[.04,-.055,.078]],.009,.005);for(const g of[-.028,.028])o(e.head,new pt(.008,.024,4),_,g,-.052,.088,Math.PI,0,0,1,1,.7);Pe(e.head,l,[[0,.11,0],[0,.13,-.09],[0,.06,-.15],[0,-.02,-.18]],.022,.018),o(e.head,new ae(.016,8,6),f,0,-.022,-.183);for(const g of[-1,1]){for(let S=0;S<3;S++){const A=g*(.036+S*.028),L=.1-S*.018,P=.03-S*.028,b=g*(.09+S*.024);Pe(e.head,S%2?c:l,[[A,L,P],[A+g*.03,.115-S*.01,P-.075],[b,.06-S*.02,-.13-S*.01],[b+g*.015,-.015-S*.025,-.16-S*.012]],.021-S*.002,.017-S*.002),o(e.head,new ae(.016-S*.002,8,6),f,b+g*.015,-.02-S*.025,-.163-S*.012)}for(let S=0;S<3;S++)Pe(e.head,h,[[g*.078,.05-S*.03,-.025],[g*.132,.07-S*.033,-.05],[g*.165,.078-S*.038,-.086]],.018,.008);const m=g*.036,y=.018,x=.1;o(e.head,new ae(.021,12,9),d,m,y,x,0,g*.14,0,1,.88,.5),o(e.head,new Ct(.0105,14),h,m,y,x+.011,0,g*.14,.05),o(e.head,new Ct(.0052,12),d,m,y,x+.0125,0,g*.14,.05),o(e.head,new ae(.0026,6,5),f,m-.003,y+.004,x+.014),Pe(e.torso,u,[[g*.08,.66,0],[g*.14,.63,-.04],[g*.185,.585,-.065]],.017,.008),Pe(e.torso,h,[[g*.088,.615,-.02],[g*.15,.585,-.06],[g*.195,.54,-.08]],.015,.007);const v=g<0?e.elbowL:e.elbowR;o(v,new pt(.055,.17,3),h,g*.064,-.125,-.012,.05,0,g*-1.92,1,1,.24),o(v,new ae(.011,8,6),f,g*.045,-.08,.018,0,0,0,1,1,.5)}Pe(e.head,c,[[0,.105,.055],[.012,.185,.105],[.042,.238,.14],[.078,.245,.16]],.008,.007),o(e.head,new ae(.024,12,9),f,.08,.245,.162),o(e.head,new ae(.012,8,6),h,.082,.247,.172,0,0,0,1,1,.6),o(e.torso,new pt(.11,.26,3),u,0,.51,-.175,-.5,0,0,.25,1,1),o(e.torso,new pt(.085,.19,3),h,0,.35,-.16,-.68,0,0,.22,1,1);for(const g of[-1,1])o(e.torso,new ae(.012,8,6),f,g*.12,.41,.13,0,0,0,1,1,.45),o(e.torso,new ae(.008,8,6),h,g*.1,.34,.145,0,0,0,1,1,.45);o(e.torso,new Qe(.09,.016,6,18),l,0,.66,0,Math.PI/2,0,0,1,1,.9);break}case"plutonid":{const l=n(15918820,.94,0),c=n(14202818,.92,0),h=n(s.accent,.6,.05),u=n(r(s.accent,16777215,.55),.14,.28),f=n(9065827,.45,.05),d=n(1774624,.12,.3),p=n(16315631,.45,.02);o(e.head,new ae(.108,20,14),e.skin,0,0,.005,0,0,0,1,.98,1);for(const g of[-1,1])o(e.head,new ae(.022,14,10),d,g*.038,.02,.1,0,g*.18,0,1,1.05,.55),o(e.head,new ae(.006,8,6),p,g*.03,.03,.111),o(e.head,new ae(.0028,6,5),p,g*.044,.016,.108);Pe(e.head,f,[[-.026,-.06,.082],[0,-.068,.094],[.026,-.06,.082]],.005,.0035);for(const g of[-.008,.008])o(e.head,new Be(.011,.014,.006),p,g,-.07,.092,.2,0,0);for(const g of[-1,1]){o(e.head,new Gt(.038,.185,6,12),l,g*.058,.255,-.012,-.1,0,g*-.2,1,1,.42),o(e.head,new Gt(.021,.125,5,10),h,g*.064,.25,.002,-.1,0,g*-.2,1,1,.22),o(e.head,new ae(.03,10,8),c,g*.094,.365,-.035,0,0,0,.8,1,.45),o(e.head,new ae(.03,10,8),c,g*.058,.135,-.005,0,0,0,1,.75,.9);const m=g*.035,y=.05;o(e.head,new Gt(.005,.028,4,8),c,m,y,fi(m,y)+.002,0,0,g*1.25,1,1,.6)}o(e.head,new tn(.032,0),u,0,.17,.015,0,0,0,.55,1.15,.55),o(e.head,new tn(.024,0),u,-.028,.158,-.03,0,0,.25,.5,.95,.5),o(e.head,new tn(.024,0),u,.028,.158,-.03,0,0,-.25,.5,.95,.5),o(e.head,new ae(.015,10,8),f,0,-.04,fi(0,-.04)+.006,0,0,0,1,.8,.75),[[-.145,.655,.02,.058],[-.105,.685,.065,.052],[-.055,.66,.1,.048],[0,.64,.112,.045],[.055,.66,.1,.048],[.105,.685,.065,.052],[.145,.655,.02,.058],[-.12,.69,-.04,.06],[-.05,.71,-.06,.052],[.05,.71,-.06,.052],[.12,.69,-.04,.06],[0,.66,-.085,.052]].forEach(([g,m,y,x],v)=>o(e.torso,new ae(x,10,8),v%2?c:l,g,m,y,0,0,0,1,.85,1));for(const g of[-1,1])o(e.torso,new ae(.062,10,8),l,g*.185,.59,0,0,0,0,1,.82,1),o(e.torso,new ae(.042,8,6),c,g*.235,.565,-.01,0,0,0,1,.8,1);o(e.torso,new ae(.075,12,9),l,0,.06,-.155,0,0,0,1,.95,.9),o(e.torso,new ae(.045,9,7),c,0,.055,-.2,0,0,0,1,.9,.8);break}}}class ux{root=new wt;look;handAnchor=new wt;clubGroup=new wt;clubVisible=!1;knockVel=new R;staggerT=0;staggerTotal=1;torso=new wt;head=new wt;armL=new wt;armR=new wt;elbowL=new wt;elbowR=new wt;legL=new wt;legR=new wt;kneeL=new wt;kneeR=new wt;swingT=-1;swingDur=.46;swingStyle="club";swingCombo=0;swingFinisher=!1;riseT=0;riseTotal=.72;blockT=0;blockTotal=.34;parryT=0;parryTotal=.44;dodgeT=0;dodgeTotal=.36;cheerStyle="arms";rigRestart=!1;combatGrip=null;captive=!1;recoilSide=0;recoilFront=1;fallTime=0;downT=0;cheerT=0;cheerTotal=1;walkPhase=0;idleT=0;golfAddress=!1;golfAnim="none";golfT=0;clubKind="driver";clubVariants={};clubRestX={driver:-.54,wood:-.52,hybrid:-.49,iron:-.48,wedge:-.46,putter:-.44};shadowMeshes=[];guardOn=!1;landT=0;wasAir=!1;pose=us();tgt=us();poseA=us();poseB=us();poseC=us();poseD=us();bubble=null;bubbleCanvas=null;bubbleTimer=0;materials=[];geometries=[];facing=0;rig=null;rigRoot=null;weatherHunch=0;corpse=!1;corpsePose=null;corpseRoll=0;corpseH=.2;corpseTmp=new R;wounds=0;woundMat=null;woundGeo=null;handRestQuat=null;carryQHand=new It;carryQRoot=new It;carryQTarget=new It;carryFwd=new R;carryRight=new R;carryDir=new R;carryX=new R;carryY=new R;carryZ=new R;carryM=new Xe;proceduralRoots=[];lastRigState="";eyelidMesh=null;blinkT=0;nextBlink=1.8+Math.random()*3.4;constructor(e){this.look=!e.rigId&&e.species?{...e,rigId:jy(e.species)}:e;const t=new Re(e.skin),n=Ke(e.skin,.6,0),i=Ke(t.clone().lerp(new Re(16777215),.13).getHex(),.56,0),r=Ke(t.clone().lerp(new Re(1772809),.36).getHex(),.68,0),o=Ke(e.shirt,.8,.02),a=Ke(new Re(e.shirt).multiplyScalar(.66).getHex(),.86,.02),l=Ke(new Re(e.shirt).lerp(new Re(16777215),.13).getHex(),.78,.02),c=Ke(e.pants,.88,.02),h=Ke(new Re(e.pants).multiplyScalar(.74).getHex(),.9,.02),u=Ke(e.cap,.68,.03),f=Ke(e.shoes,.34,.1),d=Ke(e.accent,.26,.82),p=Ke(1906452,.86,.02),_=Ke(16052712,.55,.02),g=Ke(14669511,.34,0),m=Ke(15130576,.64,.02),y=Ke(t.clone().lerp(new Re(8862533),.5).getHex(),.42,0),x=[4140835,2960169,5718829,3427676,4086344,2629918],v=Math.abs((e.skin^e.shirt<<1^e.cap)%x.length),S=Ke(x[v],.16,.05);this.materials.push(n,i,r,o,a,l,c,h,u,f,d,p,_,g,m,y,S);const A=di([[.004,0],[.07,.012],[.128,.034],[.16,.074],[.172,.12],[.168,.165],[.154,.205],[.142,.23]],32,26);A.scale(1.08,1,.82);const L=V(A,c,0,.83,0);this.root.add(L);const P=V(new Be(.012,.125,.012),h,0,.958,.128);this.root.add(P);for(const C of[-1,1]){const I=V(new Be(.012,.085,.012),h,C*.108,.992,.104);I.rotation.z=C*.38,I.rotation.y=C*.5,this.root.add(I);const U=V(new Be(.062,.05,.01),h,C*.075,.975,-.134);U.rotation.y=-C*.16,this.root.add(U)}const b=this.torso,w=Jy();if(e.fitted){const C=w.getAttribute("position");for(let I=0;I<C.count;I++){const U=Math.exp(-(((C.getY(I)-.21)/.14)**2));C.setX(I,C.getX(I)*(1-.14*U))}w.computeVertexNormals(),this.head.scale.set(.94,.98,.96)}b.add(V(w,o,0,0,0));const N=e.kit==="gold"?o:_,B=V(new rt(.064,.09,.062,24,1,!0,.38,Math.PI*2-.76),N,0,.636,.002);B.scale.z=.9,b.add(B);for(const C of[-1,1]){const I=V(new Be(.062,.012,.054),N,C*.042,.634,.083);I.rotation.set(-.48,C*-.22,C*.48),b.add(I);const U=V(new Be(.064,.005,.007),a,C*.048,.629,.108);U.rotation.set(-.48,C*-.22,C*.48),b.add(U),Pe(b,a,[[C*.086,.606,.07],[C*.154,.578,.036],[C*.204,.54,-.004]],.007,.0034)}Pe(b,a,[[0,.355,.147],[0,.43,.162],[0,.5,.172],[0,.62,.134]],.014,.0045),Pe(b,u,[[0,.36,.151],[0,.43,.166],[0,.5,.176],[0,.61,.14]],.0035,.003);for(const[C,I]of[[.405,.158],[.47,.17],[.535,.169]])b.add(V(new ae(.008,10,8),_,0,C,I));for(const C of[-1,1])Pe(b,a,[[C*.172,.075,.02],[C*.17,.2,.028],[C*.192,.36,.028],[C*.212,.52,.014]],.0045,.0035),Pe(b,o,[[C*.168,.104,.066],[C*.137,.148,.106],[C*.102,.178,.124]],.011,.0055),Pe(b,l,[[C*.188,.25,.052],[C*.162,.286,.088],[C*.13,.31,.108]],.008,.004);const X=V(new Be(.066,.008,.008),a,-.098,.437,.146);b.add(X);const G=V(new Ct(.024,18),d,-.098,.482,.149);G.rotation.x=-.1,b.add(G);const K=V(new Ct(.0125,14),p,-.098,.482,.151);K.rotation.x=-.1,b.add(K);const Y=V(new Ct(.005,10),_,-.098,.482,.153);Y.rotation.x=-.1,b.add(Y);const ce=V(new rt(.173,.178,.05,28),e.kit==="prism"?_:p,0,.047,0);ce.scale.z=.79,b.add(ce);for(const C of[-.108,.108,-.148,.148]){const I=C>.12||C<-.12?-.066:.137,U=V(new Be(.014,.062,.014),h,C,.047,I);b.add(U)}b.add(V(new Be(.066,.05,.018),d,0,.047,.142)),b.add(V(new Be(.034,.024,.012),p,0,.047,.154)),Pe(b,a,[[-.145,.565,-.076],[0,.585,-.118],[.145,.565,-.076]],.008,.004),b.position.y=1.03,this.root.add(b),b.add(V(ro(new rt(.045,.062,.148,20),1.07,.94),n,0,.663,-.004));for(const C of[-1,1]){const I=V(new Gt(.0105,.105,4,8),i,C*.029,.664,.034);I.rotation.z=C*.24,I.rotation.x=.13,b.add(I);const U=V(new ae(.056,14,8),o,C*.112,.612,-.012);U.scale.set(1.32,.42,.88),U.rotation.z=C*.25,b.add(U)}b.add(V(new ae(.019,10,8),r,0,.69,.046));const F=this.head;if(!e.species){F.add(V(Qy(),n,0,0,0));for(const C of[-1,1]){const I=fi(C*.0135,-.0435),U=V(new ae(1,12,8),n,C*.0135,-.0435,I+5e-4);U.scale.set(.0085,.0072,.0082),F.add(U);const j=V(new ae(1,8,6),r,C*.0095,-.0495,fi(C*.01,-.048)+.002);j.scale.set(.0038,.0022,.0042),F.add(j)}}const _e=[2365972,4139805,6045222,9071167,1709846,7367784,5648930],we=Math.abs((e.skin^e.shirt>>3^e.cap)%_e.length),Ce=e.hairColor??_e[we],te=Ke(Ce,.8,.03),ye=Ke(new Re(Ce).lerp(new Re(13150594),.07).getHex(),.74,.04),$e=Ke(new Re(Ce).multiplyScalar(.72).getHex(),.86,.02);this.materials.push(te,ye,$e);const He=e.glasses??(e.sunglasses?"wayfarer":"none"),J=He==="wayfarer"||He==="aviator",re=.018,Le=fi(.036,.038)+.0018;if(!e.species)for(const C of[-1,1]){const I=V(new ae(1,16,12),n,C*.094,.003,-.008);I.scale.set(.0092,.026,.017),I.rotation.y=C*-.28,F.add(I);const U=V(new Qe(.016,.0036,6,16,Math.PI*1.55),i,C*.1002,.005,-.006);U.rotation.y=Math.PI/2,U.rotation.z=C*.7,U.scale.set(1,1.16,.88),F.add(U);const j=V(new ae(1,10,8),r,C*.1032,.002,-.001);j.scale.set(.0028,.0105,.007),F.add(j);const me=V(new ae(.0046,8,6),i,C*.099,-.002,.004);F.add(me);const E=V(new ae(.0072,10,8),n,C*.0975,-.021,-.003);E.scale.set(.72,1,.9),F.add(E);const M=C*.035,O=fi(M,re);if(!J){const $=V(new ae(1,18,12),g,M,re,O-.0052);$.scale.set(.016,.0082,.0096),$.rotation.y=C*.14,F.add($);const be=M-C*.0014,ue=V(new Ct(.0062,16),S,be,re,O+.0045);ue.rotation.y=C*.14,F.add(ue);const Ee=V(new Ct(.0029,12),p,be,re,O+.0051);Ee.rotation.y=C*.14,F.add(Ee);const Se=V(new ae(.0015,8,6),_,be-.0019,re+.0021,O+.0055);F.add(Se);const oe=V(new Qe(.0164,.0032,6,16,Math.PI),n,M,re+6e-4,O+4e-4);oe.scale.y=.62,oe.rotation.y=C*.14,oe.rotation.z=C*-.035,F.add(oe);const xe=V(new Qe(.0166,.00105,5,16,Math.PI),p,M,re+6e-4,O+.003);xe.scale.y=.62,xe.rotation.y=C*.14,xe.rotation.z=C*-.035,F.add(xe);const Oe=V(new Qe(.016,.0023,5,16,Math.PI),i,M,re-3e-4,O+2e-4);Oe.scale.y=.55,Oe.rotation.y=C*.14,Oe.rotation.z=Math.PI,F.add(Oe)}const W=V(new Gt(.0034,.022,5,12),te,C*.027,.0377,Le+.0028);W.rotation.z=-C*1.37,W.rotation.y=C*.2,W.scale.z=.7,F.add(W);const Q=V(new Gt(.0027,.015,5,12),te,C*.0445,.0368,Le+.0014);Q.rotation.z=-C*1.86,Q.rotation.y=C*.26,Q.scale.z=.7,F.add(Q)}if(!e.species&&He!=="none"){const C=He==="wire",I=He==="aviator",U=Ke(I||C?13348982:1513499,I||C?.22:.36,I||C?.86:.18),j=Ke(C?10404044:I?1582635:724497,.06,C?.25:.72);this.materials.push(U,j);const me=.019,E=fi(.036,me)+.0125;for(const M of[-1,1]){const O=V(new Qe(I?.0295:.027,C?.0028:.005,8,20),U,M*.039,me,E);if(O.scale.set(1.14,I?.94:.76,.62),O.rotation.y=M*.14,F.add(O),!C){const W=V(new ae(I?.03:.027,16,10),j,M*.039,me,E-.0015);W.scale.set(1.1,I?.9:.72,.22),W.rotation.y=M*.14,F.add(W)}Pe(F,U,[[M*.068,.024,E-.004],[M*.094,.025,.044],[M*.1,.012,-.008]],.0032,.0028),C&&F.add(V(new ae(.004,8,6),U,M*.069,.024,E+.001))}if(F.add(V(new Be(.024,.0055,.007),U,0,.025,E+.002)),I&&F.add(V(new Be(.038,.0042,.006),U,0,.039,E+.001)),!C){const M=V(new Be(.021,.0045,.003),_,-.045,.026,E+.004);M.rotation.z=.42,F.add(M)}}if(!e.species){const C=fi(0,-.066)-8e-4,I=V(new ae(1,18,10),y,0,-.0607,C);I.scale.set(.0138,.0042,.0055),F.add(I);for(const E of[-1,1]){const M=V(new ae(1,14,8),y,E*.0124,-.062,C-.0016);M.scale.set(.014,.0032,.0048),M.rotation.z=E*.16,F.add(M)}const U=V(new ae(1,18,10),y,0,-.0708,C-.0014);U.scale.set(.021,.0046,.006),F.add(U);const j=V(new Qe(.0228,.00125,5,18,Math.PI),p,0,-.061,C+.0042);j.rotation.z=Math.PI,j.scale.y=.28,F.add(j);const me=V(new ae(.0016,8,6),r,0,-.0562,C+.0045);F.add(me)}const Ie=e.species?"none":e.hat??"cap",De=e.hairStyle??(Ie==="visor"?"ponytail":we%3===0?"swept":we%3===1?"wavy":"short"),nt=Ie==="none"||Ie==="visor";if(!e.species){const C=V(new ae(1,32,16,0,Math.PI*2,0,Math.PI*.5),te,0,.006,-.012);C.scale.set(.0975,.128,.107),F.add(C);for(const I of[-1,1])Pe(F,te,[[I*.091,.052,.024],[I*.0955,.014,.022],[I*.091,-.021,.015]],.0105,.006),Pe(F,$e,[[I*.086,.05,-.036],[I*.09,.004,-.042],[I*.082,-.034,-.046]],.014,.008),Pe(F,ye,[[I*.07,.042,-.062],[I*.082,0,-.054],[I*.074,-.04,-.062]],.013,.0075);for(let I=0;I<7;I++){const U=Math.PI+(I-3)*.19,j=Math.sin(U),me=Math.cos(U);Pe(F,I%2===0?te:$e,[[j*.086,.035,-.01+me*.092],[j*.093,-.008,-.014+me*.099],[j*.082,-.047,-.016+me*.086]],.015,.0075)}if(nt)if(De==="short"){for(let I=0;I<7;I++){const U=I/6-.5,j=U*.15,me=(.5-Math.abs(U))*.02;Pe(F,I%3===1?ye:I%3===2?$e:te,[[j*.72,.09+me,.077-Math.abs(U)*.03],[j*1.02,.129+me*.5,.034-Math.abs(j)*.24],[j*1.14,.119,-.024],[j*1,.082,-.078]],.0165+I%3*.0014,.0095)}for(let I=0;I<5;I++){const U=(I-2)*.019;Pe(F,I%2?ye:te,[[U*.7,.122+.006*(2-Math.abs(I-2)),.056],[U+.012,.141-Math.abs(U)*.12,.018],[U*.9+.018,.13,-.03]],.0125,.008)}}else if(De==="swept"){const I=V(new ae(1,28,16),te,0,.109,.015);I.scale.set(.092,.052,.098),I.rotation.x=-.25,F.add(I);for(let U=0;U<7;U++){const j=U/6-.5,me=j*.15;Pe(F,U%2===0?te:$e,[[me*.62,.094+(.5-Math.abs(j))*.015,.078-Math.abs(j)*.028],[me*.95+.008,.132,.04-Math.abs(me)*.22],[me*1.12+.014,.125,-.018],[me*.98,.084,-.08]],.016,.0092)}for(let U=0;U<5;U++){const j=-.052+U*.022;Pe(F,U%2===0?ye:te,[[j,.098,.082-Math.abs(j)*.22],[j+.015,.134,.096-Math.abs(j)*.2],[j+.044,.148-Math.abs(j)*.08,.036],[j+.034,.123,-.038]],.0185,.011)}}else if(De==="wavy"){for(let I=0;I<7;I++){const U=I/6-.5,j=U*.152,me=I%2===0?.016:-.014;Pe(F,I%3===0?ye:te,[[j*.7,.09+(.5-Math.abs(U))*.017,.078-Math.abs(U)*.028],[j*.95+me,.132,.038],[j*1.12-me,.123,-.018],[j*1.02+me*.5,.083,-.082]],.0165,.0098)}for(const I of[-1,1])for(let U=0;U<3;U++){const j=U*.017;Pe(F,U===1?ye:te,[[I*(.066+j*.6),.072,.03-j],[I*(.108+j*.2),.026+U*.008,-.01-j*.4],[I*(.094+j*.4),-.024-U*.007,0-j*.3],[I*(.106+j*.2),-.068-U*.006,-.02-j*.3]],.016,.0092)}}else for(let I=0;I<7;I++){const U=I/6-.5,j=U*.15;Pe(F,I%2?ye:te,[[j*.74,.096,.074-Math.abs(U)*.026],[j*1,.13,.032],[j*.7,.094,-.06],[U*.03,.04,-.108]],.016,.0095)}if(De==="ponytail"){const I=V(new Qe(.0235,.0075,8,16),d,0,.036,-.118);F.add(I);for(let U=0;U<5;U++){const j=U/4-.5;Pe(F,U%2===0?ye:te,[[j*.022,.036,-.118],[j*.046,.03,-.158],[j*.034,-.026,-.204],[j*.018,-.102,-.198+Math.abs(j)*.02]],.021,.0115)}}}const ot=Ke(new Re(e.cap).multiplyScalar(.72).getHex(),.74,.03),D=Ke(new Re(e.cap).multiplyScalar(.86).getHex(),.8,.03);if(this.materials.push(ot,D),Ie==="cap"){const j=V(new ae(1,32,18,0,Math.PI*2,0,Math.PI*.5),u,0,.052,-.004);j.scale.set(.1105,.1,.1155),F.add(j);const me=V(new Qe(.1085,.0085,8,36),ot,0,.053,-.004);me.rotation.x=Math.PI/2,me.scale.set(1,1,1.045),F.add(me);for(let W=0;W<6;W++){const Q=W/6*Math.PI*2,$=[];for(const oe of[.1,.42,.78,1.15,1.5])$.push([Math.sin(oe)*.1105*Math.sin(Q)*1.006,.052+Math.cos(oe)*.1*1.006,-.004+Math.sin(oe)*.1155*Math.cos(Q)*1.006]);Pe(F,D,$,.0026,.0021);const be=.96,ue=Math.sin(be)*.1105*Math.sin(Q+Math.PI/6)*1.01,Ee=-.004+Math.sin(be)*.1155*Math.cos(Q+Math.PI/6)*1.01,Se=V(new Qe(.0042,.0013,5,10),p,ue,.052+Math.cos(be)*.1*1.012,Ee);Se.rotation.y=Q+Math.PI/6,F.add(Se)}F.add(V(new ae(.012,10,8),ot,0,.154,-.004));const E=V(new Qe(.018,.0032,6,20),d,0,.099,.104);E.rotation.x=-.16,F.add(E);const M=V(new Ct(.0168,18),p,0,.099,.102);M.rotation.x=-.16,F.add(M);const O=V(new Ct(.007,10),_,0,.099,.104);O.rotation.x=-.16,F.add(O),F.add(V(Xs(.097,.79,.035,.0095),u,0,.063,0)),F.add(V(Xs(.092,.75,.034,.0032),ot,0,.0535,0))}else if(Ie==="bucket"){const C=di([[.122,.064],[.121,.086],[.112,.112],[.094,.138],[.056,.158],[.004,.164]],36,24);C.scale(1,1,1.04),C.translate(0,0,-.004),F.add(V(C,u));const I=di([[.119,.076],[.152,.072],[.18,.064],[.197,.056],[.199,.05],[.19,.048],[.174,.056],[.15,.066],[.118,.064]],56,36),U=I.attributes.position;for(let M=0;M<U.count;M++){const O=U.getX(M),W=U.getZ(M),Q=Math.hypot(O,W),$=Kn(.125,.188,Q),be=Math.atan2(W,O);U.setY(M,U.getY(M)+(Math.sin(be*5+.7)*.004+Math.sin(be*3)*.003)*$)}U.needsUpdate=!0,I.computeVertexNormals(),I.scale(1,1,1.04),F.add(V(I,u));const j=V(new rt(.1225,.124,.022,36,1,!0),ot,0,.08,-.004);j.scale.z=1.04,F.add(j);const me=V(new Qe(.1235,.0038,6,36),d,0,.086,-.004);me.rotation.x=Math.PI/2,me.scale.set(1,1.04,1),F.add(me);const E=V(new ae(.011,8,6),d,.117,.082,-.026);E.scale.set(.7,.75,1.25),F.add(E)}else if(Ie==="beanie"){const C=di([[.116,.044],[.119,.068],[.114,.096],[.099,.123],[.069,.146],[.036,.157],[.004,.161]],72,34),I=C.attributes.position;for(let E=0;E<I.count;E++){const M=I.getX(E),O=I.getZ(E),W=I.getY(E),Q=Math.atan2(O,M),$=1+.011*Math.cos(Q*18)*(1-.42*Kn(.1,.16,W));I.setX(E,M*$),I.setZ(E,O*$)}I.needsUpdate=!0,C.computeVertexNormals(),C.scale(1,1,1.035),F.add(V(C,u,0,0,-.004));const U=V(Pa(.1235,.05,18,.0038),ot,0,.043,-.004);U.scale.z=1.035,F.add(U);const j=V(new Qe(.1215,.0072,8,44),D,0,.069,-.004);j.rotation.x=Math.PI/2,j.scale.set(1,1,1.035),F.add(j);const me=V(new Be(.036,.02,.008),d,0,.043,.124);F.add(me)}else if(Ie==="helmet"){const C=Ke(1188399,.06,.72);this.materials.push(C);const I=V(new ae(1,36,20,0,Math.PI*2,0,Math.PI*.64),u,0,.052,-.005);I.scale.set(.132,.121,.139),F.add(I),Pe(F,D,[[0,.093,.128],[0,.151,.086],[0,.174,0],[0,.152,-.092],[0,.09,-.14]],.009,.0045);for(const j of[-1,1]){Pe(F,D,[[j*.055,.097,.11],[j*.098,.137,.055],[j*.12,.118,-.02],[j*.085,.075,-.105]],.0055,.0035);const me=V(new ae(1,16,12),ot,j*.128,.012,-.006);me.scale.set(.03,.047,.044),F.add(me);const E=V(new rt(.022,.026,.014,16),d,j*.146,.012,-.006);E.rotation.z=Math.PI/2,F.add(E)}F.add(V(Xs(.082,.86,.018,.006),C,0,.052,0)),Pe(F,p,[[-.092,-.012,.06],[-.055,-.064,.086],[0,-.08,.094],[.055,-.064,.086],[.092,-.012,.06]],.007,.0055);const U=V(new Be(.042,.012,.055),D,0,.169,-.012);F.add(U)}else if(Ie==="visor"){const C=V(Pa(.1088,.044,20,.0022),u,0,.066,-.004);C.scale.z=1.04,F.add(C);const I=V(new Qe(.1102,.006,8,36),d,0,.086,-.004);I.rotation.x=Math.PI/2,I.scale.set(1,1,1.04),F.add(I);const U=V(new Ct(.015,14),d,0,.068,.112);F.add(U);const j=V(new Ct(.0075,10),p,0,.068,.114);F.add(j),F.add(V(Xs(.097,.78,.032,.0085),u,0,.065,0)),F.add(V(Xs(.092,.74,.031,.003),ot,0,.0565,0))}e.species&&hx(e,{head:F,torso:b,elbowL:this.elbowL,elbowR:this.elbowR,kneeL:this.kneeL,kneeR:this.kneeR,materials:this.materials,skin:n}),F.position.y=e.species==="plutonid"?.782:.786,F.scale.multiplyScalar(e.species==="plutonid"?1.18:1.06),b.add(F);for(const C of[-1,1]){const I=C<0?this.armL:this.armR,U=C<0?this.elbowL:this.elbowR;I.position.set(C*.218,.535,0);const j=V(ui(new ae(.074,22,16),.0018,34,C),o);j.scale.set(1.02,1.06,1.04),j.position.set(-C*.008,.004,0),I.add(j);const me=ro(new rt(.078,.066,.19,22,3),1,.95,.035);I.add(V(ui(me,.0022,44,C*2),o,0,-.096,0));const E=V(new Qe(.063,.0105,8,24),e.kit==="gold"?d:a,0,-.188,0);E.rotation.x=Math.PI/2,E.scale.z=.98,I.add(E),Pe(I,l,[[C*.052,-.075,.036],[C*.062,-.12,.022],[C*.056,-.166,.03]],.008,.005);const M=e.longSleeve?o:n,O=ro(new Gt(.056,.132,6,18),.86,1.06,.1);I.add(V(ui(O,.0016,34,C*3),M,0,-.248,.002));const W=V(new ae(.049,14,10),M,-C*.018,-.245,-.028);if(W.scale.set(.82,1.35,.75),I.add(W),e.longSleeve){const ge=V(new Qe(.048,.009,7,18),a,0,-.3,.002);ge.rotation.x=Math.PI/2,I.add(ge)}U.position.y=-.33;const Q=V(new ae(.049,16,12),M,0,0,.002);Q.scale.set(.95,.95,.98),U.add(Q);const $=di([[.03,-.122],[.033,-.087],[.047,-.008],[.052,.05],[.048,.104],[.039,.133]],20,18);U.add(V(ui($,.0012,38,C*4),M,0,-.118,.004));const be=C<0,ue=be?m:n,Ee=V(new Qe(.0355,.0095,7,20),be?m:p,0,-.222,.004);Ee.rotation.x=Math.PI/2,Ee.scale.y=.92,U.add(Ee);const Se=V(Pa(.0365,.042,12,.0018),be?m:a,0,-.224,.004);if(Se.scale.z=.94,U.add(Se),be){const ge=V(new Be(.028,.015,.01),d,-C*.015,-.225,.035);ge.rotation.z=-C*.25,U.add(ge)}else{const ge=V(new rt(.019,.019,.01,18),d,C*.031,-.224,.014);ge.rotation.z=Math.PI/2,U.add(ge);const de=V(new rt(.015,.015,.012,18),p,C*.033,-.224,.014);de.rotation.z=Math.PI/2,U.add(de);const ie=V(new Be(.0035,.011,.0022),_,C*.04,-.221,.011);U.add(ie);const Ne=V(new Be(.0035,.0022,.009),_,C*.04,-.224,.011);U.add(Ne),U.add(V(new rt(.004,.004,.01,8),d,C*.037,-.224,.035))}const oe=ro(new Gt(.035,.036,6,16),.92,1.02,.02),xe=V(oe,ue,0,-.283,.007);xe.scale.set(1.12,1,.64),U.add(xe);const Oe=V(new ae(1,14,8),ue,0,-.325,.014);if(Oe.scale.set(.039,.012,.019),U.add(Oe),!be){const ge=V(new ae(1,12,8),i,-C*.008,-.282,.028);ge.scale.set(.018,.029,.005),U.add(ge)}const Fe=[-.027,-.0092,.0092,.026],Me=[.03,.035,.037,.031],Ze=[.023,.027,.028,.024];for(let ge=0;ge<4;ge++){const de=Fe[ge],ie=de*1.15,Ne=-.339-Me[ge]*.28,Ye=.013,dt=V(new Gt(.0088,Me[ge],4,10),ue,de,Ne,Ye);dt.rotation.x=-1.02,dt.rotation.z=ie,U.add(dt);const ct=Ne-Me[ge]*.26,yn=Ye+Me[ge]*.43,jt=V(new Gt(.0078,Ze[ge],4,10),ue,de+Math.sin(ie)*.007,ct+Ze[ge]*.4,yn+Ze[ge]*.28);jt.rotation.x=-2.54,jt.rotation.z=ie,U.add(jt)}const k=V(new ae(.016,10,8),ue,-C*.03,-.28,.02);k.scale.set(1.05,1.3,.95),U.add(k);const fe=V(new Gt(.0112,.029,4,10),ue,-C*.04,-.296,.027);fe.rotation.z=C*.46,fe.rotation.x=-.34,U.add(fe);const ve=V(new Gt(.0098,.022,4,10),ue,-C*.049,-.318,.039);ve.rotation.z=C*.24,ve.rotation.x=-.66,U.add(ve),C>0&&(this.handAnchor.position.set(0,-.31,.02),U.add(this.handAnchor)),I.add(U),this.torso.add(I),I.rotation.x=.06,I.rotation.z=C*.06}for(const C of[-1,1]){const I=C<0?this.legL:this.legR,U=C<0?this.kneeL:this.kneeR;I.position.set(C*.108,.945,0);const j=di([[.059,-.26],[.069,-.237],[.074,-.17],[.082,-.09],[.097,.025],[.099,.13],[.087,.185],[.052,.215],[.002,.228]],24,24);I.add(V(ui(j,.0022,28,C*3),c,0,-.2,0)),Pe(I,h,[[0,-.035,.076],[.002,-.2,.078],[-.001,-.37,.064]],.0052,.0032),Pe(I,h,[[C*.028,-.035,.077],[C*.064,-.062,.06],[C*.085,-.112,.042]],.0065,.0038),Pe(I,h,[[C*.072,-.02,.022],[C*.08,-.2,.022],[C*.068,-.375,.02]],.0045,.003),Pe(I,c,[[C*.03,-.12,.074],[C*.06,-.15,.056],[C*.076,-.2,.032]],.01,.005),U.position.y=-.44;const me=V(ui(new ae(.067,18,12),.0014,40,C),c,0,0,.004);me.scale.set(.97,.95,.98),U.add(me),Pe(U,h,[[-.036,.018,.06],[0,.024,.068],[.036,.018,.06]],.0045,.003);const E=di([[.049,-.214],[.058,-.207],[.06,-.191],[.055,-.174],[.059,-.14],[.063,-.075],[.07,.02],[.069,.105],[.071,.15],[.061,.191]],24,22);U.add(V(ui(E,.0018,32,C*5),c,0,-.163,.002));const M=V(new Qe(.056,.004,8,22),h,0,-.367,.002);M.rotation.x=Math.PI/2,U.add(M);for(const Se of[.025,.054]){const oe=V(new Be(.006,.066,.016),e.kit?p:d,C*.053,-.419,Se);oe.rotation.x=-.52,U.add(oe)}U.add(V(tx(),f,0,-.438,0));const O=V(new ae(1,20,14),_,0,-.416,.146);O.scale.set(.047,.026,.058),U.add(O);const W=V(new ae(1,16,10),_,0,-.4,-.064);W.scale.set(.041,.044,.026),U.add(W);const Q=V(new Be(.022,.035,.009),d,0,-.378,-.084);U.add(Q);const $=V(new ae(1,16,10),_,0,-.357,.036);$.scale.set(.029,.012,.05),$.rotation.x=.44,U.add($);const be=V(new Be(.022,.008,.006),d,0,-.35,.082);be.rotation.x=.42,U.add(be);for(let Se=0;Se<4;Se++){const oe=-.392+Se*.0085,xe=-.008+Se*.03,Oe=V(new Gt(.0032,.05,3,8),_,0,oe,xe);if(Oe.rotation.z=Math.PI/2,Oe.rotation.x=.36,U.add(Oe),Se<3)for(const Fe of[-1,1]){const Me=V(new ae(.0042,8,6),d,Fe*.029,oe-.001,xe+.001);U.add(Me)}}U.add(V(au(),_,0,-.453,0));const ue=V(au(),p,0,-.474,0);ue.scale.set(.97,.5,.985),U.add(ue),Pe(U,d,[[C*.053,-.454,-.03],[C*.062,-.454,.025],[C*.058,-.454,.105],[C*.03,-.454,.182]],.0045,.0036);const Ee=V(new Qe(.041,.011,8,20),f,0,-.36,0);Ee.rotation.x=Math.PI/2,Ee.scale.z=1.12,U.add(Ee),I.add(U),this.root.add(I)}this.clubGroup.position.set(0,0,.02),this.clubGroup.visible=this.clubVisible,this.handAnchor.add(this.clubGroup);const le=Ke(2369579,.5,.35);if(this.materials.push(le),e.accessory==="camera"){const C=V(new Be(.18,.115,.1),le,0,.33,.195),I=V(new rt(.044,.048,.085,12),le,0,.33,.275);I.rotation.x=Math.PI/2;const U=Ke(3876385,.85);this.materials.push(U);const j=V(new Qe(.135,.01,5,14,Math.PI),U,0,.44,.04);this.torso.add(C,I,j)}else if(e.accessory==="towel"){const C=new Pt({color:15722968,roughness:1,side:gn});this.materials.push(C);const I=V(new Be(.2,.36,.016),C,.155,-.06,.115);I.rotation.y=.42,this.torso.add(I);const U=V(new Be(.204,.028,.02),d,.155,.05,.117);U.rotation.y=.42,this.torso.add(U)}else if(e.accessory==="finger"){const C=V(new Be(.08,.28,.082),d,-.3,.44,.06);C.rotation.z=.22,this.torso.add(C)}else if(e.accessory==="umbrella"){const C=V(new rt(.012,.012,1.18,6),le,-.28,.46,.02),I=new Pt({color:e.accent,roughness:.75,side:gn});this.materials.push(I);const U=V(new pt(.58,.28,12,1,!0),I,-.28,1.06,.02);this.torso.add(C,U)}else if(e.accessory==="bucket"){const C=V(new rt(.13,.1,.22,12),Ke(14143935),-.32,-.08,.04);this.torso.add(C)}const se=Ad(e.kit==="prism");for(const C of[this.root,this.torso,this.head,this.armL,this.armR,this.elbowL,this.elbowR,this.legL,this.legR,this.kneeL,this.kneeR])Ol(C,se);this.buildClubs(se);for(const C of this.materials)C.dispose();this.materials.length=0,this.materials.push(se),this.root.traverse(C=>{const I=C;I.isMesh&&(this.geometries.push(I.geometry),I.castShadow=!0)});for(const C of[this.elbowL,this.elbowR,this.kneeL,this.kneeR,this.clubGroup])C.traverse(I=>{I.castShadow=!1});for(const C of[this.root,this.torso,this.head,this.armL,this.armR,this.legL,this.legR])for(const I of C.children){const U=I;U.isMesh&&this.shadowMeshes.push(U)}e.species||this.installEyelids(e.skin);const ne=e.height??1,ee=e.build??1;this.root.scale.set(ee*(e.fitted?1:1.045),ne,ee*1.045),this.applyPose(this.pose),pr.shared.register(this)}get rigged(){return this.rig!==null}get rigReport(){return this.rig?{id:this.rig.entry.id,action:this.rig.currentAction,available:[...this.rig.available],bones:this.rig.boneCount,actionTime:this.rig.currentTime}:null}attachRig(e){this.rig&&this.detachRig(),this.rig=e,this.proceduralRoots=this.proceduralRoots.concat(this.root.children.filter(r=>r!==this.bubble));for(const r of this.root.children)r!==this.bubble&&(r.visible=!1);this.handAnchor.removeFromParent();const t=(e.entry.handBone?e.bone(e.entry.handBone):null)??e.bone("handR")??e.bone("RightHand")??e.bone("Hand_R");if(t){t.add(this.handAnchor);const r=e.entry.handOffset??[0,0,0];this.handAnchor.position.set(r[0],r[1],r[2]);const o=e.entry.handRotation??[0,0,0];this.handAnchor.rotation.set(o[0],o[1],o[2]),this.handRestQuat=this.handAnchor.quaternion.clone()}else this.handAnchor.position.set(.3,.92,.06),this.handAnchor.rotation.set(0,0,0),this.handRestQuat=this.handAnchor.quaternion.clone(),this.rigRoot?this.rigRoot.add(this.handAnchor):this.root.add(this.handAnchor);this.resetClubGroup();const n=new wt;n.name="character-rig",n.add(e.root);const i=1.78*Math.max(.5,e.entry.scale??1);e.fit(i,1,e.entry.yOffset??0,e.entry.yawOffset??0),this.root.add(n),this.rigRoot=n,e.setShadow(this.shadowCasting),this.lastRigState=""}resetClubGroup(){this.clubGroup.position.set(0,0,.02),this.clubGroup.rotation.set(0,0,0),this.clubGroup.scale.set(1,1,1),this.clubGroup.visible=this.clubVisible}detachRig(){const e=this.rig;if(e){this.rig=null,e.dispose(),this.rigRoot&&(this.rigRoot.removeFromParent(),this.rigRoot=null),this.handRestQuat=null,this.elbowR.add(this.handAnchor),this.handAnchor.position.set(0,-.31,.02),this.handAnchor.rotation.set(0,0,0),this.resetClubGroup();for(const t of this.root.children)t!==this.bubble&&(t.visible=!0);this.proceduralRoots=[]}}updateRig(e,t,n,i){const r=this.rig;if(this.corpse){this.updateCorpseRig(r,e);return}this.downT>0&&(this.downT-=e,this.downT<=0&&(this.riseT=this.riseTotal,this.knockVel.set(0,0,0),this.staggerT=0)),this.riseT>0&&(this.riseT=Math.max(0,this.riseT-e)),this.idleT+=e;const o=i?.grounded??!0;o||(this.wasAir=!0),o&&this.wasAir&&(this.wasAir=!1,this.landT=.2),this.landT>0&&(this.landT=Math.max(0,this.landT-e)),this.staggerT>0&&(this.staggerT=Math.max(0,this.staggerT-e),this.knockVel.multiplyScalar(Math.exp(-5.2*e))),this.cheerT>0&&(this.cheerT=Math.max(0,this.cheerT-e)),this.blockT>0&&(this.blockT=Math.max(0,this.blockT-e)),this.parryT>0&&(this.parryT=Math.max(0,this.parryT-e)),this.dodgeT>0&&(this.dodgeT=Math.max(0,this.dodgeT-e));let a=1.6,l=1.7;const c=this.clubKind==="putter";l=(c?.1:.13)+(c?.15:.26)+(c?.35:.5)+(c?.45:.55),a=(c?.3:.38)+(c?.1:.15)+(c?.15:.27)+.3+.5,this.golfAnim==="windup"||(this.golfAnim==="strike"?(this.golfT+=e,this.golfT>=l&&(this.golfAnim="none")):this.golfAnim==="auto"&&(this.golfT+=e,this.golfT>=a&&(this.golfAnim="none"))),this.swingT>=0&&(this.swingT+=e,this.swingT/this.swingDur>=1&&(this.swingT=-1));let h=["idle"],u="idle",f=!1,d=1;if(this.downed)u="down",h=["down","hit","idle"],f=!0;else if(this.riseT>0){u="getUp",h=["getUp","idle"],f=!0;const g=r.clipDuration("getUp");d=g>.05?Dt(g/this.riseTotal,.5,2.5):1}else if(this.blockT>0){u="block",h=["block","guard","idle"],f=!0;const g=r.clipDuration("block");d=g>.05?Dt(g/this.blockTotal,.5,2.5):1}else if(this.parryT>0){u="parry",h=["parry","block","guard","idle"],f=!0;const g=r.clipDuration("parry");d=g>.05?Dt(g/this.parryTotal,.5,2.5):1}else if(this.dodgeT>0){u="dodge",h=["dodge","guard","idle"],f=!0;const g=r.clipDuration("dodge");d=g>.05?Dt(g/this.dodgeTotal,.5,2.5):1}else if(this.cheerT>0){u="cheer",h=this.cheerStyle==="fist"?["cheerFist","cheer","idle"]:this.cheerStyle==="clap"?["cheerClap","cheer","idle"]:["cheer","idle"],f=!0;const g=r.clipDuration(h[0])||r.clipDuration("cheer");d=Math.max(.5,g/Math.max(.4,this.cheerTotal)||1)}else if(this.staggerT>0){u="hit",h=this.staggerTotal>=.45?["hitHeavy","hit","idle"]:["hit","idle"],f=!0;const g=r.clipDuration(h[0])||r.clipDuration("hit");d=Math.max(.6,g/Math.max(.25,this.staggerTotal)||1)}else if(this.swingT>=0){u="swing";let g;this.swingStyle==="golf"?g=["golfSwing","swing","idle"]:this.swingStyle==="club"?g=["swingClub","swing","idle"]:this.swingFinisher?g=["swingFinisher","swingHeavy","swing","idle"]:this.swingStyle==="heavy"?g=["swingHeavy","swing","idle"]:this.swingStyle==="kick"?g=["swingHeavy","swing","idle"]:this.swingStyle==="punch"&&this.swingCombo%2===1?g=["swingLeft","swing","idle"]:g=["swing","idle"],h=g,f=!0;const m=g.find(x=>r.has(x))??"swing",y=r.clipDuration(m)||r.clipDuration("swing");d=y>.05?Dt(y/this.swingDur,.45,8):1}else if(this.golfAnim==="windup")u="golfWindup",this.clubKind==="putter"&&r.has("golfPutt")?(h=["golfPutt"],f=!0,d=Dt(r.clipDuration("golfPutt")/.5,.4,3)):r.has("golfWindup")?(h=["golfWindup"],f=!0,d=Dt(r.clipDuration("golfWindup")/.8,.4,3)):h=["address","idle"];else if(this.golfAnim==="strike")if(u="golfStrike",this.clubKind==="putter"&&r.has("golfPutt")){h=["golfPutt"],f=!0;const g=r.clipDuration("golfPutt");d=g>.05?Dt(g/.55,.45,3):1}else{h=["golfSwing","swing","idle"],f=!0;const g=r.clipDuration("golfSwing")||r.clipDuration("swing");d=g>.05?Dt(g/l,.45,3):1}else if(this.golfAnim==="auto")if(this.golfT<.5)u="golfAutoWind",h=["golfWindup","address","idle"],f=!0,d=r.has("golfWindup")?Dt(r.clipDuration("golfWindup")/.5,.4,3):1;else{u="golfAutoSwing",h=["golfSwing","swing","idle"],f=!0;const m=r.clipDuration("golfSwing")||r.clipDuration("swing");d=m>.05?Dt(m/(a-.5),.45,3):1}else if(this.golfAddress&&t<=.15)u="address",h=["address","idle"];else if(this.guardOn&&t<=.25)u="guard",h=["guard","idle"];else if(!o)u="air",h=["jump","run","idle"],f=!0;else if(t>.15){const g=i?.localX??0,m=i?.localZ??1,y=this.guardOn||i?.combat===!0,x=y&&Math.abs(g)>.55&&Math.abs(g)>Math.abs(m)*.8,v=y&&m<-.35&&Math.abs(m)>Math.abs(g)*.8;x?(u="strafe",h=["strafe","walk","run","idle"],d=Dt(t/1.55,.55,1.9)):v?(u="backpedal",h=["backpedal","walk","run","idle"],d=Dt(t/1.75,.55,1.9)):n||t>3?(u="run",h=["run","walk","idle"],d=Dt(t/4.6,.55,1.75)):(u="walk",h=["walk","run","idle"],d=Dt(t/1.85,.5,1.65))}const p=f&&(u!==this.lastRigState||this.rigRestart),_=u==="golfStrike"||u==="golfAutoSwing"?.06:u==="swing"||u==="block"||u==="parry"||u==="dodge"?.08:.16;if(r.playFirst(h,{fade:_,once:f,restart:p,timeScale:d}),this.rigRestart=!1,u==="cheer"?r.pulseMorph("smile",1.2):u==="golfStrike"||u==="golfAutoSwing"||u==="swing"?r.pulseMorph("mouthOpen",.3):u==="hit"||u==="block"||u==="parry"||u==="getUp"?r.pulseMorph("mouthOpen",.5):u==="down"&&r.pulseMorph("mouthOpen",1),this.lastRigState=u,u==="dodge"&&this.bridgeLean>0)r.setOverlay(nx,this.bridgeLean,ix);else if(u==="swing"&&this.swingStyle==="kick"){const g=$n(this.swingT/Math.max(.01,this.swingDur)),m=this.swingCombo%2===1,y=m?ax:Nd,x=m?lx:Ud,v=m?cx:Fd;g<.3?cu(fs,y):g<.5?lu(fs,y,x,Math.pow((g-.3)/.2,1.7)):g<.72?lu(fs,x,v,ds((g-.5)/.22)):cu(fs,v),r.setOverlay(fs,Nt(g/.1)*(1-Nt((g-.84)/.16)))}if(this.weatherHunch>0&&(u==="idle"||u==="walk"||u==="run")){const g=this.weatherHunch>=3?.92:.62;r.setOverlay(sx,g*(u==="idle"?1:.6),.1)}r.update(e),this.applyCarryPose(e,u)}applyCarryPose(e,t){const n=this.handAnchor,i=n.parent;if(!i)return;if(!n.children.some(p=>p!==this.clubGroup)){this.handRestQuat&&!n.quaternion.equals(this.handRestQuat)&&n.quaternion.slerp(this.handRestQuat,1-Math.exp(-14*e));return}if(t!=="idle"&&t!=="walk"&&t!=="run"&&t!=="strafe"&&t!=="backpedal"&&t!=="guard")return;const o=n.userData.itemKind??"";this.root.updateMatrixWorld(!0),this.carryQRoot.setFromRotationMatrix(this.root.matrixWorld),this.carryQHand.copy(i.getWorldQuaternion(this.carryQTarget));const a=this.carryFwd.set(0,0,1).applyQuaternion(this.carryQRoot);a.y=0,a.lengthSq()<1e-4?a.set(0,0,1):a.normalize();const l=this.carryRight.set(1,0,0).applyQuaternion(this.carryQRoot);l.y=0,l.lengthSq()<1e-4?l.set(1,0,0):l.normalize();const c=this.carryDir;o==="umbrella"||o==="flagstick"||o==="lamp"||o==="sign"?c.set(0,.94,0).addScaledVector(a,.2).addScaledVector(l,o==="umbrella"?.08:.16):o==="driver"||o==="putter"||o==="retriever"?c.set(0,.86,0).addScaledVector(a,-.4).addScaledVector(l,.26):c.set(0,.72,0).addScaledVector(a,.46).addScaledVector(l,.3),c.normalize();const h=this.carryY.copy(c).negate(),u=this.carryZ.copy(a).addScaledVector(h,-a.dot(h));u.lengthSq()<1e-4?u.set(0,0,-1):u.normalize();const f=this.carryX.crossVectors(h,u).normalize(),d=this.carryZ.crossVectors(f,h).normalize();this.carryM.makeBasis(f,h,d),this.carryQTarget.setFromRotationMatrix(this.carryM),this.carryQHand.invert(),this.carryQTarget.premultiply(this.carryQHand),n.quaternion.slerp(this.carryQTarget,1-Math.exp(-12*e))}buildClubs(e){const t=Ke(1579292,.86,.04),n=Ke(new Re(this.look.shirt).multiplyScalar(.62).getHex(),.84,.03),i=Ke(12069156,.72,.04),r=Ke(16184298,.45,.02),o=Ke(14465126,.22,.88),a=Ke(14082019,.18,.94),l=Ke(2304048,.3,.56),c=Ke(5381410,.32,.48),h=Ke(1908772,.28,.74),u=Ke(14936813,.16,.95),f=Ke(2308178,.22,.78),d=Ke(6496552,.24,.72),p=Ke(12097134,.28,.86),_=Ke(2303790,.26,.78),g=(m,y,x,v,S,A,L)=>{const P=new wt;P.add(V(new rt(v,v*.86,.25,12),S,0,-.03,0));for(let X=0;X<3;X++){const G=V(new Qe(v*.97,.0055,5,12),m==="putter"?r:n,0,.048-X*.072,0);G.rotation.x=Math.PI/2,P.add(G)}const b=-.13,w=-(y-.06),N=b-w;P.add(V(new rt(.011,.0078,N,10),x,0,w+N/2,0));const B=V(new rt(.013,.014,.032,10),A,0,w+.04,0);P.add(B),L(P,w),Ol(P,e),P.traverse(X=>{const G=X;G.isMesh&&(G.castShadow=!1,G.receiveShadow=!0)}),P.visible=!1,this.clubVariants[m]=P,this.clubGroup.add(P)};g("driver",1.1,l,.021,t,o,(m,y)=>{const x=V(new ae(.078,18,14),h,0,y+.046,.056);x.scale.set(1.36,.72,1.08),m.add(x);const v=V(new ae(.066,16,12),f,-.01,y+.078,.042);v.scale.set(1.16,.48,.98),m.add(v);const S=V(new Ct(.012,10),r,0,y+.11,.088);S.rotation.x=-Math.PI/2,m.add(S);const A=V(new Ct(.055,16),u,0,y+.046,.136);A.scale.set(1.52,.84,1),m.add(A)}),g("wood",1.06,c,.021,t,r,(m,y)=>{const x=V(new ae(.058,16,12),h,0,y+.038,.045);x.scale.set(1.3,.66,1.02),m.add(x);const v=V(new ae(.05,14,10),d,0,y+.064,.038);v.scale.set(1.18,.42,.92),m.add(v);const S=V(new Ct(.042,16),u,0,y+.038,.104);S.scale.set(1.48,.76,1),m.add(S),m.add(V(new Be(.064,.012,.078),a,0,y+.002,.042))}),g("hybrid",1.03,l,.02,t,a,(m,y)=>{const x=V(new ae(.048,14,10),h,0,y+.034,.036);x.scale.set(1.22,.7,.98),m.add(x);const v=V(new Ct(.036,14),u,0,y+.032,.084);v.scale.set(1.36,.84,1),m.add(v);const S=V(new Be(.046,.018,.08),a,0,y+.004,.036);m.add(S)}),g("iron",1,a,.02,t,t,(m,y)=>{m.add(V(new rt(.012,.015,.075,10),a,0,y+.012,.008));const x=V(new Be(.026,.056,.114),a,0,y-.022,.038);x.rotation.x=.36,m.add(x);const v=V(new Be(.014,.032,.074),h,0,y-.02,.018);v.rotation.x=.36,m.add(v);const S=V(new Be(.032,.052,.01),u,0,y-.006,.068);S.rotation.x=.36,m.add(S)}),g("wedge",.96,a,.02,t,o,(m,y)=>{m.add(V(new rt(.012,.015,.075,10),p,0,y+.012,.008));const x=V(new Be(.034,.066,.126),p,0,y-.03,.042);x.rotation.x=.58,m.add(x);const v=V(new ae(.044,12,8),p,0,y-.032,.054);v.scale.set(.55,.58,1.26),m.add(v);const S=V(new Be(.038,.062,.012),u,0,y-.008,.082);S.rotation.x=.58,m.add(S)}),g("putter",.9,a,.028,i,r,(m,y)=>{m.add(V(new rt(.011,.013,.068,10),a,0,y+.018,-.044));const x=V(new Be(.048,.038,.195),_,.022,y+.004,.012);m.add(x),m.add(V(new Be(.012,.034,.184),u,.048,y+.004,.012));const v=V(new Be(.095,.03,.036),_,-.032,y+.004,.084),S=V(new Be(.095,.03,.036),_,-.032,y+.004,-.06),A=V(new Be(.084,.024,.044),_,-.024,y+.002,.012);m.add(v,S,A),m.add(V(new Be(.105,.007,.014),r,-.012,y+.024,.012)),m.add(V(new Be(.016,.007,.09),r,.022,y+.024,.012))});for(const m of[t,n,i,r,o,a,l,c,h,u,f,d,p,_])m.dispose();this.setGolfClub("driver")}setGolfClub(e){this.clubKind=e;for(const t of Object.keys(this.clubVariants)){const n=this.clubVariants[t];n&&(n.visible=t===e)}}get currentClub(){return this.clubKind}shadowOn=!0;setShadowCasting(e){if(this.shadowOn!==e){this.shadowOn=e;for(const t of this.shadowMeshes)t.castShadow=e;this.rig?.setShadow(e)}}get shadowCasting(){return this.shadowOn}get position(){return this.root.position}setFacing(e){this.facing=e,this.root.rotation.y=e}getFacing(){return this.facing}faceToward(e,t,n=10){const i=1-Math.exp(-n*t);this.setFacing(this.facing+Vy(e-this.facing)*i)}setClubVisible(e){this.clubVisible=e,this.clubGroup.visible=e}setCombatGrip(e){this.combatGrip=e,this.rig||this.handAnchor.quaternion.identity()}restrained(e){this.captive=e,e&&(this.swingT=-1,this.staggerT=0,this.cheerT=0,this.blockT=this.parryT=this.dodgeT=0,this.knockVel.set(0,0,0))}contactLine(e,t,n){if(this.swingStyle==="punch"&&this.swingCombo%2&&(!this.rig||this.rig.has("swingLeft"))){const i=this.rig?.bone("handL")??null;if(i){i.localToWorld(e.set(0,0,0)),t.copy(e).addScaledVector(new R(Math.sin(this.facing),0,Math.cos(this.facing)),Math.max(.5,n));return}if(!this.rig){this.elbowL.localToWorld(e.set(0,-.31,.02)),t.copy(e);return}}this.handAnchor.localToWorld(e.set(this.combatGrip==="wide"?-.2:0,0,0)),this.handAnchor.localToWorld(t.set(this.combatGrip==="wide"?-.2:0,-n,0))}writeFootContacts([e,t]){if(!this.root.visible||this.rig){e.y=t.y=-100;return}this.kneeL.localToWorld(e.set(0,-.475,.055)),this.kneeR.localToWorld(t.set(0,-.475,.055))}guard(e){this.guardOn=e}setGolfAddress(e){this.golfAddress=e}golfWindup(e){e&&this.setGolfClub(e),this.swingT=-1,this.cheerT=0,this.golfAnim="windup",this.golfT=0}golfStrike(e){e&&this.setGolfClub(e),this.swingT=-1,this.cheerT=0,this.golfAnim="strike",this.golfT=0}golfCancel(){this.golfAnim==="windup"&&(this.golfAnim="none")}setWeatherHunch(e){this.weatherHunch=Math.max(0,Math.min(3,e))}cheer(e=1.2,t){if(this.downed||this.riseT>0)return;const n=["arms","fist","clap"];this.cheerStyle=t??n[Math.floor(Math.random()*n.length)],this.cheerT=e,this.cheerTotal=e,this.blockT=this.parryT=this.dodgeT=0,this.rigRestart=!0}stagger(e,t,n,i=.42){this.downed||(this.riseT=0,this.staggerT=i,this.staggerTotal=i,this.recoilSide=e*Math.cos(this.facing)-t*Math.sin(this.facing),this.recoilFront=e*Math.sin(this.facing)+t*Math.cos(this.facing),this.knockVel.set(e*n,0,t*n),this.swingT=-1,this.cheerT=0,this.blockT=this.parryT=this.dodgeT=0,this.rigRestart=!0,this.golfAnim!=="none"&&(this.golfAnim="none"))}blockImpact(e=.34){this.downed||this.riseT>0||(this.blockT=e,this.blockTotal=e,this.parryT=this.dodgeT=0,this.rigRestart=!0)}parryFlash(e=.44){this.downed||this.riseT>0||(this.parryT=e,this.parryTotal=e,this.blockT=this.dodgeT=0,this.rigRestart=!0)}dodge(e=.36){this.downed||this.riseT>0||(this.dodgeT=e,this.dodgeTotal=e,this.blockT=this.parryT=0,this.rigRestart=!0)}get staggered(){return this.staggerT>0}get dodging(){return this.dodgeT>0}get bridgeLean(){return this.dodgeT<=0||this.dodgeTotal<=.55?0:ox(1-Math.max(0,this.dodgeT)/this.dodgeTotal)}fillStance(e){Qt(e,An),e.torsoX=.1,e.torsoY=-.12,e.torsoPy=1.01,e.armLX=-.55,e.armLZ=.22,e.elbowLX=-1.25,e.armRX=-.5,e.armRZ=.05,e.elbowRX=-1.2,e.legLX=-.12,e.legRX=.1,e.kneeLX=.2,e.kneeRX=.18,e.headY=.08,e.clubX=this.clubRestX[this.clubKind]-.25}fillGuard(e){const t=Math.sin(this.idleT*2.2)*.02;Qt(e,An),e.torsoX=.16,e.torsoY=-.2+t,e.torsoPy=1+Math.sin(this.idleT*4.4)*.006,e.headX=-.08,e.headY=.2,e.armLX=-1.05+t*.6,e.armLZ=.32,e.elbowLX=-1.6,e.armRX=-.72,e.armRZ=.1,e.elbowRX=-1.45,e.legLX=-.16,e.legLZ=-.06,e.legRX=.12,e.legRZ=.08,e.kneeLX=.3,e.kneeRX=.26,e.clubX=this.clubRestX[this.clubKind]-.55}fillAir(e){Qt(e,An),e.torsoX=.12,e.torsoPy=1.04,e.headX=-.05,e.armLX=-.55,e.armLZ=-.5,e.elbowLX=-.7,e.armRX=-.45,e.armRZ=.48,e.elbowRX=-.6,e.legLX=.34,e.kneeLX=.7,e.legRX=-.5,e.kneeRX=.95,e.legLZ=-.05,e.legRZ=.05,e.clubX=this.clubRestX[this.clubKind]-.2}fillIdle(e){Qt(e,An);const t=this.idleT,n=Math.sin(t*1.55),i=Math.sin(t*.42);if(e.torsoX=.03+n*.014,e.torsoPy=1.03+n*.005,e.torsoZ=i*.03,e.torsoY=-i*.05,e.headX=-.02+Math.sin(t*.5+.7)*.035-n*.008,e.headY=Math.sin(t*.31)*.2+Math.sin(t*.17+1.3)*.12+i*.1,e.headZ=-i*.025,e.armLX=.04+n*.02+i*.02,e.armRX=.04-n*.025-i*.015,e.armLZ=-.09-n*.012-Math.abs(i)*.01,e.armRZ=.09+n*.012,e.elbowLX=-.16-n*.02+i*.03,e.elbowRX=-.14-n*.02-i*.03,e.legLX=i*.03,e.legRX=-i*.03,e.legLZ=-i*.025,e.legRZ=-i*.025,e.kneeLX=.05+Math.max(0,i)*.09,e.kneeRX=.05+Math.max(0,-i)*.09,e.clubX=this.clubRestX[this.clubKind]-.05+n*.015,this.weatherHunch>0){const r=(this.weatherHunch>=3?.88:.55)*(.94+.06*Math.sin(t*6.5)),o=(a,l)=>a+(l-a)*r;e.torsoX=o(e.torsoX,.3),e.torsoPy=o(e.torsoPy,.99),e.headX=o(e.headX,.12),e.armLX=o(e.armLX,-2.25),e.armRX=o(e.armRX,-2.25),e.armLZ=o(e.armLZ,-.3),e.armRZ=o(e.armRZ,.3),e.elbowLX=o(e.elbowLX,-1.15),e.elbowRX=o(e.elbowRX,-1.15),e.kneeLX=o(e.kneeLX,.2),e.kneeRX=o(e.kneeRX,.2)}}fillLocomotion(e,t,n,i){Qt(e,An);const r=n?1:$n((t-4.4)/1.7),o=$n(t/4),a=Math.sin(this.walkPhase),l=Math.cos(this.walkPhase),c=Math.sin(this.walkPhase-.36),h=Math.cos(this.walkPhase*2),u=.48*o+.34*r+.08;e.legLX=a*u-Math.max(0,-a)*.08*r,e.legRX=-a*u-Math.max(0,a)*.08*r;const f=Math.max(0,-l)*(.68+r*.72),d=Math.max(0,l)*(.68+r*.72),p=Math.max(0,a)*.14*o,_=Math.max(0,-a)*.14*o;e.kneeLX=.07+f*u*1.18+p,e.kneeRX=.07+d*u*1.18+_;const g=(.44+.46*r)*o;e.armLX=.05-c*g,e.armRX=.05+c*g*.9,e.armLY=-c*.08*o,e.armRY=c*.08*o,e.armLZ=-.075-r*.045-Math.abs(a)*.02,e.armRZ=.075+r*.045+Math.abs(a)*.02;const m=-.22-r*.92;e.elbowLX=m-Math.max(0,c)*.42*o,e.elbowRX=m-Math.max(0,-c)*.42*o;const y=i?.accel??0,x=i?.turn??0,v=(.5-.5*h)*(.024+r*.026)*o;e.torsoPy=1.028+v-r*.016,e.torsoX=.035+.045*o*(1-r)+.175*r+Dt(y*.014,-.08,.1),e.torsoY=a*(.095+.075*r)*o,e.torsoZ=-l*.034*o-Dt(x*.08,-.22,.22)*Math.min(1,.42+t*.12),e.headY=-e.torsoY*.68+Dt(x*.12,-.28,.28),e.headX=-e.torsoX*.48-r*.04,e.headZ=-e.torsoZ*.68,e.clubX=this.clubRestX[this.clubKind]-.1+c*.07}fillSwing(e){const t=this.tgt,n=this.poseA,i=this.poseB,r=this.poseC,o=this.poseD,a=this.clubRestX[this.clubKind];this.fillStance(n),Qt(i,n),Qt(r,n),Qt(o,n);const l=.3,c=.5,h=.72;if(this.swingStyle==="punch"){const u=this.swingCombo%2===0;i.torsoX=.08,i.torsoY=u?-.42:.36,i.torsoPy=1.02,u?(i.armRX=.12,i.armRZ=.02,i.elbowRX=-2,i.armLX=-.95,i.armLZ=.25,i.elbowLX=-1.6):(i.armLX=.08,i.armLZ=-.02,i.elbowLX=-2,i.armRX=-.9,i.armRZ=.15,i.elbowRX=-1.6),r.torsoX=.2,r.torsoY=u?.4:-.38,r.torsoPy=.99,r.headY=-r.torsoY*.6,u?(r.armRX=-1.55,r.armRZ=-.14,r.elbowRX=-.06,r.armLX=-.3,r.armLZ=.3,r.elbowLX=-1.7):(r.armLX=-1.5,r.armLZ=.14,r.elbowLX=-.06,r.armRX=-.35,r.armRZ=.12,r.elbowRX=-1.7),r.legLX=-.22,r.legRX=.14,r.kneeLX=.26,r.kneeRX=.2}else if(this.swingStyle==="kick"){const u=this.swingCombo%2===1,f=(d,p,_,g,m)=>{u?(d.legLX=p,d.kneeLX=_,d.legRX=g,d.kneeRX=m):(d.legRX=p,d.kneeRX=_,d.legLX=g,d.kneeLX=m)};i.torsoX=-.12,i.torsoY=u?.2:-.2,i.torsoPy=1.02,i.armLX=-.95,i.armLZ=.25,i.elbowLX=-1.5,i.armRX=-.9,i.armRZ=.1,i.elbowRX=-1.45,f(i,-1.02,1.55,.08,.2),r.torsoX=-.34,r.torsoY=u?-.34:.34,r.torsoPy=1.03,r.headX=.1,r.headY=u?.3:-.3,r.armLX=u?-.25:-.65,r.armLZ=u?-.75:.5,r.elbowLX=-.7,r.armRX=u?.35:-.55,r.armRZ=u?.55:.75,r.elbowRX=-.75,f(r,-1.56,.06,.14,.24),o.torsoX=-.1,o.torsoY=u?-.12:.12,o.torsoPy=1.01,o.armLX=-.8,o.armLZ=.2,o.elbowLX=-1.3,o.armRX=-.75,o.armRZ=.1,o.elbowRX=-1.25,f(o,-.48,.62,.06,.18)}else this.swingStyle==="heavy"?(i.torsoX=-.2,i.torsoPy=1.025,i.headX=.05,i.armRX=-2.65,i.armRZ=.06,i.elbowRX=-.55,i.armLX=-2.55,i.armLZ=.06,i.elbowLX=-.55,i.legLX=-.08,i.legRX=.08,i.kneeLX=.14,i.kneeRX=.16,i.clubX=a-.5,r.torsoX=.55,r.torsoY=.04,r.torsoPy=.93,r.headX=-.28,r.armRX=-.34,r.armRZ=-.02,r.elbowRX=-.12,r.armLX=-.3,r.armLZ=.04,r.elbowLX=-.1,r.legLX=-.26,r.legRX=.2,r.legLZ=-.08,r.legRZ=.08,r.kneeLX=.42,r.kneeRX=.36,r.clubX=a+.1,o.torsoX=.42,o.torsoPy=.96,o.headX=-.16,o.armRX=-.18,o.armLX=-.14,o.elbowRX=-.15,o.elbowLX=-.15,o.legLX=-.22,o.legRX=.18,o.kneeLX=.32,o.kneeRX=.28,o.clubX=a):(i.torsoX=-.04,i.torsoY=-.62,i.torsoZ=-.05,i.headY=.34,i.armRX=-2.25,i.armRZ=.4,i.elbowRX=-.95,i.armLX=-.5,i.armLZ=.2,i.elbowLX=-.9,i.legLX=-.05,i.legRX=.1,i.kneeLX=.15,i.kneeRX=.18,i.clubX=a-.3,r.torsoX=.26,r.torsoY=.5,r.torsoZ=.03,r.torsoPy=.98,r.headY=-.3,r.armRX=-.72,r.armRZ=-.22,r.elbowRX=-.1,r.armLX=.12,r.armLZ=.1,r.elbowLX=-.4,r.legLX=-.2,r.legRX=.16,r.kneeLX=.24,r.kneeRX=.2,r.clubX=a-.25,o.torsoX=.3,o.torsoY=.6,o.headY=-.3,o.armRX=.16,o.armRZ=-.18,o.elbowRX=-.3,o.armLX=.02,o.armLZ=.08,o.elbowLX=-.5,o.legLX=-.2,o.legRX=.16,o.kneeLX=.24,o.kneeRX=.2,o.clubX=a-.1);e<l?en(t,n,i,Nt(e/l)):e<c?en(t,i,r,Math.pow($n((e-l)/(c-l)),1.7)):e<h?en(t,r,o,ds((e-c)/(h-c))):en(t,o,n,Nt($n((e-h)/(1-h))))}fillAddress(e){const t=this.clubKind==="putter",n=Math.sin(this.idleT*1.9),i=Math.sin(this.idleT*3.1)*.018;Qt(e,An),e.grip=1,e.torsoX=(t?.44:.6)+n*.008,e.torsoY=.05+i*.4,e.torsoPy=1.005+n*.003,e.headX=(t?.34:.42)-n*.005,e.headY=-.04-i*.35,e.armLX=(t?-.3:-.26)+i*.45,e.armLZ=.44,e.armRX=(t?-.32:-.28)+i*.45,e.armRZ=-.2,e.elbowLX=t?-.14:-.1,e.elbowRX=t?-.14:-.09,e.legLX=-.05,e.legLZ=-.05,e.legRX=-.02,e.legRZ=.05,e.kneeLX=.1,e.kneeRX=.08,e.clubX=this.clubRestX[this.clubKind]+i*.8}fillGolfTop(e,t){const n=this.clubKind==="putter",i=this.clubRestX[this.clubKind];if(this.fillAddress(e),e.swingArc=n?-.09-t*.15:-1-t*.25,n){e.torsoY=-.12-t*.6,e.headY=.1,e.armRX=-.46,e.armRZ=-.22,e.armLX=-.44,e.armLZ=.44,e.elbowRX=-.16,e.elbowLX=-.14,e.clubX=i-.1;return}e.torsoX=.44,e.torsoY=-.98-t,e.torsoZ=-.07,e.torsoPy=.995,e.headX=.24,e.headY=.84+t*.5,e.armRX=-1.4-t*.5,e.armRZ=.42,e.armLX=-1.08-t*.4,e.armLZ=.5,e.elbowRX=-.62,e.elbowLX=-.95,e.legLX=-.09,e.legLZ=-.06,e.legRX=-.03,e.kneeLX=.22,e.kneeRX=.2,e.clubX=i-.34}fillGolfImpact(e){const t=this.clubKind==="putter",n=this.clubRestX[this.clubKind];if(this.fillAddress(e),t){e.torsoY=.03,e.armRX=-.28,e.armLX=-.26,e.elbowRX=-.1,e.elbowLX=-.1,e.clubX=n+.01;return}e.torsoX=.6,e.torsoY=.16,e.torsoZ=.02,e.torsoPy=.995,e.headX=.4,e.headY=-.1,e.armRX=-.12,e.armRZ=-.2,e.armLX=-.1,e.armLZ=.24,e.elbowRX=-.06,e.elbowLX=-.06,e.legLX=-.1,e.legRX=-.02,e.kneeLX=.2,e.kneeRX=.18,e.clubX=n+.02}fillGolfFinish(e){const t=this.clubKind==="putter",n=this.clubRestX[this.clubKind];if(this.fillAddress(e),e.swingArc=t?.12:1,t){e.torsoX=.48,e.torsoY=.14,e.armRX=-.1,e.armRZ=-.22,e.armLX=-.08,e.armLZ=.44,e.elbowRX=-.1,e.elbowLX=-.1,e.clubX=n+.07;return}e.torsoX=.36,e.torsoY=.98,e.torsoZ=.08,e.torsoPy=1.005,e.headX=.1,e.headY=-.5,e.armRX=-1.72,e.armRZ=-.3,e.armLX=-1.3,e.armLZ=.6,e.elbowRX=-.75,e.elbowLX=-.5,e.legLX=-.05,e.legLZ=.03,e.legRX=-.06,e.kneeLX=.16,e.kneeRX=.2,e.clubX=n-.7}installEyelids(e){const t=new Pt({color:e,roughness:.5,metalness:0}),n=[];for(const o of[-1,1]){const a=new ae(1,14,8);a.scale(.0176,.0114,.0106),a.translate(o*.035,0,0),n.push(a)}const i=xd(n,!1);for(const o of n)o.dispose();if(!i){t.dispose();return}const r=new tt(i,t);r.position.set(0,.018,.088),r.scale.y=.001,r.visible=!1,r.castShadow=!1,r.receiveShadow=!1,this.head.add(r),this.eyelidMesh=r,this.materials.push(t),this.geometries.push(i)}applyPose(e){const t=Math.sin(this.idleT*1.55);this.torso.scale.set(1+t*.006,1+t*.008,1+t*.008),this.torso.rotation.set(e.torsoX,e.torsoY,e.torsoZ),this.torso.position.y=e.torsoPy,this.head.rotation.set(e.headX,e.headY,e.headZ),this.armL.rotation.set(e.armLX,e.armLY,e.armLZ),this.armR.rotation.set(e.armRX,e.armRY,e.armRZ),this.elbowL.rotation.set(e.elbowLX,e.elbowLY,0),this.elbowR.rotation.set(e.elbowRX,e.elbowRY,0),this.legL.rotation.set(e.legLX,0,e.legLZ),this.legR.rotation.set(e.legRX,0,e.legRZ),this.kneeL.rotation.x=e.kneeLX,this.kneeR.rotation.x=e.kneeRX,this.clubGroup.rotation.set(e.clubX,e.clubY,e.clubZ),this.clubGroup.scale.y=1,e.grip>.001?this.solveGrip(e.grip,e.swingArc):this.combatGrip&&!this.captive&&!this.downed&&!this.staggered&&this.poseWeapon(this.combatGrip)}poseWeapon(e){const t=this.swingT<0?0:this.swingT/this.swingDur,n=Nt(t/.31)*(1-Nt((t-.31)/.19)),i=Nt((t-.5)/.2)*(1-Nt((t-.7)/.3)),r=Nt((t-.29)/.21)*(1-Nt((t-.5)/.26)),o=e==="wide"||e==="clinch",a=this.swingStyle==="heavy",l=this.guardOn&&this.swingT<0?1:0,c=e==="single"?.3:o?0:.15,h=new R(c*(1-r)+(o?.13:.25)*(n-i),(e==="clinch"?1.42:o?1.22:1.17)+n*(o?.16:a?.67:.39)+.15*r+.32*l-.18*i,(o?.49:.35)-.17*n+(o?.19:.33)*r+.08*i),u=new R(.33*(1-r)+.6*n-1.17*i,-.48+1.5*n+.39*r+l,.67-1.04*n+.35*r).normalize(),f=this.torso.quaternion.clone().invert();for(const d of[-1,1]){if(d<0&&e==="single")continue;const p=h.clone();o?p.x+=d*.2:e==="shaft"&&p.addScaledVector(u,d*.055),p.sub(this.torso.position).applyQuaternion(f);const _=this.reachHand(d,p,1);if(d>0){const g=new It().setFromUnitVectors(new R(0,-1,0),u);this.handAnchor.quaternion.copy(_.invert().multiply(f).multiply(g)),this.clubGroup.rotation.set(0,0,0)}}}reachHand(e,t,n){const i=e<0?this.armL:this.armR,r=e<0?this.elbowL:this.elbowR,o=t.sub(i.position),a=Dt(o.length(),.04,.6399),l=o.clone().normalize(),c=new R(e*.65,-.7,-1);c.addScaledVector(l,-c.dot(l)).normalize();const h=(a*a+.33**2-.31**2)/(2*a),u=l.multiplyScalar(h).addScaledVector(c,Math.sqrt(.33**2-h**2)),f=new R(0,-1,0),d=new It().setFromUnitVectors(f,u.clone().normalize()),p=new It().setFromUnitVectors(f,o.sub(u).normalize());return i.quaternion.slerp(d,n),r.quaternion.slerp(d.invert().multiply(p),n),p}solveGrip(e,t){const n=this.clubKind==="putter",i=n?0:Nt(Math.abs(t)),r=new R(.014+t*.14,.045+i*.63,.26+i*.12),o=new R(0,-1,0),a=this.torso.quaternion.clone().invert(),l=new R(0,-.91,.415).normalize().applyAxisAngle(new R(0,.415,.91).normalize(),t*(n?1:2.35)+Math.sign(t)*i*1.45).applyQuaternion(a);for(const c of[-1,1]){const h=this.reachHand(c,r.clone().addScaledVector(l,c*.043),e);if(c>0){const u=new It().setFromUnitVectors(o,l);this.clubGroup.quaternion.slerp(h.invert().multiply(u),e);const f=this.clubKind==="driver"?.86:this.clubKind==="wood"?.84:.82;this.clubGroup.scale.y+=e*((.945-.035/this.root.scale.y)/f-1)}}}update(e,t=0,n=!1,i){if(this.bubbleTimer>0&&(this.bubbleTimer-=e,this.bubble&&this.bubbleTimer<=0&&(this.bubble.visible=!1)),this.rig){this.updateRig(e,t,n,i);return}if(this.captive){this.fillStance(this.tgt),this.tgt.torsoX=.26+.09*Math.sin(this.idleT*8),this.tgt.torsoY=.23*Math.sin(this.idleT*6),this.tgt.armLZ=-.54,this.tgt.armRZ=.54,this.tgt.legLX=-.34,this.tgt.kneeLX=.51,this.tgt.kneeRX=.31,this.idleT+=e,en(this.pose,this.pose,this.tgt,1-Math.exp(-18*e)),this.applyPose(this.pose);return}if(this.downT>0){this.downT=Math.max(0,this.downT-e),this.fallTime+=e;const f=Nt(this.fallTime/.42)*Nt(this.downT/.72),d=Math.sin(f*Math.PI);this.root.rotation.order="YXZ",this.root.rotation.x=f*1.39*this.recoilFront,this.root.rotation.z=-f*1.39*this.recoilSide,Qt(this.tgt,An),this.tgt.kneeLX=.66*d+.24*f,this.tgt.kneeRX=.87*d+.42*f,this.tgt.legLX=-.34*d-.15*f,this.tgt.legRX=-.58*d,this.tgt.torsoX=.26*d-this.recoilFront*.1*f,this.tgt.torsoPy-=.09*d,this.tgt.armLZ=-.85*d-.38*f,this.tgt.armRZ=.62*d+.55*f,this.tgt.elbowLX=-.81*f,this.tgt.elbowRX=-.39*f,en(this.pose,this.pose,this.tgt,1-Math.exp(-15*e)),this.applyPose(this.pose),this.knockVel.multiplyScalar(Math.exp(-6*e)),this.downT<=0&&(this.root.rotation.x=this.root.rotation.z=0,this.knockVel.set(0,0,0),this.staggerT=0);return}if(this.root.rotation.z*=Math.max(0,1-e*8),this.idleT+=e,this.nextBlink-=e,this.nextBlink<=0&&(this.blinkT=.14,this.nextBlink=2+Math.random()*4.2),this.eyelidMesh)if(this.blinkT>0){this.blinkT=Math.max(0,this.blinkT-e);const f=1-this.blinkT/.14;this.eyelidMesh.visible=!0,this.eyelidMesh.scale.y=Math.max(.04,Math.sin(Math.min(1,Math.max(0,f))*Math.PI)),this.blinkT<=0&&(this.eyelidMesh.visible=!1)}else this.eyelidMesh.visible&&(this.eyelidMesh.visible=!1);const r=i?.grounded??!0;r||(this.wasAir=!0),r&&this.wasAir&&(this.wasAir=!1,this.landT=.2),this.landT>0&&(this.landT=Math.max(0,this.landT-e));const o=this.tgt,a=this.clubRestX[this.clubKind];let l=15+Math.min(11,t*2.3),c=!0;if(this.dodgeT>0&&this.dodgeTotal>.55){const f=this.bridgeLean;Qt(o,An),o.torsoX=-.98*f+.02,o.torsoPy=1.03-.3*f,o.torsoY=.1*f,o.headX=-.3*f,o.headY=-.12*f,o.armLX=-1.02*f,o.armLZ=-.92*f,o.elbowLX=-.28*f,o.armRX=-.8*f,o.armRZ=.92*f,o.elbowRX=-.34*f,o.legLX=.1-.62*f,o.kneeLX=.16+.82*f,o.legRX=.08+.3*f,o.kneeRX=.14+.46*f,l=24,c=!1}else if(this.staggerT>0){this.staggerT-=e;const f=Math.max(0,this.staggerT/this.staggerTotal),d=Math.sin(f*Math.PI);Qt(o,An),o.torsoX=this.recoilFront*.42*d+.02,o.torsoZ=-this.recoilSide*.32*d,o.torsoY=(.17+this.recoilSide*.28)*d,o.headX=this.recoilFront*.32*d,o.armLX=.7*d+.04,o.armRX=.8*d+.04,o.armLZ=-.55*d-.08,o.armRZ=.55*d+.08,o.legLX=-.25*d,o.legRX=.3*d,o.kneeLX=.3*d,o.kneeRX=.25*d,o.clubX=a-.2*d,l=26,c=!1,this.knockVel.multiplyScalar(Math.exp(-5.2*e)),this.staggerT<=0&&this.knockVel.set(0,0,0)}else if(this.cheerT>0){this.cheerT-=e;const f=1-Math.max(0,this.cheerT)/this.cheerTotal;Qt(o,An),o.armLX=-2.5+Math.sin(f*Math.PI*6)*.28,o.armRX=-2.5+Math.cos(f*Math.PI*6)*.28,o.armLZ=-.25,o.armRZ=.25,o.elbowLX=-.25,o.elbowRX=-.25,o.torsoY=Math.sin(f*Math.PI*4)*.12,o.torsoPy=1.03+Math.abs(Math.sin(f*Math.PI*3))*.05,o.kneeLX=.08+Math.max(0,Math.sin(f*Math.PI*6))*.16,o.kneeRX=.08+Math.max(0,-Math.sin(f*Math.PI*6))*.16,o.headX=-.12,l=20,c=!1}else if(this.swingT>=0){this.swingT+=e;const f=this.swingT/this.swingDur;this.fillSwing(f),l=30,f>=1&&(this.swingT=-1),c=!1}else if(this.golfAnim==="windup"){this.golfT+=e;const f=ds(this.golfT/.32),d=Math.min(.12,Math.max(0,this.golfT-.32)*.22);this.fillAddress(this.poseA),this.fillGolfTop(this.poseB,d),en(o,this.poseA,this.poseB,f),l=18,c=!1}else if(this.golfAnim==="strike"){this.golfT+=e;const f=this.golfT,d=this.clubKind==="putter",p=d?.1:.13,_=p+(d?.15:.26),g=_+(d?.35:.5),m=g+(d?.45:.55);this.fillGolfTop(this.poseB,.05),this.fillGolfImpact(this.poseC),this.fillGolfFinish(this.poseA),f<p?(en(o,this.poseB,this.poseC,Math.pow($n(f/p),1.9)),l=40):f<_?(en(o,this.poseC,this.poseA,ds((f-p)/(_-p))),l=36):f<g?(Qt(o,this.poseA),l=26):f<m?(this.fillAddress(this.poseB),en(o,this.poseA,this.poseB,Nt((f-g)/(m-g))),l=16):(this.golfAnim="none",this.fillAddress(o),l=17),c=!1}else if(this.golfAnim==="auto"){this.golfT+=e;const f=this.golfT,d=this.clubKind==="putter",p=d?.3:.38,_=p+(d?.1:.15),g=_+(d?.15:.27),m=g+.3,y=m+.5;f<p?(this.fillAddress(this.poseA),this.fillGolfTop(this.poseB,0),en(o,this.poseA,this.poseB,ds(f/p)),l=18):f<_?(this.fillGolfTop(this.poseB,.05),this.fillGolfImpact(this.poseC),en(o,this.poseB,this.poseC,Math.pow($n((f-p)/(_-p)),1.9)),l=40):f<g?(this.fillGolfImpact(this.poseC),this.fillGolfFinish(this.poseA),en(o,this.poseC,this.poseA,ds((f-_)/(g-_))),l=36):f<m?(this.fillGolfFinish(o),l=26):f<y?(this.fillGolfFinish(this.poseA),this.fillAddress(this.poseB),en(o,this.poseA,this.poseB,Nt((f-m)/(y-m))),l=16):(this.golfAnim="none",this.fillAddress(o),l=17),c=!1}else if(this.golfAddress&&t<=.15){this.fillAddress(o);const f=Math.sin(this.idleT*1.9)*.008;o.torsoX+=f,o.headY+=Math.sin(this.idleT*.5)*.04,l=17,c=!1}else if(this.guardOn&&t<=.25)this.fillGuard(o),l=18,c=!1;else if(!r)this.fillAir(o),l=14,c=!1;else if(t>.15){const f=n?9.2+Math.min(1.2,Math.max(0,t-4.8)*.3):4.9+t*.52;this.walkPhase+=e*f,this.fillLocomotion(o,t,n,i)}else this.fillIdle(o);if(c&&this.landT>0){const f=this.landT/.2;o.kneeLX+=f*.55,o.kneeRX+=f*.55,o.torsoPy-=f*.07,o.torsoX+=f*.16,o.legLX-=f*.22,o.legRX-=f*.22}const h=1-Math.exp(-l*e),u=this.pose;for(const f of fc)u[f]+=(o[f]-u[f])*h;this.applyPose(u)}swing(e="club",t=0,n,i=!1){if(this.downT>0||this.riseT>0||this.staggerT>0||this.captive)return;const r=this.golfAddress&&e==="club"?"golf":e;if(r==="golf"){this.golfAnim="auto",this.golfT=0;return}this.swingStyle=r,this.swingCombo=t%3,this.swingFinisher=i,this.swingDur=n??(i?.64:r==="punch"?.36:r==="kick"?.42:r==="heavy"?.56:.46),this.swingT=0,this.cheerT=0,this.blockT=this.parryT=this.dodgeT=0,this.rigRestart=!0,this.golfAnim!=="none"&&(this.golfAnim="none")}get swinging(){return this.swingT>=0&&this.swingT>.12&&this.swingT<.26}get strikeReady(){return this.swingT>=0&&this.swingT>=this.swingDur*.3}get dead(){return this.corpse}die(e,t){if(this.corpse)return;this.corpse=!0;const n=oo[(Math.floor(e)%oo.length+oo.length)%oo.length];this.corpsePose=n.pose,this.corpseRoll=n.roll,this.corpseH=.2,this.downT=0,this.riseT=0,this.staggerT=0,this.swingT=-1,this.cheerT=0,this.blockT=this.parryT=this.dodgeT=0,this.guardOn=!1,this.golfAnim="none",this.captive=!1,this.fallTime=0,this.knockVel.set(0,0,0),t!==void 0&&(this.facing=t),this.root.rotation.order="YXZ",this.root.rotation.set(0,this.facing,0),this.rigRestart=!0,this.lastRigState="",this.bubble&&(this.bubble.visible=!1),this.bubbleTimer=0,this.rig||(this.downT=1e9,this.recoilFront=1,this.recoilSide=-this.corpseRoll/1.39)}updateCorpseRig(e,t){this.fallTime+=t;const i=this.fallTime>=.82;if(!i)e.playFirst(["down","hit","idle"],{fade:.1,once:!0,restart:this.rigRestart,timeScale:1.3});else{if(this.lastRigState!=="dead"){e.playFirst(["down","hit","idle"],{fade:0,once:!0,restart:!1,timeScale:0}),e.update(0);const o=e.bone("hips");o&&(this.root.updateWorldMatrix(!0,!0),o.getWorldPosition(this.corpseTmp),this.corpseH=Math.max(.08,this.corpseTmp.y-this.root.position.y))}e.playFirst(["down","hit","idle"],{fade:0,once:!0,restart:!1,timeScale:0})}this.rigRestart=!1;const r=Nt((this.fallTime-.82*.6)/(.82*.6));if(this.corpsePose&&e.setOverlay(this.corpsePose,r,0),e.update(t),i){const o=this.corpseRoll*Nt((this.fallTime-.82)/.4);this.root.rotation.z=o,this.rigRoot&&(this.rigRoot.position.y=this.corpseH*(1-Math.cos(o))),this.lastRigState="dead"}else this.lastRigState="down"}addWound(e=Math.random,t=.075){const n=this.rig?10:6;if(this.wounds>=n)return;this.wounds++,this.woundGeo??=new ae(1,9,6),this.woundMat??=new Pt({color:8261905,roughness:.3,metalness:0});const i=new tt(this.woundGeo,this.woundMat);i.castShadow=!1,i.receiveShadow=!1;const r=t*(.7+e()*.65);if(this.rig){const c=["chest","spine","hips","upperArmL","upperArmR","upperLegL","upperLegR","chest","spine"],h=this.rig.bone(c[Math.floor(e()*c.length)]);if(!h)return;this.root.updateWorldMatrix(!0,!0),h.getWorldPosition(this.corpseTmp);const u=e()*Math.PI*2,f=.05+e()*.09;i.position.set(this.corpseTmp.x+Math.cos(u)*f,this.corpseTmp.y+(e()-.5)*.26,this.corpseTmp.z+Math.sin(u)*f),i.rotation.set(e()*3,e()*3,e()*3),i.scale.set(r,r*(.45+e()*.35),r*(.8+e()*.45)),i.updateMatrix(),h.attach(i);return}const o=[{g:this.torso,y:.3,rx:.17,rz:.15},{g:this.torso,y:.13,rx:.15,rz:.14},{g:this.armL,y:-.22,rx:.02,rz:.06},{g:this.armR,y:-.22,rx:.02,rz:.06},{g:this.legL,y:-.25,rx:.02,rz:.085},{g:this.legR,y:-.25,rx:.02,rz:.085}],a=o[Math.floor(e()*o.length)],l=e()<.5?-1:1;i.position.set((e()-.5)*a.rx,a.y+(e()-.5)*.12,l*a.rz*.85),i.scale.set(r,r*.75,r*.35),a.g.add(i)}knockDown(e=3.4,t,n=0){this.corpse||(this.downed||(this.fallTime=0),t&&(this.recoilSide=t.x*Math.cos(this.facing)-t.z*Math.sin(this.facing),this.recoilFront=t.x*Math.sin(this.facing)+t.z*Math.cos(this.facing)),this.downT=e,this.riseT=0,this.knockVel.set(0,0,0),t&&this.knockVel.addScaledVector(t,n),this.staggerT=0,this.swingT=-1,this.cheerT=0,this.blockT=this.parryT=this.dodgeT=0,this.rigRestart=!0,this.golfAnim="none",this.guardOn=!1)}get downed(){return this.downT>0||this.corpse}recover(){this.corpse&&(this.corpse=!1,this.corpsePose=null,this.corpseRoll=0,this.fallTime=0,this.lastRigState="",this.rigRoot&&(this.rigRoot.position.y=0)),this.downT=0,this.riseT=0,this.staggerT=0,this.swingT=-1,this.cheerT=0,this.blockT=this.parryT=this.dodgeT=0,this.rigRestart=!1,this.golfAnim="none",this.guardOn=!1,this.root.rotation.z=0,this.root.rotation.x=0,this.knockVel.set(0,0,0)}say(e,t=4){if(e=Xy(e),!this.bubbleCanvas){this.bubbleCanvas=document.createElement("canvas"),this.bubbleCanvas.width=512,this.bubbleCanvas.height=150;const p=new qu(this.bubbleCanvas);p.colorSpace=zt;const _=new Vu({map:p,transparent:!0,depthTest:!1,depthWrite:!1});this.bubble=new P0(_),this.bubble.scale.set(1.5,.44,1),this.bubble.position.y=2.06,this.bubble.renderOrder=20,this.root.add(this.bubble),this.materials.push(_)}const n=this.bubbleCanvas,i=n.getContext("2d");i.clearRect(0,0,n.width,n.height);const r=i.createLinearGradient(0,0,0,130);r.addColorStop(0,"rgba(12, 22, 38, 0.94)"),r.addColorStop(1,"rgba(5, 10, 20, 0.96)"),i.fillStyle=r,i.strokeStyle="rgba(228, 200, 146, 0.6)",i.lineWidth=2.5;const o=26,a=n.width-14,l=104;i.beginPath(),i.roundRect(7,8,a,l,o),i.fill(),i.stroke(),i.strokeStyle="rgba(140, 200, 255, 0.35)",i.lineWidth=2,i.beginPath(),i.roundRect(13,14,a-12,l-12,o-6),i.stroke(),i.fillStyle=r,i.beginPath(),i.moveTo(n.width/2-12,l+7),i.lineTo(n.width/2,l+30),i.lineTo(n.width/2+12,l+7),i.closePath(),i.fill(),i.fillStyle="#f4f7fb",i.font="600 26px Inter, Segoe UI, sans-serif",i.textAlign="center",i.textBaseline="middle";const c=e.split(" "),h=[];let u="";for(const p of c){const _=u?`${u} ${p}`:p;i.measureText(_).width>a-34&&u?(h.push(u),u=p):u=_}u&&h.push(u);const f=h.slice(0,2);f.forEach((p,_)=>i.fillText(p,n.width/2,(f.length===1?61:46)+_*32));const d=this.bubble.material;d.map&&(d.map.needsUpdate=!0),this.bubble.visible=!0,this.bubbleTimer=t}dispose(){pr.shared.unregister(this),this.rig&&this.detachRig(),this.woundGeo?.dispose(),this.woundMat?.dispose();for(const t of this.geometries)t.dispose();for(const t of this.materials)t.dispose();this.bubble?.material?.map?.dispose()}}const kd=[{key:"power",label:"Power",short:"PWR"},{key:"accuracy",label:"Accuracy",short:"ACC"},{key:"spin",label:"Spin craft",short:"SPN"},{key:"shortGame",label:"Short game",short:"SHT"},{key:"recovery",label:"Recovery",short:"REC"},{key:"charisma",label:"Presence",short:"PRE"}];function pi(s){return{powerPct:(s.power-70)*.26,controlPct:(s.accuracy-70)*.3,spinPct:(s.spin-70)*.22,puttAssist:(s.shortGame-70)*.0012,rageGainPct:(s.charisma-70)*.2,maxHp:(s.recovery-70)*.35,meleePct:(s.recovery-70)*.22,focusStart:(s.recovery-70)*.06}}const Ln=Zs;function Ii(s,e,t,n,i,r,o,a,l){const[c,h,u,f,d,p]=l,_={power:c,accuracy:h,spin:u,shortGame:f,recovery:d,charisma:p},g=kd.reduce((m,y)=>_[m.key]>=_[y.key]?m:y);return{id:s,name:e,nickname:t,archetype:n,home:i,flag:"EARTH",quote:r,bio:o,stats:_,modifiers:pi(_),accent:ki(a.accent??Ln.accent),look:{...Ln,rigId:s,shoes:16447729,...a},perk:{name:n,detail:`${g.label} leads this build at ${_[g.key]}/100.`}}}function ci(s,e,t,n,i,r,o,a,l,c,h,u,f){const[d,p,_,g,m,y]=h,x={power:d,accuracy:p,spin:_,shortGame:g,recovery:m,charisma:y};return{id:s,name:e,nickname:t,archetype:n,home:r,flag:o,species:Zy[i],quote:a,bio:l,stats:x,modifiers:pi(x),accent:ki(c.accent??Ln.accent),look:{...Ln,shoes:16447729,hat:"none",glasses:"none",rigId:s,...c,species:i},perk:{name:u,detail:f}}}const mi=[Ii("luca-rio","Luca Rio","Neon","Long driver","Miami, Florida","The crowd can pick the line. I’ll pick the distance.","A former sprinter who loads his trail leg for a towering draw.",{skin:13011807,shirt:15755578,pants:13624892,cap:1546651,shoes:1939610,hairColor:2365457,hairStyle:"short",hat:"none",accent:1614754,kit:"prism",build:1.03},[94,68,74,69,72,87]),Ii("cole-west","Cole West","Midnight","Shot shaper","Dawn Ridge, Virginia","One look at the wind is enough.","Cole learned to flight a low iron under the oak branches at Dawn Ridge.",{shirt:1382170,pants:1513756,cap:1579548,hairColor:2169105,hat:"visor",glasses:"wayfarer",accent:15056227,kit:"gold"},[78,91,87,76,70,68]),Ii("malik-bell","Malik Bell","Anchor","Recovery specialist","Baltimore, Maryland","I like a difficult lie.","A caddie turned pro, Malik sees exits from the thickest rough.",{skin:7292464,shirt:1918516,pants:15260870,cap:1918516,shoes:1918516,hairColor:1511950,hairStyle:"short",hat:"cap",build:1.1,height:1.03,accent:14267998},[85,73,67,73,96,70]),Ii("finn-ward","Finn Ward","Gale","Links player","Lahinch, Ireland","A little rain makes the green honest.","Finn grew up playing running approaches across the dunes of County Clare.",{skin:15119766,shirt:1994612,pants:15062970,hat:"cap",cap:1994612,shoes:8145710,hairColor:10834474,hairStyle:"short",longSleeve:!0,accent:13218426,build:.98},[72,82,77,94,76,67]),Ii("tomas-luz","Tomás Luz","Orbit","Spin specialist","Porto, Portugal","Watch the second bounce.","Tomás shaped his wedge game on terraced greens above the Douro.",{skin:12618336,shirt:2052003,pants:2052003,cap:15920868,shoes:15855334,hairColor:5911840,hairStyle:"short",hat:"none",glasses:"none",accent:2052003,height:.99,build:.99},[71,78,97,85,67,76]),Ii("aya-mori","Aya Mori","Stillwater","Precision player","Kobe, Japan","I aim for the quiet side of the green.","A patient tournament closer with a repeatable fade and a deft putting stroke.",{skin:14922385,shirt:8830168,pants:2984843,cap:15986662,shoes:15921126,hairColor:2103064,hairStyle:"ponytail",hat:"visor",accent:3116947,height:.94,build:.89,fitted:!0},[66,97,79,90,68,72]),Ii("zoe-king","Zoe King","Encore","Crowd favourite","Kingston, Jamaica","Save some noise for eighteen.","A fearless match player who takes on carries over water when the gallery gathers.",{skin:9064756,shirt:15101272,pants:2919312,cap:15914436,shoes:15921126,hairColor:2234133,hairStyle:"wavy",hat:"none",accent:2919312,height:1.01,build:.94,fitted:!0},[88,74,72,70,76,97]),{id:"alex-vale",name:"Alex Vale",nickname:"The Architect",archetype:"Balanced tactician",home:"Dawn Ridge, Earth",flag:"EARTH",quote:"Every hole is a question. I like to read it twice.",bio:"A Blue Ridge club pro who treats a round like a blueprint. Alex has no glaring weakness and gains a little control with every club in the bag.",accent:"#e4c484",stats:{power:78,accuracy:82,spin:76,shortGame:78,recovery:76,charisma:72},perk:{name:"Measured Line",detail:"+4% accuracy and +2% power. A clean default for any course."},look:{...Ln,rigId:"alex-vale",skin:13211250,shirt:3356220,pants:2105894,cap:2500653,shoes:1974307,hairColor:2234901,hairStyle:"swept",hat:"none",glasses:"none",accent:14267998},modifiers:pi({power:78,accuracy:82,spin:76,shortGame:78,recovery:76,charisma:72})},{id:"nia-okafor",name:"Nia Okafor",nickname:"Afterburner",archetype:"Power driver",home:"Caloris Rim, Mercury",flag:"MERCURY COLONIST",quote:"Why lay up when the sun is still watching?",bio:"A human long-drive specialist born in the Caloris Rim solar-crew habitat on Mercury. Nia carries greens that others cannot reach, but her dispersion asks for patience.",accent:"#ff9b62",stats:{power:96,accuracy:63,spin:70,shortGame:68,recovery:68,charisma:84},perk:{name:"Solar Carry",detail:"Huge ball speed and extra rage gain. Big misses are part of the deal."},look:{...Ln,rigId:"nia-okafor",skin:7226672,shirt:1842466,pants:1974052,cap:15231532,shoes:1974052,accent:15231532,hairColor:1380366,hairStyle:"short",hat:"none",glasses:"none"},modifiers:pi({power:96,accuracy:63,spin:70,shortGame:68,recovery:68,charisma:84})},{id:"kenji-arata",name:"Kenji Arata",nickname:"Silk Line",archetype:"Precision iron player",home:"Kyoto Prefecture, Earth",flag:"EARTH",quote:"The flag is small. The fairway is wide. Choose carefully.",bio:"A range rat with a painter's touch. Kenji's iron shots hold tight lines, and his soft hands turn firm greens into easy two-putts.",accent:"#8ad8c2",stats:{power:64,accuracy:96,spin:84,shortGame:89,recovery:72,charisma:64},perk:{name:"Quiet Hands",detail:"Best-in-class dispersion and putting pace. Trades raw distance for control."},look:{...Ln,rigId:"kenji-arata",skin:13935998,shirt:15921127,pants:1977416,cap:2045268,shoes:15986920,accent:2045268,hairColor:1380879,hairStyle:"swept",hat:"none",glasses:"none",fitted:!0},modifiers:pi({power:64,accuracy:96,spin:84,shortGame:89,recovery:72,charisma:64})},{id:"sofia-reyes",name:"Sofia Reyes",nickname:"Little Thunder",archetype:"Short-game artist",home:"Atacama, Chile",flag:"EARTH",quote:"Give me a wedge and thirty feet. That is all the drama I need.",bio:"Raised on hardpan and high desert wind, Sofia learned to make the ball dance around the green. Her flop shots and putts are pure show business.",accent:"#ff93b3",stats:{power:69,accuracy:85,spin:90,shortGame:97,recovery:74,charisma:82},perk:{name:"Dust Devil",detail:"Elite spin and putt assist. Wedges bite, and the cup looks wider."},look:{...Ln,rigId:"sofia-reyes",skin:12485212,shirt:15788246,pants:13003335,cap:15986662,shoes:15986662,accent:2788236,hairColor:2758930,hairStyle:"ponytail",hat:"visor",glasses:"none",fitted:!0},modifiers:pi({power:69,accuracy:85,spin:90,shortGame:97,recovery:74,charisma:82})},{id:"bruno-kessler",name:"Bruno Kessler",nickname:"The Anvil",archetype:"Power brawler",home:"Dolomites, South Tyrol",flag:"EARTH",quote:"I do not practice my anger. I come by it naturally.",bio:"A mountain strongman who swings like he is splitting firewood. Bruno shrugs off brawls, heals fast, and turns galleries into a home advantage.",accent:"#ffb45e",stats:{power:90,accuracy:62,spin:60,shortGame:64,recovery:93,charisma:58},perk:{name:"Anvil Frame",detail:"Extra health, stronger melee and faster recovery. Accuracy is a rumour."},look:{...Ln,rigId:"bruno-kessler",skin:13803647,shirt:7218744,pants:3027256,cap:3422013,shoes:15723232,accent:7218744,hairColor:5978916,hairStyle:"short",hat:"none",longSleeve:!1,glasses:"none",height:1.04,build:1.16},modifiers:pi({power:90,accuracy:62,spin:60,shortGame:64,recovery:93,charisma:58})},{id:"imani-sol",name:"Imani Sol",nickname:"The Diplomat",archetype:"All-round closer",home:"Cape Town, South Africa",flag:"EARTH",quote:"A calm gallery is worth two shots on the back nine.",bio:"A touring veteran who wins the room before she wins the hole. Imani builds Focus quickly, keeps her head, and makes very few mistakes.",accent:"#8cb8ff",stats:{power:74,accuracy:84,spin:79,shortGame:82,recovery:82,charisma:96},perk:{name:"Open Mic",detail:"Strong rage and Focus gain plus extra starting Focus. A social powerhouse."},look:{...Ln,rigId:"imani-sol",skin:6043687,shirt:1998722,pants:1998722,cap:14267998,accent:10476008,hairColor:1380366,hairStyle:"swept",hat:"none",glasses:"none"},modifiers:pi({power:74,accuracy:84,spin:79,shortGame:82,recovery:82,charisma:96})},ci("pyra-voss","Pyra Voss","Slagheart","Volcanic bruiser","cinderkin","Caloris Rim, Mercury","MERCURY","The crust breaks. I keep swinging.","A basalt-forged enforcer from Mercury's scorched rim. Pyra detonates the ball off the tee and shrugs off bad lies, but her dispersion and wedge touch are rough.",{skin:4926242,shirt:2759448,pants:1709850,cap:16743226,shoes:2827298,accent:16747069,height:1.07,build:1.03},[97,60,64,63,88,74],"Magma Core","Tour-best carry and extra health for brawls. Wide dispersion and clumsy wedges are the price."),ci("saphira-vell","Saphira Vell","Pressure Rose","Pressure anchor","veilborn","Maxwell Montes, Venus","VENUS","Crushing air, calm hands. I have carried heavier things than a trophy.","A squat, armored Venusian used to 90 bars of pressure. Saphira owns the best stamina and recovery on tour and putts like silk, but she is the shortest hitter in the field.",{skin:14066526,shirt:9391394,pants:2235426,cap:16764782,shoes:3812128,accent:16765562,height:.88,build:1.18},[58,78,64,88,97,83],"Amber Shell","Massive health, faster recovery and elite short-game assist. Very low power off the tee."),ci("kael-vol","Kael Vol","Live Wire","Arc striker","ionid","Pele Patera, Io","JUPITER","Count the sparks. That is how far it is going.","An antennae-crowned ionid charged by Io's volcanic flux. Kael blends explosive speed with heavy spin, yet tires quickly and has little touch around the green.",{skin:3886982,shirt:3813218,pants:1711413,cap:16769126,shoes:3092818,accent:16769126,height:1.06,build:.86,fitted:!0},[90,70,89,66,60,78],"Live Wire","Explosive power and heavy spin generation. Low stamina and a shaky recovery game."),ci("nerida-quell","Nerida Quell","Tideglass","Glacier iron player","europan","Conamara Chaos, Europa","JUPITER","The ice remembers every line I have drawn on it.","A fin-crested Europan with ice in her veins. Nerida holds laser-straight irons and lands soft, spinning approaches, but she gives up distance and feeds on quiet crowds.",{skin:8042436,shirt:1925488,pants:14281191,cap:12121343,shoes:1915973,accent:11465727,height:.97,build:.92,fitted:!0},[63,97,87,85,72,62],"Glacier Line","Best-in-class accuracy with soft spin and a tidy wedge game. Short off the tee and low on presence."),ci("xeris-karr","Xeris Karr","The Carapace","Shellback grinder","titanid","Kraken Mare, Titan","SATURN","Go ahead. The rough cannot hurt me.","A four-eyed Titanid with a chitin shell built for methane storms. Xeris grinds out messy lies, heals fast and owns the sand, but generates little rage and keeps to himself.",{skin:4930606,shirt:3426363,pants:2104603,cap:16753231,shoes:2761244,accent:16753231,height:1,build:1.07,longSleeve:!0},[71,82,72,89,94,58],"Chitin Shell","Huge health, strong melee and a dependable wedge game. Low presence gives slow rage gain."),ci("veyla-rune","Veyla Rune","Geode","Crystal sentinel","riftborn","Messina Chasma, Titania","URANUS","I do not bend. The course will.","A crystal-crowned Riftborn carved by Uranus's sideways light. Veyla is accurate, durable and hard to rattle, though her stiff hands struggle on and around the green.",{skin:10195382,shirt:4475534,pants:2434364,cap:10482404,shoes:3026250,accent:10482404,height:1.05,build:1.08},[82,91,68,60,93,65],"Rift Crystal","Accurate, durable and hard to knock off line. Stiff short game and a narrow spin window."),ci("thal-vey","Thal Vey","Undertow","Trench trick-shot artist","abyssal","Siphon Planum, Triton","NEPTUNE","Watch the ball drown in the cup.","A lure-crowned deep-sea Abyssal from Triton's frost trenches. Thal bends shots with unmatched spin, owns the short game and charms galleries, but has modest power and low stamina.",{skin:3101048,shirt:5388426,pants:1318963,cap:8053247,shoes:1645359,accent:8053247,height:.99,build:.95,fitted:!0},[67,76,97,93,61,86],"Abyssal Touch","Tour-best spin, silky wedges and a magnetic gallery pull. Fragile stamina and modest carry."),ci("pip-nix","Pip Nix","Frostlight","Pocket closer","plutonid","Sputnik Planitia, Pluto","PLUTO","Small comet. Big finish.","A tiny, big-eared Plutonid wrapped in a frost ruff. Pip is the best putter on tour and a crowd favourite, but is easily overpowered off the tee and tires quickly.",{skin:14862024,shirt:13065344,pants:15788514,cap:16766686,shoes:15722207,accent:16761039,height:.82,build:1,fitted:!0},[52,88,79,96,59,91],"Frost Pocket","Elite putting, accuracy and crowd charm in a tiny frame. Easily overpowered and quick to tire.")],ps=[{id:"clubhouse",name:"Signature kit",note:"Each golfer's own tournament colours, cut and crest."},{id:"alpine",name:"Alpine knit",note:"A knit sweater, warm trousers and a wool beanie in this golfer's colours."},{id:"links",name:"Links visor",note:"A dotted links polo, sand trousers and a visor in this golfer's colours."},{id:"orbital",name:"Orbital shell",note:"A technical shell jacket, golf trousers and a cap in this golfer's colours. Open face."}],hu=new Map;function $t(s,e,t){const n=s>>16&255,i=s>>8&255,r=s&255,o=e>>16&255,a=e>>8&255,l=e&255,c=Math.round(n+(o-n)*t),h=Math.round(i+(a-i)*t),u=Math.round(r+(l-r)*t);return c<<16|h<<8|u}function Ia(s,e){const t=Math.min(255,Math.round((s>>16&255)*e)),n=Math.min(255,Math.round((s>>8&255)*e)),i=Math.min(255,Math.round((s&255)*e));return t<<16|n<<8|i}function hi(s){return(.299*(s>>16&255)+.587*(s>>8&255)+.114*(s&255))/255}function dx(s,e){const t=s.look,n=t.shirt,i=t.pants,r=t.accent,o=t.cap;if(e==="alpine"){const u=hi(n)>.58?$t(n,2893360,.24):n,f=hi(i)<.58?i:$t(i,3817296,.6);let d=$t(o,r,.28);return hi(d)>.86&&(d=Ia(d,.88)),{...t,kit:void 0,shirt:u,pants:f,cap:d,shoes:$t(t.shoes,4862499,.52),accent:$t(r,15722198,.38),hat:"beanie",glasses:"none",longSleeve:!0,rigId:`${s.id}-alpine`}}if(e==="links"){const u=hi(n)<.84?n:Ia(n,.93),f=$t(i,13877402,.5),d=hi(o)<.82?$t(o,14008730,.3):$t(r,14008730,.4);return{...t,kit:void 0,shirt:u,pants:f,cap:d,shoes:$t(t.shoes,9067062,.5),accent:$t(r,15919832,.3),hat:"visor",glasses:"aviator",longSleeve:!1,rigId:`${s.id}-links`}}const a=hi(n)>.28?$t(n,2435894,.24):$t(n,3818322,.32);let l=$t(i,2371656,.42);hi(l)>.46&&(l=$t(l,2371656,.5));const c=hi(r),h=c>.18&&c<.84?r:$t(r,2765378,.35);return{...t,kit:void 0,shirt:a,pants:l,cap:h,shoes:Ia(l,.72),accent:r,hat:"cap",glasses:"none",longSleeve:!0,rigId:`${s.id}-orbital`}}function ao(s,e){const t=`${s.id}:${e}`,n=hu.get(t);if(n)return n;let i;if(e==="clubhouse"||!Object.hasOwn(Bl,e))i={...s.look};else if(s.look.species){const r=Bl[e];i={...s.look,kit:void 0,shirt:r.shirt,pants:r.pants,cap:r.cap,shoes:r.shoes,accent:r.accent,hat:"none",longSleeve:r.longSleeve??!1,glasses:"none",rigId:`${s.id}-${e}`}}else i=dx(s,e);return hu.set(t,i),i}function fx(s){const e=[],t=n=>`${n>=0?"+":""}${Math.round(n)}%`;return Math.abs(s.modifiers.powerPct)>=1&&e.push(`${t(s.modifiers.powerPct)} power`),Math.abs(s.modifiers.controlPct)>=1&&e.push(`${t(s.modifiers.controlPct)} accuracy`),Math.abs(s.modifiers.spinPct)>=1&&e.push(`${t(s.modifiers.spinPct)} spin`),s.modifiers.puttAssist>=.01&&e.push(`+${Math.round(s.modifiers.puttAssist*100)}% putting`),e.join(" · ")}function ki(s){return`#${(s&16777215).toString(16).padStart(6,"0")}`}function Da(s,e,t){const n=parseInt(s.slice(1),16),i=parseInt(e.slice(1),16),r=n>>16,o=n>>8&255,a=n&255,l=i>>16,c=i>>8&255,h=i&255,u=Math.round(r+(l-r)*t),f=Math.round(o+(c-o)*t),d=Math.round(a+(h-a)*t);return`#${(u<<16|f<<8|d).toString(16).padStart(6,"0")}`}function px(s,e){switch(s){case"cinderkin":{const t="#211a1c";return`
      <path d="M54 60 C36 46 28 27 34 11 C44 24 54 35 67 43Z" fill="${t}"/>
      <path d="M106 60 C124 46 132 27 126 11 C116 24 106 35 93 43Z" fill="${t}"/>
      <path d="M64 51 L73 28 L80 42 L88 22 L96 51Z" fill="#3d3236"/>
      <path d="M56 92 L62 108 L80 115 L98 108 L104 92 L102 68 C98 50 62 50 58 68Z" fill="${e.skin}"/>
      <path d="M60 71 L75 66 L74 73 L61 77Z" fill="${e.glow}"/>
      <path d="M100 71 L85 66 L86 73 L99 77Z" fill="${e.glow}"/>
      <path d="M71 90 Q80 95 89 90" stroke="${e.skinDark}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M64 112 L58 126 L66 134 L72 122 L80 114" stroke="${e.accent}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M80 114 L88 126 L94 122 L100 132" stroke="${e.accent}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M26 138 C34 121 48 116 62 119 L56 131 C46 129 38 134 34 142Z" fill="${t}"/>
      <path d="M134 138 C126 121 112 116 98 119 L104 131 C114 129 122 134 126 142Z" fill="${t}"/>`}case"veilborn":return`
      <path d="M42 72 C40 34 60 18 80 18 C102 18 122 36 118 72 C108 55 98 47 80 47 C62 47 52 55 42 72Z" fill="#eba13c"/>
      <path d="M56 36 C68 25 90 24 104 36" stroke="#ffe3a6" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
      <ellipse cx="80" cy="84" rx="28" ry="30" fill="${e.skin}"/>
      <path d="M52 64 C64 53 96 53 108 64" stroke="#b97932" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="65" cy="80" r="8" fill="#1a2424"/><circle cx="65" cy="80" r="4.5" fill="${e.glow}"/>
      <circle cx="95" cy="80" r="8" fill="#1a2424"/><circle cx="95" cy="80" r="4.5" fill="${e.glow}"/>
      <circle cx="80" cy="59" r="7" fill="#1a2424"/><circle cx="80" cy="59" r="4" fill="${e.glow}"/>
      <path d="M72 94 Q80 99 88 94" stroke="${e.skinDark}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M48 120 C62 105 98 105 112 120 L106 132 C92 122 68 122 54 132Z" fill="#b97932"/>
      <path d="M120 92 C136 102 140 118 130 130" stroke="#1f5e66" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M40 92 C24 102 20 118 30 130" stroke="#1f5e66" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="80" cy="124" r="8" fill="#ffe3a6" opacity=".9"/>`;case"ionid":return`
      <path d="M66 52 C58 32 48 19 38 12" stroke="#2a2c5c" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M94 52 C102 32 112 19 122 12" stroke="#2a2c5c" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="38" cy="12" r="7" fill="${e.accent}"/><circle cx="38" cy="12" r="3" fill="${e.glow}"/>
      <circle cx="122" cy="12" r="7" fill="${e.accent}"/><circle cx="122" cy="12" r="3" fill="${e.glow}"/>
      <path d="M70 50 L76 26 L81 46 L86 22 L90 50Z" fill="${e.accent}"/>
      <path d="M52 82 L30 72 L46 96Z" fill="#f0a43a"/><path d="M108 82 L130 72 L114 96Z" fill="#f0a43a"/>
      <ellipse cx="80" cy="78" rx="28" ry="32" fill="${e.skin}"/>
      <path d="M60 76 L72 70 L75 77 L63 82Z" fill="#ffd75a"/><path d="M100 76 L88 70 L85 77 L97 82Z" fill="#ffd75a"/>
      <path d="M72 92 Q80 97 88 92" stroke="${e.skinDark}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="80" cy="60" r="7" fill="#2a2c5c"/><circle cx="80" cy="60" r="4" fill="${e.glow}"/>
      <path d="M52 124 C64 114 96 114 108 124" stroke="${e.accent}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="80" cy="134" r="11" fill="#2a2c5c"/><circle cx="80" cy="134" r="6.5" fill="${e.accent}"/><circle cx="80" cy="134" r="3" fill="${e.glow}"/>`;case"europan":return`
      <path d="M68 52 C68 30 74 16 80 8 C86 20 90 34 90 52Z" fill="${e.accent}"/>
      <path d="M78 50 C78 34 80 22 80 16 C83 28 84 38 84 50Z" fill="${e.glow}" opacity=".7"/>
      <path d="M54 68 L26 42 L46 46 L62 60Z" fill="${e.accent}"/><path d="M106 68 L134 42 L114 46 L98 60Z" fill="${e.accent}"/>
      <ellipse cx="80" cy="78" rx="30" ry="34" fill="${e.skin}"/>
      <path d="M58 66 C66 58 72 58 76 62" stroke="${e.accent}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M102 66 C94 58 88 58 84 62" stroke="${e.accent}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="66" cy="78" rx="7.5" ry="9" fill="#0d2b35"/><ellipse cx="94" cy="78" rx="7.5" ry="9" fill="#0d2b35"/>
      <circle cx="66" cy="78" r="4" fill="${e.accent}"/><circle cx="94" cy="78" r="4" fill="${e.accent}"/>
      <circle cx="64" cy="75" r="1.6" fill="#fff"/><circle cx="92" cy="75" r="1.6" fill="#fff"/>
      <path d="M74 94 Q80 98 86 94" stroke="${e.skinDark}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M54 96 L46 106 M58 101 L51 112 M106 96 L114 106 M102 101 L109 112" stroke="#1d5a68" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M24 136 L36 112 L44 132 L40 142Z" fill="${e.glow}"/><path d="M136 136 L124 112 L116 132 L120 142Z" fill="${e.glow}"/>
      <path d="M60 126 L80 120 L100 126" stroke="${e.glow}" stroke-width="3" fill="none" stroke-linecap="round"/>`;case"titanid":return`
      <path d="M64 55 C56 38 48 24 38 16" stroke="#241b16" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M96 55 C104 38 112 24 122 16" stroke="#241b16" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="38" cy="15" r="6.5" fill="${e.accent}"/><circle cx="122" cy="15" r="6.5" fill="${e.accent}"/>
      <circle cx="38" cy="15" r="3" fill="${e.glow}"/><circle cx="122" cy="15" r="3" fill="${e.glow}"/>
      <path d="M48 68 C50 32 64 18 80 18 C98 18 112 32 114 68 C104 53 96 46 80 46 C64 46 56 53 48 68Z" fill="#3b2c22"/>
      <path d="M62 32 C70 25 90 25 98 33" stroke="#6a5135" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="80" cy="82" rx="27" ry="29" fill="${e.skin}"/>
      <ellipse cx="66" cy="80" rx="8" ry="9" fill="#ffb04f"/><ellipse cx="94" cy="80" rx="8" ry="9" fill="#ffb04f"/>
      <ellipse cx="66" cy="80" rx="2.4" ry="6.5" fill="#1b1410"/><ellipse cx="94" cy="80" rx="2.4" ry="6.5" fill="#1b1410"/>
      <circle cx="60" cy="66" r="4" fill="${e.glow}"/><circle cx="100" cy="66" r="4" fill="${e.glow}"/>
      <path d="M64 100 C55 106 55 116 65 118" stroke="#6a5135" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M96 100 C105 106 105 116 95 118" stroke="#6a5135" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M26 138 C34 118 48 112 64 116 L58 130 C48 128 40 134 36 142Z" fill="#3b2c22"/>
      <path d="M134 138 C126 118 112 112 96 116 L102 130 C112 128 120 134 124 142Z" fill="#3b2c22"/>
      <path d="M58 124 L80 118 L102 124" stroke="#6a5135" stroke-width="5" fill="none" stroke-linecap="round"/>`;case"riftborn":return`
      <path d="M80 6 L91 32 L82 52 L71 34Z" fill="${e.accent}"/>
      <path d="M60 22 L70 46 L60 58 L50 40Z" fill="${e.accent}" opacity=".8"/>
      <path d="M100 22 L110 40 L100 58 L90 46Z" fill="${e.accent}" opacity=".8"/>
      <path d="M44 54 L58 42 L60 62 L48 72Z" fill="${e.accent}" opacity=".65"/>
      <path d="M116 54 L112 72 L100 62 L102 42Z" fill="${e.accent}" opacity=".65"/>
      <path d="M56 62 L66 46 L94 46 L104 62 L100 94 L80 110 L60 94Z" fill="${e.skin}"/>
      <path d="M58 72 L72 68 L70 76 L59 79Z" fill="${e.glow}"/><path d="M102 72 L88 68 L90 76 L101 79Z" fill="${e.glow}"/>
      <path d="M80 60 L87 71 L80 82 L73 71Z" fill="${e.glow}" stroke="${e.accent}" stroke-width="2"/>
      <path d="M72 94 L88 94" stroke="${e.skinDark}" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 134 L42 108 L48 128 L46 142Z" fill="${e.accent}"/><path d="M38 142 L48 116 L56 134 L54 144Z" fill="${e.accent}" opacity=".75"/>
      <path d="M130 134 L118 108 L112 128 L114 142Z" fill="${e.accent}"/><path d="M122 142 L112 116 L104 134 L106 144Z" fill="${e.accent}" opacity=".75"/>
      <path d="M62 126 L80 132 L98 126" stroke="${e.glow}" stroke-width="3" fill="none" stroke-linecap="round"/>`;case"abyssal":return`
      <path d="M54 56 C34 62 28 86 38 108" stroke="#152b4a" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M106 56 C126 62 132 86 122 108" stroke="#152b4a" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M62 48 C50 66 46 92 56 116" stroke="#24466d" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M98 48 C110 66 114 92 104 116" stroke="#24466d" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="38" cy="108" r="5.5" fill="${e.glow}"/><circle cx="122" cy="108" r="5.5" fill="${e.glow}"/><circle cx="56" cy="116" r="5" fill="${e.glow}"/><circle cx="104" cy="116" r="5" fill="${e.glow}"/>
      <path d="M80 46 C70 26 86 14 99 18" stroke="#24466d" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="100" cy="20" r="9" fill="${e.glow}"/><circle cx="100" cy="20" r="4.5" fill="${e.accent}"/>
      <path d="M50 84 L30 72 L44 94Z" fill="${e.accent}" opacity=".85"/><path d="M110 84 L130 72 L116 94Z" fill="${e.accent}" opacity=".85"/>
      <ellipse cx="80" cy="82" rx="28" ry="31" fill="${e.skin}"/>
      <ellipse cx="66" cy="80" rx="9" ry="10" fill="#06111f"/><ellipse cx="94" cy="80" rx="9" ry="10" fill="#06111f"/>
      <ellipse cx="66" cy="80" rx="5" ry="5.5" fill="${e.accent}"/><ellipse cx="94" cy="80" rx="5" ry="5.5" fill="${e.accent}"/>
      <circle cx="66" cy="80" r="2.2" fill="#06111f"/><circle cx="94" cy="80" r="2.2" fill="#06111f"/>
      <circle cx="64" cy="77" r="1.5" fill="#fff"/><circle cx="92" cy="77" r="1.5" fill="#fff"/>
      <path d="M72 98 Q80 103 88 98" stroke="${e.skinDark}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M66 104 L74 112 L80 108 L86 112 L94 104" stroke="#152b4a" stroke-width="4" fill="none" stroke-linejoin="round"/>
      <path d="M58 126 L80 120 L102 126" stroke="${e.accent}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`;case"plutonid":return`
      <ellipse cx="56" cy="40" rx="14" ry="34" transform="rotate(-10 56 40)" fill="#f2e6e4"/>
      <ellipse cx="104" cy="40" rx="14" ry="34" transform="rotate(10 104 40)" fill="#f2e6e4"/>
      <ellipse cx="56" cy="42" rx="6.5" ry="23" transform="rotate(-10 56 42)" fill="${e.accent}"/>
      <ellipse cx="104" cy="42" rx="6.5" ry="23" transform="rotate(10 104 42)" fill="${e.accent}"/>
      <path d="M80 30 L87 44 L80 58 L73 44Z" fill="${e.glow}"/>
      <ellipse cx="80" cy="82" rx="31" ry="30" fill="${e.skin}"/>
      <circle cx="66" cy="80" r="8.5" fill="#1b1420"/><circle cx="94" cy="80" r="8.5" fill="#1b1420"/>
      <circle cx="64" cy="77" r="2" fill="#fff"/><circle cx="92" cy="77" r="2" fill="#fff"/>
      <ellipse cx="80" cy="89" rx="4" ry="3" fill="#8a5563"/>
      <path d="M75 96 Q80 99 85 96" stroke="${e.skinDark}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <circle cx="55" cy="92" r="5" fill="${e.accent}" opacity=".45"/><circle cx="105" cy="92" r="5" fill="${e.accent}" opacity=".45"/>
      <g fill="#f2e6e4" stroke="#d8b7c2" stroke-width="2">
        <circle cx="42" cy="116" r="10"/><circle cx="58" cy="122" r="12"/><circle cx="76" cy="126" r="11"/>
        <circle cx="96" cy="126" r="11"/><circle cx="114" cy="122" r="12"/><circle cx="128" cy="114" r="9"/>
      </g>
      <path d="M52 126 C68 134 94 134 110 126" stroke="${e.shirtDark}" stroke-width="2" fill="none" opacity=".5"/>`}}let mx=0;function Na(s,e,t=160){const n=`${s.id}-${e.species??"human"}-${e.shirt}-${e.hat}-${++mx}`.replace(/[^a-z0-9-]/gi,""),i=ki(e.skin),r=Da(i,"#2c130c",.34),o=ki(e.shirt),a=Da(o,"#060a12",.5),l=ki(e.accent),c=ki(e.hairColor??2759442),h=ki(e.cap),u=s.accent,f=(e.build??1)>1.08?8:0;let d="";e.hairStyle==="ponytail"?d=`<path d="M103 64 C132 56 139 86 124 108 C116 118 102 112 107 97 C114 84 110 74 101 70Z" fill="${c}"/>`:e.hairStyle==="wavy"?d=`<path d="M45 68 C42 94 47 109 57 112 C54 96 58 83 63 72Z M113 68 C121 91 117 112 105 114 C110 97 106 83 99 72Z" fill="${c}"/>`:e.hat==="none"&&(d=`<path d="M48 70 C42 45 62 30 82 31 C106 31 120 47 114 72 C108 52 97 44 78 45 C64 46 55 54 48 70Z" fill="${c}"/>`);let p="";e.hat==="cap"?p=`<path d="M48 61 C49 36 65 26 83 27 C103 28 113 42 113 61Z" fill="${h}"/><path d="M52 61 C78 55 105 56 131 66 C112 68 78 67 48 65Z" fill="${a}"/><rect x="49" y="58" width="65" height="5" rx="2" fill="${l}" opacity=".7"/>`:e.hat==="bucket"?p=`<path d="M53 58 C54 34 67 27 83 28 C98 28 109 38 111 58Z" fill="${h}"/><path d="M38 62 C60 54 105 54 128 65 C108 73 58 72 34 67Z" fill="${h}"/><path d="M52 59 C70 56 94 56 112 60" stroke="${l}" stroke-width="4" fill="none"/>`:e.hat==="visor"?p=`<path d="M50 53 C66 44 99 44 114 53 L114 58 C96 55 68 55 50 58Z" fill="${h}"/><path d="M53 56 C80 52 105 55 128 64 C109 67 79 64 50 61Z" fill="${a}"/>`:e.hat==="beanie"?p=`<path d="M47 62 C46 34 64 24 83 25 C103 26 116 39 115 62Z" fill="${h}"/><path d="M45 59 C66 56 99 56 117 61 L116 70 C96 66 67 66 46 70Z" fill="${l}" opacity=".85"/>`:e.hat==="helmet"?p=`<path d="M44 66 C42 32 63 22 84 24 C107 25 120 43 117 67 L104 67 C104 51 96 43 82 43 C67 43 57 52 56 68Z" fill="${h}"/><path d="M58 62 C81 56 105 57 128 65 C108 70 78 69 54 68Z" fill="#152337" opacity=".82"/>`:p=`<path d="M49 69 C48 43 64 31 83 31 C102 31 116 43 115 68 C104 54 94 48 80 48 C66 48 56 55 49 69Z" fill="${c}"/>`;let _="";const g=77;e.glasses==="aviator"?_=`<path d="M58 73 C66 70 73 71 78 74 C73 85 63 86 58 79Z M86 74 C92 71 99 70 106 73 L102 80 C98 86 89 85 86 74Z" fill="rgba(60,190,220,.22)" stroke="${l}" stroke-width="1.8"/><path d="M78 75 Q82 72 86 75" stroke="${l}" stroke-width="1.5" fill="none"/>`:e.glasses==="wayfarer"?_=`<rect x="56" y="71" width="22" height="13" rx="3" fill="rgba(8,14,24,.72)" stroke="${l}" stroke-width="1.8"/><rect x="86" y="71" width="22" height="13" rx="3" fill="rgba(8,14,24,.72)" stroke="${l}" stroke-width="1.8"/><path d="M78 75 H86 M56 75 L49 72 M108 75 L114 72" stroke="${l}" stroke-width="1.6"/>`:e.glasses==="wire"&&(_=`<circle cx="67" cy="77" r="9" fill="rgba(255,255,255,.06)" stroke="${l}" stroke-width="1.6"/><circle cx="97" cy="77" r="9" fill="rgba(255,255,255,.06)" stroke="${l}" stroke-width="1.6"/><path d="M76 77 H88" stroke="${l}" stroke-width="1.5"/>`);const m=`<path d="M73 96 Q83 102 93 95" stroke="${r}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,y=`<path d="M61 68 Q67 64 74 67 M88 67 Q95 64 102 68" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,x=Da(l,"#ffffff",.55),v=`${d}
      <ellipse cx="80" cy="74" rx="31" ry="38" fill="${i}"/>
      <ellipse cx="67" cy="70" rx="8" ry="4" fill="#ffffff" opacity=".08"/>
      ${y}
      <ellipse cx="67" cy="${g}" rx="3" ry="3.4" fill="#14100d"/>
      <ellipse cx="97" cy="${g}" rx="3" ry="3.4" fill="#14100d"/>
      <circle cx="68" cy="${g-1}" r="1" fill="#fff" opacity=".75"/>
      <circle cx="98" cy="${g-1}" r="1" fill="#fff" opacity=".75"/>
      <path d="M81 79 L78 88 L85 89" stroke="${r}" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${m}
      ${_}
      ${p}`;return`<svg viewBox="0 0 160 180" width="${t}" role="img" aria-label="${s.name} portrait" class="golfer-portrait-svg">
    <defs>
      <radialGradient id="bg-${n}" cx="50%" cy="35%" r="75%">
        <stop offset="0%" stop-color="${u}" stop-opacity=".42"/>
        <stop offset="55%" stop-color="${a}" stop-opacity=".85"/>
        <stop offset="100%" stop-color="#070c16"/>
      </radialGradient>
      <linearGradient id="shirt-${n}" x1="0" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stop-color="${o}"/>
        <stop offset="100%" stop-color="${a}"/>
      </linearGradient>
      <clipPath id="clip-${n}"><rect width="160" height="180" rx="18"/></clipPath>
    </defs>
    <g clip-path="url(#clip-${n})">
      <rect width="160" height="180" fill="url(#bg-${n})"/>
      <circle cx="80" cy="78" r="58" fill="none" stroke="${u}" stroke-opacity=".28"/>
      <circle cx="80" cy="78" r="68" fill="none" stroke="${u}" stroke-opacity=".12" stroke-dasharray="2 6"/>
      <path d="M10 180 C10 138 36 119 80 119 C124 119 150 138 150 180Z" fill="url(#shirt-${n})"/>
      <path d="M${10-f} 180 C${10-f} 137 ${35-f} 117 80 117 C${125+f} 117 ${150+f} 137 ${150+f} 180Z" fill="none" stroke="${l}" stroke-opacity=".25" stroke-width="2"/>
      <path d="M64 120 L80 148 L96 120" fill="none" stroke="${l}" stroke-width="3" opacity=".85"/>
      <path d="M80 148 L80 180" stroke="${a}" stroke-width="3" opacity=".8"/>
      <rect x="68" y="99" width="24" height="28" rx="10" fill="${r}"/>
      ${e.species?px(e.species,{skin:i,skinDark:r,accent:l,glow:x,shirtDark:a}):v}
    </g>
  </svg>`}let Mi="";const Dn=s=>Mi?`${s}:${Mi}`:s;let gx;const Od="solar-tour-name",mc="solar-tour-golfer",gc="solar-tour-outfit",_c="solar-active-profile";function Jn(s){try{return localStorage.getItem(s)??""}catch{return""}}function tr(s,e){try{localStorage.setItem(s,e)}catch{}}function zl(){return Jn(Dn(Od)).trim().replace(/\s+/g," ").slice(0,24)}function _x(){return Mi}function Bd(s){return Jn(`solar-member:${s}`)!==""}function vx(){const s=Jn(_c);return!s||!Bd(s)?(Mi="",null):(Mi=s,{id:s,golfer:Jn(Dn(mc)),outfit:Jn(Dn(gc))||"clubhouse"})}function yx(){const s=[];try{for(let e=0;e<localStorage.length;e++){const t=localStorage.key(e)??"";t.startsWith("solar-member:")&&s.push(t.slice(13))}}catch{}return s.sort()}function xx(s){if(!s||!Bd(s))return null;const e=Jn(`solar-tour-golfer:${s}`);return e?{golfer:e,outfit:Jn(`solar-tour-outfit:${s}`)||"clubhouse"}:null}function Mx(){Mi="";try{localStorage.removeItem(_c)}catch{}}function bx(){if(!Mi)return null;const s=Jn(Dn(mc));return s?{golfer:s,outfit:Jn(Dn(gc))||"clubhouse"}:null}function zd(s,e,t){gx={golfer:s,outfit:e},tr(Dn(mc),s),tr(Dn(gc),e);const n=t?.trim().replace(/\s+/g," ").slice(0,24);n&&tr(Dn(Od),n)}async function wx(s,e,t){const n=s.trim().toLowerCase();if(!n)throw Error("Enter a profile name.");if(t&&e.length<8)throw Error("Use a password of 8 or more characters.");const i=`solar-member:${n}`;let r="";try{r=localStorage.getItem(i)??""}catch{throw Error("This browser is blocking local storage.")}if(t&&r)throw Error("Name already in use. Sign in or choose another name.");if(!t&&!r)throw Error("No such profile on this device. Create one first.");const o=r?JSON.parse(r):null,a=o?new Uint8Array(o.salt):crypto.getRandomValues(new Uint8Array(16)),l=await crypto.subtle.importKey("raw",new TextEncoder().encode(e),"PBKDF2",!1,["deriveBits"]),c=await crypto.subtle.deriveBits({name:"PBKDF2",salt:a,iterations:6e5,hash:"SHA-256"},l,256),h=btoa(String.fromCharCode(...new Uint8Array(c)));if(t)tr(i,JSON.stringify({salt:[...a],verifier:h}));else if(o.verifier!==h)throw Error("Incorrect password.");Mi=n,tr(_c,n)}const uu={signin:{tag:"01 · PROFILE",label:"Sign in",blurb:"Pick up your saved Golfer, talents, titles and career.",color:"#e4c484"},create:{tag:"02 · NEW PROFILE",label:"Create profile",blurb:"Keep your Golfer and tour progress on this device.",color:"#7de3ff"},guest:{tag:"03 · GUEST",label:"Play as guest",blurb:"Jump in without saving. Pick a Golfer each visit.",color:"#9be27a"}};function _o(s){return s.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]??e)}function Sx(s){const e=xx(s),t=e?mi.find(n=>n.id===e.golfer):void 0;return t?`Golfer saved · ${_o(t.name)}`:"No Golfer saved yet · choose one next"}function Lo(s,e,t,n){s.oncancel=d=>d.preventDefault();const i=vx(),r=yx(),o=n??(r.length>0?"signin":"create"),a=i?zl()||i.id:"",l=()=>{Mx(),e()};if(o==="guest"){l();return}const c=()=>{const d=bx(),p=d?mi.find(_=>_.id===d.golfer):void 0;if(d&&p){const _=ps.some(g=>g.id===d.outfit)?d.outfit:"clubhouse";zd(p.id,_),t();return}e()},h=Object.keys(uu).map(d=>{const p=uu[d];return`<button type="button" class="auth-choice" role="tab" id="authTab-${d}" aria-selected="${d===o}" aria-controls="authPanel" data-auth="${d}" style="--ac:${p.color}" tabindex="${d===o?0:-1}">
        <small>${p.tag}</small><b>${p.label}</b><span>${p.blurb}</span><i aria-hidden="true">↗</i>
      </button>`}).join("");let u;if(o==="create")u=`<form class="auth-form" autocomplete="off" novalidate>
        <div class="auth-fields cols-3">
          <label class="entry-name"><span>Profile name</span>
            <input name="profileName" autocomplete="username" maxlength="24" placeholder="Profile name" required />
          </label>
          <label class="entry-name"><span>Password</span>
            <input name="password" type="password" autocomplete="new-password" minlength="8" maxlength="128" placeholder="8 or more characters" required />
          </label>
          <label class="entry-name"><span>Confirm password</span>
            <input name="confirm" type="password" autocomplete="new-password" minlength="8" maxlength="128" placeholder="Repeat password" required />
          </label>
        </div>
        <div class="auth-submit">
          <p class="auth-note">Profiles stay in this browser only. Your password is salted and hashed on this device.</p>
          <output class="auth-error" role="alert"></output>
          <button type="submit" class="auth-primary">Create profile →</button>
        </div>
      </form>`;else{const d=i?`<div class="auth-resume">
          <div class="auth-resume-who"><small>REMEMBERED ON THIS DEVICE</small><b>${_o(a)}</b><span>${Sx(i.id)}</span></div>
          <button type="button" class="auth-primary" id="authContinue">Continue as ${_o(a)} →</button>
        </div>
        <div class="auth-or"><i></i><span>or sign in to another profile</span><i></i></div>`:"",p=r.length?"":'<p class="auth-note">No profiles on this device yet. <button type="button" class="auth-link" data-auth-jump="create">Create a profile</button> to save your Golfer and career.</p>';u=`${d}${p}
      <form class="auth-form" autocomplete="off" novalidate>
        <div class="auth-fields">
          <label class="entry-name"><span>Profile name</span>
            <input name="profileName" autocomplete="username" maxlength="24" list="authProfiles" placeholder="Profile name" required />
          </label>
          <label class="entry-name"><span>Password</span>
            <input name="password" type="password" autocomplete="current-password" minlength="8" maxlength="128" placeholder="Your password" required />
          </label>
          <datalist id="authProfiles">${r.map(_=>`<option value="${_o(_)}"></option>`).join("")}</datalist>
        </div>
        <div class="auth-submit">
          <p class="auth-note">Signing in loads this profile's saved Golfer and career.</p>
          <output class="auth-error" role="alert"></output>
          <button type="submit" class="auth-primary">Sign in →</button>
        </div>
      </form>`}s.innerHTML=`<section class="auth-card" aria-label="Account">
      <header class="auth-head">
        <small>SPACE TOUR GOLF · CHAMPIONSHIP SEASON 2026</small>
        <h1><span>Space Tour Golf:</span><em>Solar Mayhem</em></h1>
        <p>Fifteen courses across eight worlds. One rival who refuses to stay behind. Sign in, create a profile or play as a guest — then choose your Golfer and step into the Course Atlas.</p>
      </header>
      <div class="auth-choices" role="tablist" aria-label="Account">${h}</div>
      <div class="auth-panel" id="authPanel" role="tabpanel" aria-labelledby="authTab-${o}">${u}</div>
      <footer class="auth-foot">
        <span class="dafe-lockup dafe-mini" role="img" aria-label="DAFE Productions"><img src="./brand/dafe-mark.svg" alt="" width="20" height="20" /><span><b>DAFE</b><small>PRODUCTIONS</small></span></span>
        <span class="auth-foot-copy">Local profiles · saved on this device only · <button type="button" class="auth-link" data-auth-jump="guest">Playing without a profile? Play as guest</button></span>
      </footer>
    </section>`,s.scrollTop=0;for(const d of s.querySelectorAll(".auth-choice"))d.addEventListener("click",()=>{const p=d.dataset.auth;!p||p===o||(p==="guest"?l():Lo(s,e,t,p))});s.querySelector(".auth-choices")?.addEventListener("keydown",d=>{const p=d.key;if(p!=="ArrowLeft"&&p!=="ArrowRight"&&p!=="Home"&&p!=="End")return;const _=[...s.querySelectorAll(".auth-choice")],g=_.indexOf(document.activeElement);if(g<0)return;d.preventDefault();const m=p==="Home"?0:p==="End"?_.length-1:(g+(p==="ArrowRight"?1:_.length-1))%_.length;_.forEach((y,x)=>{y.tabIndex=x===m?0:-1}),_[m].focus()});for(const d of s.querySelectorAll("[data-auth-jump]"))d.addEventListener("click",()=>{const p=d.dataset.authJump;p==="guest"?l():Lo(s,e,t,p)});s.querySelector("#authContinue")?.addEventListener("click",c);const f=s.querySelector(".auth-form");if(f){const d=f.querySelector(".auth-error"),p=f.querySelector('input[name="profileName"]'),_=f.querySelector('input[name="password"]'),g=f.querySelector('input[name="confirm"]'),m=(x,v)=>{d.textContent=x,v.setAttribute("aria-invalid","true"),v.classList.remove("entry-nudge"),v.offsetWidth,v.classList.add("entry-nudge"),v.focus()};for(const x of f.querySelectorAll("input"))x.addEventListener("input",()=>{x.removeAttribute("aria-invalid"),d.textContent=""});const y=async x=>{const v=f.querySelectorAll("button");v.forEach(S=>{S.disabled=!0}),f.setAttribute("aria-busy","true");try{await wx(p.value,_.value,x)}catch(S){d.textContent=S instanceof Error?S.message:"Could not open the profile. Try again.",v.forEach(A=>{A.disabled=!1}),f.removeAttribute("aria-busy");return}c()};f.addEventListener("submit",x=>{x.preventDefault();const v=o==="create";if(!p.value.trim()){m("Enter a profile name.",p);return}if(!_.value){m("Enter your password.",_);return}if(v&&_.value.length<8){m("Use a password of 8 or more characters.",_);return}if(g&&g.value!==_.value){m("Passwords do not match.",g);return}y(v)})}window.matchMedia("(pointer: coarse)").matches||(n?s.querySelector(`.auth-choice[data-auth="${o}"]`)?.focus():s.querySelector(".auth-form input")?.focus())}const Hd="(orientation: portrait)",vo=document.documentElement,Tx=90,Ex=600,Ax=340;function du(){return window.matchMedia(Hd).matches?"portrait":"landscape"}function Rx(){return vo.classList.contains("ui-soft-motion")||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}function fu(s,e){vo.classList.toggle("orient-portrait",s==="portrait"),vo.classList.toggle("orient-landscape",s==="landscape"),vo.dataset.orientation=s,e&&window.dispatchEvent(new CustomEvent("sm:orientation",{detail:{orientation:s}}))}let pu=!1,Ua=null;function Cx(){if(Ua?.isConnected)return Ua;const s=document.createElement("div");return s.className="orient-veil",s.setAttribute("aria-hidden","true"),typeof HTMLElement.prototype.showPopover=="function"?s.setAttribute("popover","manual"):s.classList.add("is-fallback"),s.innerHTML=`
    <div class="ov-backdrop"></div>
    <div class="ov-aurora"></div>
    <div class="ov-grid"></div>
    <div class="ov-sweep"></div>
    <div class="ov-core">
      <div class="ov-ring"><div class="ov-device"><i></i></div></div>
      <div class="ov-copy">
        <small class="ov-kicker">Space Tour Golf · Solar Mayhem</small>
        <b class="ov-title">Portrait view</b>
        <span class="ov-rule"></span>
        <span class="ov-sub">Reframing the course</span>
      </div>
    </div>`,document.body.appendChild(s),Ua=s,s}function Lx(s){const e=s;if(typeof e.showPopover=="function")try{s.matches(":popover-open")||e.showPopover();return}catch{}s.classList.add("is-fallback-open")}function Px(s){const e=s;if(typeof e.hidePopover=="function")try{s.matches(":popover-open")&&e.hidePopover()}catch{}s.classList.remove("is-fallback-open","is-run","is-out")}function Ix(){if(pu)return;pu=!0;let s=du();fu(s,!1);let e=0,t=0,n=0;const i=()=>{const a=du();a!==s&&(s=a,fu(a,!0),window.clearTimeout(e),e=window.setTimeout(()=>o(a),Tx))},r=window.matchMedia(Hd);typeof r.addEventListener=="function"?r.addEventListener("change",i):r.addListener?.(i),window.addEventListener("orientationchange",i),window.addEventListener("resize",i),window.addEventListener("pageshow",i);const o=a=>{const l=Cx(),c=Rx();window.clearTimeout(t),window.clearTimeout(n),l.classList.remove("is-out"),l.classList.toggle("ov-calm",c),l.style.setProperty("--ov-from",a==="portrait"?"0deg":"90deg"),l.style.setProperty("--ov-to",a==="portrait"?"90deg":"0deg");const h=l.querySelector(".ov-title"),u=l.querySelector(".ov-sub");h&&(h.textContent=a==="portrait"?"Portrait view":"Landscape view"),u&&(u.textContent=a==="portrait"?"Reshaping the course for a tall screen":"Opening the course to the horizon"),Lx(l),l.classList.remove("is-run"),l.offsetWidth,l.classList.add("is-run"),t=window.setTimeout(()=>{l.classList.add("is-out"),n=window.setTimeout(()=>Px(l),c?140:Ax)},c?200:Ex)}}Ix();const at=document.createElement("dialog");at.id="clubhouse";let mu=!1;function gu(s){return`#${(s&16777215).toString(16).padStart(6,"0")}`}function _u(s){return s.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]??e)}const vc="./brand/dafe-mark.svg";function Dx(s=""){return`<span class="dafe-lockup${s?` ${s}`:""}" role="img" aria-label="DAFE Productions"><img src="${vc}" alt="" width="22" height="22" /><span><b>DAFE</b><small>PRODUCTIONS</small></span></span>`}const lo=[{label:"RISK DISCLOSURE",hold:3e3,html:`<section class="preroll-card risk-card" aria-label="Mayhem risk disclosure">
      <div class="risk-sheet">
        <div class="risk-r" aria-hidden="true">R</div>
        <div class="risk-head"><h2>Mayhem Risk Disclosure</h2><em>TM</em></div>
        <div class="risk-list">
          <p>Reckless Cart Driving</p>
          <p>Fictional Brawls and Knockouts</p>
          <p>High-Volatility Mayhem</p>
          <p>No Guaranteed Pars</p>
          <p>Not Real Golf Advice</p>
        </div>
        <div class="risk-bar"><b>DAFE Productions</b><span>Space Tour Golf · Solar Mayhem</span></div>
        <div class="risk-strip"><b>DAFE Productions</b><i>•</i><b>Opening this game</b></div>
      </div>
    </section>`},{label:"DSKYZINVESTMENTS · DAFE PRODUCTIONS",hold:2600,html:`<section class="preroll-card white-card" aria-label="DskyzInvestments - DAFE Productions">
      <p><span>D</span>SKYZ<span>I</span>NVESTMENTS<i>-</i><span>D</span>AFE <span>P</span>RODUCTIONS</p>
    </section>`},{label:"DAFE PRODUCTIONS",hold:2700,html:`<section class="preroll-card studio-card" aria-label="DAFE Productions presents">
      <div class="studio-lockup">
        <img class="studio-mark" src="${vc}" alt="" width="128" height="128" />
        <div class="studio-word"><b>DAFE</b><small>PRODUCTIONS</small></div>
      </div>
      <div class="studio-presents"><i></i><span>Presents</span><i></i></div>
    </section>`}];function Nx(){document.body.append(at),at.className="preroll-open",at.innerHTML=`<div class="preroll">
      <div class="preroll-stage" id="prerollStage"></div>
      <footer class="preroll-dock">
        <div class="preroll-chapters" id="prerollChapters" aria-hidden="true"></div>
        <button type="button" class="preroll-skip" id="prerollSkip" title="Skip to the opening film"><span>Skip</span><svg class="cine-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.6v12.8l9.2-6.4L5 5.6ZM17.2 5.6h2v12.8h-2z" fill="currentColor"/></svg></button>
      </footer>
    </div>`,at.showModal();const s=()=>{at.className="",at.innerHTML=`<video muted playsinline src="${new URL(""+new URL("intro-BJ35mGUQ.mp4",import.meta.url).href,import.meta.url).href}"></video>
    <footer class="cine-dock">
      <div class="cine-tag"><span class="cine-studio"><img src="${vc}" alt="" width="15" height="15" />DAFE PRODUCTIONS PRESENTS</span><b>Opening cinematic</b><small>SPACE TOUR GOLF · SOLAR MAYHEM</small></div>
      <div class="cine-controls">
        <button id="sound" type="button" class="cine-btn" aria-pressed="false" title="Turn the cinematic sound on"><svg class="cine-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.4v5.2h3.5L12 18.5V5.5L7.5 9.4H4Z" fill="currentColor"/><path class="cine-wave" d="M15.3 9.1a4.1 4.1 0 0 1 0 5.8M17.9 6.5a7.7 7.7 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path class="cine-slash" d="M5 5l14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span id="soundLabel">Sound on</span></button>
        <button id="skip" type="button" class="cine-btn cine-skip" title="Skip the opening film"><span id="skipLabel">Skip intro</span><svg class="cine-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.6v12.8l9.2-6.4L5 5.6ZM17.2 5.6h2v12.8h-2z" fill="currentColor"/></svg></button>
      </div>
    </footer>`;const l=at.querySelector("video"),c=at.querySelector("#sound"),h=at.querySelector("#soundLabel"),u=()=>{h.textContent=l.muted?"Sound on":"Mute",c.setAttribute("aria-pressed",String(!l.muted)),c.classList.toggle("is-on",!l.muted),c.title=l.muted?"Turn the cinematic sound on":"Mute the cinematic"};u();let f=!1;const d=()=>{f||(f=!0,l.pause(),l.onended=l.onerror=null,at.oncancel=null,Lo(at,Vd,()=>{Po()}))};l.onended=l.onerror=d,at.oncancel=p=>{p.preventDefault(),d()},at.querySelector("#skip").onclick=d,c.onclick=()=>{l.muted=!l.muted,u(),l.play().catch(d)},l.play().catch(()=>{h.textContent="Play with sound"})},e=at.querySelector("#prerollStage"),t=at.querySelector("#prerollChapters");let n=0,i=0,r=!1;const o=()=>{r||(r=!0,n++,window.clearTimeout(i),s())},a=l=>{if(l>=lo.length){o();return}t.innerHTML=lo.map((h,u)=>`<span class="${u===l?"on":u<l?"done":""}">${h.label}</span>`).join("<i></i>"),e.classList.remove("is-out"),e.innerHTML=lo[l].html;const c=n;i=window.setTimeout(()=>{c===n&&(e.classList.add("is-out"),i=window.setTimeout(()=>{c===n&&a(l+1)},280))},lo[l].hold)};at.querySelector("#prerollSkip").onclick=o,at.oncancel=l=>{l.preventDefault(),o()},a(0)}function Vd(){const s=zl();let e="",t="";try{e=localStorage.getItem(Dn("solar-tour-golfer"))??"",t=localStorage.getItem(Dn("solar-tour-outfit"))??""}catch{}let n=mi.find(te=>te.id===e)??mi[0],i=ps.some(te=>te.id===t)?t:"clubhouse";const r=_x(),o=zl()||r;at.innerHTML=`<section class="entry-card">
    <div class="entry-stage">
      <div class="entry-halo" aria-hidden="true"></div>
      ${Dx()}
      <button type="button" class="entry-swing" id="gateSwing" aria-label="Practice swing">Practice swing</button>
      <div class="entry-canvas-wrap"><canvas aria-label="3D Golfer preview"></canvas></div>
      <div class="entry-idcard" aria-live="polite">
        <small id="gateTag"></small>
        <b id="gateName"></b>
        <em id="gateNick"></em>
      </div>
    </div>
    <form class="entry-form" autocomplete="off" novalidate>
      <header class="entry-head">
        <button type="button" class="entry-back" id="gateBack">← Account</button>
        <small>CHARACTER SELECTION &nbsp;/&nbsp; 21 GOLFERS · 8 ALIEN SPECIES</small>
        <h1>Choose your Golfer</h1>
        <p class="entry-lede">Pick a Golfer card and a Tour kit. The Course Atlas opens next, with every course, world and career stop.</p>
      </header>
      <label class="entry-name"><span>Golfer name</span>
        <input name="golferName" autocomplete="nickname" maxlength="24" placeholder="Name your Golfer" pattern=".*\\S.*" title="Enter a name for your Golfer" value="${_u(s)}" required />
        <small class="entry-hint" id="gateNameHint" aria-live="polite"></small>
      </label>
      <div class="entry-field">
        <div class="entry-label"><span>Golfer</span><small id="gateCount">${mi.length} Golfers · 8 alien species</small></div>
        <div class="entry-golfers" id="gateGolfers" role="radiogroup" aria-label="Golfer"></div>
      </div>
      <div class="entry-file">
        <div class="entry-stats" id="gateStats"></div>
        <p class="entry-perk" id="gatePerk"></p>
      </div>
      <div class="entry-field">
        <div class="entry-label"><span>Tour kit</span><small id="gateKitNote"></small></div>
        <div class="entry-kits" id="gateKits" role="radiogroup" aria-label="Tour kit"></div>
      </div>
      <p class="entry-career" id="gateSaveNote">${r?`Saved to profile <b>${_u(o)}</b>: this Golfer skips character selection next time.`:"Playing as a guest: you will pick a Golfer again next visit. Create a profile from the account screen to save progress."}</p>
      <div class="entry-actions"><button class="primary" type="submit">Continue →</button></div>
    </form>
  </section>`;let a=()=>{};const l=at.querySelector('input[name="golferName"]'),c=at.querySelector("#gateNameHint");l.addEventListener("input",()=>{l.classList.remove("entry-nudge"),l.removeAttribute("aria-invalid"),c.textContent=""});const h=at.querySelector("#gateGolfers"),u=at.querySelector("#gateKits"),f=at.querySelector("#gateStats"),d=at.querySelector("#gatePerk"),p=at.querySelector("#gateTag"),_=at.querySelector("#gateName"),g=at.querySelector("#gateNick"),m=at.querySelector("#gateKitNote");h.innerHTML=mi.map(te=>{const ye=ao(te,te.id===n.id?i:"clubhouse"),$e=te.species??`${te.flag.charAt(0)}${te.flag.slice(1).toLowerCase()}`,He=te.id===n.id;return`<button type="button" class="entry-golfer" role="radio" aria-checked="${He}" data-golfer-id="${te.id}" style="--gc:${te.accent}" tabindex="${He?0:-1}">
      <span class="eg-avatar">${Na(te,ye,120)}</span>
      <b>${te.name}</b><small>${$e}</small>
    </button>`}).join(""),u.innerHTML=ps.map(te=>{const ye=Bl[te.id],$e=ye?[ye.shirt,ye.pants,ye.cap].map(He=>`<i style="background:${gu(He)}"></i>`).join(""):"";return`<button type="button" class="entry-kit" role="radio" aria-checked="${te.id===i}" data-kit="${te.id}" style="--gc:${ye?gu(ye.accent):"#e4c484"}" tabindex="${te.id===i?0:-1}">
      <span class="ek-dots" aria-hidden="true">${$e}</span><b>${te.name}</b>
    </button>`}).join("");const y=()=>{f.innerHTML=kd.map(te=>`<div class="entry-stat"><span>${te.label}</span><em>${n.stats[te.key]}</em><i><b style="width:${n.stats[te.key]}%"></b></i></div>`).join(""),d.innerHTML=`<small>${fx(n).toUpperCase()}</small><b>${n.perk.name}</b> ${n.perk.detail}`,p.textContent=`${n.flag}${n.species?` · ${n.species.toUpperCase()}`:""} · ${n.archetype.toUpperCase()}`,_.textContent=n.name,g.textContent=`“${n.nickname}”`};m.textContent=ps.find(te=>te.id===i)?.note??"";const x=at.querySelector("canvas"),v=new zv({canvas:x,alpha:!0,antialias:!0});v.setPixelRatio(Math.min(devicePixelRatio,2)),v.toneMapping=yu;const S=new L0,A=new Cl(16772568,2.6);A.position.set(3,5,4);const L=new Cl(13232127,3.4);L.position.set(-3,2,-3),S.add(A,L,new Fp(16777215,14271142,1.65));const P=new tt(new Ct(.49,48),new _i({transparent:!0,opacity:.34,color:133125}));P.rotation.x=-Math.PI/2,P.scale.y=.66,S.add(P);const b=new Yt(33,1,.1,20);let w=4.55,N=0;const B=()=>{b.aspect=x.clientWidth/Math.max(1,x.clientHeight),w=Math.max(4.55,3.55/b.aspect),b.position.set(0,1.04,w),b.updateProjectionMatrix();const te=Math.min(window.devicePixelRatio||1,2);Math.abs(v.getPixelRatio()-te)>1e-4&&v.setPixelRatio(te),v.setSize(x.clientWidth,x.clientHeight,!1)},X=new ResizeObserver(B);X.observe(x),window.addEventListener("resize",B),pr.shared.loadManifest();let G=null;function K(){N=0,G&&(S.remove(G.root),G.dispose()),G=new ux(ao(n,i)),G.setFacing(.45),G.setClubVisible(!1),S.add(G.root)}K();const Y=()=>{const te=h.querySelector(".entry-golfer[aria-checked='true'] .eg-avatar");te&&(te.innerHTML=Na(n,ao(n,i),120))},ce=te=>{n=mi.find(ye=>ye.id===te)??mi[0];for(const ye of h.querySelectorAll(".entry-golfer")){const $e=ye.dataset.golferId===n.id;ye.setAttribute("aria-checked",String($e)),ye.tabIndex=$e?0:-1}Y(),y(),K()},F=te=>{i=ps.some(ye=>ye.id===te)?te:"clubhouse";for(const ye of u.querySelectorAll(".entry-kit")){const $e=ye.dataset.kit===i;ye.setAttribute("aria-checked",String($e)),ye.tabIndex=$e?0:-1}m.textContent=ps.find(ye=>ye.id===i)?.note??"",Y(),K()};h.addEventListener("click",te=>{const ye=te.target.closest(".entry-golfer");ye?.dataset.golferId&&ye.dataset.golferId!==n.id&&ce(ye.dataset.golferId)}),u.addEventListener("click",te=>{const ye=te.target.closest(".entry-kit");ye?.dataset.kit&&ye.dataset.kit!==i&&F(ye.dataset.kit)});const _e=(te,ye,$e)=>{te.addEventListener("keydown",He=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(He.key))return;const J=[...te.querySelectorAll(ye)],re=J.indexOf(document.activeElement);if(re<0)return;He.preventDefault();const Le=He.key==="ArrowLeft"||He.key==="ArrowUp"?-1:1,Ie=He.key==="Home"?0:He.key==="End"?J.length-1:(re+Le+J.length)%J.length;J[Ie].focus(),$e(J[Ie])})};_e(h,".entry-golfer",te=>{te.dataset.golferId!==n.id&&ce(te.dataset.golferId??"")}),_e(u,".entry-kit",te=>{te.dataset.kit!==i&&F(te.dataset.kit??"clubhouse")}),y();const we=h.querySelector(".entry-golfer[aria-checked='true'] .eg-avatar");we&&(we.innerHTML=Na(n,ao(n,i),120));const Ce=new Wp;v.setAnimationLoop(()=>{const te=Math.min(.05,Ce.getDelta());N=Math.max(0,N-te);const ye=N>0?Math.max(5.6,6.6/b.aspect):w;b.position.z=Pu.damp(b.position.z,ye,N>0?16:5,te),G?.update(te),v.render(S,b)}),a=()=>{X.disconnect(),window.removeEventListener("resize",B),v.setAnimationLoop(null),G?.dispose(),G=null,P.geometry.dispose(),P.material.dispose(),v.dispose()},at.querySelector("#gateSwing").onclick=()=>{G&&(N=1.65,G.setClubVisible(!0),G.setGolfAddress(!0),G.swing("golf"))},at.querySelector("#gateBack").onclick=()=>{a(),Lo(at,Vd,()=>{Po()})},at.querySelector("form").onsubmit=te=>{te.preventDefault();const ye=l.value.trim().replace(/\s+/g," ").slice(0,24);if(!ye){l.focus(),l.setAttribute("aria-invalid","true"),c.textContent="Enter a name for your Golfer.",l.classList.remove("entry-nudge"),l.offsetWidth,l.classList.add("entry-nudge");return}a(),zd(n.id,i,ye),Po()}}async function Po(){mu||(mu=!0,await jd(()=>import("./main-C9AC_Ywb.js"),__vite__mapDeps([0,1]),import.meta.url),at.remove())}new URLSearchParams(location.search).has("selftest")?Po():Nx();export{od as $,Eo as A,yt as B,Wp as C,gn as D,Pt as E,We as F,wt as G,mr as H,Tl as I,_i as J,rc as K,nn as L,tt as M,vi as N,cc as O,vr as P,ad as Q,Nn as R,xi as S,Qe as T,S0 as U,he as V,Bi as W,Qx as X,Wx as Y,qx as Z,Te as _,Re as a,gx as a$,Xe as a0,R as a1,tc as a2,Fo as a3,un as a4,It as a5,Ac as a6,vs as a7,Xu as a8,ju as a9,iM as aA,Vy as aB,Zs as aC,nM as aD,Ox as aE,sM as aF,oo as aG,tM as aH,zl as aI,Dn as aJ,mi as aK,eM as aL,Fx as aM,ps as aN,Xx as aO,Jx as aP,Xy as aQ,Up as aR,zv as aS,yi as aT,Pu as aU,Vu as aV,P0 as aW,Mt as aX,Ql as aY,cn as aZ,z0 as a_,ld as aa,Oy as ab,sn as ac,Cl as ad,Fp as ae,kx as af,zu as ag,zx as ah,kl as ai,ut as aj,Rh as ak,L0 as al,By as am,xd as an,Sl as ao,Bx as ap,nu as aq,Hv as ar,Ty as as,H0 as at,Fn as au,Kx as av,Hx as aw,Gt as ax,Yt as ay,ux as az,$x as b,ao as b0,kd as b1,Na as b2,fx as b3,ki as b4,pr as b5,yu as b6,vu as b7,Vx as b8,Gx as b9,Hy as c,Yx as d,qu as e,qn as f,zt as g,gi as h,Pn as i,Td as j,Mp as k,go as l,jx as m,Ux as n,F0 as o,Ft as p,Je as q,Zx as r,ae as s,pt as t,rt as u,ac as v,Be as w,tn as x,Ku as y,Ct as z};
