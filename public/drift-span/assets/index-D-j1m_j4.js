(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var cr=`attached`,os=1e3,du=1001,af=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,ie=35840,N=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,P=2303,dt=2400,ft=2401,pt=2402,F=2500,mt=3200,ht=`srgb`,I=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=2e3;function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,L(...e))}var Et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nn=1234567,rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+`-`+tn[t&255]+tn[t>>8&255]+`-`+tn[t>>16&15|64]+tn[t>>24&255]+`-`+tn[n&63|128]+tn[n>>8&255]+`-`+tn[n>>16&255]+tn[n>>24&255]+tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function sn(e,t){return(e%t+t)%t}function cn(e,t,n){return(1-n)*e+n*t}function ln(e){return 2**Math.floor(Math.log2(e))}function un(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var pn={DEG2RAD:rn,RAD2DEG:an,generateUUID:on,clamp:z,euclideanModulo:sn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:cn,damp:function(e,t,n,r){return cn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(sn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(nn=e);let t=nn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rn},radToDeg:function(e){return e*an},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ln,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:fn,denormalize:dn},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new V,gn=new mn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new H,vn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=xt(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new V,rr=class e extends en{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=du,i=du,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=on(),this.name=``,this.source=new En(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x-=Math.floor(e.x);break;case du:e.x=e.x<0?0:1;break;case af:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y-=Math.floor(e.y);break;case du:e.y=e.y<0?0:1;break;case af:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends en{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=du,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=du,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),i=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dr,e,fr)}lookAt(e,t,n){let r=this.elements;return hr.subVectors(e,t),hr.lengthSq()===0&&(hr.z=1),hr.normalize(),pr.crossVectors(n,hr),pr.lengthSq()===0&&(Math.abs(n.z)===1?hr.x+=1e-4:hr.z+=1e-4,hr.normalize(),pr.crossVectors(n,hr)),pr.normalize(),mr.crossVectors(hr,pr),r[0]=pr.x,r[4]=mr.x,r[8]=hr.x,r[1]=pr.y,r[5]=mr.y,r[9]=hr.y,r[2]=pr.z,r[6]=mr.z,r[10]=hr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=lr.set(r[0],r[1],r[2]).length(),o=lr.set(r[4],r[5],r[6]).length(),s=lr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ur.copy(this);let c=1/a,l=1/o,u=1/s;return ur.elements[0]*=c,ur.elements[1]*=c,ur.elements[2]*=c,ur.elements[4]*=l,ur.elements[5]*=l,ur.elements[6]*=l,ur.elements[8]*=u,ur.elements[9]*=u,ur.elements[10]*=u,t.setFromRotationMatrix(ur),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new V,ur=new U,dr=new V(0,0,0),fr=new V(1,1,1),pr=new V,mr=new V,hr=new V,gr=new U,_r=new mn,vr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _r.setFromEuler(this),this.setFromQuaternion(_r,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER=`XYZ`;var yr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},br=0,xr=new V,Sr=new mn,Cr=new U,wr=new V,Tr=new V,Er=new V,ei=new mn,ti=new V(1,0,0),ni=new V(0,1,0),ri=new V(0,0,1),ii={type:`added`},ai={type:`removed`},oi={type:`childadded`,child:null},si={type:`childremoved`,child:null},ci=!0,li=!0,ui=class e extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new vr,r=new mn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new H}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=ci,this.matrixWorldAutoUpdate=li,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(ti,e)}rotateY(e){return this.rotateOnAxis(ni,e)}rotateZ(e){return this.rotateOnAxis(ri,e)}translateOnAxis(e,t){return xr.copy(e).applyQuaternion(this.quaternion),this.position.add(xr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ti,e)}translateY(e){return this.translateOnAxis(ni,e)}translateZ(e){return this.translateOnAxis(ri,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(Tr,wr,this.up):Cr.lookAt(wr,Tr,this.up),this.quaternion.setFromRotationMatrix(Cr),r&&(Cr.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Cr),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Er),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,ei,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li=e}};ui.DEFAULT_UP=new V(0,1,0);var di=class extends ui{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fi={type:`move`},pi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hi={h:0,s:0,l:0},gi={h:0,s:0,l:0};function _i(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=sn(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_i(i,r,e+1/3),this.g=_i(i,r,e),this.b=_i(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=mi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return bn.workingToColorSpace(vi.copy(this),e),Math.round(z(vi.r*255,0,255))*65536+Math.round(z(vi.g*255,0,255))*256+Math.round(z(vi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(vi.copy(this),t);let n=vi.r,r=vi.g,i=vi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=ht){bn.workingToColorSpace(vi.copy(this),e);let t=vi.r,n=vi.g,r=vi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(gi),hi.s===0&&(hi.h=gi.h),gi.s===0&&(gi.h=hi.h);let n=cn(hi.h,gi.h,t),r=cn(hi.s,gi.s,t),i=cn(hi.l,gi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new W;W.NAMES=mi;var yi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bi=class extends ui{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new V,Si=new V,Ci=new V,wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new V,na=new V,ra=new V,ia=new ir,aa=new ir,oa=new ir,sa=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xi.subVectors(e,t),r.cross(xi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xi.subVectors(r,t),Si.subVectors(n,t),Ci.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Si),s=xi.dot(Ci),c=Si.dot(Si),l=Si.dot(Ci),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wi)!==null&&wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wi.x),s.addScaledVector(a,wi.y),s.addScaledVector(o,wi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ia.setScalar(0),aa.setScalar(0),oa.setScalar(0),ia.fromBufferAttribute(e,t),aa.fromBufferAttribute(e,n),oa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ia,i.x),a.addScaledVector(aa,i.y),a.addScaledVector(oa,i.z),a}static isFrontFacing(e,t,n,r){return xi.subVectors(n,t),Si.subVectors(e,t),xi.cross(Si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),xi.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ti.subVectors(r,n),Ei.subVectors(i,n),ta.subVectors(e,n);let s=Ti.dot(ta),c=Ei.dot(ta);if(s<=0&&c<=0)return t.copy(n);na.subVectors(e,r);let l=Ti.dot(na),u=Ei.dot(na);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ti,a);ra.subVectors(e,i);let f=Ti.dot(ra),p=Ei.dot(ra);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ei,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ea.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ea,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ti,a).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ca=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ua.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ua.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ua.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ua):ua.fromBufferAttribute(r,t),ua.applyMatrix4(e.matrixWorld),this.expandByPoint(ua);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ua),ua.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(va),ya.subVectors(this.max,va),fa.subVectors(e.a,va),pa.subVectors(e.b,va),ma.subVectors(e.c,va),!Ca(Sa,fa,pa,ma,ya)))return!1;ha.subVectors(pa,fa),ga.subVectors(ma,pa),_a.subVectors(fa,ma);let t=[0,-ha.z,ha.y,0,-ga.z,ga.y,0,-_a.z,_a.y,ha.z,0,-ha.x,ga.z,0,-ga.x,_a.z,0,-_a.x,-ha.y,ha.x,0,-ga.y,ga.x,0,-_a.y,_a.x,0];return Ca(t,fa,pa,ma,ya)?(ba.crossVectors(ha,ga),t=[ba.x,ba.y,ba.z],Ca(t,fa,pa,ma,ya)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ua).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ua).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(la[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),la[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),la[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),la[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),la[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),la[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),la[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),la[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(la)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},la=[new V,new V,new V,new V,new V,new V,new V,new V],ua=new V,da=new ca,fa=new V,pa=new V,ma=new V,ha=new V,ga=new V,_a=new V,va=new V,ya=new V,ba=new V,xa=new V,Sa=[1,0,0,0,1,0,0,0,1];function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xa.fromArray(e,a);let o=i.x*Math.abs(xa.x)+i.y*Math.abs(xa.y)+i.z*Math.abs(xa.z),s=t.dot(xa),c=n.dot(xa),l=r.dot(xa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=new V,Ta=new B,Ea=0,eo=class extends en{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:un(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.round(e*t)}},to=class extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ro=class extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},io=new ca,ao=new V,oo=new V,so=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?io.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ao,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(oo)),this.expandByPoint(ao.copy(e.center).sub(oo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},co=0,lo=new U,uo=new ui,fo=new V,po=new ca,mo=new ca,ho=new V,go=new V,_o=new V,vo=class e extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?no:to)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ro(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,po.min),_o.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(po.min,mo.min),_o.addVectors(po.max,mo.max),po.expandByPoint(go),po.expandByPoint(_o)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eo(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yt,this.updateRanges=[],this.version=0,this.uuid=on()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=on()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var xo=new V,So=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:un(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix4(e),this.setXYZ(t,xo.x,xo.y,xo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyNormalMatrix(e),this.setXYZ(t,xo.x,xo.y,xo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.transformDirection(e),this.setXYZ(t,xo.x,xo.y,xo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ct(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new eo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ct(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.round(e*t)}},Co=new V,wo=new V,To=new H,Eo=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Co.subVectors(n,t).cross(wo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Co),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||To.getNormalMatrix(e),r=this.coplanarPoint(Co).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},es=0,ts=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:es++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Eo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ns=new V,rs=new V,is=new V,as=new V,t=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rs.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),as.copy(this.origin).sub(rs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(is),o=as.dot(this.direction),s=-as.dot(is),c=as.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rs).addScaledVector(is,d),f}intersectSphere(e,t){if(e.radius<0)return null;ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),r=ns.dot(ns)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=ee-M*k,oe=O-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ss=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cs=new U,ls=new t,us=new so,ds=new V,fs=new V,ps=new V,ms=new V,hs=new V,gs=new V,_s=new V,vs=new B,ys=new B,bs=new B,xs=new ir,Ss=new ir,Cs=new V,ws=new V,Ts=class extends ui{constructor(e=new vo,t=new ss){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Ss.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xs.fromBufferAttribute(a[e],t),o?Ss.addScaledVector(xs,r):Ss.addScaledVector(xs.sub(n),r))}n.add(Ss)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere),us.applyMatrix4(i),ls.copy(e.ray).recast(e.near),us.containsPoint(ls.origin)===!1&&(ls.intersectSphere(us,ds)===null||ls.origin.distanceToSquared(ds)>(e.far-e.near)**2)||(cs.copy(i).invert(),ls.copy(e.ray).applyMatrix4(cs),(n.boundingBox===null||ls.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Es(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Es(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Es(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Es(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Es(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fs),e.getVertexAttribute(`position`,c,ps),e.getVertexAttribute(`position`,l,ms);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ws.copy(s),ws.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ws);return c<n.near||c>n.far?null:{distance:c,point:ws.clone(),object:e}}(e,t,n,r,fs,ps,ms,Cs);if(u){let t=new V;sa.getBarycoord(Cs,fs,ps,ms,t),i&&(e.getVertexAttribute(`uv`,s,vs),e.getVertexAttribute(`uv`,c,ys),e.getVertexAttribute(`uv`,l,bs),u.uv=new B().addScaledVector(vs,t.x).addScaledVector(ys,t.y).addScaledVector(bs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vs),e.getVertexAttribute(`uv1`,c,ys),e.getVertexAttribute(`uv1`,l,bs),u.uv1=new B().addScaledVector(vs,t.x).addScaledVector(ys,t.y).addScaledVector(bs,t.z)),o&&(e.getVertexAttribute(`normal`,s,hs),e.getVertexAttribute(`normal`,c,gs),e.getVertexAttribute(`normal`,l,_s),u.normal=new V().addScaledVector(hs,t.x).addScaledVector(gs,t.y).addScaledVector(_s,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};sa.getNormal(fs,ps,ms,n.normal),u.face=n,u.barycoord=t}return u}var ec=new ir,tc=new ir,nc=new ir,rc=new ir,ic=new ir,ac=new V,oc=new so,sc=new U,cc=new t,lc=class extends Ts{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=cr,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ca),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ac),this.boundingBox.expandByPoint(ac)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new so),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ac),this.boundingSphere.expandByPoint(ac)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(r),e.ray.intersectsSphere(oc)!==!1&&(sc.copy(r).invert(),cc.copy(e.ray).applyMatrix4(sc),this.boundingBox===null||cc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,cc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(ic.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ic),n.x=ic.x,n.y=ic.y,n.z=ic.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ir,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;tc.fromBufferAttribute(r.attributes.skinIndex,e),nc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ec.copy(t),t.set(0,0,0,0)):(ec.set(t.x,t.y,t.z,1),t.set(0,0,0)),ec.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=nc.getComponent(e);if(r!==0){let i=tc.getComponent(e);rc.copy(ec).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(rc,r)}}return t.isVector4&&(t.w=ec.w),t.applyMatrix4(this.bindMatrixInverse)}},uc=class extends ui{constructor(){super(),this.isBone=!0,this.type=`Bone`}},dc=class extends rr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fc=new U,pc=new U,mc=class e{constructor(e=[],t=[]){this.uuid=on(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:pc;fc.multiplyMatrices(i,t[r]),fc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new dc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new uc),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},hc=class extends eo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gc=new U,_c=new U,vc=[],yc=new ca,bc=new U,xc=new Ts,Sc=new so,Cc=class extends Ts{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,bc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ca),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gc),yc.copy(e.boundingBox).applyMatrix4(gc),this.boundingBox.union(yc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new so),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gc),Sc.copy(e.boundingSphere).applyMatrix4(gc),this.boundingSphere.union(Sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xc.geometry=this.geometry,xc.material=this.material,xc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(n),e.ray.intersectsSphere(Sc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gc),_c.multiplyMatrices(n,gc),xc.matrixWorld=_c,xc.raycast(e,vc);for(let e=0,n=vc.length;e<n;e++){let n=vc[e];n.instanceId=i,n.object=this,t.push(n)}vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new dc(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wc=new so,Tc=new B(.5,.5),Ec=new V,el=class{constructor(e=new Eo,t=new Eo,n=new Eo,r=new Eo,i=new Eo,a=new Eo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wc)}intersectsSprite(e){return wc.center.set(0,0,0),wc.radius=.7071067811865476+Tc.distanceTo(e.center),wc.applyMatrix4(e.matrixWorld),this.intersectsSphere(wc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ec.x=r.normal.x>0?e.max.x:e.min.x,Ec.y=r.normal.y>0?e.max.y:e.min.y,Ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tl=new U,nl=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new el),n[e].setFromProjectionMatrix(tl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new el),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rl=class extends ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},il=new V,al=new V,ol=new U,sl=new t,cl=new so,ll=new V,ul=new V,dl=class extends ui{constructor(e=new vo,t=new rl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)il.fromBufferAttribute(t,e-1),al.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=il.distanceTo(al);e.setAttribute(`lineDistance`,new ro(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),cl.radius+=i,e.ray.intersectsSphere(cl)===!1)return;ol.copy(r).invert(),sl.copy(e.ray).applyMatrix4(ol);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=fl(this,e,sl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=fl(this,e,sl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=fl(this,e,sl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=fl(this,e,sl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(il.fromBufferAttribute(s,i),al.fromBufferAttribute(s,a),n.distanceSqToSegment(il,al,ll,ul)>r)return;ll.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ll);if(!(c<t.near||c>t.far))return{distance:c,point:ul.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var pl=new V,ml=new V,hl=class extends dl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+pl.distanceTo(ml);e.setAttribute(`lineDistance`,new ro(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},gl=class extends dl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},_l=class extends ts{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vl=new U,yl=new t,bl=new so,xl=new V,Sl=class extends ui{constructor(e=new vo,t=new _l){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),bl.radius+=i,e.ray.intersectsSphere(bl)===!1)return;vl.copy(r).invert(),yl.copy(e.ray).applyMatrix4(vl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);xl.fromBufferAttribute(l,n),Cl(xl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)xl.fromBufferAttribute(l,a),Cl(xl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cl(e,t,n,r,i,a,o){let s=yl.distanceSqToPoint(e);if(s<n){let n=new V;yl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wl=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tl=class extends rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},El=class extends rr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eu=class extends El{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tu=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nu=class e extends vo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ro(c,3)),this.setAttribute(`normal`,new ro(l,3)),this.setAttribute(`uv`,new ro(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ru=class e extends vo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ro(u,3)),this.setAttribute(`normal`,new ro(d,3)),this.setAttribute(`uv`,new ro(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},iu=class e extends ru{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},au=class e extends vo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new ro(i,3)),this.setAttribute(`normal`,new ro(i.slice(),3)),this.setAttribute(`uv`,new ro(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ou=class e extends vo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},su=class e extends vo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new ro(s,3)),this.setAttribute(`normal`,new ro(c,3)),this.setAttribute(`uv`,new ro(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},cu=class e extends vo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},lu=class e extends au{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}};function uu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fu(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=uu(e[n]);for(let e in r)t[e]=r[e]}return t}function fu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var mu={clone:uu,merge:n},hu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_u=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hu,this.fragmentShader=gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vu=class extends _u{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},yu=class extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bu=class extends yu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return z(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},xu=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Su=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function wu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Tu(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function Eu(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var ed=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},td=class extends ed{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dt,endingEnd:dt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},nd=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rd=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},id=class extends ed{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=sd(n,t,g,y,r);i[p]=ad(x,o,_,b,m)}return i}};function ad(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function od(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function sd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ad(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=od(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Cu(t,this.TimeBufferType),this.values=Cu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cu(e.times,Array),values:Cu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),wu(e.settings)&&(n.settings={inTangents:Cu(e.settings.inTangents,Array),outTangents:Cu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new id(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case P:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return P}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;wu(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;wu(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,wu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ld(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ud(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cd.prototype.ValueTypeName=``,cd.prototype.TimeBufferType=Float32Array,cd.prototype.ValueBufferType=Float32Array,cd.prototype.DefaultInterpolation=lt;var dd=class extends cd{constructor(e,t,n){super(e,t,n)}};dd.prototype.ValueTypeName=`bool`,dd.prototype.ValueBufferType=Array,dd.prototype.DefaultInterpolation=ct,dd.prototype.InterpolantFactoryMethodLinear=void 0,dd.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}};fd.prototype.ValueTypeName=`color`;var pd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}};pd.prototype.ValueTypeName=`number`;var md=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},hd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new md(this.times,this.values,this.getValueSize(),e)}};hd.prototype.ValueTypeName=`quaternion`,hd.prototype.InterpolantFactoryMethodSmooth=void 0;var gd=class extends cd{constructor(e,t,n){super(e,t,n)}};gd.prototype.ValueTypeName=`string`,gd.prototype.ValueBufferType=Array,gd.prototype.DefaultInterpolation=ct,gd.prototype.InterpolantFactoryMethodLinear=void 0,gd.prototype.InterpolantFactoryMethodSmooth=void 0;var _d=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}};_d.prototype.ValueTypeName=`vector`;var vd=class{constructor(e=``,t=-1,n=[],r=F){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=on(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(yd(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(cd.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Tu(o);o=Eu(o,1,c),s=Eu(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new pd(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function yd(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return pd;case`vector`:case`vector2`:case`vector3`:case`vector4`:return _d;case`color`:return fd;case`quaternion`:return hd;case`bool`:case`boolean`:return dd;case`string`:return gd}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),wu(e.settings)&&(n.settings={inTangents:Cu(e.settings.inTangents,Float32Array),outTangents:Cu(e.settings.outTangents,Float32Array)}),n}var bd={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(xd(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!xd(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function xd(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Sd=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Cd=class{constructor(e){this.manager=e===void 0?Sd:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cd.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var wd={},Td=class extends Error{constructor(e,t){super(e),this.response=t}},Ed=class extends Cd{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=bd.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(wd[e]!==void 0){wd[e].push({onLoad:t,onProgress:n,onError:r});return}wd[e]=[],wd[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&L(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=wd[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Td(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{bd.add(`file:${e}`,t);let n=wd[e];delete wd[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=wd[e];if(n===void 0)throw this.manager.itemError(e),t;delete wd[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ef=new WeakMap,tf=class extends Cd{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=bd.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ef.get(a);e===void 0&&(e=[],ef.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xt(`img`);function s(){l(),t&&t(this);let n=ef.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ef.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),bd.remove(`image:${e}`);let n=ef.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ef.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bd.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},nf=class extends Cd{constructor(e){super(e)}load(e,t,n,r){let i=new rr,a=new tf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},rf=class extends ui{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},r=class extends rf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},of=new U,sf=new V,cf=new V,lf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(sf),cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){of.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(of,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(of)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uf=new V,df=new mn,ff=new V,pf=class extends ui{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uf,df,ff),ff.x===1&&ff.y===1&&ff.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uf,df,ff.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(uf,df,ff),ff.x===1&&ff.y===1&&ff.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uf,df,ff.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},mf=new V,hf=new B,gf=new B,_f=class extends pf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mf.x,mf.y).multiplyScalar(-e/mf.z),mf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mf.x,mf.y).multiplyScalar(-e/mf.z)}getViewSize(e,t){return this.getViewBounds(e,hf,gf),t.subVectors(gf,hf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vf=class extends lf{constructor(){super(new _f(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=an*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},yf=class extends rf{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.target=new ui,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new vf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},bf=class extends lf{constructor(){super(new _f(90,1,.5,500)),this.isPointLightShadow=!0}},xf=class extends rf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new bf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sf=class extends pf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cf=class extends lf{constructor(){super(new Sf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wf=class extends rf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.target=new ui,this.shadow=new Cf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Tf=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ef=new WeakMap,ep=class extends Cd{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&L(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&L(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=bd.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Ef.has(a)===!0?(r&&r(Ef.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return bd.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Ef.set(s,t),bd.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});bd.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},tp=-90,np=1,rp=class extends ui{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _f(tp,np,e,t);r.layers=this.layers,this.add(r);let i=new _f(tp,np,e,t);i.layers=this.layers,this.add(i);let a=new _f(tp,np,e,t);a.layers=this.layers,this.add(a);let o=new _f(tp,np,e,t);o.layers=this.layers,this.add(o);let s=new _f(tp,np,e,t);s.layers=this.layers,this.add(s);let c=new _f(tp,np,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ip=class extends _f{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ap=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=op.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function op(){this._document.hidden===!1&&this.reset()}var sp=RegExp(`[\\[\\]\\.:\\/]`,`g`),cp=`[^\\[\\]\\.:\\/]`,lp=`((?:WC+[\\/:])*)`.replace(`WC`,cp),up=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cp),dp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cp),fp=RegExp(`^`+lp+`([^\\[\\]:\\/]+)?`+up+dp+`$`),pp=[`material`,`materials`,`bones`,`map`],mp=[`__proto__`,`constructor`,`prototype`],hp=class{constructor(e,t,n){let r=n||gp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sp,``)}static parseTrackName(e){let t=fp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(mp.includes(r)||mp.includes(n.objectIndex)||mp.includes(i)||mp.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function _p(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}gp.Composite=hp,gp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gp.prototype.GetterByBindingType=[gp.prototype._getValue_direct,gp.prototype._getValue_array,gp.prototype._getValue_arrayElement,gp.prototype._getValue_toArray],gp.prototype.SetterByBindingTypeAndVersioning=[[gp.prototype._setValue_direct,gp.prototype._setValue_direct_setNeedsUpdate,gp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gp.prototype._setValue_array,gp.prototype._setValue_array_setNeedsUpdate,gp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gp.prototype._setValue_arrayElement,gp.prototype._setValue_arrayElement_setNeedsUpdate,gp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gp.prototype._setValue_fromArray,gp.prototype._setValue_fromArray_setNeedsUpdate,gp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function vp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},bp=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nu(5,5,5),i=new _u({name:`CubemapFromEquirect`,uniforms:uu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ts(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new rp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rp(1,10,null),this._boxMesh=new Ts(new nu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sp(e,t,n){return new bp(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:I,depthBuffer:n})}function Cp(e,t,n){return new _u({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function wp(e){return Cp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Tp(e){return Cp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ep=256,em=256,tm=512,nm=class{constructor(e){this._cubeMapGenerator=new xp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ln(6/i),16),Ep),o=Math.min(2*a,em),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sp(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Cp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ln(n),em),tm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},K={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},rm={basic:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:n([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:n([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:n([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:n([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:n([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:n([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:n([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:n([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:n([K.common,K.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:n([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};rm.physical={uniforms:n([rm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var im={r:0,b:0,g:0},am=new U,om=new H;om.set(-1,0,0,0,1,0,0,0,1);function sm(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new nm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(im,pu(e)),n.buffers.color.setClear(im.r,im.g,im.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ts(new nu(1,1,1),new _u({name:`BackgroundCubeMaterial`,uniforms:uu(rm.backgroundCube.uniforms),vertexShader:rm.backgroundCube.vertexShader,fragmentShader:rm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(om),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ts(new ou(2,2),new _u({name:`BackgroundMaterial`,uniforms:uu(rm.background.uniforms),vertexShader:rm.background.vertexShader,fragmentShader:rm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function cm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function lm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function um(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function dm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Eo,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var fm=256,pm=3,mm=20,hm=256,gm=16,_m=3,vm=new V,ym=new W,bm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=vm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ym));let h=new rp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fm,ln(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?fm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sp(e,!1,!1),n=Math.log2(e)-pm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Cp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/gm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_m)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(hm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function xm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new bm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new bm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new bp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Sm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?no:to)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function wm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Tm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function Em(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new sr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function eh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var th={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function nh(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vo;u.setAttribute(`position`,new ro([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ro([0,2,0,0,2,0],2));let d=new vu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ts(u,d),p=new Sf(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new El(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=th[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var rh=new rr,ih=new El(1,1),ah=new eu(1),oh=new sr,sh=new e,ch=new wl,lh=[],uh=[],dh=new Float32Array(16),fh=new Float32Array(9),ph=new Float32Array(4);function mh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=lh[i];if(a===void 0&&(a=new Float32Array(i),lh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function hh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function gh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _h(e,t){let n=uh[t];n===void 0&&(n=new Int32Array(t),uh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function vh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function yh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hh(n,t))return;e.uniform2fv(this.addr,t),gh(n,t)}}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(hh(n,t))return;e.uniform3fv(this.addr,t),gh(n,t)}}function xh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hh(n,t))return;e.uniform4fv(this.addr,t),gh(n,t)}}function Sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),gh(n,t)}else{if(hh(n,r))return;ph.set(r),e.uniformMatrix2fv(this.addr,!1,ph),gh(n,r)}}function Ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),gh(n,t)}else{if(hh(n,r))return;fh.set(r),e.uniformMatrix3fv(this.addr,!1,fh),gh(n,r)}}function wh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),gh(n,t)}else{if(hh(n,r))return;dh.set(r),e.uniformMatrix4fv(this.addr,!1,dh),gh(n,r)}}function Th(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hh(n,t))return;e.uniform2iv(this.addr,t),gh(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hh(n,t))return;e.uniform3iv(this.addr,t),gh(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hh(n,t))return;e.uniform4iv(this.addr,t),gh(n,t)}}function ng(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hh(n,t))return;e.uniform2uiv(this.addr,t),gh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hh(n,t))return;e.uniform3uiv(this.addr,t),gh(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hh(n,t))return;e.uniform4uiv(this.addr,t),gh(n,t)}}function og(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?og(ih):rh,n.setTexture2D(t||a,i)}function cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||sh,i)}function lg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?og(ah):ch,n.setTextureCube(t||a,i)}function ug(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||oh,i)}function dg(e,t){e.uniform1fv(this.addr,t)}function fg(e,t){let n=mh(t,this.size,2);e.uniform2fv(this.addr,n)}function pg(e,t){let n=mh(t,this.size,3);e.uniform3fv(this.addr,n)}function mg(e,t){let n=mh(t,this.size,4);e.uniform4fv(this.addr,n)}function hg(e,t){let n=mh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gg(e,t){let n=mh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _g(e,t){let n=mh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vg(e,t){e.uniform1iv(this.addr,t)}function yg(e,t){e.uniform2iv(this.addr,t)}function bg(e,t){e.uniform3iv(this.addr,t)}function xg(e,t){e.uniform4iv(this.addr,t)}function Sg(e,t){e.uniform1uiv(this.addr,t)}function Cg(e,t){e.uniform2uiv(this.addr,t)}function wg(e,t){e.uniform3uiv(this.addr,t)}function Tg(e,t){e.uniform4uiv(this.addr,t)}function Eg(e,t,n){let r=this.cache,i=t.length,a=_h(n,i),o;hh(r,a)||(e.uniform1iv(this.addr,a),gh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?og(ih):rh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function e_(e,t,n){let r=this.cache,i=t.length,a=_h(n,i);hh(r,a)||(e.uniform1iv(this.addr,a),gh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||sh,a[e])}function t_(e,t,n){let r=this.cache,i=t.length,a=_h(n,i),o;hh(r,a)||(e.uniform1iv(this.addr,a),gh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?og(ah):ch;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function n_(e,t,n){let r=this.cache,i=t.length,a=_h(n,i);hh(r,a)||(e.uniform1iv(this.addr,a),gh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||oh,a[e])}var r_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return vh;case 35664:return yh;case 35665:return bh;case 35666:return xh;case 35674:return Sh;case 35675:return Ch;case 35676:return wh;case 5124:case 35670:return Th;case 35667:case 35671:return Eh;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return rg;case 36295:return ig;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return ug}}(t.type)}},i_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return hg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return bg;case 35669:case 35673:return xg;case 5125:return Sg;case 36294:return Cg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}(t.type)}},a_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},o_=/(\w+)(\])?(\[|\.)?/g;function s_(e,t){e.seq.push(t),e.map[t.id]=t}function c_(e,t,n){let r=e.name,i=r.length;for(o_.lastIndex=0;;){let a=o_.exec(r),o=o_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){s_(n,l===void 0?new r_(s,e,t):new i_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new a_(s),s_(n,e)),n=e}}}var l_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);c_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function u_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var d_=37297,f_=0,p_=new H;function m_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var h_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},g_=new V;function __(e){return e!==``}function v_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function x_(e){return e.replace(b_,S_)}function S_(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return x_(n)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w_(e){return e.replace(C_,T_)}function T_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function E_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var e1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},t1={302:`ENVMAP_MODE_REFRACTION`},n1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function r1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return e1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:t1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:n1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(__).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(__).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(__).join(`
`)).length>0&&(g+=`
`)):(h=[E_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(__).join(`
`),g=[E_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=h_[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=function(e){bn._getMatrix(p_,bn.workingColorSpace,e);let t=`mat3( ${p_.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(g_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${g_.x.toFixed(4)}, ${g_.y.toFixed(4)}, ${g_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(__).join(`
`)),o=x_(o),o=v_(o,n),o=y_(o,n),s=x_(s),s=v_(s,n),s=y_(s,n),o=w_(o),s=w_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=u_(i,i.VERTEX_SHADER,v),x=u_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=m_(i,b,`vertex`),n=m_(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new l_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,d_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var i1=0,a1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new o1(e),t.set(e,n)),n}},o1=class{constructor(e){this.id=i1++,this.code=e,this.usedTimes=0}};function s1(e,t,n,r,i,a){let o=new yr,s=new a1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=rm[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=rm[t];n=mu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new r1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function c1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function l1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function d1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||l1),r.length>1&&r.sort(t||u1),i.length>1&&i.sort(t||u1)}}}function f1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new d1,e.set(t,[i])):n>=r.length?(i=new d1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function p1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var m1=0;function h1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function g1(e){let t=new p1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(h1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=m1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _1(e){let t=new g1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function v1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _1(e),t.set(n,[a])):r>=i.length?(a=new _1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,x1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],S1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],C1=new U,w1=new V,T1=new V;function E1(e,t,n){let r=new el,a=new B,o=new B,c=new ir,l=new xu,u=new Su,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new _u({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:y1,fragmentShader:b1}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new vo;y.setAttribute(`position`,new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ts(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new or(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new El(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new bp(a.x),p.map.depthTexture=new eu(a.x,h)):(p.map=new or(a.x,a.y),p.map.depthTexture=new El(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),w1.setFromMatrixPosition(d.matrixWorld),e.position.copy(w1),T1.copy(e.position),T1.add(x1[t]),e.up.copy(S1[t]),e.lookAt(T1),e.updateMatrixWorld(),n.makeTranslation(-w1.x,-w1.y,-w1.z),C1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(C1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function e0(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ir().fromArray(ne),N=new ir().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function t0(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new B,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):xt(`canvas`)}function w(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:bn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[os]:e.REPEAT,[du]:e.CLAMP_TO_EDGE,[af]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=Se(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=_p(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=_p(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(u.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}b.clear(),_.clear()}}function n0(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var r0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i0=`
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

}`,a0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _u({vertexShader:r0,fragmentShader:i0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ts(new ou(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},o0=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new a0,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new B,O=null,k=null,A=new _f;A.viewport=new ir;let te=new _f;te.viewport=new ir;let j=[A,te],M=new ip,ne=null,re=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new El(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new vp;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new _f,o.layers.enable(n),o.viewport=new ir,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},s0=new U,c0=new H;c0.set(-1,0,0,0,1,0,0,0,1);function l0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(s0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(c0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,pu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function u0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var d0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),f0=null,p0=class{constructor(e={}){let{canvas:t=function(){let e=xt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=ht;let ue=0,de=0,fe=null,pe=-1,me=null,he=new ir,ge=new ir,_e=null,ve=new W(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new ir(0,0,be,xe),Ee=new ir(0,0,be,xe),et=!1,tt=new el,nt=new nl,rt=!1,it=!1,at=new U,ot=new V,st=new ir,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,mt,I,gt,_t,vt,yt,St,wt,Tt,Et,en,tn,nn,rn,an,on,z,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,B,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,B,!1),R(`WebGLRenderer: `+e.message),e}function un(){ft=new Sm(P),ft.init(),sn=new n0(P,ft),pt=new um(P,ft,e,sn),F=new e0(P,ft),pt.reversedDepthBuffer&&g&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),mt=new Tm(P),I=new c1,gt=new t0(P,ft,F,I,pt,sn,mt),_t=new xm(N),vt=new yp(P),cn=new cm(P,vt),yt=new Cm(P,vt,mt,cn),St=new eh(P,yt,vt,cn,mt),an=new Em(P,pt,gt),tn=new dm(I),wt=new s1(N,_t,ft,pt,cn,tn),Tt=new l0(N,I),Et=new f1,en=new v1(ft),rn=new sm(N,_t,F,St,S,c),nn=new E1(N,St,pt),ln=new u0(P,mt,pt,F),on=new lm(P,ft,mt),z=new wm(P,ft,mt),mt.programs=wt.programs,N.capabilities=pt,N.extensions=ft,N.properties=I,N.renderLists=Et,N.shadowMap=nn,N.state=F,N.info=mt}C!==1009&&(ie=new nh(C,t.width,t.height,o,r,i));let dn=new o0(N,P);function fn(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),ae=!0}function pn(){Ct(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;un(),mt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function B(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function hn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,B,!1),ie!==null&&ie.dispose(),rn.dispose(),Et.dispose(),en.dispose(),gt.dispose(),I.dispose(),_t.dispose(),St.dispose(),yt.dispose(),cn.dispose(),ln.dispose(),wt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,H),dn.removeEventListener(`sessionend`,_n),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:bn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=M.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Tn(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):En(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,gt),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,gt),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,gt),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,gt)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,gt),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,gt),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,gt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(f0===null&&(f0=new dc(d0,16,16,k,_),f0.name=`DFG_LUT`,f0.minFilter=s,f0.magFilter=s,f0.wrapS=du,f0.wrapT=du,f0.generateMipmaps=!1,f0.needsUpdate=!0),f0)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Tt.refreshFogUniforms(A,a),Tt.refreshMaterialUniforms(A,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}l_.upload(P,er(b),A,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(l_.upload(P,er(b),A,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=yt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let g,v=on;if(l!==null&&(g=vt.get(l),(v=z).setIndex(g)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?vt.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=en.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),it=this.localClippingEnabled,(rt=tn.init(this.clippingPlanes,it))===!0&&tn.setGlobalState(this.clippingPlanes,t),oe!==null&&nn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function H(){vn.stop()}function _n(){vn.start()}let vn=new vp;function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=St.update(e),a=e.material;a.visible&&j.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,st.z,s,t)}}else a.visible&&j.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),rt===!0&&tn.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),rt===!0&&tn.setGlobalState(N.clippingPlanes,r),Cn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=wt.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=l_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){gn=e,dn.setAnimationLoop(e),e===null?vn.stop():vn.start()},dn.addEventListener(`sessionstart`,H),dn.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=en.get(e,re.length),M.init(t),M.state.textureUnits=gt.getTextureUnits(),re.push(M),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,bt,t.reversedDepth),it=this.localClippingEnabled,rt=tn.init(this.clippingPlanes,it),j=Et.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,N.sortObjects)}yn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(lt=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&rn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&tn.beginShadows();let i=M.state.shadowsArray;if(nn.render(i,e,t),rt===!0&&tn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(j,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),lt&&rn.render(e),xn(j,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],gt.setTextureUnits(M.state.textureUnits),rt===!0&&tn.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},m0={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},h0=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},g0=new Sf(-1,1,1,-1,0,1),_0=new class extends vo{constructor(){super(),this.setAttribute(`position`,new ro([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new ro([0,2,0,0,2,0],2))}},v0=class{constructor(e){this._mesh=new Ts(_0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,g0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},y0=class extends h0{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _u?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=mu.clone(e.uniforms),this.material=new _u({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new v0(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},b0=class extends h0{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},x0=class extends h0{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},S0=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new or(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new y0(m0),this.copyPass.material.blending=0,this.timer=new ap}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}b0!==void 0&&(r instanceof b0?n=!0:r instanceof x0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},C0=class extends h0{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},w0={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},T0=class e extends h0{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new or(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new or(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new or(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=w0;this.highPassUniforms=mu.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _u({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=mu.clone(m0.uniforms),this.blendMaterial=new _u({uniforms:this.copyUniforms,vertexShader:m0.vertexShader,fragmentShader:m0.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new ss,this._fsQuad=new v0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new _u({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new _u({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};T0.BlurDirectionX=new B(1,0),T0.BlurDirectionY=new B(0,1);var E0={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},ev=class extends h0{constructor(){super(),this.isOutputPass=!0,this.uniforms=mu.clone(E0.uniforms),this.material=new vu({name:E0.name,uniforms:this.uniforms,vertexShader:E0.vertexShader,fragmentShader:E0.fragmentShader}),this._fsQuad=new v0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},bn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},tv=[{id:`calm`,lives:1/0,brake:0,rewinds:1/0,refill:`sparks and flow`,name:{en:`Calm`,tr:`Sakin`},note:{en:`Take your time: brake freely, and a lost ship only goes back to the checkpoint.`,tr:`Acele yok: istediğin gibi frenle, gemi kaybedince yalnızca kontrol noktasına dönersin.`}},{id:`normal`,lives:3,brake:.7,rewinds:1,refill:`sparks`,name:{en:`Normal`,tr:`Normal`},note:{en:`Faster, busier roads. Three ships, one rewind (sparks add more), light brakes.`,tr:`Daha hızlı ve hareketli yollar. 3 can, 1 geri sarma (kıvılcımlar artırır), hafif fren.`}},{id:`ace`,lives:1,brake:.85,rewinds:0,refill:`none`,name:{en:`Ace`,tr:`Usta`},note:{en:`Mirrored night roads at full pace. One ship, no rewind, hardly any brakes.`,tr:`Aynalanmış gece yolları, tam hız. Tek can, geri sarma yok, fren neredeyse yok.`}}],nv=e=>tv[e.grade??0],rv=9,iv=10,av=.28;function ov(e,t,n=[]){let r=e+90,i=new Float32Array(r*4),a=new Float32Array(r*4),o=Math.PI/180,s=0,c=0,l=0,u=0,d=0;for(let e=0;e<r;e++){let r=0,f=0,p=0;for(let n of t)if(e>=n.from&&e<n.to){let t=(e+.5-n.from)/(n.to-n.from),i=(n.to-n.from)*4,a=Math.min(1,Math.min(t,1-t)*4),s=a*a*(3-2*a)/.75/i*o;r+=(n.turn??0)*s,f+=(n.climb??0)*s,p+=(n.roll??0)*s}let m=0,h=0;for(let t of n)if(e>t.from&&e<t.to){let n=Math.min(iv,(t.to-t.from)/2),r=Math.min(1,e-t.from<t.to-e?(e-t.from)/n:(t.to-e)/n);m=rv*r*r*(3-2*r),h=54*r*(1-r)/n/4*(e-t.from<t.to-e?1:-1)}i.set([l,u,d,m],e*4),a.set([s,c,p,h],e*4),l+=(s+r*4/2)*4,u+=(c+f*4/2)*4,d+=p*4,s+=r*4,c+=f*4}return{rows:r,pos:i,slope:a,straight:t.length+n.length===0}}function sv(e,t,n=0){let r=Math.max(0,Math.min(e.rows-1.001,t/4)),i=Math.floor(r),a=r-i,o=[],s=t=>{let n=e.pos[i*4+t],r=e.pos[i*4+4+t],s=e.slope[i*4+t]*4,c=e.slope[i*4+4+t]*4;o[t]=(2*a**3-3*a*a+1)*n+(a**3-2*a*a+a)*s+(3*a*a-2*a**3)*r+(a**3-a*a)*c,o[t+4]=((6*a*a-6*a)*(n-r)+(3*a*a-4*a+1)*s+(3*a*a-2*a)*c)/4};s(0),s(1),s(2),s(3);let c=n*o[3],l=n*o[7];return[o[0]+c,o[1]+c*av,o[2],o[4]+l,o[5]+l*av,o[6]]}var cv=-.5,lv=[cv,0],uv=[lv],dv=[],fv=[[cv,1]],pv=[lv,[.95,2.1]],mv=[lv,[2.3,2.6]],hv=1.8,gv=1.2,_v=.35,vv=(e,t)=>(t+(e===`b`||e===`n`?1.5:0))%3;function yv(e,t){let n=vv(e,t);return n<hv?hv-n:n-3}var bv=.9;function xv(e,t){let n=(t+e.offset)%3;return n<bv?bv-n:n-3}function Sv(e,t){let n=vv(e,t);return n<_v?2*n/_v:n<gv?2:Math.max(0,2*(1-(n-gv)/_v))}var Cv={s:.6,S:1.7,R:.6,k:1.6,K:3.2};function wv(e){let t=[],n=[],r=`.`.repeat(7),i=[0],a=[0],o=[],s=[],c=[],l=[],u=[],d=(e,t)=>{for(let n of e)n.to=Math.min(n.to,t)};for(let f of e.road.trim().split(`
`)){let p=/^([.#oH+><^~jabmnsSkKxhWrRgT]{7})(?:\s*\|\s*([.#oH+><^~jabsSkKxhWrRgT]{7}))?(?:\s*\*(\d+))?((?:\s+\w+)*)$/.exec(f.trim());if(!p)throw Error(`${e.id}: bad road line "${f}"`);let m=t.length;for(let t of p[4].trim().split(/\s+/).filter(Boolean)){let n=t.endsWith(`2`);if(t===`C`||t===`Cup`)i.push(m),a.push(t===`C`?0:1);else if(t===`forkL`||t===`forkR`)o.push({from:m,to:1/0,prize:t===`forkL`?-1:1});else if(t===`join`)o.at(-1).to=m;else if(t===`scan`||t===`scan2`)c.push({row:m,z:(m+.5)*4,offset:n?1.5:0});else if(t===`sentry`||t===`sentry2`)s.push({from:m,to:1/0,offset:n?.75:0});else if(t===`end`)d(s,m);else if(t===`windL`||t===`windR`)d(l,m),l.push({from:m,to:1/0,dir:t===`windL`?-1:1});else if(t===`calm`)d(l,m);else if(t===`hunt`)u.push({from:m,to:1/0});else if(t===`lost`)d(u,m);else throw Error(`${e.id}: unknown word "${t}"`)}for(let e=0;e<Number(p[3]??1);e++)t.push(p[1]),n.push(p[2]??r)}let f=n.some(e=>e!==r)?n:[];for(let n of o)for(let r=n.from;r<n.to;r++)if(t[r]?.[3]!==`.`)throw Error(`${e.id}: the middle lane must stay empty in a fork (row ${r})`);let p=n=>{let r=[t,f].flatMap((e,t)=>e.flatMap((e,r)=>[...e].flatMap((e,i)=>{let a=n[e];return a===void 0?[]:[{x:Ev(i),y:a,z:(r+.5)*4,row:r,layer:t}]})));if(r.length>30)throw Error(`${e.id}: more than 30 items of one kind do not fit the bit mask`);return r},m=(t.length-3)*4;return{...e,rows:t,ceiling:f,forks:o,checkpoints:i,checkLayers:a,finishZ:m,track:ov(t.length,e.bends??[],o),sentries:s,scanners:c,winds:l,hunts:u,shards:p(Cv),mines:p({x:0}),cores:p({h:.6,W:1.7}),goldTime:Math.round(m/e.cruise*.93+1),timed:/[abmn]/.test(t.join(``)+f.join(``))||s.length+c.length>0}}var Tv=e=>{let t=e.cruise;for(let n of e.road)t=t*31+n.charCodeAt(0)>>>0;return t},Ev=e=>(e-3)*2,ey=e=>Math.floor(e/2+3.5),ty=e=>Math.floor(e/4);function ny(e,t,n,r=0){return t<0||t>=7?`.`:(r?e.ceiling:e.rows)[n]?.[t]??`.`}var ry=(e,t,n,r,i=0)=>function(e,t){switch(e){case`.`:case`S`:case`W`:return dv;case`o`:case`k`:return fv;case`H`:return[[cv,2]];case`^`:case`K`:return mv;case`T`:return pv;case`a`:case`b`:return yv(e,t)>0?uv:dv;case`m`:case`n`:return[[cv,Sv(e,t)]];default:return uv}}(ny(e,t,n,i),r),iy=(e,t)=>e.forks.find(e=>t>=e.from&&t<e.to);function ay(e,t,n){let r=Math.cos(n),i=Math.sin(n),a=t-6;return[e*r-a*i,6+e*i+a*r]}var oy=(e,t,n)=>e?[-t,12-n]:[t,n];function sy(e,t,n=0){for(let r of[3,2,4,1,5,0,6])if(ny(e,r,t,n)===`#`)return r;throw Error(`${e.id}: no spawn lane in row ${t}`)}var cy={crossroads:{cruise:22,fair:{sight:1.77,jumpMs:167,supplySlack:0},road:`
    ####### *14
    ###.### *4 forkR
    ###.#.. *3
    ###.### *2
    ###...#
    ##H...# *2
    ###.### *5
    H##.HH# *2
    ###.### *5
    #HH.#HH *2
    ###.### *5
    ....... *2
    .##.### *6
    .##.... *3
    ##..### *5
    ##..##s
    ##..###
    ####### *5 join
    ....... *2
    ####### *7 C
    ##HHHHH *2
    ####### *7
    HHHH### *2
    ####### *6
    ###.### *9 forkL
    #HH.##H *2
    ###.### *6
    HH#.H## *2
    s##.###
    ###.### *6
    ....... *2
    .#..##. *6
    .......
    .#...## *6
    ###.### *5
    ####### *5 join
    .#####. *7 C
    .##.... *7
    ....... *2
    .....S.
    ....##. *7
    ....... *2
    .##.... *5
    .#####. *5
    HHHH#HH *2
    .#####. *7
    .ooooo. *2
    .#####. *3
    .....#. *6
    .#####. *6
    ####### *7 C
    ###.### *10 forkR
    ......S
    ###.#.. *5
    .##..#. *2
    ooo..#.
    ###..#.
    ###.##. *3
    xx#.###
    ###.### *2
    #xx.###
    ....### *2
    .##.### *3
    ....### *2
    ###.##s
    ###.###
    ###.... *2
    ##.....
    ##..### *5
    ####### *5 join
    .......
    .#...#. *4
    ....... *2
    ####### *14`},"sun-gate":{cruise:22,fair:{sight:1.76,jumpMs:166,supplySlack:.2},road:`
    ####### *9
    ####s##
    .##o##. *2
    ..####. *6
    ....... *2
    .##.... *5
    .###...
    .##.... *3
    ....... *2
    ....##. *2
    ....... *3
    ....### *3
    ....... *2
    .HHH##.
    .#####. *6
    ..+++.. *2
    .#####. *6 C
    .##.##. *3 forkL
    S##.##.
    ....#.. *3
    .##.##. *2
    .##.ooo
    .#..### *4
    ....#xx
    .#..### *2
    .#..x#x
    .#..##. *2
    .##.##. *2
    ....##. *3
    .#..##.
    .#..H#. *2
    ....##. *3
    .##.##. *3
    .#####. *5 join
    .......
    .....S.
    .......
    ...##.. *5
    .>>>>>. *2
    .#####.
    .####s.
    .##.... *2
    .###### *2
    .....## *2
    ....... *2
    .#####. *8 C
    ..+++.. *2
    ..####. *2
    .S####.
    ..####.
    ...##.. *7
    ....... *2
    ####### *6
    .#oo##.
    S#oo##.
    .#####. *2
    #...... *3
    ####... *2
    ...#... *3
    ####### *5
    ....... *3
    .##.##. *13 forkR
    .##.o#. *2
    .##.ooo
    .##.###
    ooo.###
    ###.### *2
    ###.x#x
    ###.###
    #xx.###
    ###.xx#
    ###....
    x#x.##.
    .##.##. *4
    .#####. *5 join
    .#####. *6 C
    .+++++. *2
    .#####. *3
    ..jjj..
    ....... *5
    .######
    S######
    .######
    ..###.. *3
    ..##### *2
    .....## *3
    #HHHHH# *2
    ####### *2
    ooooooo
    ####### *4
    xxxx##x
    ###s###
    #######
    ##xxxxx
    ..####. *5
    ....... *3
    ####### *12`},"glass-river":{cruise:23,fair:{sight:1.75,jumpMs:165,supplySlack:.2},road:`
    ####### *10
    ~~~~~~~ *4
    ~~~HHHH *2
    ~#~~~~~ *2
    ~~~~~~~ *3
    ooooooo
    ~~~~~~~ *3
    HH~HHHH *2
    ~~~~~~~ *3
    ~~~~~~s
    ~HHHHHH *2
    ####### *2
    ooooooo
    ####### *5
    xx##xxx
    ####### *2
    xxxxx##
    ...~~~. *4
    .#####. *7 C
    .......
    .~~~~.. *2
    ooooooo
    ~~~~~~~ *4
    ~~~~~s~
    xxx~~xx
    ~~~~~~~ *2
    ~~xxxxx
    .~~~~~. *4
    ..+++.. *2
    .#####. *4
    .#x#x#.
    .#####. *3
    .###x#.
    .#####. *2
    ~~~~~~~ *4
    ~HHHHH~ *2
    #~~~~~~
    ~~~~~~.
    ~~~s~~.
    ~~~~~~. *3
    ....... *2
    .~~~~~. *4
    .#####. *6 C
    .x#x#x.
    .#####. *5
    .~~.... *2
    ....... *3
    S~~....
    .~~.... *2
    ....... *2
    ....~~. *6
    .+++++. *2
    .#####. *3
    .~~.... *6
    ....... *3
    ...~~~. *3
    ...~x~.
    ...~~~. *3
    .x##h#.
    .#####. *7 C
    ~~~~~~~ *3
    ~~oooo~ *3
    ~~ooooo
    ~~~~~~~
    ~~~~~s~
    ~~~~~~~ *6
    H~HHHHH *2
    ~~~~~~~ *5
    ~s~~~~~
    #~~~~~~
    ..+++.. *3
    ######. *4
    ....... *2
    .#####. *6 C
    ~~~~~~~ *4
    .HHHHH~ *3
    ~~~~~~~ *6
    HH~HH~H *3
    ~~~~~~~ *6
    ~~HHHHH *2
    ~#~~~~~
    ~~~~~~. *3
    ~~~~s~.
    .~~~~~. *3
    ....... *2
    .#####. *6
    ####### *10`},"iron-line":{cruise:23,fair:{sight:1.74,jumpMs:164,supplySlack:0},road:`
    ####### *10
    .##r##. *6
    ###r### *2
    ###r##s
    ###r### *5
    ..#.... *7
    ...r#.. *4
    ...r... *5
    ...r.r. *7
    .....r. *6
    ...r.r.
    ...R.r.
    ...r.r. *4
    ...r... *4
    ..###.. *5
    .#####. *8 C
    .r...r. *7
    .r..... *7
    .r.r... *4
    ...r... *4
    ...r.r. *5
    .....r. *5
    ....... *3
    .....r. *5
    ...##.. *2
    ..S##..
    ...##..
    ..###.. *4
    ....... *3
    .#####. *7 C
    .##r##. *3
    ...r... *7
    ....... *2
    ...r... *8
    ....... *3
    ...r... *5
    .r.r... *3
    .r.R...
    .r.r...
    .r..... *5
    ....... *3
    #####s#
    ####### *9
    .HHH#HH *2
    .#####. *6 C
    r#####r *3
    r###s#r
    r.....r *6
    r.r...r *4
    ..R...r
    ..r...r
    ..r.r.. *6
    ....r.. *3
    ..r.r.. *6
    ..r.... *7
    ....S..
    .......
    .###... *2
    ....... *3
    ...##.. *3
    ....... *2
    ...#### *4
    ....##.
    .#####. *7 C
    ...r... *5
    ...r.r. *4
    .....r. *5
    ....... *3
    .....r. *6
    ...r.r. *4
    ...r... *3
    .R.r...
    .r.r... *3
    .r..... *5
    ....... *3
    #...... *3
    ###.... *3
    ####### *12`},"low-bridge":{cruise:23,fair:{sight:1.73,jumpMs:163,supplySlack:.2},road:`
    ####### *8
    ######s
    ####### *3
    TTTTTTT
    ####### *5
    TTTTHHH *2
    ####### *6
    ....... *2
    .#####. *2
    ....... *3
    ....### *3
    .#####. *6
    ....... *3
    .#.....
    .##.... *6
    .TT.... *2
    .##.... *5
    ....... *3
    ####### *5
    ..###.. *2
    .#####. *7 C
    .TTTTT. *2
    .#####. *2
    HH##HHH *2
    ####### *3
    HHHHH##
    HHHHH#s
    .###### *4
    .TTHTT. *2
    .#####. *5
    .oTTTo. *3
    .o###o. *2
    .oTTTo.
    .#####. *6
    .+++++. *3
    .TTTTT. *2
    .#####. *6
    ....... *2
    ..S....
    ..###.. *4
    .#####. *2
    ####### *6 C
    ###TTHH *2
    .###### *2
    ##HHHHH *2
    ####### *3
    HHH##HH *2
    ####### *3
    H##HHHH *2
    ..###.. *4
    ..TTT.. *2
    ..###.. *5
    ....... *2
    .##.... *2
    ....... *3
    .#..... *4
    .......
    .#+++#. *2
    .#####. *7 C
    .oooo.. *3
    ####### *5
    .....S.
    .......
    .#####. *2
    .#..... *2
    .###... *2
    ...#... *2
    .#####. *4
    .....#. *5
    .....T.
    .....#. *6
    ....... *2
    .###... *5
    .TT....
    .###...
    .####.. *4
    .+++++. *2
    .#####. *6 C
    .TT.TT. *3
    .##.##. *5
    .#...#S
    .#...#.
    ##..... *3
    #####.. *2
    ...##.. *3
    .....## *2
    ..##### *2
    ..##... *2
    ....... *3
    .###... *3
    ...##..
    ##..... *3
    ####... *2
    ..##... *3
    ..####. *4
    ....... *3
    ####### *12`},"black-ice":{cruise:24,fair:{sight:1.72,jumpMs:162,supplySlack:.2},road:`
    ####### *10
    ~~~~~~~
    ~~~~~#~
    ~~~~~s~
    ~~~~~~~ *3
    TTT~~~~ *2
    ~~~~~~~ *5
    ~~~#~~~
    ~~~~~~~
    ~~HHHHH *2
    ~~~~~~~ *7
    .~~~~~. *3
    .......
    ...S...
    .......
    .~~~~~. *2
    ....... *3
    ~...... *3
    ....... *3
    .~~~~~. *3
    .#####. *6 C
    .~~~... *4
    .~#~...
    ...~~~S
    ...~~~.
    HHHH~~H *2
    ~~~~~~~ *4
    HH~~HHH *2
    .~~~~~~ *3
    ~~~~s~~
    ~~~~~~~
    ~xxxxxx
    ~~~~~~~ *2
    x~~~~~~
    ~~..... *3
    .~~H~H. *2
    ~~HHHHH *2
    ~~~~~~~ *3
    HH~~HHH *2
    ~~~~~~~ *3
    HHHH~~H *2
    ~~~~~~~
    .~~~~~S
    .+++++. *2
    ######. *4
    ....... *4
    .#####. *7 C
    ~~~~~~~ *2
    ~~~~~~#
    ~~HHHHH *2
    ~~~~~~~ *5
    ~~~~~s~
    ~~~~~~. *5
    ~~#~~~.
    ~~~~~~~ *4
    ~~~H~HH
    #H~~HHH
    ~~~~~~~ *2
    ooooooo
    ~~~~~~~ *5
    x#~xxxx
    ~s~~~~~
    ~~~~~~~
    xx~~~~~
    ....~~. *3
    ..~~~~. *2
    ...~... *3
    ~~~~~~~ *2
    ....... *3
    ...~... *3
    ....... *2
    ~~~~~~~
    .+++++. *3
    .#####. *7 C
    ..~~... *3
    ....... *3
    ..~.... *3
    ....... *3
    ...~~.. *7
    .......
    ...~~~. *2
    ooooooo
    ~~~~~~~ *2
    ~#~~~~~
    s~~~~~~
    ~~~~~~~
    xxx~xxx
    ~~~~~~~ *2
    x~~~~~~
    ~~~~~~~ *4
    ~s~~~~~
    ~~~~~~~ *2
    .HHH~~. *2
    .~~~~~~ *3
    .~#~~~.
    .~~~~~. *2
    ....... *3
    .#####. *6
    ####### *12`},"frost-express":{cruise:24,fair:{sight:1.71,jumpMs:161,supplySlack:0},road:`
    ####### *10
    .##r##. *4
    ...r... *4
    .r.r... *5
    .r..... *5
    .r.r... *4
    ...r... *4
    ...r.r. *6
    .....r. *4
    ....... *3
    ~~#~~~~
    ~~~~~~~ *4
    .~~~~~. *3
    S~~~~~.
    .~~~~~.
    .HH~~~. *2
    .~~~~.. *5
    .~~~~~.
    .#####. *6 C
    .##.##. *6 forkR
    .~~.r.. *10
    .~~.r.r *2
    .~~.r.R
    .~~.r.r
    ..~...r *8
    ..~.r.r *4
    ..~.r.. *5
    .##.##. *5
    .#####. *3 join
    .#s###.
    .#####.
    .TTTTT. *2
    .#####. *8
    ....... *4
    .#####. *7 C
    .r...r. *8
    .r.r.r. *4
    ...r... *5
    ...R...
    ...r... *3
    .r.r... *4
    .r..... *5
    ....... *3
    ~~~~... *6
    ~~~~~~. *4
    .~HHHH. *2
    .~~~~~. *6
    .TTT~~. *2
    .~~~~~. *4
    .#####. *7 C
    ....... *4
    r..#..r *10
    r..r..r *2
    r..R..r
    r..r..r
    ...r... *9
    .r.r.r. *4
    .r...r. *8
    .r.r.r. *6
    ...r... *5
    ....... *3
    ..###.. *5
    ~~~~~~~ *3
    ~~~~#~~
    ~~~~~~~
    ~HHHHH~ *3
    ~~~~~~~ *9
    ####### *12`},heartbeat:{cruise:24,fair:{sight:1.7,jumpMs:160,supplySlack:.2},road:`
    ####### *8
    ######S
    ######. *3
    aa...bb *4
    ####### *6
    .aa.bb. *5
    .##.... *4
    ....... *3
    ...##.. *5
    .#####. *7 C
    .aa.bb. *6
    .###### *2
    ....... *2
    S......
    ..##... *3
    ..#.... *3
    ..#.aa. *3
    ....aa. *4
    ....bb. *4
    .#####. *6
    ..+++.. *2
    ####### *5
    ....... *3
    ######. *8
    ######. *7 scan
    ######. *7 scan2
    .##.##. *3
    .#...#. *3 scan
    .##.##. *3
    .+++++. *2
    .#####. *2
    ..#W#..
    .#####. *6 C
    aaa.bbb *4
    aa...bb *2
    ######. *6
    #.aa... *3
    #S.....
    #......
    ....... *2
    .##.... *3
    ....... *2
    .###bb. *4
    .#####. *2
    ......# *3
    ..##s##
    ..#####
    ..#.... *2
    ....... *3
    ..#.... *3
    ..####.
    .#..... *6 scan
    .#..... *3 scan
    .+++++. *2
    .#####. *6 C
    aa...bb *8
    ####### *2
    #...... *4
    #####.. *2
    ....#.. *3
    ####### *5
    b.b.a.a *9
    .###### *6
    #H#HHHH *2
    ######. *5
    ....... *2
    .aabba. *2
    .a.bba.
    ####### *5
    bb.#.aa *5
    .###### *6
    ....S..
    .......
    ..##... *5
    ....... *2
    ####### *12`},counterweight:{cruise:24,fair:{sight:1.69,jumpMs:159,supplySlack:.2},road:`
    ####### *12
    mmm#nnn *2
    ######. *7
    mmmmnnn *2
    ####### *7
    ....... *3
    .#####. *3
    .##x##.
    .#####. *2
    .mm#nn. *2
    .#####. *5
    .aa.bb. *6
    .#####.
    .##s##.
    .#####. *4
    .+++++. *2
    .#####. *6 C
    ....... *4
    ####### *5
    nnn#mmm *2
    ####### *6
    ####### *2 scan
    ....... *2
    ....### *4
    ...S...
    ....... *2
    ####### *2
    mmm.nnn *3
    ###.### *2
    #######
    ######s
    #######
    ..#.... *3
    ####... *4
    ###.... *3
    .##.##. *5
    .nn.mm. *2
    .##.##. *6
    .#####. *7 C
    .+++++. *2
    .#####. *3
    .bb.aa. *11
    ..###.. *2
    .#..... *4
    .###... *2
    ...#... *4
    ..###.. *3
    .#####. *9 scan2
    mm###nn *2
    ####### *6
    nnnn#mm *2
    ####### *7
    ....... *2
    .#####. *4 C
    .+++++. *2
    .#####.
    .aabb.. *6
    .##.... *5
    ....... *2
    s#aabb#
    ##aabb# *6
    ...###. *4
    .#####. *5
    .mmnnn. *2
    S#####.
    .#####. *4
    .HH#HH.
    .HH#HH. scan
    .#####. *4
    ..W....
    ..##... *2
    .#####. *5
    ....... *3
    ####### *12`},foundry:{cruise:25,fair:{sight:1.68,jumpMs:158,supplySlack:.2},road:`
    ####### *8
    ######. *2
    ##s###.
    ##x###.
    ######. *3
    mmmmm## *2
    ######. *3
    ##x###.
    ######. *2
    ##nnnnn *3
    ####### *4
    ######s
    #######
    mmm#nnn *4
    ####### *6
    .#####. *6 C
    .mm.nn. *4
    .#####. *7
    ....... *2
    .####.. *7
    .nnnnm. *2
    .s####.
    .#####. *6
    .x#x#x.
    .#####. *6
    mm.#.nn *3
    .#####. *5
    .##.##. *6
    ....... *3
    .#####. *6
    ..+++.. *2
    .#####. *7 C
    .oomoo.
    ###m### *2
    .#####. *2
    S#####.
    .#####. *3
    .nnnmmm *2
    .#####. *5
    ....### *2
    ....#.. *4
    ....### *2
    ......# *2
    .....S#
    ......#
    ..#....
    .TTn#T. *2
    ####### *5
    .>>>>>. *3
    .#####. *2
    ...#... *2
    ....... *3
    ##..... *4
    ....... *3
    +++++++ *2
    ####### *7 C
    mmmmm## *2
    ####### *4
    .#nnnnn *3
    ####### *4
    #s#####
    mmmmm## *2
    ####### *5
    ####### sentry
    HHH##HH *2
    ####### *6
    ..##... *4
    ####... *2
    #...... *4
    ##W.... end
    ....... *2
    .###### *8
    #.mHnHH *3
    ####### *3
    ######x
    ####### *2
    +++++++ *2
    ####### *6 C
    .mm#... *3
    .####.. *3
    S####..
    .####..
    ...#nn. *3
    ...###. *4
    .......
    .##.... *5
    .#m.... *3
    .##.... *5
    #s#####
    ####### *3
    HH##HHH *2
    .####.. *4
    .nnnmm. *2
    .#####. *2
    ..####. *3
    ....... *3
    ####### *12`},switchyard:{cruise:25,fair:{sight:1.67,jumpMs:157,supplySlack:0},road:`
    ####### *10
    .##r##. *3
    .##r##S
    ...r... *8
    ...r... *7 scan
    ...r... scan2
    .r.r... *6
    .r..... *7
    ....... *3
    .#..... *3
    ....... *3
    ...#... *3
    .#..... *3
    .##....
    .#####. *7 C
    .r...r. *5
    .r.#.r. *2
    .r...r. *4
    .r...r. *3 scan
    .r..... *6
    .r.r... *6
    ...r... *4
    ...r.r. *4
    .....r. *6 scan
    .....R.
    .....r. *2
    ....... *3
    ....### *4
    .###### *5
    mmm#nnn *2
    ####### *6 C
    aaa.bbb *6
    r.....r *5
    r.r...r *5
    ..r...r *2
    ..r.r.. *4
    ....r.. *4
    ....r.r *4
    ......r *4
    ....... *3
    ....##. *6
    .##h###
    .###### *2
    .#x#x#.
    .#####. *7 C
    r##.##r *3
    r.....r *6
    r..r..r *6
    ...r... *8 scan
    .r.r... *4
    .r..... *3
    .R.....
    ....... *3
    .r..... *6
    .###... *2
    .#####. *5
    .nnnmm. *2
    .#####. *6
    .......
    .#####. *7 C
    ..r.r.. *5
    r.r.r.. *4
    r...r.. *2
    r...r.r *4
    R.....r
    r.....r *3
    r..r..r *5
    ...r... *8 scan2
    ....... *3
    ..##... *4
    ..##S..
    ..##...
    .aa.bb. *4
    .#####. *6
    ####### *12`},"great-engine":{cruise:25,fair:{sight:1.66,jumpMs:156,supplySlack:.2},road:`
    ####### *12
    mmm#nnn *2
    ####### *4
    s##x###
    ####### *4 scan
    .#.r... *4
    ...r... *8 scan2
    .r.r... *4
    .r..... *7 scan
    ....... *3
    .#..... *4
    ..####. *5
    nnnn#mm *2
    ####### *4
    .+++++. *2
    .#####. *7 C
    aaa.bbb *5
    .##.#.. *4
    .#s.#..
    .mm.nn. *2
    .##.##. *6
    .#...#. *5
    .......
    ....#.. *5
    ....#.. *5 scan
    ..bbaa. *9
    ..##... *2
    ....... *3
    ###.... *4
    ....... *2
    ...##..
    .#####.
    .s####.
    .#####. *3
    .HH#HH. *2
    .#####. *6
    .#####. *7 C
    .+++++. *2
    ..####. *4
    r.....r *5
    r.....r *3 scan
    r..r..r
    R..r..r
    r..r..r *2
    ###r##. *5
    ###r##. *5 scan2
    .r.r.r. *4
    .r...r. *8
    ....... *3
    .....## *6
    .nnnmm. *3
    .#####. *4
    HH###HH *2
    ####### *5
    .aa.bb. *5
    .#####. *6 C
    .##h##.
    ....... *3
    ....S..
    .#..... *6
    .nn.... *3
    .##....
    .##S...
    .##.... *5
    ....... *3
    ...##.. *5
    ..bbaa. *6
    ...##.. *4
    .#####. *4
    .+++++. *2
    .#####. *3
    .#####. *5 scan
    .#####. *6 scan2
    ####### *3
    .#####. *6
    .#####. *6 C
    mm#nnmm *2
    ####### *2
    ##x####
    ######.
    s#####.
    ######.
    ....... *3
    ..r.r.. *9
    r.r.r.r *4
    r.....r *7
    r##r##r *4
    .##r##. *9 scan2
    ....... *3
    ..###.. *5
    .bb.aa. *6
    .#####. *5
    ####### *12`},"other-side":{cruise:26,fair:{sight:1.64,jumpMs:154,supplySlack:0},road:`
    ####### *11
    ##x####
    s######
    #######
    ggggggg
    ggggggg | #######
    ....... | #######
    ....... | ooooooo
    ....... | ####### *2
    ....... *3
    ....... | ##..... *4
    ....... *2
    ....... | ooooooo
    ....... | ######. *9
    .......
    ....... | #######
    ....... | .#####.
    ....... | ####### *7 Cup
    ....... | HHHHH## *2
    ....... | ######. *3
    ....... | #####x#
    ....... | ####### *2
    ....... | .##S...
    ....... | .##.... *4
    ....... *3
    ....... | ....##. *6
    ....... | ...ggg.
    ..###.. | ...ggg.
    ..###.. *7
    ..###S.
    .##.... *4
    ....... *3
    ....#.. *8
    .#####. *6 C
    .TTTTT. *2
    .#####. *3
    ..ggg..
    ..ggg.. | .####..
    ....... | .####.. *7
    ....... *3
    ....... | ....#.. *6
    .###... | ....gg.
    .###... *5
    .......
    ...S...
    .##.... *5
    .###...
    .##.... *3
    .gg....
    .gg.... | ...###.
    ....... | ...###. *8
    ....... *2
    ....... | .###... *7
    ....... *3
    ....... | ....#.. *2
    ....... | ....##.
    ....... | ####### *6 Cup
    ....... | TTTTTTT *2
    ....... | ####### *2
    ....... | #s#####
    ....... | ####### *4
    ....... *3
    ....... | ####### *2
    ....... *3
    ....... | ####### *2
    ....... | HHH#HHH *2
    ....... | ####### *4
    ....... | H#HHHHH *2
    ....... | #######
    ####### | ggggggg
    #######
    ....### *3
    ..##### *2
    ..##... *3
    #######
    gg##### *2
    ..##### | ....### *4
    ..##s## | ....###
    ..##### | ....### *4
    ..##TT#
    ..##TT# | ....###
    ....### | ....### *5
    ....... *2
    ....### | ....### *6
    ####### | ....ggg *2
    #######
    ....... *3
    ...###. *4
    ####### *2
    ####### *6 C
    ....... *3
    ..#.##. *4
    .S#.##.
    ..#.##. *3
    .gg.gg.
    .gg.gg. | .##.##.
    ....... | .##.##.
    ....... | ..###.. *3
    ....... | ...###. *2
    ....... | .....#. *3
    ....... | .#...#. *2
    ....... | ooooooo
    ....... | ####### *5
    ....... | xxxx##x
    ....... | ####### *2
    ....... | ##x####
    ....... | .#####.
    ....... | .....## *2
    ....... | H##HHHH *2
    ....... | ####### *4
    ....... | HHHH##H *2
    ....... | .#####. *2
    ....... | .##g##.
    ...##.. | .##g##.
    ...##.. *9
    .......
    ..###.. *7
    ####### *12`},"mirror-lake":{cruise:26,fair:{sight:1.63,jumpMs:153,supplySlack:0},road:`
    ####### *10
    ooooooo
    #######
    ooooooo
    ####### *5
    xxxx##x
    ####### *2
    x##xxxx
    .~~gg~.
    .~~gg~. | .###...
    ....... | .###...
    ....... | ooooooo
    ....... | ####### *3
    ....... | ######s
    ....... | #######
    ....... | x#xxxxx
    ....... | ####### *2
    ....... | xxxx#xx
    ....... | ~~~~~~~ *4
    ....... | HH~HHHH *2
    ....... | ~~~~~~~ *5
    ....... *3
    ....... | .#####. *7 Cup
    ....... | .~~~...
    ....... | .~~.... *5
    ....... | .~..... *5
    ....... | ....S..
    .......
    ....... | .~~~... *3
    ....... | ##~~...
    ....... | .~~~... *2
    ....... | ..gg...
    ....##. | ..gg...
    ....##.
    ooooooo
    ######.
    ooooook
    ####### *5
    ##xxxxx
    #######
    ##..... *2
    ..##... *3
    ..####.
    ..####S
    ....##. *3
    ....... *3
    .#####. *7 C
    ~~~~~~~
    ~~~~~#~
    ~~~~~~~
    ~~H~HHH *2
    ~~~~~~~ *7
    ggg~~~~
    ggg~~~~ | ...####
    ....... | ...####
    ....... *3
    ....... | ....### *3
    ....... *2
    ....... | ....##. *3
    ....... *3
    ....... | ..##... *5
    ....... | ..###..
    ....... | ...#... *5
    ....... | .~~~~~. *2
    ....... | ....~.. *3
    ....... | ..~~~.. *2
    .......
    ....... | ....S..
    ....... | ~~~.... *4
    ...###. | .ggg...
    ...###. *5
    ...#x#.
    ...###. *2
    ....... *3
    .#####. *7 C
    .#...#.
    .....#. *5
    .g...g.
    .g...g. | .#...#.
    ....... | .#...#. *2
    ....... | ...#... *4
    ....... | ..####. *2
    ....... | .....#. *3
    ....... | .##.##. *2
    ....... *2
    ....... | ..~~~..
    ....... | ..~~~S.
    ....... | ..~~~.. *4
    ....... | ~~~~~~~ *2
    ....... | ~~..... *3
    ....... | .TTTTT. *2
    ....... | .~~~~~. *2
    ....... | .~~~#~.
    ....... | .~~~~~. *2
    ....... *3
    ....... | ..###.. *4
    ....... | ..ggg..
    ..###.. | ..ggg..
    ..###.. *8
    ....... *3
    ####### *12`},undertow:{cruise:26,fair:{sight:1.62,jumpMs:152,supplySlack:0},road:`
    ####### *10
    #s#####
    #######
    .##g##.
    .##g##. | .#####.
    ....... | .#####. *7
    ....... | ...r... *6
    ....... | .r.r... *4
    ....... | .r..... *4
    ....... | ..#.... *4
    ....... | .gg....
    .....#. | .gg....
    .....#. *4
    ....... *3
    .###... *6
    .#####. *6 C
    .HHH##. *2
    .#####. *5
    ...gg..
    ...gg.. | ..##...
    ....... | ..##... *7
    ....... *3
    ....... | ...##.. *6
    ....... | ...g#..
    ..#.... | ...g#..
    ..#.... | ....#.. *5
    .###... | ....gg. *2
    .###... *7
    ....S..
    ....... *2
    .r..... *6
    .r.r... *5
    ...r... *5
    ...R...
    ...r... *2
    ....... *3
    .#####. *7 C
    .##.##.
    .#s.#..
    .##.#.. *3
    .gg.##.
    .gg.##. | ....##.
    ....#.. | ....##. *6
    ....TT. | ....##. *2
    ....##. | ....##. *4
    ....gg.
    ....gg. | ..#.##.
    ....... | ..#.##.
    ....... | ...#... *3
    ....... | ...#### *2
    ....... | ......# *3
    .......
    ....... | .#####. *7 Cup
    ....... | ...r... *5
    ....... | ...r.r. *4
    ....... | .....r. *5
    ....... *3
    ....... | ...##.. *2
    ....... | ....##. *3
    ....... | .#####. *2
    ....... | .##.... *3
    ....... | ..####. *3
    ....... | .##gg..
    ....#.. | .##gg..
    ....#..
    .......
    .S.....
    .......
    ..###.. *4
    ....... *3
    ..###.. *2
    s######
    ####### *4
    ..####.
    ....... *3
    ####### *12`},"two-skies":{cruise:27,fair:{sight:1.61,jumpMs:151,supplySlack:0},road:`
    ####### *8
    #s#####
    ####### *3
    ~~~~~~~ *9
    HHHHHH~ *2
    ~~~~~~~ *4
    ~ggg~~~
    ~ggg~~~ | ...~~~~
    ....... | ...~~~~ *3
    ....... | HHHH~~H *2
    ....... | ~~~~~~~ *4
    ....... | HH~~HHH *2
    ....... | ~~~~~~~ *2
    ....... | ~~~s~~~
    ....... | ~~~~~~~
    ....... | ~~HHHHH *2
    ....... | ####### *5
    ....... *3
    ....... | ####### *7 Cup
    ....... | .~~~~~. *6
    ....... | ..~.... *5
    ....... | ..gg...
    .#####. | ..gg...
    .#####. *3
    S#####.
    .#####. *6
    .TTTTT. *2
    ####### *2
    #x#####
    ####### *3
    ....... *4
    .###... *3
    .x##...
    .###... *2
    .g.....
    .g..... | ...####
    ....... | ...#### *9
    ....... | ..##### *5
    ....... | ..#.... *5
    ....... | ..gg...
    .#####. | ..gg...
    .#####. *8
    .#####. *7 C
    .#.#.#. *2
    ...#... *2
    ##..... *4
    ######. *2
    ....##. *2
    ...S##.
    ....##.
    ....#.. *2
    .#...#. *3
    .g...#.
    .g...#. | ....##.
    .....#. | ....##. *6
    .....T. | ...###.
    ....##. | ...##.. *6
    ....##. *2
    ....##. | ....##. *3
    .###### | ....gg.
    .s##### | ....gg.
    .####.. *8
    .#####.
    ####### *7 C
    ~~~~~~~ *2
    ~~~s~~~
    ~~~~~~~
    HHHH~~~ *2
    ~~~~~~~ *5
    ~~~H~HH *2
    ~~~~~~~ *2
    ~~~~~~s
    ~~~~~~~ *2
    ~~~~~gg
    ~~~~~gg | ###....
    ....... | ###.... *7
    ....... *2
    ....... | ###.... *6
    ....... | ..#.... *2
    ....... | #...... *3
    ....... | ###.... *2
    ....... | ..#.... *3
    ....... | ....#..
    ....... | ....s..
    ....... | ....#.. *2
    ....... | ..####. *5
    ....... *3
    ....... | .#####. *7 Cup
    ....... | .#HHH#.
    ....... | .##HH#.
    ....... | .####.. *5
    ....... | .##.##. *4
    ....... | .##.##S
    ....... | .##.##.
    ....... | .gg.gg.
    .#####. | .gg.gg.
    .#####.
    ....... *2
    .....#. *4
    ##ggg##
    ##ggg## | .#####.
    ....... | .#####.
    ....... | ooooooo
    ....... | ####### *2
    ....... | ooooooo
    ....... | #######
    ....... | #####s#
    ....... | ####### *3
    ....... | xxx#xxx
    ....... | ####### *2
    ....... | xxxxxx#
    ....... | ..ggg..
    .#####. | ..ggg..
    .#####. *4
    .##HHH. *2
    .#####. *4
    ....... *3
    ####### *12`},hourglass:{cruise:27,fair:{sight:1.6,jumpMs:150,supplySlack:0},road:`
    ####### *12
    .#####. *2
    S#####.
    .#####.
    ..ggg..
    ..ggg.. | .####..
    ....... | .####..
    ....... | ##HHHHH *2
    ....... | HH#HHHH *2
    ....... | ####### *3
    ....... | HHHHH#H *2
    ....... | ####### *3
    ....... | H#HHHHH *2
    ....... | H##HHHH
    ....... | ####### *4
    ....... | HHHH##H *2
    ....... | ....gg.
    ..##... | ....gg.
    ..##... *7
    ....... *4
    ####### *4
    ...##..
    .#####. *6 C
    .aa.bb. *6
    .#s.#..
    .##.#.. *3
    .gg.gg.
    .gg.gg. | ....##.
    ....... | ....##. *6
    ....... | .##.##.
    ....... | .bb.aa. *5
    ....... | ..####. *4
    ....... *2
    ....... | .#####. *7 Cup
    ....... | ##HHH##
    ....... | ###HH##
    ....... | .###### *5
    ....... | gg.....
    .....#. | gg.....
    .....#. *8
    .....T# *2
    .....## *5
    ....... *2
    ...S...
    .......
    ...##.. *5
    ...g#..
    ...g#.. | .###...
    ....... | .###... *7
    ....... | .#..... *4
    ....... *3
    ....... | .#..... *5
    ....... | .###...
    ....... | .#####. *4
    ....... | ..ggg..
    .#####. | ..ggg..
    .#####. *9 C
    mmm#nnn *3
    ####### *6
    .......
    ....S..
    ....... *2
    ####### *5
    ..r.r.. *10
    r.r.... *4
    r...... *7
    ....... *4
    .###... *5
    .gg....
    .gg.... | ....#..
    ....... | ....#.. *9
    ....... *2
    ....... | ...S...
    ....... | .##.... *6
    ....... | .#####. *7 Cup
    ....... | .~~~~~.
    ....... | ~~~~~~. *4
    ....... | .~HHHH. *2
    ....... | ~~~~~~~
    ....... | ..~#~~S
    ....... | ..~~~.. *5
    ....... | ...gg..
    .####.. | ...gg..
    .####.. *6
    .gg....
    .gg.... | ...###.
    ....... | ...###. *2
    ....... *2
    ....... | .###... *4
    ....... | ....gg.
    .##.... | ....gg.
    .##.... *8
    ....... *4
    .#####. *6
    ####### *12`},"trade-winds":{cruise:27,fair:{sight:1.59,jumpMs:149,supplySlack:.2},road:`
    ####### *8
    #s#####
    ####### *3
    ######. *6 windR
    .......
    ####### *7
    ....... *3
    .#####. *7
    .###... *5
    ....... *4
    ..##... *2
    ....... *3
    ###.... *4
    ....... *3
    .HH##..
    .#####. *2 calm
    .+++++. *2
    .#####. *2
    .#####. *5 C
    .#####. *3 windL
    ######.
    ##s###.
    ######.
    ....... *3
    ...##.. *6
    ....... *4
    ....##. *3
    ....##S
    ....##. *4
    ....... *3
    ..#.... *7
    .#####. *2
    .#####S
    .#####.
    .ooooo. *2
    .#####. *6
    ..+++.. *2
    .#####. *6 C calm
    .#####. *4 windR
    H##HHHH *2
    ####### *4
    HHH##HH *2
    ####### *4
    H##HHHH *2
    ..##... *4
    ....... *3
    ..##... *2
    ...##S.
    ...##.. *2
    .####.. *2
    .##.... *3
    ....... *3
    .####.. *4
    .#s##..
    .#####. *2
    .......
    ####### *6
    .#####. *2
    .+++++. *2
    .#####. *6 C
    .#####. *4 windL
    ....##. *6
    ....... *2
    ....##. *2
    ....##S
    ....##. *3
    ....... *2
    ....##. *5
    ...###. *2
    .#####.
    .##s##.
    .#####. *2
    .jjjjj.
    ....... *3
    .#####. *6 calm
    .#####S
    .#####. *3
    #HHH#H# *2
    ####### *6
    ....... *3
    ####### *12`},"high-line":{cruise:28,fair:{sight:1.58,jumpMs:148,supplySlack:.2},road:`
    ####### *10
    .#####. *4
    ....... *5
    .##.... *2
    S##....
    .##.... *3
    ....... *5
    ....##. *6
    ....jj.
    ....... *5
    .##.... *6
    .TT.... *2
    .##.... *6
    ....... *3
    ####### *6
    ####### *18 sentry
    ##h.### end
    ####### *4
    +++++++ *2
    ####### *3
    .#####. *7 C
    .##jj#.
    .#####. *3
    .^^^^^. *10
    .####.. *6
    ....... *5
    ....##. *6
    ....... *4
    .##.... *3
    .TT.... *2
    .##.... *4
    ..+++.. *2
    .#####. *5
    ....... *3
    ..###S.
    ..###.. *4
    ....... *6
    ....##. *6
    ...###. *2
    .#####. *7 C
    jj...jj
    ....... *5
    #.....# *13
    ....... *4
    .#..... *5
    ....... *4
    ..####. *6
    .####.. *6
    ....... *6
    .#####. *7
    .+++++. *2
    .#####. *5
    ####s## sentry
    ####### *10
    HH#HHHH *2
    ####### *5
    .#####. *6 C end
    ###.... *6
    j#j....
    ....... *3
    ....### *7
    ##+#### *5
    ....... *5
    .##.... *4
    .jj....
    ....... *5
    ...#### *7
    .....j.
    .......
    ..S....
    ....... *3
    .###... *2
    ....... *2
    .###... *5
    ####### *4
    .#####.
    ....... *3
    ####### *12`},weathervane:{cruise:28,fair:{sight:1.57,jumpMs:147,supplySlack:.2},road:`
    ####### *12
    S#####. windL
    .#####. *3
    ...###. *2
    ooooooo
    ####### *6
    x#xxxxx
    ####### *2
    xxx#xxx
    ####### *2
    ....... *4
    ..#.... *6
    ..##... *4 windR
    ....... *4
    .##.... *2
    ....... *4
    ...#... *4
    ...##.. *3
    .#####. *2
    .+++++. *2
    .#####S
    .TTTTT. *2
    .####.. *5 calm
    .#####.
    .#####. *5 C
    .r...r. *7 windL
    .r.r.r. *4
    ...r... *6
    ...r.r. *4
    .....r. *5
    ....... *3
    ...##.. *6
    .#####. *4 windR
    .#ooo#S
    .#ooo#.
    .#####. *6
    ....... *3
    .##.... *6
    .+++... *3
    .###... *4
    .#####. *6 C calm
    HHH##HH *2
    ####### *6 windR
    ....... *3
    ####... *6
    ##..... *6
    ....... *4
    .##.... *6 windL
    .####.. *6
    ....... *4
    ...##.. *5
    ...###S
    ...##.. *5
    .#####. *4 calm
    .#####. *5 scan
    .+++++. *2
    .#####. *6 C
    .#####. *2 windR
    .##s##.
    .#####.
    .##.... *5
    ....... *2
    .##.... *6
    ....... *3
    .##.... *5
    .##.... *2 windL
    .#####. *2
    .##s##.
    .#####. *3
    ....... *2
    ...##.. *6
    ..S....
    .......
    ...##.. *5
    ...###. *4
    .#####. *4 calm
    .HH#HH. *2
    .#####. *6
    ....... *3
    ####### *12`},needle:{cruise:28,fair:{sight:1.56,jumpMs:146,supplySlack:.2},road:`
    ####### *12
    ..###.. *5
    .##.... *7
    .####.. *2
    ...#... *7
    ...###. *3
    ....##. *2
    ....... *3
    .....#. *4
    ....... *2
    #######
    .HHH##. *2
    .#####. *8
    ......S
    ..##... *7
    ....... *2
    ...##.. *7
    .#####. *8 C
    .....## *8
    .##.##. *3
    ..#.#.. *6
    ..###.. *3
    ...#... *7
    ..+++.. *2
    ...#... *4
    .......
    ......S
    ....#.. *5
    ....... *4
    ..#.... *6
    .#####. *4
    ####### *7 C
    HHHH#HH
    HH#H#HH *2
    ####### *2
    ooooooo
    ####### *6
    xx##xxx
    ####### *2
    ##xxxxx
    ####### *6
    HHHHH#H *2
    #######
    s######
    ####### *4
    ....... *3
    ...##.. *6
    .......
    .##.... *7
    ....... *4
    ...##.. *7
    .....#. *8
    ....+++ *2
    ....### *3
    .#####. *8 C
    .##.... *5
    ....... *4
    ..##... *6
    ....... *3
    ...##.. *4
    .......
    .S.....
    ...##.. *7
    ...#... *5
    .###... *2
    .#..... *7
    .##....
    S##....
    .TT.... *2
    .##.... *4
    ....... *4
    .##.... *4
    +++.... *2
    ####### *8 C
    #HHHHH# *2
    ####### *7
    HHH#HHH *3
    ####### *6
    .##.##. *6
    .#..... *6
    ....... *2
    .#...## *7
    ....... *3
    ..###.. *5
    ...#... *6
    ....... *2
    ...#... *5
    ..S#...
    .......
    .....## *6
    .....#.
    ...#### *2
    ####### *12`},"storm-crown":{cruise:28,fair:{sight:1.55,jumpMs:145,supplySlack:.2},road:`
    ####### *12
    .#####S windR
    .#####. *3
    .##.... *6
    .......
    .S.....
    .......
    .##.... *6
    .......
    ...#... *7
    ...#... *2 windL
    ....... *3
    ...##.. *7
    .#####. *6
    .#HHHH. *2
    .#####. *6
    .+++++. *2
    .#####. *7 C calm
    .#...#. *9 windL
    .##.##.
    .#s.##.
    .##.##.
    ....... *3
    ...##.. *6
    ...#... *5
    ....... *2
    ...#... *5
    ..###.. *3
    .#####. *3 calm
    S#####.
    .#####. *2 scan
    .###x#.
    .#####. *3
    .HHHH#. *2
    .#####. *6 windR
    .......
    S......
    .###... *7
    .+++... *2
    .#####. *6 C
    .r...r. *9
    .r.r.r. *4
    ...r... *5
    ...r... *4 windL
    ...r.r. *4
    .....R.
    .....r. *5
    ....... *3
    ....##. *5
    ...x#x.
    ..####. *2
    ..#s##.
    ..####. *2
    ....... *3
    ...##.. *6
    .#####. *4 calm
    .+++++. *2
    .#####. *6 C
    ####### *4 sentry windR
    ....... *4
    .###... *4
    ####### *2
    .##h##. end
    ....... *2
    ###.... *5
    ....... *4
    .###... *6
    .###... windL
    S###...
    .###... *2
    ....... *4
    ...###. *2
    TTTTTTT
    ######s
    ####### *2
    ....... *4
    ...###. *3
    ...##s.
    ...###. *4
    .#####. *4 calm
    .+++++. *2
    .#####. *6 C
    ####... *4 windR
    #...... *2
    ....... *4
    ####### *3
    #HHHHHH *2
    .#..... *4
    .##.... *3
    .......
    ..##... *8 windL
    ....... *4
    .####.. *4
    .##s#..
    .####.. *4
    .#####. *3
    .oo#oo. *2
    .#####. *6 calm
    ....... *3
    ####### *12`},"long-night":{cruise:29,fair:{sight:1.54,jumpMs:144,supplySlack:.2},road:`
    ####### *12
    ..###.. *6
    .......
    .....S.
    ....... *2
    ...##.. *5
    ..##... *2
    .###...
    .##.... *5
    ####### *2
    #HHHHHH *2
    ####### *5
    HHHH#HH *2
    #######
    ~~~~~~~ *3
    ~~HHHHH *2
    ooooooo
    ~~~~~~~ *6
    xx~xxxx
    ~~~~~~~ *2
    xxxxxx~
    ~~~~~~~ *3
    .#####. *7 C
    .aa.bb. *6
    .#####. *6
    .>>>>>. *4
    .#####. *3
    ....... *4
    .#####. *8
    .##x##.
    .TTTTT. *2
    .#####. *3
    S#####.
    .#####. *2
    ....... *4
    .#####. *3
    .+++++. *2
    .#####. *5
    ..#.... *6 scan
    ....... *4
    ..#.... *4
    ..#.... *2 scan2
    .+++++. *2
    .#####. *7 C
    mmmmm## *2
    ####### *4
    ##nnnnn *2
    ####### *5
    ####### *2 sentry
    ######s
    ####### *15
    h.##### end
    .......
    .ooooo. *3
    .oooHo.
    ####### *5
    ....... *3
    .##.... *6
    .~~~~~. *4
    .~~~... *3
    ....... *3
    ~~~~~~~ *5
    .~~~~~. *3
    .~~.... *4
    ....... *3
    ...~~~. *6
    .+++++. *2
    .#####. *7 C
    .jj....
    ....... *4
    ...#### *4
    ...###s
    ...####
    ##jj###
    #######
    ....... *3
    ####### *3
    HHHH##H *2
    #^^^^^#
    ####### *5
    HH##HHH *2
    #s####.
    ######. *5
    bb...aa *6
    ####### *6
    .+++++. *2
    .#####. *7 C
    .#..... *3
    ooooooo
    ####### *6
    x#xxxxx
    ####### *2
    xxxxx#x
    .##.... *5
    .TT.... *2
    .#####. *3
    +++++++ *2
    ####### *6 sentry sentry2
    H#HHHH# *2
    ####### *8
    ...W... end
    ####### *6
    mm#nnmm *2
    ####s##
    ####### *6
    ....... *4
    ..###.. *6
    .aa.bb. *5
    .#####. *6
    ....... *4
    ####### *12`},"dead-fleet":{cruise:29,fair:{sight:1.53,jumpMs:143,supplySlack:.2},road:`
    ####### *12
    .x###x.
    .#####. *5
    .##x##.
    .#####. *6
    ....... *4
    .##.... *2
    ....... *4
    ..#.... *4
    ....... *2
    .....S.
    ..###.. *5
    .#####. *5
    HHH#HHH *2
    ####### *5
    #x###x#
    ######. *6 sentry
    #HHHHHH *2
    ####### *4
    .##h##. end
    .+++++. *2
    .#####. *6 C
    .##.##. *2 forkL
    .##.#.. *5
    .x#.##.
    .##.... *2
    .##.#.. *3
    .##.... *2
    .#..#.. *6
    .....#. *2
    .#..##. *5
    .##.##. *2
    .##.TT. *2
    .##.##. *6
    .x#.##.
    ..#.##. *5
    ..####. *8 join
    .#####. *4
    .+++++. *2
    .#####. *7 C
    ..#x#..
    ...##..
    ..S##..
    ....... *4
    ....#.. *4
    ....... *3
    .#...#. *7
    .x...#.
    .#...#. *6
    ....... *4
    ..##... *4
    ..###..
    ..#.... *5
    ..####. *2
    ..##s#.
    ..####.
    .TTTTT. *3
    .#####. *6
    .#x#x#.
    .+++++. *2
    .#####. *6 C
    ####### *19 sentry sentry2
    ...W... end
    ####### *5
    ##HHH## *2
    ####### *6
    ....... *4
    ...###. *7
    .....#. *5
    ....... *3
    ...##.. *12
    ....... *2
    .s####.
    .#####. *6
    mm#nnmm *2
    ####### *5
    ....... *3
    ####### *12`},"shadow-run":{cruise:29,fair:{sight:1.52,jumpMs:142,supplySlack:0},road:`
    ####### *14
    ####### *3 hunt
    #s#####
    ####### *10
    ....... *4
    .#####. *2
    ....... *4
    ....##. *4
    .#####. *4
    ###HHHH *2
    ####### *6
    ....... *3
    ..###.. *7
    .>>>>>. *2
    ..####. *6
    ....... *5
    .#####. *8 C
    .##.... *2
    ooooooo
    ####### *5
    xxs#xxx
    ####### *2
    ##xxxxx
    ....#.. *3
    ....#.. *5 scan
    .#####. *4
    ####### *12 sentry
    .#####. *2 end
    .......
    .S.....
    .......
    .##.... *4
    ..#.... *2
    .....## *4
    ....### *2
    ....##. *2
    ....... *3
    ....#.. *7
    .#####. *4 lost
    .##h##.
    .#####. *7 C hunt
    .r...r. *5
    .r...r. *4 scan
    .r.r.r. *4
    ###r### *3
    #x#r###
    ###r### *2
    H##rHHH *2 scan2
    ###r###
    ###R###
    ###r###
    .r.r... *4
    .r..... *6
    ....... *4
    ..#.... *4
    .#####. *5
    .aa.bb. *6
    .####.. *7
    ....... *2
    .#####. *8 C
    HHH##HH *2
    ######. *8
    #s####.
    #HH#HHH *2
    ####### *7
    ....... *4
    .##.... *2
    ....#.. *4
    ..####. *2
    ..##... *2
    ...##.. *4
    ...#### *2
    .....## *4
    ....### *3
    ....... *3
    ....##. *4
    ....... *4
    .#####.
    ####### *3 sentry
    .......
    .S.....
    ....... *2
    ...###. *4
    ....... *4 end
    .#####. *7 lost
    ####### *12`},"last-span":{cruise:30,fair:{sight:1.51,jumpMs:141,supplySlack:.2},road:`
    ####### *10
    ....... *4
    ...#... *4
    .......
    ....S..
    ####### *3
    ###HHHH *2
    ####### *6
    .......
    .....S.
    ....... *2
    .##.... *5
    ....... *4
    ....#.. *8
    .TTTTT. *2
    .#####. *6
    ....... *4
    .#####. *8 C
    .##.##. *3
    .r...r. *5
    .r.r.r. *4
    ...r... *5 scan
    ...r... *5 scan2
    r..r... *4
    r...... *3
    R......
    ....... *3
    ##..... *4
    ....... *3
    ..##... *5
    ..++... *2
    ..##... *2
    .#####. *8 C
    ###.### *8 forkL
    ###.##. *4
    .##.### *3
    .##.HH# *2
    TTT.### *2
    ###.### *5
    .#H.#HH *2
    .#s.###
    .##.### *4
    ....... *3
    ###.### *6
    .#..##. *5
    .......
    .#..##. *5
    .S.....
    .#####. *5 join
    .+++++. *2
    .#####. *7 C
    .aa.bb. *8
    .#####. *3
    ....... *3
    .#####. *5
    mmm#nnn *2
    ####### *2
    #s#####
    ####### *2
    ....... *4
    ...##.. *5
    ...g...
    ...g... | ..###..
    ....... | ..###.. *5
    ....... | .S###..
    ....... | ..###.. *2
    ....... *3
    ....... | .##.... *2
    ....... | ....#.. *4
    ....... | #####.. *2
    ....... | #...... *4
    ....... | ...##.. *3
    .#####. | ###ggg#
    .#####. *6
    S#####.
    ....... *3
    .#...#. *7
    .+++++. *2
    .#####. *8 C
    .#..... *5
    ####...
    ####S..
    ...#... *6
    ....... *3
    ...#... *4
    ...##.. *2
    ....... *4
    ....#.. *4
    ....... *2
    ..#.... *5
    .####.. *2
    ooookoo
    ####### *6
    xx#xxxx
    ####### *2
    xxxxxx#
    .......
    ####### *4
    +++++++ *2
    ####### *7 C
    ####### *3 sentry sentry2
    ...#... *3
    ...###. *2
    .....#. *3
    ####### *5
    .##h##. *2 end
    ....... *3
    .#####. *5
    ~~~~~~s
    ~~~~~~~ *3
    HHHH~~~ *2
    ~~~~~~~ *7
    ~~~~HHH *2
    ~~~~~~~
    ~~~~s~~
    ~~~~~~~ *5
    ....... *4
    ..###.. *3
    ...#... *4
    ...r... *6
    .r.r... *5
    .r..... *7
    ....... *4
    ####### *16`},warden:{cruise:30,fair:{sight:1.5,jumpMs:140,supplySlack:.2},road:`
    ####### *14
    ####### hunt
    ....... *4
    .#..... *4
    ####### *2
    ooooooo
    ####### *7
    xxxx#xx
    ####### *3
    .##.... *7
    ....... *3
    ...##.. *6
    .#####. *4
    ####### *2 sentry
    ooooooo
    ####### *3
    #####s#
    ####### *6
    .TTTTT. *2 end
    ####### *7
    ....... *3
    .+++++. *2
    .#####. *8 C
    .r...r. *2
    .r...R.
    .r...r. *2
    .r...r. *5 scan
    .r.r.r. *4
    ###r##. *5
    ###r##. *4 scan2
    ###rs#.
    ###r##. *2
    r..r... *4
    r...... *5
    ....... *4
    ##..... *5
    .##.... *4 windR
    ....... *4
    .#..... *2
    ....... *4
    ....#.. *4
    ..##... *4
    .#####. *4 calm lost
    .+++++. *2
    .#####. *8 C
    ..ggg..
    ..ggg.. | ######.
    ....... | ######.
    ....... | ..##... *5
    ....... | ####... *2
    ....... | ##..... *5
    ....... | ...###. *2
    ....... *3
    ....... | ....##. *5
    ....... | ....gg.
    .###... | ....gg.
    .###... *6
    .##s...
    .#####. *4
    .aa.bb. *6
    .#####. *5
    ....... *3
    ..#.... *7
    ....... *4
    ....#.. *2
    ....... *4
    ..##... *4
    .#####. *2
    .+++++. *2
    .#####. *8 C hunt
    ~~~~~~~
    ~~~#~~~
    ~~~~~~~ *3
    HHHHH~~ *2
    ~~~~~~~ *3
    s~~~~~~
    ~~~~~~~
    ~#~~~~~
    ~~~~~~~
    ~~HHH~H *2
    ~~~~~~~ *6
    ....... *3
    ####### *8
    ...#... *6 windL
    ....... *3
    ..##... *6
    ####### *4 calm
    ####### *2 sentry sentry2
    ....... *4
    .#..... *4
    ....... *3
    ####### *2
    .##h##. *2 end
    ....... *4
    .+++++. *2
    .#####. *8 C
    mmm#nnn *2
    ####### *6
    ....... *3
    .#...#. *7
    .x...#.
    ##...#. *6
    ....... *3
    ..##... *6
    ....... *4
    .#..... *5
    .#..... *5 windR
    ....... *4
    .###... *7
    .#####. *4 calm
    ####### *13 sentry
    HH##HHH *2 end
    ######. *7
    ....... *4
    ..###.. *4
    ...#... *4
    ...r... *5 scan
    ...r... *3 scan2
    .r.r... *2
    .R.r...
    .r.r...
    .r..... *7
    ....... *2
    ######. *5 lost
    ####### *16`},corkscrew:{cruise:22,fair:{sight:1.77,jumpMs:167,supplySlack:.2},road:`
    ####### *8
    ######s
    ####### *3
    ##..... *6
    .####..
    ..###.. *6
    ...#### *9
    ....... *3
    .###... *2
    S###...
    .###... *3
    .##.... *5
    ....... *2
    ....#.. *6
    ....... *2
    ####### *7 C
    ##HHHHH *2
    ####### *3
    #####s#
    #######
    HHHHH## *2
    ####### *5
    .+++++. *3
    ..##... *2
    .......
    .....S.
    .......
    .###... *3
    ..>.... *4
    ..###.. *2
    ....... *2
    #######
    ####s##
    ....... *3
    ###.... *3
    ####### *2
    ####### *7 C
    .ooooo. *2
    .oHHHo. *3
    .ooooo.
    .#####. *2
    .##s##.
    .#####. *3
    ##..... *6
    .###... *2
    ...#... *6
    ......S
    .......
    ...###.
    ....### *6
    .+++++. *2
    ####### *7 C
    H##HHHH *2
    ####### *2
    s######
    ####### *5
    .....#. *3
    .#####. *2
    .#..... *3
    .......
    ..####. *8
    .S.....
    ....... *2
    ...#... *4
    ..###.. *4
    .......
    ####### *14`},crossfire:{cruise:24,fair:{sight:1.69,jumpMs:159,supplySlack:.2},road:`
    ####### *10
    ####### *9 sentry
    ooooooo
    #######
    oooo#oo
    ####### *5
    xxxx#xx
    #######
    #s#####
    #x#####
    ####### *2
    h.....# end
    .....## *3
    ....... *3
    ######. *3
    ....... *3
    .###... *2
    ....... *3
    ..##... *3
    ....... *2
    .###### *2
    .+++++. *2
    .#####. *6 C
    .#####. *2 scan
    ..####. *5
    .##.##S scan2
    .##.##.
    .##.... *4
    .###### *2
    .....## *4
    ####### *3
    #xxxxxx
    ####### *2
    x######
    ####### *4
    ####### sentry sentry2
    ....... *2
    ..###.. *4
    ....... *3
    ####### *3
    HHHH#HH *2
    ####### *6
    ....... *3
    ...###. *3
    ..#h#.. end
    .......
    .S.....
    .......
    ####### *5
    +++++++ *2
    ####### *7 C
    x#x#x#x
    ####### *5
    HHHx#HH *2
    ####### *5
    x######
    ####### *5
    ####### *4 sentry sentry2
    ....... *3
    .....#. *3
    #######
    #s#####
    ####### *8
    ...W... end
    .......
    ####### *5
    .+++++. *2
    .#####. *6 C
    .##.... *2 scan
    .#..... *4
    .#..... *4 scan2
    .#####. *3
    .......
    S......
    .......
    ..##... *3
    ....##. *8
    ..####.
    .S####.
    ..##... *2
    ####### *4
    H##HHHH *2
    .#####. *5
    ####### *14`},featherfall:{cruise:26,fair:{sight:1.63,jumpMs:153,supplySlack:.2},road:`
    ####### *12
    ....... *4
    .#..... *3
    S#.....
    .#..... *5
    ....... *4
    ....##. *2
    ooooooo
    ####### *2
    #####s#
    ####### *2
    xxx##xx
    ####### *2
    ##xxxxx
    .##.... *7
    .+++... *2
    .#####. *6 C
    ..jjj..
    ....... *8
    ##...## *3
    ..#....
    .S#....
    ..#....
    ..##### *2
    .....## *3
    ....... *4
    .....S.
    ...#... *7
    ....... *4
    .#...#. *5
    .#...s.
    .#...#. *2
    ....... *4
    ..+++.. *2
    .#####. *8 C
    .TTTTT. *2
    .#####. *5
    .##.... *5
    ....... *4
    ....##. *6
    ....... *5
    ...##.. *6
    ...S...
    ....... *3
    ##..... *6
    #s.....
    ##..... *2
    +++.... *2
    .#####. *8 C
    ...j...
    ....... *4
    .....S.
    ....... *3
    ...#### *7
    .....j. *2
    ......S
    ....... *4
    ####... *8
    ##s#...
    ....... *2
    ....#.. *7
    ....... *5
    ####### *16`}},ly={"first-light":{cruise:20,fair:{sight:1.55,jumpMs:140,supplySlack:0},road:`
    ####### *8
    .#####. *9
    .#####S
    ....... *2
    .#####. *3
    .HHH##. *2
    .#####. *2
    .###... *7
    ..###.. *5
    .......
    .#####. *8 C
    .......
    .s####.
    .#####. *9
    ....... *2
    ..###.. *2
    ..##x..
    ..###.. *4
    ....### *2
    ....#.. *3
    #####.. *2
    #...... *3
    .....## *4
    ....###
    ..##### *3 C
    ..HH### *2
    ..#####
    .......
    ..##### *3
    HHHHH## *2
    ####### *2
    HHHHH#H *2
    ####### *3
    HHH#HHH *2
    ####### *2
    ######s
    H#HHHHH *2
    #####.. *4
    ..####. *6 C
    .......
    ...##..
    ...#... *2
    ....... *3
    ...##S.
    ...##..
    ....... *2
    ..##... *3
    ....... *2
    .####.. *3
    .HHH#.. *2
    .####..
    ####### *12`},"stone-garden":{cruise:21,fair:{sight:1.54,jumpMs:139,supplySlack:.2},road:`
    ####### *9
    ######s
    ####### *2
    ##HHH## *2
    .###### *4
    ###HHHH
    s##HHHH
    ####### *2
    ...##.. *3
    .####.. *2
    .##.... *3
    ####### *5
    .#####. *6 C
    .ooooo. *4
    H##HHHH *3
    ####### *3
    H#HHH## *2
    ####s##
    ####### *2
    H##HHHH *2
    ..####. *4
    .HHH##. *2
    .#####. *2
    ....... *2
    .....#. *3
    .......
    .#####. *5
    ..+++.. *2
    ...##.. *4
    ..###.. *2
    .#####. *6 C
    .##o##. *2
    #######
    s######
    #######
    ....... *2
    .##.... *5
    ....... *3
    ..####. *2
    ....### *3
    ..##### *2
    ..##... *3
    ....... *2
    .#####. *6
    .+++++. *2
    .#####. *3
    ##...##
    #s...##
    ##...## *8
    ####### *7 C
    HHHH### *2
    .###### *2
    .###s##
    .###### *4
    ###HHHH *2
    ####### *4
    s######
    ####### *2
    HH###HH *2
    HH##HHH *2
    ####### *3
    HHHH##H *2
    ####### *3
    HHH#HHH *2
    .#####. *2
    .HHH##. *2
    ####### *4
    .#####. *2
    .......
    ####### *12`},"solar-current":{cruise:22,fair:{sight:1.53,jumpMs:138,supplySlack:.2},road:`
    ####### *12
    .>>>>>. *5
    .#####. *2
    .......
    S......
    ...###. *3
    ....... *2
    .####..
    .HHH##. *2
    .#####. *2
    ...###. *4
    .##.... *5
    ..####.
    ...###. *4
    .#####. *8 C
    .<<#<<. *3
    .#####.
    ....... *2
    S#####.
    .#####.
    ....### *3
    ..##### *2
    ..##... *3
    ...#### *2
    ...##x#
    ...#### *3
    .......
    ###.... *2
    s##....
    ###.... *3
    ####... *4
    ..+++.. *2
    .#####. *7 C
    .^^^^^. *4
    .^^^##.
    .^^^##S
    .^^^##.
    .#####. *6
    ...>>>. *2
    ....... *3
    ....#.. *3
    ..##...
    ####### *2
    .####.. *2
    .##.... *2
    HHHH#HH *4
    ...+++. *2
    .#####. *5
    ####### *6 C
    HH###HH *2
    ####### *5
    HHHH### *2
    ####### *5
    .......
    ..###.. *5
    ....... *2
    .S.....
    .#####. *5
    ..oooo. *4
    .#####. *3
    .#####S
    .#####. *3
    .>>>>>. *2
    .#####. *2
    ....... *4
    ####### *14`},crossroads:{cruise:24,fair:{sight:1.52,jumpMs:137,supplySlack:0},road:`
    ####### *12
    s######
    #######
    ###.### *4 forkL
    ..#.### *2
    ....### *3
    .#..###
    .#..H## *2
    ###.### *2
    #HH.### *2
    ###.H#H *2
    ###.###
    H#H.### *2
    ###.HH# *2
    ###.###
    HH#.### *2
    ###.#HH
    s##.#HH
    ###.##. *4
    ....... *3
    ###.##. *2
    H#H.##. *2
    ###.##.
    ###.#.. *2
    HH#.#..
    HH#..##
    ###..##
    ###.... *2
    H#H..## *2
    ###..##
    ####### *5 join
    ....... *2
    ####### *7 C
    HHHHH## *2
    ####### *8
    #####HH *2
    ####### *6
    ###.### *2 forkR
    ....### *4
    .##.### *2
    #H#.### *2
    ###.#H# *2
    ###.### *2
    HH#.### *2
    ###.##s
    ###.#HH *2
    ###.###
    #HH.### *2
    ###.### *5
    ....... *2
    .##..#. *6
    ....... *3
    ##...#. *6
    ###.### *6
    .###### *7 join
    #######
    .#####. *7 C
    ....##. *7
    ....... *2
    .S.....
    .##.... *7
    ....... *2
    ....##. *5
    .#####. *5
    HH#HHHH *2
    .#####. *7
    .ooooo. *2
    .#####. *3
    .#..... *6
    .#####. *6
    ####### *7 C
    ###.### forkL
    ###.##. *10
    .......
    ..#.### *5
    .#..##. *2
    .#..ooo
    ##..###
    .##.### *3
    ###.#xx
    ###.### *2
    ###.xx#
    ###.... *2
    ###.##. *3
    ###.... *3
    ###.### *3
    .....## *4
    ###..## *5
    ####### *4 join
    ######s
    ....... *3
    .#...#. *4
    ....... *2
    ####### *14`},"sun-gate":{cruise:24,fair:{sight:1.51,jumpMs:136,supplySlack:.2},road:`
    ####### *10
    .##o##. *2
    .####.. *6
    ....... *2
    ....##. *3
    ....##S
    ....##.
    ...###.
    ....##. *2
    ...#... *3
    .###... *2
    .#..... *3
    ###.... *4
    ....... *2
    .##HHH.
    .#####. *2
    .#x###.
    .#####. *3
    ..+++.. *2
    .#####. *6 C
    .##.##. *2 forkR
    .##.##S
    .##.##.
    ..#.... *4
    .##.##. *2
    ooo.##.
    ###..#. *4
    xx#....
    ###..#. *2
    ooo..#.
    ###..#. *2
    ###.##. *2
    ###....
    #xx....
    ###....
    ###..#.
    x#x..#.
    .#H..#.
    .##.... *3
    .##.##. *3
    .#####. join
    S#####.
    .....#. *4
    ..####. *2
    ..#.... *4
    ..##...
    .>>>>>. *2
    .#####. *2
    ....##. *2
    ######. *2
    ##..... *2
    ....... *2
    .#####. *8 C
    ..+++.. *2
    .####.. *4
    ..##... *2
    HHHH##H *2
    ####### *3
    HH##HHH *2
    ####### *3
    ##HHHHH *2
    #######
    .##oo#. *2
    .#####. *2
    ......# *3
    ...#### *2
    ...#... *3
    ####### *5
    ....... *3
    .##.##. *13 forkL
    .#o.##. *2
    ooo.##.
    ###.##.
    ###.ooo
    ###.### *2
    x#x.###
    ###.### *2
    #xx.###
    ....###
    .##.### *2
    .##.##. *3
    .#####. *5 join
    .#####. *6 C
    .+++++. *2
    .#####. *3
    ..jjj..
    ....... *5
    ######.
    ######S
    ######.
    ..###.. *3
    #####.. *2
    ##..... *3
    #HHHHH# *2
    ####### *2
    ooooooo
    ####### *4
    x##xxxx
    ###s###
    #######
    xxxxx##
    .####.. *5
    ....... *3
    ####### *12`},"glass-river":{cruise:25,fair:{sight:1.5,jumpMs:135,supplySlack:.2},road:`
    ####### *10
    ~~~~~~~ *4
    HHHH~~~ *2
    ~~~~~#~ *2
    ~~~~~~~ *3
    ooooooo
    ~~~~~~~ *3
    HHHH~HH *2
    ~~~~~~~ *3
    s~~~~~~
    HHHHHH~ *2
    ####### *2
    ooooooo
    ####### *5
    xxx##xx
    ####### *2
    ##xxxxx
    .~~~... *4
    .#####. *7 C
    .......
    ..~~~~. *2
    ooooooo
    ~~~~~~~ *2
    ~s~~~~~
    ~~~~~~~
    ~#~~~~~
    xx~~xxx
    ~~~~~~~ *2
    xxxxx~~
    .~~~~~. *2
    .~~~~~S
    .~~~~~.
    ..+++.. *2
    .#####. *4
    .#x#x#.
    .#####. *3
    .#x###.
    .#####. *2
    ~~~~~~~
    ~~~~s~~
    .~~.... *4
    .~~~~~~ *2
    .....~~ *4
    ....... *2
    .~~~~~. *4
    .#####. *6 C
    .x#x#x.
    .#####.
    #s#####
    ####### *3
    ....~~. *2
    ....... *3
    ....~~~ *2
    ....... *3
    ..~~~.. *4
    .......
    ..~.... *3
    .+++++. *2
    ####### *3
    .....~. *6
    ....... *3
    ..~~... *3
    .~x~...
    .~~~... *3
    .#h##x.
    .#####. *7 C
    ~~~~~~~ *3
    HHHH~~H *2
    ~~~~~~~ *4
    HH~~HHH *2
    ~s~~~~~
    ~~~~~~~ *3
    HHHHH~H *2
    ~~~~~~~ *6
    s~~~~#~
    ~~~~~~#
    ..+++.. *3
    ####### *4
    ....... *2
    .#####. *6 C
    ~~~~~~~ *4
    ~HHHHH. *3
    ~~~~~~~ *3
    ~~~~s~~
    ~~~~~~~
    ~#~~~~~
    ~~~~~~~
    ~...... *3
    ~~~~... *2
    ..~~... *3
    ~s~~~~~
    ~~~~~~~
    HHHHH~~ *2
    ....~~. *4
    ..~~~~. *2
    ..~~... *4
    ....... *2
    .#####. *6
    ####### *10`},"iron-line":{cruise:25,fair:{sight:1.49,jumpMs:134,supplySlack:0},road:`
    ####### *10
    .##r##. *6
    ###r### *8
    ....##. *7
    ....##S
    ###r### *4
    ...r... *4
    .r.r... *6
    .r..... *5
    .r.r... *6
    ...r... *4
    ....#.. *4
    ..###..
    .#####. *8 C
    .r...r. *7
    .....r. *7
    ...r.r. *2
    ...R.r.
    ...r.r.
    ...r... *4
    .r.r... *6
    .r..... *6
    ....... *2
    .r..... *6
    ..#s...
    ..##... *3
    ...##.. *4
    ....... *4
    .#####. *7 C
    .##r##. *3
    ...r... *8
    ....... *2
    ...r... *6
    ....... *3
    ...r... *4
    ...r.r. *7
    .....r. *6
    ....... *2
    ...S...
    ####### *2
    ....... *3
    .##.... *5
    ....### *3
    HH#HHH. *3
    .#####. *6 C
    r#####r *2
    r###s#r
    r#####r
    r.....r *5
    r...r.r *4
    r...r.. *3
    ..r.r.. *6
    ..r.... *3
    ..r.r.. *6
    ....r.. *7
    ....... *2
    ......S
    ...###. *2
    ....... *3
    ..##... *3
    ....... *3
    #####.. *3
    ####...
    .##....
    .#####. *7 C
    ...r... *5
    .r.r... *4
    .r..... *6
    ....... *2
    .r..... *5
    .r.r... *4
    ...r... *3
    ...r.r. *4
    .....r. *5
    ....... *3
    ....### *6
    ####### *12`},"low-bridge":{cruise:25,fair:{sight:1.48,jumpMs:133,supplySlack:.2},road:`
    ####### *12
    TTTTTTT
    ####### *6
    ...##.. *2
    ..S##..
    ...##..
    #####.. *2
    ##..... *4
    .#####. *2
    ....... *3
    ##..... *3
    .#####. *7
    ....... *2
    .....#.
    ....##. *7
    ....TT. *2
    ....##. *5
    .......
    ...S...
    .......
    ####### *5
    ..###.. *2
    .#####. *7 C
    .TTTTT. *2
    .#####. *2
    HH##HHH *2
    ####### *3
    ##HHHHH *2
    ..##### *3
    HHH##HH *2
    ######. *2
    .....## *3
    ...###s
    ...####
    ...#... *2
    ....... *3
    ####### *3
    HHHH##H *2
    .#####. *3
    .+++++. *4
    .TTTTT. *2
    .#####. *2
    ##HHHHH *2
    ####### *4
    HHH##HH *2
    ..###.. *3
    .#####. *2
    ####### *6 C
    HHTT### *2
    ####### *2
    ooooooo
    ######.
    ooooooo
    ####### *5
    xx##xxx
    ####### *2
    xxxxxs#
    ..###.. *4
    ..TTT.. *2
    ...##.. *6
    ....... *2
    ....### *2
    .#..... *3
    .####.. *2
    ....#.. *3
    ..####.
    .#+++#. *2
    .#####. *7 C
    ..oooo. *3
    ####### *6
    .......
    ......S
    ####### *4
    .....#. *2
    ....##. *3
    ....##S
    ..####. *2
    ..##... *4
    .#.....
    ....... *3
    .#..... *5
    ....... *3
    ...###. *2
    ..S....
    ....... *2
    ....##. *3
    ..###.. *3
    .+++++. *2
    .#####. *6 C
    .TT.TT. *3
    .##.###
    .##.#s#
    .##.### *3
    .#..... *4
    ....... *3
    ...#... *4
    ...T... *2
    ...#... *6
    ....... *3
    ...#... *2
    ....... *2
    ....#.. *3
    ....... *2
    .....## *3
    .#####.
    ....... *3
    ####### *12`},"black-ice":{cruise:26,fair:{sight:1.47,jumpMs:132,supplySlack:.2},road:`
    ####### *10
    ~~~~~~~
    ~#~~~~~ *2
    ~~~~~~~ *3
    ~~~~TTT *2
    .~~~~~~ *5
    ~~~#~~~
    ~~~~~~~
    H~HHH~~ *2
    ~~~~~~~ *5
    ~~~~~~s
    ~~~~~~~
    .~~~~~. *3
    ....... *2
    .~~~~~. *2
    .......
    .....~~ *2
    HHH~~HH *2
    ~~~~~~~ *3
    H~~HHHH *2
    .~~~~~. *2
    .#####. *6 C
    ...~~~. *4
    ...~#~.
    .~~~... *2
    H~~HHHH *2
    ~~~~~~~ *4
    HHH~~HH *2
    ~~~~~~. *3
    ~~#~~~~
    ~~~~~~~
    xxxxxx~
    ~~~~~~~ *2
    ~~~~~~x
    .....~~ *4
    .H~H~~. *2
    HHHHH~~ *2
    ~~~~~~~ *2
    ~~~s~~~
    HHH~~HH *2
    ~~~~~~~ *3
    H~~HHHH *2
    ~~~~~~~
    .~~~~~.
    .+++++. *2
    .##s###
    .###### *3
    ....... *3
    .#####. *7 C
    ~~~~~~~ *2
    #~~~~~~
    HHHHH~~ *2
    ~~~~~~~ *5
    ~s~~~~~
    .~~~~~~ *5
    .~~~#~~
    ~~~~~~~ *4
    HH~H~~~
    HHH~~H#
    ~~~~~~~ *2
    ooooooo
    ~~~~~~~ *5
    xxxx~#x
    ~~~~~s~
    ~~~~~~~
    ~~~~~xx
    .~~.... *3
    .~~~~.. *2
    ...~... *3
    ~~~~~~~ *2
    ....... *3
    ...~... *3
    ....... *2
    ~~~~~~~
    .+++++. *3
    .#####. *7 C
    ...~~..
    ...~... *4
    ....... *3
    ...~~.. *3
    ....... *2
    ..~~... *2
    ....... *2
    ..~~~.. *3
    ~~~.... *3
    s~~....
    ~~~.... *2
    ~~~~~.. *2
    ~~~~~~~ *6
    ~~~~~~x
    ~~~~~~~ *4
    ~~~~~#s
    ~~~~~~~ *2
    .~~HHH. *2
    .......
    ~~..... *4
    ....... *3
    .#####. *6
    ####### *12`},"frost-express":{cruise:26,fair:{sight:1.46,jumpMs:131,supplySlack:0},road:`
    ####### *8
    s######
    #######
    .##r##. *4
    ...r... *4
    ...r.r. *5
    .....r. *6
    ...r.r. *4
    ...r... *4
    .r.r... *5
    .r..... *5
    ....... *3
    ~~~~#~~
    ~~~~~~~ *2
    ..S....
    ....... *2
    ~...... *4
    ....... *3
    ..~~~~. *5
    .~~~~~.
    .#####. *6 C
    .##.##. *7 forkL
    ..r.~~. *11
    R.r.~..
    r.r.~.. *4
    r...~.. *8
    r.r.~.. *3
    R.r.~..
    ..r.~.. *6
    .##.##. *5
    .####.. *2 join
    HHH##HH *2
    ####### *3
    H##HHHH *2
    HH#HHHH
    ######. *4
    HHHH##H *2
    ####### *4
    .......
    .#####. *7 C
    .r...r. *8
    .r.r.r. *4
    ...r... *5
    ...R...
    ...r... *3
    ...r.r. *4
    .....r. *5
    ....... *3
    ...~~~~ *6
    .~~~~~~ *4
    .HHHH~. *2
    .~~~~~. *6
    .~~TTT. *2
    .~~~~~. *4
    .#####. *7 C
    ....... *3
    ......S
    r#####r *7
    r..##xr
    r..###r *2
    r..r..r *5
    ...r... *7
    .r.r.r. *4
    .r...r. *6
    .r.r.r. *6
    ...r... *5
    .......
    ..###.. *2
    HH#HHHH *2
    ####### *2
    s######
    ####### *4
    HHHHH#H *2
    .###### *4
    HHH#HHH *2
    ~~~~~~~ *5
    ####### *12`},heartbeat:{cruise:26,fair:{sight:1.45,jumpMs:130,supplySlack:.2},road:`
    ####### *8
    .###### *2
    .####s#
    .######
    bb...aa *4
    ######. *7
    .bb.aa. *4
    ....##. *5
    ....... *4
    ####### *4
    ..##...
    .#####. *7 C
    .bb.aa. *6
    ######. *2
    ....... *3
    ...##.. *3
    ....#.. *3
    .aa.#.. *4
    .aa.... *5
    .bb.... *4
    .#####. *6
    ..+++.. *2
    #####s#
    ####### *4
    ....... *3
    .###### *8
    .###### *7 scan
    .###### *7 scan2
    .##.##. *3
    .#...#. *3 scan
    .##.##. *3
    .+++++. *2
    .#####. *3
    ..#W#..
    .#####. *6 C
    bbb.aaa *4
    bb...aa *2
    ####### *5
    #####x#
    ####### *2
    ...aa## *3
    .....## *6
    ....... *4
    .bb###. *4
    .#####. *4
    s#.....
    ##..... *3
    #####.. *2
    ....#.. *4
    ....... *4
    ....##. *4
    .####..
    .....## *6 scan
    .....## *3 scan
    .+++++. *2
    .#####. *6 C
    bb...aa *9
    ####### *2
    ....... *4
    ##..... *4
    ..#.... *2
    ####### *5
    a.a.b.b *9
    ######. *6
    HHHH#H# *2
    .###### *5
    ....... *2
    .abbaa. *3
    .abb.a.
    ####### *5
    aa.#.bb *5
    #s####.
    ######. *5
    ....... *2
    ...##.. *5
    ....... *2
    ####### *12`},counterweight:{cruise:26,fair:{sight:1.44,jumpMs:129,supplySlack:.2},road:`
    ####### *12
    nnn#mmm *2
    ..##### *7
    nnnmmmm *2
    ####### *3
    s######
    ####### *3
    ....... *4
    .####.. *3
    .##x##.
    .#####. *2
    .nn#mm. *2
    ..####. *5
    .bb.aa. *5
    ..####. *6
    .+++++. *5
    .#####. *6 C
    ....... *3
    ####### *5
    mmm#nnn *2
    ####### *6
    ####### *2 scan
    #####s#
    #######
    ....... *4
    ###.... *5
    ....... *2
    S......
    .......
    ####### *2
    nnn.mmm *3
    ###.### *2
    ####### *3
    ....#.. *2
    ....... *4
    ..###.. *4
    .##.##. *4
    .mm.nn. *2
    .##.##. *5
    .#####. *7 C
    .+++++. *2
    .#####. *3
    .aa.bb. *12
    ##s####
    #######
    ....##. *4
    ...###. *2
    ...#... *4
    ..###.. *3
    .#####. *9 scan2
    nn###mm *2
    ####### *6
    mm#nnnn *2
    ####### *7
    ....... *2
    .#####. *4 C
    .+++++. *2
    .#####.
    ..bbaa. *6
    ....##. *6
    ....... *3
    #bbaa## *7
    .###... *4
    .#####. *3
    .####s.
    .#####.
    .nnnmm. *2
    .#####. *5
    .HH#HH.
    .HH#HH. *2 scan
    .#####. *4
    ....W.. *2
    ####### *2
    .#####. *5
    ....... *3
    ####### *12`},foundry:{cruise:27,fair:{sight:1.43,jumpMs:128,supplySlack:.2},road:`
    ####### *8
    .###### *4
    .###x##
    .###### *3
    s#mmmmm
    ##mmmmm
    ..##### *3
    .###x##
    .###### *2
    nnnnn## *3
    ####### *6
    nnn#mmm *4
    ####### *6
    .#####. *6 C
    .nn.mm. *4
    .#####. *2
    ....... *4
    ..#.... *4
    ....... *2
    ..####. *5
    .mnnnn. *2
    .####.. *5
    .##s#..
    .####..
    .x#x#x.
    .#####. *5
    nn.#.mm *3
    .#####. *4
    .##.##. *2
    .x#.##.
    .##.##. *3
    ....... *3
    .#####. *4
    ..+++.. *2
    .#####. *7 C
    .oomoo.
    ###m### *2
    .#####. *5
    mmmnnn. *2
    .#####. *5
    .###... *2
    ....... *4
    ####### *2
    #s#####
    #######
    HH##HHH *2
    ....#.. *3
    .TTnTT. *2
    ####### *6
    .>>>>>. *3
    .#####. *2
    ...#... *3
    .###... *2
    .#..... *3
    ##..... *2
    ....... *4
    +++++++ *2
    ####### *7 C
    ##mmmmm *2
    ####### *4
    nnnnn## *3
    s######
    ####### *5
    ##mmmmm *2
    ####### *5
    .HH#HHH *2 sentry
    .###### *2
    .####s#
    .###### *5
    ...###. *5
    ...#### *2
    ......# *4
    ....W## end
    ....... *4
    ######. *10
    HHnHm.# *3
    ####### *3
    x######
    ####### *3
    +++++++ *2
    .#####. C
    ####### *5
    ...#mm. *3
    ..####. *6
    .nn#... *3
    ####### *4
    ....... *4
    ....##. *4
    ....mm. *3
    ....##. *4
    .......
    s######
    ####### *3
    HHH###H *2
    ..####. *4
    .mmnnn. *2
    .#####. *4
    .####..
    ....... *3
    ####### *12`},switchyard:{cruise:27,fair:{sight:1.42,jumpMs:127,supplySlack:0},road:`
    ####### *9
    ######s
    .##r##. *4
    ...r... *8
    ...r... *7 scan
    ...r... *6 scan2
    ...r.r. *4
    .....r. *5
    ....... *2
    .....#. *8
    ....##.
    .#####. *7 C
    .r...r. *5
    .r.#.r. *2
    .r...r. *4
    .r...r. *2 scan
    .....r. *4
    ...r.r. *4
    ...R.r.
    ...r... *4
    .r.r... *4
    .r..... *6 scan
    ....... *4
    ###.... *4
    .#####.
    .####s.
    .#####. *3
    nnn#mmm *4
    ####### *6 C
    bbb.aaa *6
    r.....r *5
    r...r.r *5
    r...r.. *2
    ..r.r.. *4
    ..r.... *4
    r.r.... *4
    r...... *5
    ....... *4
    ###.... *6
    ###h##.
    ######. *2
    .#x#x#.
    .#####. *7 C
    r##.##r *3
    r.....r *6
    r##r##r *5
    rs#r##r
    ...r... *9 scan
    ...r.r. *4
    .....r. *4
    ....... *3
    .....r. *7
    ...###. *2
    .#####. *6
    .mmnnn. *2
    ####### *5
    .#####.
    .......
    .#####. *7 C
    ..r.r.. *5
    ..r.r.r *4
    ..r...r *2
    r.r...R
    r.r...r *3
    r.....r *4
    r..r..r
    R..r..r
    r..r..r *3
    ...r... *7 scan2
    ....... *4
    ...##.. *6
    .bb.aa. *4
    .#####. *6
    ####### *12`},"great-engine":{cruise:27,fair:{sight:1.41,jumpMs:126,supplySlack:.2},road:`
    ####### *12
    nnn#mmm *2
    ####### *4
    ###x###
    ####### *3 scan
    s######
    ###r### *4
    ...r... *10 scan2
    ...r.r. *4
    .....r. *8 scan
    ....... *2
    .....#. *7
    .####.. *6
    mm#nnnn *2
    ####### *4
    .+++++. *2
    .#####. *7 C
    bbb.aaa *5
    .##.##. *5
    .nn.mm. *2
    .##.##. *6
    .#...#. *5
    .......
    ..#.... *5
    ..#.... *6 scan
    .aabb.. *7
    ...##.. *5
    S......
    ....... *2
    ..##... *4
    .#####. *5
    .HH#HH. *2
    .#####. *6
    .#####. *7 C
    .+++++. *2
    #####.. *4
    r.....r *5
    r.....r *3 scan
    r..r..r *4
    .##r### *2
    .##R###
    .##r### *2
    .##r### *5 scan2
    #r#r#r# *4
    .r...r. *9
    ....... *4
    ###.... *2
    x##....
    ###.... *4
    .mmnnn. *3
    .#####. *5
    HH###HH *2
    ####### *4
    .bb.aa. *5
    .#####. *6 C
    .##h##.
    ....... *2
    ..S....
    .......
    ....##. *5
    ....nn. *2
    ....##. *7
    ....... *2
    ..###.. *5
    #aabb## *6
    ..##... *4
    .#####. *4
    .+++++. *2
    .#####. *3
    .#####. *5 scan
    .#####. scan2
    .##HHH. *2
    .#####. *3
    .#o#o#. *2
    .#####. *6
    .#####. *6 C
    mmnn#mm *2
    ####### *6
    ....... *4
    ..r.r.. *8
    r.r.r.r *4
    r.....r *6
    r##r#.r *4
    ###r##. *8 scan2
    ###r#s.
    ....... *4
    ..###.. *5
    .aa.bb. *5
    .#####. *5
    ####### *12`},"other-side":{cruise:28,fair:{sight:1.39,jumpMs:124,supplySlack:0},road:`
    ####### *12
    ####x##
    ####s##
    #######
    ggggggg
    ggggggg | #######
    ....... | #######
    ....... | .....#. *4
    ....... | ...###. *2
    ....... | ...#...
    ....... | ..S#...
    ....... | ...#... *2
    ....... *2
    ....... | ooooooo
    ....... | .###### *9
    .......
    ....... | .#####.
    ....... | ####### *7 Cup
    ....... | ##HHHHH *2
    ....... | .###### *3
    ....... | ######s
    ....... | ####### *2
    ....... | ....#.. *5
    .......
    ....... | ....S..
    .......
    ....... | .###... *5
    ....... | .ggg...
    ..###.. | .ggg...
    ..###..
    ....#.. *4
    .####.. *2
    .......
    ......S
    ....... *2
    ....### *4
    ....... *2
    ..##... *2
    ..#....
    .#####. *6 C
    .TTTTT. *2
    .#####. *4
    ..ggg..
    ..ggg.. | #######
    ....... | ####### *5
    ....... | #s#####
    ....... | #######
    ....... *3
    ....... | ..#.... *4
    ...##.. | .gg....
    ...##.. *5
    .......
    ....### *2
    ....... *4
    ####### *3
    HHH##HH *2
    ....gg.
    ....gg. | #######
    ....... | ####### *8
    ....... *2
    ....... | ...###. *4
    ....... | ...#x#.
    ....... | ...###S
    ....... | ...###.
    ....... *3
    ....... | ..#.... *2
    ....... | .##....
    ....... | ####### *6 Cup
    ....... | TTTTTTT *2
    ....... | ####### *7
    ....... *3
    ....... | ####### *2
    ....... *3
    ....... | ####### *2
    ....... | HHH#HHH *2
    ....... | ####### *4
    ....... | HHHHH#H *2
    ....... | #######
    ####### | ggggggg
    #######
    ###.... *3
    #####S.
    #####..
    ...##.. *3
    #######
    #####gg *2
    #####.. | ###.... *9
    #TT##..
    #TT##.. | ###....
    ###.... | ###.... *2
    s##.... | ###....
    ###.... | ###.... *2
    ....... *3
    ###.... | ###.... *6
    #####s# | ggg....
    ####### | ggg....
    #######
    ....... *4
    .###... *4
    ####### *2
    ####### *6 C
    ....... *3
    .##.#.. *4
    .##.#S.
    .##.#.. *3
    .gg.gg.
    .gg.gg. | .##.##.
    ....... | .##.##.
    ....... | ..###.. *3
    ....... | .###... *2
    ....... | .#..... *3
    ....... | .#...#. *2
    ....... | ooooooo
    ....... | ####### *5
    ....... | x##xxxx
    ....... | ####### *2
    ....... | ####x##
    ....... | .#####.
    ....... | ##..... *2
    ....... | HHHH##H *2
    ....... | ####### *4
    ....... | H##HHHH *2
    ....... | .#####. *2
    ....... | .##g##.
    ..##... | .##g##.
    ..##... *9
    .......
    ..###.. *7
    ####### *12`},"mirror-lake":{cruise:28,fair:{sight:1.38,jumpMs:123,supplySlack:0},road:`
    ####### *10
    ##HHHHH *2
    ####### *4
    H###HHH *2
    ##..... *2
    ####### *2
    xxxx##x
    .~gg~~.
    .~gg~~. | ...###.
    ....... | ...###.
    ....... | ooooooo
    ....... | ####### *5
    ....... | xxxxx#x
    ....... | s######
    ....... | #######
    ....... | xx#xxxx
    ....... | ~~~~~~~ *4
    ....... | HHHH~HH *2
    ....... | ~~~~~~~ *5
    ....... *2
    ....... | .#####. *7 Cup
    ....... | ...~~~.
    ....... | ....~~. *5
    ....... | .....~. *5
    ....... | ..S....
    .......
    ....... | ...~~~. *3
    ....... | ...~~##
    ....... | ...~~~. *2
    ....... | ...gg..
    .##.... | ...gg..
    .##....
    ooooooo
    .######
    koooooo
    ####### *5
    xxxxx##
    #######
    .....## *2
    ...##.. *3
    .####..
    S####..
    .##.... *3
    ....... *3
    .#####. *7 C
    ~~~~~~~
    ~#~~~~~
    ~~~~~~~
    HHH~H~~ *2
    ~~~~~~~ *7
    ~~~~ggg
    ~~~~ggg | ####...
    ....... | ####...
    ....... *3
    ....... | ###.... *3
    ....... *2
    ....... | .##.... *3
    ....... *3
    ....... | ####s##
    ....... | ####### *4
    ....... | ..###..
    ....... | ...#... *2
    ....... *4
    ....... | ....### *4
    ....... | ..~~~.. *2
    ....... *2
    ....... | .....~~ *4
    ..###.. | ...ggg.
    ..###.. *6
    .#x#...
    ####### *2
    ....... *3
    .#####. *7 C
    .#...#.
    .#..... *5
    .g...g.
    .g...g. | ##...##
    ....... | ##...## *8
    ....... | .##.#.. *4
    ....... *2
    ....... | ..~~... *2
    ....... | ..~.... *4
    ....... | ..~~~~~ *2
    ....... | ......~ *4
    ....... | .~~~~~.
    ....... | .s~~~~.
    ....... | ~~~~~~~ *2
    ....... *4
    ....... | ....~~~ *4
    ....... | ..###.. *2
    ....... | ..ggg..
    ..###.. | ..ggg.. *3
    ..###.. *7
    ....... *3
    ####### *12`},undertow:{cruise:28,fair:{sight:1.37,jumpMs:122,supplySlack:0},road:`
    ####### *12
    .##g##.
    .##g##. | .#####.
    ....... | .#####. *4
    ....... | .s####.
    ....... | ...r... *4
    ....... | ...r.r. *4
    ....... | .....r. *5
    ....... | ....#.. *4
    ....... | ....gg.
    .#..... | ....gg.
    .#..... *5
    ....... *3
    .S.....
    ...###. *6
    .#####. *6 C
    .##HHH. *2
    S#####.
    .#####. *4
    ..gg...
    ..gg... | ...##..
    ....... | ...##.. *8
    ....... *3
    ....... | ..##... *2
    ....... | .S##...
    ....... | ..##... *2
    ....#.. | ..#g...
    ....#.. | ..#.... *5
    ...##.. | .gg.... *2
    ...##.. *7
    ....... *3
    .....r. *5
    ...r.r. *4
    ...r... *7
    ....... *5
    .#####. *7 C
    .##.##.
    ..#.##. *2
    ..#.s#.
    ..#.##.
    .##.gg.
    .##.gg. | .###...
    ..#.... | .###... *5
    .TT.... | .###... *2
    .##.... | .###... *5
    .gg....
    .gg.... | .##.#..
    ....... | .##.#..
    ....... | ..S##..
    ....... | ...##.. *2
    ....... | ####... *2
    ....... | #...... *3
    .......
    ....... | .#####. *7 Cup
    ....... | ...r... *5
    ....... | .r.r... *4
    ....... | .r..... *5
    ....... *3
    ....... | ..##... *2
    ....... | .##.... *3
    ....... | .#####. *2
    ....... | ....##. *3
    ....... | .####.. *3
    ....... | ..gg##.
    ..#.... | ..gg##.
    ..#....
    .......
    .....S.
    .......
    ..###.. *4
    ....... *3
    ..###.. *2
    ######s
    ####### *4
    .####..
    ....... *3
    ####### *12`},"two-skies":{cruise:29,fair:{sight:1.36,jumpMs:121,supplySlack:0},road:`
    ####### *8
    #####s#
    #######
    ....... *4
    ####### *6
    ~~~~~~~
    ~HH~HHH *2
    ~~~~~~~ *4
    ~~~ggg~
    ~~~ggg~ | ~~~~~..
    ....... | ~~~~~..
    ....... *3
    ....... | ~~~~~~~ *2
    ....... | HHH~~HH *2
    ....... | ~~~~~~~ *4
    ....... | ~~HHHHH *2
    ....... | ~~~~~~~
    ....... | HHHHH~~ *2
    ....... | ######. *6
    ....... *3
    ....... | ####### *7 Cup
    ....... | .~~~~~. *4
    ....... | .s~~~~.
    ....... | .~~~~~.
    ....... | ....~.. *5
    ....... | ...gg..
    .#####. | ...gg..
    .#####. *5
    ....... *4
    .###... *4
    ####### *2
    #####x#
    ####### *5
    ....... *4
    ...###. *3
    ...##x.
    ...###. *2
    .....g.
    .....g. | ####...
    ....... | ####... *9
    ....... | #####.. *5
    ....... | ....#.. *5
    ....... | ...gg..
    .#####. | ...gg..
    .#####. *8
    .#####. *7 C
    .#.#.#. *2
    ...#...
    ....... *3
    .##.... *4
    ....... *2
    S......
    .#..... *2
    ..#.... *2
    .#...#. *3
    .#...g.
    .#...g. | .##....
    .#..... | .##.... *6
    .T..... | .###...
    .##.... | ..##... *6
    .##.... *2
    .##.... | .##.... *2
    ######. | .gg.... *2
    ..####. *8
    .#####.
    ####### *7 C
    ~~~~~~~ *2
    ~~~s~~~
    ~~~~~~~
    ~~~HHHH *2
    ~~~~~~~ *5
    HH~H~~~ *2
    ~~~~~~~ *2
    s~~~~~~
    ~~~~~~~ *2
    gg~~~~~
    gg~~~~~ | ....###
    ....... | ....### *7
    ....... *2
    ....... | ....### *6
    ....... | ....#.. *2
    ....... | ......# *3
    ....... | ....### *2
    ....... | ....#.. *3
    ....... | ..#....
    ....... | ..s....
    ....... | ..#.... *2
    ....... | .####.. *5
    ....... *3
    ....... | .#####. *7 Cup
    ....... | .#HHH#.
    ....... | .#HH##.
    ....... | ..####. *5
    ....... | .##.##. *6
    ....... | .gg.gg.
    .#####. | .gg.gg.
    .#####.
    .......
    .#..... *4
    ##ggg##
    ##ggg## | .#####.
    ....... | .#####.
    ....... | ooooooo
    ....... | ####### *3
    ....... | ooo#ooo
    ....... | ####### *3
    ....... | ####s##
    ....... | #######
    ....... | xxx#xxx
    ....... | ####### *2
    ....... | #xxxxxx
    ....... | ##ggg##
    .###### | ##ggg##
    .###### *4
    .HHH##. *2
    .#####. *4
    ....... *3
    ####### *12`},hourglass:{cruise:29,fair:{sight:1.35,jumpMs:120,supplySlack:0},road:`
    ####### *9
    ######s
    ####### *2
    .#####. *4
    ..ggg..
    ..ggg.. | ..####.
    ....... | ..####.
    ....... | .##.... *4
    ....... | .#####. *2
    ....... | .....#. *4
    ....... | ####### *3
    ....... | HHHH##H *2
    ....... | ####### *4
    ....... | H##HHHH *2
    ....... | .gg....
    ....#.. | .gg....
    ....#.. *7
    ....... *4
    ####### *4
    ..##...
    .#####. *6 C
    .bb.aa. *7
    .##.##.
    .##.#s.
    .##.##. *2
    .gg.gg.
    .gg.gg. | .###...
    ....... | .###... *5
    ....... | .##.##.
    ....... | .aa.bb. *4
    ....... | .#####. *4
    ....... *2
    ....... | .#####. *7 Cup
    ....... | ##HHH##
    ....... | ##HH###
    ....... | ######. *5
    ....... | .....gg
    .##.... | .....gg
    .##.... *8
    #T..... *2
    ##.....
    ##S....
    ##..... *3
    ....... *4
    ..#.... *5
    ..#g...
    ..#g... | ..#####
    ....... | ..##### *7
    ....... | .....#. *4
    ....... *3
    ....... | .....#. *5
    ....... | ...###.
    ....... | .#####. *4
    .#####. | ..ggg..
    .#####. *9 C
    nnn#mmm *3
    ####### *6
    ....... *2
    .....S.
    .......
    ####### *5
    ..r.r.. *4
    ..R.r..
    ..r.r.. *5
    ....r.r *4
    ......r *6
    ....... *4
    ...###. *5
    ....gg.
    ....gg. | ..#....
    ....... | ..#.... *8
    ....... *3
    ....... | ....##. *6
    ....... | .#####. *7 Cup
    ....... | .~~~~~.
    ....... | .~~~~~~ *2
    ....... *4
    ....... | ..~.... *5
    ....... *2
    ....... | ..gg...
    ..####. | ..gg...
    ..####. *6
    ....gg.
    ....gg. | .###...
    ....... | .###... *2
    .......
    ....... | ....S..
    ....... | ...###. *4
    ....##. | .gg....
    ....##.
    ....... *4
    ....### *4
    ....... *4
    .#####. *5
    ####### *12`},"trade-winds":{cruise:29,fair:{sight:1.34,jumpMs:119,supplySlack:.2},road:`
    ####### *12
    .###### *6 windL
    .......
    ####### *2
    TTTTTTT
    ####### *4
    ....... *3
    .#####. *2
    ...#... *3
    ...###. *2
    .....#. *3
    ...###. *2
    ....... *4
    ...##..
    ...##S.
    ....... *4
    ....### *4
    ....... *4
    ..##HH.
    .#####. *2 calm
    .+++++. *2
    .#####. *2
    .#####. *5 C
    .#####. *3 windR
    S######
    .###### *3
    .......
    ..#.... *6
    ....... *4
    .##.... *8
    ....... *3
    ....#.. *7
    .#####. *4
    .ooooo. *2
    .#####S
    .#####. *5
    ..+++.. *2
    .#####. *6 C calm
    .#####. *4 windL
    HHHH##H *2
    ####### *4
    HH##HHH *2
    ####### *4
    HHHH##H *2
    ...##.. *4
    ....... *3
    ...##.. *2
    ...#... *3
    ..####. *2
    ....##. *3
    ....... *4
    .#####. *2
    .......
    .....S.
    .......
    ...##.. *4
    ....... *4
    #######
    .#####. *2
    .+++++. *2
    .#####. *6 C
    .#####. *4 windR
    ..#.... *6
    ....... *2
    .##.... *2
    ...#... *3
    .###... *2
    ....... *4
    ####### *3
    s######
    HHH#HHH *2
    .#####. *3
    .jjjjj.
    ....... *3
    .#####. *4 calm
    .S#....
    ..#....
    .....## *4
    ...#### *2
    ...#... *4
    ####### *2
    ....... *3
    ####### *12`},"high-line":{cruise:30,fair:{sight:1.33,jumpMs:118,supplySlack:.2},road:`
    ####### *10
    .####.. *2
    ...##.. *4
    .####.. *3
    .##.... *4
    ....### *7
    ....... *3
    ..S....
    .......
    .###... *6
    .jj....
    ....... *2
    ....##. *6
    ....TT. *2
    ....##. *7
    ....... *6
    ####### *6
    ####### sentry
    H#HHHHH *2
    ####### *7
    ##x####
    .###### *3
    .###x##
    .###### *3
    ###.h## end
    ####### *4
    +++++++ *2
    ####### *3
    .#####. *7 C
    .#jj##.
    .#####. *3
    .^^^^^. *10
    .#####. *6
    ....... *4
    ..#.... *6
    ....S..
    ....... *3
    ....##. *3
    ....TT. *2
    ....##. *4
    ..+++.. *2
    S#####.
    .#####. *4
    .......
    ..##... *5
    ....... *7
    .##....
    .####.. *2
    .#####. *6
    .#####. *7 C
    jj...jj
    ....... *5
    ......# *13
    .......
    .....#. *6
    ....... *7
    .####.. *2
    ....... *7
    ..##... *4
    #######
    HHHHH## *2
    ######. *4
    H##HHHH *2
    .#####. *4
    .+++++. *2
    .#####. *3
    .####s.
    .#####.
    ####### *3 sentry
    HHHH##H *2
    HHHHHH# *2
    ####### *4
    HHHH#HH *2
    HHHH##H *2
    ####### *4
    .#####. *6 C end
    ....### *6
    ....j#j
    ....... *4
    ###.... *7
    ####+## *5
    ....... *5
    ....##. *4
    ....jj.
    ....... *7
    ####... *6
    ####S..
    .j.....
    ....... *5
    ...###. *2
    ....... *2
    ...###. *4
    ..S###.
    ####### *4
    .#####.
    ....... *3
    ####### *12`},weathervane:{cruise:30,fair:{sight:1.32,jumpMs:117,supplySlack:.2},road:`
    ####### *12
    .#####. *4 windR
    .###... *2
    ooooooo
    ####### *2
    s######
    ####### *2
    xxxxx#x
    ####### *2
    xxx#xxx
    ####### *2
    ....... *4
    ....##. *7
    ...##.. *4 windL
    ....... *4
    ....##. *2
    ....... *4
    ...###. *4
    ...#...
    ..##... *3
    .#####. *2
    .+++++. *2
    .#####.
    .TTTTT. *2
    ..####. *5 calm
    .#####.
    .#####. *5 C
    .r...r. *7 windR
    .r.r.r. *4
    ...r... *7
    .r.r... *3
    .R.r...
    .r..... *5
    ....... *2
    ..##... *6
    .#####. *5 windL
    .#ooo#.
    .#ooo#S
    .#####. *6
    ....... *3
    ....##. *6
    ...+++. *3
    ...###. *4
    .#####. *6 C calm
    HH##HHH *2
    ####### *7 windL
    ....... *4
    ...#### *2
    ...#x##
    ...#### *3
    .....## *6
    ....... *4
    ....##. *2 windR
    .......
    ......S
    ....... *2
    ..###.. *5
    ....... *5
    ..##... *5
    .###...
    ..#.... *5
    .#####. *4 calm
    .#####. *5 scan
    .+++++. *2
    .#####. *6 C
    .#####. *4 windL
    .....#. *5
    ....... *3
    ....##. *2
    .....#. *5
    .#####. *2
    .#..... *5
    ....### *3
    ....### *2 windR
    .#####. *4
    .#s###.
    .#####.
    ....... *3
    ...##.. *5
    ....... *4
    ####### *6
    s######
    ####### *2
    .#####. *4 calm
    .HH#HH. *2
    .#####. *6
    ....... *3
    ####### *12`},needle:{cruise:30,fair:{sight:1.31,jumpMs:116,supplySlack:.2},road:`
    ####### *12
    ..###.. *5
    ....##. *7
    ..####. *2
    ...#... *7
    .###... *3
    .##.... *2
    ....... *3
    .#..... *4
    ....... *2
    #######
    .##HHH. *2
    .#####. *8
    S......
    ...##.. *7
    ....... *2
    ..##... *7
    .#####. *8 C
    ##..... *8
    S##.##.
    .##.##. *2
    ..#.#.. *6
    ..###..
    .S###..
    ..###..
    ...#... *6
    ..+++.. *2
    ...#... *4
    ....... *3
    .S#....
    ..#.... *3
    ....... *4
    ....#.. *5
    .#####. *4
    ####### *7 C
    HH#HHHH
    HH#H#HH *2
    ####### *2
    ooooooo
    ####### *6
    xxx##xx
    #######
    ####s##
    xxxxx##
    ####### *6
    H#HHHHH *2
    ####### *6
    ....... *3
    ..##... *6
    .......
    ....##. *2
    ..##... *3
    ..####. *2
    ....#s.
    ....##. *2
    .......
    ..##... *7
    .#..... *8
    +++.... *2
    ###.... *3
    .#####. *8 C
    ....##. *5
    ....... *4
    ...##.. *7
    .....S.
    ....... *3
    ..##... *2
    ....... *4
    ##..... *4
    ....... *2
    ..###.. *4
    ...#... *2
    ...###. *2
    .....#. *7
    ....##. *2
    ....... *4
    .....## *4
    ....... *4
    ....##. *2
    ....+++ *2
    ####### *8 C
    #HHHHH# *2
    ####### *4
    #####s#
    ####### *2
    HHH#HHH *3
    ####### *3
    ##x####
    ####### *2
    ..#.##. *7
    .....#. *2
    ....... *4
    .....#. *2
    ....... *4
    ..###.. *4
    ....... *3
    ....### *2
    ....#s#
    ....###
    ..###.. *2
    ...#... *5
    ....... *4
    ...#... *6
    .......
    ##..... *6
    .#.....
    ####... *2
    ####### *12`},"storm-crown":{cruise:30,fair:{sight:1.3,jumpMs:115,supplySlack:.2},road:`
    ####### *8
    #####s#
    ####### *3
    .#####. *4 windL
    .....#. *7
    ....... *4
    ....##. *7
    .......
    ..S#...
    ...#... *6
    ...#... *2 windR
    ....... *4
    ..##... *2
    ....... *4
    .....## *2
    ....... *4
    ...##.. *4
    ....... *2
    .#####. *4
    .+++++. *2
    .#####. *7 C calm
    .#...#. *5 windR
    .#...#S
    .#...#. *3
    .##.##. *3
    ....... *3
    ..##... *6
    ...#... *2
    ....... *4
    ...##.. *4
    ....##. *2
    ..###.. *3
    .#####. calm
    S#####.
    .#####. *2
    .#####. *2 scan
    .#x###.
    .#####. *3
    .#HHHH. *2
    .#####. *2 windL
    ..##... *4
    ..##### *2
    .....## *5
    ..####. *2
    ...+++. *2
    .#####. *6 C
    .r...r. *11
    .r.r.r. *4
    ###r### *5
    ###r### *4 windR
    .r.r... *5
    .r..... *6
    ....... *3
    .##.... *2
    HHHH##H *2
    ####### *4
    HH##HHH *2
    ####### *4
    HHHHH## *2
    .#####. *4
    .#####. *4 calm
    .+++++. *2
    .#####. *6 C
    ####### *4 sentry windL
    ....... *3
    ...###. *5
    ####### *2
    .##h##. end
    ....... *2
    ....### *2
    .##.... *4
    .####.. *2
    ...##.. *4
    .#####. *2
    .###x#S windR
    .#####. *4
    ....... *4
    .###... *2
    TTTTTTT
    ####### *3
    .......
    .S.....
    ....... *2
    .###... *8
    .#####. *4 calm
    .+++++. *2
    .#####. *6 C
    ...#### *5 windL
    ......# *2
    ....... *4
    #######
    ####s##
    ####### *2
    HHHHHH# *2
    .....#. *4
    ....##. *3
    .......
    ...#... *8 windR
    ....... *4
    ..####. *9
    .#####. *3
    .oo#oo. *2
    .#####. *6 calm
    ....... *3
    ####### *12`},"long-night":{cruise:31,fair:{sight:1.29,jumpMs:114,supplySlack:.2},road:`
    ####### *10
    #####s#
    ####### *9
    ....... *2
    ......S
    .......
    ..##... *5
    ...##.. *2
    ...###.
    ....##. *5
    ####### *2
    HHHHHH# *2
    ####### *5
    HH#HHHH *2
    #######
    ~~~~~~~ *3
    HHHHH~~ *2
    ooooooo
    ~~~~~~~ *6
    #xxx~xx
    ~~~~~~~ *2
    ~xxxxxx
    ~~~~~~~ *3
    .#####. *7 C
    .bb.aa. *5
    .###### *7
    .>>>>>. *4
    .###### *2
    HH##HHH *2
    #s#####
    #######
    HH##HHH *2
    ####### *4
    ##HHHHH *2
    ####### *2
    HH##HHH *2
    .#####. *2
    .##x##.
    S#####.
    .#####. *2
    ....... *4
    .#####. *4
    .+++++. *2
    .s####.
    .#####. *4
    ....#.. *2 scan
    ..##... *4
    ..##### *2
    .....## *4
    ....#.. *2
    ....#.. *2 scan2
    .+++++. *2
    .#####. *7 C
    ##mmmmm *2
    ####### *4
    nnnnn## *2
    .#####. *5
    .#####. *20 sentry
    #####.h end
    .......
    .ooooo.
    .koooo.
    .ooooo.
    .oHoo#.
    ####### *5
    ....... *4
    ....##. *2
    ...S##.
    ....##. *3
    .~~~~~. *5
    ...~~~. *3
    ....... *4
    ~~~~~~~ *5
    .~~~~~. *3
    ....~~. *4
    ....... *2
    .~~~... *6
    .+++++. *2
    .#####. *7 C
    ....jj.
    ....... *4
    ####... *4
    ##x#...
    ####... *2
    ###jj##
    ####### *2
    ....... *3
    ##s####
    ####### *3
    HHHH#HH *2
    ####### *4
    HHH##HH *2
    .###### *5
    .###s##
    aa...bb *4
    ..##### *6
    .+++++. *2
    .#####. *7 C
    .....#. *3
    oookooo
    ####### *2
    ooooooo
    ####### *6
    #xxxxxx
    ####### *2
    xxx#xxx
    .....#. *2
    ....TT. *2
    .#####. *2
    S#####.
    +++++++ *2
    ####### *6 sentry sentry2
    #HHHH#H *2
    ####### *8
    ###W### end
    ####### *6
    mmnn#mm *2
    ####### *7
    ....... *4
    ..###.. *6
    .bb.aa. *4
    .#####. *6
    ....... *4
    ####### *12`},"dead-fleet":{cruise:31,fair:{sight:1.28,jumpMs:113,supplySlack:.2},road:`
    ####### *12
    .x###x.
    .#####. *6
    .##x##.
    ####### *3
    s######
    ####### *3
    ....... *4
    ....##. *2
    ....... *4
    ....#.. *2
    ....... *4
    ####### *4
    HHHHH## *2
    .#####. *5
    HHH#HHH *2
    ####### *5
    #x###x#
    .###### *6 sentry
    HHHHHH# *3
    ####### *4
    .##h##. end
    .+++++. *2
    .#####. *6 C
    .##.##. *2 forkR
    ..#.##S
    ..#.##. *4
    .##.#x.
    ....##. *3
    ..#.##. *3
    ....##. *2
    ....##S
    ....##. *2
    ..#..#. *6
    .#.....
    ..#..#. *6
    .##.H#. *2
    #...##. *5
    ###.##S
    ###.##.
    HH#.##. *2
    ###.#x.
    ###.#.. *3
    #HH.#.. *2
    ####### *6 join
    ....... *4
    ######. *3
    .+++++. *2
    .#####. *7 C
    ..#x#..
    ..##... *2
    ....... *4
    ..#.... *2
    ....... *4
    .##.... *4
    ....... *4
    .#...#.
    .#...x.
    .#...#. *4
    .#...s.
    .#...#.
    ....... *4
    ...##.. *4
    ..###..
    ....#.. *2
    ....... *4
    ####### *4
    HH##HHH *2
    .#####. *5
    .#x#x#.
    .+++++. *2
    .#####. *6 C
    ####### *21 sentry sentry2
    ...W... end
    ####### *4
    s######
    #######
    ....... *2
    ####### *5
    ....... *4
    .###... *2
    ....... *4
    ....### *4
    .#..... *2
    .......
    ......S
    .......
    ..##... *12
    ....... *2
    .#####. *8
    mmnn#mm *2
    ####### *5
    ....... *3
    ####### *12`},"shadow-run":{cruise:31,fair:{sight:1.27,jumpMs:112,supplySlack:0},road:`
    ####### *8
    .###### *6
    .###### hunt
    ##HHHHH *2
    ####### *4
    HHHH##H *2
    ####### *4
    H##HHHH *2
    ####### *2
    ....... *4
    .#####. *2
    ....... *3
    ....S..
    .##.... *5
    ..####. *4
    HHHH###
    HHHH##s
    ####### *6
    ....... *3
    ..###.. *7
    .>>>>>. *2
    .####.. *6
    ....... *4
    .#####. *8 C
    ....##. *2
    ooooooo
    ####### *5
    xxx#sxx
    ####### *2
    xxxxx##
    ..#.... *3
    ..#.... *5 scan
    .#####. *4
    ####### *12 sentry
    .#####. *2 end
    .......
    .....S.
    .......
    ....##. *4
    ....#.. *2
    ##..... *4
    ###.... *2
    .##.... *2
    ....... *3
    ..#.... *7
    .#####. *4 lost
    .##h##.
    .#####. *7 C hunt
    .r...r. *5
    .r...r. *4 scan
    .r.r.r.
    .r.R.r.
    .r.r.r. *2
    ###r### *3
    ###r#x#
    ###r### *2
    HHHr##H *2 scan2
    ###r### *3
    ...r.r. *4
    .....r. *6
    ....... *2
    ....#.. *4
    .####.. *2
    S####..
    .####.. *2
    .bb.aa. *6
    .#####. *8
    ....... *2
    .#####. *8 C
    HH##HHH *2
    .###### *4
    .......
    S......
    ....... *2
    ####### *5
    HH##HHH *2
    ####### *4
    ....... *2
    ..S....
    .......
    ....##. *2
    ..#.... *4
    .####.. *2
    ...##.. *2
    ..##... *4
    ###s...
    ####...
    ##..... *4
    ###.... *3
    ....... *4
    .##.... *4
    ....... *4
    .#####.
    ####### *3 sentry
    ....... *4
    .###... *4
    ....... *4 end
    .#####. *7 lost
    ####### *12`},"last-span":{cruise:32,fair:{sight:1.26,jumpMs:111,supplySlack:.2},road:`
    ####### *10
    ....... *3
    ...#... *2
    H##HHHH *2
    ####### *4
    HHH##HH *2
    ####### *2
    HHHH### *2
    ####### *4
    ##s####
    #######
    ....... *3
    ....##. *2
    HHH##HH *2
    ####### *5
    ##HHHHH *2
    ..#.... *7
    .TTTTT. *2
    .#####. *6
    ....... *4
    .#####. *8 C
    .##.##.
    .s#.##.
    .##.##.
    .r...r. *6
    .r.r.r. *4
    ###r### *5 scan
    ###r### *6 scan2
    s##r##r
    ###r##r *3
    ......r *11
    ....... *5
    .....## *5
    ....... *4
    ...##.. *5
    ...++.. *2
    ...##.. *2
    .#####. *8 C
    ###.### *2 forkR
    ooo.###
    ###.### *5
    xx#.###
    ###.### *2
    #xx.###
    ###.##. *3
    #HH.##. *2
    ###.TTT *2
    ###.### *5
    HH#.H#. *2
    ###.##. *7
    ....... *3
    ###.### *6
    .##..#. *12
    .#####. *5 join
    .+++++. *2
    .#####. *7 C
    .bb.aa. *7
    .#####. *3
    ....... *4
    .#####. *5
    nnn#mmm *2
    #######
    #####s#
    ####### *3
    ....... *4
    ..##... *5
    ...g...
    ...g... | #######
    ....... | ####### *9
    ....... *3
    ....... | ....##. *2
    ....... | ..#.... *5
    ....... | ..##### *2
    ....... | ......# *5
    ....... | .###... *3
    .#####. | #ggg###
    .#####. *4
    S#####.
    .#####. *2
    ....... *3
    .#...#. *7
    .+++++. *2
    .#####. *8 C
    .....#. *5
    ...#### *2
    ...#... *6
    .......
    .S.....
    ....... *2
    ...#... *4
    ..##... *2
    ....... *4
    ..#.... *4
    ....... *4
    ....#.. *5
    ..####. *2
    ooooooo
    ####### *6
    xxxx#xx
    ####### *2
    #xxxxxx
    .......
    ####### *4
    +++++++ *2
    ####### *7 C
    ####### *3 sentry sentry2
    ...#... *3
    .###... *2
    .#..... *3
    ####### *5
    .##h##. *2 end
    ....... *3
    .#####. *5
    s~~~~~~
    ~~~~~~~ *3
    ~~~HHHH *2
    ~~~~~~~ *7
    HHH~~~~ *2
    ~~~~~~~
    ~~s~~~~
    ~~~~~~~ *5
    ....... *4
    ..###.. *3
    ...#... *4
    ...r... *6
    ...r.r. *5
    .....r. *7
    ....... *4
    ####### *16`},warden:{cruise:32,fair:{sight:1.25,jumpMs:110,supplySlack:.2},road:`
    ####### *8
    ######. *4
    #s####.
    ######.
    ######. *3 hunt
    ....... *4
    .....#. *2
    .......
    ....#.. *4
    ####### *5
    xx#xxxx
    ####### *3
    ....##. *5
    ....... *4
    ..##... *5
    .#####. *4
    ####### *2 sentry
    ooooooo
    ####### *4
    s######
    ####### *5
    .TTTTT. *2 end
    .#####. *7
    ....... *5
    .+++++. *2
    .#####. *8 C
    .r...r. *4
    .R...r.
    .r...r. *5 scan
    .r.r.r. *4
    .##r###
    .##R###
    .##r### *3
    .##r### *7 scan2
    ...r..r *4
    ......r *5
    ....... *5
    .....## *5
    ....##. *2 windL
    ..#.... *5
    ..####. *2
    .....#. *5
    .......
    ..#.... *4
    ...##.. *4
    .#####. *4 calm lost
    .+++++. *2
    .#####. *8 C
    ..ggg..
    ..ggg.. | ...###.
    ....... | ...###.
    ....... | ooooooo
    ....... | ####### *3
    ....... | ####s##
    ....... | #######
    ....... | xx#xxxx
    ....... | #######
    ....... *5
    ....... | ####### *3
    ....... | ######s
    ....... | ####### *2
    ....... | HHH##HH *2
    ....... | .##....
    ....... | .gg....
    ....### | .gg.... *2
    TTTTTTT
    ####### *4
    ....... *2
    .#####. *3
    .bb.aa. *4
    .#####. *2
    H##HHHH *3
    ####### *2
    ..##... *4
    ####... *2
    ##..... *5
    #######
    ##HHHHH *2
    ####### *6
    HHHH##H *2
    .+++++. *2
    .#####. *8 C hunt
    ~~~~~~~
    ~~~#~~~
    ~~~~~~~ *3
    ~~HHHHH *2
    ~~~~~~~ *3
    ~~~~~~s
    ~~~~~~~
    ~~~~~#~
    ~~~~~~~
    H~HHH~~ *2
    ~~~~~~~ *6
    ....... *3
    ####### *8
    ...#... *6 windR
    ....... *3
    ...##.. *6
    ####### *4 calm
    ####### *2 sentry sentry2
    ....... *4
    .....#. *4
    ....... *3
    ####### *2
    .##h##. *2 end
    ....... *4
    .+++++. *2
    .#####. *8 C
    nnn#mmm *2
    ####### *7
    ....... *2
    .#...#. *8
    .#...## *2
    S#...##
    .#...## *3
    ....... *3
    ...##.. *6
    .......
    .....#. *5
    .....#. *4 windL
    ....... *4
    ...###. *7
    .#####. *4 calm
    ####### *13 sentry
    HHH##HH *2 end
    .###### *7
    ....... *2
    .....S.
    .......
    ..###.. *4
    ...#... *4
    ...r... *5 scan
    ...r... *3 scan2
    ...r.r. *4
    .....r. *6
    ....... *3
    .#####. *5 lost
    ####### *16`},corkscrew:{cruise:24,fair:{sight:1.52,jumpMs:137,supplySlack:.2},road:`
    ####### *12
    .....## *6
    ..####.
    ..###.. *6
    ####... *9
    ....... *3
    ...###. *2
    .#..... *4
    .####.. *2
    ....#.. *4
    ....... *2
    .###S..
    .###... *2
    .##x...
    .###... *3
    ....... *2
    ####### *7 C
    HHHHH## *2
    ####### *2
    HHHHH#H *2
    ####### *4
    HH#HHHH *2
    ####### *2
    .+++++. *3
    ...##.. *2
    .S.....
    ....... *2
    ...###. *3
    ....>.. *5
    ..####. *2
    ....... *3
    ...##.. *3
    ..S....
    ....... *2
    ....### *3
    ####### *2
    ####### *7 C
    .ooooo. *2
    .oHHHo. *3
    .ooooo.
    .#####.
    .#s###.
    .#####. *4
    .....## *6
    ...###. *2
    ...#... *6
    .......
    .....S.
    .###...
    ###.... *6
    .+++++. *2
    ####### *7 C
    HHHH##H *2
    #####.. *5
    #x####.
    ######.
    s#####.
    ###.... *3
    .###### *2
    ....... *3
    .#..... *3
    ....... *2
    ..###.. *4
    .......
    .S.....
    .......
    ####### *4
    ..###.. *4
    .......
    ####### *14`},crossfire:{cruise:26,fair:{sight:1.44,jumpMs:129,supplySlack:.2},road:`
    ####### *8
    ######. *2
    #s####. sentry
    ######. *8
    ooooooo
    #######
    oo#oooo
    ####### *2
    HH##HHH *2
    #######
    s######
    ####### *2
    ##HHHHH *2
    #######
    #.....h end
    ##..... *3
    ....... *3
    .###### *3
    ....... *4
    ...###. *3
    ....... *4
    ...##.. *3
    .......
    ######. *2
    .+++++. *2
    .#####. *6 C
    .#####. *2 scan
    .####.. *5
    S##.##. scan2
    .##.##.
    ....##. *4
    ######. *2
    ##..... *4
    ####### *3
    xxxxxx#
    ####### *2
    ######x
    ####### *4
    ####### sentry sentry2
    ....... *2
    ..###.. *4
    ....... *3
    ####### *3
    HH#HHHH *2
    ####### *6
    ....... *3
    .###... *3
    ..#h#.. end
    .......
    .....S.
    .......
    ####### *5
    +++++++ *2
    ####### *7 C
    x#x#x#x
    ####### *3
    #####s#
    #######
    HH#xHHH *2
    .#####. *5
    ######x
    ####### *5
    ####### *4 sentry sentry2
    .......
    ....S..
    ....... *2
    .#..... *2
    ##..... *3
    #####.. *2
    ...#... *3
    ####### *4
    ...W... end
    ....... *2
    ####### *4
    .+++++. *2
    .#####. *6 C
    ....##. *2 scan
    ...###. *4
    ...###. *5 scan2
    ...###S
    ..####. *2
    ##..... *2
    ....... *4
    .##.... *3
    ....##. *2
    ....#s.
    ..####. *2
    ..##... *3
    .####..
    ....... *4
    #######
    ####s##
    #######
    HH#HHHH *2
    .#####. *5
    ####### *14`},featherfall:{cruise:28,fair:{sight:1.38,jumpMs:123,supplySlack:.2},road:`
    ####### *14
    ....... *4
    .....#. *9
    ....... *4
    .##.... *2
    ooooooo
    ####### *5
    xx##xxx
    ####### *2
    HHH##HH *2
    ####### *2
    ##s####
    HHHHH## *2
    ....#.. *2
    ...+++. *2
    .#####. *6 C
    ..jjj..
    ....... *8
    .#...## *3
    ....#.. *3
    #####.. *2
    ##..... *5
    ....... *3
    .S.....
    ....... *4
    ...#... *3
    ....... *5
    ....S..
    .......
    #...... *2
    .#..... *3
    .####.. *2
    ....#.. *3
    ....... *3
    ..+++.. *2
    .#####. *8 C
    .TTTTT. *2
    .#####. *5
    ....##. *4
    ....... *7
    .##.... *7
    ....... *6
    ...#... *7
    ....... *2
    ......S
    ....... *3
    ....### *9
    ....+++ *2
    .#####. *8 C
    ...j...
    ....... *2
    ...S...
    ....... *5
    ####... *7
    .j..... *2
    ....... *6
    ...#### *6
    ...#HHH *2
    ######S
    ######. *3
    .......
    ..#.... *3
    ....... *7
    ##..... *4
    .......
    ####### *16`}},uy=[{id:`dawn`,roads:[`first-light`,`stone-garden`,`solar-current`,`crossroads`,`sun-gate`],name:{en:`Dawn Reach`,tr:`Şafak Kıyısı`},story:{en:`The Span once joined every world. Then its far end went dark, and nobody who left to look came back. You leave at first light.`,tr:`Köprü bir zamanlar bütün dünyaları birbirine bağlardı. Sonra öbür ucu karardı, bakmaya giden kimse dönmedi. Sen gün ağarırken yola çıkıyorsun.`}},{id:`frost`,roads:[`glass-river`,`iron-line`,`low-bridge`,`black-ice`,`frost-express`],name:{en:`Frostline`,tr:`Buz Hattı`},story:{en:`Out here the old freight rails still carry you, though the ice has taken the stations. Someone has cut the signal wires, and not long ago.`,tr:`Buz istasyonları yutmuş ama eski yük rayları hâlâ taşıyor. Biri sinyal tellerini kesmiş; hem de kısa süre önce.`}},{id:`works`,roads:[`heartbeat`,`counterweight`,`foundry`,`switchyard`,`great-engine`],name:{en:`The Works`,tr:`Atölyeler`},story:{en:`The machines that built the Span are running again, all on one beat. They are not building. They are taking it apart.`,tr:`Köprüyü kuran makineler yeniden çalışıyor, hepsi aynı vuruşta. Ama kurmuyorlar. Söküyorlar.`}},{id:`mirror`,roads:[`other-side`,`mirror-lake`,`undertow`,`two-skies`,`hourglass`],name:{en:`Mirror Deep`,tr:`Ayna Derinliği`},story:{en:`Where pieces of the Span were torn out, down is no longer down. In the reflection you see it for the first time: a ship as long as a city.`,tr:`Köprüden parça sökülen yerlerde aşağısı artık aşağı değil. Onu ilk kez yansımada görüyorsun: bir şehir uzunluğunda bir gemi.`}},{id:`gale`,roads:[`trade-winds`,`high-line`,`weathervane`,`needle`,`storm-crown`],name:{en:`The Gale`,tr:`Fırtına Kuşağı`},story:{en:`It is called the Warden, and it was made to guard the Span. It decided that the safest road is one nobody can use. The wind here is its wake.`,tr:`Adı Bekçi; Köprüyü korumak için yapılmış. En güvenli yolun kimsenin kullanamadığı yol olduğuna karar vermiş. Buradaki rüzgâr onun ardında bıraktığı iz.`}},{id:`end`,roads:[`long-night`,`dead-fleet`,`shadow-run`,`last-span`,`warden`],name:{en:`The Far End`,tr:`Uzak Uç`},story:{en:`Here lie the ships that came before you. The Warden has seen you now. It cannot turn as fast as you can fly.`,tr:`Senden önce gelen gemiler burada yatıyor. Bekçi artık seni gördü. Ama senin uçtuğun kadar hızlı dönemiyor.`}}],dy={en:`The Warden falls behind and the lamps of the far end come on, one after another, all the way back to the first road. Someone else will leave at first light tomorrow.`,tr:`Bekçi geride kalıyor ve uzak ucun lambaları birer birer yanıyor, ta ilk yola kadar. Yarın gün ağarırken bir başkası yola çıkacak.`},fy=[{id:`first-light`,bends:[{from:22,to:62,turn:24},{from:76,to:126,turn:-28,climb:5}],name:{en:`First Light`,tr:`İlk Işık`},blurb:{en:`Steer, jump, settle in.`,tr:`Yönlen, zıpla, alış.`},cruise:15,max:19,gravity:22,fuelSeconds:1/0,oxygenSeconds:1/0,fair:{sight:3,jumpMs:450,supplySlack:0},edges:!0,hints:[{row:0,keys:`steer`,text:{en:`Steer`,tr:`Yönlen`}},{row:15,keys:`jump`,text:{en:`Jump`,tr:`Zıpla`}},{row:28,text:{en:`Collect every spark for a star.`,tr:`Bütün kıvılcımları topla, yıldız kazan.`}},{row:44,keys:`glide`,text:{en:`Hold to glide further`,tr:`Basılı tut: uzağa süzül`}},{row:82,keys:`pace`,text:{en:`Faster or slower`,tr:`Hızlan veya yavaşla`}}],road:`
    ####### *8
    .#####. *3
    .#s###.
    .#####. *7
    ...S...
    .#####. *7
    ..####. *4
    ..###s.
    ..####. *2
    ..###.. *5
    .......
    .#####. *8 C
    ...S...
    .#####. *5
    .s####.
    .#####. *4
    .......
    ..###.. *7
    ###.... *5
    .......
    .S.....
    ###.... *7
    #####.. *6 C
    .......
    #####.. *4
    ..##### *5
    ..###s#
    ..##### *4
    .......
    ..##### *7
    .####.. *6 C
    .......
    .###... *6
    .####.. *4
    .......
    ..####. *6
    ####### *12`},{id:`stone-garden`,bends:[{from:20,to:70,turn:-28,roll:-10},{from:88,to:145,turn:30,roll:14}],name:{en:`Stone Garden`,tr:`Taş Bahçesi`},blurb:{en:`Hop onto low stones, go around tall ones.`,tr:`Alçak taşın üstüne çık, yükseğin çevresinden dolaş.`},cruise:17,max:22,gravity:22,fuelSeconds:30,oxygenSeconds:34,fair:{sight:2.4,jumpMs:300,supplySlack:.5},hints:[{row:2,text:{en:`Go around tall stones.`,tr:`Yüksek taşların çevresinden dolaş.`}},{row:32,text:{en:`You can jump onto low stones.`,tr:`Alçak taşların üstüne zıplayabilirsin.`}},{row:74,text:{en:`Green tiles refill your supplies.`,tr:`Yeşil zemin ikmali doldurur.`}}],road:`
    ####### *12
    ##HHH## *2
    s#####s
    ####### *6
    HHHH### *2
    ####### *7
    s##HHHH *2
    ####### *6
    .#####. *6 C
    .ooooo. *2
    .koooo.
    .ooooo.
    .#####. *7
    .......
    .S.....
    .#####. *6
    .##HHH. *2
    .#####. *7
    .HHH##. *2
    .#####. *5
    ..+++.. *2
    ..###.. *6
    .#####. *6 C
    .##k##. *2
    .#####. *6
    .ooHoo. *2
    .ooooo. *3
    .#####. *7
    .......
    .....S.
    .#####. *6
    .+++++. *2
    .#####. *3
    ##...## *4
    ##.S.##
    ##...## *5
    ####### *7 C
    ###HHHH *2
    ####### *7
    HHHH### *2
    s######
    ####### *6
    HH###HH *2
    ####### *4
    ....... *2
    .#####. *7
    .##HHH. *2
    .#####. *5
    .......
    ####### *12`},{id:`solar-current`,bends:[{from:16,to:62,turn:28,roll:20},{from:80,to:130,turn:-30,roll:-36,climb:6}],name:{en:`Solar Current`,tr:`Güneş Akıntısı`},blurb:{en:`Boost strips, brakes and hanging roofs.`,tr:`Hız şeritleri, frenler ve asılı çatılar.`},cruise:18,max:24,gravity:22,fuelSeconds:28,oxygenSeconds:32,fair:{sight:2.3,jumpMs:250,supplySlack:.5},hints:[{row:2,text:{en:`Orange strips boost you across long gaps.`,tr:`Turuncu şerit hızlandırır: uzun boşlukları geçirir.`}},{row:45,text:{en:`Blue strips brake. Keep off them before a gap.`,tr:`Mavi şerit frenler. Boşluktan önce üstüne basma.`}},{row:88,text:{en:`Pass under the roof; no need to jump.`,tr:`Çatının altından geç; zıplamana gerek yok.`}}],road:`
    ####### *12
    .>>>>>. *3
    .#####. *3
    .S.....
    ....... *2
    .#####. *8
    .###... *5
    ...###. *6
    .s###..
    .###... *4
    .#####. *8 C
    .<<#<<. *3
    .#####.
    ....... *2
    .#####. *7
    ####... *5
    .......
    ....### *6
    ....##s
    ...#### *4
    ..+++.. *2
    .#####. *7 C
    .^^^^^. *4
    .##^^^. *3
    .#####. *6
    .>>>... *2
    .####.. *3
    .......
    ..S....
    .......
    .#####. *8
    .+++... *2
    .#####. *5
    ####### *6 C
    HH###HH *2
    ####### *5
    ###HHHH *2
    ####### *5
    .......
    ..###.. *5
    .......
    ..S....
    .#####. *5
    .oooo.. *3
    .okoo..
    .#####. *7
    .>>>>>. *2
    .#####. *2
    ....... *4
    ####### *14`},{id:`crossroads`,bends:[{from:66,to:100,turn:26,roll:20},{from:150,to:190,turn:-24,roll:-16}],name:{en:`Crossroads`,tr:`Yol Ayrımı`},blurb:{en:`The road splits. Safe side or sparks?`,tr:`Yol ikiye ayrılıyor. Güvenli kol mu, kıvılcımlar mı?`},cruise:20,max:26,gravity:22,fuelSeconds:1/0,oxygenSeconds:1/0,fair:{sight:2.2,jumpMs:220,supplySlack:0},hints:[{row:1,text:{en:`The road splits ahead. The diamond marks the harder arm, with the sparks.`,tr:`Yol ileride çatallanıyor. Elmas, kıvılcımlı ve zor kolu gösterir.`}}],road:`
    ####### *14
    ###.### *9 forkR
    ###.#s#
    ##H.### *2
    ###.### *5
    H##.HH# *2
    ###.### *5
    #HH.#HH *2
    ###.### *5
    .......
    ###.### *6
    .##.... *2
    .##..S.
    ##..### *7
    ####### *5 join
    ....... *2
    ####### *7 C
    ##HHHHH *2
    ####### *7
    HHHH### *2
    ####### *6
    ###.### *8 forkL
    #HH.##H *2
    ###.### *6
    HH#.H## *2
    ##s.###
    ###.### *5
    ....... *2
    .#..##. *6
    .S.....
    .#...## *6
    ###.### *5
    ####### *5 join
    .#####. *7 C
    .##.... *5
    ....... *3
    ....##. *6
    ....... *3
    .##.... *5
    .#####. *5
    HHHH#HH *2
    .#####. *7
    .ooooo. *2
    .#####. *3
    .....#. *6
    .#####. *6
    ####### *7 C
    ###.### *8 forkR
    .......
    ###.##. *5
    .##..#. *3
    .##..s.
    .##.##. *3
    H##.### *2
    ###.### *5
    #HH.### *2
    ###.### *4
    ###.... *2
    ##.....
    ##..### *6
    ####### *5 join
    .......
    .#...#. *5
    ....... *2
    ####### *14`},{id:`sun-gate`,bends:[{from:20,to:80,turn:34},{from:95,to:160,turn:-36,roll:30},{from:175,to:235,turn:30,climb:10}],name:{en:`Sun Gate`,tr:`Güneş Kapısı`},blurb:{en:`Everything the first roads taught, in one flight.`,tr:`İlk yolların öğrettiği her şey, tek uçuşta.`},cruise:20,max:26,gravity:22,fuelSeconds:28,oxygenSeconds:32,fair:{sight:2.1,jumpMs:200,supplySlack:.4},hints:[],road:`
    ####### *10
    .##o##. *2
    .#####. *6
    ....... *2
    .##.... *5
    .##s...
    .##.... *3
    ....... *2
    ....##. *6
    .#####. *4
    .HHH##. *2
    .#####. *6
    ..+++.. *2
    .#####. *6 C
    .##.##. *10 forkL
    .#..##. *4
    .S..##.
    .#..##. *5
    .##.##. *4
    .#H.##. *2
    .##.H#. *2
    .##.##. *6
    .#####. join
    .#####S
    .#####. *2
    ....... *3
    ..###.. *6
    .>>>>>. *2
    .#####. *6
    ....... *3
    .#####. *8 C
    ..+++.. *2
    ..###.. *4
    ...##.. *6
    ....... *3
    .##.... *6
    .#ooo#. *2
    .#####. *6
    ##HHH## *2
    ####### *7
    ....... *2
    .##.##. *12 forkR
    .#H.o#. *2
    .##.#s.
    .##.##. *6
    .##.... *3
    .##.##. *6
    .#####. *5 join
    .#####. *6 C
    .+++++. *2
    .#####. *3
    ..jjj..
    ....... *2
    .....S.
    ....... *2
    .###### *9
    #HHHHH# *2
    ####### *6
    ....... *2
    ..#s#..
    ..####. *6
    ....... *3
    ####### *12`},{id:`glass-river`,bends:[{from:12,to:70,turn:-36,roll:-24},{from:84,to:190,turn:50,roll:50}],name:{en:`Glass River`,tr:`Cam Nehir`},blurb:{en:`Slippery glass: turn early, let go early.`,tr:`Kaygan cam: erken dön, erken bırak.`},cruise:18,max:24,gravity:22,fuelSeconds:28,oxygenSeconds:32,fair:{sight:2.2,jumpMs:220,supplySlack:.45},hints:[{row:4,text:{en:`Glass is slippery: the ship turns late.`,tr:`Cam kaygandır: gemi yönünü geç değiştirir.`}},{row:48,text:{en:`Straighten up before you jump.`,tr:`Zıplamadan önce gemiyi düzelt.`}},{row:70,text:{en:`Mines: go around, or land on top to bounce.`,tr:`Mayına çarpma: ya dolaş ya da üstüne atla.`}}],road:`
    ####### *10
    ~~~~~~~ *5
    ~~~HHHH *2
    ~s~~~~~
    ~~~~~~~ *6
    HHHH~~~ *2
    ~~~~~~~ *4
    ####### *3
    .~~~... *6
    ...~~~. *7
    .#####. *7 C
    .......
    .~~~~~. *8
    ....~s.
    ....~~. *3
    .~~~~~. *5
    ..+++.. *2
    .#####. *3
    .#x#x#.
    .#####. *6
    ~~~~~~~ *4
    ~HHHHH~ *2
    s~~~~~~
    ~~~~~~~ *5
    .......
    .~~~~~. *4
    .#####. *6 C
    .x#x#x.
    .#####. *5
    .~~.... *7
    .......
    ....S..
    ....~~. *8
    .+++++. *2
    .#####. *3
    .~~.... *6
    ....... *2
    ...~~~. *7
    .x##h#.
    .#####. *7 C
    ~~~~~~~ *3
    ~~oooo~ *3
    ~~ookoo
    ~~~~~~~ *6
    H~HHHHH *2
    ~~~~~~~ *7
    ..+++.. *2
    .#####. *4
    ..S....
    .......
    .#####. *6 C
    ~~~~~~~ *4
    ~HHHHH~ *3
    ~~~~~~~ *6
    HHHHH~H *2
    ~~~~~~~ *6
    ~~HHHHH *2
    ~s~~~~~
    ~~~~~~~ *4
    .~~~~~. *3
    ....... *2
    .#####. *6
    ####### *10`},{id:`iron-line`,bends:[{from:20,to:90,turn:30,climb:8},{from:110,to:200,turn:-44,roll:40}],name:{en:`Iron Line`,tr:`Demir Hat`},blurb:{en:`Ride the rails. Hop before they end.`,tr:`Raylara bin. Bitmeden öbürüne atla.`},cruise:21,max:27,gravity:22,fuelSeconds:1/0,oxygenSeconds:1/0,fair:{sight:2,jumpMs:220,supplySlack:0},hints:[{row:6,text:{en:`A rail holds the ship. You cannot fall off, only jump off.`,tr:`Ray gemiyi tutar. Düşmezsin, yalnızca zıplayarak ayrılırsın.`}},{row:34,text:{en:`Jump and steer to hop to the next rail. On the beat it builds flow.`,tr:`Zıplarken yönlen: yandaki raya geçersin. Tam vuruşta akış kazanırsın.`}}],road:`
    ####### *10
    .##r##. *6
    ...r... *8
    ..###.. *7
    ..#r#.. *4
    ...r... *4
    ...r.r. *7
    .....r. *4
    .....R.
    .....r. *3
    ...r.r. *6
    ...r... *4
    ..###.. *5
    .#####. *8 C
    .r...r. *7
    .r..... *5
    .R.....
    .r.r... *4
    ...r... *5
    ...r.r. *4
    .....r. *4
    .....R.
    ....... *3
    .....r. *5
    ...##.. *4
    ..###.. *4
    ....... *3
    .#####. *7 C
    .##r##. *3
    ...r... *7
    ....... *2
    ...r... *8
    ...S...
    .......
    ...r... *5
    .r.r... *5
    .r..... *5
    ....... *3
    .#####. *8
    .HHH#HH *2
    .#####. *6 C
    r#####r *4
    r.....r *6
    r.r...r *4
    ..r...r *2
    ..r.r.. *5
    ..R.r..
    ....r.. *3
    ..r.r.. *6
    ..r.... *4
    ..R....
    ..r.... *2
    ....... *2
    .##.... *6
    ....... *2
    ....##. *6
    .#####. *7 C
    ...r... *5
    ...r.r. *4
    .....r. *3
    ....... *3
    .....r. *5
    ...r.r. *4
    ...r... *3
    .r.r... *5
    .r..... *3
    .R.....
    ....... *2
    ###.... *6
    ####### *12`},{id:`low-bridge`,bends:[{from:14,to:80,turn:34,roll:24},{from:90,to:160,turn:-40,climb:6},{from:170,to:240,turn:36,roll:-40}],name:{en:`Low Bridge`,tr:`Alçak Köprü`},blurb:{en:`Bars hang over the road. Sometimes you must not jump.`,tr:`Yolun üstünde kirişler asılı. Bazen zıplamaman gerekir.`},cruise:20,max:26,gravity:22,fuelSeconds:30,oxygenSeconds:34,fair:{sight:2,jumpMs:200,supplySlack:.4},hints:[{row:3,text:{en:`Roll under the bars. Hitting one in the air breaks the ship.`,tr:`Kirişlerin altından zıplamadan geç. Havadayken çarparsan gemi dağılır.`}},{row:30,text:{en:`Land first, then roll under.`,tr:`Önce yere in, sonra altından geç.`}}],road:`
    ####### *12
    TTTTTTT
    ####### *5
    TTTTHHH *2
    ####### *6
    ....... *2
    .#####. *6
    .TTTTT. *2
    .#####. *6
    .......
    .s.....
    .##.... *5
    .TT.... *2
    .##.... *6
    .......
    ...##.. *5
    ..###.. *2
    .#####. *7 C
    .TTTTT. *2
    .#####. *6
    ....... *2
    .#####. *5
    .TTHTT. *2
    .#####. *5
    .oTTTo. *2
    .o###o. *2
    .kTTTo.
    .#####. *6
    .+++++. *2
    .TTTTT. *2
    .#####. *6
    ..S....
    .......
    .#####. *6
    ####### *6 C
    ###TTHH *2
    ####### *5
    HHTT### *2
    ####### *4
    ....... *3
    ..###.. *4
    ..TTT.. *2
    ..###.. *6
    ....... *2
    .##.... *5
    .TTT... *2
    .###s..
    .####.. *3
    .#+++#. *2
    .#####. *7 C
    .oooo.. *2
    .oook..
    .#####. *3
    .......
    .#####. *5
    .TTTTT. *2
    .#####. *5
    .....#. *5
    .....T.
    .....#. *6
    ....... *2
    .##.... *5
    .TT....
    .##s...
    .####.. *4
    .+++++. *2
    .#####. *6 C
    .TT.TT. *3
    .##.##. *5
    .#...#. *5
    ....... *2
    ...#... *4
    ...T... *2
    ...#... *6
    .......
    ...S...
    .......
    ...#... *5
    .#####. *3
    .TTHTT. *2
    .#####. *4
    ....... *3
    ####### *12`},{id:`black-ice`,bends:[{from:15,to:80,turn:-34,roll:-30},{from:95,to:170,turn:40},{from:180,to:250,turn:-30,roll:40}],name:{en:`Black Ice`,tr:`Kara Buz`},blurb:{en:`Glass from rim to rim, and bars across it.`,tr:`Uçtan uca cam ve üstünde kirişler.`},cruise:21,max:27,gravity:22,fuelSeconds:27,oxygenSeconds:31,fair:{sight:2,jumpMs:200,supplySlack:.4},hints:[{row:3,text:{en:`Bars hang over the glass: stay on the ground, and line up early.`,tr:`Camın üstünde kiriş var: yerde kal, erkenden hizalan.`}}],road:`
    ####### *10
    ~~~~~~~
    ~~~~~s~
    ~~~~~~~ *4
    TTT~~~~ *2
    ~~~~~~~ *4
    ~~~s~~~
    ~~~~~~~
    ~~HHHHH *2
    ~~~~~~~ *7
    .~~~~~. *3
    ....... *2
    .~~~~~. *6
    .TTTTT. *2
    .~~~~~. *5
    .#####. *6 C
    .~~~... *5
    ...~~.. *5
    ...~~s.
    ...~~.. *4
    ....... *3
    .~~~~~. *8
    .~~HHH. *2
    .~~~~~.
    .~~~s~.
    .~~~~~. *4
    .x~~~x.
    .~~~~~. *3
    .~~~~s.
    .~~~~~. *2
    .+++++. *2
    .#####. *4
    ....... *3
    .#####. *7 C
    ~~~~~~~ *6
    HHH~~HH *2
    ~~~~~~~ *11
    ~H~H~HH
    sH~~HHH
    ~~~~~~~ *8
    ~~~~ooo *2
    ~~~~s~~
    ~~~~~~~ *3
    ....... *2
    ~~~~~~~ *6
    TTTTHHH *2
    ~~~~~~~ *5
    .+++++. *2
    .#####. *7 C
    ..~~... *9
    ......S
    .......
    ...~~.. *7
    .....S.
    ...~~~. *6
    .~~~~~. *3
    .~HHH~. *2
    .~~~~~. *8
    .HHH~~. *2
    .~~~~~. *3
    .~s~~~.
    .~~~~~. *2
    ....... *3
    .#####. *6
    ####### *12`},{id:`frost-express`,bends:[{from:20,to:90,turn:40,roll:30},{from:105,to:180,turn:-44,climb:8},{from:195,to:280,turn:36,roll:-40}],name:{en:`Frost Express`,tr:`Ayaz Ekspresi`},blurb:{en:`The old freight line. It does not stop for ice.`,tr:`Eski yük hattı. Buz için durmaz.`},cruise:22,max:28,gravity:22,fuelSeconds:1/0,oxygenSeconds:1/0,fair:{sight:1.9,jumpMs:180,supplySlack:0},hints:[],road:`
    ####### *10
    .##r##. *3
    .##r##S
    ...r... *8
    .r.r... *5
    .r..... *6
    .r.r... *5
    ...r... *4
    ...r.r. *6
    .....r. *6
    ....... *3
    ...~~~. *4
    .~~~~~. *5
    .HH~~~. *2
    .~~~~~. *6
    .#####. *6 C
    .##.##. *6 forkR
    .~~.r.. *10
    .~~.r.r *4
    .~~...r *5
    .~~...R
    .~~...r *2
    ..~.r.r *4
    ..~.r.. *5
    .##.##. *5
    .#####. *5 join
    .TTTTT. *2
    .#####.
    .#####S
    .#####. *4
    ....... *3
    .#####. *7 C
    .r...r. *8
    .r.r.r. *4
    ...r... *5
    ...R...
    ...r... *3
    .r.r... *4
    .r..... *5
    ....... *3
    ~~~~... *6
    ~~~~~~. *4
    .~HHHH. *2
    .~~~~~. *6
    .TTT~~. *2
    .~~~~~. *4
    .#####. *7 C
    ....... *2
    r..#..r *8
    r..#..R
    r..#..r
    r..r..r *4
    ...r... *9
    .r.r.r. *4
    .r...r. *4
    .R...r.
    .r...r. *4
    .r.r.r. *4
    ...r... *4
    ....... *3
    ..##... *4
    ~~~~~~~ *5
    ~HHHHH~ *3
    ~~~~~~~ *6
    ####### *12`},{id:`heartbeat`,bends:[{from:20,to:90,roll:70,turn:24},{from:100,to:200,roll:-70,turn:-30}],name:{en:`Heartbeat`,tr:`Nabız`},blurb:{en:`Panels take turns. Listen to the beat.`,tr:`Paneller sırayla yanıp söner. Ritmi dinle.`},cruise:20,max:26,gravity:22,fuelSeconds:28,oxygenSeconds:32,fair:{sight:2,jumpMs:180,supplySlack:.35},hints:[{row:3,text:{en:`Yellow and blue panels vanish in turn; they blink first.`,tr:`Sarı ve mavi paneller sırayla kaybolur; önce yanıp söner.`}},{row:30,text:{en:`Before one goes out, the other is already lit.`,tr:`Biri sönerken diğeri çoktan yanmıştır.`}},{row:58,text:{en:`If the timing is off, wait with ↓.`,tr:`Zamanlama tutmazsa ↓ ile bekle.`}},{row:76,text:{en:`Jump over the beam. A faint glow means it is about to fire.`,tr:`Işının üstünden atla. Kızarmaya başlayınca yanacak demektir.`}}],road:`
    ####### *12
    aa...bb *4
    ####### *6
    .aa.bb. *5
    .##.... *5
    ....... *3
    ...##.. *5
    .#####. *7 C
    .aa.bb. *6
    .#####. *6
    ..#.... *4
    ..#.aa. *2
    ....aa. *3
    ....bb. *3
    .#####. *6
    ..+++.. *2
    .#####. *5
    ....... *2
    .#####. *8
    .#####. *7 scan
    .#####. *7 scan2
    .##.##. *3
    .#...#. *3 scan
    .##.##. *3
    .+++++. *2
    .#####. *2
    ..#W#..
    .#####. *6 C
    aaa.bbb *4
    aa...bb *2
    ####### *6
    ##aa... *3
    ##s....
    ####... *5
    ....... *3
    .###bb. *4
    .#####. *6
    ...S...
    ....... *2
    .#####. *8
    .##.... *6 scan
    .##.... *5 scan
    .+++++. *2
    .#####. *6 C
    aa...bb *8
    ####### *6
    HHHH#HH *2
    ####### *6
    b.b.a.a *8
    ####### *6
    #HHHHHH *2
    ####### *6
    ....... *2
    .aabba. *2
    .aSbba.
    ####### *5
    bb.#.aa *4
    ...#... *5
    .......
    ..##... *5
    ....... *2
    ####### *12`},{id:`counterweight`,bends:[{from:20,to:90,turn:-36},{from:100,to:170,turn:34,roll:40},{from:185,to:250,turn:-30,climb:8}],name:{en:`Counterweight`,tr:`Karşı Ağırlık`},blurb:{en:`One side rises while the other side falls.`,tr:`Bir taraf kalkarken öbürü iner.`},cruise:20,max:26,gravity:22,fuelSeconds:27,oxygenSeconds:31,fair:{sight:2,jumpMs:180,supplySlack:.35},hints:[{row:8,text:{en:`Pistons rise in turn: cross on the side that is down.`,tr:`Pistonlar sırayla kalkar: inik olan taraftan geç.`}}],road:`
    ####### *12
    mmm#nnn *2
    ####### *8
    mmmmnnn *2
    ####### *7
    S......
    ....... *2
    .#####. *6
    .mm#nn. *2
    .#####. *2
    .####s.
    .#####. *2
    .aa.bb. *6
    .#####. *6
    .+++++. *2
    .#####. *6 C
    ....... *3
    ..###.. *5
    nnn#mmm *2
    ####### *4
    s######
    #######
    ####### *5 scan
    #HHHHH# *2
    ####### *7
    mmm.nnn *2
    ###.### *5
    .##.##. *3
    .##.#s.
    ....... *2
    .##.##. *6
    .##S##.
    .nn.mm. *2
    .##.##. *6
    .#####. *7 C
    .+++++. *2
    .#####. *3
    .bb.aa. *11
    ..###.. *5
    ....... *2
    ..#s#..
    ..###.. *6
    .#####. *7 scan2
    .###s#.
    .#####.
    mm###nn *2
    ####### *6
    nnnn#mm *2
    ####### *6
    ....... *3
    .#####. *4 C
    .+++++. *2
    .#####.
    .aabb.. *7
    .##.... *5
    ......S
    .......
    ..aabb. *6
    ...##..
    ..S##..
    ...##.. *2
    .#####. *5
    .mmnnn. *2
    .#####. *3
    .#####S
    .#####. *2
    .#####. *5 scan
    ..W....
    ..##... *2
    .#####. *5
    ....... *3
    ####### *12`},{id:`foundry`,bends:[{from:20,to:100,turn:44,roll:-50,climb:8},{from:112,to:210,turn:-40,roll:80}],name:{en:`Foundry`,tr:`Dökümhane`},blurb:{en:`Pistons rise and fall. Some make good lifts.`,tr:`Pistonlar yükselir, iner. Bazen asansör olur.`},cruise:19,max:25,gravity:22,fuelSeconds:27,oxygenSeconds:31,fair:{sight:2,jumpMs:180,supplySlack:.3},hints:[{row:3,text:{en:`Pistons keep a steady beat. Go around, or wait.`,tr:`Pistonlar sabit ritimle yükselir. Yanından geç ya da bekle.`}},{row:40,text:{en:`A rising piston carries you up with it.`,tr:`Yükselen pistonun üstündeysen seni de kaldırır.`}}],road:`
    ####### *12
    mmmmm## *2
    ####### *6
    ##nnnnn *2
    ####### *6
    mmm#nnn *2
    ####### *6
    .#####. *6 C
    .mm.nn. *4
    .#####. *7
    ....... *2
    .#####. *6
    .nnnnm. *2
    .##s##.
    .#####. *6
    .x#x#x.
    .#####. *5
    mm.#.nn *3
    .#####. *5
    .##.##. *6
    .......
    .#####. *6
    ..+++.. *2
    .#####. *7 C
    .oomoo. *2
    .okmoo.
    .#####. *6
    .nnnmmm *2
    .###### *5
    ....### *6
    .......
    ...S...
    .......
    .###... *7
    .TTnTT. *2
    .#####. *6
    .>>>>>. *2
    .#####. *3
    ....... *4
    ####### *6
    +++++++ *2
    ####### *7 C
    mmmmm## *2
    ####### *4
    ##nnnnn *2
    ####### *4
    mmmmm## *2
    ####### *5
    ####### *18 sentry
    ##W.... end
    .......
    ####### *7
    HHmHnHH *3
    ####### *2
    #s#####
    ####### *3
    +++++++ *2
    ####### *6 C
    .mm#... *3
    .####.. *6
    ...#nn. *3
    ...###. *4
    ....... *2
    .##.... *4
    .mm.... *2
    .##.... *5
    ....... *3
    .#####. *7
    .nnnmm. *2
    .#####. *5
    .......
    ..S....
    .......
    ####### *12`},{id:`switchyard`,bends:[{from:20,to:90,turn:36,roll:30},{from:100,to:170,turn:-30,climb:10},{from:180,to:270,roll:-90,turn:30}],name:{en:`Switchyard`,tr:`Makas Sahası`},blurb:{en:`Rails, beams and pistons, all on one beat.`,tr:`Raylar, ışınlar ve pistonlar, hepsi aynı vuruşta.`},cruise:22,max:28,gravity:22,fuelSeconds:1/0,oxygenSeconds:1/0,fair:{sight:1.9,jumpMs:180,supplySlack:0},hints:[{row:10,text:{en:`A beam crosses the rail: hop straight up and land on it again.`,tr:`Rayın üstünden ışın geçiyor: yerinde zıpla, aynı raya geri in.`}}],road:`
    ####### *10
    .##r##. *5
    ...r... *8
    ...r... *7 scan
    ...r... *5 scan2
    .r.r... *5
    .r..... *4
    ....... *2
    .##.... *5
    .#####. *7 C
    .r...r. *5
    .r.#.r. *2
    .r...r. *4
    .r...r. *3 scan
    .r..... *6
    .r.r... *6
    ...r... *4
    ...r.r. *4
    .....r. *6 scan
    .....R.
    .....r. *2
    ....... *3
    ....### *4
    .######  *5
    mmm#nnn *2
    ####### *6 C
    aaa.bbb *6
    r.....r *5
    r.r...r *5
    ..r...r *2
    ..R.r.. *4
    ....r.. *4
    ....r.r *4
    ......r *4
    ....... *3
    ....### *6
    .##h###
    .###### *2
    .#x#x#.
    .#####. *7 C
    r##.##r *3
    r.....r *6
    r..r..r *6
    ...r... *4 scan
    ...r... *4
    .r.r... *4
    .r..... *3
    .R.....
    ....... *3
    .r..... *6
    .###... *2
    .#####. *5
    .nnnmm. *2
    .#####. *6
    .......
    .#####. *7 C
    ..r.r.. *5
    r.r.r.. *4
    r...r.. *2
    r...r.r *4
    r.....r *4
    r..r..r *4
    ...r... *5 scan2
    ...R...
    ...r... *3
    ....... *3
    ..###.. *5
    .aa.bb. *5
    .#####. *6
    ####### *12`},{id:`great-engine`,bends:[{from:20,to:90,turn:40,roll:30},{from:105,to:185,turn:-40},{from:200,to:280,turn:34,roll:-50},{from:290,to:350,climb:10,turn:-24}],name:{en:`The Great Engine`,tr:`Büyük Makine`},blurb:{en:`The heart of the Works. It never misses a beat.`,tr:`Atölyelerin kalbi. Vuruşu hiç kaçırmaz.`},cruise:22,max:28,gravity:22,fuelSeconds:27,oxygenSeconds:31,fair:{sight:1.9,jumpMs:170,supplySlack:.3},hints:[],road:`
    ####### *12
    mmm#nnn *2
    ####### *4
    ###x###
    ####### *5 scan
    .##r##.
    S##r##.
    .##r##. *2
    ...r... *11 scan2
    .r.r... *4
    .r..... *9 scan
    ....... *3
    .##.... *4
    .#####. *4
    .#####S
    nnnn#mm *2
    ####### *5
    .+++++. *2
    .#####. *7 C
    aaa.bbb *5
    .##.##.
    .##.##S
    .##.##. *3
    .mm.nn. *2
    .##.##. *6
    .#...#. *2
    .#S..#.
    .#...#. *2
    ....... *3
    ..###.. *5
    ..###.. scan
    ..s##..
    ..###.. *4
    ..bbaa. *7
    ..##... *5
    ....... *2
    ...##.. *4
    .#####. *5
    .HH#HH. *2
    .#####. *6
    .#####. *7 C
    .+++++. *2
    ..####. *4
    r.....r *5
    r.....r *5 scan
    r..r..r *4
    ...R...
    ...r... *4
    ...r... *4 scan2
    .r.r.r. *4
    .r...r. *5
    .r...R.
    .r...r. *3
    ....... *3
    ..####. *5
    .nnnmm. *2
    .#####. *6
    HH###HH *2
    ####### *5
    .aa.bb. *5
    .#####. *6 C
    .##h##.
    ....... *3
    .##.... *5
    .nn.... *2
    .##.... *7
    ....... *2
    ...##..
    ...##S.
    ...##.. *3
    ..bbaa. *5
    ...##.. *4
    .#####. *4
    .+++++. *2
    .#####. *2
    .s####.
    .#####. *5 scan
    .#####. *3 scan2
    S#####.
    .#####.
    .#o#o#. *2
    .#####. *6
    .#####. *6 C
    mm#nnmm *2
    ####### *4
    ####s##
    #######
    ....... *3
    ..r.r.. *6
    ..r.r.. *4
    r.r.r.r
    r.r.r.R
    r.r.r.r *2
    r.....r *6
    r..r..r *4
    ...r... *9 scan2
    ....... *3
    ..###.. *4
    .bb.aa. *6
    .#####. *5
    ####### *12`},{id:`other-side`,bends:[{from:60,to:100,turn:24},{from:120,to:170,turn:-30}],name:{en:`Other Side`,tr:`Öte Yüz`},blurb:{en:`Gates throw you onto the road above. Up becomes down.`,tr:`Kapılar seni yukarıdaki yola düşürür. Yukarısı aşağı olur.`},cruise:22,max:28,gravity:22,fuelSeconds:1/0,oxygenSeconds:1/0,fair:{sight:2,jumpMs:200,supplySlack:0},hints:[{row:6,text:{en:`The gate drops you onto the road above. Steer while you fall.`,tr:`Kapı seni yukarıdaki yola düşürür. Düşerken yönlenebilirsin.`}},{row:104,text:{en:`Look up: the road goes on over there.`,tr:`Yukarı bak: yol orada devam ediyor.`}}],road:`
    ####### *11
    #s#####
    ####### *2
    ggggggg
    ggggggg | #######
    ....... | ####### *4
    ....... | H#HHHHH *2
    ....... | ####### *4
    ....... | ##HHHHH *2
    ....... | ####### *6
    ....... *3
    ....... | ..#s#..
    ....... | .#####. *5
    ....... | ####### *7 Cup
    ....... | HHHHH## *2
    ....... | ######. *3
    ....... | #####x#
    ....... | ####### *2
    ....... | .##S...
    ....... | .##.... *4
    ....... *3
    ....... | ....##. *6
    ....... | ...ggg.
    ..###.. | ...ggg.
    ..###.. *7
    ..###S.
    .##.... *4
    ....... *3
    ....#.. *8
    .#####. *6 C
    .TTTTT. *2
    .#####. *3
    ..ggg..
    ..ggg.. | ..###..
    ....... | ..###.. *5
    ....... *3
    ....... | ....##.
    ....... | ....##S
    ....... | ....##. *4
    ....... | ....gg.
    .###... | ....gg.
    .###... *4
    ....... *3
    .##.... *5
    .##s...
    .##.... *3
    .gg....
    .gg.... | ...###.
    ....... | ...###. *8
    ....... *2
    ....... | .##.... *6
    ....... *3
    ....... | ....#.. *4
    ....... | ....##.
    ....... | ####### *6 Cup
    ....... | TTTTTTT *2
    ....... | ####### *6
    ....... *3
    ....... | ####### *6
    ....... | #HHHHHH *2
    ....... | ####### *6
    ....... | ggggggg
    ####### | ggggggg
    ####### *8
    ###s###
    #######
    gg##### *2
    ..##### | ....### *9
    ..##TT#
    ..##TT# | ....#s#
    ...#### | ....### *5
    ...#### *2
    ...#### | ....#s#
    ...#### | ....### *5
    ####### | ....ggg *2
    ####### *10
    ####### *6 C
    ....... *3
    ..#.##. *6
    .gg.gg.
    .gg.gg. | .##.##.
    ....... | .##.##. *5
    ....... | .##S##.
    ....... | .#...#. *5
    ....... *3
    ....... | ...#... *5
    ....... | .#####. *5
    ....... *3
    ....... | .#####. *7
    ....... | .##g##.
    ...#... | .##g##.
    ..###.. *8
    ....... *3
    ..#s#..
    ..###.. *6
    ####### *12`},{id:`mirror-lake`,bends:[{from:20,to:80,turn:30},{from:120,to:190,turn:-34},{from:220,to:290,turn:30}],name:{en:`Mirror Lake`,tr:`Ayna Göl`},blurb:{en:`Ice overhead, ice below. Which one is the reflection?`,tr:`Üstte buz, altta buz. Hangisi yansıma?`},cruise:21,max:27,gravity:22,fuelSeconds:1/0,oxygenSeconds:1/0,fair:{sight:1.9,jumpMs:180,supplySlack:0},hints:[],road:`
    ####### *12
    .#####. *4
    .~~~~~S
    .~~~~~.
    .~~~x~.
    .~~~~~. *3
    .~~gg~.
    .~~gg~. | .####..
    ....... | .####.. *7
    ....... | ~~~~~~~ *3
    ....... | ~~~s~~~
    ....... | ~~~~~~~
    ....... | HHHH~~~ *2
    ....... | ~~~~~~~ *7
    ....... *3
    ....... | .#####. *7 Cup
    ....... | .~~~... *5
    ....... | .~~~S..
    ....... | .~..... *5
    ....... *2
    ....... | .~~~... *3
    ....... | .s~~...
    ....... | .~~~... *2
    ....... | ..gg...
    ....##. | ..gg...
    ....##. *8
    .#####S
    .#####. *3
    .TT###. *2
    .#####. *5
    ....... *3
    .#####. *7 C
    ~~~~~~~
    ~~~~~s~
    ~~~~~~~
    ~~HHHHH *2
    ~~~~~~~ *7
    ggg~~~~
    ggg~~~~ | ...####
    ....... | ...#### *7
    ....... | ....##. *5
    ....... *3
    ....... | ..##... *5
    ....... | ..##s..
    ....... | ...#... *4
    ....... | .~~~~~. *5
    ....... | .~~HHH. *2
    ....... | ..~~~~. *2
    ....... | ..~~~x.
    ....... | ..~~~~. *3
    ....... | .ggg...
    ...###. | .ggg...
    ...###. *8
    ....... *3
    .#####. *7 C
    .#...#.
    .....#. *5
    .g...g.
    .g...g. | .#...#.
    ....... | .#...#. *2
    ....... | .#...#S
    ....... | .#...#. *5
    ....... | .##.##. *4
    ....... *2
    ....... | ..~~~..
    ....... | ..~~~S.
    ....... | ..~~~.. *4
    ....... | .~~~~~. *4
    ....... | .TTTTT. *2
    ....... | .~~~~~. *2
    ....... | .~~~s~.
    ....... | .~~~~~. *2
    ....... *3
    ....... | ..###.. *4
    ....... | ..ggg..
    ..###.. | ..ggg..
    ..###.. *8
    ....... *3
    ####### *12`},{id:`undertow`,bends:[{from:20,to:90,turn:-34},{from:110,to:180,turn:30,climb:8},{from:200,to:280,turn:-30}],name:{en:`Undertow`,tr:`Ters Akıntı`},blurb:{en:`The road keeps changing sides, and so do the rails.`,tr:`Yol sürekli taraf değiştirir, raylar da.`},cruise:22,max:28,gravity:22,fuelSeconds:1/0,oxygenSeconds:1/0,fair:{sight:1.9,jumpMs:180,supplySlack:0},hints:[{row:4,text:{en:`After a gate, left and right stay where you see them.`,tr:`Kapıdan geçince sağ ve sol gördüğün gibi kalır.`}}],road:`
    ####### *12
    .##g##.
    .##g##. | .#####.
    ....... | .#####. *6
    ....... | .####s.
    ....... | ...r... *7
    ....... | .r.r... *4
    ....... | .r..... *5
    ....... | .##.... *4
    ....... | .gg....
    .....#. | .gg....
    .....#. *7
    ....... *3
    .####.. *6
    .#####. *6 C
    .HHH##. *2
    .#####. *5
    ...gg..
    ...gg.. | ..##...
    ....... | ..##... *7
    ....... *3
    ....... | ...##.. *6
    ....... | ...g#..
    ..#.... | ...g#..
    ..#.... | ....#.. *5
    .###... | ....gg. *2
    .###... *7
    ....S..
    ....... *2
    .r..... *6
    .r.r... *5
    ...r... *5
    ...R...
    ...r... *2
    ....... *3
    .#####. *7 C
    .##.##.
    .##.#.. *4
    .gg.##.
    .gg.##. | ....##.
    ....##. | ....##. *7
    ....TT. | ....##. *2
    ....##. | ....##. *4
    ....gg.
    ....gg. | .##.##.
    ....... | .##.##. *2
    ....... | .##.##S
    ....... | .##.##. *5
    ....... *3
    ....... | .#####. *7 Cup
    ....... | ...r... *6
    ....... | ...r.r. *4
    ....... | .....r. *6
    ....... *3
    ....... | ...###. *2
    ....... | ..S###.
    ....... | ...###. *2
    ....... | .ooo##. *2
    ....... | ..####. *6
    ....... | .##gg..
    ...##.. | .##gg..
    ...##.. *8
    ....... *2
    ..#s#..
    ..####. *6
    ....... *3
    ####### *12`},{id:`two-skies`,bends:[{from:40,to:110,turn:30},{from:130,to:210,turn:-36,climb:6}],name:{en:`Two Skies`,tr:`İki Gök`},blurb:{en:`Glass below, glass above, and gates in between.`,tr:`Aşağıda cam, yukarıda cam, arada kapılar.`},cruise:22,max:28,gravity:22,fuelSeconds:1/0,oxygenSeconds:1/0,fair:{sight:1.9,jumpMs:180,supplySlack:0},hints:[{row:3,text:{en:`On glass, line up for the gate early.`,tr:`Camda, kapıya erkenden hizalan.`}}],road:`
    ####### *12
    ~~~~~~~ *7
    ~~~HHHH *2
    ~~~~~~~ *6
    ~ggg~~~
    ~ggg~~~ | ...~~~~
    ....... | ...~~~~ *9
    ....... | ~~~~~~~ *5
    ....... | HHH~~HH *2
    ....... | ####### *6
    ....... | ....... *3
    ....... | ####### *7 Cup
    ....... | .~~~~~. *6
    ....... | ..~~... *5
    ....... | ..gg...
    .#####. | ..gg...
    .#####. *9
    .TTTTT. *2
    .####.. *6
    ....... *4
    .###... *6
    .g.....
    .g..... | ...####
    ....... | ...#### *8
    ....... | ...##s#
    ....... | ..##### *5
    ....... | ..##... *6
    ....... | ..gg...
    .#####. | ..gg...
    .#####. *8
    .#####. *7 C
    .#.#.#. *2
    ...#... *5
    ....... *4
    .#...#. *6
    .g...#.
    .g...#. | ....##.
    .....#. | ....##. *6
    .....#. | .......
    .....T. | ...##s.
    .....#. | ...##.. *6
    .....#. | ....... *2
    .....#. | ....##. *4
    .###### | ....gg. *2
    .#####. *8
    ####### *7 C
    ~~~~~~~ *4
    HHHH~~~ *2
    ~~~~~~~ *5
    ~~~HHHH *2
    ~~~~~~~ *5
    ~~~~~gg
    ~~~~~gg | ###....
    ....... | ###.... *7
    ....... | ....... *2
    ....... | ###.... *6
    ....... | ..#.... *6
    ....... | ....... *3
    ....... | ....#.. *5
    ....... | ..####. *4
    ....... | ....... *3
    ....... | .#####. *7 Cup
    ....... | .#HHH#. *2
    ....... | .#####. *5
    ....... | .##.##. *6
    ....... | .gg.gg.
    .#####. | .gg.gg.
    .#####. *4
    ..###.. *3
    ..ggg..
    ..ggg.. | .#####.
    ....... | .#####. *5
    ....... | ....... *3
    ....... | ..#s#..
    ....... | ..###.. *3
    ....... | ..ggg..
    .#####. | ..ggg..
    .#####. *9
    ....... *3
    ####### *12`},{id:`hourglass`,bends:[{from:20,to:90,turn:34},{from:110,to:200,turn:-40},{from:220,to:300,turn:36},{from:320,to:380,turn:-30}],name:{en:`Hourglass`,tr:`Kum Saati`},blurb:{en:`Turn it over, and over, and over again.`,tr:`Çevir, bir daha çevir, bir daha.`},cruise:23,max:29,gravity:22,fuelSeconds:1/0,oxygenSeconds:1/0,fair:{sight:1.8,jumpMs:160,supplySlack:0},hints:[],road:`
    ####### *12
    .#####. *3
    .####s.
    ..ggg..
    ..ggg.. | .#####.
    ....... | .#####. *6
    ....... | .HHH##. *2
    ....... | .#####. *6
    ....... *2
    ....... | ...S...
    ....... | ....##. *5
    ....... | ....gg.
    ..#.... | ....gg.
    ..#.... *8
    ....... *4
    ...##.. *5
    .#####. *6 C
    .aa.bb. *6
    .##.##. *2
    .s#.##.
    .##.##.
    .gg.gg.
    .gg.gg. | ..#.##.
    ....... | ..#.##. *5
    ....... | S##.##.
    ....... | .bb.aa. *5
    ....... | .#####. *5
    ....... *2
    ....... | .#####. *7 Cup
    ....... | ##HHH##
    ....... | ###HH##
    ....... | .###### *6
    ....... | gg.....
    .....#. | gg.....
    .....#. *8
    .....T# *2
    .....## *5
    ....... *2
    ...##.. *3
    ..S##..
    ...##.. *2
    ...g#..
    ...g#.. | .###...
    ....... | .###... *7
    ....... | .#..... *4
    ....... *3
    ....... | .#..... *5
    ....... | .##s...
    ....... | .#####. *5
    ....... | ..ggg..
    .#####. | ..ggg..
    .#####. *9 C
    mmm#nnn *2
    ####### *5
    ######s
    ....... *4
    ..###.. *5
    ..r.r.. *9
    ..r.R..
    r.r.... *4
    r...... *4
    R......
    r...... *2
    ....... *3
    .##.... *5
    .gg....
    .gg.... | ...##..
    ....... | ...##.. *9
    ....... *3
    ....... | .##.... *6
    ....... | .#####. *7 Cup
    ....... | .~~~~~.
    ....... | ~~~~~~. *4
    ....... | .~HHHH. *2
    ....... | ..~~~~.
    ....... | ..~s~~.
    ....... | ..~~~~. *5
    ....... | ...gg..
    .####.. | ...gg..
    .####.. *7
    .gg....
    .gg.... | ...###.
    ....... | ...###. *7
    ....... | ....gg.
    .##.... | ....gg.
    .##.... *8
    ...S...
    ....... *2
    .#####. *6
    ####### *12`},{id:`trade-winds`,bends:[{from:20,to:90,turn:-30,climb:6},{from:110,to:180,turn:36},{from:195,to:260,turn:-32,roll:30}],name:{en:`Trade Winds`,tr:`Alize`},blurb:{en:`The wind takes hold once you leave the ground.`,tr:`Yerden kesildiğin an rüzgâr seni alır.`},cruise:21,max:27,gravity:22,fuelSeconds:27,oxygenSeconds:31,fair:{sight:2,jumpMs:200,supplySlack:.4},hints:[{row:14,text:{en:`Wind from the left: in the air it carries you right. Aim a little against it.`,tr:`Soldan rüzgâr var: havadayken sağa taşır. Biraz karşısına yönel.`}},{row:62,text:{en:`Now it blows the other way.`,tr:`Şimdi ters yönden esiyor.`}}],road:`
    ####### *12
    .#####. *5 windR
    ....... *2
    .#####. *3
    .#####S
    .#####. *3
    ....... *3
    .#####. *7
    .###... *5
    ....... *3
    ..##... *6
    .####S.
    .####.. *3
    .HH##.. *2
    .#####. *2 calm
    .+++++. *2
    .#####. *2
    .#####. *5 C
    .#####. *5 windL
    ....... *3
    ...##.. *6
    ....... *2
    .....S.
    ...##.. *8
    ..S....
    ....... *2
    ..#.... *6
    .#####. *4
    .ooooo. *2
    .#####.
    .####s.
    .#####. *4
    ..+++.. *2
    .#####. *6 C calm
    .#####. *4 windR
    .##.... *5
    ....... *3
    .##.... *7
    ....... *2
    ..##... *5
    ..##s..
    ..##... *3
    ....... *3
    .####.. *5
    .#####. *4
    .HHHH#. *2
    .#####.
    .#s###.
    .#####. *4
    .+++++. *2
    .#####. *6 C
    .#####. *4 windL
    ....##. *6
    ....... *2
    ....##. *2
    ....##S
    ....##. *3
    ....... *2
    ....##. *5
    ...###. *2
    .#####.
    .##s##.
    .#####. *2
    .jjjjj.
    ....... *3
    .#####. *6 calm
    .#####S
    .#####. *3
    #HHH#H# *2
    ####### *6
    ....... *3
    ####### *12`},{id:`high-line`,bends:[{from:10,to:90,climb:16,turn:20},{from:100,to:210,turn:-50,roll:-60,climb:10}],name:{en:`High Line`,tr:`Yüksek Hat`},blurb:{en:`Low gravity, launch pads, rooftop routes.`,tr:`Zayıf yerçekimi, fırlatma rampaları, çatı yolları.`},cruise:20,max:26,gravity:15,fuelSeconds:31,oxygenSeconds:35,fair:{sight:2,jumpMs:220,supplySlack:.4},hints:[{row:2,text:{en:`Gravity is weak here: every jump lasts longer.`,tr:`Burada yerçekimi zayıf: her zıplayış uzun sürer.`}},{row:30,text:{en:`Touch the pad; it does the rest. Steer in the air.`,tr:`Rampaya bas, gerisini o yapar. Havada yönlen.`}},{row:48,text:{en:`A sentry marks the tile ahead of you: change lane!`,tr:`Nöbetçi önündeki kareyi işaretler: şerit değiştir!`}},{row:92,text:{en:`A pad can also take you onto the roof.`,tr:`Rampayla çatıya da çıkabilirsin.`}}],road:`
    ####### *10
    .#####. *4
    ....... *4
    .##.... *6
    ....... *5
    ....##. *6
    ....jj.
    ....... *5
    .##.... *6
    .TT.... *2
    .##.... *6
    ....... *3
    ####### *6
    ####### *18 sentry
    ##h.### end
    ####### *4
    +++++++ *2
    ####### *3
    .#####. *7 C
    .##jj#.
    .#####. *3
    .^^^^^. *4
    .^^^K^. *2
    .^^^^^. *4
    .#####. *6
    ....... *5
    ....##. *6
    ....... *4
    .##.... *3
    .TT.... *2
    .##.... *4
    ..+++.. *2
    .#####. *5
    ....... *2
    ..#s#..
    ..###.. *4
    ....... *5
    ....##. *6
    ...###. *2
    .#####. *7 C
    jj...jj
    ....... *5
    #.....# *7
    s.....#
    #.....# *3
    ....... *3
    .##.... *5
    ....... *3
    ....#.. *6
    .#####. *2
    .#####. *4
    ...S...
    ....... *2
    .#####. *6
    .+++++. *2
    .#####. *5
    ####### *16 sentry
    .#####. *6 C end
    ###.... *6
    j#j....
    ....... *5
    ....### *6
    ....s##
    ..+#### *5
    ....... *5
    .##.... *5
    .jj....
    ....... *5
    ...###. *7
    .....j.
    ....... *5
    .###... *8
    .#####. *4
    ....... *3
    ####### *12`},{id:`weathervane`,bends:[{from:20,to:90,turn:36,roll:-30},{from:105,to:180,turn:-36,climb:8},{from:200,to:290,turn:40,roll:30}],name:{en:`Weathervane`,tr:`Rüzgâr Gülü`},blurb:{en:`It turns without asking. Watch the streaks.`,tr:`Sormadan döner. Rüzgârın çizgilerini izle.`},cruise:22,max:28,gravity:22,fuelSeconds:27,oxygenSeconds:31,fair:{sight:1.9,jumpMs:170,supplySlack:.35},hints:[],road:`
    ####### *12
    .#####. *4 windL
    ...###. *4
    ...s##.
    ...###.
    ....... *3
    ...##.. *6
    ....... *3
    ..##... *6
    .###... *4 windR
    ....... *4
    .##.... *6
    .....S.
    .......
    ...##.. *5
    .#####. *2
    .+++++. *2
    .#####.
    .TTTTT. *2
    .#####. *6 calm
    .#####. *5 C
    .r...r. *7 windL
    .r.r.r. *4
    ...r... *6
    ...r.r. *4
    .....r. *5
    .......
    ......S
    .......
    ...##.. *6
    .#####. *2 windR
    .####s.
    .#####.
    .oooo#. *2
    .#####. *6
    .S.....
    ....... *2
    .##.... *6
    .+++... *3
    .###... *4
    .#####. *6 C calm
    HHH##HH *2
    ####### *5 windR
    s######
    ....... *3
    ####... *5
    ##..... *6
    ....... *4
    .##.... *6 windL
    .####.. *5
    ....... *3
    ...##.. *5
    ...##s.
    ...##.. *5
    .#####. *4 calm
    .#####. *5 scan
    .+++++. *2
    .#####. *6 C
    .#####. *2 windR
    .##s##.
    .#####.
    .##.... *5
    ....... *2
    .##.... *6
    ....... *3
    .##.... *5
    .##.... *2 windL
    .#####. *2
    .##s##.
    .#####. *3
    ....... *2
    ...##.. *6
    ..S....
    .......
    ...##.. *5
    ...###. *4
    .#####. *4 calm
    .HH#HH. *2
    .#####. *6
    ....... *3
    ####### *12`},{id:`needle`,bends:[{from:16,to:90,turn:-40,roll:-30},{from:96,to:170,turn:44,climb:8},{from:180,to:290,turn:-50,roll:60}],name:{en:`Needle`,tr:`İğne Deliği`},blurb:{en:`Very fast, very narrow. Look far ahead.`,tr:`Çok hızlı, çok dar. Uzağa bak.`},cruise:23,max:29,gravity:22,fuelSeconds:26,oxygenSeconds:30,fair:{sight:1.9,jumpMs:180,supplySlack:.3},hints:[{row:3,text:{en:`The road is one ship wide in places. Small taps are enough.`,tr:`Yol yer yer tek gemilik. Kısa dokunuşlar yeter.`}}],road:`
    ####### *12
    .####.. *5
    .##.... *7
    .###... *2
    ...#... *7
    ...###. *3
    ....s#.
    ....##. *7
    .#####. *5
    .HHH##. *2
    .#####. *6
    ....... *2
    ..##... *7
    ....... *3
    ...##.. *7
    .#####. *8 C
    .#...#. *8
    .##.##. *3
    ..#.#.. *6
    ..###.. *3
    ...#... *6
    ...s...
    ..+++.. *2
    ...#... *5
    ....... *2
    ....#.. *5
    ....... *4
    ..#.... *6
    .#####. *4
    ####### *7 C
    HHHH#HH *2
    ####### *8
    HH##HHH *2
    ####### *9
    HHHHH#H *2
    ####### *5
    ....... *3
    ...##.. *6
    ....... *2
    .##.... *7
    .......
    ...S...
    .......
    ...##.. *7
    .....#. *7
    ....+++ *2
    ....### *3
    .#####. *8 C
    .##.... *5
    ....... *4
    ..##... *5
    ....... *3
    ...##.. *5
    ....S..
    .......
    ...##.. *6
    ...#... *5
    .###... *2
    .#..... *6
    .##.... *2
    .TT.... *2
    .##.... *4
    ....... *3
    .##.... *4
    +++.... *2
    ####### *8 C
    #HHHHH# *2
    #######  *7
    HHH#HHH *2
    ####### *5
    .##.##. *6
    .#...#. *5
    ....... *2
    .#...#. *6
    ....... *3
    ..###.. *5
    ...#... *6
    .......
    ...#...
    ...#... *5
    .......
    .....#. *7
    ...#### *2
    ####### *12`},{id:`storm-crown`,bends:[{from:20,to:90,turn:-40,roll:40},{from:105,to:190,turn:44},{from:205,to:280,turn:-40,climb:10},{from:300,to:370,turn:36,roll:-50}],name:{en:`Storm Crown`,tr:`Fırtına Tacı`},blurb:{en:`The eye of the storm is one lane wide.`,tr:`Fırtınanın gözü tek şerit genişliğinde.`},cruise:23,max:29,gravity:22,fuelSeconds:27,oxygenSeconds:31,fair:{sight:1.8,jumpMs:160,supplySlack:.3},hints:[],road:`
    ####### *12
    .#####. *2 windR
    .###s#.
    .#####.
    .##.... *6
    ....... *4
    .##.... *6
    ....... *2
    ...##.. *7
    ...##.. *2 windL
    ....... *2
    .....S.
    ...##.. *6
    .#####. *6
    .#HHHH. *2
    .#####. *6
    .+++++. *2
    .#####. *7 C calm
    .#...#. *9 windL
    .##.##. *2
    .#s.##.
    ....... *3
    ...##.. *6
    ...#... *5
    .S.....
    .......
    ...#... *5
    ..###.. *3
    .#####. *4 calm
    .#####. scan
    S#####.
    .#####. *4
    .HHHH#. *2
    .#####. *6 windR
    ....... *2
    .###... *7
    .+++... *2
    .#####. *6 C
    .r...r. *9
    .r.r.r. *4
    ...r... *5
    ...r... *4 windL
    ...r.r. *4
    .....R.
    .....r. *5
    ....... *3
    ....##. *5
    ...x#x.
    ..####. *2
    ..#s##.
    ..####. *2
    ....... *3
    ...##.. *6
    .#####. *4 calm
    .+++++. *2
    .#####. *6 C
    ####### *8 sentry windR
    #s#####
    ####### *5
    .##h##. end
    ....... *2
    ###.... *2
    ###S...
    ###.... *2
    ....... *4
    .##.... *5
    .##S...
    .##.... *4 windL
    ....... *3
    ....##. *6
    ....... *3
    ...##.. *6
    .#####. *4 calm
    .+++++. *2
    .#####. *6 C
    ####... *2 windR
    ##s#...
    ####...
    #...... *7
    ....... *2
    .#..... *6
    .##.... *3
    S......
    .......
    ..##... *8 windL
    ....... *4
    ...##.. *8
    .#####. *3
    .oo#oo. *2
    .#####. *6 calm
    ....... *3
    ####### *12`},{id:`long-night`,bends:[{from:16,to:130,roll:120,turn:30},{from:136,to:300,roll:240,turn:-50,climb:8}],name:{en:`Long Night`,tr:`Uzun Gece`},blurb:{en:`Everything you have learned, on one road.`,tr:`Öğrendiğin her şey, tek yolda.`},cruise:23,max:29,gravity:22,fuelSeconds:28,oxygenSeconds:32,fair:{sight:1.9,jumpMs:180,supplySlack:.3},hints:[{row:2,text:{en:`No rush: ↓ is always there for you.`,tr:`Acele yok: ↓ her zaman yanında.`}}],road:`
    ####### *12
    ..###.. *6
    ....... *3
    ...##.. *5
    ..##... *2
    .##s...
    .##.... *5
    ####### *4
    HH##HHH *2
    ####### *6
    ~~~~~~~ *3
    ~~HHHHH *2
    ~~~~~~~ *8
    HHHH~~~ *2
    ~~~~~~~ *4
    .#####. *7 C
    .aa.bb. *6
    .#####. *6
    .>>>>>. *2
    .#####. *2
    ....... *2
    .S.....
    .......
    .#####. *7
    .##x##.
    .TTTTT. *2
    .#####. *6
    ....... *2
    .#####. *3
    .+++++. *2
    .#####. *5
    ..#.#.. *6 scan
    ....... *3
    ..#.#.. *4
    ..#.#.. *4 scan2
    .+++++. *2
    .#####. *7 C
    mmmmm## *2
    ####### *4
    ##nnnnn *2
    ####### *5
    ####### *18 sentry
    h.##### end
    ....... *2
    .ooooo. *3
    .oooHk.
    .#####. *5
    ....... *4
    .##.... *6
    .~~~~~. *4
    .~~~... *3
    ....... *2
    ....S..
    ...~~~. *5
    .~~~~~. *3
    .~~.... *4
    ....... *3
    ...~~~. *6
    .+++++. *2
    .#####. *7 C
    .jj....
    ....... *5
    ...#### *7
    ##jj###
    ####### *2
    #^^^^^# *3
    #^^K^^# *2
    #^^^^^# *3
    ####### *5
    HH##HHH *2
    ####### *6
    bb...aa *7
    ####### *6
    .+++++. *2
    .#####. *7 C
    .#..... *7
    .##S...
    .##.... *3
    ....... *3
    .##.... *5
    .TT.... *2
    .#####. *3
    +++++++ *2
    ####### *16 sentry sentry2
    ...W... end
    ####### *6
    mm#nnmm *2
    ####### *6
    ....... *3
    ..#s#..
    ..###.. *5
    .aa.bb. *5
    .#####. *6
    ....... *4
    ####### *12`},{id:`dead-fleet`,bends:[{from:20,to:90,turn:40},{from:105,to:180,turn:-36,roll:-50},{from:200,to:280,turn:34,climb:-8}],name:{en:`Dead Fleet`,tr:`Ölü Filo`},blurb:{en:`Mines still drift between the ships that were here before you.`,tr:`Senden önce gelen gemilerin arasında hâlâ mayınlar geziyor.`},cruise:22,max:28,gravity:22,fuelSeconds:27,oxygenSeconds:31,fair:{sight:1.8,jumpMs:160,supplySlack:.3},hints:[],road:`
    ####### *8
    s######
    ####### *3
    .x###x.
    .#####. *5
    .##x##.
    .#####. *5
    .......
    ...S...
    .......
    .##.... *8
    ....... *3
    ..#x#..
    ..###.. *6
    .#####. *4
    HHH#HHH *2
    ####### *5
    #x###x#
    ####### *12 sentry
    .##h##. end
    .+++++. *2
    .#####. *6 C
    .##.##. *2 forkL
    .##.#.. *5
    .x#.##.
    .##.... *3
    S##.#..
    .##.... *3
    .#..#.. *5
    .S...#.
    .#..##. *5
    .#H.##. *2
    .##.TT. *2
    .##.##.
    S##.##.
    .##.##. *4
    .x#.##.
    ..#.##. *5
    ..####. *5 join
    ....... *3
    .#####. *3
    .+++++. *2
    .#####. *7 C
    ..#x#..
    ...##.. *4
    ..##... *5
    ....... *3
    .#...#. *7
    .x...#.
    .#...#. *6
    ....... *3
    ..##... *4
    ..##s..
    ..#.... *5
    ..####. *4
    .TTTTT. *3
    .#####. *2
    .s####.
    .#####. *3
    .#x#x#.
    .+++++. *2
    .#####. *6 C
    ####### *9 sentry sentry2
    ######s
    ####### *8
    ...W... end
    ####### *5
    ##HHH## *2
    ####### *6
    ....... *2
    ....S..
    .......
    ...###. *7
    .....#. *5
    ....... *3
    ...##.. *5
    ...x#..
    ...##.. *6
    ....... *2
    .####s.
    .#####. *5
    mm#nnmm *2
    ####### *5
    ....... *3
    ####### *12`},{id:`shadow-run`,bends:[{from:30,to:110,turn:-36},{from:125,to:200,turn:40,roll:30},{from:215,to:300,turn:-34,climb:8}],name:{en:`Under the Shadow`,tr:`Gölgenin Altında`},blurb:{en:`The road behind you is falling. Do not stop.`,tr:`Arkandaki yol çöküyor. Durma.`},cruise:23,max:29,gravity:22,fuelSeconds:1/0,oxygenSeconds:1/0,fair:{sight:1.8,jumpMs:160,supplySlack:0},hints:[{row:12,text:{en:`It has seen you. The road breaks away behind you: whatever you do, do not brake.`,tr:`Seni gördü. Yol arkandan kopuyor: ne yaparsan yap, frene basma.`}}],road:`
    ####### *14
    ######s hunt
    ####### *7
    .#####. *5
    ......S
    ....... *3
    .#####. *6
    .HHH##. *2
    .#####. *6
    ###HHHH *2
    ####### *6
    ....... *3
    ..###.. *7
    .>>>>>. *2
    .#####. *6
    ....... *4
    .#####. *8 C
    .##.... *6
    ....... *3
    ...##.. *4
    ...##S.
    ...##..
    ...##.. *5 scan
    .#####. *2
    .s####.
    .#####.
    ####### *13 sentry
    .#####. *4 end
    ....... *4
    ..#.... *5
    .TT.... *2
    .##.... *5
    .##S...
    .......
    ....##. *6
    .#####. *4 lost
    .##h##.
    .#####. *7 C hunt
    .r...r. *5
    .r...r. *4 scan
    .r.r.r. *4
    ...r... *6
    ...r... *5 scan2
    .r.r... *4
    .r..... *5
    ....... *4
    .##.... *5
    .#####. *3
    .#####S
    .#####.
    .aa.bb. *6
    .#####. *2
    .##s##.
    .#####. *2
    ....... *4
    .#####. *8 C
    HHH##HH *2
    ####### *7
    #HHHHHH *2
    ####### *7
    ....... *3
    .##.... *5
    ...S...
    .......
    ...##.. *6
    ...#... *5
    ....... *3
    ..###.. *5
    .oo#oo. *2
    .#####. *7
    ####### sentry
    s######
    ####### *10
    ....... end
    S......
    ....... *2
    .#####. *7 lost
    ####### *12`},{id:`last-span`,bends:[{from:20,to:90,turn:40,roll:30},{from:100,to:170,turn:-40},{from:185,to:250,turn:30,climb:10},{from:300,to:370,turn:-44,roll:-60}],name:{en:`Last Span`,tr:`Son Köprü`},blurb:{en:`The far end. Nothing is held back.`,tr:`Yolun sonu. Artık hiçbir şey saklanmıyor.`},cruise:24,max:30,gravity:22,fuelSeconds:27,oxygenSeconds:31,fair:{sight:1.8,jumpMs:150,supplySlack:.25},hints:[{row:3,text:{en:`You know everything you need. Good luck.`,tr:`Gereken her şeyi biliyorsun. İyi yolculuklar.`}}],road:`
    ####### *12
    HHHHH## *2
    ####### *9
    ##HHHHH *2
    ####### *6
    ....... *4
    .##.... *5
    ....... *3
    ....##. *7
    .TTTTT. *2
    .#####. *6
    ....... *4
    .#####. *8 C
    .##.##. *3
    .r...r. *5
    .r.r.r. *4
    ...r... *5 scan
    ...r... *5 scan2
    r..r... *4
    r...... *3
    R......
    ....... *3
    ##..... *4
    ....... *3
    ..##... *5
    ..++... *2
    ..##... *2
    .#####. *8 C
    ###.### *8 forkL
    ###.##. *4
    .##.### *3
    .##.HH# *2
    TTT.### *2
    ###.### *5
    .#H.#HH *2
    .#s.###
    .##.### *4
    ....... *3
    ###.### *6
    .#..##. *5
    .......
    .#..##. *5
    .S.....
    .#####. *5 join
    .+++++. *2
    .#####. *7 C
    .aa.bb. *8
    .#####. *3
    ....... *3
    .#####. *5
    mmm#nnn *2
    .#####. *5
    ....... *4
    ...##.. *4
    ...g...
    ...g... | ..###..
    ....... | ..###.. *8
    ....... | ....... *3
    ....... | .##.... *6
    ....... | ....... *3
    ....... | ....#.. *6
    ....... | ...ggg.
    .#####. | ...ggg.
    .#####. *7
    ....... *4
    .#...#. *6
    .+++++. *2
    .#####. *8 C
    .#..... *7
    .###... *2
    ...#... *6
    ....... *3
    ...#... *6
    ...##.. *2
    ....#.. *5
    ...S...
    .......
    ..#.... *6
    .####.. *4
    .TT##o. *2
    .#####. *4
    ....... *4
    ####### *5
    +++++++ *2
    ####### *7 C
    ####### *16 sentry sentry2
    .##h##. *2 end
    ....... *3
    .#####. *5
    ~~~~~~~ *4
    HHHH~~~ *2
    ~~~~~~~ *7
    ~~~~HHH *2
    ~~~~~~~ *7
    ....... *3
    ..###.. *3
    ...#... *4
    ...r... *6
    .r.r... *5
    .r..... *6
    .R.....
    ....... *4
    ####### *16`},{id:`warden`,bends:[{from:30,to:110,turn:40,roll:30},{from:125,to:205,turn:-44},{from:225,to:300,turn:36,climb:8},{from:320,to:400,turn:-40,roll:-50},{from:420,to:490,turn:30,climb:10}],name:{en:`The Warden`,tr:`Bekçi`},blurb:{en:`Outfly it.`,tr:`Ondan hızlı ol.`},cruise:24,max:30,gravity:22,fuelSeconds:34,oxygenSeconds:38,fair:{sight:1.7,jumpMs:150,supplySlack:.2},hints:[{row:4,text:{en:`This is what it has been guarding: the last road. Fly.`,tr:`Koruduğu şey bu: son yol. Uç.`}}],road:`
    ####### *9
    s######
    ####### *4
    ####### *7 hunt
    HHH#HHH *2
    ####### *4
    s######
    ####### *2
    ....... *3
    .##.... *6
    ....... *3
    ...##.. *6
    .#####. *4
    ####### *14 sentry
    .TTTTT. *2 end
    .#####. *6
    ....... *4
    .+++++. *2
    .#####. *8 C
    .r...r. *5
    .r...r. *5 scan
    .r.r.r. *4
    ...r... *5
    ...r... *5 scan2
    r..r... *4
    r...... *4
    R......
    ....... *3
    ##..... *5
    .##.... *4 windR
    ....... *3
    .#S....
    .#..... *4
    ....... *4
    ..##... *2
    .S##...
    ..##... *2
    .#####. *4 calm lost
    .+++++. *2
    .#####. *8 C
    ..ggg..
    ..ggg.. | .####..
    ....... | .####.. *7
    ....... | .HHHH#. *2
    ....... | ...###. *6
    ....... *3
    ....... | ....##. *5
    ....... | ....gg.
    .###... | ....gg.
    .###... *7
    .#####. *3
    .#####S
    .aa.bb. *6
    .#####. *5
    ....... *4
    .##.... *5
    .##S...
    .......
    ....#.. *5
    .#####. *4
    .+++++. *2
    .#####. *8 C hunt
    ~~~~~~~ *5
    HHHHH~~ *2
    ~~~~~~~ *7
    ~~HHHHH *2
    ~~~~~~~ *6
    ....... *3
    ...##.. *2
    ...##S.
    ...##.. *4
    ...#... *7 windL
    ....... *3
    ...#... *5
    ..###.. *2 calm
    ..###S.
    ..###..
    ####### *12 sentry sentry2
    ######s
    #######
    .##h##. *2 end
    ....... *4
    .+++++. *2
    .#####. *8 C
    mmm#nnn *2
    ####### *6
    ....... *3
    .#...#. *7
    .x...#.
    .#...#. *5
    ....... *2
    ......S
    ...#... *6
    ....... *3
    .##.... *5
    .##.... *3 windR
    ....... *3
    .###... *6
    .#####. *4 calm
    ####### *6 sentry
    #####s#
    ####### *5
    HH##HHH *2 end
    ######. *6
    ....... *4
    ..###.. *4
    ...#... *5
    ...r... *5 scan
    ...r... *4 scan2
    .r.r... *4
    .r..... *6
    ....... *2
    .#####. *5 lost
    ####### *16`},{id:`corkscrew`,bonus:{stars:6,after:`solar-current`},bends:[{from:6,to:230,roll:540,turn:40}],name:{en:`Corkscrew`,tr:`Burgu`},blurb:{en:`The road turns over. You keep going.`,tr:`Yol tersine döner. Sen devam edersin.`},cruise:20,max:26,gravity:22,fuelSeconds:28,oxygenSeconds:32,fair:{sight:2,jumpMs:200,supplySlack:.35},hints:[{row:3,text:{en:`Forget the horizon. Watch the road.`,tr:`Ufku unut. Yola bak.`}}],road:`
    ####### *12
    ###.... *6
    .#s##..
    ..###.. *6
    ...#### *6
    ....... *2
    ..###.. *6
    .##.... *6
    .......
    ...##.. *6
    .......
    .S.....
    ####### *7 C
    ##HHHHH *2
    ####### *5
    HHHHH## *2
    ####### *5
    .+++++. *2
    ..#.... *7
    ..>.... *2
    ..###.. *2
    ....... *4
    ####### *7
    s#####s
    ####### *7 C
    .ooooo. *2
    .oHHHo. *2
    .okoko.
    .#####. *6
    ##..... *6
    .###... *2
    ...#... *6
    .......
    ...##s.
    ....### *6
    .+++++. *2
    ####### *7 C
    H##HHHH *2
    ####### *6
    HHHHH#H *2
    ####### *6
    ....... *3
    ..#s#.. *1
    ..###.. *5
    ....... *2
    ...#... *6
    ..###.. *4
    .......
    ####### *14`},{id:`crossfire`,bonus:{stars:14,after:`heartbeat`},bends:[{from:30,to:120,turn:-40,roll:40},{from:140,to:230,turn:30}],name:{en:`Crossfire`,tr:`Çapraz Ateş`},blurb:{en:`Two sentries, one road. Dodge on the beat.`,tr:`İki nöbetçi, tek yol. Vuruşta kaç.`},cruise:20,max:27,gravity:22,fuelSeconds:28,oxygenSeconds:32,fair:{sight:1.9,jumpMs:180,supplySlack:.35},hints:[{row:3,text:{en:`Every close dodge feeds your flow.`,tr:`Her kıl payı kaçış akışını besler.`}}],road:`
    ####### *10
    ####### *22 sentry
    h.....# end
    .....## *3
    ....... *2
    ####### *7
    #x#x#x# *1
    ####### *6
    .+++++. *2
    .#####. *6 C
    .#####. *7 scan
    .##.##. *7 scan2
    .##s##. *1
    .#####. *5
    ....... *3
    ####### *8
    ####### *26 sentry sentry2
    ..#h#.. end
    ....... *2
    ####### *5
    +++++++ *2
    ####### *7 C
    x#x#x#x *1
    ####### *5
    HHHx#HH *2
    ####### *5
    x##s##x *1
    ####### *5
    ####### *20 sentry sentry2
    ...W... end
    ....... *2
    ####### *5
    .+++++. *2
    .#####. *6 C
    .##.... *6 scan
    .##.... *6 scan2
    .#####. *4
    .ooHoo. *2
    .oooko.
    .#####. *6
    .......
    .#####. *4
    .x###x.
    .#####. *5
    ####### *14`},{id:`featherfall`,bonus:{stars:24,after:`other-side`},bends:[{from:10,to:90,climb:14,roll:-60},{from:100,to:190,turn:50,roll:60}],name:{en:`Featherfall`,tr:`Tüy`},blurb:{en:`Barely any gravity, very little road.`,tr:`Neredeyse hiç yerçekimi yok, yol da pek yok.`},cruise:19,max:25,gravity:12,fuelSeconds:33,oxygenSeconds:37,fair:{sight:2,jumpMs:200,supplySlack:.35},hints:[{row:3,text:{en:`You fall slowly. Use the time to line up.`,tr:`Yavaş düşersin. Hizalanmak için vaktin var.`}}],road:`
    ####### *12
    ....... *2
    ...S...
    .......
    .##.... *7
    ....... *4
    ....##. *7
    ....... *4
    .##.... *7
    .+++... *2
    .#####. *6 C
    ..jjj..
    ....... *8
    ##...## *8
    #s...##
    ##...## *2
    ....... *4
    ...#... *7
    ....... *4
    .#...#. *9
    ....... *4
    ..+++.. *2
    .#####. *8 C
    .TTTTT. *2
    .#####. *5
    .##.... *5
    ....... *4
    ....##. *6
    ....... *5
    ...##.. *6
    ...S...
    ....... *3
    ##..... *6
    #s.....
    ##..... *2
    +++.... *2
    .#####. *8 C
    ...j...
    ....... *6
    .....S.
    .......
    .....## *7
    .....j.
    ....... *7
    ##..... *9
    .......
    ..S....
    ....... *2
    ...##.. *7
    ....... *4
    ####### *16`}],py=e=>fy.find(t=>t.id===e),my=[...uy.flatMap(e=>e.roads.map(py)),...fy.filter(e=>e.bonus)].map(wv),hy=my.filter(e=>!e.bonus),gy=my.filter(e=>e.bonus),_y=e=>e.bends?.map(e=>({...e,turn:-(e.turn??0),roll:-(e.roll??0)}));function vy(e,t){let n=(t===1?cy:ly)[e.id]??(t===1&&hy.indexOf(e)<3&&!e.bonus?py(e.id):void 0);if(!n)return[];let r=wv(function(e,t,n){let{bonus:r,...i}=py(e),a=i.cruise/n.cruise;return{...i,...n,id:`${e}-${t===1?`n`:`a`}`,base:e,grade:t,max:n.cruise+6,fuelSeconds:i.fuelSeconds*a,oxygenSeconds:i.oxygenSeconds*a,...t===2?{hints:[],edges:!1,bends:_y(i)}:{}}}(e.id,t,{cruise:n.cruise,fair:n.fair,road:n.road})),i=(e,t)=>e.checkpoints[t+1]??e.rows.length;return r.hints=r.hints.map(t=>{let n=e.checkpoints.filter(e=>e<=t.row).length-1,a=e.checkpoints[n],o=r.checkpoints[n];return{...t,row:Math.round(o+(t.row-a)*(i(r,n)-o)/(i(e,n)-a))}}),[r]}var yy=my.flatMap(e=>vy(e,1)),by=my.flatMap(e=>vy(e,2)),xy=[...my,...yy,...by],Sy=new Map(xy.map(e=>[e.id,e])),Cy=e=>Sy.get(e),wy=e=>e.base?Cy(e.base):e,Ty=(e,t)=>{let n=wy(e);return(t?(t===1?yy:by).find(e=>e.base===n.id):n)??n},Ey=e=>{let t=wy(e),n=t.bonus?.after??t.id;return Math.max(0,uy.findIndex(e=>e.roads.includes(n)))},e2=e=>{let t=hy[hy.indexOf(wy(e))+1];return wy(e).bonus||!t?void 0:Ty(t,e.grade??0)},t2=[{id:`wren`,model:`Ship`,stars:0,glide:.45,slickGrip:1,armor:1,topSpeed:0,energy:1,name:{en:`Wren`,tr:`Çıtkuşu`},blurb:{en:`Balanced. Good at everything.`,tr:`Dengeli. Her işin altından kalkar.`}},{id:`kestrel`,model:`ShipKestrel`,stars:7,glide:.8,slickGrip:1,armor:1.4,topSpeed:0,energy:1,name:{en:`Kestrel`,tr:`Kerkenez`},blurb:{en:`Glides far, but hits hurt more.`,tr:`Uzun süzülür ama darbeden çok etkilenir.`}},{id:`tortoise`,model:`ShipTortoise`,stars:13,glide:.3,slickGrip:2.6,armor:.55,topSpeed:-2,energy:1,name:{en:`Tortoise`,tr:`Tosbağa`},blurb:{en:`Tough and sure on glass. Slower, short glide.`,tr:`Sağlam, camda kaymaz. Daha yavaş, az süzülür.`}},{id:`swift`,model:`ShipSwift`,stars:20,glide:.25,slickGrip:.8,armor:1.2,topSpeed:4,energy:2,name:{en:`Swift`,tr:`Ebabil`},blurb:{en:`Highest top speed. Built for records.`,tr:`En yüksek hız. Rekor kırmak için.`}}],n2=1/60,r2={halfW:.55,halfL:.8,height:.5},i2=8.2,a2=13,o2=.2,s2=.1,c2=.13,l2=.3,u2=.05,d2=.4,f2=8,p2=5,m2=10,h2=9,g2=10,_2=1e-4,v2=3,y2=.1,b2=.3,x2=4,S2=.8,C2=18,w2=.5,T2=1.5,E2={shot:.34,mine:.34,beam:.25},e4=.5,t4=3.4,n4=.9,r4=-1e6,i4=1,a4=5;function o4(e,t=0,n=0,r={}){let i=e.checkpoints[t],a=e.checkLayers[t],o=r.spec??t2[0];return{x:Ev(sy(e,i,a)),y:0,z:(i+.5)*4,vx:0,vy:0,speed:0,knock:0,chase:0,grounded:!0,jumped:!1,coyote:s2,buffer:0,layer:a,turn:0,rail:-1,fuel:1,oxygen:1,spec:o,glide:o.glide,gliding:!1,flow:0,flowLeft:0,bestFlow:r.bestFlow??0,clock:n,checkpoint:t,shards:r.shards??0,energy:r.energy??Math.min(o.energy,nv(e).rewinds),health:1,hurt:0,mines:0,cores:0,hunter:r4,shots:[],time:0,status:`run`}}var s4=(e,t,n)=>e<t?Math.min(t,e+n):Math.max(t,e-n);function c4(e,t,n){let r=ey(e+r2.halfW-_2),i=ty(t+r2.halfL-_2);for(let a=ty(t-r2.halfL+_2);a<=i;a++)for(let t=ey(e-r2.halfW+_2);t<=r;t++)n(t,a)}function l4(e,t,n,r,i,a,o){let s=[],c=i;return c4(r,a,(r,a)=>{for(let[l,u]of ry(e,r,a,n,t))l>=i+r2.height-_2||u<=i+_2||(u<=i+o?c=Math.max(c,u):s.push(r))}),{lanes:s,lift:c}}function u4(e,t,n){let r=t.x+n;if(!iy(e,ty(t.z)))return r;let i=t.x<0?-1:1;return i*Math.max(b2,i*r)}function d4(e,t,n){let r=u4(e,t,n);return t.grounded&&t.rail>=0||l4(e,t.layer,t.clock,r,t.y,t.z,u2).lanes.length?!1:(t.x=r,!0)}function f4(e,t,n){e.hurt>0||(e.health=Math.max(0,e.health-t*e.spec.armor),e.flow=e.flowLeft=0,e.hurt=i4,n?.push(`hit`),e.health<.02&&(e.status=`wrecked`))}function p4(e,t,n,r){let i=nv(e).refill===`sparks and flow`;t.flow++,t.flowLeft=5,t.bestFlow=Math.max(t.bestFlow,t.flow),r?.push(n),t.flow%a4===0&&i&&(t.energy=Math.min(3,t.energy+w2),r?.push(`flow`))}function m4(e,t,n){let r=(t,n)=>`#s~+<>h`.includes(ny(e,t,n))&&t>=0&&t<7,i=(e,t,n)=>{for(let i=t;i<=n;i++)if(!r(e,i))return!1;return!0};return i(t,n-3,n+3)&&(i(t-1,n-3,n+2)||i(t+1,n-3,n+2))}var h4=(e,t)=>e.layer===t.layer&&Math.abs(e.z-t.z)<=1.4&&Math.abs(e.x-t.x)<=1.1&&Math.abs(e.y-t.y-.25)<=1,g4=e=>e===`r`||e===`R`,_4=e=>Math.PI*(e.layer-e.turn*e.turn*(3-2*e.turn));function v4(e,t){for(let n of e.winds)if(t>=n.from&&t<n.to)return n.dir;return 0}function y4(e,t,n,r){if(t.status!==`run`)return;t.time+=n2,t.clock+=n2,t.turn=Math.max(0,t.turn-n2/S2),t.grounded&&!t.layer&&c4(t.x,t.z,(n,r)=>{let i=ny(e,n,r);if(i!==`m`&&i!==`n`)return;let a=ry(e,n,r,t.clock)[0][1];a>t.y&&a<=t.y+l2&&(t.y=a)});let i=t.grounded?ny(e,ey(t.x),ty(t.z),t.layer):`.`,a=t.grounded?function(e,t){let n=ey(t.x),r=ty(t.z),i=n=>ny(e,n,r,t.layer);return g4(i(n))?n:`.SW`.includes(i(n))?[n-1,n+1].find(e=>g4(i(e))&&Math.abs(Ev(e)-t.x)<1+r2.halfW)??-1:-1}(e,t):-1;t.grounded&&a!==t.rail&&(t.rail=a,a>=0&&p4(e,t,`grind`,r));let o=e.cruise;n.throttle>0&&(o=e.max+t.spec.topSpeed),n.throttle<0&&(o=Math.max(p2,e.cruise*nv(e).brake)),a>=0&&(o+=v2,t.knock=0),o+=t.chase,t.fuel<=0&&(o=0);let s=t.speed<o?12:n.throttle<0?20:6;if(t.speed=s4(t.speed,o,s*n2),i===`>`){let n=e.cruise+m2;t.speed<n-1&&r?.push(`boost`),t.speed=Math.max(t.speed,n)}i===`<`&&t.speed>h2&&(t.speed>13&&r?.push(`brake`),t.speed=s4(t.speed,h2,45*n2)),i===`+`&&Math.min(t.fuel,t.oxygen)<.98&&(t.fuel=t.oxygen=1,r?.push(`refill`));let c=t.grounded?i===`~`?(n.steer?30:10)*t.spec.slickGrip:80:48;if(t.vx=a>=0?Math.max(-7,Math.min(7,(Ev(a)-t.x)*14)):s4(t.vx,n.steer*g2+(t.grounded||!e.winds.length?0:v4(e,ty(t.z))*(t.layer?-3.4:t4)),c*n2),t.buffer=n.jump?c2:Math.max(0,t.buffer-n2),t.coyote=t.grounded?s2:Math.max(0,t.coyote-n2),t.buffer>0&&t.coyote>0){t.vy=i2,t.buffer=t.coyote=0,t.grounded=!1,t.jumped=!0,r?.push(`jump`);let n=ny(e,ey(t.x),ty(t.z+r2.halfL+t.speed*.13),t.layer);`.SW`.includes(n)&&p4(e,t,`edge`,r);let i=t.clock%.75;a>=0&&Math.min(i,.75-i)<y2&&p4(e,t,`beat`,r)}i===`j`&&t.grounded&&(t.vy=a2,t.buffer=t.coyote=0,t.grounded=!1,t.jumped=!0,r?.push(`pad`));let l=t.jumped?l2:u2,u=u4(e,t,(t.vx+t.knock)*n2);t.knock=s4(t.knock,0,C2*n2);let d=l4(e,t.layer,t.clock,u,t.y,t.z,l);d.lanes.length?t.vx=t.knock=0:(t.x=u,t.y=d.lift);let f=t.z+t.speed*n2,p=ty(t.z),m=l4(e,t.layer,t.clock,t.x,t.y,f,l);if(!m.lanes.length)t.z=f,t.y=m.lift;else{let n=Ev(Math.min(...m.lanes))-1,r=Ev(Math.max(...m.lanes))+1,i=t.x+r2.halfW-n,a=r-(t.x-r2.halfW),o=i<a?t.x-i-_2:t.x+a+_2;if(Math.min(i,a)<d2&&!l4(e,t.layer,t.clock,o,t.y,f,l).lanes.length)t.x=o,t.z=f;else if(t.speed>f2){t.status=`crashed`;return}else t.speed=0}if(ty(t.z)!==p)for(let n of[-1,1]){let i=ey(t.x)+n,a=Math.abs(Ev(i)-t.x)-1-r2.halfW,o=n=>ry(e,i,n,t.clock,t.layer).some(([e,n])=>n>t.y+.4&&e<t.y+r2.height);a<.4&&t.speed>f2&&o(p+1)&&!o(p)&&p4(e,t,`near`,r)}ny(e,ey(t.x),ty(t.z),t.layer)===`g`&&t.y<x2&&(t.x=-t.x,t.vx=-t.vx,t.knock=-t.knock,t.y=12-r2.height-t.y,t.vy=-4,t.layer=+!t.layer,t.turn=1,t.rail=-1,t.shots=[],t.grounded=!1,t.jumped=!0,t.glide=t.spec.glide,t.buffer=t.coyote=0,r?.push(`gate`)),t.gliding=n.hold&&!t.grounded&&t.jumped&&t.vy<0&&t.glide>0,t.gliding&&(t.glide-=n2),t.vy-=e.gravity*(t.gliding?o2:1)*n2;let h=t.y+t.vy*n2,g=-1/0,_=1/0;if(c4(t.x,t.z,(n,r)=>{for(let[i,a]of ry(e,n,r,t.clock,t.layer))a<=t.y+_2&&(g=Math.max(g,a)),i>=t.y+r2.height-_2&&(_=Math.min(_,i))}),t.vy<=0&&h<=g?(!t.grounded&&t.vy<-2&&r?.push(`land`),t.y=g,t.vy=0,t.grounded=!0,t.jumped=!1,t.glide=t.spec.glide):(t.grounded=!1,t.vy>0&&h+r2.height>_?(t.y=_-r2.height,t.vy=0):t.y=h),t.y<-6){t.status=`fell`;return}if(e.hunts.length){let n=ty(t.z);if(t.hunter=e.hunts.some(e=>n>=e.from&&n<e.to)?Math.max(t.hunter+e.cruise*n4*n2,t.z-44):r4,t.hunter>t.z-1){t.status=`caught`;return}}if(e.shards.forEach((n,i)=>{t.shards&1<<i||!h4(n,t)||(t.shards|=1<<i,nv(e).refill!==`none`&&(t.energy=Math.min(3,t.energy+w2)),p4(e,t,`shard`,r))}),function(e,t,n){if(t.hurt=Math.max(0,t.hurt-n2),(t.flowLeft-=.016666666666666666)<=0&&(t.flow=t.flowLeft=0),!t.layer)for(let r of e.sentries){let i=t.z/4;if(i<r.from||i>r.to||(t.clock+r.offset)%T2>=.016666666666666666)continue;let a={lane:ey(t.x),row:ty(t.z+t.speed*T2),at:t.clock+T2};!t.grounded||t.speed<f2||a.row>r.to||!m4(e,a.lane,a.row)||(t.shots=[...t.shots,a],n?.push(`mark`))}for(let r of t.shots)t.clock>=r.at&&(t.shots=t.shots.filter(e=>e!==r),n?.push(`blast`),Math.abs(t.x-Ev(r.lane))<1.35&&Math.abs(t.z-(r.row+.5)*4)<4&&t.y<1.2?f4(t,E2.shot,n):Math.abs(t.x-Ev(r.lane))<3.2&&Math.abs(t.z-(r.row+.5)*4)<4&&p4(e,t,`dodge`,n));for(let r of e.scanners)!t.layer&&xv(r,t.clock)>0&&Math.abs(t.z-r.z)<r2.halfL&&t.y<.5&&f4(t,E2.beam,n);e.mines.forEach((r,i)=>{t.mines&1<<i||r.layer!==t.layer||Math.abs(r.z-t.z)>1.15||Math.abs(r.x-t.x)>.95||t.y>.75||(t.mines|=1<<i,t.vy<-1&&t.y>.15?(t.vy=7.5,t.grounded=!1,t.jumped=!0,t.glide=t.spec.glide,p4(e,t,`stomp`,n)):f4(t,E2.mine,n))}),e.cores.forEach((e,r)=>{t.cores&1<<r||t.health>=1||!h4(e,t)||(t.cores|=1<<r,t.health=Math.min(1,t.health+e4),n?.push(`repair`))})}(e,t,r),t.status!==`run`)return;if(t.fuel=Math.max(0,t.fuel-n2*t.speed/e.cruise/e.fuelSeconds),t.oxygen=Math.max(0,t.oxygen-n2/e.oxygenSeconds),t.oxygen<=0){t.status=`oxygen`;return}if(t.fuel<=0&&t.speed<.3){t.status=`fuel`;return}let v=e.checkpoints[t.checkpoint+1];v!==void 0&&t.grounded&&t.z>=v*4&&(t.checkpoint++,r?.push(`checkpoint`)),t.z>=e.finishZ&&t.grounded&&(t.status=`finished`)}var b4=1,x4=2,S4=[5,5,10],C4=.1,w4=async(e,t,n=1/0)=>{let r=new Blob([e]).stream().pipeThrough(t).getReader(),i=[];for(;;){let{done:e,value:t}=await r.read();if(e)return new Uint8Array(i);if(i.length+t.length>n)throw await r.cancel(),Error(`too long`);for(let e of t)i.push(e)}};async function T4(e){let t=[b4],n=e=>{for(;e>127;)t.push(e%128|128),e=Math.floor(e/128);t.push(e)},r=e=>{let r=new TextEncoder().encode(e);n(r.length),t.push(...r)};r(e.level.id),n(Tv(e.level)),r(e.ship.id),n(Math.round(e.time*100));let i=Math.ceil(e.ghost.length/3/x4);n(i);for(let t of[0,1,2]){let r=0,a=0;for(let o=0;o<i;o++){let i=Math.round(e.ghost[o*x4*3+t]/S4[t]),s=i-r,c=s-a;n(c<0?-c*2-1:c*2),r=i,a=s}}let a=await w4(new Uint8Array(t),new CompressionStream(`deflate-raw`));return btoa(String.fromCharCode(...a)).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}async function E4(e){try{if(e.length>24e3)return null;let t=await w4(Uint8Array.from(atob(e.replace(/-/g,`+`).replace(/_/g,`/`)),e=>e.charCodeAt(0)),new DecompressionStream(`deflate-raw`),2e5),n=0,r=()=>{if(n>=t.length)throw Error(`cut off`);return t[n++]},i=()=>{let e=0,t=1;for(let n=0;n<6;n++){let n=r();if(e+=(n&127)*t,n<128)return e;t*=128}throw Error(`bad number`)},a=()=>new TextDecoder().decode(Uint8Array.from({length:i()},r));if(r()!==b4)return null;let o=a(),s=i(),c=a(),l=i()/100,u=i(),d=Cy(o),f=t2.find(e=>e.id===c);if(!d&&o.endsWith(`-b`))return`old`;if(!d||!f)return null;if(s!==Tv(d))return`old`;if(u<2||u*3>t.length||Math.abs(u*x4*C4-l)>1)return null;let p=S4.map(e=>{let t=0,n=0;return Array.from({length:u},()=>{let r=i();return n+=r%2?-(r+1)/2:r/2,(t+=n)*e})});if(p[0].some(e=>Math.abs(e)>5e3)||p[1].some(e=>Math.abs(e)>5e3)||p[2].some(e=>e<-500||e>d.finishZ*100+5e3))return null;let m=[];for(let e=0;e<u;e++){let t=p.map(t=>t[e]),n=p.map(t=>t[e+1]??2*t[e]-t[e-1]),r=n[2]<t[2]||n[2]-t[2]>1200;m.push(...t,...t.map((e,t)=>r?e:Math.round((e+n[t])/2)))}return{level:d,ship:f,time:l,ghost:m}}catch{return null}}function e3(e,t,n){for(let r=2;r<e.length;r+=3)if(e[r]>=t*100)return n-(r-2)/3*C4;return null}var t3=new Map(xy.map(e=>[e.id,Tv(e)]));function n3(e){try{let t=JSON.parse(localStorage.getItem(e)??`null`);return t&&typeof t==`object`?t:{}}catch{return{}}}function r3(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var i3=e=>{let t=e??{};return{best:Number(t.best)||0,ghost:Array.isArray(t.ghost)?t.ghost:[]}};function a3(e){let t=n3(`driftspan.save.${e}`),n={};if(t.rev===t3.get(e)&&t.runs&&typeof t.runs==`object`)for(let[e,r]of Object.entries(t.runs))n[e]=i3(r);return{stars:Number(t.stars)&7,skipped:t.skipped===!0,runs:n}}var o3=(e,t)=>r3(`driftspan.save.${e}`,{...t,rev:t3.get(e)}),s3=n3(`driftspan.settings`),c3=!(`last`in s3),l3=e=>typeof e==`number`&&e>=0&&e<=100?e:100,q={lang:s3.lang===`tr`?`tr`:`en`,ship:typeof s3.ship==`string`?s3.ship:t2[0].id,paint:typeof s3.paint==`string`?s3.paint:``,trail:typeof s3.trail==`string`?s3.trail:``,ship2:typeof s3.ship2==`string`?s3.ship2:t2[0].id,master:l3(s3.master),music:l3(s3.music),effects:l3(s3.effects),quality:[`low`,`medium`,`high`].includes(s3.quality)?s3.quality:`auto`,text:s3.text===`large`||s3.text===`huge`?s3.text:`normal`,shapes:s3.shapes===!0,keys:s3.keys&&typeof s3.keys==`object`?s3.keys:{},shake:s3.shake!==!1,rumble:s3.rumble!==!1,openAll:s3.openAll===!0,grade:s3.grade===0||s3.grade===2?s3.grade:1,told:Array.isArray(s3.told)?s3.told.filter(e=>typeof e==`string`):[],last:typeof s3.last==`string`?s3.last:my[0].id},u3=()=>r3(`driftspan.settings`,q),d3=n3(`driftspan.stats`),f3=e=>typeof e==`number`&&e>0?Math.floor(e):0,p3=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`):[],m3={near:f3(d3.near),grind:f3(d3.grind),stomp:f3(d3.stomp),flow:f3(d3.flow),clean:f3(d3.clean),rival:f3(d3.rival),ships:p3(d3.ships),got:p3(d3.got)},h3=()=>r3(`driftspan.stats`,m3),g3=e=>(e&1)+(e>>1&1)+(e>>2&1),_3=[0,1,2],v3=e=>_3.reduce((t,n)=>t|a3(Ty(e,n).id).stars,0),y3=()=>my.reduce((e,t)=>e+g3(v3(t)),0),b3=(e,t)=>_3.some(n=>n>=t&&(a3(Ty(e,n).id).stars&1)==1);function x3(e){let t=wy(e),n=e=>my.find(t=>t.id===e);if(q.openAll||b3(t,0))return!0;if(t.bonus)return b3(n(t.bonus.after),0)&&y3()>=t.bonus.stars;let{roads:r}=uy[Ey(t)],i=r[r.indexOf(t.id)-1];return!i||b3(n(i),0)||a3(i).skipped}var S3=e=>q.openAll||y3()>=e.stars,C3=(e=q.ship)=>t2.find(t=>t.id===e&&S3(t))??t2[0],w3=()=>new Set([...my.filter(x3).map(e=>e.id),...t2.filter(S3).map(e=>e.id)]),T3={"first-light":[30.78,0xd3499bed],"stone-garden":[35.92,0x7de22631],"solar-current":[32.42,0x43f5fa68],crossroads:[43.47,0xbef7223c],"sun-gate":[39.83,0xd1df83f1],"glass-river":[40.75,0x7b01dae9],"iron-line":[43.8,0x7ee300ba],"low-bridge":[45.17,0xa2360cab],"black-ice":[36.17,0x70cda7d5],"frost-express":[40.25,0xdf6e5faa],heartbeat:[42.85,0xee02edf9],counterweight:[40.85,0x65ca294a],foundry:[47.42,644559571],switchyard:[41.62,0x3e9c8af6],"great-engine":[52.72,0xd1bdd348],"other-side":[49.53,0xf841eeb6],"mirror-lake":[37.35,0x6e58aad0],undertow:[34.95,0x5bf9cd08],"two-skies":[46.52,0x9268fc8c],hourglass:[43.12,0x706f4a24],"trade-winds":[37.2,0x7f15a4be],"high-line":[52.08,0x45045af2],weathervane:[42.5,0xe00eb7ce],needle:[51.48,0x6b1f0790],"storm-crown":[48.55,774501183],"long-night":[54.58,0x9d3d9472],"dead-fleet":[42.82,394518970],"shadow-run":[44.6,0xa3ed206a],"last-span":[60,0xc12233fe],warden:[61.1,0xaaf9676f],corkscrew:[31.38,0x56f054e8],crossfire:[36.02,0xc46336e9],featherfall:[37.45,0xb2eebe53],"first-light-n":[28.02,0xd3499bed],"stone-garden-n":[34.43,0x7de22631],"solar-current-n":[32.42,0x43f5fa68],"crossroads-n":[41.23,0xb0e58c70],"sun-gate-n":[37.73,0x3cb0de38],"glass-river-n":[35.32,564866438],"iron-line-n":[42.2,0x673e4729],"low-bridge-n":[42.42,0xe74accbc],"black-ice-n":[35.62,0x9c76d916],"frost-express-n":[38.42,0xd253da2],"heartbeat-n":[38.25,557172367],"counterweight-n":[36.12,0xdd52648d],"foundry-n":[40.37,0xea536dad],"switchyard-n":[39.08,792093691],"great-engine-n":[47.93,0x42182677],"other-side-n":[43.05,0xdff1fbd1],"mirror-lake-n":[32.7,0x68952db],"undertow-n":[30.7,0xbf5981d0],"two-skies-n":[40.47,0xead445d8],"hourglass-n":[38.35,0x73bcb650],"trade-winds-n":[31.98,0x720d0599],"high-line-n":[41.93,590475259],"weathervane-n":[35.97,0x5f92843d],"needle-n":[45.35,0x747668da],"storm-crown-n":[42.2,0xa2662533],"long-night-n":[46,403183864],"dead-fleet-n":[35.92,269011864],"shadow-run-n":[37.88,0xb9fc69d9],"last-span-n":[50.5,0x6b2f8706],"warden-n":[53.97,0xe5c28a83],"corkscrew-n":[31.75,697849174],"crossfire-n":[34.25,0xe781095a],"featherfall-n":[30.43,0xdc7d836d],"first-light-a":[24.6,753138743],"stone-garden-a":[30.38,0xf4eabb57],"solar-current-a":[29.08,906206215],"crossroads-a":[40.65,650856033],"sun-gate-a":[35.65,0x74ee9c46],"glass-river-a":[34,0xfa175f48],"iron-line-a":[40.67,0xf76efc10],"low-bridge-a":[40.45,0x940a36d8],"black-ice-a":[32.52,0x501b7915],"frost-express-a":[36.88,0x5171a284],"heartbeat-a":[38.27,0x94b000b1],"counterweight-a":[35.4,778620813],"foundry-a":[39.67,0xf9c9dac1],"switchyard-a":[36.67,599840677],"great-engine-a":[45.53,0xdadc0fd1],"other-side-a":[40.25,0x5d45823a],"mirror-lake-a":[31.32,0xf84213fb],"undertow-a":[28.52,45091419],"two-skies-a":[39.02,0x79b00c04],"hourglass-a":[35.77,0x436f7fa6],"trade-winds-a":[30.65,345031664],"high-line-a":[41.3,798355457],"weathervane-a":[35.3,37905309],"needle-a":[43.45,0x80e45223],"storm-crown-a":[41.08,0xe72eb394],"long-night-a":[44.22,648705853],"dead-fleet-a":[36.13,0x63ca1b99],"shadow-run-a":[36.45,0xfdf49289],"last-span-a":[50.38,0x883d8daf],"warden-a":[50.68,0xee436033],"corkscrew-a":[29.6,0xcb85ae4b],"crossfire-a":[33.27,0xdd6f3358],"featherfall-a":[30.88,0x63fcee51]},E3=[`bronze`,`silver`,`gold`,`ace`],e6=e=>Math.round(e*10);function t6(e){let t=(T3[e.id]??T3[e.base])[0],n=e=>e6(e)/10;return[n(e.finishZ/e.cruise*1.05),e.goldTime,n(Math.min(t*1.08,e.goldTime-.5)),n(t*1.035)]}var n6=(e,t)=>t6(e).filter(e=>e6(t)<=e6(e)).length;function r6(e){return Object.entries(a3(e.id).runs).filter(([,e])=>e.best>0).map(([e,t])=>({ship:e,...t})).sort((e,t)=>e.best-t.best)[0]}var i6=e=>{let t=r6(e);return t?n6(e,t.best):0},a6=[{id:`factory`,name:{en:`Original`,tr:`Özgün`}},{id:`glacier`,name:{en:`Glacier`,tr:`Buzul`},hull:0xd6ecf7,accent:3112912},{id:`coral`,name:{en:`Coral`,tr:`Mercan`},hull:0xffc7b0,accent:0xe0364f},{id:`ember`,name:{en:`Ember`,tr:`Kor`},hull:3420207,accent:0xff6a1f},{id:`orchid`,name:{en:`Orchid`,tr:`Orkide`},hull:0xe6cdf2,accent:0x9a35c9},{id:`midnight`,name:{en:`Midnight`,tr:`Gece mavisi`},hull:2043747,accent:0xf2c14e},{id:`gilded`,name:{en:`Gilded`,tr:`Altın kaplama`},hull:0xf0b63c,accent:3810312,metal:.75},{id:`umbra`,name:{en:`Umbra`,tr:`Gölge`},hull:1709344,accent:0xff2f4f}],o6=[{id:`plain`,name:{en:`None`,tr:`Yok`}},{id:`comet`,name:{en:`Comet`,tr:`Kuyruklu yıldız`},from:0xfff0c0,to:0xff8a3c},{id:`neon`,name:{en:`Neon`,tr:`Neon`},from:8256767,to:2059263},{id:`aurora`,name:{en:`Aurora`,tr:`Kutup ışığı`},from:7208880,to:9063935},{id:`dusk`,name:{en:`Dusk`,tr:`Alacakaranlık`},from:0xff9ad5,to:8007648},{id:`rival`,name:{en:`Rival`,tr:`Rakip`},from:0xffe14d,to:0xe01f2e},{id:`prism`,name:{en:`Prism`,tr:`Prizma`},from:0xff5a5a,to:5929983,rainbow:!0}],s6=e=>my.filter(t=>[0,1,2].some(n=>i6(Ty(t,n))>=e)).length,c6=hy.at(-1),l6=4,u6=[{id:`maiden`,prize:`glacier`,of:1,now:()=>my.filter(e=>b3(e,0)).length,name:{en:`Maiden flight`,tr:`İlk uçuş`},note:{en:`Finish a road`,tr:`Bir yolu bitir`}},{id:`sparks`,prize:`comet`,of:3,now:()=>my.filter(e=>v3(e)&2).length,name:{en:`Spark hunter`,tr:`Kıvılcım avcısı`},note:{en:`Collect every spark on 3 roads`,tr:`3 yolda bütün kıvılcımları topla`}},{id:`near`,prize:`coral`,of:40,now:()=>m3.near,name:{en:`Close shaves`,tr:`Kıl payı`},note:{en:`Pass 40 obstacles by a hair`,tr:`40 engelin kıl payı yanından geç`}},{id:`grind`,prize:`neon`,of:25,now:()=>m3.grind,name:{en:`Rail rider`,tr:`Ray ustası`},note:{en:`Land on 25 rails`,tr:`25 raya kon`}},{id:`clean`,prize:`ember`,of:1,now:()=>m3.clean,name:{en:`Steady hands`,tr:`Sağlam eller`},note:{en:`Finish road 5 or a later one without a single loss`,tr:`5. yolu veya sonrakilerden birini hiç gemi kaybetmeden bitir`}},{id:`flow`,prize:`aurora`,of:10,now:()=>m3.flow,name:{en:`In the flow`,tr:`Akışta`},note:{en:`Reach a flow of 10`,tr:`10 akışa ulaş`}},{id:`stomp`,prize:`orchid`,of:15,now:()=>m3.stomp,name:{en:`Springboard`,tr:`Tramplen`},note:{en:`Bounce off 15 mines`,tr:`15 mayının üstünden sek`}},{id:`ships`,prize:`dusk`,of:t2.length,now:()=>t2.filter(e=>m3.ships.includes(e.id)||xy.some(t=>a3(t.id).runs[e.id])).length,name:{en:`Test pilot`,tr:`Test pilotu`},note:{en:`Finish a road with each ship`,tr:`Her gemiyle bir yol bitir`}},{id:`rival`,prize:`rival`,of:1,now:()=>m3.rival,name:{en:`Rivals`,tr:`Rakipler`},note:{en:`Beat the ghost in a challenge link`,tr:`Bağlantıyla gelen bir hayaleti geç`}},{id:`finale`,prize:`midnight`,of:1,now:()=>+!!b3(c6,0),name:{en:`The far end`,tr:`Yolun sonu`},note:{en:`Finish “${c6.name.en}”`,tr:`“${c6.name.tr}” yolunu bitir`}},{id:`night`,prize:`umbra`,of:5,now:()=>my.filter(e=>b3(e,2)).length,name:{en:`Night flight`,tr:`Gece uçuşu`},note:{en:`Finish 5 roads on Ace`,tr:`5 yolu Usta zorluğunda bitir`}},{id:`gold`,prize:`gilded`,of:8,now:()=>s6(3),name:{en:`Gold rush`,tr:`Altına hücum`},note:{en:`Win gold on 8 roads`,tr:`8 yolda altın madalya al`}},{id:`ace`,prize:`prism`,of:5,now:()=>s6(4),name:{en:`Against the clock`,tr:`Zamana karşı`},note:{en:`Win ace on 5 roads`,tr:`5 yolda usta madalyası al`}}],d6=e=>m3.got.includes(e.id);function f6(){let e=u6.filter(e=>!d6(e)&&e.now()>=e.of);return e.length&&(m3.got.push(...e.map(e=>e.id)),h3()),e}var p6=e=>q.openAll||u6.some(t=>t.prize===e&&d6(t)),m6=e=>e===a6[0]||p6(e.id),h6=e=>e===o6[0]||p6(e.id),g6=()=>a6.find(e=>e.id===q.paint&&m6(e))??a6[0],_6=()=>o6.find(e=>e.id===q.trail&&h6(e))??o6[0],v6=e=>`#${e.toString(16).padStart(6,`0`)}`;function y6(e){let t=a6.find(t=>t.id===e),n=o6.find(t=>t.id===e),r=t===a6[0]?`linear-gradient(135deg, #f3ead6 55%, #d9702b 55%)`:t?.hull===void 0?n?.rainbow?`linear-gradient(90deg, #ff5a5a, #ffd65a, #5aff8c, #5ac8ff, #b05aff)`:n?.from===void 0?``:`linear-gradient(90deg, ${v6(n.from)}, ${v6(n.to)})`:`linear-gradient(135deg, ${v6(t.hull)} 55%, ${v6(t.accent)} 55%)`;return`<i class="swatch ${n?`long`:``} ${r?``:`none`}" style="${r?`background:${r}`:``}"></i>`}var b6=e=>(a6.find(t=>t.id===e)??o6.find(t=>t.id===e)).name,x6={tagline:{en:`Reach the far end of roads that hang in the void.`,tr:`Boşlukta asılı yolların sonuna ulaş.`},play:{en:`Fly`,tr:`Uç`},best:{en:`Best`,tr:`Rekor`},stars:{en:`stars`,tr:`yıldız`},controls:{en:`← → road, ↑ ↓ world, G difficulty, Enter to fly`,tr:`← → yol, ↑ ↓ dünya, G zorluk, Enter ile uç`},lockedMain:{en:`Finish “{0}” first.`,tr:`Önce “{0}” bölümünü bitir.`},lockedBonus:{en:`Side road: finish “{0}” and collect {1} stars (you have {2}).`,tr:`Yan yol: “{0}” bölümünü bitir ve {1} yıldız topla (şu an {2}).`},skippedNote:{en:`Skipped for now. It is still waiting for you.`,tr:`Şimdilik geçildi. Seni bekliyor.`},ship:{en:`Ship`,tr:`Gemi`},shipLocked:{en:`{0} stars`,tr:`{0} yıldız`},on:{en:`On`,tr:`Açık`},off:{en:`Off`,tr:`Kapalı`},supply:{en:`Supplies`,tr:`İkmal`},hull:{en:`Hull`,tr:`Gövde`},energy:{en:`Rewind`,tr:`Geri sar`},sparks:{en:`Sparks`,tr:`Kıvılcım`},paused:{en:`Paused`,tr:`Durakladı`},resume:{en:`Resume`,tr:`Devam et`},restart:{en:`Start over`,tr:`Baştan başla`},map:{en:`Map`,tr:`Harita`},skip:{en:`Skip for now`,tr:`Şimdilik geç`},won:{en:`{0} complete`,tr:`{0} tamam`},next:{en:`Next road`,tr:`Sonraki yol`},again:{en:`Fly again`,tr:`Tekrar uç`},finished:{en:`Finished`,tr:`Bölüm bitti`},clean:{en:`without a single loss`,tr:`hiç düşmeden`},tries:{en:`lost the ship {0}×`,tr:`gemi {0} kez kaybedildi`},time:{en:`Time {0}, target {1}`,tr:`Süre {0}, hedef {1}`},record:{en:`new record`,tr:`yeni rekor`},bestFlow:{en:`Longest flow: {0}`,tr:`En uzun akış: {0}`},slowNote:{en:`Slow mode earns no time star and no record.`,tr:`Yavaş modda süre yıldızı ve rekor sayılmaz.`},unlocked:{en:`Unlocked: {0}`,tr:`Açıldı: {0}`},fell:{en:`Lost to the void`,tr:`Boşluğa düştün`},crashed:{en:`Hit too fast: slow down with {0}`,tr:`Hızlı çarptın, yavaşlamak için: {0}`},short:{en:`Jump fell short: hold the key to glide`,tr:`Zıplayış kısa kaldı: basılı tutup süzül`},caught:{en:`The road fell away behind you: do not slow down there`,tr:`Arkandaki yol çöktü: orada yavaşlama`},warden:{en:`Warden`,tr:`Bekçi`},huntOn:{en:`It is behind you. Do not slow down!`,tr:`Arkanda. Yavaşlama!`},huntOff:{en:`You shook it off`,tr:`Atlattın`},grade:{en:`Difficulty`,tr:`Zorluk`},lives:{en:`Ships`,tr:`Can`},locked:{en:`locked`,tr:`kilitli`},worlds:{en:`Worlds`,tr:`Dünyalar`},startOver:{en:`No ships left: the road starts over`,tr:`Can kalmadı, yol baştan başlıyor`},calmHint:{en:`Too hard? The pause menu can switch this road to Calm.`,tr:`Zor geldiyse duraklatma menüsünden bu yolu Sakin yapabilirsin.`},toCalm:{en:`Fly it on Calm`,tr:`Sakin zorlukta uç`},costsShip:{en:`−1 ship`,tr:`−1 can`},noSlow:{en:`No slow mode on Ace`,tr:`Usta zorluğunda yavaş mod yok`},worldDone:{en:`World complete: {0}`,tr:`Dünya tamamlandı: {0}`},worldOf:{en:`World {0}: {1}`,tr:`{0}. dünya: {1}`},noSupply:{en:`Out of supplies: green tiles refill them`,tr:`İkmal bitti: yeşil kareler doldurur`},anyKey:{en:`Press any key to fly`,tr:`Uçmak için bir tuşa bas`},toMenu:{en:`Esc for the menu`,tr:`Menü için Esc`},tapFly:{en:`Tap to fly`,tr:`Uçmak için dokun`},touchSteer:{en:`Drag on the left`,tr:`Solda sürükle`},touchJump:{en:`Tap on the right`,tr:`Sağa dokun`},touchGlide:{en:`Hold on the right`,tr:`Sağda basılı tut`},touchPace:{en:`Drag up or down on the left`,tr:`Solda yukarı veya aşağı sürükle`},loadFailed:{en:`The game could not be loaded. Check the connection and reload the page.`,tr:`Oyun yüklenemedi. Bağlantıyı kontrol edip sayfayı yenile.`},wrecked:{en:`Hull destroyed`,tr:`Gövde dağıldı`},rewinding:{en:`Rewinding`,tr:`Geri sarılıyor`},checkpoint:{en:`Checkpoint`,tr:`Kontrol noktası`},mute:{en:`Sound off`,tr:`Sesler kapalı`},unmute:{en:`Sound on`,tr:`Sesler açık`},musicOn:{en:`Music on`,tr:`Müzik açık`},musicOff:{en:`Music off`,tr:`Müzik kapalı`},slowOn:{en:`Slow mode on`,tr:`Yavaş mod açık`},slowOff:{en:`Slow mode off`,tr:`Yavaş mod kapalı`},slowTag:{en:`slow`,tr:`yavaş`},stuck:{en:`Stuck? The pause menu has a slow mode.`,tr:`Zorlandıysan duraklatma menüsünde yavaş mod var.`},stuckSkip:{en:`Stuck? The pause menu has a slow mode, and you can skip for now.`,tr:`Zorlandıysan duraklatma menüsünden yavaş modu açabilir veya yolu şimdilik geçebilirsin.`},flow:{en:`Flow`,tr:`Akış`},edge:{en:`Last moment`,tr:`Son anda`},near:{en:`Close shave`,tr:`Kıl payı`},dodge:{en:`Dodged`,tr:`Kaçtın`},stomp:{en:`Bounced`,tr:`Sektin`},grind:{en:`On the rail`,tr:`Raydasın`},beat:{en:`On the beat`,tr:`Tam vuruşta`},flowPaid:{en:`Flow: + rewind`,tr:`Akış: + geri sarma`},repair:{en:`Hull repaired`,tr:`Gövde onarıldı`},hit:{en:`Hit`,tr:`Vuruldun`},player1:{en:`Player 1`,tr:`1. Oyuncu`},player2:{en:`Player 2`,tr:`2. Oyuncu`},race:{en:`Race`,tr:`Yarış`},duelBlurb:{en:`First to the end wins. Ram the other ship from the side to push it off; sparks give a short boost. No stars here.`,tr:`Sona ilk varan kazanır. Diğer gemiye yandan çarparak onu yoldan itebilirsin; kıvılcımlar kısa bir hız verir. Bu modda yıldız yok.`},keysBoth:{en:`Arrows or WASD, Space to jump`,tr:`Oklar veya WASD, zıplamak için Boşluk`},keysWasd:{en:`WASD, Space to jump`,tr:`WASD, zıplamak için Boşluk`},keysPad:{en:`Gamepad: stick, triggers for speed, A to jump`,tr:`Gamepad: çubuk, hız için tetikler, zıplamak için A`},keysArrows:{en:`Arrows, Enter to jump`,tr:`Oklar, zıplamak için Enter`},controlsPick:{en:`Controls`,tr:`Kontroller`},sharePad:{en:`Keyboard + gamepad`,tr:`Klavye + gamepad`},shareKeys:{en:`Same keyboard`,tr:`Aynı klavye`},noPad:{en:`Waiting for a gamepad: connect it and press any button on it.`,tr:`Gamepad bekleniyor: bağlayıp herhangi bir tuşuna bas.`},keysNote:{en:`Two people, one keyboard. Player 2 can also jump with 0 on the number pad.`,tr:`İki kişi, tek klavye. 2. oyuncu sayı takımındaki 0 ile de zıplayabilir.`},padShips:{en:`LB and RB change ship`,tr:`LB ve RB gemi değiştirir`},go:{en:`Go!`,tr:`Uç!`},first:{en:`1st`,tr:`1.`},second:{en:`2nd`,tr:`2.`},tally:{en:`Pushed off {0}, falls {1}`,tr:`Düşürdüğü {0}, düştüğü {1}`},pushed:{en:`You pushed them off!`,tr:`Rakibi düşürdün!`},pushedOff:{en:`Pushed off!`,tr:`İtilip düştün!`},duelCrash:{en:`Crashed`,tr:`Çarptın`},winner:{en:`{0} wins`,tr:`{0} kazandı`},rematch:{en:`Rematch`,tr:`Rövanş`},wins:{en:`Races won`,tr:`Kazanılan yarış`},pushes:{en:`Pushed off`,tr:`Rakibi düşürme`},falls:{en:`Falls`,tr:`Düşme`},padLost:{en:`The gamepad is disconnected.`,tr:`Gamepad bağlantısı koptu.`},continue:{en:`Continue`,tr:`Devam et`},solo:{en:`Single player`,tr:`Tek kişilik`},soloNote:{en:`{0} roads in {1} worlds`,tr:`{1} dünyada {0} yol`},duo:{en:`Two players`,tr:`İki kişilik`},duoNote:{en:`Race on a split screen`,tr:`Bölünmüş ekranda yarış`},bronze:{en:`Bronze`,tr:`Bronz`},silver:{en:`Silver`,tr:`Gümüş`},gold:{en:`Gold`,tr:`Altın`},ace:{en:`Ace`,tr:`Usta`},medals:{en:`Time medals`,tr:`Süre madalyaları`},medalNext:{en:`{0}: {1}`,tr:`{0}: {1}`},share:{en:`Challenge a friend`,tr:`Arkadaşına meydan oku`},copied:{en:`Link copied`,tr:`Bağlantı kopyalandı`},copyThis:{en:`Copy this link`,tr:`Bu bağlantıyı kopyala`},dare:{en:`Can you beat this?`,tr:`Bunu geçebilir misin?`},dareText:{en:`{0} in {1}. The orange ghost flies with you.`,tr:`{0}, {1}. Turuncu hayalet seninle uçacak.`},dareGo:{en:`Take the challenge`,tr:`Meydan okumayı kabul et`},dareLearn:{en:`New here? Start with the first road`,tr:`Yeni misin? İlk yolla başla`},dareBack:{en:`To the challenge`,tr:`Meydan okumaya geç`},dareWon:{en:`Challenge won by {0} s!`,tr:`Meydan okumayı {0} sn farkla kazandın!`},dareLost:{en:`{0} s behind the challenge`,tr:`Meydan okumanın {0} sn gerisindesin`},dareOld:{en:`This challenge was flown on an older version of the road, so it no longer counts.`,tr:`Bu meydan okuma yolun eski bir sürümünde uçulmuş, artık geçerli değil.`},dareBad:{en:`This challenge link is broken. Ask for a new one.`,tr:`Meydan okuma bağlantısı bozuk. Yenisini iste.`},hangar:{en:`Hangar`,tr:`Hangar`},hangarNote:{en:`Colours and achievements ({0} / {1})`,tr:`Renkler ve başarımlar ({0} / {1})`},looks:{en:`Your ship`,tr:`Gemin`},paint:{en:`Colour`,tr:`Renk`},trail:{en:`Trail`,tr:`İz`},goals:{en:`Achievements`,tr:`Başarımlar`},goalsNote:{en:`Each one earns a colour or a trail.`,tr:`Her biri bir renk veya iz kazandırır.`},achieved:{en:`Achievement: {0}. New in the hangar: {1}`,tr:`Başarım: {0}. Hangarda yeni: {1}`},isLocked:{en:`{0}, locked`,tr:`{0}, kilitli`},settings:{en:`Settings`,tr:`Ayarlar`},help:{en:`How to play`,tr:`Nasıl oynanır`},close:{en:`Close`,tr:`Kapat`},menu:{en:`Main menu`,tr:`Ana menü`},menuKeys:{en:`↑ ↓ to choose, Enter to select`,tr:`↑ ↓ ile seç, Enter ile onayla`},sound:{en:`Sound`,tr:`Ses`},master:{en:`Overall`,tr:`Genel`},musicVolume:{en:`Music`,tr:`Müzik`},effects:{en:`Effects`,tr:`Efektler`},display:{en:`Display and feel`,tr:`Görüntü ve his`},languageName:{en:`Language`,tr:`Dil`},quality:{en:`Graphics`,tr:`Grafik`},qualityNote:{en:`Lower it if the game stutters`,tr:`Oyun takılıyorsa düşür`},low:{en:`Low`,tr:`Düşük`},medium:{en:`Medium`,tr:`Orta`},high:{en:`High`,tr:`Yüksek`},fullscreen:{en:`Full screen`,tr:`Tam ekran`},shake:{en:`Camera shake`,tr:`Kamera sarsıntısı`},rumble:{en:`Vibration`,tr:`Titreşim`},auto:{en:`Automatic`,tr:`Otomatik`},textSize:{en:`Text size`,tr:`Yazı boyutu`},normal:{en:`Normal`,tr:`Normal`},large:{en:`Large`,tr:`Büyük`},huge:{en:`Largest`,tr:`En büyük`},shapes:{en:`Shapes on the road`,tr:`Yolda şekiller`},shapesNote:{en:`Signs on tiles that differ only by colour, from the next flight on`,tr:`Yalnızca renkle ayrılan karelere işaret koyar, sonraki uçuşta görünür`},keysTitle:{en:`Keys for one player`,tr:`Tek kişilik tuşlar`},keyChange:{en:`Change`,tr:`Değiştir`},keyPress:{en:`Press a key`,tr:`Bir tuşa bas`},left:{en:`Left`,tr:`Sola`},right:{en:`Right`,tr:`Sağa`},keysReset:{en:`Default keys`,tr:`Varsayılan tuşlar`},keysResetNote:{en:`Brings back arrows, WASD and Space`,tr:`Oklara, WASD ve Boşluk tuşuna döner`},progress:{en:`Progress`,tr:`İlerleme`},openAllName:{en:`Everything unlocked`,tr:`Tüm kilitler açık`},openAllNote:{en:`Fly any road with any ship`,tr:`Her yolda her gemiyle uç`},reset:{en:`Start from zero`,tr:`Sıfırdan başla`},resetNote:{en:`Deletes all stars, times, ghosts and achievements`,tr:`Bütün yıldızları, süreleri, hayaletleri ve başarımları siler`},resetSure:{en:`This cannot be undone. Are you sure?`,tr:`Geri alınamaz. Emin misin?`},resetDo:{en:`Reset`,tr:`Sıfırla`},resetYes:{en:`Yes, delete`,tr:`Evet, sil`},space:{en:`Space`,tr:`Boşluk`},or:{en:`or`,tr:`veya`},keyboard:{en:`Keyboard`,tr:`Klavye`},touchKeys:{en:`Touch`,tr:`Dokunmatik`},touchHelp:{en:`Drag anywhere on the left half to steer; up and down change the speed. Tap the right half to jump and hold it to glide.`,tr:`Yönlenmek için sol yarıda herhangi bir yerde sürükle; yukarı ve aşağı hızı değiştirir. Zıplamak için sağ yarıya dokun, süzülmek için basılı tut.`},helpGoal:{en:`The ship flies by itself. Steer, jump the gaps and reach the end of the road.`,tr:`Gemi kendi kendine ilerler. Yön ver, boşlukların üstünden zıpla, yolun sonuna ulaş.`},steer:{en:`Steer`,tr:`Yön`},jumpGlide:{en:`Jump, hold to glide`,tr:`Zıpla, basılı tutup süzül`},faster:{en:`Faster`,tr:`Hızlan`},slower:{en:`Slower`,tr:`Yavaşla`},pauseKey:{en:`Pause`,tr:`Duraklat`},checkpointKey:{en:`Back to the checkpoint`,tr:`Kontrol noktasına dön`},slowKey:{en:`Slow mode`,tr:`Yavaş mod`},soundKeys:{en:`Music / all sound`,tr:`Müzik / tüm sesler`},road:{en:`On the road`,tr:`Yolda`},helpGrades:{en:`Pick a difficulty on the map. Calm never sends you back to the start, Normal gives you three ships per road, Ace only one. A road finished on any of them opens the next one in its world.`,tr:`Zorluğu haritada seçersin. Sakin seni hiç başa döndürmez, Normal yol başına üç can verir, Usta yalnızca bir. Hangisinde bitirirsen bitir, o dünyanın sonraki yolu açılır.`},helpFuel:{en:`Supplies run down as you fly; green tiles refill them.`,tr:`İkmal uçtukça azalır; yeşil kareler doldurur.`},helpRewind:{en:`After a fall or a crash one rewind charge takes you a few seconds back. Sparks refill it. Ace has no rewind.`,tr:`Düşünce veya çarpınca bir geri sarma hakkı seni birkaç saniye geriye alır. Kıvılcımlar doldurur. Usta zorluğunda geri sarma yoktur.`},helpHull:{en:`Shots, mines and beams wear the hull down; pink cores repair it.`,tr:`Atış, mayın ve ışın gövdeyi yıpratır; pembe çekirdekler onarır.`},helpStars:{en:`Three stars per road: finish it, collect every spark, beat the target time.`,tr:`Her yolda üç yıldız: bitir, bütün kıvılcımları topla, hedef süreyi geç.`},helpMedals:{en:`Your best time also wins a medal: bronze, silver, gold or ace. Checkpoints show how far you are from the ghost.`,tr:`En iyi süren madalya da kazandırır: bronz, gümüş, altın veya usta. Kontrol noktaları hayaletle arandaki farkı gösterir.`},helpBars:{en:`Roll under striped bars; never jump there.`,tr:`Çizgili kirişlerin altından geç, orada zıplama.`},helpRails:{en:`Rails hold the ship; only a jump leaves them.`,tr:`Raylar gemiyi tutar, yalnızca zıplayarak ayrılırsın.`},helpWind:{en:`Wind only moves a ship in the air. Pennants show which way it blows.`,tr:`Rüzgâr yalnızca havadaki gemiyi iter. Yönünü flamalar gösterir.`},helpHunt:{en:`When the Warden hunts you, the road behind falls away. At normal speed you always escape.`,tr:`Bekçi peşindeyken arkandaki yol çöker. Normal hızda hep kaçabilirsin.`},helpGates:{en:`Purple gates drop you onto the road overhead.`,tr:`Mor kapılar seni tepedeki yola düşürür.`}},S6=e=>e[q.lang],J=(e,...t)=>S6(x6[e]).replace(/\{(\d)\}/g,(e,n)=>String(t[Number(n)]??``));function C6(){document.documentElement.lang=q.lang;for(let e of document.querySelectorAll(`[data-t]`))e.textContent=J(e.dataset.t)}var w6=()=>new dc(new Float32Array(8),2,1,T,g),T6={tPos:{value:w6()},tSlope:{value:w6()},tRows:{value:2},tShip:{value:new ir},tShipSlope:{value:new B},pulse:{value:0},pulseColor:{value:new W}},E6=`
uniform sampler2D tPos, tSlope; uniform float tRows; uniform vec4 tShip; uniform vec2 tShipSlope;
vec4 trackAt(float z) {
  float u = clamp(z / 4., 0., tRows - 1.001), f = fract(u); int r = int(u);
  vec4 a = texelFetch(tPos, ivec2(r, 0), 0), b = texelFetch(tPos, ivec2(r + 1, 0), 0);
  vec4 ma = texelFetch(tSlope, ivec2(r, 0), 0) * 4., mb = texelFetch(tSlope, ivec2(r + 1, 0), 0) * 4.;
  float g = f * f, h = g * f;
  return (2. * h - 3. * g + 1.) * a + (h - 2. * g + f) * ma + (3. * g - 2. * h) * b + (h - g) * mb;
}
vec3 bendPoint(vec3 w) {
  vec4 p = trackAt(-w.z); float d = -w.z - tShip.w, c = cos(p.z), n = sin(p.z);
  vec2 q = p.xy + sign(w.x) * p.w * vec2(1., ${av}) - tShip.xy - tShipSlope * d + vec2(c * w.x - n * w.y, n * w.x + c * w.y);
  c = cos(tShip.z); n = sin(tShip.z);
  return vec3(c * q.x + n * q.y, c * q.y - n * q.x, w.z);
}
`,eb=G.project_vertex.replace(`mvPosition = modelViewMatrix * mvPosition;`,`vec4 bentFrom = modelMatrix * mvPosition; bentZ = -bentFrom.z; mvPosition = viewMatrix * vec4(bendPoint(bentFrom.xyz), 1.);`);function tb(e){e.traverse(e=>{e instanceof Ts&&(function(e){let{pulse:t,fade:n,arm:r}=e.userData;e.customProgramCacheKey=()=>`bend-${!!t}-${!!n}-${!!r}`,e.onBeforeCompile=e=>{Object.assign(e.uniforms,T6,r&&{arm:r}),e.vertexShader=`varying float bentZ;${r?`uniform float arm;${E6.replace(`sign(w.x)`,`arm`)}`:E6}${e.vertexShader.replace(`#include <project_vertex>`,eb)}`,t&&(e.fragmentShader=`varying float bentZ; uniform float pulse; uniform vec3 pulseColor;
${e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 float wave = fract(bentZ / 60. - pulse); totalEmissiveRadiance += pulseColor * (pow(wave, 14.) * .5);`)}`),n&&(e.fragmentShader=e.fragmentShader.replace(`#include <fog_fragment>`,`#include <fog_fragment>
 gl_FragColor.a *= 1. - smoothstep(110., 240., vFogDepth);`))}}(e.material),e.frustumCulled=!1)})}function nb(e,t,n,r,i){let a=sv(e,t,n);T6.tShip.value.set(a[0],a[1],a[2],t),T6.tShipSlope.value.set(a[3],a[4]),T6.pulse.value=r,i?.rotation.set(-Math.atan(a[4]),Math.atan(a[3]),-a[2],`ZXY`)}var rb=[{file:`first-light`,from:36,to:84,roads:[`first-light`,`trade-winds`]},{file:`stone-garden`,from:54,to:78,roads:[`stone-garden`]},{file:`solar-current`,from:57,to:81,roads:[`solar-current`,`low-bridge`]},{file:`glass-river`,from:36,to:84,roads:[`glass-river`,`two-skies`]},{file:`high-line`,from:45,to:93,roads:[`high-line`,`needle`]},{file:`heartbeat`,from:24,to:48,roads:[`heartbeat`,`switchyard`]},{file:`foundry`,from:57,to:81,roads:[`foundry`,`shadow-run`]},{file:`long-night`,from:39,to:87,roads:[`long-night`]},{file:`corkscrew`,from:27,to:75,roads:[`corkscrew`,`undertow`,`crossroads`]},{file:`crossfire`,from:57,to:81,roads:[`crossfire`,`last-span`]},{file:`featherfall`,from:48,to:72,roads:[`featherfall`,`black-ice`,`other-side`]},{file:`sun-gate`,from:57,to:81,drums:!0,roads:[`sun-gate`]},{file:`frost-express`,from:42,to:90,roads:[`frost-express`,`iron-line`]},{file:`great-engine`,from:48,to:72,drums:!0,roads:[`great-engine`,`counterweight`]},{file:`hourglass`,from:36,to:84,roads:[`hourglass`,`mirror-lake`]},{file:`storm-crown`,from:57,to:81,roads:[`storm-crown`,`weathervane`]},{file:`warden`,from:45,to:93,roads:[`warden`,`dead-fleet`]},{file:`map`,from:42,to:90,roads:[`map`]}],ib=3/32,ab=rb.length-1,ob=e=>Math.max(0,rb.findIndex(t=>t.roads.includes(e))),sb=.4,cb=[0,3,5,7,10],lb=[[0,0,3,4],[0,2,1,3],[0,3,1,4],[0,4,3,2]],ub=rb,db=class{held=new Map;load;constructor(e){this.load=e}want(e){let t=this.held.get(e);if(t&&t!==`failed`)this.held.delete(e),this.held.set(e,t);else{this.held.set(e,`loading`);for(let e of[...this.held.keys()].filter(e=>e!==ab).slice(0,-2))this.held.delete(e);this.load(ub[e].file).then(t=>{this.held.has(e)&&this.held.set(e,t)},t=>{console.warn(t),this.held.has(e)&&this.held.set(e,`failed`)})}}get(e){let t=this.held.get(e);return t instanceof AudioBuffer?t:void 0}failed(e){return this.held.get(e)===`failed`}},fb=class{timer=0;step=0;world=0;clock=0;at=0;rate=1;out;noise;intensity=0;ctx;master;tapes;tape=null;constructor(e,t,n){this.ctx=e,this.master=t,this.tapes=n,this.out=e.createGain(),this.out.gain.value=.5;let r=e.createDelay(1),i=e.createGain();r.delayTime.value=.36,i.gain.value=.33,this.out.connect(t),this.out.connect(r),r.connect(i),i.connect(r),i.connect(t),this.noise=e.createBuffer(1,e.sampleRate*.2,e.sampleRate);let a=this.noise.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=Math.random()*2-1}start(e){this.stop(),this.world=e,this.tapes.want(e),this.step=Math.ceil(this.now()/ib),this.timer=window.setInterval(()=>this.schedule(),40)}stop(){clearInterval(this.timer),this.timer=0,this.cut()}schedule(){if(this.rate<.05)return;let e=this.now();for(this.step*ib<e-.3&&(this.step=Math.ceil(e/ib));this.step*ib<e+.12;)this.play(this.step,Math.max(this.ctx.currentTime,this.at+(this.step*ib-this.clock)/this.rate),ib),this.step++}now(){return this.clock+(this.ctx.currentTime-this.at)*this.rate}sync(e,t){let n=e-this.now(),r=Math.abs(n)>.1;this.clock=r?e:this.now()+n*.08,this.at=this.ctx.currentTime,this.rate=t,r&&(this.step=Math.ceil(e/ib)),this.timer&&this.follow()}follow(){let e=this.tapes.get(this.world),t=this.ctx.currentTime;if(!e||this.rate<.05)return this.cut();let n=this.tape;n&&(n.clock+=(t-n.at)*n.rate,n.at=t);let r=n?this.now()-n.clock:0;if(!n||Math.abs(r)>.05){this.cut(),r=0;let{from:i,to:a}=ub[this.world],o=this.now(),s=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),l=this.ctx.createGain();s.buffer=e,s.loop=!0,s.loopStart=i,s.loopEnd=a,c.type=`lowpass`,c.frequency.value=3e3,l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(sb,t+.04),s.connect(c).connect(l).connect(this.master),s.start(t,o<a?Math.max(0,o):i+(o-i)%(a-i)),n=this.tape={source:s,gain:l,tone:c,clock:o,at:t,rate:1}}n.rate=this.rate*(1+Math.max(-.012,Math.min(.012,r))),n.source.playbackRate.setValueAtTime(n.rate,t),n.tone.frequency.setTargetAtTime(3e3+(this.world===ab?.6:this.intensity)*13e3,t,.4)}cut(){if(!this.tape)return;let{source:e,gain:t}=this.tape,n=this.ctx.currentTime;t.gain.cancelScheduledValues(n),t.gain.setTargetAtTime(0,n,.015),e.stop(n+.1),this.tape=null}hz(e,t){return 440*2**((41+this.world*5%12+cb[(e%5+5)%5]+12*(t+Math.floor(e/5))-69)/12)}note(e,t,n,r,i,a,o=.01){let s=this.ctx.createOscillator(),c=this.ctx.createGain(),l=this.ctx.createBiquadFilter();s.type=r,s.frequency.value=e,l.type=`lowpass`,l.frequency.value=a,c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(i,t+o),c.gain.exponentialRampToValueAtTime(8e-4,t+n),s.connect(l).connect(c).connect(this.out),s.start(t),s.stop(t+n+.02)}play(e,t,n){let r=Math.floor(e/16),i=e%16;this.tapes.failed(this.world)&&this.tune(e,t,n),this.drums(r,i,t)}tune(e,t,n){let r=Math.floor(e/16),i=e%16,a=this.world,o=lb[a%lb.length][Math.floor(r/2)%4];if(i===0&&r%2==0)for(let e of[0,2,4])this.note(this.hz(o+e,1),t,n*34,`triangle`,.11,900,n*6);[0,6,10].includes(i)&&this.note(this.hz(o,0),t,n*4,`sawtooth`,.2,260);let s=(e*(a%3+2)+Math.floor(e/8)*(a+1))%7;r>=1&&(i%2==0||this.intensity>.75)&&(e*5+a)%8<3+this.intensity*4&&this.note(this.hz(o+s,2),t,n*2.2,`square`,.035+this.intensity*.03,1500+this.intensity*1800)}drums(e,t,n){let r=this.world;if(!(r===ab||e<1)){if((!ub[r].drums||this.tapes.failed(r))&&t%(r>=5||this.intensity>.7?4:8)==0){let e=this.ctx.createOscillator(),t=this.ctx.createGain();e.frequency.setValueAtTime(130,n),e.frequency.exponentialRampToValueAtTime(42,n+.12),t.gain.setValueAtTime(.42,n),t.gain.exponentialRampToValueAtTime(.001,n+.18),e.connect(t).connect(this.out),e.start(n),e.stop(n+.2)}if(t%4==2){let e=this.ctx.createBufferSource(),t=this.ctx.createGain(),r=this.ctx.createBiquadFilter();e.buffer=this.noise,r.type=`highpass`,r.frequency.value=7e3,t.gain.setValueAtTime(.06+this.intensity*.05,n),t.gain.exponentialRampToValueAtTime(.001,n+.05),e.connect(r).connect(t).connect(this.out),e.start(n,0,.06)}}}},pb={jump:.45,land:.5,refill:.7,boost:.8,brake:.55,checkpoint:.7,pad:.8,shard:.6,mark:.6,blast:.75,hit:1,bump:.85,gate:.8,grind:.45,stomp:.75,repair:.8,trick:.6,flow:.75,rewind:.8,move:.35,crash:1,fall:.8,win:.9,start:.55,beam:.6},mb=new Set([`jump`,`land`,`blast`,`hit`,`stomp`,`boost`,`beam`,`bump`]),hb=.7,gb=null,_b,vb,yb,bb={master:1,music:1,effects:1},xb=null,Sb=!1,Cb=!0,wb=-1,Tb=new Map,Eb=new Map;async function e8(e){let t=await fetch(`./audio/${e}.mp3`);if(!t.ok)throw Error(`audio/${e}.mp3: ${t.status}`);return new OfflineAudioContext(1,1,48e3).decodeAudioData(await t.arrayBuffer())}var t8=[...Object.keys(pb),`engine`,`glide`].map(async e=>{try{Tb.set(e,await e8(e))}catch(e){console.warn(e)}}),n8=new db(e8);function r8(e){n8.want(e)}function i8(){if(gb)return void gb.resume();(!navigator.userActivation||navigator.userActivation.hasBeenActive)&&(gb=new AudioContext,[_b,vb,yb]=[gb.createGain(),gb.createGain(),gb.createGain()],_b.connect(gb.destination),vb.connect(_b),yb.connect(_b),s8(),Promise.all(t8).then(()=>{a8(`engine`),a8(`glide`)}),xb=new fb(gb,vb,n8),wb>=0&&Cb&&xb.start(wb))}function a8(e){let t=Tb.get(e);if(!t)return;let n=gb.createBufferSource(),r=gb.createGain();n.buffer=t,n.loop=!0,r.gain.value=0,n.connect(r).connect(yb),n.start(),Eb.set(e,{source:n,gain:r})}function o8(e){wb=e,Cb&&xb?.start(e)}function s8(){if(gb)for(let[e,t]of[[_b,Sb?0:hb*bb.master],[vb,bb.music],[yb,bb.effects]])e.gain.setTargetAtTime(t,gb.currentTime,.02)}function c8(e,t,n){xb&&(xb.intensity=n,xb.sync(e,t))}function l8(e,t,n,r){for(let i of e.scanners){let e=i.z-t;e>-4&&e<40&&xv(i,n)<=0&&xv(i,r)>0&&f8(`beam`,0,1-Math.abs(e)/55)}}function u8(e,t=!1,n=0){if(!gb)return;let r=Eb.get(`engine`),i=Eb.get(`glide`),a=gb.currentTime;r?.gain.gain.setTargetAtTime(e>0?.1+e*.14:0,a,.08),r?.source.playbackRate.setTargetAtTime(.8+e*.9,a,.08),i?.gain.gain.setTargetAtTime(Math.max(t?.3:0,n*.16),a,t?.06:.12)}function d8(e,t=1,n=1,r=0){let i=Tb.get(e);if(!gb||!i)return;let a=gb.createBufferSource(),o=gb.createGain();a.buffer=i,a.playbackRate.value=t,o.gain.value=pb[e]*n,a.connect(o).connect(yb),a.start(gb.currentTime+r)}function f8(e,t=0,n=1){if(e===`edge`||e===`near`||e===`dodge`||e===`beat`)return d8(`trick`,2**([0,2,4,7,9][t%5]/12+Math.min(1,Math.floor(t/5))));e===`mark`?(d8(`mark`),d8(`mark`,1,1,.14)):d8(e,mb.has(e)?.96+Math.random()*.08:1,n)}var p8={left:[`KeyA`],right:[`KeyD`],up:[`KeyW`],down:[`KeyS`],jump:[`Space`]},m8={left:[`ArrowLeft`],right:[`ArrowRight`],up:[`ArrowUp`],down:[`ArrowDown`],jump:[`Enter`,`Numpad0`]},h8=[`left`,`right`,`up`,`down`,`jump`,`checkpoint`,`restart`,`slow`],g8={left:[`ArrowLeft`,`KeyA`],right:[`ArrowRight`,`KeyD`],up:[`ArrowUp`,`KeyW`],down:[`ArrowDown`,`KeyS`],jump:[`Space`],checkpoint:[`KeyR`],restart:[`KeyT`],slow:[`KeyY`]},_8={...g8},v8=e=>_8[e],y8=e=>h8.find(t=>_8[t].includes(e)),b8=()=>Object.fromEntries(h8.filter(e=>_8[e].join()!==g8[e].join()).map(e=>[e,[..._8[e]]]));function x8(e={}){let t=e&&typeof e==`object`?e:{};for(let e of h8){let n=t[e];_8[e]=Array.isArray(n)&&n.length&&n.every(e=>typeof e==`string`&&/^\w{1,24}$/.test(e))?n:g8[e]}}var S8=null,C8=e=>{S8=e},w8={keys:_8,pad:`any`},T8=new Set,E8=new Set,ex=new Map,tx=()=>(navigator.getGamepads?.()??[]).filter(e=>e?.connected),nx=()=>tx().length,rx=e=>tx().some(t=>t.index===e),ix={x:0,y:0,jump:!1,queued:!1},ax=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches,ox=()=>ax,sx={0:`Enter`,1:`Back`,3:`PadCheckpoint`,4:`ShipBack`,5:`ShipNext`,8:`PadRestart`,9:`Escape`,12:`ArrowUp`,13:`ArrowDown`,14:`ArrowLeft`,15:`ArrowRight`},cx=!1,lx=()=>cx;function ux({keys:e,pad:t}=w8){let n=tx().find(e=>t===`any`||e.index===t),r=n&&ex.get(n.index),i=(e=[])=>e.some(e=>T8.has(e)),a=(e=0)=>Math.abs(e)>.2?e:0,o=e=>n?.buttons[e]?.value??0,s=t===`any`?ix:null,c=s&&Math.abs(s.x)>.16?s.x*1.15:0,l=s&&Math.abs(s.y)>.7?s.y:0,u=c+Number(i(e?.right))-Number(i(e?.left))+a(n?.axes[0])+o(15)-o(14),d=l+Number(i(e?.up))-Number(i(e?.down))+o(7)-o(6),f=!!r?.queued;r&&(r.queued=!1),s?.queued&&(f=!0,s.queued=!1);for(let t of e?.jump??[])E8.delete(t)&&(f=!0);return{steer:Math.max(-1,Math.min(1,u)),throttle:Math.abs(d)>.3?Math.sign(d):0,jump:f,hold:f||i(e?.jump)||!!r?.jump||!!s?.jump}}function dx(){E8.clear(),ix.queued=!1;for(let e of ex.values())e.queued=!1}var fx=!0;function px({pad:e}=w8,t){let n=fx?tx().find(t=>e===`any`||t.index===e):void 0;fx&&e===`any`&&ax&&navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(15+t*45),n?.vibrationActuator?.playEffect?.(`dual-rumble`,{duration:90+t*160,strongMagnitude:t,weakMagnitude:t*.6}).catch(()=>{})}var mx=1.1,hx=1.6,gx=2,_x=.35,vx=28,yx=3,bx=110,xx=5,Sx=.9,Cx=.3,wx=10,Tx=r2.halfW*2,Ex=r2.halfL*2,e5=e=>e.spec.armor**-.5,t5={steer:0,throttle:0,jump:!1,hold:!1};function n5(e,t,n,r=!1){let i={power:0,by:-1},a=n.x-t.x,o=n.y-t.y,s=n.z-t.z,c=Tx-Math.abs(a),l=Ex-Math.abs(s);if(t.layer!==n.layer||c<=0||l<=0||Math.abs(o)>=r2.height)return i;let u=e5(t),d=e5(n),f=2*u/(u+d),p=2*d/(u+d),m=o>0?n:t,h=o>0?t:n;if(Math.abs(o)>.2&&m.vy<0)return m.vy=6,m.grounded=!1,m.jumped=!0,h.speed=Math.max(6,h.speed-3),{power:5,by:m===t?0:1};if(c/Tx<l/Ex){let o=a<0?-1:1,s=Math.max(0,(t.vx+t.knock)*o),l=Math.max(0,-(n.vx+n.knock)*o),u=c/2+.001;if(d4(e,t,-o*u)?d4(e,n,o*u)||d4(e,t,-o*u):d4(e,n,o*u*2),r||s+l<1.5)return i;let d=e=>Math.max(-10,Math.min(wx,e));return n.knock=d(n.knock+o*f*(Sx*s+Cx*l)),t.knock=d(t.knock-o*p*(Sx*l+Cx*s)),{power:s+l,by:Math.abs(s-l)<1?-1:s>l?0:1}}let g=s>0?n:t,_=s>0?t:n,v=_.speed-g.speed;return _.z=g.z-Ex-.001,v<=0?i:(g.speed+=v*.6+1.5,_.speed=Math.max(0,_.speed-v*.6-1.5),r?i:{power:2+v,by:_===t?0:1})}function r5(e,t,n){let r={...t},i=r.health;for(let t=0;t<n&&r.status===`run`;t+=n2)y4(e,r,t5);return(r.status===`run`||r.status===`finished`)&&r.y>-.04&&r.health>=i}function i5(e,t,n){if(e.winner>=0)return;if(e.wait>0){e.wait-=n2;return}e.clock+=n2,e.ticks++,e.rest=Math.max(0,e.rest-n2),e.pilots.forEach((r,i)=>{let a=e.pilots[1-i];r.prev={...r.ship},r.away>0?(r.away-=.016666666666666666)<=0&&(r.away=0,function(e,t,n){let r=t.ship,i=n.away===0&&n.ship.z-r.z>bx,a=i?n.trail:t.trail,o=i?2.5:1.9000000000000001,s=t=>({...t,spec:r.spec,clock:e.clock,shots:[],mines:r.mines,cores:r.cores,health:1,hurt:hx,knock:0,chase:0,vx:0,buffer:0,gliding:!1,flow:0,flowLeft:0,shards:r.shards,status:`run`}),c=a.filter(t=>e.clock-t.clock>o).reverse().map(s),l=e=>[0,1,-1,2,-2,3,-3].map(t=>ey(e.x)+t).filter(e=>e>=0&&e<7).map(t=>({...e,x:Ev(t)})).filter(t=>t.x*e.x>=0),u=t=>{for(let n of c)for(let r of l(n))if(r5(e.level,r,t))return r};t.ship=u(1.6)??u(.9)??s(o4(e.level,r.checkpoint)),t.prev={...t.ship},t.trail=[{...t.ship}],t.safe=hx,t.shoved=0}(e,r,a)):(r.safe=Math.max(0,r.safe-n2),r.shoved=Math.max(0,r.shoved-n2),r.ship.chase=yx*Math.max(0,Math.min(1,(a.ship.z-r.ship.z-vx)/20)),y4(e.level,r.ship,t[i],n[i]),n[i].includes(`shard`)&&(r.ship.speed+=xx),r.ship.layer!==r.prev.layer&&(r.prev={...r.ship}),r.ship.status===`run`?r.ship.grounded&&e.ticks%15==0&&(r.trail.push({...r.ship}),r.trail.length>60&&r.trail.shift()):r.ship.status!==`finished`&&(r.away=mx,r.falls++,r.shoved>0&&a.knocks++))});let[r,i]=e.pilots,a=e.pilots.map(e=>e.ship.status===`finished`);if(a[0]||a[1]){e.winner=a[0]&&a[1]?+(i.ship.z>r.ship.z):+!a[0];return}if(r.away||i.away||r.safe||i.safe)return;let o=n5(e.level,r.ship,i.ship,e.rest>0);if(o.power){e.rest=_x;for(let e of n)e.push(`bump`);o.by!==1&&(i.shoved=gx),o.by!==0&&(r.shoved=gx)}}new Int32Array(new Float64Array(1).buffer);function a5(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function o5(e){let t=new Map,n=new Map,r=e.clone();return s5(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function s5(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)s5(e.children[r],t.children[r],n)}var c5=class extends Cd{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new m5(e)}),this.register(function(e){return new h5(e)}),this.register(function(e){return new g5(e)}),this.register(function(e){return new T5(e)}),this.register(function(e){return new E5(e)}),this.register(function(e){return new e7(e)}),this.register(function(e){return new v5(e)}),this.register(function(e){return new y5(e)}),this.register(function(e){return new b5(e)}),this.register(function(e){return new x5(e)}),this.register(function(e){return new p5(e)}),this.register(function(e){return new S5(e)}),this.register(function(e){return new _5(e)}),this.register(function(e){return new w5(e)}),this.register(function(e){return new C5(e)}),this.register(function(e){return new d5(e)}),this.register(function(e){return new t7(e,Y.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new t7(e,Y.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new n7(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Tf.extractUrlBase(e);a=Tf.resolveURL(t,this.path)}else a=Tf.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Ed(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===r7){try{a[Y.KHR_BINARY_GLTF]=new o7(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Y.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new r9(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Y.KHR_MATERIALS_UNLIT:a[t]=new f5;break;case Y.KHR_DRACO_MESH_COMPRESSION:a[t]=new s7(i,this.dracoLoader);break;case Y.KHR_TEXTURE_TRANSFORM:a[t]=new c7;break;case Y.KHR_MESH_QUANTIZATION:a[t]=new l7;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function l5(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function u5(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Y={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},d5=class{constructor(e){this.parser=e,this.name=Y.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new W(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],I);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new wf(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new xf(s),o.distance=c;break;case`spot`:o=new yf(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),w7(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},f5=class{constructor(){this.name=Y.KHR_MATERIALS_UNLIT}getMaterialType(){return ss}extendParams(e,t,n){let r=[];e.color=new W(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],I),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ht))}return Promise.all(r)}},p5=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=u5(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},m5=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return u5(this.parser,e,this.name)===null?null:bu}extendMaterialParams(e,t){let n=u5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new B(e,e)}return Promise.all(r)}},h5=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return u5(this.parser,e,this.name)===null?null:bu}extendMaterialParams(e,t){let n=u5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},g5=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_DISPERSION}getMaterialType(e){return u5(this.parser,e,this.name)===null?null:bu}extendMaterialParams(e,t){let n=u5(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},_5=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return u5(this.parser,e,this.name)===null?null:bu}extendMaterialParams(e,t){let n=u5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},v5=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SHEEN}getMaterialType(e){return u5(this.parser,e,this.name)===null?null:bu}extendMaterialParams(e,t){let n=u5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new W(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],I)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ht)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},y5=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return u5(this.parser,e,this.name)===null?null:bu}extendMaterialParams(e,t){let n=u5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},b5=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_VOLUME}getMaterialType(e){return u5(this.parser,e,this.name)===null?null:bu}extendMaterialParams(e,t){let n=u5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new W().setRGB(i[0],i[1],i[2],I),Promise.all(r)}},x5=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IOR}getMaterialType(e){return u5(this.parser,e,this.name)===null?null:bu}extendMaterialParams(e,t){let n=u5(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},S5=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SPECULAR}getMaterialType(e){return u5(this.parser,e,this.name)===null?null:bu}extendMaterialParams(e,t){let n=u5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new W().setRGB(i[0],i[1],i[2],I),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ht)),Promise.all(r)}},C5=class{constructor(e){this.parser=e,this.name=Y.EXT_MATERIALS_BUMP}getMaterialType(e){return u5(this.parser,e,this.name)===null?null:bu}extendMaterialParams(e,t){let n=u5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},w5=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return u5(this.parser,e,this.name)===null?null:bu}extendMaterialParams(e,t){let n=u5(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},T5=class{constructor(e){this.parser=e,this.name=Y.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},E5=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},e7=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},t7=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},n7=class{constructor(e){this.name=Y.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==p7.TRIANGLES&&e.mode!==p7.TRIANGLE_STRIP&&e.mode!==p7.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new U,n=new V,a=new mn,s=new V(1,1,1),c=new Cc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new hc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new vo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new hc(t.array,t.itemSize,t.normalized))}ui.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},r7=`glTF`,i7=12,a7={JSON:0x4e4f534a,BIN:5130562},o7=class{constructor(e){this.name=Y.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,i7),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==r7)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-i7,i=new DataView(e,i7),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===a7.JSON){let r=new Uint8Array(e,i7+a,t);this.content=n.decode(r)}else if(r===a7.BIN){let n=i7+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},s7=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Y.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=v7[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=v7[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=m7[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,I,n)})})}},c7=class{constructor(){this.name=Y.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},l7=class{constructor(){this.name=Y.KHR_MESH_QUANTIZATION}},u7=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},d7=new mn,f7=class extends u7{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return d7.fromArray(i).normalize().toArray(i),i}},p7={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},m7={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},h7={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},g7={33071:du,33648:af,10497:os},_7={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},v7={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},y7={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},b7={CUBICSPLINE:void 0,LINEAR:lt,STEP:ct},x7={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function S7(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new yu({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function C7(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function w7(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function T7(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function E7(e){let t,n=e.extensions&&e.extensions[Y.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+e9(n.attributes):e.indices+`:`+e9(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+e9(e.targets[n]);return t}function e9(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function t9(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var n9=new U,r9=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new l5,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new nf(this.options.manager):new ep(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ed(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return C7(i,a,r),w7(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Y.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Tf.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=_7[r.type],t=m7[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new eo(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=_7[r.type],o=m7[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new yo(f,u/s),t.cache.add(n,c)),p=new So(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new eo(f,a,d);if(r.sparse!==void 0){let t=_7.SCALAR,n=m7[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new eo(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=h7[n.magFilter]||1006,t.minFilter=h7[n.minFilter]||1008,t.wrapS=g7[n.wrapS]||1e3,t.wrapT=g7[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new rr(e);t.needsUpdate=!0,n(t)}),t.load(Tf.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),w7(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Y.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Y.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Y.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new _l,ts.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new rl,ts.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return yu}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Y.KHR_MATERIALS_UNLIT]){let e=r[Y.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new W(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],I),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ht)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||x7.OPAQUE;if(l===x7.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===x7.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ss&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new B(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ss&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ss){let e=i.emissiveFactor;o.emissive=new W().setRGB(e[0],e[1],e[2],I)}return i.emissiveTexture!==void 0&&a!==ss&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ht)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),w7(n,i),t.associations.set(n,{materials:e}),i.extensions&&C7(r,n,i),n})}createUniqueName(e){let t=gp.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Y.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return i9(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=E7(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Y.KHR_DRACO_MESH_COMPRESSION]?i(o):i9(new vo,o,t),o.mode===p7.TRIANGLE_STRIP?e=e.then(e=>a5(e,1)):o.mode===p7.TRIANGLE_FAN&&(e=e.then(e=>a5(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?S7(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===p7.TRIANGLES||u.mode===p7.TRIANGLE_STRIP||u.mode===p7.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new lc(l,f):new Ts(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===p7.LINES)d=new hl(l,f);else if(u.mode===p7.LINE_STRIP)d=new dl(l,f);else if(u.mode===p7.LINE_LOOP)d=new gl(l,f);else if(u.mode===p7.POINTS)d=new Sl(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&T7(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),w7(d,i),u.extensions&&C7(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&C7(r,c[0],i),c[0];let l=new di;i.extensions&&C7(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new _f(pn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Sf(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),w7(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new U;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new mc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new vd(i,void 0,l);return w7(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,n9)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new V().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new uc:t.length>1?new di:t.length===1?t[0]:new ui)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),w7(o,i),i.extensions&&C7(n,o,i),i.matrix!==void 0){let e=new U;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new di;n.name&&(i.name=r.createUniqueName(n.name)),w7(i,n),n.extensions&&C7(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(o5(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ts||e instanceof rr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(y7[i.path]===y7.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),y7[i.path]){case y7.weights:c=pd;break;case y7.rotation:c=hd;break;case y7.translation:case y7.scale:c=_d;break;default:c=n.itemSize===1?pd:_d}let u=r.interpolation===void 0?lt:b7[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+y7[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=t9(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof hd?f7:u7)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function i9(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=v7[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return bn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bn.workingColorSpace}" not supported.`),w7(e,t),function(e,t,n){let r=t.attributes,i=new ca;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new V(t[0],t[1],t[2]),new V(a[0],a[1],a[2])),e.normalized){let t=t9(m7[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new V,t=new V;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=t9(m7[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new so;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var a9=new Map;async function o9(e){let{scene:t}=await new c5().loadAsync(`./models/driftspan.glb`,t=>{t.total&&e(t.loaded/t.total)});for(let e of t.children){let t=[];e.traverse(e=>{e instanceof Ts&&(e.geometry.userData.kit=!0,t.push({geometry:e.geometry,material:e.material}))}),a9.set(e.name,t)}}function s9(e){let t=a9.get(e);if(!t)throw Error(`driftspan.glb has no object "${e}"; rebuild it with art/build_assets.py`);return t}function c9(e){e&&(e.removeFromParent(),e.traverse(e=>{if(!(e instanceof Ts||e instanceof Sl))return;e.geometry.userData.kit||e.geometry.dispose();let t=e.material;t.map?.dispose(),t.dispose(),e instanceof Cc&&e.dispose()}))}var l9=e=>/Tint|Stone/.test(e.name),u9=34,d9=[-.42,.42],f9=.09,p9=class{mesh;up=1;spots=[];trail=null;constructor(){let e=new vo,t=[];e.setAttribute(`position`,new eo(new Float32Array(u9*d9.length*6),3)),e.setAttribute(`color`,new eo(new Float32Array(u9*d9.length*8),4));for(let e=0;e<d9.length;e++)for(let n=0;n<33;n++){let r=(e*u9+n)*2;t.push(r,r+1,r+2,r+1,r+3,r+2)}e.setIndex(t),this.mesh=new Ts(e,new ss({vertexColors:!0,transparent:!0,depthWrite:!1,side:2})),this.mesh.frustumCulled=this.mesh.visible=!1}wear(e){this.trail=e.from===void 0?null:e,this.clear()}clear(){this.spots.length=0,this.mesh.visible=!1}follow(e,t,n,r){if(this.up=t,!this.trail||!r)return this.clear();let i=this.spots[1];i&&(e.z>i.z+.5||e.distanceTo(i)>5)&&(this.spots.length=0),this.spots.length||this.spots.push(e.clone(),e.clone()),this.spots[0].copy(e),e.distanceTo(this.spots[1])>.17&&(this.spots.splice(1,0,e.clone()),this.spots.length=Math.min(this.spots.length,u9)),this.draw(n,1)}idle(e,t,n,r){if(!this.trail)return this.clear();this.spots=Array.from({length:u9},(i,a)=>new V(e.x+(Math.sin(t)*a*.17+Math.sin(r/420-a*.22)*a*.006)*n,e.y+Math.sin(r/560-a*.2)*a*.004*n,e.z+Math.cos(t)*a*.17*n)),this.draw(r,n)}draw(e,t){let{position:n,color:r}=this.mesh.geometry.attributes,i=this.trail,a=this.spots.length,o=new W(i.from),s=new W(i.to),c=new W;d9.forEach((l,u)=>{for(let d=0;d<u9;d++){let f=this.spots[Math.min(d,a-1)],p=d/33,m=f9*(1-p*.7)*t,h=(u*u9+d)*2;i.rainbow?c.setHSL((p*.9+e/2600)%1,.95,.6):c.lerpColors(o,s,p);for(let[e,i]of[-m,m].entries())n.setXYZ(h+e,f.x+l*t+i,f.y+.2*t*this.up,f.z+.75*t),r.setXYZW(h+e,c.r*1.5,c.g*1.5,c.b*1.5,d<a?(1-p)**1.4*.9:0)}}),n.needsUpdate=r.needsUpdate=!0,this.mesh.visible=a>2}},m9={Ship:[[-.5,.2,.72,.06],[.5,.2,.72,.06],[0,.245,.68,.05]],ShipKestrel:[[-.2,.2,.62,.045],[.2,.2,.62,.045]],ShipTortoise:[[-.34,.19,.72,.055],[-.14,.19,.72,.055],[.14,.19,.72,.055],[.34,.19,.72,.055]],ShipSwift:[[0,.22,.74,.1]]};function h9(e,t=0xbff8ff,n=.2){let r=new di,i=new ss({color:t,transparent:!0,opacity:n,depthWrite:!1,blending:2});for(let{geometry:t}of s9(e.model))r.add(new Ts(t,i));return r}var g9=(e,t,n)=>new Ts(new su(e,t,40).rotateX(-Math.PI/2),new ss({color:n,transparent:!0,opacity:.95,depthWrite:!1})),_9=64,v9=18,y9=22,b9=new V(0,0,1),x9=0xffc06a,S9=matchMedia(`(prefers-reduced-motion: reduce)`).matches,C9={boost:1,pad:.85,gate:.7,beat:.6,flow:.5,stomp:.4},w9={shake:!0},T9=new mn,E9=new V,eS=new U;function tS(e,t,n,r){let i=e=>t[e]+(n[e]-t[e])*r,a=i(`x`),o=i(`y`),s=_4({layer:n.layer,turn:i(`turn`)}),[c,l]=oy(n.layer,a,o),[u]=ay(c,l,-s);return{x:a,y:o,z:i(`z`),wx:c,wy:l,vx:u,roll:s,clock:i(`clock`),thrust:n.speed/e.cruise}}var nS=class{root=new di;extras=new di;marker;flames=[];shake=0;squash=0;dip=0;rush=0;dust;wave;flash;flashAge=1;fallen={at:new V,up:1,age:1,power:0};debris;grit;pieces=Array.from({length:_9},()=>({p:new V,v:new V}));arm={value:1};halo=null;down=-9;bank=0;lean=0;camX=0;camY=7;camBack=10;ahead=14;color;painted=[];ribbon=new p9;constructor(e,t){this.color=t,this.marker=new di().add(g9(.55,.8,537148),g9(.8,.88,t??0xffffff)),this.debris=new Cc(new lu(.22),new yu({color:0xf3ead6,emissive:t??0xd9772b,emissiveIntensity:.7}),_9),this.grit=new Cc(new nu(.04,.04,.4),new ss({color:new W(x9).multiplyScalar(2)}),v9),this.dust=new Cc(new nu(.11,.05,.11),new ss({color:t??0xffe9c4,transparent:!0,depthWrite:!1}),y9),this.wave=g9(.9,1,t??0xfff1d6),this.flash=new Ts(new ou(2,2),new ss({map:function(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`#fff`),n.addColorStop(.25,`#ffffff90`),n.addColorStop(.6,`#ffffff22`),n.addColorStop(1,`#fff0`),t.fillStyle=n,t.fillRect(0,0,128,128),new Tl(e)}(),color:new W(0xffb866).multiplyScalar(3),transparent:!0,depthTest:!1,depthWrite:!1,blending:2})),this.dust.frustumCulled=this.dust.visible=this.wave.visible=this.flash.visible=!1,this.extras.add(this.dust,this.wave,this.flash),tb(this.dust),tb(this.wave),tb(this.flash),this.debris.frustumCulled=this.grit.frustumCulled=this.debris.visible=this.grit.visible=!1,this.extras.add(this.marker,this.debris,this.grit),t!==void 0&&this.extras.add(this.halo=g9(.86,.98,t)),tb(this.marker),tb(this.grit),this.extras.add(this.ribbon.mesh),tb(this.ribbon.mesh),this.halo&&(tb(this.halo),tb(this.debris)),this.fit(e)}fit(e,t,n){this.root.clear();for(let e of this.painted.splice(0))e.dispose();let{root:r,flames:i}=function(e){let t=new di;for(let{geometry:n,material:r}of s9(e.model)){let e=new Ts(n,r);e.castShadow=!0,t.add(e)}let n=new ss({color:new W(8385248).multiplyScalar(2),transparent:!0,opacity:.85,depthWrite:!1});return{root:t,flames:m9[e.model].map(([e,r,i,a])=>{let o=new Ts(new iu(a,1,10).rotateX(Math.PI/2).translate(0,0,.5),n);return o.position.set(e,r,i),t.add(o),o})}}(e);if(this.flames=i,this.color!==void 0){let e=new W(this.color);r.traverse(t=>{if(!(t instanceof Ts))return;let n=t.material=t.material.clone();n.userData.arm=this.arm,/Accent|Teal|Moss|Violet/.test(n.name)&&(n.color.copy(e),n.emissive.copy(e).multiplyScalar(.25)),/Hull/.test(n.name)&&n.color.lerp(e,.4),i.includes(t)&&n.color.copy(e).multiplyScalar(2.2)}),tb(r)}else r.traverse(e=>{if(!(e instanceof Ts))return;let r=i.includes(e),a=/Hull/.test(e.material.name),o=/Accent|Teal|Moss|Violet/.test(e.material.name);if(r?n?.from===void 0:t?.hull===void 0||!(a||o))return;let s=e.material=e.material.clone();if(this.painted.push(s),r)return void s.color.set(n.from).multiplyScalar(2);s.color.set(a?t.hull:t.accent),a&&t.metal&&(s.metalness=t.metal,s.roughness=.3)});n&&this.ribbon.wear(n),this.root.add(...r.children)}mend(){this.debris.visible=this.flash.visible=!1,this.root.visible=!0}land(e,t){let n=Math.min(1,Math.max(.15,(-t-2)/10)),[r,i]=oy(e.layer,e.x,e.y+.05);this.squash=.5+n*.7,this.dip=n,this.shake=Math.max(this.shake,n*.45),this.fallen={at:new V(r,i,-e.z),up:e.layer?-1:1,age:0,power:n}}surge(e){this.rush=Math.max(this.rush,e)}burst(e){this.root.visible=!1,this.debris.visible=this.flash.visible=!0,this.shake=1.25,this.flashAge=0,this.down=e.layer?9:-9;let[t,n]=oy(e.layer,e.x,e.y+.3);this.flash.position.set(t,n,-e.z);for(let r of this.pieces)r.p.set(t,n,-e.z),r.v.randomDirection().multiplyScalar(3+Math.random()*9),r.v.z-=e.speed*.35}get burning(){return this.debris.visible}draw(e,t,n,r,i,a,o){let s=this.root;this.arm.value=n.wx<0?-1:1,this.bank+=((t.vx+t.knock*1.5)*.045-this.bank)*Math.min(1,a*12),s.position.set(...oy(t.layer,n.x,n.y+.06+(t.grounded&&t.rail<0?Math.sin(i/260)*.03:0)),-n.z),s.rotation.set(pn.clamp(t.vy*.03,-.3,.3),-this.bank*.35,-this.bank),s.quaternion.premultiply(T9.setFromAxisAngle(b9,n.roll)),this.ribbon.follow(s.position,t.layer?-1:1,i,o),this.squash=Math.max(0,this.squash-a*6),s.scale.set(1+this.squash*.12,1-this.squash*.3,1+this.squash*.06),o&&(s.visible=t.hurt<=0||Math.floor(i/70)%3>0);for(let e of this.flames)e.scale.z=.25+n.thrust*n.thrust*(.8+Math.random()*.25)*(t.gliding?1.9:1)+this.rush*1.6;if(this.grit.visible=o&&t.grounded&&t.rail>=0,this.grit.visible){for(let e=0;e<v9;e++){let r=(i/330+e*.618)%1,a=e%2?1:-1;this.grit.setMatrixAt(e,eS.makeTranslation(...oy(t.layer,n.x+a*(.2+r*(.4+e%5*.16)),.08+Math.sin(r*3)*.12*(e%4)),-n.z+.2+r*4))}this.grit.instanceMatrix.needsUpdate=!0}if(this.halo&&(this.halo.visible=o&&t.grounded&&t.rail<0,this.halo.position.set(...oy(t.layer,n.x,n.y+.03),-n.z),this.halo.rotation.z=t.layer*Math.PI),this.marker.visible=o&&!t.grounded,this.marker.visible){let n=function(e,t,n){let r={...t},i={...n,jump:!1};r.buffer=0;for(let t=0;t<180&&r.status===`run`;t++)if(y4(e,r,i),r.grounded)return{x:r.x,y:r.y,z:r.z,layer:r.layer};return null}(e,t,r);this.marker.visible=!!n,n&&(this.marker.position.set(...oy(n.layer,n.x,n.y+.04),-n.z),this.marker.rotation.z=n.layer*Math.PI)}let{at:c,up:l,power:u}=this.fallen,d=this.fallen.age+=a*2.6;if(this.dust.visible=this.wave.visible=d<1,d<1){let e=1-(1-d)**3;this.wave.position.copy(c),this.wave.rotation.z=l<0?Math.PI:0,this.wave.scale.setScalar(.7+e*(.8+u*1.9)),this.wave.material.opacity=(1-d)*(.25+u*.6),this.dust.material.opacity=1-d;for(let t=0;t<y9;t++){let n=t*2.4,r=.6+e*(.7+u*2)*(.6+t%5*.12),i=Math.sin(d*Math.PI)*u*(.3+t%3*.25);this.dust.setMatrixAt(t,eS.makeRotationY(n).setPosition(c.x+Math.cos(n)*r,c.y+l*i,c.z+Math.sin(n)*r))}this.dust.instanceMatrix.needsUpdate=!0}if(this.flash.visible){let e=this.flashAge+=a*3;this.flash.visible=e<1,this.flash.scale.setScalar(2+e*4),this.flash.material.opacity=Math.max(0,1-e)**1.5}this.debris.visible&&(this.pieces.forEach((e,t)=>{e.v.y+=this.down*a,e.p.addScaledVector(e.v,a),this.debris.setMatrixAt(t,eS.makeRotationFromEuler(new vr(i/200+t,t,0)).setPosition(e.p))}),this.debris.instanceMatrix.needsUpdate=!0)}film(e,t,n,r,i,a,o,s,c){let l=function(e,t){let n=Math.min(1.5,t.speed/e.cruise);return{x:t.x*.8,y:5.5+n*.6,z:t.z-7.6-n*.8,aheadZ:t.z+14+n*3}}(t,{x:n.vx,z:n.z,speed:r}),u=Math.min(1,a*7);this.camX+=(l.x-this.camX)*u,this.camY+=(l.y-this.camY)*u;let d=S9||!w9.shake;this.rush=Math.max(0,this.rush-a*1.5),this.dip=Math.max(0,this.dip-a*4.5);let f=d?0:this.rush*this.rush,p=d?0:Math.sin(this.dip*Math.PI)*.4;this.lean+=((d?0:this.bank*.16)-this.lean)*u,this.camBack+=(n.z-l.z+f*1.8-this.camBack)*u,this.ahead+=(l.aheadZ-n.z-this.ahead)*u,this.shake=Math.max(0,this.shake-a*2.6);let m=d?0:this.shake*this.shake*.35,h=-Math.sin(n.roll),g=Math.cos(n.roll),_=n.roll-this.lean;e.position.set(...ay(this.camX+Math.sin(i/17)*m,this.camY-p+Math.sin(i/13)*m,n.roll),-(n.z-this.camBack)),e.up.set(-Math.sin(_),Math.cos(_),0),e.lookAt(E9.set(...ay(this.camX,0,n.roll),-(n.z+this.ahead)));let v=Math.max(o,Math.min(92,2*Math.atan(.47/e.aspect)*180/Math.PI))+(d?Math.max(0,n.thrust-1)*12:Math.max(-7,Math.min(14,(n.thrust-1)*26))+f*9);Math.abs(v-e.fov)>.05&&(e.fov+=(v-e.fov)*u,e.updateProjectionMatrix()),s.position.set(...ay(-14,26,n.roll),-n.z-24),s.target.position.set(...ay(0,0,n.roll),-n.z-12),c.position.set(h,g,0)}dispose(){c9(this.extras),this.color!==void 0&&c9(this.root)}},rS=[0xffa23c,5232895],iS=64,aS={steer:0,throttle:0,jump:!1,hold:!1},oS=[0,1],sS=class{duel;sources;cameras=oS.map(()=>new _f(iS,1,.1,2e3));stage;level;rigs;poses=[];inputs=[aS,aS];events=[[],[]];acc=0;rest=0;lastCount=0;notes=oS.map(()=>({text:``,left:0}));hud=document.getElementById(`duel`);sides=[...this.hud.querySelectorAll(`.half`)];marks=[...this.hud.querySelectorAll(`.track i`)];constructor(e,t,n,r,i){this.level=e,this.stage=r,this.sources=n,this.duel=function(e,t){let n={...e,fuelSeconds:1/0,oxygenSeconds:1/0,hunts:[]},r=(e,t)=>{let r={...o4(n,0,0,{spec:e}),x:t};return{ship:r,prev:{...r},trail:[{...r}],away:0,safe:0,shoved:0,falls:0,knocks:0}};return{level:n,pilots:[r(t[0],-2),r(t[1],2)],clock:0,ticks:0,wait:3,rest:0,winner:-1}}(e,t),this.rigs=t.map((e,t)=>new nS(e,rS[t]));for(let e of this.rigs)r.scene.add(e.root,e.extras);this.hud.hidden=!1,this.hud.querySelector(`.score`).textContent=i.join(` : `);let a=e.mines.length+e.sentries.length+e.scanners.length>0;for(let e of this.sides)e.querySelector(`.gauge`).hidden=!a;let o=this.sources[1].pad!==-1;this.say(0,J(o?`keysBoth`:`keysWasd`),4.5),this.say(1,J(o?`keysPad`:`keysArrows`),4.5)}say(e,t,n){this.notes[e].text=t,this.notes[e].left=n}advance(e){let t=this.duel;this.acc+=e;for(let t of this.notes)t.left=Math.max(0,t.left-e);for(;this.acc>=.016666666666666666&&t.winner<0;){this.acc-=n2;let e=t.pilots.map(e=>({away:e.away,knocks:e.knocks,shots:e.ship.shots,clock:e.ship.clock}));this.inputs=[ux(this.sources[0]),ux(this.sources[1])];for(let e of this.events)e.length=0;i5(t,this.inputs,this.events),this.tell(e);let n=Math.ceil(t.wait);n!==this.lastCount&&(f8(n>0?`mark`:`start`),this.lastCount=n)}return t.winner}tell(e){let t=new Set;for(let n of oS){let r=this.duel.pilots[n],i=this.rigs[n],a=e[n];for(let e of a.shots)r.away===0&&!r.ship.shots.includes(e)&&this.stage.world.blast(e.lane,e.row,n);for(let e of this.events[n])t.has(e)||f8(e,r.ship.flow),t.add(e),e===`land`&&i.land(r.ship,r.prev.vy),i.surge(C9[e]??0),e===`bump`&&(i.shake=Math.max(i.shake,.55),px(this.sources[n],.7)),e===`hit`&&(i.shake=1,px(this.sources[n],1)),e===`repair`&&this.say(n,J(`repair`),1.2);if(r.away===0&&a.away===0&&l8(this.level,r.ship.z,a.clock,r.ship.clock),r.away>0&&a.away<=0){let t=r.ship.status!==`fell`;f8(t?`crash`:`fall`),px(this.sources[n],1),t&&i.burst(r.ship);let a=this.duel.pilots[1-n].knocks>e[1-n].knocks;this.say(n,J(a?`pushedOff`:t?`duelCrash`:`fell`),1.6),a&&this.say(1-n,J(`pushed`),1.6)}r.away<=0&&a.away>0&&i.mend()}}draw(e,t,n){let r=this.duel,i=n&&r.wait<=0&&r.winner<0?this.acc/n2:1;this.poses=oS.map(n=>{let a=r.pilots[n],o=tS(this.level,a.prev,a.ship,i);return this.rigs[n].draw(this.level,a.ship,o,this.inputs[n],e,t,a.away===0&&r.winner<0),o});let a=r.wait>0?.2:Math.max(...this.poses.map(e=>e.thrust));u8(n&&r.winner<0?a*.6:0,n&&r.pilots.some(e=>e.away===0&&(e.ship.gliding||e.ship.grounded&&e.ship.rail>=0))),r.winner>=0&&(this.rest+=t),c8(r.clock+this.rest+(r.wait<=0&&n?this.acc:0),n&&r.wait<=0||r.winner>=0?1:0,Math.min(1,Math.max(0,a*.8-.4)+.15)),this.drawHud()}film(e,t,n,r){let{stage:i,level:a}=this,o=this.poses[e],s=this.duel.pilots[e].ship,c=this.cameras[e];c.aspect!==r&&(c.aspect=r,c.updateProjectionMatrix()),nb(a.track,o.z,o.wx<0?-1:1,o.clock/1.5,i.sky),i.world.update(s,o.z,o.clock,t,n,e),i.streaks.update(o.z,s.speed),this.rigs[e].film(c,a,o,s.speed,t,n,iS,i.sun,i.hemi),i.sky.position.copy(c.position);let l=this.rigs[1-e].marker,u=l.visible;return this.hidden={other:l,was:u},l.visible=!1,c}hidden=null;filmed(){this.hidden&&(this.hidden.other.visible=this.hidden.was),this.hidden=null}drawHud(){let e=this.duel,[t,n]=e.pilots,r=Math.abs(t.ship.z-n.ship.z)<1?-1:t.ship.z>n.ship.z?0:1,i=this.hud.querySelector(`.countdown`),a=e.wait>0?String(Math.ceil(e.wait)):e.clock<.8?J(`go`):``;i.textContent!==a&&(i.textContent=a);for(let t of oS){let n=e.pilots[t],i=this.sides[t],a=(e,t)=>{let n=i.querySelector(e);n.textContent!==t&&(n.textContent=t)};this.marks[t].style.left=`${Math.min(100,n.ship.z/this.level.finishZ*100)}%`,a(`.place`,r<0?``:J(r===t?`first`:`second`)),a(`.tally`,J(`tally`,n.knocks,n.falls)),a(`.note`,this.notes[t].left>0?this.notes[t].text:``),i.querySelector(`.gauge i`).style.width=`${n.ship.health*100}%`,i.classList.toggle(`lost`,n.away>0)}}dispose(){for(let e of this.rigs)e.dispose();this.hud.hidden=!0}},cS={"first-light":{zenith:465446,horizon:2911086,glow:0xffc98a,slab:0xd9c4a0,slabAlt:0xc4aa82,block:5219994,rock:6127480,planet:0xd98e5f},"stone-garden":{zenith:726048,horizon:4282475,glow:0xc9e4d6,slab:0xaeb9b0,slabAlt:9938331,block:0xd07a4a,rock:7176070,planet:8365455},"solar-current":{zenith:1707276,horizon:9060130,glow:0xffd27a,slab:0x9a8d83,slabAlt:8747634,block:0xe0b45a,rock:7027242,planet:0xf2a24a},crossroads:{zenith:662044,horizon:4160108,glow:0xffe0a0,slab:0xd2cfc0,slabAlt:0xbab8a8,block:0xd06a4a,rock:5206632,planet:0xe0b878},"glass-river":{zenith:529450,horizon:5998248,glow:0xe8f6ff,slab:0xc6cfd6,slabAlt:0xb0bcc6,block:6063812,rock:0xa9c0cf,planet:0xdfeaf0},"iron-line":{zenith:1053722,horizon:6050120,glow:0xffc27a,slab:0xb7aa9a,slabAlt:0x9f9384,block:4161420,rock:4866104,planet:0xb5714a},"high-line":{zenith:1187891,horizon:0xc98a6a,glow:0xffe2b8,slab:0xe2cdb4,slabAlt:0xcfb698,block:4164230,rock:0xb0705a,planet:0x9ec4bd},"low-bridge":{zenith:858662,horizon:7311226,glow:0xffe9b0,slab:0xc9c6ae,slabAlt:0xb1ae96,block:3960710,rock:6257246,planet:0xe3c98a},heartbeat:{zenith:790808,horizon:2965576,glow:0xffb18a,slab:9214107,slabAlt:8030091,block:0xc65b4a,rock:4017234,planet:0xb54f45},"other-side":{zenith:1183530,horizon:6970010,glow:0xd8c4ff,slab:0xc8c2d4,slabAlt:0xb0a9be,block:0xe08a5a,rock:5589624,planet:0xc9a6e0},foundry:{zenith:1183243,horizon:5913124,glow:0xff9a4a,slab:0x9d958a,slabAlt:8945782,block:0xd8622c,rock:3812389,planet:9259562},needle:{zenith:1838874,horizon:0x9a4a5a,glow:16761e3,slab:0xe0cfc4,slabAlt:0xc9b5aa,block:3836560,rock:8011596,planet:0xf0a088},switchyard:{zenith:726548,horizon:3496010,glow:0xffd070,slab:0xaab0a2,slabAlt:9607563,block:0xd8792c,rock:3491900,planet:0x9aa860},"two-skies":{zenith:661558,horizon:6987976,glow:0xffd8c0,slab:0xd6dbe2,slabAlt:0xbec6d0,block:0xd86a7a,rock:8033456,planet:0xf0c0b0},"long-night":{zenith:263948,horizon:1454138,glow:0xa8f0dd,slab:0xa8b4b2,slabAlt:9477789,block:0xe08a3c,rock:2504765,planet:6262666},"last-span":{zenith:657940,horizon:9067066,glow:0xfff0d0,slab:0xe6dccb,slabAlt:0xcdbfa9,block:0xb8402e,rock:4864570,planet:0xffd9a0},"sun-gate":{zenith:1318956,horizon:0xb06a4a,glow:0xffe39a,slab:0xe4d2b0,slabAlt:0xcfba94,block:3116938,rock:9069136,planet:0xffb060},"black-ice":{zenith:264726,horizon:2840180,glow:0xbfe9ff,slab:0xa9b6c2,slabAlt:9675440,block:0xd8824a,rock:8363444,planet:0x9cc6dc},"frost-express":{zenith:659494,horizon:8029880,glow:0xffdcc0,slab:0xd2d6e0,slabAlt:0xbac0ce,block:0xc2504a,rock:0xa4afcc,planet:0xf0d6e0},counterweight:{zenith:1052686,horizon:6050868,glow:0xffd878,slab:0xb0a890,slabAlt:9998456,block:4164242,rock:4538412,planet:0xa8944a},"great-engine":{zenith:1443846,horizon:8006680,glow:0xffa050,slab:0xa89a90,slabAlt:9470586,block:0xe0a030,rock:3941408,planet:0xc84a24},"mirror-lake":{zenith:662064,horizon:5935272,glow:0xffe6f0,slab:0xd0dae0,slabAlt:0xb8c4cc,block:0x9a6ac0,rock:7114916,planet:0xd8c0f0},undertow:{zenith:398876,horizon:2386026,glow:0xb0ffe0,slab:0xb4c6c0,slabAlt:0x9cb0aa,block:0xe07a4a,rock:3498078,planet:7389360},hourglass:{zenith:1708068,horizon:0xa06a5c,glow:0xffd890,slab:0xe0ccb4,slabAlt:0xc8b49c,block:6970048,rock:8017248,planet:0xf0c070},"trade-winds":{zenith:1060936,horizon:0xa8c8c0,glow:0xfff0d0,slab:0xe6dcc4,slabAlt:0xd0c6ac,block:0xd8704a,rock:8955036,planet:0xf4e0b8},weathervane:{zenith:1712176,horizon:9079408,glow:0xffe08a,slab:0xcfc8b0,slabAlt:0xb8b098,block:0xb8503a,rock:7105624,planet:0xe0c070},"storm-crown":{zenith:527380,horizon:3951202,glow:0xd0dcff,slab:0xb0b6c2,slabAlt:0x989fae,block:0xe08a34,rock:3818582,planet:8031416},"dead-fleet":{zenith:395786,horizon:2902588,glow:0xd8ffb0,slab:0xa6aea2,slabAlt:9345164,block:0xc8604a,rock:3030582,planet:8034922},"shadow-run":{zenith:525320,horizon:4856876,glow:0xff9a90,slab:0xb4a8a8,slabAlt:0x9c9090,block:3836560,rock:3809834,planet:10109e3},warden:{zenith:328456,horizon:6954522,glow:0xffb070,slab:0xd0c4b8,slabAlt:0xb8aca0,block:0xd8362a,rock:3809312,planet:0xe06a3a},corkscrew:{zenith:660016,horizon:4872844,glow:0xffd0a0,slab:0xd0c8bc,slabAlt:0xb8b0a6,block:0xd9705a,rock:5923464,planet:0xe0a070},crossfire:{zenith:1313552,horizon:6959160,glow:0xffb090,slab:0xb8aca6,slabAlt:0xa0948f,block:5216916,rock:5518394,planet:0xc97a5a},featherfall:{zenith:861232,horizon:9419956,glow:0xfff0cc,slab:0xe8dcc8,slabAlt:0xd4c8b2,block:0xe09a5a,rock:8824992,planet:0xf0d8b0}},lS=document.getElementById(`chart`),uS=document.getElementById(`worlds`),dS=document.getElementById(`map`),fS=e=>`#${e.toString(16).padStart(6,`0`)}`,pS=[`first-light`,`glass-river`,`great-engine`,`other-side`,`trade-winds`,`warden`],mS=[[9,66],[29,36],[50,68],[71,38],[91,66]],hS=e=>uy[e].roads.flatMap(e=>[Cy(e),...my.filter(t=>t.bonus?.after===e)]);function gS(e){let[t,n]=mS[uy[Ey(e)].roads.indexOf(e.bonus?.after??e.id)];return e.bonus?[t+12,n>50?91:10]:[t,n]}var _S=([e,t],[n,r])=>{let i=(e+n)/2;return`M${e} ${t}C${i} ${t} ${i} ${r} ${n} ${r}`},vS=(e,t,n=0)=>Array.from({length:e},(r,i)=>t(n+i*1e3/e,i)).join(``),yS=[[vS(4,(e,t)=>`M${e} 400V${250+t%2*24}h200V400h-34V330a66 66 0 0 0-132 0V400z`,40),vS(3,(e,t)=>`M${e} 400V${310+t%2*20}h230V400h-44V372a71 60 0 0 0-142 0V400z`,-60)],[vS(9,(e,t)=>`M${e-20} 400L${e+50} ${220+t*53%80}L${e+130} 400z`),vS(7,(e,t)=>`M${e-60} 400L${e+30} ${315+t*37%45}L${e+60} ${345+t*37%30}L${e+150} 400z`)],[vS(9,(e,t)=>`M${e+20} 400V${225+t*71%90}h${26+t%3*10}V400z`),vS(6,(e,t)=>`M${e} 400V${330+t%2*22}h120v-28h22v28V400z`,-20)],[vS(8,(e,t)=>`M${e+30} 400V${240+t*47%90}l24-22v0l24 22V400zM${e+30} 0V${60+t*47%60}l24 22l24-22V0z`),vS(5,(e,t)=>`M${e} 400V${340+t%2*18}l44-26l44 26V400zM${e} 0V${34+t%2*12}l44 24l44-24V0z`,40)],[vS(6,(e,t)=>{let n=215+t*61%70;return`M${e+66} 400L${e+71} ${n}h6L${e+82} 400zM${e+74} ${n}l-6-58l10 0zM${e+74} ${n}l54 24l-4 8zM${e+74} ${n}l-50 32l-4-8z`}),vS(4,(e,t)=>`M${e-40} 400Q${e+90} ${290+t%2*30} ${e+290} 400z`)],[`${vS(4,(e,t)=>`M${e} ${300+t%2*24}l150 ${-46+t%3*20}l40 14l-26 26l30 106H${e+20}z`,20)}M560 120l250-34l90 30l-70 12l20 26l-120-8l-60 22l-20-26z`,vS(5,(e,t)=>`M${e-20} 400l${40+t%2*40}-70l90 12l30-26l60 84z`)]],bS=Array.from({length:46},(e,t)=>`<circle cx="${t*383%1e3}" cy="${t*197%250}" r="${.7+t%4*.4}"/>`).join(``),xS=`<svg id="here" viewBox="0 0 60 44" aria-hidden="true"><path d="M8 18L1 22l7 4zM6 5L0 8l6 3zM6 33l-6 3 6 3z"/><path d="M58 22L38 14 22 13 18 3 6 2l3 11-2 4v10l2 4-3 11 12-1 4-10 16-1z"/><path d="M42 22l-8-4H24v8h10zM18 3L6 2l1 6 12-1zM18 41l-12 1 1-6 12 1z"/></svg>`,SS=new Map;hy.forEach((e,t)=>SS.set(e.id,new V(Math.sin(t*1.05)*11,t*1.1+Ey(e)*1.4,-t*17-Ey(e)*15))),gy.forEach(e=>{let t=SS.get(e.bonus.after);SS.set(e.id,new V(t.x+(t.x>0?17:-17),t.y+3.5,t.z-5))});var CS={"first-light":[[`Shard`,1.5]],"stone-garden":[[`LowBlock`,.6]],"solar-current":[[`Canopy`,.8]],"glass-river":[[`Mine`,1.6]],"high-line":[[`Pad`,.8]],heartbeat:[[`Scanner`,1.1]],foundry:[[`TallBlock`,.6]],"long-night":[[`Sentry`,1]],corkscrew:[[`Shard`,2]],crossfire:[[`Sentry`,1]],featherfall:[[`Core`,2.6]],crossroads:[[`Beacon`,.6]],"iron-line":[[`Rail`,.8]],"low-bridge":[[`Bar`,.75]],"other-side":[[`GatePost`,.3]],needle:[[`TallBlock`,.4]],switchyard:[[`Rail`,.8],[`Scanner`,.8]],"two-skies":[[`GatePost`,.3],[`Shard`,1.2]],"last-span":[[`Gate`,.16]],"sun-gate":[[`Canopy`,.8],[`Beacon`,.6]],"black-ice":[[`Bar`,.75],[`Mine`,1.2]],"frost-express":[[`Rail`,.8],[`Bar`,.75]],counterweight:[[`TallBlock`,.6]],"great-engine":[[`Gear`,.42]],"mirror-lake":[[`GatePost`,.3],[`Core`,2]],undertow:[[`GatePost`,.3],[`Rail`,.8]],hourglass:[[`GatePost`,.36]],"trade-winds":[[`Pennant`,.9]],weathervane:[[`Pennant`,.9],[`Scanner`,.8]],"storm-crown":[[`Pennant`,1.2],[`Sentry`,.9]],"dead-fleet":[[`Mine`,1.6],[`Sentry`,.9]],"shadow-run":[[`Warden`,.055]],warden:[[`Warden`,.1]]},wS=[[`Arch`,.95],[`Spire`,.85],[`Stack`,.8],[`Monolith`,.75],[`Mast`,.9],[`Wreck`,.8]],TS=new W(2376266),ES,eC=document.getElementById(`menu`),tC=document.getElementById(`sheet`);function nC(){let e=function(){if(!my.some(e=>b3(e,0)))return null;let e=wy(Cy(q.last)??hy[0]),t=Math.max(0,hy.indexOf(e));return[e,...hy.slice(t),...hy.slice(0,t)].find(e=>x3(e)&&!b3(e,q.grade))??e}(),t=[...e?[[J(`continue`),`${hy.includes(e)?`${hy.indexOf(e)+1}. `:``}${S6(e.name)} (${S6(tv[q.grade].name)})`,()=>ES.fly(Ty(e,q.grade))]]:[],[J(`solo`),J(`soloNote`,hy.length,uy.length),()=>ES.map(!1)],...ox()&&!nx()&&!matchMedia(`(any-pointer: fine)`).matches?[]:[[J(`duo`),J(`duoNote`),()=>ES.map(!0)]],[J(`hangar`),J(`hangarNote`,u6.filter(d6).length,u6.length),()=>sC(`hangar`)],[J(`settings`),``,()=>sC(`settings`)],[J(`help`),``,()=>sC(`help`)]],n=eC.querySelector(`nav`);n.innerHTML=t.map(([e,t])=>`<button class="line"><strong>${e}</strong>${t?`<small>${t}</small>`:``}</button>`).join(``),n.querySelectorAll(`button`).forEach((e,n)=>{e.onclick=t[n][2],e.onpointerenter=()=>e.focus({preventScroll:!0})}),eC.querySelector(`footer`).innerHTML=`<span class="gold">★ ${y3()} / ${my.length*3}</span><span>${J(`menuKeys`)}</span>`,C6(),n.querySelector(`button`).focus()}function rC(e,t){let n=t===`ArrowDown`?1:t===`ArrowUp`?-1:0,r=t===`ArrowRight`?1:t===`ArrowLeft`?-1:0;if(!n&&!r)return;let i=document.activeElement,a=i?.closest(`.line`)??null,o=[...e.querySelectorAll(`.line`)];if(!o.length){let t=[...e.querySelectorAll(`button:enabled`)];t[(t.indexOf(i)+(n||r)+t.length)%t.length]?.focus()}else if(n){let e=o[(o.indexOf(a)+(a?n:1)+o.length)%o.length];(e.matches(`button`)?e:e.querySelector(`.sel`)??e.querySelector(`input, button`))?.focus()}else if(i instanceof HTMLInputElement)r>0?i.stepUp():i.stepDown(),i.dispatchEvent(new Event(`input`));else{let e=[...a?.querySelectorAll(`button:enabled`)??[]],t=e[e.indexOf(i)+r];if(!t)return;t.click();return}ES.tick()}var iC=null,aC=()=>tC.open,oC=()=>tC.open&&tC.dataset.kind===`hangar`;function sC(e){tC.dataset.kind=e,dC=!1;let t=document.activeElement,n=t?.closest(`#menu nav, #panel, #map`);iC=n?{root:n,at:[...n.querySelectorAll(`button`)].indexOf(t)}:null,e===`help`?function(){let e=(e,t,n)=>`<tr><th>${J(e)}</th><td>${t}</td><td>${n}</td></tr>`;tC.innerHTML=`${lC(`help`)}<p>${J(`helpGoal`)}</p>
    <table class="keys"><thead><tr><th></th><td>${J(`keyboard`)}</td><td>Gamepad</td></tr></thead><tbody>
    ${e(`steer`,`${bC(`left`)} ${bC(`right`)}`,xC(`LS`))}${e(`jumpGlide`,bC(`jump`),xC(`A`))}${e(`faster`,bC(`up`),xC(`RT`))}${e(`slower`,bC(`down`),xC(`LT`))}
    ${e(`pauseKey`,`${xC(`Esc`)}${y8(`KeyP`)?``:xC(`P`)}`,xC(`Start`))}${e(`checkpointKey`,bC(`checkpoint`),xC(`Y`))}${e(`restart`,bC(`restart`),xC(`View`))}${e(`slowKey`,bC(`slow`),``)}${e(`soundKeys`,`${xC(`N`)} / ${xC(`M`)}`,``)}</tbody></table>
    <h3>${J(`touchKeys`)}</h3><p>${J(`touchHelp`)}</p>
    <h3>${J(`road`)}</h3><ul>${[`helpGrades`,`helpFuel`,`helpRewind`,`helpHull`,`helpStars`,`helpMedals`,`helpBars`,`helpRails`,`helpGates`,`helpWind`,`helpHunt`].map(e=>`<li>${J(e)}</li>`).join(``)}</ul>
    <h3>${J(`duo`)}</h3><p>${J(`duelBlurb`)}</p><table class="keys"><tbody><tr><th>${J(`player1`)}</th><td>${SC(`wasd`)}</td></tr><tr><th>${J(`player2`)}</th><td>${SC(`arrows`)} ${J(`or`)} Gamepad</td></tr></tbody></table>`,uC()}():vC(),tC.showModal(),tC.scrollTop=0,(tC.querySelector(`.line input, .line .sel`)??tC.querySelector(`button`))?.focus()}function cC(){tC.open&&(C8(null),fC=null,tC.close(),tC.dataset.kind===`hangar`&&nC(),iC&&iC.root.querySelectorAll(`button`)[iC.at]?.focus())}var lC=e=>`<header><h2>${J(e)}</h2><button data-close>${J(`close`)}</button></header>`;function uC(){for(let e of tC.querySelectorAll(`[data-close]`))e.onclick=cC}var dC=!1,fC=null,pC=-1e9,mC={left:`left`,right:`right`,up:`faster`,down:`slower`,jump:`jumpGlide`,checkpoint:`checkpointKey`,restart:`restart`,slow:`slowKey`},hC=(e,t)=>({pick:[[`on`,J(`on`)],[`off`,J(`off`)]],now:q[e]?`on`:`off`,set:n=>{q[e]=n===`on`,ES.changed(t)}}),gC=()=>`<section><h3>${J(`goals`)} <span>${u6.filter(d6).length} / ${u6.length}</span></h3><p>${J(`goalsNote`)}</p><ul class="feats">${u6.map(e=>{let t=d6(e),n=Math.min(e.of,e.now());return`<li class="${t?`done`:``}" tabindex="-1"><b>${t?`✓`:``}</b><span><strong>${S6(e.name)}</strong><small>${S6(e.note)}</small></span>${!t&&e.of>1?`<em>${n} / ${e.of}</em>`:``}<span class="prize">${y6(e.prize)}${S6(b6(e.prize))}</span></li>`}).join(``)}</ul></section>`;async function _C(e){try{if(!e)return await document.exitFullscreen();await document.documentElement.requestFullscreen(),await navigator.keyboard?.lock?.([`Escape`])}catch{}}function vC(){let e=tC.dataset.kind===`hangar`,t=e?function(){let e=g6(),t=_6(),n=e=>t=>{q[e]=t,ES.changed(`ship`)};return[[`looks`,[{name:`ship`,says:S6(C3().blurb),now:C3().id,set:n(`ship`),pick:t2.map(e=>[e.id,S6(e.name),!S3(e),S3(e)?void 0:`${S6(e.name)} <small>★ ${e.stars}</small>`])},{name:`paint`,says:S6(e.name),now:e.id,set:n(`paint`),pick:a6.map(e=>[e.id,S6(e.name),!m6(e),y6(e.id)])},{name:`trail`,says:S6(t.name),now:t.id,set:n(`trail`),pick:o6.map(e=>[e.id,S6(e.name),!h6(e),y6(e.id)])}]]]}():[[`sound`,[{name:`master`,from:`master`},{name:`musicVolume`,from:`music`},{name:`effects`,from:`effects`}]],[`display`,[{name:`languageName`,pick:[[`en`,`English`],[`tr`,`Türkçe`]],now:q.lang,set:e=>{(function(e){q.lang=e,u3(),C6()})(e),ES.changed(`words`)}},{name:`quality`,note:`qualityNote`,pick:[[`auto`,J(`auto`)],[`low`,J(`low`)],[`medium`,J(`medium`)],[`high`,J(`high`)]],now:q.quality,set:e=>{q.quality=e,ES.changed(`look`)}},...document.fullscreenEnabled?[{name:`fullscreen`,pick:[[`on`,J(`on`)],[`off`,J(`off`)]],now:document.fullscreenElement?`on`:`off`,set:e=>void _C(e===`on`)}]:[],{name:`textSize`,pick:[[`normal`,J(`normal`)],[`large`,J(`large`)],[`huge`,J(`huge`)]],now:q.text,set:e=>{q.text=e,ES.changed(`look`)}},{name:`shapes`,note:`shapesNote`,...hC(`shapes`,`look`)},{name:`shake`,...hC(`shake`,`look`)},{name:`rumble`,...hC(`rumble`,`look`)}]],[`keysTitle`,[...h8.map(e=>({name:mC[e],act:fC===e?J(`keyPress`):bC(e),run:()=>function(e){fC=e,C8(t=>{fC=null,pC=performance.now(),t!==`Escape`&&(function(e,t){let n=_8[e],r=y8(t);if(r&&r!==e){let e=_8[r].filter(e=>e!==t);_8[r]=e.length?e:[n[0]]}_8[e]=[t]}(e,t),q.keys=b8(),u3(),ES.changed(`words`)),ES.tick(),vC()})}(e)})),{name:`keysReset`,note:`keysResetNote`,act:J(`resetDo`),run:()=>{x8(),q.keys={},ES.changed(`words`)}}]],[`progress`,[{name:`openAllName`,note:`openAllNote`,...hC(`openAll`,`locks`)},{name:`reset`,note:dC?`resetSure`:`resetNote`,act:J(dC?`resetYes`:`resetDo`),run:()=>{dC?(function(){for(let e of xy)o3(e.id,{stars:0,skipped:!1,runs:{}});q.last=my[0].id,q.ship=q.ship2=t2[0].id,q.paint=q.trail=``,q.told=[],u3(),Object.assign(m3,{near:0,grind:0,stomp:0,flow:0,clean:0,rival:0,ships:[],got:[]}),h3()}(),dC=!1,ES.changed(`locks`)):dC=!0}}]]],n=t.flatMap(([,e])=>e),r=[...tC.querySelectorAll(`.line`)].findIndex(e=>e.contains(document.activeElement)),i=tC.scrollTop;tC.innerHTML=lC(e?`hangar`:`settings`)+t.map(([e,t])=>`<section><h3>${J(e)}</h3>${t.map(e=>`<div class="line"><span>${J(e.name)}${e.note||e.says?`<small>${e.says??J(e.note)}</small>`:``}</span>${(e=>`from`in e?`<input type="range" min="0" max="100" step="10" value="${q[e.from]}" aria-label="${J(e.name)}"><output>${q[e.from]}</output>`:`act`in e?`<button class="${dC&&e.name===`reset`?`danger`:``}">${e.act}</button>`:`<div class="pick" role="group" aria-label="${J(e.name)}">${e.pick.map(([t,n,r,i])=>`<button data-v="${t}" class="${t===e.now?`sel`:``}" aria-pressed="${t===e.now}" ${i?`title="${n}" aria-label="${r?J(`isLocked`,n):n}"`:``} ${r?`disabled`:``}>${i??n}</button>`).join(``)}</div>`)(e)}</div>`).join(``)}</section>`).join(``)+(e?gC():``),tC.scrollTop=i,uC();let a=[...tC.querySelectorAll(`.line`)],o=()=>{u3(),ES.tick(),vC()};n.forEach((e,t)=>{let n=a[t],r=n.querySelector(`input`);if(`from`in e)r.oninput=()=>{q[e.from]=Number(r.value),n.querySelector(`output`).textContent=r.value,u3(),ES.changed(`look`)};else for(let t of n.querySelectorAll(`button`))t.onclick=()=>{`act`in e?(e.name!==`reset`&&(dC=!1),e.run()):(dC=!1,e.set(t.dataset.v)),o()}}),r>=0&&a[r].querySelector(`.sel, input, button`)?.focus()}var yC=e=>({ArrowLeft:`←`,ArrowRight:`→`,ArrowUp:`↑`,ArrowDown:`↓`,Space:J(`space`),ControlLeft:`Ctrl`,ShiftLeft:`Shift`,ShiftRight:`Shift`})[e]??e.replace(/^(Key|Digit)/,``).replace(/^Numpad/,`Num `),bC=e=>v8(e).map(e=>xC(yC(e))).join(` `),xC=(...e)=>e.map(e=>`<kbd>${e}</kbd>`).join(``),SC=e=>e===`wasd`?xC(`W`,`A`,`S`,`D`,J(`space`)):e===`arrows`?xC(`↑`,`←`,`↓`,`→`,`Enter`):e===`both`?`${xC(`←`,`→`)} ${J(`or`)} ${xC(`A`,`D`)} ${xC(J(`space`))}`:`${xC(`LS`,`A`,`LT`,`RT`)}`,CC=[1,.85,.7,.55],wC=.02,TC=90,EC=class{step=0;times=[];before=0;settled=!1;frame(e){if(this.settled||e<=0||e>=.1||(this.times.push(e),this.times.length<TC))return!1;let t=this.times.sort((e,t)=>e-t)[45];return this.times.length=0,this.before&&t>this.before*.93?(this.settled=!0,this.step--,!0):t<=wC||this.step===CC.length-1?(this.before=0,!1):(this.before=t,this.step++,!0)}},ew=2,tw=0xff4a30,nw=e=>{let t=new di;for(let{geometry:n,material:r}of s9(e))t.add(new Ts(n,r.clone()));return t},rw=(e,t=tw)=>new Ts(e,new ss({color:t,transparent:!0,opacity:0,depthWrite:!1,side:2})),iw=(e,t)=>{e.material.opacity=t,e.visible=t>.01},aw=e=>e.rotateX(-Math.PI/2);function ow(e){let t=cS[e.base??e.id];if(e.grade!==2)return t;let n=new W,r=(e,t,r,i=1)=>n.set(e).lerp(new W(t),r).multiplyScalar(i).getHex();return{zenith:r(t.zenith,525078,.6,.6),horizon:r(t.horizon,3806544,.62,.72),glow:r(t.glow,0xff5fa0,.55),slab:r(t.slab,6972304,.5,.72),slabAlt:r(t.slabAlt,5656448,.5,.68),block:r(t.block,0xff4a7a,.45),rock:r(t.rock,2759754,.6,.8),planet:r(t.planet,6965920,.55,.8)}}var sw=9399295,cw={a:0xffc24d,b:5884392},lw={"+":4182154,">":0xff8a2b,"<":4165600,g:sw,m:4869970,n:4869970},uw={"~":e=>{e.lineWidth=11;for(let t of[36,64,92])e.beginPath(),e.moveTo(18,t),e.bezierCurveTo(40,t-26,48,t-26,64,t),e.bezierCurveTo(80,t+26,88,t+26,110,t),e.stroke()},a:e=>{e.lineWidth=15,e.beginPath(),e.arc(64,64,38,0,7),e.stroke()},b:e=>{e.fillRect(28,28,72,72)}},dw={"+":e=>{e.fillRect(54,28,20,72),e.fillRect(28,54,72,20)},">":e=>{e.lineWidth=13;for(let t of[34,62,90])e.beginPath(),e.moveTo(26,t+16),e.lineTo(64,t-12),e.lineTo(102,t+16),e.stroke()},"<":e=>{for(let t of[30,56,82])e.fillRect(24,t,80,14)},g:e=>{for(let[t,n]of[[50,-1],[78,1]])e.beginPath(),e.moveTo(28,t),e.lineTo(100,t),e.lineTo(64,t+n*34),e.fill()}},fw={prize:e=>{e.beginPath(),e.moveTo(64,8),e.lineTo(98,64),e.lineTo(64,120),e.lineTo(30,64),e.fill()},plain:e=>{e.beginPath(),e.moveTo(64,10),e.lineTo(104,58),e.lineTo(80,58),e.lineTo(80,118),e.lineTo(48,118),e.lineTo(48,58),e.lineTo(24,58),e.fill()}};function pw(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);n.fillStyle=n.strokeStyle=`#fff`,e(n);let r=new Tl(t);return r.colorSpace=ht,r.anisotropy=8,r}var mw=e=>()=>(e=e*1664525+0x3c6ef35f>>>0)/4294967296,hw=new V(0,0,1),gw=[[{name:`Arch`,every:58,far:[36,46],size:[1.5,1.7],y:[-17,8],yaw:1.6,tilt:.16}],[{name:`Spire`,every:19,far:[27,62],size:[1,1.9],y:[-19,7],yaw:6.3,tilt:.3}],[{name:`Stack`,every:36,far:[32,52],size:[1.5,1.7],y:[-22,8],yaw:.7},{name:`Gear`,every:74,far:[40,40],size:[2,2.2],y:[-9,12],yaw:.9,spin:`self`}],[{name:`Monolith`,every:28,far:[30,56],size:[1.1,1.7],y:[-16,16],yaw:6.3,tilt:.5}],[{name:`Mast`,every:27,far:[30,56],size:[1.3,1.4],y:[-15,7],yaw:.7,tilt:.08,spin:`top`}],[{name:`Wreck`,every:46,far:[36,46],size:[1.4,1.9],y:[-15,20],yaw:6.3,tilt:.9}]];function _w(e,t=1,n=!1){let r=new di,i=ow(e),a=Ey(e),o=new U().makeRotationZ(Math.PI).setPosition(0,12,0),s=(e,t,n=0,r=0)=>{let i=new U().makeTranslation(e,n,-(t+.5)*4);return r?i.premultiply(o):i},c=[[],[]],l=(e,t,n=r,i=!0,a)=>{let o=[];if(t.length)for(let{geometry:r,material:s}of s9(e)){let e=s.clone();o.push(e);let l=new Cc(r,e,t.length);t.forEach((e,t)=>{l.setMatrixAt(t,e.m),l9(s)&&e.c&&l.setColorAt(t,e.c)}),l.castShadow=l.receiveShadow=i,l.frustumCulled=!1,i&&a!==void 0&&c[a].push(l),n.add(l)}return o},u={a:[],b:[],m:[],n:[]},d=[],f=new Map,p=new W(i.block),m=new W(0xd9d2c4);for(let t of e.ceiling.length?[0,1]:[0]){let a={road:[],glass:[],low:[],tall:[],canopy:[],pad:[],rail:[],bar:[]},o=(e,n,r=0)=>s(Ev(e),n,r,t);e.rows.forEach((r,s)=>{let c=s>0&&e.checkpoints.some((n,r)=>n===s&&e.checkLayers[r]===t),l=s*4>=e.finishZ-4;for(let r=0;r<7;r++){let d=ny(e,r,s,t);if(d===`.`||d===`S`||d===`W`)continue;if(n&&uw[d]&&f.set(d,[...f.get(d)??[],o(r,s,.04).multiply(new U().makeRotationX(-Math.PI/2)).scale(new V(1.5,2.6,1))]),d===`a`||d===`b`){u[d].push({m:o(r,s),c:new W(cw[d])});continue}if(d===`r`||d===`R`){a.rail.push({m:o(r,s)});continue}let h=new W(lw[d]??(Math.floor(s/2)%2?i.slabAlt:i.slab));c&&h.set(0xfff4d6),l&&h.set((s+r)%2?0xfff4d6:i.block),d===`~`?a.glass.push({m:o(r,s),c:new W(0xa8e4ff)}):(a.road.push({m:o(r,s),c:h}),(d===`o`||d===`k`)&&a.low.push({m:o(r,s),c:p}),d===`H`&&a.tall.push({m:o(r,s),c:p}),(d===`^`||d===`K`)&&a.canopy.push({m:o(r,s,2.3),c:new W(i.glow)}),d===`T`&&a.bar.push({m:o(r,s)}),d===`j`&&a.pad.push({m:o(r,s,.02)}),(d===`m`||d===`n`)&&u[d].push({m:o(r,s),c:m}),dw[d]&&f.set(d,[...f.get(d)??[],o(r,s,.03).multiply(new U().makeRotationX(-Math.PI/2)).scale(new V(1.6,2.8,1))]))}});for(let e of l(`Slab`,a.road,r,!0,t))e.userData.pulse=!0;for(let e of l(`Slab`,a.glass,r,!0,t))l9(e)&&(e.transparent=!0,e.opacity=.62,e.roughness=.04,e.metalness=.25,e.envMapIntensity=1.6);d.push(...l(`Rail`,a.rail,r,!0,t).filter(e=>e.name.includes(`Glow`))),l(`LowBlock`,a.low,r,!0,t),l(`TallBlock`,a.tall,r,!0,t),l(`Bar`,a.bar,r,!0,t),l(`Pad`,a.pad,r,!1);for(let e of l(`Canopy`,a.canopy,r,!1))e.transparent=!0,e.opacity=.4,e.depthWrite=!1}let h=new Map;for(let[e,t]of f){let n=new Cc(new ou(1,1),new ss({map:pw(dw[e]??uw[e]),color:dw[e]?0xffffff:730931,transparent:!0,depthWrite:!1}),t.length);h.set(e,n.material),t.forEach((e,t)=>n.setMatrixAt(t,e)),n.frustumCulled=!1,r.add(n)}let g=(e,t,n)=>{let a=new Cc(new nu(...e),new ss({color:new W(i.glow).multiplyScalar(n)}),Math.max(1,t.length));return t.forEach((e,t)=>a.setMatrixAt(t,e)),a.count=t.length,a.frustumCulled=!1,r.add(a),a.material},_=[],v=[];for(let[t,n]of[e.rows,e.ceiling].entries())n.forEach((r,i)=>{let a=e=>!`.SWabmnrR`.includes(r[e]),o=[...r].flatMap((e,t)=>a(t)?[t]:[]);if(o.length){for(let[e,n]of[[o[0],-1],[o.at(-1),1]])_.push(s(Ev(e)+n*.91,i,.04,t));if(e.edges&&n[i+1]&&!/[^.S]/.test(n[i+1]))for(let e of o)v.push(s(Ev(e),i,.04,t).multiply(new U().makeTranslation(0,0,-1.7)))}});g([.12,.07,1.5],_,1.5);let y=g([1.9,.07,.45],v,1),b=y.color.clone();for(let t of e.forks)for(let e of[-1,1]){let n=e===t.prize,i=new Cc(new ou(1,1),new ss({map:pw(fw[n?`prize`:`plain`]),color:n?0xffb52e:2068362,transparent:!0,depthWrite:!1}),3);[-9,-5,1].forEach((n,r)=>i.setMatrixAt(r,s(e*4,t.from+n,.03).multiply(new U().makeRotationX(-Math.PI/2)).scale(new V(4.4,7,1)))),r.add(i)}let x=[e.rows,e.ceiling].flatMap((e,t)=>e.flatMap((n,r)=>{let i=[...n].flatMap((e,t)=>e===`g`?[t]:[]);if(!i.length||e[r-1]?.includes(`g`))return[];let a=1;for(;e[r+a]?.includes(`g`);)a++;return[{x:oy(t,(Ev(i[0])+Ev(i.at(-1)))/2,0)[0],width:i.length*2,z:-(r+a/2)*4,up:t?-1:1}]}));l(`GatePost`,x.flatMap(e=>[-1,1].map(t=>({m:new U().makeTranslation(e.x+t*(e.width/2+.6),0,e.z)}))));let S=new Cc(new nu(1,.05,.05),new ss({color:new W(sw).multiplyScalar(1.6),transparent:!0,opacity:.55,depthWrite:!1,blending:2}),Math.max(1,x.length*7));S.count=x.length*7,r.add(S);let C=[`a`,`b`].map(e=>{let t=new di;r.add(t);let n=l(`Slab`,u[e],t,!1);for(let t of n)t.transparent=!0,t.emissive.set(cw[e]);return{t:e,mats:n}}),w=[`m`,`n`].map(e=>{let t=new di;r.add(t);let n=l(`TallBlock`,u[e],t).filter(l9);for(let e of n)e.emissive.set(0xff5a24);return{t:e,g:t,mats:n}}),T=new Cc(s9(`Shard`)[0].geometry,s9(`Shard`)[0].material.clone(),Math.max(1,e.shards.length));T.count=e.shards.length,T.frustumCulled=!1,r.add(T);let E=mw(e.rows.length*97+e.id.length),D={RockA:[],RockB:[],RockC:[]};for(let t=-20;t<e.finishZ+200;t+=9)for(let e of[-1,1]){if(E()<(a===2||a===4?.7:a===5?.6:.4))continue;let n=17+E()**1.6*90,r=1.2+E()*2.4+n*.07;D[[`RockA`,`RockB`,`RockC`][Math.floor(E()*3)]].push({m:new U().compose(new V(e*(n+r),-9-E()*16+(n>60?E()*26:0),-t),new mn().setFromEuler(new vr((E()-.5)*.3,E()*6.3,(E()-.5)*.3)),new V().setScalar(r)),c:new W(i.rock).offsetHSL((E()-.5)*.03,0,(E()-.5)*.08)})}for(let[e,t]of Object.entries(D))for(let n of l(e,t,r,!1))n.transparent=!0,n.userData.fade=!0;let ee=[];for(let t of gw[a]){let n=[],a=[];for(let r=30;r<e.finishZ+160;r+=t.every){let e=E()<.5?-1:1,o=t.size[0]+E()*t.size[1],s=e*(t.far[0]+E()**1.4*t.far[1]),c=t.y[0]+E()*t.y[1],l=t.yaw?(E()-.5)*t.yaw:0,u=(E()-.5)*(t.tilt??0),d=new V(s,c,-r-E()*t.every*.4),f=new mn().setFromEuler(new vr(u,l,u*.7)),p=(E()<.5?-1:1)*(.25+E()*.4);t.spin===`self`?a.push({p:d,q:f,s:o,speed:p}):n.push({m:new U().compose(d,f,new V().setScalar(o)),c:new W(i.rock).offsetHSL(0,0,.05+E()*.07)}),t.spin===`top`&&a.push({p:new V(0,10,1.35).multiplyScalar(o).applyQuaternion(f).add(d),q:f,s:o,speed:Math.abs(p)*2.4})}let o=e=>{for(let t of e)t.transparent=!0,t.userData.fade=!0};if(o(l(t.name,n,r,!1)),a.length){let e=r.children.length;o(l(t.spin===`top`?`Rotor`:t.name,a.map(()=>({m:new U,c:new W(i.rock).offsetHSL(0,0,.06)})),r,!1)),ee.push({meshes:r.children.slice(e),at:a})}}let O=[];for(let t of e.winds)for(let n=t.from;n<Math.min(t.to,e.rows.length);n+=7)for(let e of[-1,1])O.push({m:new U().makeTranslation(e*8.6,0,-(n+.5)*4).scale(new V(t.dir,1,1))});for(let e of l(`Pennant`,O,r,!1))e.side=2;let k=e.winds.length?84:0,A=new Cc(new nu(1,.035,.035),new ss({color:0xffffff,transparent:!0,opacity:.42,depthWrite:!1}),Math.max(1,k));A.count=k,r.add(A);let te=Array.from({length:k},()=>({x:E()*30,y:.7+E()**1.5*8,z:E()*120,v:13+E()*9,l:1.4+E()*2.6}));l(`Beacon`,e.checkpoints.slice(1).flatMap((t,n)=>[-1,1].map(r=>({m:s(r*9,t,0,e.checkLayers[n+1])})))),l(`Gate`,[{m:new U().makeTranslation(0,0,-e.finishZ)}],r,!1);let j=Array.from({length:t},()=>function(e){let t=new di,n=new di;n.position.y=12,n.rotation.z=Math.PI,t.add(n);let r=e.mines.map(e=>{let r=nw(`Mine`);return r.position.set(e.x,0,-e.z),(e.layer?n:t).add(r),r}),i=e.cores.map(e=>{let r=nw(`Core`);return r.position.set(e.x,e.y+.35,-e.z),r.scale.setScalar(1.5),(e.layer?n:t).add(r),r}),a=e.scanners.map(e=>{for(let n of[-1,1]){let r=nw(`Scanner`);r.position.set(n*8.4,0,-e.z),r.scale.x=n,t.add(r)}let n=rw(new nu(16.4,.12,.12,8)),r=rw(new nu(16.4,.4,.4,8)),i=rw(aw(new ou(14,1.6,7,1)));return n.position.set(0,.35,-e.z),r.position.copy(n.position),i.position.set(0,.05,-e.z),t.add(n,r,i),{s:e,beam:n,halo:r,floor:i}}),o=e.sentries.map((e,n)=>{let r=nw(`Sentry`);r.scale.setScalar(1.5),t.add(r);let i=rw(new nu(.16,.16,1),0xffb08a);return t.add(i),{s:e,o:r,bolt:i,side:n%2?-1:1,here:0}}),s=e.hunts.length?nw(`Warden`):null;s&&(s.visible=!1,t.add(s),s.traverse(e=>{e instanceof Ts&&/Shell|Dark/.test(e.material.name)&&(e.material.emissive.set(2759196),e.material.emissiveIntensity=1)}));let c=t=>e.hunts.some(e=>t>=e.from&&t<e.to),l=0,u=0,d=nw(`Miner`);d.visible=!1,t.add(d);let f=0,p=0,m=Array.from({length:4},()=>{let e=rw(aw(new ou(1.8,3.8))),n=rw(aw(new su(.62,.72,4,1,Math.PI/4)));return t.add(e,n),{fill:e,frame:n}}),h=Array.from({length:4},()=>{let e=rw(aw(new su(.8,1,32)),0xffc08a),n=rw(new cu(1,16,10),0xffe0b0);return t.add(e,n),{ring:e,flash:n,age:9}}),g=0,_=new V,v=new V;return{group:t,blast(e,t){let n=h[g++%h.length];n.age=0;for(let r of[n.ring,n.flash])r.position.set(Ev(e),.12,-(t+.5)*4)},update(t,n,g,y,b){let x=1-g%.75/.75,S=!1;r.forEach((r,i)=>{let a=e.mines[i],o=a.z-n;r.visible=!(t.mines&1<<i)&&o<84&&o>-14,r.position.y=Math.max(0,o-66)*.3,r.rotation.y=y/900+i,r.scale.setScalar(1+x*.06),o>58&&o<100&&(S=!0,p+=(a.x-p)*Math.min(1,b*3))}),f+=(+!!S-f)*Math.min(1,b*2.5),d.visible=f>.02,d.position.set(p,6.5+(1-f)*30,-(n+78)),d.rotation.z=Math.sin(y/500)*.08,d.scale.setScalar(1.6),i.forEach((n,r)=>{n.visible=!(t.cores&1<<r),n.rotation.y=y/700+r,n.position.y=e.cores[r].y+.35+Math.sin(y/380+r)*.08});for(let{s:e,beam:t,halo:n,floor:r}of a){let i=xv(e,g),a=i>0,o=!a&&i>-.6;iw(t,a?1:o?.25:.05),iw(n,a?.35+.1*Math.sin(y/30):0),iw(r,a?.4:o?.12+.12*Math.sin(y/40):.06)}if(s){let e=c(n/4);l=e?Math.min(1,l+b/4.5):Math.max(0,l-b/3);let r=l*l*(3-2*l);u+=((t.shots.length?Ev(t.shots[0].lane)*.7:Math.sin(y/2600)*5)-u)*Math.min(1,b*1.5),s.visible=l>0,s.position.set(u*r,e?42-r*19+Math.sin(y/1100)*.8:23+(1-r)*70,-(n+(e?-60+r*162:102+(1-r)*90))),s.rotation.set(Math.sin(y/1700)*.03+(e?0:(1-r)*.5),0,-u*.02+Math.sin(y/1300)*.03),s.scale.setScalar(.92)}for(let e of o){let r=!!s&&c(e.s.from),i=n/4,a=i>e.s.from-14&&i<e.s.to+1;e.here+=(+!!a-e.here)*Math.min(1,b*2),e.o.visible=e.here>.02&&!r,e.o.position.set(e.side*(9.2+(1-e.here)*26)+Math.sin(y/900)*.5,3.4+(1-e.here)*12+Math.sin(y/600)*.3,-(n+17)),e.o.rotation.set(0,-e.side*.35,y/1500);let o=t.shots.find(t=>{let n=(t.at+e.s.offset)%T2;return Math.min(n,T2-n)<.1}),l=o?1-(o.at-g)/.3:-1;iw(e.bolt,+(l>0&&l<1)),o&&e.bolt.visible&&(r?_.copy(s.position).add(v.set(e.side*6,-2,24)):_.copy(e.o.position),v.set(Ev(o.lane),0,-(o.row+.5)*4),e.bolt.position.lerpVectors(_,v,l),e.bolt.lookAt(v),e.bolt.scale.z=3)}m.forEach(({fill:e,frame:n},r)=>{let i=t.shots[r],a=i?Math.min(1,1-(i.at-g)/T2):0;if(iw(e,i?.3+.45*a+(a>.7?.2*Math.sin(y/25):0):0),iw(n,i?.95:0),!i)return;e.position.set(Ev(i.lane),.06,-(i.row+.5)*4),n.position.copy(e.position).setY(.09);let o=1+(1-a)*1.4;n.scale.set(ew*o,1,4*o)});for(let e of h){e.age+=b;let t=Math.min(1,e.age/.45);iw(e.ring,1-t),iw(e.flash,(1-t)**2*.9),e.ring.scale.setScalar(1+t*4),e.flash.scale.set(.6+t*1.6,.6+t*2.4,.6+t*1.6)}}}}(e));r.add(...j.map(e=>e.group)),tb(r);let M=new U,ne=new mn,re=new V(0,1,0),ie=new V(1,1,1),N=new V(0,0,0),ae=new V,oe=new V;return{group:r,blast:(e,t,n=0)=>j[n].blast(e,t),update(t,n,r,i,a,o=0){j.forEach((e,t)=>{e.group.visible=t===o}),j[o].update(t,n,r,i,a),c.forEach((e,n)=>{for(let r of e)r.castShadow=n===t.layer});let s=Math.exp(-(r%.75)*9);for(let e of d)e.emissiveIntensity=.45+3*s;y.color.copy(b).multiplyScalar(1.5+Math.sin(i/130)*.7);for(let{t:e,mats:t}of C){let n=yv(e,r),i=n>0&&n<.6?.5+.5*Math.sin(n*36):0,a=h.get(e);a&&(a.opacity=n>0?1:.35);for(let e of t)e.opacity=n>0?1-i*.45:n>-.35?.24:.05,e.emissiveIntensity=n>0?.18+i*.7:n>-.35?.8:.12,e.depthWrite=n>0}for(let{t:e,g:t,mats:n}of w){let a=Sv(e,r),o=a===0&&Sv(e,r+.5)>0;t.position.y=a-2+.015;for(let e of n)e.emissiveIntensity=o?.6+.4*Math.sin(i/35):a>0?.22:0}e.shards.forEach((e,n)=>{ne.setFromAxisAngle(re,i/500+n);let[r,a]=oy(e.layer,e.x,e.y+.1+Math.sin(i/350+n)*.08);ae.set(r,a,-e.z),T.setMatrixAt(n,M.compose(ae,ne,t.shards&1<<n?N:ie))}),T.instanceMatrix.needsUpdate=!0,ne.identity(),x.forEach((e,t)=>{for(let n=0;n<7;n++){let r=(n/7+i/1600)%1;S.setMatrixAt(t*7+n,M.compose(ae.set(e.x,e.up>0?r*12:12-r*12,e.z),ne,oe.set(e.width,1+2*Math.sin(r*Math.PI),1)))}}),S.instanceMatrix.needsUpdate=!0;for(let{meshes:e,at:t}of ee){t.forEach((t,n)=>{M.compose(ae.copy(t.p),ne.setFromAxisAngle(hw,i/1e3*t.speed).premultiply(t.q),oe.setScalar(t.s));for(let t of e)t.setMatrixAt(n,M)});for(let t of e)t.instanceMatrix.needsUpdate=!0}k&&(ne.identity(),te.forEach((t,r)=>{let a=n-8+((t.z-n)%120+120)%120,o=v4(e,Math.floor(a/4)),s=(t.x+i/1e3*t.v)%30-15;A.setMatrixAt(r,M.compose(ae.set(s*(o||1),t.y,-a),ne,o?oe.set(t.l*(1-(s/15)**4),1,1):N))}),A.instanceMatrix.needsUpdate=!0)}}}function vw(e,t=0){let n=new di,r=new Ts(new cu(900,48,32),new _u({side:1,depthWrite:!1,fog:!1,defines:{PLACE:t},uniforms:{a:{value:new W(e.zenith)},b:{value:new W(e.horizon)},c:{value:new W(e.glow)}},vertexShader:`varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 a, b, c; varying vec3 d;
      float h3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
        return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float fbm(vec3 p){ float s = 0., w = .5; for(int i = 0; i < 5; i++){ s += w * vn(p); p = p * 2.03 + 3.1; w *= .5; } return s; }
      void main(){ vec3 n = normalize(d);
        vec3 col = mix(b, a, smoothstep(0., .6, abs(n.y + .1)));
        vec3 light = normalize(vec3(-.35, .1, -1.));
        float cloud = fbm(n * vec3(2.2, 4.5, 2.2) + fbm(n * 3.) * 1.4);
        col = mix(col, mix(b, c, .35) * 1.15, smoothstep(.48, .85, cloud) * .55);
        col *= .72 + .5 * smoothstep(.25, .6, cloud);
        float sun = max(0., dot(n, light));
        #if PLACE == 1
          float az = atan(n.x, -n.z), wave = fbm(vec3(az * 3.2, 0., 1.)) * .34;
          float veil = smoothstep(.12 + wave, .16 + wave, n.y) * exp(-(n.y - .14 - wave) * 6.5) * (.45 + .55 * fbm(vec3(az * 26., n.y * 1.5, 4.)));
          col += mix(vec3(.12, .85, .55), vec3(.45, .25, .95), smoothstep(.2, .7, n.y)) * veil * .75;
        #elif PLACE == 2
          float smoke = fbm(vec3(n.x * 3., n.y * 9. - fbm(n * 5.) * 2.2, n.z * 3.));
          col = mix(col, b * .28, smoothstep(.42, .72, smoke) * smoothstep(-.35, .1, n.y) * .8);
          col += c * exp(-abs(n.y + .02) * 11.) * .28;
        #elif PLACE == 3
          col = mix(col, mix(b, c, .5), exp(-abs(n.y) * 26.) * .7);
        #elif PLACE == 4
          float turn = fbm(vec3(n.x * 2. + n.y * 3., n.y * 6., n.z * 2.));
          col = mix(col, a * .7, smoothstep(.45, .7, turn) * .75);
        #endif
        #if PLACE == 4
          col += c * (pow(sun, 7.) * .16 + smoothstep(.9835, .9850, sun) * .55);
        #elif PLACE == 5
          vec3 hole = normalize(vec3(.12, .2, -1.)), r = n - hole * dot(n, hole); float away = acos(clamp(dot(n, hole), -1., 1.));
          float disc = length(vec2(r.x * .92 + r.y * .38, (r.y * .92 - r.x * .38) * 4.6));
          float swirl = .55 + .45 * vn(vec3(atan(r.y, r.x) * 5., away * 60., 2.));
          col += c * (exp(-pow((disc - .27) * 13., 2.)) * swirl * 1.3 + exp(-pow((away - .118) * 95., 2.)) * 1.4 + exp(-away * 5.) * .22);
          col *= 1. - (1. - smoothstep(.1, .112, away)) * (1. - exp(-pow((disc - .27) * 13., 2.)) * step(r.y, 0.));
        #else
          col += c * (pow(sun, 14.) * .14 + smoothstep(.9972, .9978, sun) * 1.1 + pow(sun, 220.) * .35);
        #endif
        gl_FragColor = vec4(col, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),i=mw(11),a=new Float32Array(4800),o=new V;for(let e=0;e<1600;e++){let t=i()*2-1,n=i()*Math.PI*2,r=Math.sqrt(1-t*t);o.set(r*Math.cos(n),t,r*Math.sin(n)).multiplyScalar(800).toArray(a,e*3)}let s=new Sl(new vo().setAttribute(`position`,new eo(a,3)),new _l({color:0xffffff,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:t===2?.12:t===4?.25:.6,fog:!1}));if(n.add(r,s),t===5)return n;let c=new Ts(new cu(80,64,40),new yu({color:e.planet,roughness:1,fog:!1}));c.position.set(250,95,-640);let l=new Ts(new su(108,150,128),new ss({color:e.glow,transparent:!0,opacity:.25,side:2,fog:!1,depthWrite:!1}));if(l.position.copy(c.position),l.rotation.set(1.25,.35,0),t===0&&n.add(c,l),t===1){let e=c.clone();e.scale.setScalar(.42),e.position.set(-330,260,-600),c.scale.setScalar(.6),n.add(c,e)}if(t===2&&(c.scale.setScalar(1.7),c.position.set(330,60,-700),c.material.color.multiplyScalar(.55),n.add(c)),t===3){let e=c.clone();c.position.set(210,150,-640),e.position.set(210,-150,-640),l.position.copy(c.position);let t=l.clone();t.position.copy(e.position),t.rotation.x=-1.25,n.add(c,e,l,t)}return t===4&&(c.scale.setScalar(.35),c.position.set(330,210,-600),n.add(c)),n}var X=e=>document.getElementById(e),yw=X(`hud`),bw=X(`panel`),xw=X(`hint`),Sw=new p0({canvas:X(`view`),antialias:!0});Sw.shadowMap.enabled=!0,Sw.toneMapping=4;var Cw=new bi,ww=new _f(58,1,.1,2e3),Tw=new S0(Sw,new or(1,1,{samples:4,type:_})),Ew=new C0(Cw,ww);Tw.addPass(Ew);var eT=new T0(new B(1,1),.35,.5,.92);Tw.addPass(eT),Tw.addPass(new ev);function tT(){ww.aspect=innerWidth/innerHeight,ww.updateProjectionMatrix(),Sw.setSize(innerWidth,innerHeight,!1),Tw.setSize(nT?innerWidth/2:innerWidth,innerHeight)}var nT=null,rT=new r(0xffffff,3493978,.9),iT=new wf(0xffe6c4,2.6);iT.castShadow=!0,iT.shadow.mapSize.set(2048,2048),iT.shadow.bias=-6e-4,Object.assign(iT.shadow.camera,{left:-16,right:16,top:45,bottom:-20,near:1,far:90});var aT=X(`boot`);try{await o9(e=>{aT.querySelector(`i`).style.width=`${12+e*88}%`})}catch(e){throw aT.querySelector(`p`).textContent=J(`loadFailed`),e}var oT=new nS(C3()),sT=oT.root;oT.fit(C3(),g6(),_6());var cT=h9(C3());cT.visible=!1,tb(cT);var lT=function(){let e=mw(5),t=new Cc(new nu(.035,.035,1),new ss({color:0xffffff,transparent:!0,opacity:.32,depthWrite:!1,fog:!1}),170);t.frustumCulled=!1;let n=Array.from({length:170},(t,n)=>{let r=n%2>0;return{x:(e()<.5?-1:1)*(7+(r?.7+e()*3:1.5+e()*16)),y:r?-1.4+e()*3.4:-5+e()*15,z:e()*130}}),r=new U,i=new V,a=new mn,o=new V(1,1,1);return{mesh:t,update(e,s){o.z=Math.max(.05,(s-8)*.3),t.material.opacity=Math.min(.6,Math.max(.1,(s-8)*.032)),n.forEach((n,s)=>{let c=e-15+((n.z-e)%130+130)%130;t.setMatrixAt(s,r.compose(i.set(n.x,n.y,-c),a,o))}),t.instanceMatrix.needsUpdate=!0}}}(),uT=new bm(Sw);tb(lT.mesh),Cw.add(rT,iT,iT.target,sT,cT,lT.mesh,oT.extras);var dT=new bi,fT=new wf(0xffe6c4,2.8);fT.position.set(-20,30,12),fT.castShadow=!0,fT.shadow.mapSize.set(2048,2048),fT.shadow.bias=-6e-4,Object.assign(fT.shadow.camera,{left:-45,right:45,top:45,bottom:-45,near:1,far:120});var pT=vw({...cS[`long-night`],zenith:397337,horizon:1853008,glow:0xffd9a0});dT.environment=uT.fromScene(new bi().add(pT),0,1,1500).texture,dT.environmentIntensity=.7,dT.fog=new yi(1455679,42,150);var mT=new p9;mT.wear(_6()),dT.add(new r(0xffffff,3493978,.9),fT,fT.target,pT,mT.mesh);var hT=``,gT=new EC,_T=matchMedia(`(pointer: coarse)`).matches;function vT(){document.documentElement.dataset.text=q.text,function(e,t,n){Object.assign(bb,{master:(e/100)**2,music:(t/100)**2,effects:(n/100)**2}),s8()}(q.master,q.music,q.effects),function(e){fx=e}(q.rumble),w9.shake=q.shake,hT!==q.quality&&(hT=q.quality,gT=new EC,yT())}function yT(){let e=hT===`auto`?gT.step===CC.length-1?`low`:_T?`medium`:`high`:hT,t=e===`low`,n=Math.min(devicePixelRatio,t?1:e===`medium`?_T?1.6:1.25:2)*(hT===`auto`?CC[gT.step]:t?.8:1);for(let n of[Tw.renderTarget1,Tw.renderTarget2])n.samples=t?0:e===`medium`?2:4,n.dispose();eT.enabled=!t;for(let n of[iT,fT])n.castShadow=!t,n.shadow.mapSize.setScalar(e===`high`?2048:1024),n.shadow.map?.dispose(),n.shadow.map=null;Sw.setPixelRatio(n),Tw.setPixelRatio(n),tT()}vT(),addEventListener(`resize`,tT);var Z=`title`,Q=my[0],$=o4(Q),bT={...$},xT={steer:0,throttle:0,jump:!1,hold:!1},ST=null,CT=null,wT=0,TT=0,ET=0,eE=0,tE=0,nE=!1,rE=!1,iE=``,aE=0,oE=1/0,sE=0,cE={fell:`fell`,crashed:`crashed`,fuel:`noSupply`,oxygen:`noSupply`,wrecked:`wrecked`,caught:`caught`},lE=6,uE=3,dE=[],fE=[],pE=0,mE=[],hE=420,gE=.75,_E=0,vE=0,yE=1,bE=e=>`<span class="stars" role="img" aria-label="${g3(e)} / 3 ${J(`stars`)}">${[1,2,4].map(t=>`<i class="${e&t?`on`:``}">★</i>`).join(``)}</span>`,xE=()=>Q.shards.filter((e,t)=>$.shards&1<<t).length,SE=e=>`${S6(e.name)} (${S6(nv(e).name)})`,CE=e=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,`0`)}`;function wE(e,t=1){Q=e,c9(ST?.group??null),c9(CT);let n=ow(Q);ST=_w(Q,t,q.shapes),CT=vw(n,Ey(Q)),function(e,t){let n=t=>{let n=new dc(t,e.rows,1,T,g);return n.needsUpdate=!0,n};T6.tPos.value.dispose(),T6.tSlope.value.dispose(),T6.tPos.value=n(e.pos),T6.tSlope.value=n(e.slope),T6.tRows.value=e.rows,T6.pulseColor.value.set(t)}(Q.track,n.glow);let r=new bi().add(CT);Cw.environment?.dispose(),Cw.environment=uT.fromScene(r,0,1,1500).texture,Cw.environmentIntensity=.7,Cw.add(ST.group,CT,sT),Cw.fog=new yi(n.horizon,120,330),rT.groundColor.set(Q.ceiling.length?0xb9c9bf:3493978),function(){let e=eD(),t=e?.ship??C3(),n=`${t.id} ${+!!e}`;fE=e?.ghost??a3(Q.id).runs[t.id]?.ghost??[],n!==EE&&(EE=n,cT.removeFromParent(),cT=e?h9(t,0xff9a3c,.4):h9(t),cT.visible=!1,tb(cT),Cw.add(cT))}(),X(`marks`).innerHTML=Q.checkpoints.slice(1).map(e=>`<em style="left:${e*4*100/Q.finishZ}%"></em>`).join(``),sk=-1,X(`lives`).hidden=!Q.grade,X(`energy`).hidden=!nv(Q).rewinds,X(`supply`).hidden=Math.min(Q.fuelSeconds,Q.oxygenSeconds)===1/0}var TE=null,EE=``,eD=()=>TE?.level===Q?TE:null,tD=()=>{TE=null,location.hash&&window.history.replaceState(null,``,location.pathname+location.search)};async function nD(e,t){let n=`${location.origin}${location.pathname}#${await T4(t)}`;try{await navigator.clipboard.writeText(n),e.textContent=J(`copied`),f8(`move`)}catch{let t=document.createElement(`input`);t.readOnly=!0,t.value=n,t.className=`link`,t.setAttribute(`aria-label`,J(`copyThis`)),t.title=J(`copyThis`),t.onkeydown=e=>{e.code!==`Escape`&&e.stopPropagation()},e.replaceWith(t),t.focus(),t.select()}}var rD=e=>{let t=i6(e),n=t6(e);return`<ol class="medals" aria-label="${J(`medals`)}">${E3.map((e,r)=>`<li class="${t>r?`on`:``}"><i class="medal ${e}"></i>${J(e)}<small>${r===3&&t<3?`?`:CE(n[r])}</small></li>`).join(``)}</ol>`};function iD(e,t=$.clock+eE){$=o4(Q,e,t,$),bT={...$},mE.length=0,eE=0,yE=1,oT.mend(),dx(),Z=`play`}function aD(e){let t=nE&&e===Q&&Z!==`title`&&Z!==`map`&&Z!==`dare`;(e!==Q||Z===`title`||Z===`map`)&&(sE=0),mD=!1,_D(),i8(),fO(),X(`map`).hidden=!0,wE(e),Ew.scene=Cw,q.last=wy(Q).id,u3(),wT=TT=ET=pE=0,nE=rE=t,oE=nv(Q).lives,lD=b3(Q,0),aE=0,dE=[],$=o4(Q,0,0,{spec:C3()}),o8(ob(wy(Q).id)),f8(`start`),bw.hidden=X(`menu`).hidden=X(`ready`).hidden=!0,yw.hidden=!1,fD(),pD(),iD(0,0),function(){let e=uy[Ey(Q)];wy(Q).id!==e.roads[0]||e===uy[0]||q.told.includes(e.id)||(Z=`story`,q.told.push(e.id),u3(),CD(`<h2 class="chapter">${J(`worldOf`,uy.indexOf(e)+1,S6(e.name))}</h2><p class="story">${S6(e.story)}</p><div class="row"><button data-do="go" autofocus>${J(`play`)}</button></div>`,{go:bO}))}()}function oD(){aD(Ty(my[0],q.grade)),Z=`ready`,yw.hidden=!0,X(`ready`).hidden=!1,X(`ready`).querySelector(`.caps`).innerHTML=cD(`steer`),X(`ready`).querySelector(`strong`).textContent=J(ox()?`tapFly`:`anyKey`),X(`ready`).querySelector(`small`).hidden=ox()}function sD(){i8(),X(`ready`).hidden=!0,yw.hidden=!1,dx(),f8(`start`),Z=`play`}X(`ready`).onclick=sD;var cD=e=>{if(ox())return xC(J({steer:`touchSteer`,jump:`touchJump`,glide:`touchGlide`,pace:`touchPace`}[e]));let t=lx(),n=(...e)=>xC(...e.map(e=>yC(v8(e)[0])));return e===`steer`?t?xC(`LS`):n(`left`,`right`):e===`pace`?t?xC(`RT`,`LT`):n(`up`,`down`):t?xC(`A`):n(`jump`)},lD=!1,uD=1;function dD(e){let t=Q.edges&&!lD&&$.grounded?Q.rows.findIndex((e,t)=>t*4>$.z&&!/[^.S]/.test(e))*4-$.z:0;return uD+=((t>0&&t<6.5?.14:1)-uD)*Math.min(1,e*12)}var fD=()=>document.activeElement?.blur();function pD(){C6(),X(`level-name`).textContent=SE(Q)}var mD=!1,hD=`keys`,gD=[0,0];function _D(){nT&&(nT.dispose(),nT=null,oT.extras.visible=!0,Ew.camera=ww,Sw.setScissorTest(!1),tT())}function vD(e){mD=!0,_D(),i8(),X(`map`).hidden=bw.hidden=yw.hidden=!0,wE(e,2),Ew.scene=Cw,q.last=Q.id,u3(),sT.removeFromParent(),cT.visible=oT.extras.visible=!1,nT=new sS(Q,[C3(),C3(q.ship2)],function(e){let[t,n]=tx();return e===`pad`&&t?[{keys:_8,pad:n?.index??-1},{keys:null,pad:t.index}]:[{keys:p8,pad:-1},{keys:m8,pad:-1}]}(hD),{scene:Cw,sun:iT,hemi:rT,streaks:lT,world:ST,sky:CT},gD),tT(),Sw.setScissorTest(!0),fD(),o8(ob(Q.id)),C6(),dx(),Z=`race`}function yD(e=``){Z=`racePause`,CD(`<h1>${J(`paused`)}</h1>${e?`<p>${e}</p>`:``}${bD()}`,{go:SD,again:()=>vD(Q),...xD})}var bD=(e=!1,t=!1,n=!1)=>`<nav class="list"><button class="line" data-do="go" autofocus>${J(`resume`)}</button><button class="line" data-do="again">${J(`restart`)}</button>${e&&oE>1?`<button class="line" data-do="back">${J(`checkpointKey`)}${oE<1/0?` (${J(`costsShip`)})`:``}</button>`:``}${e&&vO()?`<button class="line" data-do="slow">${J(`slowKey`)}: ${J(nE?`on`:`off`)}</button>`:``}${n?`<button class="line" data-do="calm">${J(`toCalm`)}</button>`:``}${t?`<button class="line" data-do="skip">${J(`skip`)}</button>`:``}<button class="line" data-do="settings">${J(`settings`)}</button><button class="line" data-do="help">${J(`help`)}</button><button class="line" data-do="map">${J(`map`)}</button><button class="line" data-do="menu">${J(`menu`)}</button></nav>`,xD={settings:()=>sC(`settings`),help:()=>sC(`help`),map:()=>tO(),menu:()=>nO()};function SD(){Z=`race`,bw.hidden=!0,fD(),dx()}function CD(e,t){bw.innerHTML=e,bw.hidden=!1;for(let e of bw.querySelectorAll(`button`))e.onclick=()=>t[e.dataset.do](e);bw.querySelector(`[autofocus], button`)?.focus()}var wD=null,TD=my[0],ED=()=>wy(Cy(q.last)??my[0]);function eO(e){let t=Z===`title`||Z===`map`||Z===`dare`;_D(),Z=e,yw.hidden=bw.hidden=X(`ready`).hidden=!0,X(`map`).hidden=e!==`map`,X(`menu`).hidden=e!==`title`,t||(oT.mend(),u8(0),o8(ab))}function tO(e=ED()){eO(`map`),TD=x3(e)?e:hy[0],rO()}function nO(){eO(`title`),Ew.scene=dT,c9(wD?.group??null),wD=function(){let e=new di,t=[],n=[],r=(e,t,n,r)=>{let i=new di;t.add(i);for(let{geometry:t,material:a}of s9(e)){let e=a.clone();l9(e)&&e.color.set(n),r||(e.color.copy(TS),e.emissive.set(0),e.roughness=1,e.metalness=0);let o=new Ts(t,e);o.castShadow=o.receiveShadow=r,i.add(o)}return i};my.forEach((n,i)=>{let a=x3(n),o=cS[n.id],s=new di;s.position.copy(SS.get(n.id)),e.add(s);let c=r([`RockA`,`RockB`,`RockC`][i%3],s,o.rock,a),l=new ca().setFromObject(c),u=l.getSize(new V),d=6.4/Math.max(u.x,u.z);c.scale.set(d,d*.75,d),c.position.y=-l.max.y*d*.75-.15,c.rotation.y=i*1.7,r(`Slab`,s,o.slab,a).scale.set(1.7,1,.85);let f=r(`Slab`,s,o.block,a);f.scale.set(.35,.8,1.15),f.position.y=.02;for(let[e,i]of CS[n.id]){let c=r(e,s,o.block,a);c.scale.setScalar(i),c.position.set(n.bonus?0:1.9,e===`Sentry`?2.2:e===`Shard`||e===`Core`?1.4:e===`Scanner`?.6:e===`Canopy`?1.3:e===`Gear`?2:e===`Warden`?3.4:e===`Rail`?.8:-.1,-1.7),[`Shard`,`Core`,`Mine`].includes(e)&&t.push(c)}if(a){let e=b3(n,0),t=new Ts(new su(3.1,3.28,64).rotateX(-Math.PI/2),new ss({color:e?8381394:0xffab5c,transparent:!0,opacity:.85,side:2,depthWrite:!1}));t.position.y=.35,s.add(t)}}),hy.forEach((t,i)=>{if(i%5==2)return;let a=Ey(t),[o,s]=wS[a],c=x3(t),l=SS.get(t.id),u=l.x>0?-1:1,d=r(o,e,cS[t.id].rock,c);if(a===4){let e=r(`Rotor`,d,0xffffff,c);e.position.set(0,10,1.35),n.push(e)}d.scale.setScalar(s*(.9+i*7%5*.09)),d.position.set(l.x+u*(15+i*5%4*2.4),l.y-6.5,l.z-5-i%3),d.rotation.y=a===4?.3*u:i*1.3});let i=[],a=[],o=(e,t)=>{let n=SS.get(e),r=SS.get(t.id),o=Math.floor((n.distanceTo(r)-6.5)/1.55),s=new ui;for(let e=0;e<=o;e++){let c=(3.4+e*(n.distanceTo(r)-6.8)/o)/n.distanceTo(r);s.position.lerpVectors(n,r,c).setY(n.y+(r.y-n.y)*c-Math.sin(c*Math.PI)*.7),s.lookAt(r.x,s.position.y,r.z),s.scale.set(.42,.6,.24),s.updateMatrix(),(x3(t)?i:a).push(s.matrix.clone())}};hy.slice(1).forEach((e,t)=>o(hy[t].id,e)),gy.forEach(e=>o(e.bonus.after,e));let s=(t,n)=>{let{geometry:r,material:i}=s9(`Slab`).find(e=>l9(e.material)),a=i.clone();a.color.set(0xffffff);let o=new Cc(r,a,Math.max(1,t.length));return o.count=t.length,o.frustumCulled=!1,t.forEach((e,t)=>{o.setMatrixAt(t,e),o.setColorAt(t,new W(n))}),e.add(o),o};s(a,2376266);let c=s(i,0xffe2b0),l=new W,u=new W(0xe8c48e),d=new W(2.6,1.9,1.1);return{group:e,update(e){for(let n of t)n.rotation.y=e/900;for(let t of n)t.rotation.z=e/1300;for(let t=0;t<c.count;t++)c.setColorAt(t,l.lerpColors(u,d,+(((t/14-e/1500)%1+1)%1<.12)));c.instanceColor&&(c.instanceColor.needsUpdate=!0)}}}(),dT.add(wD.group,sT),nC()}function rO(){C6(),X(`back`).textContent=`← ${J(`menu`)}`,X(`back`).onclick=nO,X(`map-title`).textContent=J(mD?`duo`:`solo`),X(`options`).innerHTML=`<span class="gold">★ ${y3()}</span><button>${J(`settings`)}</button>`,X(`options`).querySelector(`button`).onclick=()=>sC(`settings`),function(e,t,n){let r=Ey(e),i=uy[r],a=cS[pS[r]],o=t?0:q.grade,s=hS(r),c=gS(e);dS.style.setProperty(`--sky`,fS(a.zenith)),dS.style.setProperty(`--land`,fS(a.horizon)),dS.style.setProperty(`--lamp`,fS(a.glow)),uS.innerHTML=uy.map((e,n)=>{let i=cS[pS[n]],a=e.roads.filter(e=>b3(Cy(e),o)).length;return`<button class="${n===r?`sel`:``}" aria-pressed="${n===r}" tabindex="-1"><i style="background:radial-gradient(circle at 34% 30%, ${fS(i.glow)}, ${fS(i.planet)} 40%, ${fS(i.zenith)} 105%)"></i><span><strong>${S6(e.name)}</strong>${t?``:`<small>${a===5?`✓ `:``}${a} / 5</small>`}</span></button>`}).join(``),[...uS.children].forEach((e,t)=>{e.onclick=()=>n.world(t)}),uS.querySelector(`.sel`).scrollIntoView({block:`nearest`,inline:`nearest`});let l=i.roads.map(e=>Cy(e)),u=[[-4,48],...l.map(gS),[104,44]],d=u.slice(1).map((e,t)=>({d:_S(u[t],e),on:t===0||(t<5?x3(l[t]):b3(l[4],0)),side:!1}));for(let e of s.filter(e=>e.bonus))d.push({d:_S(gS(Cy(e.bonus.after)),gS(e)),on:x3(e),side:!0});d.sort((e,t)=>Number(e.on)-Number(t.on));let f=e=>d.map(t=>`<path class="${e} ${t.on?`on`:``} ${t.side?`side`:``}" d="${t.d}"/>`).join(``),p=lS.dataset.world===String(r)?document.getElementById(`here`):null,m=p&&[p.style.left,p.style.top];lS.dataset.world=String(r),lS.innerHTML=`<svg class="scene" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="dots">${bS}</g><circle cx="${760-r*60}" cy="120" r="${64+r*29%40}" fill="${fS(a.planet)}" opacity=".5"/><path d="${yS[r][0]}" fill="${fS(a.rock)}" opacity=".45"/><path d="${yS[r][1]}" fill="${fS(a.zenith)}" opacity=".62"/></svg>
    <div class="title"><h2>${S6(i.name)}</h2>${t?``:`<p>${S6(i.story)}</p>`}</div>
    <div class="field"><svg class="roads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${f(`edge`)}${f(`way`)}${f(`mark`)}</svg>
    ${s.map(n=>{let r=Ty(n,o),i=a3(r.id).stars,a=x3(n),s=b3(n,o),c=t?0:i6(r),[l,u]=gS(n);return`<button class="node ${a?``:`locked`} ${s?`done`:``} ${n===e?`sel`:``} ${n.bonus?`side`:``}" tabindex="-1" style="left:${l}%;top:${u}%" aria-label="${S6(n.name)}${a?``:`, ${J(`locked`)}`}"><b>${n.bonus?`✦`:hy.indexOf(n)+1}</b><span>${S6(n.name)}</span>${t||!a?``:`<em>${[1,2,3].map(e=>`<i class="${g3(i)>=e?`on`:``}">★</i>`).join(``)}${c?`<i class="medal ${E3[c-1]}"></i>`:``}</em>`}</button>`}).join(``)}${xS}</div>`,lS.querySelectorAll(`.node`).forEach((e,t)=>{e.onclick=()=>n.road(s[t])});let h=document.getElementById(`here`),g=()=>{h.style.left=`${c[0]}%`,h.style.top=`${c[1]}%`};m&&([h.style.left,h.style.top]=m,h.offsetWidth),g()}(TD,mD,{road:e=>{i8(),iO(e)},world:e=>{i8(),aO(e)}}),oO()}function iO(e){e!==TD&&f8(`move`),TD=e,x3(e)&&(r8(ob(e.id)),q.last=e.id,u3()),rO()}function aO(e){let t=uy[e].roads.map(e=>Cy(e));iO(t.find(e=>x3(e)&&!b3(e,mD?0:q.grade))??t[0])}function oO(){let e=mD?TD:Ty(TD,q.grade),t=a3(e.id),n=x3(TD),r=C3(),i=mD?void 0:r6(e),a=i6(e),o=a<4?E3[a]:void 0,{roads:s}=uy[Ey(TD)],c=Cy(TD.bonus?.after??s[s.indexOf(TD.id)-1]??TD.id),l=n?a3(TD.id).skipped&&!b3(TD,0)?J(`skippedNote`):S6(TD.blurb):TD.bonus?J(`lockedBonus`,S6(c.name),TD.bonus.stars,y3()):J(`lockedMain`,S6(c.name)),u=X(`card`),d=C3(q.ship2),f=hD===`pad`,p=n&&(!mD||!f||nx()>0),m=(e,t)=>`<div class="ships" role="group" aria-label="${J(`ship`)}">${t2.map(n=>`<button data-${e}="${n.id}" class="${n===t?`sel`:``}" aria-pressed="${n===t}" ${S3(n)?``:`disabled`}><strong>${S6(n.name)}</strong><small>${S3(n)?mD?``:S6(n.blurb):`★ ${mD?n.stars:J(`shipLocked`,n.stars)}`}</small></button>`).join(``)}</div>`,h=`<div class="grade"><div class="pick" role="group" aria-label="${J(`grade`)}">${tv.map((e,t)=>`<button data-grade="${t}" class="${t===q.grade?`sel`:``}" aria-pressed="${t===q.grade}">${S6(e.name)}</button>`).join(``)}</div><p>${S6(tv[q.grade].note)}</p></div>`;u.innerHTML=`<div class="head"><div><h2>${S6(TD.name)}</h2><p>${mD&&n?J(`duelBlurb`):l}</p></div>${mD||!n?``:`<div class="mine">${bE(t.stars)}${i?`<small>${a?`<i class="medal ${E3[a-1]}" role="img" aria-label="${J(E3[a-1])}"></i> `:``}${J(`best`)} ${CE(i.best)}${o?`<br>${J(`medalNext`,J(o),CE(t6(e)[a]))}`:``}</small>`:``}</div>`}${i?.ghost.length?`<button class="dare">${J(`share`)}</button>`:``}<button class="go" ${p?``:`disabled`}>${J(mD?`race`:`play`)}</button></div>
    ${mD?`<div class="share"><span>${J(`controlsPick`)}</span><div class="pick" role="group" aria-label="${J(`controlsPick`)}">${[`pad`,`keys`].map(e=>`<button data-share="${e}" class="${e===hD?`sel`:``}" aria-pressed="${e===hD}">${J(e===`pad`?`sharePad`:`shareKeys`)}</button>`).join(``)}</div></div>
    <div class="pair"><div class="p1"><h3>${J(`player1`)} <span>${SC(f?`both`:`wasd`)}</span></h3>${m(`ship`,r)}</div><div class="p2"><h3>${J(`player2`)} <span>${SC(f?`pad`:`arrows`)}</span></h3>${m(`ship2`,d)}</div></div>`:h+m(`ship`,r)}
    <p class="keys ${mD&&f&&!nx()?`wait`:``}">${J(mD?f?nx()?`padShips`:`noPad`:`keysNote`:`controls`)}</p>`;for(let e of u.querySelectorAll(`[data-share]`))e.onclick=()=>{hD=e.dataset.share,oO(),u.querySelector(`.share .sel`).focus()};for(let e of u.querySelectorAll(`[data-grade]`))e.onclick=()=>sO(Number(e.dataset.grade));let g=u.querySelector(`.dare`);g&&(g.onclick=()=>void nD(g,{level:e,ship:t2.find(e=>e.id===i.ship),time:i.best,ghost:i.ghost}));let _=u.querySelector(`.go`);_.onclick=()=>mD?vD(TD):aD(e),p&&Z===`map`&&_.focus({preventScroll:!0});for(let e of u.querySelectorAll(`[data-ship]`))e.onclick=()=>cO(`ship`,e.dataset.ship);for(let e of u.querySelectorAll(`[data-ship2]`))e.onclick=()=>cO(`ship2`,e.dataset.ship2)}function sO(e){mD||(q.grade=e,u3(),f8(`move`),rO())}function cO(e,t){q[e]=t,u3(),fO(),oO()}function lO(){hD=nx()?`pad`:`keys`,Z===`map`&&oO()}addEventListener(`gamepadconnected`,lO),addEventListener(`gamepaddisconnected`,()=>{nx()||lO()}),function(e){ES=e,tC.addEventListener(`cancel`,e=>{e.preventDefault(),performance.now()-pC>150&&cC()}),tC.addEventListener(`click`,e=>{e.target===tC&&cC()}),document.addEventListener(`fullscreenchange`,()=>{tC.open&&tC.dataset.kind===`settings`&&vC()})}({fly:aD,map:e=>{mD=e,gD.fill(0),i8(),tO()},tick:()=>f8(`move`),changed(e){if(e===`look`)return vT();fO(),e!==`ship`&&(pD(),Z===`title`?nO():Z===`map`?tO(TD):Z===`pause`?yO():Z===`racePause`&&yD())}});var uO=()=>[C3().id,g6().id,_6().id].join(),dO=uO();function fO(){dO!==uO()&&(dO=uO(),oT.fit(C3(),g6(),_6()),mT.wear(_6()))}function pO(e){let t=Ey(TD),n=e===`ArrowRight`||e===`ArrowDown`?1:e===`ArrowLeft`||e===`ArrowUp`?-1:0;if(!n)return;if(e===`ArrowUp`||e===`ArrowDown`){uy[t+n]&&aO(t+n);return}let r=uy.flatMap((e,t)=>hS(t)),i=r[r.indexOf(TD)+n];i&&iO(i)}var mO=0,hO=new V,gO=new V;function _O(){let e=e2(Q);return e&&!x3(e)&&sE>=uE?e:void 0}var vO=()=>nv(Q).lives>1;function yO(){Z=`pause`,u8(0);let e=_O();CD(`<h1>${J(`paused`)}</h1>${bD(!0,!!e,!!Q.grade&&sE>=uE)}`,{go:bO,again:()=>aD(Q),back:()=>{bw.hidden=!0,fD(),EO()},calm:()=>{q.grade=0,u3(),aD(wy(Q))},slow:()=>{nE=!nE,yO(),bw.querySelector(`[data-do=slow]`).focus()},...xD,skip:()=>{let{id:t}=wy(Q);o3(t,{...a3(t),skipped:!0}),tO(wy(e))}})}function bO(){Z=`play`,bw.hidden=!0,fD(),dx()}function xO(e,t){iE=e,aE=t}function SO(e){let t=X(`pop`);t.textContent=e,t.classList.remove(`show`),t.offsetWidth,t.classList.add(`show`)}var CO=()=>($.status===`fell`||$.status===`crashed`)&&$.energy>=1&&mE.length>1,wO=$;function TO(){if(TT++,ET++,sE++,--oE>0)return iD($.checkpoint);aD(Q),sE%6<nv(Q).lives?xO(J(`calmHint`),4):nv(Q).lives>1&&xO(J(`startOver`),2)}function EO(){oE===1/0?iD($.checkpoint):TO()}function ek(e){i8();let t=Z===`play`||Z===`dead`;if(aC())return function(e){if(e===`Escape`||e===`Back`)return cC();let t=[...tC.querySelectorAll(`.line`)].at(-1)?.contains(document.activeElement),n=tC.dataset.kind===`hangar`&&(t&&e===`ArrowDown`||tC.scrollTop>0&&e===`ArrowUp`);tC.dataset.kind===`help`||n?(e===`ArrowDown`||e===`ArrowUp`)&&tC.scrollBy({top:e===`ArrowDown`?120:-120,behavior:`smooth`}):rC(tC,e)}(e);let n=y8(e),r=!n;if(e===`KeyM`&&r&&xO(J((Sb=!Sb,s8(),Sb?`mute`:`unmute`)),1),e===`KeyN`&&r&&xO(J(((Cb=!Cb)?wb>=0&&xb?.start(wb):xb?.stop(),Cb?`musicOn`:`musicOff`)),1),Z===`ready`)e===`Escape`||e===`Back`?nO():/^(Key|Arrow|Digit|Numpad|Space|Enter)/.test(e)&&sD();else{if((n===`restart`||e===`PadRestart`)&&(t||Z===`rewind`||Z===`pause`||Z===`won`))return aD(Q);if(Z===`title`)return rC(X(`menu`),e);if(Z===`map`){if(e===`Escape`||e===`Back`)return nO();if(e===`KeyG`||e===`PadCheckpoint`)return sO((q.grade+1)%3);if(e!==`ShipNext`&&e!==`ShipBack`)return pO(e);let t=mD?`ship2`:`ship`,n=t2.filter(S3);return cO(t,n[(n.indexOf(C3(q[t]))+(e===`ShipNext`?1:-1)+n.length)%n.length].id)}if(bw.hidden)(e===`Escape`||e===`KeyP`&&r||e===`Blur`)&&(Z===`play`?yO():Z===`race`&&yD()),(n===`checkpoint`||e===`PadCheckpoint`)&&t&&EO(),n===`slow`&&t&&(vO()&&(nE=!nE),xO(J(vO()?nE?`slowOn`:`slowOff`:`noSlow`),2));else{if(e!==`Escape`&&e!==`Back`&&e!==`KeyP`)return rC(bw,e);Z===`pause`||Z===`story`?bO():Z===`racePause`?SD():Z===`dare`?(tD(),nO()):e!==`KeyP`&&tO()}}}x8(q.keys),function(e){addEventListener(`keydown`,t=>{if(cx=ax=!1,S8){if(t.preventDefault(),!t.repeat){let e=S8;S8=null,e(t.code)}}else(t.code.startsWith(`Arrow`)||t.code===`Space`&&!(t.target instanceof HTMLButtonElement))&&t.preventDefault(),t.repeat||(T8.add(t.code),E8.add(t.code),e(t.code))}),addEventListener(`keyup`,e=>T8.delete(e.code)),addEventListener(`blur`,()=>{T8.clear(),e(`Blur`)})}(ek),function(e,t){let n=-1,r=-1,i=0,a=0,o=t.firstElementChild;addEventListener(`pointerdown`,e=>{(ax=e.pointerType===`touch`)&&(cx=!1)},!0),e.addEventListener(`pointerdown`,s=>{s.target instanceof HTMLButtonElement||(s.preventDefault(),e.setPointerCapture(s.pointerId),s.clientX>innerWidth/2?(r=s.pointerId,ix.jump=ix.queued=!0,e.classList.add(`jumping`)):(n=s.pointerId,i=s.clientX,a=s.clientY,t.style.transform=`translate(${i}px, ${a}px)`,o.style.transform=``,t.classList.add(`on`)))}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==n)return;let r=(e,t)=>Math.abs(t-e)>46?t-Math.sign(t-e)*46:e;i=r(i,e.clientX),a=r(a,e.clientY),ix.x=(e.clientX-i)/46,ix.y=(a-e.clientY)/46,t.style.transform=`translate(${i}px, ${a}px)`,o.style.transform=`translate(${ix.x*46}px, ${-ix.y*46}px)`});let s=i=>{i.pointerId===n&&(n=-1,ix.x=ix.y=0,t.classList.remove(`on`)),i.pointerId===r&&(r=-1,ix.jump=!1,e.classList.remove(`jumping`))};e.addEventListener(`pointerup`,s),e.addEventListener(`pointercancel`,s)}(X(`touch`),X(`stick`)),X(`halt`).onclick=()=>{(Z===`play`||Z===`dead`)&&yO()},document.addEventListener(`visibilitychange`,()=>{document.hidden&&ek(`Blur`)});var tk=null;X(`map`).addEventListener(`pointerdown`,e=>{tk=e.target.closest(`#card, #worlds, button`)?null:e.clientX}),X(`map`).addEventListener(`pointerup`,e=>{let t=tk===null?0:e.clientX-tk;tk=null,Z===`map`&&Math.abs(t)>45&&pO(t<0?`ArrowRight`:`ArrowLeft`)});var nk=[],rk={edge:`edge`,near:`near`,dodge:`dodge`,stomp:`stomp`,grind:`grind`,beat:`beat`,flow:`flowPaid`,repair:`repair`,hit:`hit`};function ik(){if(bT={...$},xT=ux(),nk.length=0,mE.push(bT),mE.length>hE&&mE.shift(),y4(Q,$,xT,nk),$.layer!==bT.layer&&(bT={...$}),wT+=n2,nE&&(rE=!0),pE++%lE===0){let[e,t]=oy($.layer,$.x,$.y);dE.push(Math.round(e*100),Math.round(t*100),Math.round($.z*100))}for(let e of bT.shots)$.shots.includes(e)||ST?.blast(e.lane,e.row);for(let e of nk){if(f8(e,$.flow),e===`jump`&&(lD=!0),e===`land`&&oT.land($,bT.vy),oT.surge(C9[e]??0),e===`hit`?px(void 0,.8):e===`land`&&bT.vy<-6&&px(void 0,.2),e===`hit`?oT.shake=1:e===`blast`&&(oT.shake=Math.max(oT.shake,.35)),(e===`near`||e===`stomp`||e===`grind`)&&(m3[e]++,h3()),e===`checkpoint`){ET=0;let e=rE?null:e3(fE,$.z,wT),t=e===null?``:` <b class="${e<=0?`ahead`:`behind`}">${e<=0?`−`:`+`}${Math.abs(e).toFixed(1)}</b>`;xO(J(`checkpoint`)+t,t?1.8:1.2)}rk[e]&&SO(J(rk[e]))}$.hunter>0!=bT.hunter>0&&$.status===`run`&&($.hunter>0&&f8(`mark`),xO(J($.hunter>0?`huntOn`:`huntOff`),1.8)),l8(Q,$.z,bT.clock,$.clock),$.status===`finished`?function(){Z=`won`,tE=0,u8(0),f8(`win`);let e=$.spec.id,t=a3(Q.id),n=b3(Q,0),r=w3(),i=t.runs[e],a=!rE&&(!i?.best||wT<i.best),o=xE(),s=o===Q.shards.length,c=!rE&&n6(Q,wT)>=2,l=i6(Q),u=eD(),d=!!u&&!rE&&wT<u.time,f=u?Math.abs(wT-u.time).toFixed(1):``,p={level:Q,ship:$.spec,time:wT,ghost:dE};o3(Q.id,{...t,stars:t.stars|1|(s?2:0)|(c?4:0),runs:a?{...t.runs,[e]:{best:wT,ghost:dE}}:t.runs}),function(e,t,n,r,i){e>=l6&&!t&&(m3.clean=1),i&&(m3.rival=1),m3.flow=Math.max(m3.flow,n),m3.ships.includes(r)||m3.ships.push(r),h3()}(hy.indexOf(wy(Q)),TT,$.bestFlow,e,d);let m=f6();(m.length||i6(Q)>l)&&f8(`flow`);let h=uy[Ey(Q)],g=!n&&wy(Q).id===h.roads.at(-1),_=wy(Q)===hy.at(-1),v=[...w3()].filter(e=>!r.has(e)).map(e=>S6((my.find(t=>t.id===e)??t2.find(t=>t.id===e)).name)),y=e2(Q);y&&r8(ob(wy(y).id)),CD(`<h1>${J(`won`,SE(Q))}</h1>${_?`<p class="story">${S6(dy)}</p>`:``}
    <ul class="goals">
      <li class="on">★ ${J(`finished`)}, ${TT?J(`tries`,TT):J(`clean`)}</li>
      <li class="${s?`on`:``}">★ ${J(`sparks`)} ${o} / ${Q.shards.length}</li>
      <li class="${c?`on`:``}">★ ${J(`time`,CE(wT),CE(Q.goldTime))}${a?` (${J(`record`)})`:``}</li>
    </ul>${rD(Q)}${u&&!rE?`<p class="${d?`unlocked`:``}">${J(d?`dareWon`:`dareLost`,f)}</p>`:``}<p>${J(`bestFlow`,$.bestFlow)}</p>${m.map(e=>`<p class="unlocked">${J(`achieved`,S6(e.name),S6(b6(e.prize)))}</p>`).join(``)}${g?`<p class="unlocked">${J(`worldDone`,S6(h.name))}</p>`:``}${v.length?`<p class="unlocked">${J(`unlocked`,v.join(`, `))}</p>`:``}${rE?`<p>${J(`slowNote`)}</p>`:``}
    <div class="row">${y?`<button data-do="next" autofocus>${J(`next`)}</button>`:``}<button data-do="map">${J(`map`)}</button><button data-do="again">${J(`again`)}</button>${TE&&!u?`<button data-do="dare">${J(`dareBack`)}</button>`:``}${rE?``:`<button data-do="share">${J(`share`)}</button>`}</div>`,{dare:()=>aD(TE.level),share:e=>void nD(e,p),next:()=>aD(y),again:()=>aD(Q),map:()=>tO()})}():$.status!==`run`&&(Z=`dead`,eE=0,u8(0),dx(),f8($.status===`fell`?`fall`:`crash`),xO($.status===`crashed`&&$.y<-.02?J(`short`):$.status===`crashed`&&nv(Q).brake?J(`duelCrash`):J(cE[$.status]??`fell`,ox()?`↓`:lx()?`LT`:yC(v8(`down`)[0])),1.4),px(void 0,1),($.status===`crashed`||$.status===`wrecked`||$.status===`caught`)&&oT.burst($))}var ak={hunt:X(`hunt`),flow:X(`flow`),veil:X(`veil`),pips:[...document.querySelectorAll(`.pips i`)]},ok=``,sk=-1,ck=0,lk=performance.now(),uk=0;function dk(e){requestAnimationFrame(dk);let t=Math.max(0,Math.min(.1,(e-lk)/1e3));if(lk=e,hT===`auto`&&(Z===`play`||Z===`race`)&&gT.frame(t)&&yT(),document.body.classList.toggle(`touch`,ox()),X(`touch`).hidden=!ox()||Z!==`play`&&Z!==`dead`&&Z!==`rewind`,function(e){for(let t of tx()){let n=ex.get(t.index)??{jump:!1,queued:!1,held:``};ex.set(t.index,n);let r=Object.keys(sx).filter(e=>t.buttons[Number(e)]?.pressed),i=n.held.split(`,`);n.held=r.join(`,`),(r.length||Math.abs(t.axes[0]??0)>.4)&&(cx=!0,ax=!1),n.jump=r.includes(`0`);for(let t of r)i.includes(t)||(t===`0`&&(n.queued=!0),e(sx[Number(t)]))}}(e=>{e!==`Enter`||Z===`ready`?ek(e):Z!==`play`&&Z!==`race`&&document.activeElement?.click()}),aE=Math.max(0,aE-t),Z===`map`||Z===`title`||Z===`dare`){c8(uk+=t,1,0),ak.veil.style.opacity=`0`,Z!==`map`&&(function(e,t){let n=SS.get(ED().id);sT.position.set(n.x,n.y+1.1+Math.sin(e/500)*.12,n.z),sT.rotation.set(0,0,0),sT.scale.setScalar(1.9),mT.idle(sT.position,0,1.9,e);for(let e of oT.flames)e.scale.z=.3;mO+=(+!!oC()-mO)*Math.min(1,t*5);let r=Math.min(1,ww.aspect/1.6);ww.up.set(0,1,0),ww.position.copy(hO.set(n.x-5+Math.sin(e/7e3)*1.2,n.y+4.2,n.z+11)),ww.lookAt(gO.set(n.x-(3.6+mO*2.6)*r,n.y+1.7,n.z-6)),ww.updateMatrixWorld(),ww.fov!==58&&(ww.fov=58,ww.updateProjectionMatrix()),pT.position.copy(ww.position),fT.position.set(n.x-20,n.y+30,n.z+12),fT.target.position.copy(n),wD?.update(e)}(e,t),Tw.render());return}if(nT)return ak.veil.style.opacity=`0`,function(e,t){let n=nT,r=n.sources.map(e=>e.pad).filter(e=>typeof e==`number`&&e>=0);if(Z===`race`&&r.some(e=>!rx(e))&&yD(J(`padLost`)),Z===`race`){let e=n.advance(t);e>=0&&function(e){Z=`raceOver`,gD[e]++,f8(`win`),document.querySelector(`#duel .score`).textContent=gD.join(` : `);let[t,n]=nT.duel.pilots,r=e2(Q),i=(e,t,n)=>`<tr><th>${J(e)}</th><td>${t}</td><td>${n}</td></tr>`;CD(`<h1>${J(`winner`,J(e?`player2`:`player1`))}</h1>
    <table><thead><tr><th></th><th>${J(`player1`)}</th><th>${J(`player2`)}</th></tr></thead><tbody>${i(`wins`,gD[0],gD[1])}${i(`pushes`,t.knocks,n.knocks)}${i(`falls`,t.falls,n.falls)}</tbody></table>
    <div class="row"><button data-do="again" autofocus>${J(`rematch`)}</button>${r&&x3(r)?`<button data-do="next">${J(`next`)}</button>`:``}<button data-do="map">${J(`map`)}</button></div>`,{again:()=>vD(Q),next:()=>vD(r),map:()=>tO()})}(e)}n.draw(e,t,Z===`race`);let i=innerWidth/2,a=innerHeight;for(let r of[0,1])Ew.camera=n.film(r,e,t,i/a),Sw.setViewport(r*i,0,i,a),Sw.setScissor(r*i,0,i,a),Tw.render(),n.filmed()}(e,t);let n=(nE?.75:1)*yE;if(Z===`play`)for(ck+=t*n*dD(t),yE=Math.min(1,yE+t*1.4);ck>=.016666666666666666&&Z===`play`;)ik(),ck-=n2;else ck=0;Z===`dead`&&((eE+=t)>(CO()?.3:.6)||eE>.12&&ux().jump)?function(){if(!CO())return TO();wO=$,_E=function(e,t){let n=0;for(let r=t.length-1-Math.round(1.4/n2);r>=0;r--){let i={...t[r],shots:[]};if(!i.grounded)continue;n||=r;let a=i.health;for(let t=0;t<60&&i.status===`run`;t++)y4(e,i,{steer:0,throttle:0,jump:!1,hold:!1});if((i.status===`run`||i.status===`finished`)&&i.health>=a&&i.y>-.04)return r}return n}(Q,mE),vE=0,Z=`rewind`,oT.mend(),f8(`rewind`),xO(J(`rewinding`),gE)}():Z===`rewind`&&function(e){vE=Math.min(1,vE+e/gE);let t=vE*vE*(3-2*vE),n=mE.length-1;bT=$=mE[Math.round(n+(_E-n)*t)],vE<1||($=function(e,t){return{...e,status:`run`,shots:[],buffer:0,flow:0,flowLeft:0,bestFlow:t.bestFlow,hurt:1.2,health:Math.max(.5,e.health),hunter:Math.min(e.hunter,e.z-44*.7),shards:t.shards,checkpoint:t.checkpoint,energy:t.energy-1}}(mE[_E],wO),bT={...$},mE.length=_E+1,yE=.3,dx(),Z=`play`)}(t);let r=Z===`play`?ck/n2:1,i=tS(Q,bT,$,r),{z:a,wx:o,wy:s,clock:c,thrust:l}=i;oT.draw(Q,$,i,xT,e,t,Z===`play`),Z===`won`&&(tE+=t),c8(Z===`dead`?$.clock+eE:Z===`won`?$.clock+tE:c,Z===`play`?n*uD:+(Z===`dead`||Z===`won`),Math.min(1,Math.max(0,l*.8-.4)+$.flow*.06+($.hunter>0?.4:0))),nb(Q.track,a,o<0?-1:1,c/1.5,CT),ST?.update($,a,c,e,t),lT.update(a,Z===`play`?$.speed+Math.min(8,$.flow):0);let u=(pE-1+r)/lE,d=Math.max(0,Math.floor(u))*3,f=u-Math.floor(u);if(cT.visible=Z===`play`&&!nE&&d+5<fE.length,cT.visible){let e=e=>(fE[d+e]+(fE[d+3+e]-fE[d+e])*f)/100;cT.visible=Math.abs(fE[d+5]-fE[d+2])<600&&Math.hypot(e(0)-o,e(1)-s,e(2)-a)>1.5;let t=e(1)>6;cT.position.set(e(0),e(1)+(t?-.06:.06),-e(2)),cT.rotation.z=t?Math.PI:0}Z===`play`&&u8(l*.6,$.gliding||$.grounded&&$.rail>=0,Math.min(1,Math.max(0,l-1)*2.2)),oT.film(ww,Q,i,$.speed,e,t,62,iT,rT),CT?.position.copy(ww.position),function(){let e=$.z/4;X(`progress`).style.width=`${Math.min(100,$.z/Q.finishZ*100)}%`,X(`shards`).textContent=`${xE()} / ${Q.shards.length}`,X(`clock`).textContent=CE(wT)+(nE?` (${J(`slowTag`)})`:``),X(`hull`).hidden=$.health>=1;for(let[e,t]of[[`hull`,$.health],[`supply`,Math.min($.fuel,$.oxygen)]])X(e).querySelector(`i`).style.width=`${Math.min(1,t)*100}%`,X(e).classList.toggle(`low`,t<(e===`hull`?.4:.3));if(oE!==sk){sk=oE;let{lives:e}=nv(Q);X(`lives`).querySelector(`span`).innerHTML=e<1/0?Array.from({length:e},(e,t)=>`<i class="${t<oE?`on`:``}"></i>`).join(``):``}let t=Z===`rewind`?wO.energy-vE:$.energy;ak.pips.forEach((e,n)=>{let r=Math.max(0,Math.min(1,t-n));e.style.width=`${r*100}%`,e.style.opacity=r<1?`.5`:`1`}),ak.flow.hidden=$.flow<2,ak.flow.querySelector(`strong`).textContent=`×${$.flow}`,ak.flow.querySelector(`i`).style.width=`${$.flowLeft/5*100}%`;let n=Z===`play`&&$.hunter>$.z-88,r=n?Math.min(1,($.z-$.hunter)/44):1;ak.hunt.hidden=!n,ak.hunt.classList.toggle(`low`,r<.5),ak.hunt.querySelector(`i`).style.width=`${r*100}%`;let i=Z===`rewind`?`rewind`:`hit`,a=Math.max(0,.75-r)*1.3,o=Z===`rewind`?1:Z===`play`&&$.hurt>0&&$.hurt<=1&&$.health<1&&$.time>0?Math.max(a,$.hurt*.8):a;ak.veil.className=i,ak.veil.style.opacity=String(o);let s=Q.hints.find(t=>e>=t.row&&e<t.row+11),c=aE>0?iE:ET>=3&&!nE&&oE===1/0?J(_O()?`stuckSkip`:`stuck`):s?s.keys?`<span class="caps ${s.keys===`glide`?`hold`:``}">${cD(s.keys)}</span>${S6(s.text)}`:S6(s.text):``;ok!==c&&(xw.innerHTML=ok=c)}(),Tw.render()}f6(),lO(),location.hash.length>1?await async function(e){let t=await E4(e);if(nO(),t&&t!==`old`&&(TE=t),Z=`dare`,X(`menu`).hidden=!0,!TE){CD(`<h1>Driftspan</h1><p>${J(t===`old`?`dareOld`:`dareBad`)}</p><div class="row"><button data-do="menu" autofocus>${J(`menu`)}</button></div>`,{menu:()=>{tD(),nO()}});return}let{level:n,time:r}=TE;CD(`<h1>${J(`dare`)}</h1><p class="big">${J(`dareText`,SE(n),CE(r))}</p><div class="row"><button data-do="go" autofocus>${J(`dareGo`)}</button>${c3&&wy(n)!==hy[0]?`<button data-do="learn">${J(`dareLearn`)}</button>`:`<button data-do="menu">${J(`menu`)}</button>`}</div>`,{go:()=>aD(n),learn:oD,menu:()=>{tD(),nO()}})}(location.hash.slice(1)):c3?oD():nO(),addEventListener(`hashchange`,()=>{location.hash.length>1&&location.reload()}),requestAnimationFrame(e=>{dk(e),aT.remove()});