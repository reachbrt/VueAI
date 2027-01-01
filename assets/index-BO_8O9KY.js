const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/App-DSrvE9NT.js","assets/App-C_YY7aOe.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
* @vue/shared v3.5.27
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function cc(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const pt={},Fr=[],qn=()=>{},qf=()=>!1,Jo=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),uc=n=>n.startsWith("onUpdate:"),Dt=Object.assign,fc=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},pp=Object.prototype.hasOwnProperty,ot=(n,e)=>pp.call(n,e),ze=Array.isArray,Or=n=>Fs(n)==="[object Map]",ns=n=>Fs(n)==="[object Set]",Kc=n=>Fs(n)==="[object Date]",Xe=n=>typeof n=="function",bt=n=>typeof n=="string",Fn=n=>typeof n=="symbol",ht=n=>n!==null&&typeof n=="object",Yf=n=>(ht(n)||Xe(n))&&Xe(n.then)&&Xe(n.catch),jf=Object.prototype.toString,Fs=n=>jf.call(n),mp=n=>Fs(n).slice(8,-1),Kf=n=>Fs(n)==="[object Object]",dc=n=>bt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,ys=cc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Qo=n=>{const e=Object.create(null);return t=>e[t]||(e[t]=n(t))},gp=/-\w/g,Tn=Qo(n=>n.replace(gp,e=>e.slice(1).toUpperCase())),vp=/\B([A-Z])/g,Wi=Qo(n=>n.replace(vp,"-$1").toLowerCase()),ea=Qo(n=>n.charAt(0).toUpperCase()+n.slice(1)),va=Qo(n=>n?`on${ea(n)}`:""),Ni=(n,e)=>!Object.is(n,e),Co=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Zf=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},ta=n=>{const e=parseFloat(n);return isNaN(e)?n:e},_p=n=>{const e=bt(n)?Number(n):NaN;return isNaN(e)?n:e};let Zc;const na=()=>Zc||(Zc=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function qt(n){if(ze(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],r=bt(i)?Sp(i):qt(i);if(r)for(const s in r)e[s]=r[s]}return e}else if(bt(n)||ht(n))return n}const xp=/;(?![^(]*\))/g,Mp=/:([^]+)/,yp=/\/\*[^]*?\*\//g;function Sp(n){const e={};return n.replace(yp,"").split(xp).forEach(t=>{if(t){const i=t.split(Mp);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Tt(n){let e="";if(bt(n))e=n;else if(ze(n))for(let t=0;t<n.length;t++){const i=Tt(n[t]);i&&(e+=i+" ")}else if(ht(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const Ep="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",bp=cc(Ep);function Jf(n){return!!n||n===""}function Tp(n,e){if(n.length!==e.length)return!1;let t=!0;for(let i=0;t&&i<n.length;i++)t=pr(n[i],e[i]);return t}function pr(n,e){if(n===e)return!0;let t=Kc(n),i=Kc(e);if(t||i)return t&&i?n.getTime()===e.getTime():!1;if(t=Fn(n),i=Fn(e),t||i)return n===e;if(t=ze(n),i=ze(e),t||i)return t&&i?Tp(n,e):!1;if(t=ht(n),i=ht(e),t||i){if(!t||!i)return!1;const r=Object.keys(n).length,s=Object.keys(e).length;if(r!==s)return!1;for(const o in n){const a=n.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!pr(n[o],e[o]))return!1}}return String(n)===String(e)}function hc(n,e){return n.findIndex(t=>pr(t,e))}const Qf=n=>!!(n&&n.__v_isRef===!0),Pe=n=>bt(n)?n:n==null?"":ze(n)||ht(n)&&(n.toString===jf||!Xe(n.toString))?Qf(n)?Pe(n.value):JSON.stringify(n,ed,2):String(n),ed=(n,e)=>Qf(e)?ed(n,e.value):Or(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,r],s)=>(t[_a(i,s)+" =>"]=r,t),{})}:ns(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>_a(t))}:Fn(e)?_a(e):ht(e)&&!ze(e)&&!Kf(e)?String(e):e,_a=(n,e="")=>{var t;return Fn(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.27
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Zt;class Ap{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Zt,!e&&Zt&&(this.index=(Zt.scopes||(Zt.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){const t=Zt;try{return Zt=this,e()}finally{Zt=t}}}on(){++this._on===1&&(this.prevScope=Zt,Zt=this)}off(){this._on>0&&--this._on===0&&(Zt=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,i=this.scopes.length;t<i;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function wp(){return Zt}let vt;const xa=new WeakSet;class td{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Zt&&Zt.active&&Zt.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,xa.has(this)&&(xa.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||id(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Jc(this),rd(this);const e=vt,t=Un;vt=this,Un=!0;try{return this.fn()}finally{sd(this),vt=e,Un=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)gc(e);this.deps=this.depsTail=void 0,Jc(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?xa.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){al(this)&&this.run()}get dirty(){return al(this)}}let nd=0,Ss,Es;function id(n,e=!1){if(n.flags|=8,e){n.next=Es,Es=n;return}n.next=Ss,Ss=n}function pc(){nd++}function mc(){if(--nd>0)return;if(Es){let e=Es;for(Es=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;Ss;){let e=Ss;for(Ss=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function rd(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function sd(n){let e,t=n.depsTail,i=t;for(;i;){const r=i.prevDep;i.version===-1?(i===t&&(t=r),gc(i),Cp(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=r}n.deps=e,n.depsTail=t}function al(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(od(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function od(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Cs)||(n.globalVersion=Cs,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!al(n))))return;n.flags|=2;const e=n.dep,t=vt,i=Un;vt=n,Un=!0;try{rd(n);const r=n.fn(n._value);(e.version===0||Ni(r,n._value))&&(n.flags|=128,n._value=r,e.version++)}catch(r){throw e.version++,r}finally{vt=t,Un=i,sd(n),n.flags&=-3}}function gc(n,e=!1){const{dep:t,prevSub:i,nextSub:r}=n;if(i&&(i.nextSub=r,n.prevSub=void 0),r&&(r.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let s=t.computed.deps;s;s=s.nextDep)gc(s,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function Cp(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let Un=!0;const ad=[];function pi(){ad.push(Un),Un=!1}function mi(){const n=ad.pop();Un=n===void 0?!0:n}function Jc(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=vt;vt=void 0;try{e()}finally{vt=t}}}let Cs=0;class Rp{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class vc{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!vt||!Un||vt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==vt)t=this.activeLink=new Rp(vt,this),vt.deps?(t.prevDep=vt.depsTail,vt.depsTail.nextDep=t,vt.depsTail=t):vt.deps=vt.depsTail=t,ld(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=vt.depsTail,t.nextDep=void 0,vt.depsTail.nextDep=t,vt.depsTail=t,vt.deps===t&&(vt.deps=i)}return t}trigger(e){this.version++,Cs++,this.notify(e)}notify(e){pc();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{mc()}}}function ld(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)ld(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const ll=new WeakMap,fr=Symbol(""),cl=Symbol(""),Rs=Symbol("");function Vt(n,e,t){if(Un&&vt){let i=ll.get(n);i||ll.set(n,i=new Map);let r=i.get(t);r||(i.set(t,r=new vc),r.map=i,r.key=t),r.track()}}function ai(n,e,t,i,r,s){const o=ll.get(n);if(!o){Cs++;return}const a=l=>{l&&l.trigger()};if(pc(),e==="clear")o.forEach(a);else{const l=ze(n),u=l&&dc(t);if(l&&t==="length"){const c=Number(i);o.forEach((f,d)=>{(d==="length"||d===Rs||!Fn(d)&&d>=c)&&a(f)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),u&&a(o.get(Rs)),e){case"add":l?u&&a(o.get("length")):(a(o.get(fr)),Or(n)&&a(o.get(cl)));break;case"delete":l||(a(o.get(fr)),Or(n)&&a(o.get(cl)));break;case"set":Or(n)&&a(o.get(fr));break}}mc()}function _r(n){const e=it(n);return e===n?e:(Vt(e,"iterate",Rs),Sn(n)?e:e.map(On))}function ia(n){return Vt(n=it(n),"iterate",Rs),n}function Pi(n,e){return gi(n)?Xr(dr(n)?On(e):e):On(e)}const Pp={__proto__:null,[Symbol.iterator](){return Ma(this,Symbol.iterator,n=>Pi(this,n))},concat(...n){return _r(this).concat(...n.map(e=>ze(e)?_r(e):e))},entries(){return Ma(this,"entries",n=>(n[1]=Pi(this,n[1]),n))},every(n,e){return Zn(this,"every",n,e,void 0,arguments)},filter(n,e){return Zn(this,"filter",n,e,t=>t.map(i=>Pi(this,i)),arguments)},find(n,e){return Zn(this,"find",n,e,t=>Pi(this,t),arguments)},findIndex(n,e){return Zn(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return Zn(this,"findLast",n,e,t=>Pi(this,t),arguments)},findLastIndex(n,e){return Zn(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return Zn(this,"forEach",n,e,void 0,arguments)},includes(...n){return ya(this,"includes",n)},indexOf(...n){return ya(this,"indexOf",n)},join(n){return _r(this).join(n)},lastIndexOf(...n){return ya(this,"lastIndexOf",n)},map(n,e){return Zn(this,"map",n,e,void 0,arguments)},pop(){return ls(this,"pop")},push(...n){return ls(this,"push",n)},reduce(n,...e){return Qc(this,"reduce",n,e)},reduceRight(n,...e){return Qc(this,"reduceRight",n,e)},shift(){return ls(this,"shift")},some(n,e){return Zn(this,"some",n,e,void 0,arguments)},splice(...n){return ls(this,"splice",n)},toReversed(){return _r(this).toReversed()},toSorted(n){return _r(this).toSorted(n)},toSpliced(...n){return _r(this).toSpliced(...n)},unshift(...n){return ls(this,"unshift",n)},values(){return Ma(this,"values",n=>Pi(this,n))}};function Ma(n,e,t){const i=ia(n),r=i[e]();return i!==n&&!Sn(n)&&(r._next=r.next,r.next=()=>{const s=r._next();return s.done||(s.value=t(s.value)),s}),r}const Lp=Array.prototype;function Zn(n,e,t,i,r,s){const o=ia(n),a=o!==n&&!Sn(n),l=o[e];if(l!==Lp[e]){const f=l.apply(n,s);return a?On(f):f}let u=t;o!==n&&(a?u=function(f,d){return t.call(this,Pi(n,f),d,n)}:t.length>2&&(u=function(f,d){return t.call(this,f,d,n)}));const c=l.call(o,u,i);return a&&r?r(c):c}function Qc(n,e,t,i){const r=ia(n);let s=t;return r!==n&&(Sn(n)?t.length>3&&(s=function(o,a,l){return t.call(this,o,a,l,n)}):s=function(o,a,l){return t.call(this,o,Pi(n,a),l,n)}),r[e](s,...i)}function ya(n,e,t){const i=it(n);Vt(i,"iterate",Rs);const r=i[e](...t);return(r===-1||r===!1)&&Mc(t[0])?(t[0]=it(t[0]),i[e](...t)):r}function ls(n,e,t=[]){pi(),pc();const i=it(n)[e].apply(n,t);return mc(),mi(),i}const Dp=cc("__proto__,__v_isRef,__isVue"),cd=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(Fn));function Ip(n){Fn(n)||(n=String(n));const e=it(this);return Vt(e,"has",n),e.hasOwnProperty(n)}class ud{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const r=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!r;if(t==="__v_isReadonly")return r;if(t==="__v_isShallow")return s;if(t==="__v_raw")return i===(r?s?Gp:pd:s?hd:dd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=ze(e);if(!r){let l;if(o&&(l=Pp[t]))return l;if(t==="hasOwnProperty")return Ip}const a=Reflect.get(e,t,Wt(e)?e:i);if((Fn(t)?cd.has(t):Dp(t))||(r||Vt(e,"get",t),s))return a;if(Wt(a)){const l=o&&dc(t)?a:a.value;return r&&ht(l)?fl(l):l}return ht(a)?r?fl(a):$r(a):a}}class fd extends ud{constructor(e=!1){super(!1,e)}set(e,t,i,r){let s=e[t];const o=ze(e)&&dc(t);if(!this._isShallow){const u=gi(s);if(!Sn(i)&&!gi(i)&&(s=it(s),i=it(i)),!o&&Wt(s)&&!Wt(i))return u||(s.value=i),!0}const a=o?Number(t)<e.length:ot(e,t),l=Reflect.set(e,t,i,Wt(e)?e:r);return e===it(r)&&(a?Ni(i,s)&&ai(e,"set",t,i):ai(e,"add",t,i)),l}deleteProperty(e,t){const i=ot(e,t);e[t];const r=Reflect.deleteProperty(e,t);return r&&i&&ai(e,"delete",t,void 0),r}has(e,t){const i=Reflect.has(e,t);return(!Fn(t)||!cd.has(t))&&Vt(e,"has",t),i}ownKeys(e){return Vt(e,"iterate",ze(e)?"length":fr),Reflect.ownKeys(e)}}class Up extends ud{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Np=new fd,Fp=new Up,Op=new fd(!0);const ul=n=>n,js=n=>Reflect.getPrototypeOf(n);function Bp(n,e,t){return function(...i){const r=this.__v_raw,s=it(r),o=Or(s),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,u=r[n](...i),c=t?ul:e?Xr:On;return!e&&Vt(s,"iterate",l?cl:fr),Dt(Object.create(u),{next(){const{value:f,done:d}=u.next();return d?{value:f,done:d}:{value:a?[c(f[0]),c(f[1])]:c(f),done:d}}})}}function Ks(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function kp(n,e){const t={get(r){const s=this.__v_raw,o=it(s),a=it(r);n||(Ni(r,a)&&Vt(o,"get",r),Vt(o,"get",a));const{has:l}=js(o),u=e?ul:n?Xr:On;if(l.call(o,r))return u(s.get(r));if(l.call(o,a))return u(s.get(a));s!==o&&s.get(r)},get size(){const r=this.__v_raw;return!n&&Vt(it(r),"iterate",fr),r.size},has(r){const s=this.__v_raw,o=it(s),a=it(r);return n||(Ni(r,a)&&Vt(o,"has",r),Vt(o,"has",a)),r===a?s.has(r):s.has(r)||s.has(a)},forEach(r,s){const o=this,a=o.__v_raw,l=it(a),u=e?ul:n?Xr:On;return!n&&Vt(l,"iterate",fr),a.forEach((c,f)=>r.call(s,u(c),u(f),o))}};return Dt(t,n?{add:Ks("add"),set:Ks("set"),delete:Ks("delete"),clear:Ks("clear")}:{add(r){!e&&!Sn(r)&&!gi(r)&&(r=it(r));const s=it(this);return js(s).has.call(s,r)||(s.add(r),ai(s,"add",r,r)),this},set(r,s){!e&&!Sn(s)&&!gi(s)&&(s=it(s));const o=it(this),{has:a,get:l}=js(o);let u=a.call(o,r);u||(r=it(r),u=a.call(o,r));const c=l.call(o,r);return o.set(r,s),u?Ni(s,c)&&ai(o,"set",r,s):ai(o,"add",r,s),this},delete(r){const s=it(this),{has:o,get:a}=js(s);let l=o.call(s,r);l||(r=it(r),l=o.call(s,r)),a&&a.call(s,r);const u=s.delete(r);return l&&ai(s,"delete",r,void 0),u},clear(){const r=it(this),s=r.size!==0,o=r.clear();return s&&ai(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{t[r]=Bp(r,n,e)}),t}function _c(n,e){const t=kp(n,e);return(i,r,s)=>r==="__v_isReactive"?!n:r==="__v_isReadonly"?n:r==="__v_raw"?i:Reflect.get(ot(t,r)&&r in i?t:i,r,s)}const zp={get:_c(!1,!1)},Hp={get:_c(!1,!0)},Vp={get:_c(!0,!1)};const dd=new WeakMap,hd=new WeakMap,pd=new WeakMap,Gp=new WeakMap;function Wp(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function $p(n){return n.__v_skip||!Object.isExtensible(n)?0:Wp(mp(n))}function $r(n){return gi(n)?n:xc(n,!1,Np,zp,dd)}function Xp(n){return xc(n,!1,Op,Hp,hd)}function fl(n){return xc(n,!0,Fp,Vp,pd)}function xc(n,e,t,i,r){if(!ht(n)||n.__v_raw&&!(e&&n.__v_isReactive))return n;const s=$p(n);if(s===0)return n;const o=r.get(n);if(o)return o;const a=new Proxy(n,s===2?i:t);return r.set(n,a),a}function dr(n){return gi(n)?dr(n.__v_raw):!!(n&&n.__v_isReactive)}function gi(n){return!!(n&&n.__v_isReadonly)}function Sn(n){return!!(n&&n.__v_isShallow)}function Mc(n){return n?!!n.__v_raw:!1}function it(n){const e=n&&n.__v_raw;return e?it(e):n}function qp(n){return!ot(n,"__v_skip")&&Object.isExtensible(n)&&Zf(n,"__v_skip",!0),n}const On=n=>ht(n)?$r(n):n,Xr=n=>ht(n)?fl(n):n;function Wt(n){return n?n.__v_isRef===!0:!1}function Ve(n){return Yp(n,!1)}function Yp(n,e){return Wt(n)?n:new jp(n,e)}class jp{constructor(e,t){this.dep=new vc,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:it(e),this._value=t?e:On(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||Sn(e)||gi(e);e=i?e:it(e),Ni(e,t)&&(this._rawValue=e,this._value=i?e:On(e),this.dep.trigger())}}function Qe(n){return Wt(n)?n.value:n}const Kp={get:(n,e,t)=>e==="__v_raw"?n:Qe(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const r=n[e];return Wt(r)&&!Wt(t)?(r.value=t,!0):Reflect.set(n,e,t,i)}};function md(n){return dr(n)?n:new Proxy(n,Kp)}class Zp{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new vc(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Cs-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&vt!==this)return id(this,!0),!0}get value(){const e=this.dep.track();return od(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Jp(n,e,t=!1){let i,r;return Xe(n)?i=n:(i=n.get,r=n.set),new Zp(i,r,t)}const Zs={},Ho=new WeakMap;let ir;function Qp(n,e=!1,t=ir){if(t){let i=Ho.get(t);i||Ho.set(t,i=[]),i.push(n)}}function em(n,e,t=pt){const{immediate:i,deep:r,once:s,scheduler:o,augmentJob:a,call:l}=t,u=g=>r?g:Sn(g)||r===!1||r===0?li(g,1):li(g);let c,f,d,p,v=!1,M=!1;if(Wt(n)?(f=()=>n.value,v=Sn(n)):dr(n)?(f=()=>u(n),v=!0):ze(n)?(M=!0,v=n.some(g=>dr(g)||Sn(g)),f=()=>n.map(g=>{if(Wt(g))return g.value;if(dr(g))return u(g);if(Xe(g))return l?l(g,2):g()})):Xe(n)?e?f=l?()=>l(n,2):n:f=()=>{if(d){pi();try{d()}finally{mi()}}const g=ir;ir=c;try{return l?l(n,3,[p]):n(p)}finally{ir=g}}:f=qn,e&&r){const g=f,D=r===!0?1/0:r;f=()=>li(g(),D)}const m=wp(),h=()=>{c.stop(),m&&m.active&&fc(m.effects,c)};if(s&&e){const g=e;e=(...D)=>{g(...D),h()}}let b=M?new Array(n.length).fill(Zs):Zs;const x=g=>{if(!(!(c.flags&1)||!c.dirty&&!g))if(e){const D=c.run();if(r||v||(M?D.some((C,R)=>Ni(C,b[R])):Ni(D,b))){d&&d();const C=ir;ir=c;try{const R=[D,b===Zs?void 0:M&&b[0]===Zs?[]:b,p];b=D,l?l(e,3,R):e(...R)}finally{ir=C}}}else c.run()};return a&&a(x),c=new td(f),c.scheduler=o?()=>o(x,!1):x,p=g=>Qp(g,!1,c),d=c.onStop=()=>{const g=Ho.get(c);if(g){if(l)l(g,4);else for(const D of g)D();Ho.delete(c)}},e?i?x(!0):b=c.run():o?o(x.bind(null,!0),!0):c.run(),h.pause=c.pause.bind(c),h.resume=c.resume.bind(c),h.stop=h,h}function li(n,e=1/0,t){if(e<=0||!ht(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,Wt(n))li(n.value,e,t);else if(ze(n))for(let i=0;i<n.length;i++)li(n[i],e,t);else if(ns(n)||Or(n))n.forEach(i=>{li(i,e,t)});else if(Kf(n)){for(const i in n)li(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&li(n[i],e,t)}return n}/**
* @vue/runtime-core v3.5.27
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Os(n,e,t,i){try{return i?n(...i):n()}catch(r){Bs(r,e,t)}}function Bn(n,e,t,i){if(Xe(n)){const r=Os(n,e,t,i);return r&&Yf(r)&&r.catch(s=>{Bs(s,e,t)}),r}if(ze(n)){const r=[];for(let s=0;s<n.length;s++)r.push(Bn(n[s],e,t,i));return r}}function Bs(n,e,t,i=!0){const r=e?e.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||pt;if(e){let a=e.parent;const l=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${t}`;for(;a;){const c=a.ec;if(c){for(let f=0;f<c.length;f++)if(c[f](n,l,u)===!1)return}a=a.parent}if(s){pi(),Os(s,null,10,[n,l,u]),mi();return}}tm(n,t,r,i,o)}function tm(n,e,t,i=!0,r=!1){if(r)throw n;console.error(n)}const Yt=[];let Gn=-1;const Br=[];let Li=null,Ur=0;const gd=Promise.resolve();let Vo=null;function yc(n){const e=Vo||gd;return n?e.then(this?n.bind(this):n):e}function nm(n){let e=Gn+1,t=Yt.length;for(;e<t;){const i=e+t>>>1,r=Yt[i],s=Ps(r);s<n||s===n&&r.flags&2?e=i+1:t=i}return e}function Sc(n){if(!(n.flags&1)){const e=Ps(n),t=Yt[Yt.length-1];!t||!(n.flags&2)&&e>=Ps(t)?Yt.push(n):Yt.splice(nm(e),0,n),n.flags|=1,vd()}}function vd(){Vo||(Vo=gd.then(xd))}function im(n){ze(n)?Br.push(...n):Li&&n.id===-1?Li.splice(Ur+1,0,n):n.flags&1||(Br.push(n),n.flags|=1),vd()}function eu(n,e,t=Gn+1){for(;t<Yt.length;t++){const i=Yt[t];if(i&&i.flags&2){if(n&&i.id!==n.uid)continue;Yt.splice(t,1),t--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function _d(n){if(Br.length){const e=[...new Set(Br)].sort((t,i)=>Ps(t)-Ps(i));if(Br.length=0,Li){Li.push(...e);return}for(Li=e,Ur=0;Ur<Li.length;Ur++){const t=Li[Ur];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}Li=null,Ur=0}}const Ps=n=>n.id==null?n.flags&2?-1:1/0:n.id;function xd(n){try{for(Gn=0;Gn<Yt.length;Gn++){const e=Yt[Gn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Os(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Gn<Yt.length;Gn++){const e=Yt[Gn];e&&(e.flags&=-2)}Gn=-1,Yt.length=0,_d(),Vo=null,(Yt.length||Br.length)&&xd()}}let Bt=null,Md=null;function Go(n){const e=Bt;return Bt=n,Md=n&&n.type.__scopeId||null,e}function yd(n,e=Bt,t){if(!e||n._n)return n;const i=(...r)=>{i._d&&Xo(-1);const s=Go(e);let o;try{o=n(...r)}finally{Go(s),i._d&&Xo(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function Ui(n,e){if(Bt===null)return n;const t=ca(Bt),i=n.dirs||(n.dirs=[]);for(let r=0;r<e.length;r++){let[s,o,a,l=pt]=e[r];s&&(Xe(s)&&(s={mounted:s,updated:s}),s.deep&&li(o),i.push({dir:s,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function Xi(n,e,t,i){const r=n.dirs,s=e&&e.dirs;for(let o=0;o<r.length;o++){const a=r[o];s&&(a.oldValue=s[o].value);let l=a.dir[i];l&&(pi(),Bn(l,t,8,[n.el,a,n,e]),mi())}}function rm(n,e){if(Ot){let t=Ot.provides;const i=Ot.parent&&Ot.parent.provides;i===t&&(t=Ot.provides=Object.create(i)),t[n]=e}}function Ro(n,e,t=!1){const i=th();if(i||zr){let r=zr?zr._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(r&&n in r)return r[n];if(arguments.length>1)return t&&Xe(e)?e.call(i&&i.proxy):e}}const sm=Symbol.for("v-scx"),om=()=>Ro(sm);function En(n,e,t){return Sd(n,e,t)}function Sd(n,e,t=pt){const{immediate:i,deep:r,flush:s,once:o}=t,a=Dt({},t),l=e&&i||!e&&s!=="post";let u;if(qr){if(s==="sync"){const p=om();u=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=qn,p.resume=qn,p.pause=qn,p}}const c=Ot;a.call=(p,v,M)=>Bn(p,c,v,M);let f=!1;s==="post"?a.scheduler=p=>{cn(p,c&&c.suspense)}:s!=="sync"&&(f=!0,a.scheduler=(p,v)=>{v?p():Sc(p)}),a.augmentJob=p=>{e&&(p.flags|=4),f&&(p.flags|=2,c&&(p.id=c.uid,p.i=c))};const d=em(n,e,a);return qr&&(u?u.push(d):l&&d()),d}function am(n,e,t){const i=this.proxy,r=bt(n)?n.includes(".")?Ed(i,n):()=>i[n]:n.bind(i,i);let s;Xe(e)?s=e:(s=e.handler,t=e);const o=zs(this),a=Sd(r,s.bind(i),t);return o(),a}function Ed(n,e){const t=e.split(".");return()=>{let i=n;for(let r=0;r<t.length&&i;r++)i=i[t[r]];return i}}const lm=Symbol("_vte"),bd=n=>n.__isTeleport,oi=Symbol("_leaveCb"),Js=Symbol("_enterCb");function cm(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return sa(()=>{n.isMounted=!0}),oa(()=>{n.isUnmounting=!0}),n}const hn=[Function,Array],Td={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:hn,onEnter:hn,onAfterEnter:hn,onEnterCancelled:hn,onBeforeLeave:hn,onLeave:hn,onAfterLeave:hn,onLeaveCancelled:hn,onBeforeAppear:hn,onAppear:hn,onAfterAppear:hn,onAppearCancelled:hn},Ad=n=>{const e=n.subTree;return e.component?Ad(e.component):e},um={name:"BaseTransition",props:Td,setup(n,{slots:e}){const t=th(),i=cm();return()=>{const r=e.default&&Rd(e.default(),!0);if(!r||!r.length)return;const s=wd(r),o=it(n),{mode:a}=o;if(i.isLeaving)return Sa(s);const l=tu(s);if(!l)return Sa(s);let u=dl(l,o,i,t,f=>u=f);l.type!==Gt&&Ls(l,u);let c=t.subTree&&tu(t.subTree);if(c&&c.type!==Gt&&!or(c,l)&&Ad(t).type!==Gt){let f=dl(c,o,i,t);if(Ls(c,f),a==="out-in"&&l.type!==Gt)return i.isLeaving=!0,f.afterLeave=()=>{i.isLeaving=!1,t.job.flags&8||t.update(),delete f.afterLeave,c=void 0},Sa(s);a==="in-out"&&l.type!==Gt?f.delayLeave=(d,p,v)=>{const M=Cd(i,c);M[String(c.key)]=c,d[oi]=()=>{p(),d[oi]=void 0,delete u.delayedLeave,c=void 0},u.delayedLeave=()=>{v(),delete u.delayedLeave,c=void 0}}:c=void 0}else c&&(c=void 0);return s}}};function wd(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==Gt){e=t;break}}return e}const fm=um;function Cd(n,e){const{leavingVNodes:t}=n;let i=t.get(e.type);return i||(i=Object.create(null),t.set(e.type,i)),i}function dl(n,e,t,i,r){const{appear:s,mode:o,persisted:a=!1,onBeforeEnter:l,onEnter:u,onAfterEnter:c,onEnterCancelled:f,onBeforeLeave:d,onLeave:p,onAfterLeave:v,onLeaveCancelled:M,onBeforeAppear:m,onAppear:h,onAfterAppear:b,onAppearCancelled:x}=e,g=String(n.key),D=Cd(t,n),C=(T,E)=>{T&&Bn(T,i,9,E)},R=(T,E)=>{const U=E[1];C(T,E),ze(T)?T.every(k=>k.length<=1)&&U():T.length<=1&&U()},N={mode:o,persisted:a,beforeEnter(T){let E=l;if(!t.isMounted)if(s)E=m||l;else return;T[oi]&&T[oi](!0);const U=D[g];U&&or(n,U)&&U.el[oi]&&U.el[oi](),C(E,[T])},enter(T){let E=u,U=c,k=f;if(!t.isMounted)if(s)E=h||u,U=b||c,k=x||f;else return;let q=!1;const re=T[Js]=le=>{q||(q=!0,le?C(k,[T]):C(U,[T]),N.delayedLeave&&N.delayedLeave(),T[Js]=void 0)};E?R(E,[T,re]):re()},leave(T,E){const U=String(n.key);if(T[Js]&&T[Js](!0),t.isUnmounting)return E();C(d,[T]);let k=!1;const q=T[oi]=re=>{k||(k=!0,E(),re?C(M,[T]):C(v,[T]),T[oi]=void 0,D[U]===n&&delete D[U])};D[U]=n,p?R(p,[T,q]):q()},clone(T){const E=dl(T,e,t,i,r);return r&&r(E),E}};return N}function Sa(n){if(ks(n))return n=ki(n),n.children=null,n}function tu(n){if(!ks(n))return bd(n.type)&&n.children?wd(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&Xe(t.default))return t.default()}}function Ls(n,e){n.shapeFlag&6&&n.component?(n.transition=e,Ls(n.component.subTree,e)):n.shapeFlag&128?(n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)):n.transition=e}function Rd(n,e=!1,t){let i=[],r=0;for(let s=0;s<n.length;s++){let o=n[s];const a=t==null?o.key:String(t)+String(o.key!=null?o.key:s);o.type===Se?(o.patchFlag&128&&r++,i=i.concat(Rd(o.children,e,a))):(e||o.type!==Gt)&&i.push(a!=null?ki(o,{key:a}):o)}if(r>1)for(let s=0;s<i.length;s++)i[s].patchFlag=-2;return i}function Ct(n,e){return Xe(n)?Dt({name:n.name},e,{setup:n}):n}function Ec(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}const Wo=new WeakMap;function bs(n,e,t,i,r=!1){if(ze(n)){n.forEach((v,M)=>bs(v,e&&(ze(e)?e[M]:e),t,i,r));return}if(kr(i)&&!r){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&bs(n,e,t,i.component.subTree);return}const s=i.shapeFlag&4?ca(i.component):i.el,o=r?null:s,{i:a,r:l}=n,u=e&&e.r,c=a.refs===pt?a.refs={}:a.refs,f=a.setupState,d=it(f),p=f===pt?qf:v=>ot(d,v);if(u!=null&&u!==l){if(nu(e),bt(u))c[u]=null,p(u)&&(f[u]=null);else if(Wt(u)){u.value=null;const v=e;v.k&&(c[v.k]=null)}}if(Xe(l))Os(l,a,12,[o,c]);else{const v=bt(l),M=Wt(l);if(v||M){const m=()=>{if(n.f){const h=v?p(l)?f[l]:c[l]:l.value;if(r)ze(h)&&fc(h,s);else if(ze(h))h.includes(s)||h.push(s);else if(v)c[l]=[s],p(l)&&(f[l]=c[l]);else{const b=[s];l.value=b,n.k&&(c[n.k]=b)}}else v?(c[l]=o,p(l)&&(f[l]=o)):M&&(l.value=o,n.k&&(c[n.k]=o))};if(o){const h=()=>{m(),Wo.delete(n)};h.id=-1,Wo.set(n,h),cn(h,t)}else nu(n),m()}}}function nu(n){const e=Wo.get(n);e&&(e.flags|=8,Wo.delete(n))}const iu=n=>n.nodeType===8;na().requestIdleCallback;na().cancelIdleCallback;function dm(n,e){if(iu(n)&&n.data==="["){let t=1,i=n.nextSibling;for(;i;){if(i.nodeType===1){if(e(i)===!1)break}else if(iu(i))if(i.data==="]"){if(--t===0)break}else i.data==="["&&t++;i=i.nextSibling}}else e(n)}const kr=n=>!!n.type.__asyncLoader;function hm(n){Xe(n)&&(n={loader:n});const{loader:e,loadingComponent:t,errorComponent:i,delay:r=200,hydrate:s,timeout:o,suspensible:a=!0,onError:l}=n;let u=null,c,f=0;const d=()=>(f++,u=null,p()),p=()=>{let v;return u||(v=u=e().catch(M=>{if(M=M instanceof Error?M:new Error(String(M)),l)return new Promise((m,h)=>{l(M,()=>m(d()),()=>h(M),f+1)});throw M}).then(M=>v!==u&&u?u:(M&&(M.__esModule||M[Symbol.toStringTag]==="Module")&&(M=M.default),c=M,M)))};return Ct({name:"AsyncComponentWrapper",__asyncLoader:p,__asyncHydrate(v,M,m){let h=!1;(M.bu||(M.bu=[])).push(()=>h=!0);const b=()=>{h||m()},x=s?()=>{const g=s(b,D=>dm(v,D));g&&(M.bum||(M.bum=[])).push(g)}:b;c?x():p().then(()=>!M.isUnmounted&&x())},get __asyncResolved(){return c},setup(){const v=Ot;if(Ec(v),c)return()=>Qs(c,v);const M=x=>{u=null,Bs(x,v,13,!i)};if(a&&v.suspense||qr)return p().then(x=>()=>Qs(x,v)).catch(x=>(M(x),()=>i?Be(i,{error:x}):null));const m=Ve(!1),h=Ve(),b=Ve(!!r);return r&&setTimeout(()=>{b.value=!1},r),o!=null&&setTimeout(()=>{if(!m.value&&!h.value){const x=new Error(`Async component timed out after ${o}ms.`);M(x),h.value=x}},o),p().then(()=>{m.value=!0,v.parent&&ks(v.parent.vnode)&&v.parent.update()}).catch(x=>{M(x),h.value=x}),()=>{if(m.value&&c)return Qs(c,v);if(h.value&&i)return Be(i,{error:h.value});if(t&&!b.value)return Qs(t,v)}}})}function Qs(n,e){const{ref:t,props:i,children:r,ce:s}=e.vnode,o=Be(n,i,r);return o.ref=t,o.ce=s,delete e.vnode.ce,o}const ks=n=>n.type.__isKeepAlive;function pm(n,e){Pd(n,"a",e)}function mm(n,e){Pd(n,"da",e)}function Pd(n,e,t=Ot){const i=n.__wdc||(n.__wdc=()=>{let r=t;for(;r;){if(r.isDeactivated)return;r=r.parent}return n()});if(ra(e,i,t),t){let r=t.parent;for(;r&&r.parent;)ks(r.parent.vnode)&&gm(i,e,t,r),r=r.parent}}function gm(n,e,t,i){const r=ra(e,n,i,!0);Ld(()=>{fc(i[e],r)},t)}function ra(n,e,t=Ot,i=!1){if(t){const r=t[n]||(t[n]=[]),s=e.__weh||(e.__weh=(...o)=>{pi();const a=zs(t),l=Bn(e,t,n,o);return a(),mi(),l});return i?r.unshift(s):r.push(s),s}}const Mi=n=>(e,t=Ot)=>{(!qr||n==="sp")&&ra(n,(...i)=>e(...i),t)},vm=Mi("bm"),sa=Mi("m"),_m=Mi("bu"),xm=Mi("u"),oa=Mi("bum"),Ld=Mi("um"),Mm=Mi("sp"),ym=Mi("rtg"),Sm=Mi("rtc");function Em(n,e=Ot){ra("ec",n,e)}const bc="components",bm="directives";function cT(n,e){return Tc(bc,n,!0,e)||n}const Dd=Symbol.for("v-ndc");function Id(n){return bt(n)?Tc(bc,n,!1)||n:n||Dd}function uT(n){return Tc(bm,n)}function Tc(n,e,t=!0,i=!1){const r=Bt||Ot;if(r){const s=r.type;if(n===bc){const a=ag(s,!1);if(a&&(a===e||a===Tn(e)||a===ea(Tn(e))))return s}const o=ru(r[n]||s[n],e)||ru(r.appContext[n],e);return!o&&i?s:o}}function ru(n,e){return n&&(n[e]||n[Tn(e)]||n[ea(Tn(e))])}function mt(n,e,t,i){let r;const s=t,o=ze(n);if(o||bt(n)){const a=o&&dr(n);let l=!1,u=!1;a&&(l=!Sn(n),u=gi(n),n=ia(n)),r=new Array(n.length);for(let c=0,f=n.length;c<f;c++)r[c]=e(l?u?Xr(On(n[c])):On(n[c]):n[c],c,void 0,s)}else if(typeof n=="number"){r=new Array(n);for(let a=0;a<n;a++)r[a]=e(a+1,a,void 0,s)}else if(ht(n))if(n[Symbol.iterator])r=Array.from(n,(a,l)=>e(a,l,void 0,s));else{const a=Object.keys(n);r=new Array(a.length);for(let l=0,u=a.length;l<u;l++){const c=a[l];r[l]=e(n[c],c,l,s)}}else r=[];return r}function fT(n,e,t={},i,r){if(Bt.ce||Bt.parent&&kr(Bt.parent)&&Bt.parent.ce){const u=Object.keys(t).length>0;return e!=="default"&&(t.name=e),Q(),Jt(Se,null,[Be("slot",t,i&&i())],u?-2:64)}let s=n[e];s&&s._c&&(s._d=!1),Q();const o=s&&Ud(s(t)),a=t.key||o&&o.key,l=Jt(Se,{key:(a&&!Fn(a)?a:`_${e}`)+(!o&&i?"_fb":"")},o||(i?i():[]),o&&n._===1?64:-2);return!r&&l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),s&&s._c&&(s._d=!0),l}function Ud(n){return n.some(e=>Is(e)?!(e.type===Gt||e.type===Se&&!Ud(e.children)):!0)?n:null}const hl=n=>n?nh(n)?ca(n):hl(n.parent):null,Ts=Dt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>hl(n.parent),$root:n=>hl(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Fd(n),$forceUpdate:n=>n.f||(n.f=()=>{Sc(n.update)}),$nextTick:n=>n.n||(n.n=yc.bind(n.proxy)),$watch:n=>am.bind(n)}),Ea=(n,e)=>n!==pt&&!n.__isScriptSetup&&ot(n,e),Tm={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:r,props:s,accessCache:o,type:a,appContext:l}=n;if(e[0]!=="$"){const d=o[e];if(d!==void 0)switch(d){case 1:return i[e];case 2:return r[e];case 4:return t[e];case 3:return s[e]}else{if(Ea(i,e))return o[e]=1,i[e];if(r!==pt&&ot(r,e))return o[e]=2,r[e];if(ot(s,e))return o[e]=3,s[e];if(t!==pt&&ot(t,e))return o[e]=4,t[e];pl&&(o[e]=0)}}const u=Ts[e];let c,f;if(u)return e==="$attrs"&&Vt(n.attrs,"get",""),u(n);if((c=a.__cssModules)&&(c=c[e]))return c;if(t!==pt&&ot(t,e))return o[e]=4,t[e];if(f=l.config.globalProperties,ot(f,e))return f[e]},set({_:n},e,t){const{data:i,setupState:r,ctx:s}=n;return Ea(r,e)?(r[e]=t,!0):i!==pt&&ot(i,e)?(i[e]=t,!0):ot(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(s[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:r,props:s,type:o}},a){let l;return!!(t[a]||n!==pt&&a[0]!=="$"&&ot(n,a)||Ea(e,a)||ot(s,a)||ot(i,a)||ot(Ts,a)||ot(r.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:ot(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function su(n){return ze(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let pl=!0;function Am(n){const e=Fd(n),t=n.proxy,i=n.ctx;pl=!1,e.beforeCreate&&ou(e.beforeCreate,n,"bc");const{data:r,computed:s,methods:o,watch:a,provide:l,inject:u,created:c,beforeMount:f,mounted:d,beforeUpdate:p,updated:v,activated:M,deactivated:m,beforeDestroy:h,beforeUnmount:b,destroyed:x,unmounted:g,render:D,renderTracked:C,renderTriggered:R,errorCaptured:N,serverPrefetch:T,expose:E,inheritAttrs:U,components:k,directives:q,filters:re}=e;if(u&&wm(u,i,null),o)for(const ue in o){const j=o[ue];Xe(j)&&(i[ue]=j.bind(t))}if(r){const ue=r.call(t,t);ht(ue)&&(n.data=$r(ue))}if(pl=!0,s)for(const ue in s){const j=s[ue],me=Xe(j)?j.bind(t,t):Xe(j.get)?j.get.bind(t,t):qn,ye=!Xe(j)&&Xe(j.set)?j.set.bind(t):qn,Re=Pt({get:me,set:ye});Object.defineProperty(i,ue,{enumerable:!0,configurable:!0,get:()=>Re.value,set:ke=>Re.value=ke})}if(a)for(const ue in a)Nd(a[ue],i,t,ue);if(l){const ue=Xe(l)?l.call(t):l;Reflect.ownKeys(ue).forEach(j=>{rm(j,ue[j])})}c&&ou(c,n,"c");function K(ue,j){ze(j)?j.forEach(me=>ue(me.bind(t))):j&&ue(j.bind(t))}if(K(vm,f),K(sa,d),K(_m,p),K(xm,v),K(pm,M),K(mm,m),K(Em,N),K(Sm,C),K(ym,R),K(oa,b),K(Ld,g),K(Mm,T),ze(E))if(E.length){const ue=n.exposed||(n.exposed={});E.forEach(j=>{Object.defineProperty(ue,j,{get:()=>t[j],set:me=>t[j]=me,enumerable:!0})})}else n.exposed||(n.exposed={});D&&n.render===qn&&(n.render=D),U!=null&&(n.inheritAttrs=U),k&&(n.components=k),q&&(n.directives=q),T&&Ec(n)}function wm(n,e,t=qn){ze(n)&&(n=ml(n));for(const i in n){const r=n[i];let s;ht(r)?"default"in r?s=Ro(r.from||i,r.default,!0):s=Ro(r.from||i):s=Ro(r),Wt(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[i]=s}}function ou(n,e,t){Bn(ze(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function Nd(n,e,t,i){let r=i.includes(".")?Ed(t,i):()=>t[i];if(bt(n)){const s=e[n];Xe(s)&&En(r,s)}else if(Xe(n))En(r,n.bind(t));else if(ht(n))if(ze(n))n.forEach(s=>Nd(s,e,t,i));else{const s=Xe(n.handler)?n.handler.bind(t):e[n.handler];Xe(s)&&En(r,s,n)}}function Fd(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=n.appContext,a=s.get(e);let l;return a?l=a:!r.length&&!t&&!i?l=e:(l={},r.length&&r.forEach(u=>$o(l,u,o,!0)),$o(l,e,o)),ht(e)&&s.set(e,l),l}function $o(n,e,t,i=!1){const{mixins:r,extends:s}=e;s&&$o(n,s,t,!0),r&&r.forEach(o=>$o(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=Cm[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const Cm={data:au,props:lu,emits:lu,methods:gs,computed:gs,beforeCreate:$t,created:$t,beforeMount:$t,mounted:$t,beforeUpdate:$t,updated:$t,beforeDestroy:$t,beforeUnmount:$t,destroyed:$t,unmounted:$t,activated:$t,deactivated:$t,errorCaptured:$t,serverPrefetch:$t,components:gs,directives:gs,watch:Pm,provide:au,inject:Rm};function au(n,e){return e?n?function(){return Dt(Xe(n)?n.call(this,this):n,Xe(e)?e.call(this,this):e)}:e:n}function Rm(n,e){return gs(ml(n),ml(e))}function ml(n){if(ze(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function $t(n,e){return n?[...new Set([].concat(n,e))]:e}function gs(n,e){return n?Dt(Object.create(null),n,e):e}function lu(n,e){return n?ze(n)&&ze(e)?[...new Set([...n,...e])]:Dt(Object.create(null),su(n),su(e??{})):e}function Pm(n,e){if(!n)return e;if(!e)return n;const t=Dt(Object.create(null),n);for(const i in e)t[i]=$t(n[i],e[i]);return t}function Od(){return{app:null,config:{isNativeTag:qf,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Lm=0;function Dm(n,e){return function(i,r=null){Xe(i)||(i=Dt({},i)),r!=null&&!ht(r)&&(r=null);const s=Od(),o=new WeakSet,a=[];let l=!1;const u=s.app={_uid:Lm++,_component:i,_props:r,_container:null,_context:s,_instance:null,version:cg,get config(){return s.config},set config(c){},use(c,...f){return o.has(c)||(c&&Xe(c.install)?(o.add(c),c.install(u,...f)):Xe(c)&&(o.add(c),c(u,...f))),u},mixin(c){return s.mixins.includes(c)||s.mixins.push(c),u},component(c,f){return f?(s.components[c]=f,u):s.components[c]},directive(c,f){return f?(s.directives[c]=f,u):s.directives[c]},mount(c,f,d){if(!l){const p=u._ceVNode||Be(i,r);return p.appContext=s,d===!0?d="svg":d===!1&&(d=void 0),n(p,c,d),l=!0,u._container=c,c.__vue_app__=u,ca(p.component)}},onUnmount(c){a.push(c)},unmount(){l&&(Bn(a,u._instance,16),n(null,u._container),delete u._container.__vue_app__)},provide(c,f){return s.provides[c]=f,u},runWithContext(c){const f=zr;zr=u;try{return c()}finally{zr=f}}};return u}}let zr=null;const Im=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${Tn(e)}Modifiers`]||n[`${Wi(e)}Modifiers`];function Um(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||pt;let r=t;const s=e.startsWith("update:"),o=s&&Im(i,e.slice(7));o&&(o.trim&&(r=t.map(c=>bt(c)?c.trim():c)),o.number&&(r=t.map(ta)));let a,l=i[a=va(e)]||i[a=va(Tn(e))];!l&&s&&(l=i[a=va(Wi(e))]),l&&Bn(l,n,6,r);const u=i[a+"Once"];if(u){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,Bn(u,n,6,r)}}const Nm=new WeakMap;function Bd(n,e,t=!1){const i=t?Nm:e.emitsCache,r=i.get(n);if(r!==void 0)return r;const s=n.emits;let o={},a=!1;if(!Xe(n)){const l=u=>{const c=Bd(u,e,!0);c&&(a=!0,Dt(o,c))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!s&&!a?(ht(n)&&i.set(n,null),null):(ze(s)?s.forEach(l=>o[l]=null):Dt(o,s),ht(n)&&i.set(n,o),o)}function aa(n,e){return!n||!Jo(e)?!1:(e=e.slice(2).replace(/Once$/,""),ot(n,e[0].toLowerCase()+e.slice(1))||ot(n,Wi(e))||ot(n,e))}function cu(n){const{type:e,vnode:t,proxy:i,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:u,renderCache:c,props:f,data:d,setupState:p,ctx:v,inheritAttrs:M}=n,m=Go(n);let h,b;try{if(t.shapeFlag&4){const g=r||i,D=g;h=Wn(u.call(D,g,c,f,p,d,v)),b=a}else{const g=e;h=Wn(g.length>1?g(f,{attrs:a,slots:o,emit:l}):g(f,null)),b=e.props?a:Fm(a)}}catch(g){As.length=0,Bs(g,n,1),h=Be(Gt)}let x=h;if(b&&M!==!1){const g=Object.keys(b),{shapeFlag:D}=x;g.length&&D&7&&(s&&g.some(uc)&&(b=Om(b,s)),x=ki(x,b,!1,!0))}return t.dirs&&(x=ki(x,null,!1,!0),x.dirs=x.dirs?x.dirs.concat(t.dirs):t.dirs),t.transition&&Ls(x,t.transition),h=x,Go(m),h}const Fm=n=>{let e;for(const t in n)(t==="class"||t==="style"||Jo(t))&&((e||(e={}))[t]=n[t]);return e},Om=(n,e)=>{const t={};for(const i in n)(!uc(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function Bm(n,e,t){const{props:i,children:r,component:s}=n,{props:o,children:a,patchFlag:l}=e,u=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?uu(i,o,u):!!o;if(l&8){const c=e.dynamicProps;for(let f=0;f<c.length;f++){const d=c[f];if(o[d]!==i[d]&&!aa(u,d))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?uu(i,o,u):!0:!!o;return!1}function uu(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let r=0;r<i.length;r++){const s=i[r];if(e[s]!==n[s]&&!aa(t,s))return!0}return!1}function km({vnode:n,parent:e},t){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===n&&(i.el=n.el),i===n)(n=e.vnode).el=t,e=e.parent;else break}}const kd={},zd=()=>Object.create(kd),Hd=n=>Object.getPrototypeOf(n)===kd;function zm(n,e,t,i=!1){const r={},s=zd();n.propsDefaults=Object.create(null),Vd(n,e,r,s);for(const o in n.propsOptions[0])o in r||(r[o]=void 0);t?n.props=i?r:Xp(r):n.type.props?n.props=r:n.props=s,n.attrs=s}function Hm(n,e,t,i){const{props:r,attrs:s,vnode:{patchFlag:o}}=n,a=it(r),[l]=n.propsOptions;let u=!1;if((i||o>0)&&!(o&16)){if(o&8){const c=n.vnode.dynamicProps;for(let f=0;f<c.length;f++){let d=c[f];if(aa(n.emitsOptions,d))continue;const p=e[d];if(l)if(ot(s,d))p!==s[d]&&(s[d]=p,u=!0);else{const v=Tn(d);r[v]=gl(l,a,v,p,n,!1)}else p!==s[d]&&(s[d]=p,u=!0)}}}else{Vd(n,e,r,s)&&(u=!0);let c;for(const f in a)(!e||!ot(e,f)&&((c=Wi(f))===f||!ot(e,c)))&&(l?t&&(t[f]!==void 0||t[c]!==void 0)&&(r[f]=gl(l,a,f,void 0,n,!0)):delete r[f]);if(s!==a)for(const f in s)(!e||!ot(e,f))&&(delete s[f],u=!0)}u&&ai(n.attrs,"set","")}function Vd(n,e,t,i){const[r,s]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(ys(l))continue;const u=e[l];let c;r&&ot(r,c=Tn(l))?!s||!s.includes(c)?t[c]=u:(a||(a={}))[c]=u:aa(n.emitsOptions,l)||(!(l in i)||u!==i[l])&&(i[l]=u,o=!0)}if(s){const l=it(t),u=a||pt;for(let c=0;c<s.length;c++){const f=s[c];t[f]=gl(r,l,f,u[f],n,!ot(u,f))}}return o}function gl(n,e,t,i,r,s){const o=n[t];if(o!=null){const a=ot(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&Xe(l)){const{propsDefaults:u}=r;if(t in u)i=u[t];else{const c=zs(r);i=u[t]=l.call(null,e),c()}}else i=l;r.ce&&r.ce._setProp(t,i)}o[0]&&(s&&!a?i=!1:o[1]&&(i===""||i===Wi(t))&&(i=!0))}return i}const Vm=new WeakMap;function Gd(n,e,t=!1){const i=t?Vm:e.propsCache,r=i.get(n);if(r)return r;const s=n.props,o={},a=[];let l=!1;if(!Xe(n)){const c=f=>{l=!0;const[d,p]=Gd(f,e,!0);Dt(o,d),p&&a.push(...p)};!t&&e.mixins.length&&e.mixins.forEach(c),n.extends&&c(n.extends),n.mixins&&n.mixins.forEach(c)}if(!s&&!l)return ht(n)&&i.set(n,Fr),Fr;if(ze(s))for(let c=0;c<s.length;c++){const f=Tn(s[c]);fu(f)&&(o[f]=pt)}else if(s)for(const c in s){const f=Tn(c);if(fu(f)){const d=s[c],p=o[f]=ze(d)||Xe(d)?{type:d}:Dt({},d),v=p.type;let M=!1,m=!0;if(ze(v))for(let h=0;h<v.length;++h){const b=v[h],x=Xe(b)&&b.name;if(x==="Boolean"){M=!0;break}else x==="String"&&(m=!1)}else M=Xe(v)&&v.name==="Boolean";p[0]=M,p[1]=m,(M||ot(p,"default"))&&a.push(f)}}const u=[o,a];return ht(n)&&i.set(n,u),u}function fu(n){return n[0]!=="$"&&!ys(n)}const Ac=n=>n==="_"||n==="_ctx"||n==="$stable",wc=n=>ze(n)?n.map(Wn):[Wn(n)],Gm=(n,e,t)=>{if(e._n)return e;const i=yd((...r)=>wc(e(...r)),t);return i._c=!1,i},Wd=(n,e,t)=>{const i=n._ctx;for(const r in n){if(Ac(r))continue;const s=n[r];if(Xe(s))e[r]=Gm(r,s,i);else if(s!=null){const o=wc(s);e[r]=()=>o}}},$d=(n,e)=>{const t=wc(e);n.slots.default=()=>t},Xd=(n,e,t)=>{for(const i in e)(t||!Ac(i))&&(n[i]=e[i])},Wm=(n,e,t)=>{const i=n.slots=zd();if(n.vnode.shapeFlag&32){const r=e._;r?(Xd(i,e,t),t&&Zf(i,"_",r,!0)):Wd(e,i)}else e&&$d(n,e)},$m=(n,e,t)=>{const{vnode:i,slots:r}=n;let s=!0,o=pt;if(i.shapeFlag&32){const a=e._;a?t&&a===1?s=!1:Xd(r,e,t):(s=!e.$stable,Wd(e,r)),o=e}else e&&($d(n,e),o={default:1});if(s)for(const a in r)!Ac(a)&&o[a]==null&&delete r[a]},cn=Km;function Xm(n){return qm(n)}function qm(n,e){const t=na();t.__VUE__=!0;const{insert:i,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:u,setElementText:c,parentNode:f,nextSibling:d,setScopeId:p=qn,insertStaticContent:v}=n,M=(L,z,w,fe=null,ie=null,F=null,P=void 0,H=null,V=!!z.dynamicChildren)=>{if(L===z)return;L&&!or(L,z)&&(fe=xe(L),ke(L,ie,F,!0),L=null),z.patchFlag===-2&&(V=!1,z.dynamicChildren=null);const{type:S,ref:y,shapeFlag:O}=z;switch(S){case la:m(L,z,w,fe);break;case Gt:h(L,z,w,fe);break;case Po:L==null&&b(z,w,fe,P);break;case Se:k(L,z,w,fe,ie,F,P,H,V);break;default:O&1?D(L,z,w,fe,ie,F,P,H,V):O&6?q(L,z,w,fe,ie,F,P,H,V):(O&64||O&128)&&S.process(L,z,w,fe,ie,F,P,H,V,We)}y!=null&&ie?bs(y,L&&L.ref,F,z||L,!z):y==null&&L&&L.ref!=null&&bs(L.ref,null,F,L,!0)},m=(L,z,w,fe)=>{if(L==null)i(z.el=a(z.children),w,fe);else{const ie=z.el=L.el;z.children!==L.children&&u(ie,z.children)}},h=(L,z,w,fe)=>{L==null?i(z.el=l(z.children||""),w,fe):z.el=L.el},b=(L,z,w,fe)=>{[L.el,L.anchor]=v(L.children,z,w,fe,L.el,L.anchor)},x=({el:L,anchor:z},w,fe)=>{let ie;for(;L&&L!==z;)ie=d(L),i(L,w,fe),L=ie;i(z,w,fe)},g=({el:L,anchor:z})=>{let w;for(;L&&L!==z;)w=d(L),r(L),L=w;r(z)},D=(L,z,w,fe,ie,F,P,H,V)=>{if(z.type==="svg"?P="svg":z.type==="math"&&(P="mathml"),L==null)C(z,w,fe,ie,F,P,H,V);else{const S=L.el&&L.el._isVueCE?L.el:null;try{S&&S._beginPatch(),T(L,z,ie,F,P,H,V)}finally{S&&S._endPatch()}}},C=(L,z,w,fe,ie,F,P,H)=>{let V,S;const{props:y,shapeFlag:O,transition:Y,dirs:ee}=L;if(V=L.el=o(L.type,F,y&&y.is,y),O&8?c(V,L.children):O&16&&N(L.children,V,null,fe,ie,ba(L,F),P,H),ee&&Xi(L,null,fe,"created"),R(V,L,L.scopeId,P,fe),y){for(const W in y)W!=="value"&&!ys(W)&&s(V,W,null,y[W],F,fe);"value"in y&&s(V,"value",null,y.value,F),(S=y.onVnodeBeforeMount)&&Vn(S,fe,L)}ee&&Xi(L,null,fe,"beforeMount");const J=Ym(ie,Y);J&&Y.beforeEnter(V),i(V,z,w),((S=y&&y.onVnodeMounted)||J||ee)&&cn(()=>{S&&Vn(S,fe,L),J&&Y.enter(V),ee&&Xi(L,null,fe,"mounted")},ie)},R=(L,z,w,fe,ie)=>{if(w&&p(L,w),fe)for(let F=0;F<fe.length;F++)p(L,fe[F]);if(ie){let F=ie.subTree;if(z===F||Kd(F.type)&&(F.ssContent===z||F.ssFallback===z)){const P=ie.vnode;R(L,P,P.scopeId,P.slotScopeIds,ie.parent)}}},N=(L,z,w,fe,ie,F,P,H,V=0)=>{for(let S=V;S<L.length;S++){const y=L[S]=H?Di(L[S]):Wn(L[S]);M(null,y,z,w,fe,ie,F,P,H)}},T=(L,z,w,fe,ie,F,P)=>{const H=z.el=L.el;let{patchFlag:V,dynamicChildren:S,dirs:y}=z;V|=L.patchFlag&16;const O=L.props||pt,Y=z.props||pt;let ee;if(w&&qi(w,!1),(ee=Y.onVnodeBeforeUpdate)&&Vn(ee,w,z,L),y&&Xi(z,L,w,"beforeUpdate"),w&&qi(w,!0),(O.innerHTML&&Y.innerHTML==null||O.textContent&&Y.textContent==null)&&c(H,""),S?E(L.dynamicChildren,S,H,w,fe,ba(z,ie),F):P||j(L,z,H,null,w,fe,ba(z,ie),F,!1),V>0){if(V&16)U(H,O,Y,w,ie);else if(V&2&&O.class!==Y.class&&s(H,"class",null,Y.class,ie),V&4&&s(H,"style",O.style,Y.style,ie),V&8){const J=z.dynamicProps;for(let W=0;W<J.length;W++){const B=J[W],I=O[B],he=Y[B];(he!==I||B==="value")&&s(H,B,I,he,ie,w)}}V&1&&L.children!==z.children&&c(H,z.children)}else!P&&S==null&&U(H,O,Y,w,ie);((ee=Y.onVnodeUpdated)||y)&&cn(()=>{ee&&Vn(ee,w,z,L),y&&Xi(z,L,w,"updated")},fe)},E=(L,z,w,fe,ie,F,P)=>{for(let H=0;H<z.length;H++){const V=L[H],S=z[H],y=V.el&&(V.type===Se||!or(V,S)||V.shapeFlag&198)?f(V.el):w;M(V,S,y,null,fe,ie,F,P,!0)}},U=(L,z,w,fe,ie)=>{if(z!==w){if(z!==pt)for(const F in z)!ys(F)&&!(F in w)&&s(L,F,z[F],null,ie,fe);for(const F in w){if(ys(F))continue;const P=w[F],H=z[F];P!==H&&F!=="value"&&s(L,F,H,P,ie,fe)}"value"in w&&s(L,"value",z.value,w.value,ie)}},k=(L,z,w,fe,ie,F,P,H,V)=>{const S=z.el=L?L.el:a(""),y=z.anchor=L?L.anchor:a("");let{patchFlag:O,dynamicChildren:Y,slotScopeIds:ee}=z;ee&&(H=H?H.concat(ee):ee),L==null?(i(S,w,fe),i(y,w,fe),N(z.children||[],w,y,ie,F,P,H,V)):O>0&&O&64&&Y&&L.dynamicChildren&&L.dynamicChildren.length===Y.length?(E(L.dynamicChildren,Y,w,ie,F,P,H),(z.key!=null||ie&&z===ie.subTree)&&qd(L,z,!0)):j(L,z,w,y,ie,F,P,H,V)},q=(L,z,w,fe,ie,F,P,H,V)=>{z.slotScopeIds=H,L==null?z.shapeFlag&512?ie.ctx.activate(z,w,fe,P,V):re(z,w,fe,ie,F,P,V):le(L,z,V)},re=(L,z,w,fe,ie,F,P)=>{const H=L.component=ng(L,fe,ie);if(ks(L)&&(H.ctx.renderer=We),ig(H,!1,P),H.asyncDep){if(ie&&ie.registerDep(H,K,P),!L.el){const V=H.subTree=Be(Gt);h(null,V,z,w),L.placeholder=V.el}}else K(H,L,z,w,ie,F,P)},le=(L,z,w)=>{const fe=z.component=L.component;if(Bm(L,z,w))if(fe.asyncDep&&!fe.asyncResolved){ue(fe,z,w);return}else fe.next=z,fe.update();else z.el=L.el,fe.vnode=z},K=(L,z,w,fe,ie,F,P)=>{const H=()=>{if(L.isMounted){let{next:O,bu:Y,u:ee,parent:J,vnode:W}=L;{const ge=Yd(L);if(ge){O&&(O.el=W.el,ue(L,O,P)),ge.asyncDep.then(()=>{L.isUnmounted||H()});return}}let B=O,I;qi(L,!1),O?(O.el=W.el,ue(L,O,P)):O=W,Y&&Co(Y),(I=O.props&&O.props.onVnodeBeforeUpdate)&&Vn(I,J,O,W),qi(L,!0);const he=cu(L),ae=L.subTree;L.subTree=he,M(ae,he,f(ae.el),xe(ae),L,ie,F),O.el=he.el,B===null&&km(L,he.el),ee&&cn(ee,ie),(I=O.props&&O.props.onVnodeUpdated)&&cn(()=>Vn(I,J,O,W),ie)}else{let O;const{el:Y,props:ee}=z,{bm:J,m:W,parent:B,root:I,type:he}=L,ae=kr(z);qi(L,!1),J&&Co(J),!ae&&(O=ee&&ee.onVnodeBeforeMount)&&Vn(O,B,z),qi(L,!0);{I.ce&&I.ce._def.shadowRoot!==!1&&I.ce._injectChildStyle(he);const ge=L.subTree=cu(L);M(null,ge,w,fe,L,ie,F),z.el=ge.el}if(W&&cn(W,ie),!ae&&(O=ee&&ee.onVnodeMounted)){const ge=z;cn(()=>Vn(O,B,ge),ie)}(z.shapeFlag&256||B&&kr(B.vnode)&&B.vnode.shapeFlag&256)&&L.a&&cn(L.a,ie),L.isMounted=!0,z=w=fe=null}};L.scope.on();const V=L.effect=new td(H);L.scope.off();const S=L.update=V.run.bind(V),y=L.job=V.runIfDirty.bind(V);y.i=L,y.id=L.uid,V.scheduler=()=>Sc(y),qi(L,!0),S()},ue=(L,z,w)=>{z.component=L;const fe=L.vnode.props;L.vnode=z,L.next=null,Hm(L,z.props,fe,w),$m(L,z.children,w),pi(),eu(L),mi()},j=(L,z,w,fe,ie,F,P,H,V=!1)=>{const S=L&&L.children,y=L?L.shapeFlag:0,O=z.children,{patchFlag:Y,shapeFlag:ee}=z;if(Y>0){if(Y&128){ye(S,O,w,fe,ie,F,P,H,V);return}else if(Y&256){me(S,O,w,fe,ie,F,P,H,V);return}}ee&8?(y&16&&Ae(S,ie,F),O!==S&&c(w,O)):y&16?ee&16?ye(S,O,w,fe,ie,F,P,H,V):Ae(S,ie,F,!0):(y&8&&c(w,""),ee&16&&N(O,w,fe,ie,F,P,H,V))},me=(L,z,w,fe,ie,F,P,H,V)=>{L=L||Fr,z=z||Fr;const S=L.length,y=z.length,O=Math.min(S,y);let Y;for(Y=0;Y<O;Y++){const ee=z[Y]=V?Di(z[Y]):Wn(z[Y]);M(L[Y],ee,w,null,ie,F,P,H,V)}S>y?Ae(L,ie,F,!0,!1,O):N(z,w,fe,ie,F,P,H,V,O)},ye=(L,z,w,fe,ie,F,P,H,V)=>{let S=0;const y=z.length;let O=L.length-1,Y=y-1;for(;S<=O&&S<=Y;){const ee=L[S],J=z[S]=V?Di(z[S]):Wn(z[S]);if(or(ee,J))M(ee,J,w,null,ie,F,P,H,V);else break;S++}for(;S<=O&&S<=Y;){const ee=L[O],J=z[Y]=V?Di(z[Y]):Wn(z[Y]);if(or(ee,J))M(ee,J,w,null,ie,F,P,H,V);else break;O--,Y--}if(S>O){if(S<=Y){const ee=Y+1,J=ee<y?z[ee].el:fe;for(;S<=Y;)M(null,z[S]=V?Di(z[S]):Wn(z[S]),w,J,ie,F,P,H,V),S++}}else if(S>Y)for(;S<=O;)ke(L[S],ie,F,!0),S++;else{const ee=S,J=S,W=new Map;for(S=J;S<=Y;S++){const _e=z[S]=V?Di(z[S]):Wn(z[S]);_e.key!=null&&W.set(_e.key,S)}let B,I=0;const he=Y-J+1;let ae=!1,ge=0;const Ce=new Array(he);for(S=0;S<he;S++)Ce[S]=0;for(S=ee;S<=O;S++){const _e=L[S];if(I>=he){ke(_e,ie,F,!0);continue}let He;if(_e.key!=null)He=W.get(_e.key);else for(B=J;B<=Y;B++)if(Ce[B-J]===0&&or(_e,z[B])){He=B;break}He===void 0?ke(_e,ie,F,!0):(Ce[He-J]=S+1,He>=ge?ge=He:ae=!0,M(_e,z[He],w,null,ie,F,P,H,V),I++)}const Le=ae?jm(Ce):Fr;for(B=Le.length-1,S=he-1;S>=0;S--){const _e=J+S,He=z[_e],$e=z[_e+1],lt=_e+1<y?$e.el||jd($e):fe;Ce[S]===0?M(null,He,w,lt,ie,F,P,H,V):ae&&(B<0||S!==Le[B]?Re(He,w,lt,2):B--)}}},Re=(L,z,w,fe,ie=null)=>{const{el:F,type:P,transition:H,children:V,shapeFlag:S}=L;if(S&6){Re(L.component.subTree,z,w,fe);return}if(S&128){L.suspense.move(z,w,fe);return}if(S&64){P.move(L,z,w,We);return}if(P===Se){i(F,z,w);for(let O=0;O<V.length;O++)Re(V[O],z,w,fe);i(L.anchor,z,w);return}if(P===Po){x(L,z,w);return}if(fe!==2&&S&1&&H)if(fe===0)H.beforeEnter(F),i(F,z,w),cn(()=>H.enter(F),ie);else{const{leave:O,delayLeave:Y,afterLeave:ee}=H,J=()=>{L.ctx.isUnmounted?r(F):i(F,z,w)},W=()=>{F._isLeaving&&F[oi](!0),O(F,()=>{J(),ee&&ee()})};Y?Y(F,J,W):W()}else i(F,z,w)},ke=(L,z,w,fe=!1,ie=!1)=>{const{type:F,props:P,ref:H,children:V,dynamicChildren:S,shapeFlag:y,patchFlag:O,dirs:Y,cacheIndex:ee}=L;if(O===-2&&(ie=!1),H!=null&&(pi(),bs(H,null,w,L,!0),mi()),ee!=null&&(z.renderCache[ee]=void 0),y&256){z.ctx.deactivate(L);return}const J=y&1&&Y,W=!kr(L);let B;if(W&&(B=P&&P.onVnodeBeforeUnmount)&&Vn(B,z,L),y&6)pe(L.component,w,fe);else{if(y&128){L.suspense.unmount(w,fe);return}J&&Xi(L,null,z,"beforeUnmount"),y&64?L.type.remove(L,z,w,We,fe):S&&!S.hasOnce&&(F!==Se||O>0&&O&64)?Ae(S,z,w,!1,!0):(F===Se&&O&384||!ie&&y&16)&&Ae(V,z,w),fe&&Ge(L)}(W&&(B=P&&P.onVnodeUnmounted)||J)&&cn(()=>{B&&Vn(B,z,L),J&&Xi(L,null,z,"unmounted")},w)},Ge=L=>{const{type:z,el:w,anchor:fe,transition:ie}=L;if(z===Se){ce(w,fe);return}if(z===Po){g(L);return}const F=()=>{r(w),ie&&!ie.persisted&&ie.afterLeave&&ie.afterLeave()};if(L.shapeFlag&1&&ie&&!ie.persisted){const{leave:P,delayLeave:H}=ie,V=()=>P(w,F);H?H(L.el,F,V):V()}else F()},ce=(L,z)=>{let w;for(;L!==z;)w=d(L),r(L),L=w;r(z)},pe=(L,z,w)=>{const{bum:fe,scope:ie,job:F,subTree:P,um:H,m:V,a:S}=L;du(V),du(S),fe&&Co(fe),ie.stop(),F&&(F.flags|=8,ke(P,L,z,w)),H&&cn(H,z),cn(()=>{L.isUnmounted=!0},z)},Ae=(L,z,w,fe=!1,ie=!1,F=0)=>{for(let P=F;P<L.length;P++)ke(L[P],z,w,fe,ie)},xe=L=>{if(L.shapeFlag&6)return xe(L.component.subTree);if(L.shapeFlag&128)return L.suspense.next();const z=d(L.anchor||L.el),w=z&&z[lm];return w?d(w):z};let Oe=!1;const Ne=(L,z,w)=>{let fe;L==null?z._vnode&&(ke(z._vnode,null,null,!0),fe=z._vnode.component):M(z._vnode||null,L,z,null,null,null,w),z._vnode=L,Oe||(Oe=!0,eu(fe),_d(),Oe=!1)},We={p:M,um:ke,m:Re,r:Ge,mt:re,mc:N,pc:j,pbc:E,n:xe,o:n};return{render:Ne,hydrate:void 0,createApp:Dm(Ne)}}function ba({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function qi({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function Ym(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function qd(n,e,t=!1){const i=n.children,r=e.children;if(ze(i)&&ze(r))for(let s=0;s<i.length;s++){const o=i[s];let a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=Di(r[s]),a.el=o.el),!t&&a.patchFlag!==-2&&qd(o,a)),a.type===la&&(a.patchFlag!==-1?a.el=o.el:a.__elIndex=s+(n.type===Se?1:0)),a.type===Gt&&!a.el&&(a.el=o.el)}}function jm(n){const e=n.slice(),t=[0];let i,r,s,o,a;const l=n.length;for(i=0;i<l;i++){const u=n[i];if(u!==0){if(r=t[t.length-1],n[r]<u){e[i]=r,t.push(i);continue}for(s=0,o=t.length-1;s<o;)a=s+o>>1,n[t[a]]<u?s=a+1:o=a;u<n[t[s]]&&(s>0&&(e[i]=t[s-1]),t[s]=i)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=e[o];return t}function Yd(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Yd(e)}function du(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function jd(n){if(n.placeholder)return n.placeholder;const e=n.component;return e?jd(e.subTree):null}const Kd=n=>n.__isSuspense;function Km(n,e){e&&e.pendingBranch?ze(n)?e.effects.push(...n):e.effects.push(n):im(n)}const Se=Symbol.for("v-fgt"),la=Symbol.for("v-txt"),Gt=Symbol.for("v-cmt"),Po=Symbol.for("v-stc"),As=[];let un=null;function Q(n=!1){As.push(un=n?null:[])}function Zm(){As.pop(),un=As[As.length-1]||null}let Ds=1;function Xo(n,e=!1){Ds+=n,n<0&&un&&e&&(un.hasOnce=!0)}function Zd(n){return n.dynamicChildren=Ds>0?un||Fr:null,Zm(),Ds>0&&un&&un.push(n),n}function se(n,e,t,i,r,s){return Zd(_(n,e,t,i,r,s,!0))}function Jt(n,e,t,i,r){return Zd(Be(n,e,t,i,r,!0))}function Is(n){return n?n.__v_isVNode===!0:!1}function or(n,e){return n.type===e.type&&n.key===e.key}const Jd=({key:n})=>n??null,Lo=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?bt(n)||Wt(n)||Xe(n)?{i:Bt,r:n,k:e,f:!!t}:n:null);function _(n,e=null,t=null,i=0,r=null,s=n===Se?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Jd(e),ref:e&&Lo(e),scopeId:Md,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Bt};return a?(Cc(l,t),s&128&&n.normalize(l)):t&&(l.shapeFlag|=bt(t)?8:16),Ds>0&&!o&&un&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&un.push(l),l}const Be=Jm;function Jm(n,e=null,t=null,i=0,r=null,s=!1){if((!n||n===Dd)&&(n=Gt),Is(n)){const a=ki(n,e,!0);return t&&Cc(a,t),Ds>0&&!s&&un&&(a.shapeFlag&6?un[un.indexOf(n)]=a:un.push(a)),a.patchFlag=-2,a}if(lg(n)&&(n=n.__vccOpts),e){e=Qm(e);let{class:a,style:l}=e;a&&!bt(a)&&(e.class=Tt(a)),ht(l)&&(Mc(l)&&!ze(l)&&(l=Dt({},l)),e.style=qt(l))}const o=bt(n)?1:Kd(n)?128:bd(n)?64:ht(n)?4:Xe(n)?2:0;return _(n,e,t,i,r,o,s,!0)}function Qm(n){return n?Mc(n)||Hd(n)?Dt({},n):n:null}function ki(n,e,t=!1,i=!1){const{props:r,ref:s,patchFlag:o,children:a,transition:l}=n,u=e?eh(r||{},e):r,c={__v_isVNode:!0,__v_skip:!0,type:n.type,props:u,key:u&&Jd(u),ref:e&&e.ref?t&&s?ze(s)?s.concat(Lo(e)):[s,Lo(e)]:Lo(e):s,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==Se?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&ki(n.ssContent),ssFallback:n.ssFallback&&ki(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&Ls(c,l.clone(c)),c}function et(n=" ",e=0){return Be(la,null,n,e)}function Qd(n,e){const t=Be(Po,null,n);return t.staticCount=e,t}function fn(n="",e=!1){return e?(Q(),Jt(Gt,null,n)):Be(Gt,null,n)}function Wn(n){return n==null||typeof n=="boolean"?Be(Gt):ze(n)?Be(Se,null,n.slice()):Is(n)?Di(n):Be(la,null,String(n))}function Di(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:ki(n)}function Cc(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(ze(e))t=16;else if(typeof e=="object")if(i&65){const r=e.default;r&&(r._c&&(r._d=!1),Cc(n,r()),r._c&&(r._d=!0));return}else{t=32;const r=e._;!r&&!Hd(e)?e._ctx=Bt:r===3&&Bt&&(Bt.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else Xe(e)?(e={default:e,_ctx:Bt},t=32):(e=String(e),i&64?(t=16,e=[et(e)]):t=8);n.children=e,n.shapeFlag|=t}function eh(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const r in i)if(r==="class")e.class!==i.class&&(e.class=Tt([e.class,i.class]));else if(r==="style")e.style=qt([e.style,i.style]);else if(Jo(r)){const s=e[r],o=i[r];o&&s!==o&&!(ze(s)&&s.includes(o))&&(e[r]=s?[].concat(s,o):o)}else r!==""&&(e[r]=i[r])}return e}function Vn(n,e,t,i=null){Bn(n,e,7,[t,i])}const eg=Od();let tg=0;function ng(n,e,t){const i=n.type,r=(e?e.appContext:n.appContext)||eg,s={uid:tg++,vnode:n,type:i,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ap(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Gd(i,r),emitsOptions:Bd(i,r),emit:null,emitted:null,propsDefaults:pt,inheritAttrs:i.inheritAttrs,ctx:pt,data:pt,props:pt,attrs:pt,slots:pt,refs:pt,setupState:pt,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=Um.bind(null,s),n.ce&&n.ce(s),s}let Ot=null;const th=()=>Ot||Bt;let qo,vl;{const n=na(),e=(t,i)=>{let r;return(r=n[t])||(r=n[t]=[]),r.push(i),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};qo=e("__VUE_INSTANCE_SETTERS__",t=>Ot=t),vl=e("__VUE_SSR_SETTERS__",t=>qr=t)}const zs=n=>{const e=Ot;return qo(n),n.scope.on(),()=>{n.scope.off(),qo(e)}},hu=()=>{Ot&&Ot.scope.off(),qo(null)};function nh(n){return n.vnode.shapeFlag&4}let qr=!1;function ig(n,e=!1,t=!1){e&&vl(e);const{props:i,children:r}=n.vnode,s=nh(n);zm(n,i,s,e),Wm(n,r,t||e);const o=s?rg(n,e):void 0;return e&&vl(!1),o}function rg(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Tm);const{setup:i}=t;if(i){pi();const r=n.setupContext=i.length>1?og(n):null,s=zs(n),o=Os(i,n,0,[n.props,r]),a=Yf(o);if(mi(),s(),(a||n.sp)&&!kr(n)&&Ec(n),a){if(o.then(hu,hu),e)return o.then(l=>{pu(n,l)}).catch(l=>{Bs(l,n,0)});n.asyncDep=o}else pu(n,o)}else ih(n)}function pu(n,e,t){Xe(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:ht(e)&&(n.setupState=md(e)),ih(n)}function ih(n,e,t){const i=n.type;n.render||(n.render=i.render||qn);{const r=zs(n);pi();try{Am(n)}finally{mi(),r()}}}const sg={get(n,e){return Vt(n,"get",""),n[e]}};function og(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,sg),slots:n.slots,emit:n.emit,expose:e}}function ca(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(md(qp(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in Ts)return Ts[t](n)},has(e,t){return t in e||t in Ts}})):n.proxy}function ag(n,e=!0){return Xe(n)?n.displayName||n.name:n.name||e&&n.__name}function lg(n){return Xe(n)&&"__vccOpts"in n}const Pt=(n,e)=>Jp(n,e,qr);function vs(n,e,t){try{Xo(-1);const i=arguments.length;return i===2?ht(e)&&!ze(e)?Is(e)?Be(n,null,[e]):Be(n,e):Be(n,null,e):(i>3?t=Array.prototype.slice.call(arguments,2):i===3&&Is(t)&&(t=[t]),Be(n,e,t))}finally{Xo(1)}}const cg="3.5.27";/**
* @vue/runtime-dom v3.5.27
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let _l;const mu=typeof window<"u"&&window.trustedTypes;if(mu)try{_l=mu.createPolicy("vue",{createHTML:n=>n})}catch{}const rh=_l?n=>_l.createHTML(n):n=>n,ug="http://www.w3.org/2000/svg",fg="http://www.w3.org/1998/Math/MathML",si=typeof document<"u"?document:null,gu=si&&si.createElement("template"),dg={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const r=e==="svg"?si.createElementNS(ug,n):e==="mathml"?si.createElementNS(fg,n):t?si.createElement(n,{is:t}):si.createElement(n);return n==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:n=>si.createTextNode(n),createComment:n=>si.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>si.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,r,s){const o=t?t.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),t),!(r===s||!(r=r.nextSibling)););else{gu.innerHTML=rh(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=gu.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},Ei="transition",cs="animation",Us=Symbol("_vtc"),sh={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},hg=Dt({},Td,sh),pg=n=>(n.displayName="Transition",n.props=hg,n),dT=pg((n,{slots:e})=>vs(fm,mg(n),e)),Yi=(n,e=[])=>{ze(n)?n.forEach(t=>t(...e)):n&&n(...e)},vu=n=>n?ze(n)?n.some(e=>e.length>1):n.length>1:!1;function mg(n){const e={};for(const k in n)k in sh||(e[k]=n[k]);if(n.css===!1)return e;const{name:t="v",type:i,duration:r,enterFromClass:s=`${t}-enter-from`,enterActiveClass:o=`${t}-enter-active`,enterToClass:a=`${t}-enter-to`,appearFromClass:l=s,appearActiveClass:u=o,appearToClass:c=a,leaveFromClass:f=`${t}-leave-from`,leaveActiveClass:d=`${t}-leave-active`,leaveToClass:p=`${t}-leave-to`}=n,v=gg(r),M=v&&v[0],m=v&&v[1],{onBeforeEnter:h,onEnter:b,onEnterCancelled:x,onLeave:g,onLeaveCancelled:D,onBeforeAppear:C=h,onAppear:R=b,onAppearCancelled:N=x}=e,T=(k,q,re,le)=>{k._enterCancelled=le,ji(k,q?c:a),ji(k,q?u:o),re&&re()},E=(k,q)=>{k._isLeaving=!1,ji(k,f),ji(k,p),ji(k,d),q&&q()},U=k=>(q,re)=>{const le=k?R:b,K=()=>T(q,k,re);Yi(le,[q,K]),_u(()=>{ji(q,k?l:s),Jn(q,k?c:a),vu(le)||xu(q,i,M,K)})};return Dt(e,{onBeforeEnter(k){Yi(h,[k]),Jn(k,s),Jn(k,o)},onBeforeAppear(k){Yi(C,[k]),Jn(k,l),Jn(k,u)},onEnter:U(!1),onAppear:U(!0),onLeave(k,q){k._isLeaving=!0;const re=()=>E(k,q);Jn(k,f),k._enterCancelled?(Jn(k,d),Su(k)):(Su(k),Jn(k,d)),_u(()=>{k._isLeaving&&(ji(k,f),Jn(k,p),vu(g)||xu(k,i,m,re))}),Yi(g,[k,re])},onEnterCancelled(k){T(k,!1,void 0,!0),Yi(x,[k])},onAppearCancelled(k){T(k,!0,void 0,!0),Yi(N,[k])},onLeaveCancelled(k){E(k),Yi(D,[k])}})}function gg(n){if(n==null)return null;if(ht(n))return[Ta(n.enter),Ta(n.leave)];{const e=Ta(n);return[e,e]}}function Ta(n){return _p(n)}function Jn(n,e){e.split(/\s+/).forEach(t=>t&&n.classList.add(t)),(n[Us]||(n[Us]=new Set)).add(e)}function ji(n,e){e.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const t=n[Us];t&&(t.delete(e),t.size||(n[Us]=void 0))}function _u(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let vg=0;function xu(n,e,t,i){const r=n._endId=++vg,s=()=>{r===n._endId&&i()};if(t!=null)return setTimeout(s,t);const{type:o,timeout:a,propCount:l}=_g(n,e);if(!o)return i();const u=o+"end";let c=0;const f=()=>{n.removeEventListener(u,d),s()},d=p=>{p.target===n&&++c>=l&&f()};setTimeout(()=>{c<l&&f()},a+1),n.addEventListener(u,d)}function _g(n,e){const t=window.getComputedStyle(n),i=v=>(t[v]||"").split(", "),r=i(`${Ei}Delay`),s=i(`${Ei}Duration`),o=Mu(r,s),a=i(`${cs}Delay`),l=i(`${cs}Duration`),u=Mu(a,l);let c=null,f=0,d=0;e===Ei?o>0&&(c=Ei,f=o,d=s.length):e===cs?u>0&&(c=cs,f=u,d=l.length):(f=Math.max(o,u),c=f>0?o>u?Ei:cs:null,d=c?c===Ei?s.length:l.length:0);const p=c===Ei&&/\b(?:transform|all)(?:,|$)/.test(i(`${Ei}Property`).toString());return{type:c,timeout:f,propCount:d,hasTransform:p}}function Mu(n,e){for(;n.length<e.length;)n=n.concat(n);return Math.max(...e.map((t,i)=>yu(t)+yu(n[i])))}function yu(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function Su(n){return(n?n.ownerDocument:document).body.offsetHeight}function xg(n,e,t){const i=n[Us];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const Yo=Symbol("_vod"),oh=Symbol("_vsh"),hT={name:"show",beforeMount(n,{value:e},{transition:t}){n[Yo]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):us(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),us(n,!0),i.enter(n)):i.leave(n,()=>{us(n,!1)}):us(n,e))},beforeUnmount(n,{value:e}){us(n,e)}};function us(n,e){n.style.display=e?n[Yo]:"none",n[oh]=!e}const Mg=Symbol(""),yg=/(?:^|;)\s*display\s*:/;function Sg(n,e,t){const i=n.style,r=bt(t);let s=!1;if(t&&!r){if(e)if(bt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&Do(i,a,"")}else for(const o in e)t[o]==null&&Do(i,o,"");for(const o in t)o==="display"&&(s=!0),Do(i,o,t[o])}else if(r){if(e!==t){const o=i[Mg];o&&(t+=";"+o),i.cssText=t,s=yg.test(t)}}else e&&n.removeAttribute("style");Yo in n&&(n[Yo]=s?i.display:"",n[oh]&&(i.display="none"))}const Eu=/\s*!important$/;function Do(n,e,t){if(ze(t))t.forEach(i=>Do(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))n.setProperty(e,t);else{const i=Eg(n,e);Eu.test(t)?n.setProperty(Wi(i),t.replace(Eu,""),"important"):n[i]=t}}const bu=["Webkit","Moz","ms"],Aa={};function Eg(n,e){const t=Aa[e];if(t)return t;let i=Tn(e);if(i!=="filter"&&i in n)return Aa[e]=i;i=ea(i);for(let r=0;r<bu.length;r++){const s=bu[r]+i;if(s in n)return Aa[e]=s}return e}const Tu="http://www.w3.org/1999/xlink";function Au(n,e,t,i,r,s=bp(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(Tu,e.slice(6,e.length)):n.setAttributeNS(Tu,e,t):t==null||s&&!Jf(t)?n.removeAttribute(e):n.setAttribute(e,s?"":Fn(t)?String(t):t)}function wu(n,e,t,i,r){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?rh(t):t);return}const s=n.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){const a=s==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=Jf(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(r||e)}function ci(n,e,t,i){n.addEventListener(e,t,i)}function bg(n,e,t,i){n.removeEventListener(e,t,i)}const Cu=Symbol("_vei");function Tg(n,e,t,i,r=null){const s=n[Cu]||(n[Cu]={}),o=s[e];if(i&&o)o.value=i;else{const[a,l]=Ag(e);if(i){const u=s[e]=Rg(i,r);ci(n,a,u,l)}else o&&(bg(n,a,o,l),s[e]=void 0)}}const Ru=/(?:Once|Passive|Capture)$/;function Ag(n){let e;if(Ru.test(n)){e={};let i;for(;i=n.match(Ru);)n=n.slice(0,n.length-i[0].length),e[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):Wi(n.slice(2)),e]}let wa=0;const wg=Promise.resolve(),Cg=()=>wa||(wg.then(()=>wa=0),wa=Date.now());function Rg(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;Bn(Pg(i,t.value),e,5,[i])};return t.value=n,t.attached=Cg(),t}function Pg(n,e){if(ze(e)){const t=n.stopImmediatePropagation;return n.stopImmediatePropagation=()=>{t.call(n),n._stopped=!0},e.map(i=>r=>!r._stopped&&i&&i(r))}else return e}const Pu=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,Lg=(n,e,t,i,r,s)=>{const o=r==="svg";e==="class"?xg(n,i,o):e==="style"?Sg(n,t,i):Jo(e)?uc(e)||Tg(n,e,t,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Dg(n,e,i,o))?(wu(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Au(n,e,i,o,s,e!=="value")):n._isVueCE&&(/[A-Z]/.test(e)||!bt(i))?wu(n,Tn(e),i,s,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),Au(n,e,i,o))};function Dg(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&Pu(e)&&Xe(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=n.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Pu(e)&&bt(t)?!1:e in n}const zi=n=>{const e=n.props["onUpdate:modelValue"]||!1;return ze(e)?t=>Co(e,t):e};function Ig(n){n.target.composing=!0}function Lu(n){const e=n.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const bn=Symbol("_assign");function Du(n,e,t){return e&&(n=n.trim()),t&&(n=ta(n)),n}const Fi={created(n,{modifiers:{lazy:e,trim:t,number:i}},r){n[bn]=zi(r);const s=i||r.props&&r.props.type==="number";ci(n,e?"change":"input",o=>{o.target.composing||n[bn](Du(n.value,t,s))}),(t||s)&&ci(n,"change",()=>{n.value=Du(n.value,t,s)}),e||(ci(n,"compositionstart",Ig),ci(n,"compositionend",Lu),ci(n,"change",Lu))},mounted(n,{value:e}){n.value=e??""},beforeUpdate(n,{value:e,oldValue:t,modifiers:{lazy:i,trim:r,number:s}},o){if(n[bn]=zi(o),n.composing)return;const a=(s||n.type==="number")&&!/^0\d/.test(n.value)?ta(n.value):n.value,l=e??"";a!==l&&(document.activeElement===n&&n.type!=="range"&&(i&&e===t||r&&n.value.trim()===l)||(n.value=l))}},Ug={deep:!0,created(n,e,t){n[bn]=zi(t),ci(n,"change",()=>{const i=n._modelValue,r=Yr(n),s=n.checked,o=n[bn];if(ze(i)){const a=hc(i,r),l=a!==-1;if(s&&!l)o(i.concat(r));else if(!s&&l){const u=[...i];u.splice(a,1),o(u)}}else if(ns(i)){const a=new Set(i);s?a.add(r):a.delete(r),o(a)}else o(ah(n,s))})},mounted:Iu,beforeUpdate(n,e,t){n[bn]=zi(t),Iu(n,e,t)}};function Iu(n,{value:e,oldValue:t},i){n._modelValue=e;let r;if(ze(e))r=hc(e,i.props.value)>-1;else if(ns(e))r=e.has(i.props.value);else{if(e===t)return;r=pr(e,ah(n,!0))}n.checked!==r&&(n.checked=r)}const Ng={created(n,{value:e},t){n.checked=pr(e,t.props.value),n[bn]=zi(t),ci(n,"change",()=>{n[bn](Yr(n))})},beforeUpdate(n,{value:e,oldValue:t},i){n[bn]=zi(i),e!==t&&(n.checked=pr(e,i.props.value))}},xl={deep:!0,created(n,{value:e,modifiers:{number:t}},i){const r=ns(e);ci(n,"change",()=>{const s=Array.prototype.filter.call(n.options,o=>o.selected).map(o=>t?ta(Yr(o)):Yr(o));n[bn](n.multiple?r?new Set(s):s:s[0]),n._assigning=!0,yc(()=>{n._assigning=!1})}),n[bn]=zi(i)},mounted(n,{value:e}){Uu(n,e)},beforeUpdate(n,e,t){n[bn]=zi(t)},updated(n,{value:e}){n._assigning||Uu(n,e)}};function Uu(n,e){const t=n.multiple,i=ze(e);if(!(t&&!i&&!ns(e))){for(let r=0,s=n.options.length;r<s;r++){const o=n.options[r],a=Yr(o);if(t)if(i){const l=typeof a;l==="string"||l==="number"?o.selected=e.some(u=>String(u)===String(a)):o.selected=hc(e,a)>-1}else o.selected=e.has(a);else if(pr(Yr(o),e)){n.selectedIndex!==r&&(n.selectedIndex=r);return}}!t&&n.selectedIndex!==-1&&(n.selectedIndex=-1)}}function Yr(n){return"_value"in n?n._value:n.value}function ah(n,e){const t=e?"_trueValue":"_falseValue";return t in n?n[t]:e}const pT={created(n,e,t){eo(n,e,t,null,"created")},mounted(n,e,t){eo(n,e,t,null,"mounted")},beforeUpdate(n,e,t,i){eo(n,e,t,i,"beforeUpdate")},updated(n,e,t,i){eo(n,e,t,i,"updated")}};function Fg(n,e){switch(n){case"SELECT":return xl;case"TEXTAREA":return Fi;default:switch(e){case"checkbox":return Ug;case"radio":return Ng;default:return Fi}}}function eo(n,e,t,i,r){const o=Fg(n.tagName,t.props&&t.props.type)[r];o&&o(n,e,t,i)}const Og=["ctrl","shift","alt","meta"],Bg={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>Og.some(t=>n[`${t}Key`]&&!e.includes(t))},xn=(n,e)=>{const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=(r,...s)=>{for(let o=0;o<e.length;o++){const a=Bg[e[o]];if(a&&a(r,e))return}return n(r,...s)})},kg={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Io=(n,e)=>{const t=n._withKeys||(n._withKeys={}),i=e.join(".");return t[i]||(t[i]=r=>{if(!("key"in r))return;const s=Wi(r.key);if(e.some(o=>o===s||kg[o]===s))return n(r)})},zg=Dt({patchProp:Lg},dg);let Nu;function Hg(){return Nu||(Nu=Xm(zg))}const Vg=(...n)=>{const e=Hg().createApp(...n),{mount:t}=e;return e.mount=i=>{const r=Wg(i);if(!r)return;const s=e._component;!Xe(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const o=t(r,!1,Gg(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e};function Gg(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function Wg(n){return bt(n)?document.querySelector(n):n}const $g="modulepreload",Xg=function(n){return"/VueAI/"+n},Fu={},qg=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));r=Promise.allSettled(t.map(l=>{if(l=Xg(l),l in Fu)return;Fu[l]=!0;const u=l.endsWith(".css"),c=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${c}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":$g,u||(f.as="script"),f.crossOrigin="",f.href=l,a&&f.setAttribute("nonce",a),document.head.appendChild(f),u)return new Promise((d,p)=>{f.addEventListener("load",d),f.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${l}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return r.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return e().catch(s)})},Yg="/VueAI/architecture.svg",jg=["placeholder","disabled","onKeydown"],Kg=["disabled"],lh=Ct({__name:"AiComposer",props:{placeholder:{},disabled:{type:Boolean},status:{}},emits:["send"],setup(n,{emit:e}){const t=n,i=e,r=Ve("");function s(){const o=r.value.trim();!o||t.disabled||(i("send",o),r.value="")}return(o,a)=>(Q(),se("form",{class:"aivue-composer",onSubmit:xn(s,["prevent"])},[Ui(_("textarea",{"onUpdate:modelValue":a[0]||(a[0]=l=>r.value=l),placeholder:o.placeholder,disabled:o.disabled,rows:"2",onKeydown:Io(xn(s,["exact","prevent"]),["enter"])},null,40,jg),[[Fi,r.value]]),_("button",{type:"submit",disabled:o.disabled||!r.value.trim()},Pe(o.status==="running"?"Running":"Send"),9,Kg)],32))}}),Zg=["aria-label"],Jg={class:"aivue-context__track"},ch=Ct({__name:"AiContext",props:{used:{},limit:{}},setup(n){const e=n,t=Pt(()=>e.limit<=0?0:Math.max(0,Math.min(100,Math.round(e.used/e.limit*100))));return(i,r)=>(Q(),se("div",{class:"aivue-context","aria-label":`Context ${i.used} of ${i.limit}`},[r[0]||(r[0]=_("span",null,"Context",-1)),_("div",Jg,[_("div",{class:"aivue-context__fill",style:qt({width:`${t.value}%`})},null,4)]),_("span",null,Pe(i.used.toLocaleString())+" / "+Pe(i.limit.toLocaleString()),1)],8,Zg))}}),Qg={class:"aivue-approval"},e0={key:0,class:"aivue-approval__actions"},t0={key:1},uh=Ct({__name:"AiApproval",props:{title:{},detail:{},status:{}},emits:["approve","reject"],setup(n){return(e,t)=>(Q(),se("div",Qg,[t[2]||(t[2]=_("div",{class:"aivue-approval__kicker"},"Approval",-1)),_("strong",null,Pe(e.title),1),_("p",null,Pe(e.detail),1),e.status==="pending"?(Q(),se("div",e0,[_("button",{type:"button",onClick:t[0]||(t[0]=i=>e.$emit("approve"))},"Approve"),_("button",{type:"button",class:"aivue-approval__reject",onClick:t[1]||(t[1]=i=>e.$emit("reject"))},"Reject")])):(Q(),se("p",t0,Pe(e.status),1))]))}}),n0={class:"aivue-plan","aria-label":"Plan"},i0={class:"aivue-plan__label"},fh=Ct({__name:"AiPlan",props:{title:{},steps:{}},setup(n){return(e,t)=>(Q(),se("section",n0,[_("p",i0,Pe(e.title||"Plan"),1),_("ol",null,[(Q(!0),se(Se,null,mt(e.steps,i=>(Q(),se("li",{key:i.id,class:Tt(`is-${i.status}`)},[t[0]||(t[0]=_("span",{class:"aivue-plan__mark","aria-hidden":"true"},null,-1)),_("span",null,Pe(i.title),1)],2))),128))])]))}}),r0={class:"aivue-reasoning"},s0={class:"aivue-reasoning__label"},dh=Ct({__name:"AiReasoning",props:{text:{},done:{type:Boolean}},setup(n){return(e,t)=>(Q(),se("div",r0,[_("div",s0,Pe(e.done?"Reasoning":"Thinking"),1),_("p",null,Pe(e.text),1)]))}}),o0={class:"aivue-sources","aria-label":"Sources"},a0={class:"aivue-sources__list"},hh=Ct({__name:"AiSources",props:{items:{}},setup(n){return(e,t)=>(Q(),se("section",o0,[t[0]||(t[0]=_("p",{class:"aivue-sources__label"},"Sources",-1)),_("div",a0,[(Q(!0),se(Se,null,mt(e.items,i=>(Q(),Jt(Id(i.href?"a":"span"),{key:i.title,href:i.href,target:"_blank",rel:"noreferrer"},{default:yd(()=>[et(Pe(i.title),1)]),_:2},1032,["href"]))),128))])]))}}),l0={class:"aivue-suggestions",role:"list","aria-label":"Suggested prompts"},c0=["onClick"],ph=Ct({__name:"AiSuggestions",props:{items:{}},emits:["select"],setup(n){return(e,t)=>(Q(),se("div",l0,[(Q(!0),se(Se,null,mt(e.items,i=>(Q(),se("button",{key:i,type:"button",role:"listitem",onClick:r=>e.$emit("select",i)},Pe(i),9,c0))),128))]))}}),u0={class:"aivue-tool"},f0={class:"aivue-tool__name"},d0={key:0,class:"aivue-tool__args"},h0={key:1,class:"aivue-tool__result"},mh=Ct({__name:"AiToolCall",props:{name:{},status:{},argsText:{},result:{}},setup(n){const e=n,t=Pt(()=>{if(e.result===void 0)return"";if(Array.isArray(e.result))return`${e.result.length} rows`;const i=typeof e.result=="string"?e.result:JSON.stringify(e.result);return i.length>160?`${i.slice(0,160)}…`:i});return(i,r)=>(Q(),se("div",u0,[_("div",f0,Pe(i.name),1),_("div",{class:Tt(["aivue-tool__status",`aivue-tool__status--${i.status}`])},Pe(i.status),3),i.argsText?(Q(),se("div",d0,Pe(i.argsText),1)):fn("",!0),t.value?(Q(),se("div",h0,Pe(t.value),1)):fn("",!0)]))}}),p0={class:"aivue-message__role"},m0={key:0,class:"aivue-message__text"},g0=Ct({__name:"AiMessage",props:{message:{},components:{}},emits:["approve","reject","suggest"],setup(n){return(e,t)=>(Q(),se("article",{class:Tt(["aivue-message",`aivue-message--${e.message.role}`])},[_("div",p0,Pe(e.message.role==="user"?"You":"Agent"),1),(Q(!0),se(Se,null,mt(e.message.parts,(i,r)=>{var s,o;return Q(),se(Se,{key:r},[i.type==="text"?(Q(),se("p",m0,Pe(i.text),1)):i.type==="reasoning"?(Q(),Jt(dh,{key:1,text:i.text,done:i.done},null,8,["text","done"])):i.type==="tool"?(Q(),Jt(mh,{key:2,name:i.name,status:i.status,"args-text":i.argsText,result:i.result},null,8,["name","status","args-text","result"])):i.type==="approval"?(Q(),Jt(uh,{key:3,title:i.title,detail:i.detail,status:i.status,onApprove:a=>e.$emit("approve",i.id),onReject:a=>e.$emit("reject",i.id)},null,8,["title","detail","status","onApprove","onReject"])):i.type==="ui"&&(s=e.components)!=null&&s[i.name]?(Q(),Jt(Id((o=e.components)==null?void 0:o[i.name]),eh({key:4,ref_for:!0},i.props),null,16)):i.type==="sources"?(Q(),Jt(hh,{key:5,items:i.items},null,8,["items"])):i.type==="plan"?(Q(),Jt(fh,{key:6,title:i.title,steps:i.steps},null,8,["title","steps"])):i.type==="suggestions"?(Q(),Jt(ph,{key:7,items:i.items,onSelect:t[0]||(t[0]=a=>e.$emit("suggest",a))},null,8,["items"])):fn("",!0)],64)}),128))],2))}}),v0={class:"aivue-thread",role:"log","aria-live":"polite"},_0={key:0,class:"aivue-message__text"},x0=Ct({__name:"AiThread",props:{messages:{},components:{}},emits:["approve","reject","suggest"],setup(n){return(e,t)=>(Q(),se("div",v0,[(Q(!0),se(Se,null,mt(e.messages,i=>(Q(),Jt(g0,{key:i.id,message:i,components:e.components,onApprove:t[0]||(t[0]=r=>e.$emit("approve",r)),onReject:t[1]||(t[1]=r=>e.$emit("reject",r)),onSuggest:t[2]||(t[2]=r=>e.$emit("suggest",r))},null,8,["message","components"]))),128)),e.messages.length?fn("",!0):(Q(),se("p",_0,"Ask the agent to work on this page."))]))}}),M0={class:"aivue-agent"},y0=Ct({__name:"AiAgent",props:{messages:{},status:{},components:{},placeholder:{},disabled:{type:Boolean},context:{}},emits:["send","approve","reject","suggest"],setup(n){return(e,t)=>(Q(),se("section",M0,[e.context?(Q(),Jt(ch,{key:0,used:e.context.used,limit:e.context.limit},null,8,["used","limit"])):fn("",!0),Be(x0,{messages:e.messages,components:e.components,onApprove:t[0]||(t[0]=i=>e.$emit("approve",i)),onReject:t[1]||(t[1]=i=>e.$emit("reject",i)),onSuggest:t[2]||(t[2]=i=>e.$emit("suggest",i))},null,8,["messages","components"]),Be(lh,{placeholder:e.placeholder,disabled:e.disabled||e.status==="running"||e.status==="awaiting-approval",status:e.status,onSend:t[3]||(t[3]=i=>e.$emit("send",i))},null,8,["placeholder","disabled","status"])]))}});function Ou(){return{status:"idle",messages:[],sharedState:{},seq:1}}function gh(n,e){return{id:`${e}_${n.seq}`,state:{...n,seq:n.seq+1}}}function Rc(n,e){return{...n,messages:e}}function S0(n){const e=n.messages.slice(),t=e[e.length-1];if(t&&t.role==="assistant")return{state:n,index:e.length-1};const i=gh(n,"m");return e.push({id:i.id,role:"assistant",parts:[],createdAt:Date.now()}),{state:Rc(i.state,e),index:e.length-1}}function pn(n,e){const t=S0(n),i=t.state.messages.slice(),r=i[t.index];return i[t.index]={...r,parts:e(r.parts)},Rc(t.state,i)}function Bu(n){const e=n.trim();if(e)try{const t=JSON.parse(e);if(t&&typeof t=="object"&&!Array.isArray(t))return t}catch{return}}function ku(n,e,t){return n.map(i=>i.type==="tool"&&i.id===e?t(i):i)}function E0(n,e){switch(e.type){case"RUN_STARTED":{const t={...n,status:"running",error:void 0},i=gh(t,"m");return Rc(i.state,[...t.messages,{id:i.id,role:"assistant",parts:[],createdAt:Date.now()}])}case"TEXT_MESSAGE_CONTENT":return pn({...n,status:n.status==="idle"?"running":n.status},t=>{const i=t[t.length-1];if(i&&i.type==="text"){const r={type:"text",text:i.text+e.delta};return[...t.slice(0,-1),r]}return[...t,{type:"text",text:e.delta}]});case"REASONING_MESSAGE_CONTENT":return pn(n,t=>{const i=[...t].reverse().find(r=>r.type==="reasoning"&&!r.done);return!i||i.type!=="reasoning"?[...t,{type:"reasoning",text:e.delta,done:!1}]:t.map(r=>r===i?{...i,text:i.text+e.delta}:r)});case"REASONING_END":return pn(n,t=>t.map(i=>i.type==="reasoning"&&!i.done?{...i,done:!0}:i));case"TOOL_CALL_START":return pn({...n,status:"running"},t=>[...t,{type:"tool",id:e.id,name:e.name,argsText:"",status:"running"}]);case"TOOL_CALL_ARGS":return pn(n,t=>ku(t,e.id,i=>{const r=i.argsText+e.delta;return{...i,argsText:r,args:Bu(r)??i.args}}));case"TOOL_CALL_END":return pn(n,t=>ku(t,e.id,i=>({...i,status:"done",args:Bu(i.argsText)??i.args,result:e.result!==void 0?e.result:i.result})));case"APPROVAL_REQUEST":return{...pn(n,t=>[...t,{type:"approval",id:e.id,title:e.title,detail:e.detail,status:"pending"}]),status:"awaiting-approval"};case"UI":return pn(n,t=>[...t,{type:"ui",name:e.name,props:e.props??{}}]);case"SOURCES":return pn(n,t=>[...t.filter(i=>i.type!=="sources"),{type:"sources",items:e.items}]);case"PLAN":return pn(n,t=>[...t.filter(i=>i.type!=="plan"),{type:"plan",title:e.title,steps:e.steps}]);case"PLAN_STEP":return pn(n,t=>t.map(i=>i.type!=="plan"?i:{...i,steps:i.steps.map(r=>r.id===e.id?{...r,status:e.status}:r)}));case"SUGGESTIONS":return pn(n,t=>[...t.filter(i=>i.type!=="suggestions"),{type:"suggestions",items:e.items}]);case"STATE_SNAPSHOT":return{...n,sharedState:{...e.snapshot}};case"STATE_DELTA":return{...n,sharedState:{...n.sharedState,...e.delta}};case"RUN_ERROR":return{...n,status:"error",error:e.message};case"RUN_FINISHED":{const t=n.messages.some(i=>i.parts.some(r=>r.type==="approval"&&r.status==="pending"));return{...n,status:t||n.status==="awaiting-approval"?"awaiting-approval":"complete"}}default:return n}}function b0(n,e){return{message:{id:`u_${e}`,role:"user",parts:[{type:"text",text:n}],createdAt:Date.now()},seq:e+1}}function T0(n,e,t,i,r){return{status:n,messages:e,sharedState:t,error:i??void 0,seq:r}}function A0(){const n=Ou(),e=Ve(n.messages),t=Ve(n.status),i=Ve(null),r=Ve({}),s=Ve(n.seq),o=new Map;let a=!1,l=0;function u(x){e.value=x.messages,t.value=x.status,i.value=x.error??null,r.value=x.sharedState,s.value=x.seq}function c(){return T0(t.value,e.value,r.value,i.value,s.value)}function f(x,g){const D=x.messages.map(R=>{let N=!1;const T=R.parts.map(E=>{if(E.type!=="tool"||E.id!==g||E.result!==void 0)return E;const U=o.get(E.name);if(!U)return E;N=!0;try{const k=U(E.args??{});return{...E,result:k,status:"done"}}catch(k){const q=k instanceof Error?k.message:"Tool failed";return{...E,status:"error",result:q}}});return N?{...R,parts:T}:R}),C=D.some(R=>R.parts.some(N=>N.type==="tool"&&N.id===g&&N.status==="error"));return{...x,messages:D,status:C?"error":x.status,error:C?"Tool failed":x.error}}function d(x){let g=E0(c(),x);x.type==="TOOL_CALL_END"&&(g=f(g,x.id)),u(g)}async function p(x,g){const D=++l;a=!1;const C=(g==null?void 0:g.paceMs)??0;for(const R of x){if(a||D!==l)return;d(R),C>0&&await new Promise(N=>setTimeout(N,C))}}function v(x){const g=x.trim();if(!g)return;const D=b0(g,s.value);e.value=[...e.value,D.message],s.value=D.seq}function M(x,g){o.set(x,g)}function m(x,g){e.value=e.value.map(D=>({...D,parts:D.parts.map(C=>C.type==="approval"&&C.id===x?{...C,status:g}:C)})),t.value=g==="approved"?"running":"complete"}function h(){l+=1,a=!0;const x=Ou();u(x),i.value=null}function b(){a=!0,l+=1,t.value==="running"&&(t.value="complete")}return{messages:e,status:t,error:i,sharedState:r,apply:d,play:p,addUserMessage:v,registerTool:M,resolveApproval:m,reset:h,stop:b}}const w0=y0,C0=uh,R0=lh,P0=ch,L0=fh,D0=dh,I0=hh,U0=ph,N0=mh,F0={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function zu(n){return n.replace(/[&<>"']/g,e=>F0[e]||e)}function Ki(n){let e=zu(n);return e=e.replace(/`([^`]+)`/g,"<code>$1</code>"),e=e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),e=e.replace(/(^|[^*])\*([^*]+)\*/g,"$1<em>$2</em>"),e=e.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(t,i,r)=>{const s=/^(https?:|mailto:|\/|#)/.test(r)?r:"";return s?`<a href="${zu(s)}" target="_blank" rel="noreferrer">${i}</a>`:t}),e}function O0(n){const e=(n||"").replace(/\r\n/g,`
`).split(`
`),t=[];let i=0;for(;i<e.length;){const r=e[i];if(r.startsWith("```")){const a=r.slice(3).trim(),l=[];i+=1;let u=!1;for(;i<e.length;){if(e[i].startsWith("```")){u=!0,i+=1;break}l.push(e[i]),i+=1}t.push({type:"code",lang:a,text:l.join(`
`),pending:!u});continue}if(!r.trim()){i+=1;continue}const s=/^(#{1,3})\s+(.*)$/.exec(r);if(s){t.push({type:"heading",level:s[1].length,text:s[2]}),i+=1;continue}if(r.startsWith("> ")){const a=[];for(;i<e.length&&e[i].startsWith("> ");)a.push(e[i].slice(2)),i+=1;t.push({type:"quote",text:a.join(" ")});continue}if(/^[-*]\s+/.test(r)){const a=[];for(;i<e.length&&/^[-*]\s+/.test(e[i]);)a.push(e[i].replace(/^[-*]\s+/,"")),i+=1;t.push({type:"list",ordered:!1,items:a});continue}if(/^\d+\.\s+/.test(r)){const a=[];for(;i<e.length&&/^\d+\.\s+/.test(e[i]);)a.push(e[i].replace(/^\d+\.\s+/,"")),i+=1;t.push({type:"list",ordered:!0,items:a});continue}const o=[];for(;i<e.length&&e[i].trim()&&!e[i].startsWith("```")&&!/^(#{1,3})\s+/.test(e[i])&&!e[i].startsWith("> ")&&!/^[-*]\s+/.test(e[i])&&!/^\d+\.\s+/.test(e[i]);)o.push(e[i]),i+=1;t.push({type:"paragraph",text:o.join(" ")})}return t}const B0={class:"aivue-md"},k0=["innerHTML"],z0=["innerHTML"],H0=["innerHTML"],V0=["innerHTML"],G0={key:5},W0=["innerHTML"],$0={key:6},X0=["innerHTML"],q0=["innerHTML"],Y0=Ct({__name:"AiStreamMarkdown",props:{source:{}},setup(n){const e=n,t=Pt(()=>O0(e.source||""));return(i,r)=>(Q(),se("div",B0,[(Q(!0),se(Se,null,mt(t.value,(s,o)=>(Q(),se(Se,{key:o},[s.type==="heading"&&s.level===1?(Q(),se("h1",{key:0,innerHTML:Qe(Ki)(s.text)},null,8,k0)):s.type==="heading"&&s.level===2?(Q(),se("h2",{key:1,innerHTML:Qe(Ki)(s.text)},null,8,z0)):s.type==="heading"?(Q(),se("h3",{key:2,innerHTML:Qe(Ki)(s.text)},null,8,H0)):s.type==="code"?(Q(),se("pre",{key:3,class:Tt({"aivue-md__pending":s.pending})},[_("code",null,Pe(s.text),1)],2)):s.type==="quote"?(Q(),se("blockquote",{key:4,innerHTML:Qe(Ki)(s.text)},null,8,V0)):s.type==="list"&&!s.ordered?(Q(),se("ul",G0,[(Q(!0),se(Se,null,mt(s.items,(a,l)=>(Q(),se("li",{key:l,innerHTML:Qe(Ki)(a)},null,8,W0))),128))])):s.type==="list"?(Q(),se("ol",$0,[(Q(!0),se(Se,null,mt(s.items,(a,l)=>(Q(),se("li",{key:l,innerHTML:Qe(Ki)(a)},null,8,X0))),128))])):s.type==="paragraph"?(Q(),se("p",{key:7,innerHTML:Qe(Ki)(s.text)},null,8,q0)):fn("",!0)],64))),128))]))}}),vh=Y0;function jr(n,e){return n.split(/(\s+)/).filter(Boolean).map(t=>({type:e,delta:t}))}function j0(n){const e=[];for(let i=28;i<n.length;i+=28)e.push({type:"STATE_DELTA",delta:{artifact:n.slice(0,i)}});return e.push({type:"STATE_DELTA",delta:{artifact:n}}),e}const _h=`## Payment reminder

Northwind — invoice **1042** for $1,840 was due on 12 Oct.

- Ask for a payment date this week
- Mention that invoice **1056** for Aster is also open
- Keep the note short enough to send as-is

> Prepared from the invoice table on this page.`;function K0(){return[{type:"RUN_STARTED"},{type:"PLAN",title:"Find overdue invoices",steps:[{id:"read",title:"Read the ledger on this page",status:"active"},{id:"filter",title:"Filter the overdue rows",status:"pending"},{id:"answer",title:"Answer with the two invoices",status:"pending"}]},...jr("The page has four invoices. I only need the ones whose due date has passed and whose balance is still open.","REASONING_MESSAGE_CONTENT"),{type:"REASONING_END"},{type:"TOOL_CALL_START",id:"filter-1",name:"filter_invoices"},{type:"TOOL_CALL_ARGS",id:"filter-1",delta:'{"status":"overdue"}'},{type:"TOOL_CALL_END",id:"filter-1"},{type:"PLAN_STEP",id:"read",status:"done"},{type:"PLAN_STEP",id:"filter",status:"done"},{type:"PLAN_STEP",id:"answer",status:"active"},{type:"STATE_DELTA",delta:{filter:"overdue"}},...jr("Two invoices are overdue: 1042 for Northwind and 1056 for Aster.","TEXT_MESSAGE_CONTENT"),{type:"UI",name:"InvoiceChip",props:{id:"1042",client:"Northwind",amount:"$1,840"}},{type:"PLAN_STEP",id:"answer",status:"done"},{type:"SOURCES",items:[{title:"Invoice ledger",href:"#agent"},{title:"Page state"}]},{type:"SUGGESTIONS",items:["Draft a reminder","Refund invoice 1042"]},{type:"RUN_FINISHED"}]}function Z0(){return[{type:"RUN_STARTED"},...jr("I will write the reminder into the artifact beside the table, using only the rows that are already on the page.","REASONING_MESSAGE_CONTENT"),{type:"REASONING_END"},{type:"TOOL_CALL_START",id:"draft-1",name:"draft_reminder"},{type:"TOOL_CALL_ARGS",id:"draft-1",delta:'{"tone":"direct"}'},...j0(_h),{type:"TOOL_CALL_END",id:"draft-1"},...jr("The reminder is in the artifact. Nothing has been sent.","TEXT_MESSAGE_CONTENT"),{type:"RUN_FINISHED"}]}function J0(){return[{type:"RUN_STARTED"},...jr("A refund moves money. I will stop and ask before changing invoice 1042.","REASONING_MESSAGE_CONTENT"),{type:"REASONING_END"},{type:"APPROVAL_REQUEST",id:"refund-1042",title:"Refund invoice 1042",detail:"Return $1,840 to Northwind. The invoice will be marked refunded."},{type:"RUN_FINISHED"}]}function Q0(){return[{type:"RUN_STARTED"},{type:"TOOL_CALL_START",id:"refund-tool",name:"mark_refunded"},{type:"TOOL_CALL_ARGS",id:"refund-tool",delta:'{"id":"1042"}'},{type:"TOOL_CALL_END",id:"refund-tool"},{type:"STATE_DELTA",delta:{filter:"refunded"}},...jr("Invoice 1042 is marked refunded. The table is showing that row.","TEXT_MESSAGE_CONTENT"),{type:"RUN_FINISHED"}]}const ev={class:"stage"},tv={class:"stage-copy"},nv={class:"prompt-row"},iv={class:"stage-grid"},rv={class:"panel thread-panel"},sv={class:"panel page-panel"},ov={class:"panel-head"},av={class:"filter-pill"},lv={class:"ledger"},cv={class:"artifact"},uv={key:1,class:"empty-artifact"},fv=Ct({__name:"AgentStage",setup(n){const e=Ve([{id:"1042",client:"Northwind",amount:1840,status:"overdue",due:"12 Oct"},{id:"1048",client:"Helios Lab",amount:920,status:"open",due:"2 Nov"},{id:"1051",client:"Campo",amount:2400,status:"paid",due:"1 Oct"},{id:"1056",client:"Aster",amount:610,status:"overdue",due:"18 Oct"}]),t=Ve("all"),i=Ve(""),{messages:r,status:s,sharedState:o,addUserMessage:a,play:l,registerTool:u,resolveApproval:c,reset:f}=A0(),p={InvoiceChip:Ct({name:"InvoiceChip",props:{id:{type:String,required:!0},client:{type:String,required:!0},amount:{type:String,required:!0}},setup(x){return()=>vs("div",{class:"invoice-chip"},[vs("span",x.id),vs("strong",x.client),vs("em",x.amount)])}})};u("filter_invoices",x=>{const g=String(x.status||"all");return t.value=g,e.value.filter(D=>g==="all"||D.status===g)}),u("draft_reminder",()=>(i.value=_h,{drafted:!0})),u("mark_refunded",x=>{const g=String(x.id||"");return e.value=e.value.map(D=>D.id===g?{...D,status:"refunded"}:D),t.value="refunded",{id:g,status:"refunded"}}),En(()=>o.value.filter,x=>{typeof x=="string"&&(t.value=x)}),En(()=>o.value.artifact,x=>{typeof x=="string"&&(i.value=x)});const v=Pt(()=>r.value.reduce((x,g)=>x+g.parts.reduce((D,C)=>C.type==="text"||C.type==="reasoning"?D+C.text.length:C.type==="tool"?D+C.argsText.length:D+24,0),0)),M=Pt(()=>t.value==="all"?e.value:e.value.filter(x=>x.status===t.value));async function m(x){if(s.value==="running")return;const g=x.toLowerCase();if(r.value.length>8&&f(),a(x),g.includes("refund")){await l(J0(),{paceMs:18});return}if(g.includes("draft")||g.includes("remind")){await l(Z0(),{paceMs:14});return}await l(K0(),{paceMs:14})}async function h(x){c(x,"approved"),await l(Q0(),{paceMs:16})}function b(x){c(x,"rejected")}return(x,g)=>(Q(),se("div",ev,[_("div",tv,[g[3]||(g[3]=_("p",{class:"kicker"},[_("span",null,"[ 006 ]"),et(" Page copilot")],-1)),g[4]||(g[4]=_("h2",null,"It works on the screen you are looking at.",-1)),g[5]||(g[5]=_("p",{class:"lede"},"Ask for the overdue invoices, a reminder, or a refund. The agent filters the table, writes the artifact, and stops when money would move.",-1)),_("div",nv,[_("button",{type:"button",onClick:g[0]||(g[0]=D=>m("Which invoices are overdue?"))},"Overdue invoices"),_("button",{type:"button",onClick:g[1]||(g[1]=D=>m("Draft a reminder"))},"Draft a reminder"),_("button",{type:"button",onClick:g[2]||(g[2]=D=>m("Refund invoice 1042"))},"Refund 1042")])]),_("div",iv,[_("div",rv,[g[6]||(g[6]=_("div",{class:"panel-label"},"Agent",-1)),Be(Qe(w0),{messages:Qe(r),status:Qe(s),components:p,context:{used:v.value,limit:8e3},placeholder:"Ask about this page",onSend:m,onSuggest:m,onApprove:h,onReject:b},null,8,["messages","status","context"])]),_("div",sv,[_("div",ov,[g[7]||(g[7]=_("div",{class:"panel-label"},"This page",-1)),_("span",av,Pe(t.value),1)]),_("table",lv,[g[8]||(g[8]=_("thead",null,[_("tr",null,[_("th",null,"Invoice"),_("th",null,"Client"),_("th",null,"Due"),_("th",null,"Amount")])],-1)),_("tbody",null,[(Q(!0),se(Se,null,mt(M.value,D=>(Q(),se("tr",{key:D.id},[_("td",null,Pe(D.id),1),_("td",null,Pe(D.client),1),_("td",null,Pe(D.due),1),_("td",null,"$"+Pe(D.amount.toLocaleString()),1)]))),128))])]),_("div",cv,[g[9]||(g[9]=_("div",{class:"panel-label"},"Artifact",-1)),i.value?(Q(),Jt(Qe(vh),{key:0,source:i.value},null,8,["source"])):(Q(),se("p",uv,"The draft will land here."))])])])]))}}),dv={class:"icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},hv={key:1,d:"M4 7h16M4 12h10M4 17h13"},pv={key:4,d:"M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6A2.5 2.5 0 0 1 16.5 15H10l-4 3.5V15.2A2.5 2.5 0 0 1 5 12.5z"},mv={key:27,d:"M5 6h14v9H9l-4 3z"},gv={key:29,d:"M14.5 5.5a3.5 3.5 0 0 0-4.8 4.8L4 16.2 7.8 20l5.9-5.7a3.5 3.5 0 0 0 4.8-4.8l-2.2 2.2-2.6-2.6z"},vv={key:34,d:"M9 19c-4 1.2-4-2-6-2m12 4v-3.2a2.7 2.7 0 0 0-.8-2.1c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C6.7 2 5.7 2.3 5.7 2.3a4.3 4.3 0 0 0-.1 3.2 4.6 4.6 0 0 0-1.3 3.2c0 4.6 2.8 5.6 5.5 6a2.7 2.7 0 0 0-.8 2.1V21"},_v={key:35,d:"M12 3l1.6 4.8L18.5 9.5 13.6 11 12 15.8 10.4 11 5.5 9.5l4.9-1.7z"},Lt=Ct({__name:"Icon",props:{name:{}},setup(n){return(e,t)=>(Q(),se("svg",dv,[n.name==="orbit"?(Q(),se(Se,{key:0},[t[0]||(t[0]=_("circle",{cx:"12",cy:"12",r:"1.7",fill:"currentColor",stroke:"none"},null,-1)),t[1]||(t[1]=_("ellipse",{cx:"12",cy:"12",rx:"9",ry:"3.6",transform:"rotate(-32 12 12)"},null,-1)),t[2]||(t[2]=_("ellipse",{cx:"12",cy:"12",rx:"9",ry:"3.6",transform:"rotate(58 12 12)"},null,-1))],64)):n.name==="lines"?(Q(),se("path",hv)):n.name==="terminal"?(Q(),se(Se,{key:2},[t[3]||(t[3]=_("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"},null,-1)),t[4]||(t[4]=_("path",{d:"M7 9l3 3-3 3M12 15h5"},null,-1))],64)):n.name==="hex"?(Q(),se(Se,{key:3},[t[5]||(t[5]=_("path",{d:"M12 3l7 4v10l-7 4-7-4V7z"},null,-1)),t[6]||(t[6]=_("path",{d:"M12 8v8M9 10.5l6 3M15 10.5l-6 3"},null,-1))],64)):n.name==="chat"?(Q(),se("path",pv)):n.name==="database"?(Q(),se(Se,{key:5},[t[7]||(t[7]=_("ellipse",{cx:"12",cy:"6",rx:"7",ry:"3"},null,-1)),t[8]||(t[8]=_("path",{d:"M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"},null,-1))],64)):n.name==="cpu"?(Q(),se(Se,{key:6},[t[9]||(t[9]=_("rect",{x:"7",y:"7",width:"10",height:"10",rx:"2"},null,-1)),t[10]||(t[10]=_("path",{d:"M9 3v4M12 3v4M15 3v4M9 17v4M12 17v4M15 17v4M3 9h4M3 12h4M3 15h4M17 9h4M17 12h4M17 15h4"},null,-1))],64)):n.name==="nodes"?(Q(),se(Se,{key:7},[t[11]||(t[11]=_("circle",{cx:"6",cy:"7",r:"2"},null,-1)),t[12]||(t[12]=_("circle",{cx:"18",cy:"7",r:"2"},null,-1)),t[13]||(t[13]=_("circle",{cx:"12",cy:"17",r:"2"},null,-1)),t[14]||(t[14]=_("path",{d:"M8 8.2l3 7M16 8.2l-3 7"},null,-1))],64)):n.name==="pen"?(Q(),se(Se,{key:8},[t[15]||(t[15]=_("path",{d:"M4 20l4.2-1.1L19 8.1a2 2 0 0 0-2.8-2.8L5.4 16.1z"},null,-1)),t[16]||(t[16]=_("path",{d:"M14.5 6.5l3 3"},null,-1))],64)):n.name==="list"?(Q(),se(Se,{key:9},[t[17]||(t[17]=_("path",{d:"M8 7h11M8 12h11M8 17h11"},null,-1)),t[18]||(t[18]=_("circle",{cx:"4.5",cy:"7",r:".8",fill:"currentColor",stroke:"none"},null,-1)),t[19]||(t[19]=_("circle",{cx:"4.5",cy:"12",r:".8",fill:"currentColor",stroke:"none"},null,-1)),t[20]||(t[20]=_("circle",{cx:"4.5",cy:"17",r:".8",fill:"currentColor",stroke:"none"},null,-1))],64)):n.name==="translate"?(Q(),se(Se,{key:10},[t[21]||(t[21]=_("path",{d:"M4 6h8M8 6c0 6-3 8-5 9M8 6c1 4 3.5 6.5 6 8"},null,-1)),t[22]||(t[22]=_("path",{d:"M13 14l2.2 5L18 14M14.2 17.2h3.2"},null,-1))],64)):n.name==="shield"?(Q(),se(Se,{key:11},[t[23]||(t[23]=_("path",{d:"M12 3l7 3v6c0 4.2-2.8 7.2-7 9-4.2-1.8-7-4.8-7-9V6z"},null,-1)),t[24]||(t[24]=_("path",{d:"M9 12l2 2 4-4"},null,-1))],64)):n.name==="table"?(Q(),se(Se,{key:12},[t[25]||(t[25]=_("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"},null,-1)),t[26]||(t[26]=_("path",{d:"M3 10h18M9 10v9M15 10v9"},null,-1))],64)):n.name==="chart"?(Q(),se(Se,{key:13},[t[27]||(t[27]=_("path",{d:"M4 19V5M4 19h16"},null,-1)),t[28]||(t[28]=_("path",{d:"M8 15v-3M12 15V8M16 15v-5"},null,-1))],64)):n.name==="tree"?(Q(),se(Se,{key:14},[t[29]||(t[29]=_("circle",{cx:"12",cy:"5",r:"2"},null,-1)),t[30]||(t[30]=_("circle",{cx:"6",cy:"18",r:"2"},null,-1)),t[31]||(t[31]=_("circle",{cx:"18",cy:"18",r:"2"},null,-1)),t[32]||(t[32]=_("path",{d:"M12 7v4M12 11H6.8L6 16M12 11h5.2L18 16"},null,-1))],64)):n.name==="doc"?(Q(),se(Se,{key:15},[t[33]||(t[33]=_("path",{d:"M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"},null,-1)),t[34]||(t[34]=_("path",{d:"M14 3v5h5M9 13h6M9 17h4"},null,-1))],64)):n.name==="image"?(Q(),se(Se,{key:16},[t[35]||(t[35]=_("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"},null,-1)),t[36]||(t[36]=_("circle",{cx:"9",cy:"10",r:"1.4"},null,-1)),t[37]||(t[37]=_("path",{d:"M3 16l5-4 4 3 3-2 6 4"},null,-1))],64)):n.name==="form"?(Q(),se(Se,{key:17},[t[38]||(t[38]=_("rect",{x:"4",y:"3",width:"16",height:"18",rx:"2"},null,-1)),t[39]||(t[39]=_("path",{d:"M8 8h8M8 12h8M8 16h5"},null,-1))],64)):n.name==="check"?(Q(),se(Se,{key:18},[t[40]||(t[40]=_("rect",{x:"4",y:"4",width:"16",height:"16",rx:"3"},null,-1)),t[41]||(t[41]=_("path",{d:"M8 12.5l2.5 2.5L16 9"},null,-1))],64)):n.name==="suggest"?(Q(),se(Se,{key:19},[t[42]||(t[42]=_("path",{d:"M5 8h14M5 12h9M5 16h6"},null,-1)),t[43]||(t[43]=_("path",{d:"M17 13l1.2 2.4L21 17l-2.8 1.2L17 21l-1.2-2.8L13 17l2.8-1.6z"},null,-1))],64)):n.name==="cursor"?(Q(),se(Se,{key:20},[t[44]||(t[44]=_("path",{d:"M5 5h14M8 5v3M5 11h8"},null,-1)),t[45]||(t[45]=_("path",{d:"M15 11v6M15 14h4"},null,-1))],64)):n.name==="mic"?(Q(),se(Se,{key:21},[t[46]||(t[46]=_("rect",{x:"9",y:"3",width:"6",height:"11",rx:"3"},null,-1)),t[47]||(t[47]=_("path",{d:"M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"},null,-1))],64)):n.name==="bell"?(Q(),se(Se,{key:22},[t[48]||(t[48]=_("path",{d:"M6 16V11a6 6 0 1 1 12 0v5l1.5 2H4.5z"},null,-1)),t[49]||(t[49]=_("path",{d:"M10 19a2 2 0 0 0 4 0"},null,-1))],64)):n.name==="face"?(Q(),se(Se,{key:23},[t[50]||(t[50]=_("circle",{cx:"12",cy:"12",r:"8"},null,-1)),t[51]||(t[51]=_("path",{d:"M9 10h.01M15 10h.01M8.5 14.5c1 .9 2.2 1.4 3.5 1.4s2.5-.5 3.5-1.4"},null,-1))],64)):n.name==="spin"?(Q(),se(Se,{key:24},[t[52]||(t[52]=_("path",{d:"M20 12a8 8 0 1 1-2.2-5.5"},null,-1)),t[53]||(t[53]=_("path",{d:"M20 4v5h-5"},null,-1))],64)):n.name==="cube"?(Q(),se(Se,{key:25},[t[54]||(t[54]=_("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9z"},null,-1)),t[55]||(t[55]=_("path",{d:"M12 12l8-4.5M12 12v9M12 12L4 7.5"},null,-1))],64)):n.name==="thread"?(Q(),se(Se,{key:26},[t[56]||(t[56]=_("path",{d:"M7 7h10M7 12h7M7 17h5"},null,-1)),t[57]||(t[57]=_("circle",{cx:"5",cy:"7",r:".7",fill:"currentColor",stroke:"none"},null,-1)),t[58]||(t[58]=_("circle",{cx:"5",cy:"12",r:".7",fill:"currentColor",stroke:"none"},null,-1)),t[59]||(t[59]=_("circle",{cx:"5",cy:"17",r:".7",fill:"currentColor",stroke:"none"},null,-1))],64)):n.name==="message"?(Q(),se("path",mv)):n.name==="reason"?(Q(),se(Se,{key:28},[t[60]||(t[60]=_("circle",{cx:"12",cy:"12",r:"8"},null,-1)),t[61]||(t[61]=_("path",{d:"M12 8v4l2.5 2"},null,-1))],64)):n.name==="tool"?(Q(),se("path",gv)):n.name==="approval"?(Q(),se(Se,{key:30},[t[62]||(t[62]=_("path",{d:"M12 3l7 3v6c0 4-2.7 6.8-7 8.5C7.7 18.8 5 16 5 12V6z"},null,-1)),t[63]||(t[63]=_("path",{d:"M9.2 12.1l1.8 1.8 3.8-3.8"},null,-1))],64)):n.name==="composer"?(Q(),se(Se,{key:31},[t[64]||(t[64]=_("rect",{x:"3",y:"6",width:"18",height:"12",rx:"6"},null,-1)),t[65]||(t[65]=_("path",{d:"M8 12h5"},null,-1))],64)):n.name==="panel"?(Q(),se(Se,{key:32},[t[66]||(t[66]=_("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"},null,-1)),t[67]||(t[67]=_("path",{d:"M3 9h18"},null,-1))],64)):n.name==="play"?(Q(),se(Se,{key:33},[t[68]||(t[68]=_("circle",{cx:"12",cy:"12",r:"8"},null,-1)),t[69]||(t[69]=_("path",{d:"M10 9.5v5l4.5-2.5z"},null,-1))],64)):n.name==="github"?(Q(),se("path",vv)):(Q(),se("path",_v))]))}}),xv={class:"gallery"},Mv={class:"control"},yv={class:"control"},Sv={class:"control"},Ev={class:"control control--wide"},bv={class:"control"},Tv={key:0,class:"sent"},Av={class:"control"},wv={class:"control"},Cv={class:"control"},Rv={key:0,class:"sent"},Pv={class:"control"},Lv={class:"control"},Dv="A refund is a write. I should show the amount and wait, instead of calling the tool immediately.",Ca=`## Reminder

Invoice **1042** is overdue.

- Northwind owes $1,840
- Due 12 Oct

\`\`\`
status: overdue
\`\`\``,Iv=Ct({__name:"ControlGallery",emits:["library"],setup(n){const e=Ve("pending"),t=Ve(""),i=Ve(""),r=Ve("");let s=0;return sa(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){r.value=Ca;return}let a=0;s=window.setInterval(()=>{a+=2,r.value=Ca.slice(0,a),a>=Ca.length&&window.clearInterval(s)},24)}),oa(()=>window.clearInterval(s)),(o,a)=>(Q(),se("div",xv,[_("article",Mv,[_("header",null,[_("p",null,[Be(Lt,{name:"reason"}),a[5]||(a[5]=et(" 01",-1))]),a[6]||(a[6]=_("h3",null,"Reasoning",-1))]),Be(Qe(D0),{text:Dv,done:!0})]),_("article",yv,[_("header",null,[_("p",null,[Be(Lt,{name:"tool"}),a[7]||(a[7]=et(" 02",-1))]),a[8]||(a[8]=_("h3",null,"Tool call",-1))]),Be(Qe(N0),{name:"filter_invoices",status:"done","args-text":'{"status":"overdue"}',result:{count:2}})]),_("article",Sv,[_("header",null,[_("p",null,[Be(Lt,{name:"approval"}),a[9]||(a[9]=et(" 03",-1))]),a[10]||(a[10]=_("h3",null,"Approval",-1))]),Be(Qe(C0),{title:"Refund invoice 1042",detail:"Return $1,840 to Northwind.",status:e.value,onApprove:a[0]||(a[0]=l=>e.value="approved"),onReject:a[1]||(a[1]=l=>e.value="rejected")},null,8,["status"])]),_("article",Ev,[_("header",null,[_("p",null,[Be(Lt,{name:"lines"}),a[11]||(a[11]=et(" 04",-1))]),a[12]||(a[12]=_("h3",null,"Streaming Markdown",-1))]),Be(Qe(vh),{source:r.value},null,8,["source"])]),_("article",bv,[_("header",null,[_("p",null,[Be(Lt,{name:"composer"}),a[13]||(a[13]=et(" 05",-1))]),a[14]||(a[14]=_("h3",null,"Composer",-1))]),Be(Qe(R0),{placeholder:"Message the agent",onSend:a[2]||(a[2]=l=>t.value=l)}),t.value?(Q(),se("p",Tv,"Queued: "+Pe(t.value),1)):fn("",!0)]),_("article",Av,[_("header",null,[_("p",null,[Be(Lt,{name:"list"}),a[15]||(a[15]=et(" 06",-1))]),a[16]||(a[16]=_("h3",null,"Plan",-1))]),Be(Qe(L0),{title:"Find overdue invoices",steps:[{id:"read",title:"Read the ledger",status:"done"},{id:"filter",title:"Filter overdue rows",status:"active"},{id:"answer",title:"Answer on the page",status:"pending"}]})]),_("article",wv,[_("header",null,[_("p",null,[Be(Lt,{name:"doc"}),a[17]||(a[17]=et(" 07",-1))]),a[18]||(a[18]=_("h3",null,"Sources",-1))]),Be(Qe(I0),{items:[{title:"Invoice ledger",href:"#agent"},{title:"Page state"}]})]),_("article",Cv,[_("header",null,[_("p",null,[Be(Lt,{name:"suggest"}),a[19]||(a[19]=et(" 08",-1))]),a[20]||(a[20]=_("h3",null,"Suggestions",-1))]),Be(Qe(U0),{items:["Draft a reminder","Refund invoice 1042"],onSelect:a[3]||(a[3]=l=>i.value=l)}),i.value?(Q(),se("p",Rv,"Ready to send: "+Pe(i.value),1)):fn("",!0)]),_("article",Pv,[_("header",null,[_("p",null,[Be(Lt,{name:"chart"}),a[21]||(a[21]=et(" 09",-1))]),a[22]||(a[22]=_("h3",null,"Context",-1))]),Be(Qe(P0),{used:1840,limit:8e3})]),_("article",Lv,[_("header",null,[_("p",null,[Be(Lt,{name:"cpu"}),a[23]||(a[23]=et(" 10",-1))]),a[24]||(a[24]=_("h3",null,"Local runtime",-1))]),a[25]||(a[25]=_("p",{class:"local-copy"},"@aivue/browser-llm runs a model in WebGPU. The studio stays on a scripted agent so the page works with no key. Open the component library for the live local model.",-1)),_("button",{type:"button",class:"text-button",onClick:a[4]||(a[4]=l=>o.$emit("library"))},"Open the library")])]))}});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pc="170",Uv=0,Hu=1,Nv=2,xh=1,Fv=2,ri=3,Hi=0,tn=1,ui=2,Oi=0,Hr=1,Vu=2,Gu=3,Wu=4,Ov=5,ar=100,Bv=101,kv=102,zv=103,Hv=104,Vv=200,Gv=201,Wv=202,$v=203,Ml=204,yl=205,Xv=206,qv=207,Yv=208,jv=209,Kv=210,Zv=211,Jv=212,Qv=213,e_=214,Sl=0,El=1,bl=2,Kr=3,Tl=4,Al=5,wl=6,Cl=7,Mh=0,t_=1,n_=2,Bi=0,i_=1,r_=2,s_=3,o_=4,a_=5,l_=6,c_=7,yh=300,Zr=301,Jr=302,Rl=303,Pl=304,ua=306,Ll=1e3,cr=1001,Dl=1002,Nn=1003,u_=1004,to=1005,Xn=1006,Ra=1007,ur=1008,vi=1009,Sh=1010,Eh=1011,Ns=1012,Lc=1013,mr=1014,fi=1015,Hs=1016,Dc=1017,Ic=1018,Qr=1020,bh=35902,Th=1021,Ah=1022,In=1023,wh=1024,Ch=1025,Vr=1026,es=1027,Rh=1028,Uc=1029,Ph=1030,Nc=1031,Fc=1033,Uo=33776,No=33777,Fo=33778,Oo=33779,Il=35840,Ul=35841,Nl=35842,Fl=35843,Ol=36196,Bl=37492,kl=37496,zl=37808,Hl=37809,Vl=37810,Gl=37811,Wl=37812,$l=37813,Xl=37814,ql=37815,Yl=37816,jl=37817,Kl=37818,Zl=37819,Jl=37820,Ql=37821,Bo=36492,ec=36494,tc=36495,Lh=36283,nc=36284,ic=36285,rc=36286,f_=3200,d_=3201,h_=0,p_=1,Ii="",gn="srgb",is="srgb-linear",fa="linear",dt="srgb",xr=7680,$u=519,m_=512,g_=513,v_=514,Dh=515,__=516,x_=517,M_=518,y_=519,Xu=35044,qu="300 es",di=2e3,jo=2001;class rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pa=Math.PI/180,sc=180/Math.PI;function Vs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]).toLowerCase()}function Qt(n,e,t){return Math.max(e,Math.min(t,n))}function S_(n,e){return(n%e+e)%e}function La(n,e,t){return(1-t)*n+t*e}function fs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class at{constructor(e=0,t=0){at.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(e,t,i,r,s,o,a,l,u){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],f=i[7],d=i[2],p=i[5],v=i[8],M=r[0],m=r[3],h=r[6],b=r[1],x=r[4],g=r[7],D=r[2],C=r[5],R=r[8];return s[0]=o*M+a*b+l*D,s[3]=o*m+a*x+l*C,s[6]=o*h+a*g+l*R,s[1]=u*M+c*b+f*D,s[4]=u*m+c*x+f*C,s[7]=u*h+c*g+f*R,s[2]=d*M+p*b+v*D,s[5]=d*m+p*x+v*C,s[8]=d*h+p*g+v*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=c*o-a*u,d=a*l-c*s,p=u*s-o*l,v=t*f+i*d+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/v;return e[0]=f*M,e[1]=(r*u-c*i)*M,e[2]=(a*i-r*o)*M,e[3]=d*M,e[4]=(c*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=p*M,e[7]=(i*l-u*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Da.makeScale(e,t)),this}rotate(e){return this.premultiply(Da.makeRotation(-e)),this}translate(e,t){return this.premultiply(Da.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Da=new Ke;function Ih(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function E_(){const n=Ko("canvas");return n.style.display="block",n}const Yu={};function _s(n){n in Yu||(Yu[n]=!0,console.warn(n))}function b_(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function T_(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function A_(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const tt={enabled:!0,workingColorSpace:is,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===dt&&(n.r=hi(n.r),n.g=hi(n.g),n.b=hi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===dt&&(n.r=Gr(n.r),n.g=Gr(n.g),n.b=Gr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ii?fa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const ju=[.64,.33,.3,.6,.15,.06],Ku=[.2126,.7152,.0722],Zu=[.3127,.329],Ju=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[is]:{primaries:ju,whitePoint:Zu,transfer:fa,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:Ku,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:ju,whitePoint:Zu,transfer:dt,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:Ku,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}});let Mr;class w_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mr===void 0&&(Mr=Ko("canvas")),Mr.width=e.width,Mr.height=e.height;const i=Mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Mr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ko("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=hi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hi(t[i]/255)*255):t[i]=hi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let C_=0;class Uh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=Vs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ia(r[o].image)):s.push(Ia(r[o]))}else s=Ia(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ia(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?w_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let R_=0;class nn extends rs{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,i=cr,r=cr,s=Xn,o=ur,a=In,l=vi,u=nn.DEFAULT_ANISOTROPY,c=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R_++}),this.uuid=Vs(),this.name="",this.source=new Uh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ll:e.x=e.x-Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case Dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ll:e.y=e.y-Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case Dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=yh;nn.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,i=0,r=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],f=l[8],d=l[1],p=l[5],v=l[9],M=l[2],m=l[6],h=l[10];if(Math.abs(c-d)<.01&&Math.abs(f-M)<.01&&Math.abs(v-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(f+M)<.1&&Math.abs(v+m)<.1&&Math.abs(u+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(u+1)/2,g=(p+1)/2,D=(h+1)/2,C=(c+d)/4,R=(f+M)/4,N=(v+m)/4;return x>g&&x>D?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=C/i,s=R/i):g>D?g<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),i=C/r,s=N/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=R/s,r=N/s),this.set(i,r,s,t),this}let b=Math.sqrt((m-v)*(m-v)+(f-M)*(f-M)+(d-c)*(d-c));return Math.abs(b)<.001&&(b=1),this.x=(m-v)/b,this.y=(f-M)/b,this.z=(d-c)/b,this.w=Math.acos((u+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class P_ extends rs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new nn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Uh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gr extends P_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Nh extends nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class L_ extends nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gs{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],f=i[r+3];const d=s[o+0],p=s[o+1],v=s[o+2],M=s[o+3];if(a===0){e[t+0]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=v,e[t+3]=M;return}if(f!==M||l!==d||u!==p||c!==v){let m=1-a;const h=l*d+u*p+c*v+f*M,b=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){const D=Math.sqrt(x),C=Math.atan2(D,h*b);m=Math.sin(m*C)/D,a=Math.sin(a*C)/D}const g=a*b;if(l=l*m+d*g,u=u*m+p*g,c=c*m+v*g,f=f*m+M*g,m===1-a){const D=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=D,u*=D,c*=D,f*=D}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],f=s[o],d=s[o+1],p=s[o+2],v=s[o+3];return e[t]=a*v+c*f+l*p-u*d,e[t+1]=l*v+c*d+u*f-a*p,e[t+2]=u*v+c*p+a*d-l*f,e[t+3]=c*v-a*f-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=d*c*f+u*p*v,this._y=u*p*f-d*c*v,this._z=u*c*v+d*p*f,this._w=u*c*f-d*p*v;break;case"YXZ":this._x=d*c*f+u*p*v,this._y=u*p*f-d*c*v,this._z=u*c*v-d*p*f,this._w=u*c*f+d*p*v;break;case"ZXY":this._x=d*c*f-u*p*v,this._y=u*p*f+d*c*v,this._z=u*c*v+d*p*f,this._w=u*c*f-d*p*v;break;case"ZYX":this._x=d*c*f-u*p*v,this._y=u*p*f+d*c*v,this._z=u*c*v-d*p*f,this._w=u*c*f+d*p*v;break;case"YZX":this._x=d*c*f+u*p*v,this._y=u*p*f+d*c*v,this._z=u*c*v-d*p*f,this._w=u*c*f-d*p*v;break;case"XZY":this._x=d*c*f-u*p*v,this._y=u*p*f-d*c*v,this._z=u*c*v+d*p*f,this._w=u*c*f+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],f=t[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const u=Math.sqrt(l),c=Math.atan2(u,a),f=Math.sin((1-t)*c)/u,d=Math.sin(t*c)/u;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,t=0,i=0){Z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ef.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*u+o*f-a*c,this.y=i+l*c+a*u-s*f,this.z=r+l*f+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ua.copy(this).projectOnVector(e),this.sub(Ua)}reflect(e){return this.sub(Ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ua=new Z,ef=new Gs;class Ws{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(s,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),no.copy(i.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),io.subVectors(this.max,ds),yr.subVectors(e.a,ds),Sr.subVectors(e.b,ds),Er.subVectors(e.c,ds),bi.subVectors(Sr,yr),Ti.subVectors(Er,Sr),Zi.subVectors(yr,Er);let t=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Zi.z,Zi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Zi.z,0,-Zi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Zi.y,Zi.x,0];return!Na(t,yr,Sr,Er,io)||(t=[1,0,0,0,1,0,0,0,1],!Na(t,yr,Sr,Er,io))?!1:(ro.crossVectors(bi,Ti),t=[ro.x,ro.y,ro.z],Na(t,yr,Sr,Er,io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Qn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Cn=new Z,no=new Ws,yr=new Z,Sr=new Z,Er=new Z,bi=new Z,Ti=new Z,Zi=new Z,ds=new Z,io=new Z,ro=new Z,Ji=new Z;function Na(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ji.fromArray(n,s);const a=r.x*Math.abs(Ji.x)+r.y*Math.abs(Ji.y)+r.z*Math.abs(Ji.z),l=e.dot(Ji),u=t.dot(Ji),c=i.dot(Ji);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const D_=new Ws,hs=new Z,Fa=new Z;class da{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):D_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);const t=hs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(hs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(Fa)),this.expandByPoint(hs.copy(e.center).sub(Fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ei=new Z,Oa=new Z,so=new Z,Ai=new Z,Ba=new Z,oo=new Z,ka=new Z;class Fh{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Oa.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(Oa);const s=e.distanceTo(t)*.5,o=-this.direction.dot(so),a=Ai.dot(this.direction),l=-Ai.dot(so),u=Ai.lengthSq(),c=Math.abs(1-o*o);let f,d,p,v;if(c>0)if(f=o*l-a,d=o*a-l,v=s*c,f>=0)if(d>=-v)if(d<=v){const M=1/c;f*=M,d*=M,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+u}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+u;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+u;else d<=-v?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+u):d<=v?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+u);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Oa).addScaledVector(so,d),p}intersectSphere(e,t){ei.subVectors(e.center,this.origin);const i=ei.dot(this.direction),r=ei.dot(ei)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,i,r,s){Ba.subVectors(t,e),oo.subVectors(i,e),ka.crossVectors(Ba,oo);let o=this.direction.dot(ka),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,e);const l=a*this.direction.dot(oo.crossVectors(Ai,oo));if(l<0)return null;const u=a*this.direction.dot(Ba.cross(Ai));if(u<0||l+u>o)return null;const c=-a*Ai.dot(ka);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wt{constructor(e,t,i,r,s,o,a,l,u,c,f,d,p,v,M,m){wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,f,d,p,v,M,m)}set(e,t,i,r,s,o,a,l,u,c,f,d,p,v,M,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=u,h[6]=c,h[10]=f,h[14]=d,h[3]=p,h[7]=v,h[11]=M,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/br.setFromMatrixColumn(e,0).length(),s=1/br.setFromMatrixColumn(e,1).length(),o=1/br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*c,p=o*f,v=a*c,M=a*f;t[0]=l*c,t[4]=-l*f,t[8]=u,t[1]=p+v*u,t[5]=d-M*u,t[9]=-a*l,t[2]=M-d*u,t[6]=v+p*u,t[10]=o*l}else if(e.order==="YXZ"){const d=l*c,p=l*f,v=u*c,M=u*f;t[0]=d+M*a,t[4]=v*a-p,t[8]=o*u,t[1]=o*f,t[5]=o*c,t[9]=-a,t[2]=p*a-v,t[6]=M+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*c,p=l*f,v=u*c,M=u*f;t[0]=d-M*a,t[4]=-o*f,t[8]=v+p*a,t[1]=p+v*a,t[5]=o*c,t[9]=M-d*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*c,p=o*f,v=a*c,M=a*f;t[0]=l*c,t[4]=v*u-p,t[8]=d*u+M,t[1]=l*f,t[5]=M*u+d,t[9]=p*u-v,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*u,v=a*l,M=a*u;t[0]=l*c,t[4]=M-d*f,t[8]=v*f+p,t[1]=f,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*f+v,t[10]=d-M*f}else if(e.order==="XZY"){const d=o*l,p=o*u,v=a*l,M=a*u;t[0]=l*c,t[4]=-f,t[8]=u*c,t[1]=d*f+M,t[5]=o*c,t[9]=p*f-v,t[2]=v*f-p,t[6]=a*c,t[10]=M*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I_,e,U_)}lookAt(e,t,i){const r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),wi.crossVectors(i,an),wi.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),wi.crossVectors(i,an)),wi.normalize(),ao.crossVectors(an,wi),r[0]=wi.x,r[4]=ao.x,r[8]=an.x,r[1]=wi.y,r[5]=ao.y,r[9]=an.y,r[2]=wi.z,r[6]=ao.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],f=i[5],d=i[9],p=i[13],v=i[2],M=i[6],m=i[10],h=i[14],b=i[3],x=i[7],g=i[11],D=i[15],C=r[0],R=r[4],N=r[8],T=r[12],E=r[1],U=r[5],k=r[9],q=r[13],re=r[2],le=r[6],K=r[10],ue=r[14],j=r[3],me=r[7],ye=r[11],Re=r[15];return s[0]=o*C+a*E+l*re+u*j,s[4]=o*R+a*U+l*le+u*me,s[8]=o*N+a*k+l*K+u*ye,s[12]=o*T+a*q+l*ue+u*Re,s[1]=c*C+f*E+d*re+p*j,s[5]=c*R+f*U+d*le+p*me,s[9]=c*N+f*k+d*K+p*ye,s[13]=c*T+f*q+d*ue+p*Re,s[2]=v*C+M*E+m*re+h*j,s[6]=v*R+M*U+m*le+h*me,s[10]=v*N+M*k+m*K+h*ye,s[14]=v*T+M*q+m*ue+h*Re,s[3]=b*C+x*E+g*re+D*j,s[7]=b*R+x*U+g*le+D*me,s[11]=b*N+x*k+g*K+D*ye,s[15]=b*T+x*q+g*ue+D*Re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],f=e[6],d=e[10],p=e[14],v=e[3],M=e[7],m=e[11],h=e[15];return v*(+s*l*f-r*u*f-s*a*d+i*u*d+r*a*p-i*l*p)+M*(+t*l*p-t*u*d+s*o*d-r*o*p+r*u*c-s*l*c)+m*(+t*u*f-t*a*p-s*o*f+i*o*p+s*a*c-i*u*c)+h*(-r*a*c-t*l*f+t*a*d+r*o*f-i*o*d+i*l*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=e[9],d=e[10],p=e[11],v=e[12],M=e[13],m=e[14],h=e[15],b=f*m*u-M*d*u+M*l*p-a*m*p-f*l*h+a*d*h,x=v*d*u-c*m*u-v*l*p+o*m*p+c*l*h-o*d*h,g=c*M*u-v*f*u+v*a*p-o*M*p-c*a*h+o*f*h,D=v*f*l-c*M*l-v*a*d+o*M*d+c*a*m-o*f*m,C=t*b+i*x+r*g+s*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return e[0]=b*R,e[1]=(M*d*s-f*m*s-M*r*p+i*m*p+f*r*h-i*d*h)*R,e[2]=(a*m*s-M*l*s+M*r*u-i*m*u-a*r*h+i*l*h)*R,e[3]=(f*l*s-a*d*s-f*r*u+i*d*u+a*r*p-i*l*p)*R,e[4]=x*R,e[5]=(c*m*s-v*d*s+v*r*p-t*m*p-c*r*h+t*d*h)*R,e[6]=(v*l*s-o*m*s-v*r*u+t*m*u+o*r*h-t*l*h)*R,e[7]=(o*d*s-c*l*s+c*r*u-t*d*u-o*r*p+t*l*p)*R,e[8]=g*R,e[9]=(v*f*s-c*M*s-v*i*p+t*M*p+c*i*h-t*f*h)*R,e[10]=(o*M*s-v*a*s+v*i*u-t*M*u-o*i*h+t*a*h)*R,e[11]=(c*a*s-o*f*s-c*i*u+t*f*u+o*i*p-t*a*p)*R,e[12]=D*R,e[13]=(c*M*r-v*f*r+v*i*d-t*M*d-c*i*m+t*f*m)*R,e[14]=(v*a*r-o*M*r-v*i*l+t*M*l+o*i*m-t*a*m)*R,e[15]=(o*f*r-c*a*r+c*i*l-t*f*l-o*i*d+t*a*d)*R,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,f=a+a,d=s*u,p=s*c,v=s*f,M=o*c,m=o*f,h=a*f,b=l*u,x=l*c,g=l*f,D=i.x,C=i.y,R=i.z;return r[0]=(1-(M+h))*D,r[1]=(p+g)*D,r[2]=(v-x)*D,r[3]=0,r[4]=(p-g)*C,r[5]=(1-(d+h))*C,r[6]=(m+b)*C,r[7]=0,r[8]=(v+x)*R,r[9]=(m-b)*R,r[10]=(1-(d+M))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=br.set(r[0],r[1],r[2]).length();const o=br.set(r[4],r[5],r[6]).length(),a=br.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Rn.copy(this);const u=1/s,c=1/o,f=1/a;return Rn.elements[0]*=u,Rn.elements[1]*=u,Rn.elements[2]*=u,Rn.elements[4]*=c,Rn.elements[5]*=c,Rn.elements[6]*=c,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,t.setFromRotationMatrix(Rn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=di){const l=this.elements,u=2*s/(t-e),c=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let p,v;if(a===di)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===jo)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=di){const l=this.elements,u=1/(t-e),c=1/(i-r),f=1/(o-s),d=(t+e)*u,p=(i+r)*c;let v,M;if(a===di)v=(o+s)*f,M=-2*f;else if(a===jo)v=s*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=M,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const br=new Z,Rn=new wt,I_=new Z(0,0,0),U_=new Z(1,1,1),wi=new Z,ao=new Z,an=new Z,tf=new wt,nf=new Gs;class _i{constructor(e=0,t=0,i=0,r=_i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nf.setFromEuler(this),this.setFromQuaternion(nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_i.DEFAULT_ORDER="XYZ";class Oh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let N_=0;const rf=new Z,Tr=new Gs,ti=new wt,lo=new Z,ps=new Z,F_=new Z,O_=new Gs,sf=new Z(1,0,0),of=new Z(0,1,0),af=new Z(0,0,1),lf={type:"added"},B_={type:"removed"},Ar={type:"childadded",child:null},za={type:"childremoved",child:null};class rn extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N_++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new Z,t=new _i,i=new Gs,r=new Z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ke}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(sf,e)}rotateY(e){return this.rotateOnAxis(of,e)}rotateZ(e){return this.rotateOnAxis(af,e)}translateOnAxis(e,t){return rf.copy(e).applyQuaternion(this.quaternion),this.position.add(rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sf,e)}translateY(e){return this.translateOnAxis(of,e)}translateZ(e){return this.translateOnAxis(af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?lo.copy(e):lo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(ps,lo,this.up):ti.lookAt(lo,ps,this.up),this.quaternion.setFromRotationMatrix(ti),r&&(ti.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(ti),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(B_),za.child=e,this.dispatchEvent(za),za.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,F_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,O_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const f=l[u];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}rn.DEFAULT_UP=new Z(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new Z,ni=new Z,Ha=new Z,ii=new Z,wr=new Z,Cr=new Z,cf=new Z,Va=new Z,Ga=new Z,Wa=new Z,$a=new At,Xa=new At,qa=new At;class Dn{constructor(e=new Z,t=new Z,i=new Z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Pn.subVectors(e,t),r.cross(Pn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Pn.subVectors(r,t),ni.subVectors(i,t),Ha.subVectors(e,t);const o=Pn.dot(Pn),a=Pn.dot(ni),l=Pn.dot(Ha),u=ni.dot(ni),c=ni.dot(Ha),f=o*u-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,p=(u*l-a*c)*d,v=(o*c-a*l)*d;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return $a.setScalar(0),Xa.setScalar(0),qa.setScalar(0),$a.fromBufferAttribute(e,t),Xa.fromBufferAttribute(e,i),qa.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector($a,s.x),o.addScaledVector(Xa,s.y),o.addScaledVector(qa,s.z),o}static isFrontFacing(e,t,i,r){return Pn.subVectors(i,t),ni.subVectors(e,t),Pn.cross(ni).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Pn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Dn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;wr.subVectors(r,i),Cr.subVectors(s,i),Va.subVectors(e,i);const l=wr.dot(Va),u=Cr.dot(Va);if(l<=0&&u<=0)return t.copy(i);Ga.subVectors(e,r);const c=wr.dot(Ga),f=Cr.dot(Ga);if(c>=0&&f<=c)return t.copy(r);const d=l*f-c*u;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),t.copy(i).addScaledVector(wr,o);Wa.subVectors(e,s);const p=wr.dot(Wa),v=Cr.dot(Wa);if(v>=0&&p<=v)return t.copy(s);const M=p*u-l*v;if(M<=0&&u>=0&&v<=0)return a=u/(u-v),t.copy(i).addScaledVector(Cr,a);const m=c*v-p*f;if(m<=0&&f-c>=0&&p-v>=0)return cf.subVectors(s,r),a=(f-c)/(f-c+(p-v)),t.copy(r).addScaledVector(cf,a);const h=1/(m+M+d);return o=M*h,a=d*h,t.copy(i).addScaledVector(wr,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},co={h:0,s:0,l:0};function Ya(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ut{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=S_(e,1),t=Qt(t,0,1),i=Qt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ya(o,s,e+1/3),this.g=Ya(o,s,e),this.b=Ya(o,s,e-1/3)}return tt.toWorkingColorSpace(this,r),this}setStyle(e,t=gn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){const i=Bh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return tt.fromWorkingColorSpace(Ht.copy(this),e),Math.round(Qt(Ht.r*255,0,255))*65536+Math.round(Qt(Ht.g*255,0,255))*256+Math.round(Qt(Ht.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Ht.copy(this),t);const i=Ht.r,r=Ht.g,s=Ht.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const f=o-a;switch(u=c<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=gn){tt.fromWorkingColorSpace(Ht.copy(this),e);const t=Ht.r,i=Ht.g,r=Ht.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(co);const i=La(Ci.h,co.h,t),r=La(Ci.s,co.s,t),s=La(Ci.l,co.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new ut;ut.NAMES=Bh;let k_=0;class $s extends rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=Vs(),this.name="",this.blending=Hr,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=yl,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hr&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ml&&(i.blendSrc=this.blendSrc),this.blendDst!==yl&&(i.blendDst=this.blendDst),this.blendEquation!==ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Kr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$u&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ws extends $s{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rt=new Z,uo=new at;class Yn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xu,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xu&&(e.usage=this.usage),e}}class kh extends Yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class zh extends Yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class sn extends Yn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let z_=0;const mn=new wt,ja=new rn,Rr=new Z,ln=new Ws,ms=new Ws,Nt=new Z;class zn extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z_++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ih(e)?zh:kh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,i){return mn.makeTranslation(e,t,i),this.applyMatrix4(mn),this}scale(e,t,i){return mn.makeScale(e,t,i),this.applyMatrix4(mn),this}lookAt(e){return ja.lookAt(e),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new sn(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new da);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const i=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(ln.min,ms.min),ln.expandByPoint(Nt),Nt.addVectors(ln.max,ms.max),ln.expandByPoint(Nt)):(ln.expandByPoint(ms.min),ln.expandByPoint(ms.max))}ln.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Nt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Nt.fromBufferAttribute(a,u),l&&(Rr.fromBufferAttribute(e,u),Nt.add(Rr)),r=Math.max(r,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<i.count;N++)a[N]=new Z,l[N]=new Z;const u=new Z,c=new Z,f=new Z,d=new at,p=new at,v=new at,M=new Z,m=new Z;function h(N,T,E){u.fromBufferAttribute(i,N),c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),d.fromBufferAttribute(s,N),p.fromBufferAttribute(s,T),v.fromBufferAttribute(s,E),c.sub(u),f.sub(u),p.sub(d),v.sub(d);const U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(M.copy(c).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(U),m.copy(f).multiplyScalar(p.x).addScaledVector(c,-v.x).multiplyScalar(U),a[N].add(M),a[T].add(M),a[E].add(M),l[N].add(m),l[T].add(m),l[E].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let N=0,T=b.length;N<T;++N){const E=b[N],U=E.start,k=E.count;for(let q=U,re=U+k;q<re;q+=3)h(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const x=new Z,g=new Z,D=new Z,C=new Z;function R(N){D.fromBufferAttribute(r,N),C.copy(D);const T=a[N];x.copy(T),x.sub(D.multiplyScalar(D.dot(T))).normalize(),g.crossVectors(C,T);const U=g.dot(l[N])<0?-1:1;o.setXYZW(N,x.x,x.y,x.z,U)}for(let N=0,T=b.length;N<T;++N){const E=b[N],U=E.start,k=E.count;for(let q=U,re=U+k;q<re;q+=3)R(e.getX(q+0)),R(e.getX(q+1)),R(e.getX(q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new Z,s=new Z,o=new Z,a=new Z,l=new Z,u=new Z,c=new Z,f=new Z;if(e)for(let d=0,p=e.count;d<p;d+=3){const v=e.getX(d+0),M=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,m),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,m),a.add(c),l.add(c),u.add(c),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,f=a.normalized,d=new u.constructor(l.length*c);let p=0,v=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*c;for(let h=0;h<c;h++)d[v++]=u[p++]}return new Yn(d,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,f=u.length;c<f;c++){const d=u[c],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let f=0,d=u.length;f<d;f++){const p=u[f];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],f=s[u];for(let d=0,p=f.length;d<p;d++)c.push(f[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uf=new wt,Qi=new Fh,fo=new da,ff=new Z,ho=new Z,po=new Z,mo=new Z,Ka=new Z,go=new Z,df=new Z,vo=new Z;class yn extends rn{constructor(e=new zn,t=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){go.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],f=s[l];c!==0&&(Ka.fromBufferAttribute(f,e),o?go.addScaledVector(Ka,c):go.addScaledVector(Ka.sub(t),c))}t.add(go)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(s),Qi.copy(e.ray).recast(e.near),!(fo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(fo,ff)===null||Qi.origin.distanceToSquared(ff)>(e.far-e.near)**2))&&(uf.copy(s).invert(),Qi.copy(e.ray).applyMatrix4(uf),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,M=d.length;v<M;v++){const m=d[v],h=o[m.materialIndex],b=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let g=b,D=x;g<D;g+=3){const C=a.getX(g),R=a.getX(g+1),N=a.getX(g+2);r=_o(this,h,e,i,u,c,f,C,R,N),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let m=v,h=M;m<h;m+=3){const b=a.getX(m),x=a.getX(m+1),g=a.getX(m+2);r=_o(this,o,e,i,u,c,f,b,x,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,M=d.length;v<M;v++){const m=d[v],h=o[m.materialIndex],b=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let g=b,D=x;g<D;g+=3){const C=g,R=g+1,N=g+2;r=_o(this,h,e,i,u,c,f,C,R,N),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=v,h=M;m<h;m+=3){const b=m,x=m+1,g=m+2;r=_o(this,o,e,i,u,c,f,b,x,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function H_(n,e,t,i,r,s,o,a){let l;if(e.side===tn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Hi,a),l===null)return null;vo.copy(a),vo.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(vo);return u<t.near||u>t.far?null:{distance:u,point:vo.clone(),object:n}}function _o(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,ho),n.getVertexPosition(l,po),n.getVertexPosition(u,mo);const c=H_(n,e,t,i,ho,po,mo,df);if(c){const f=new Z;Dn.getBarycoord(df,ho,po,mo,f),r&&(c.uv=Dn.getInterpolatedAttribute(r,a,l,u,f,new at)),s&&(c.uv1=Dn.getInterpolatedAttribute(s,a,l,u,f,new at)),o&&(c.normal=Dn.getInterpolatedAttribute(o,a,l,u,f,new Z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new Z,materialIndex:0};Dn.getNormal(ho,po,mo,d.normal),c.face=d,c.barycoord=f}return c}class Xs extends zn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],f=[];let d=0,p=0;v("z","y","x",-1,-1,i,t,e,o,s,0),v("z","y","x",1,-1,i,t,-e,o,s,1),v("x","z","y",1,1,e,i,t,r,o,2),v("x","z","y",1,-1,e,i,-t,r,o,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new sn(u,3)),this.setAttribute("normal",new sn(c,3)),this.setAttribute("uv",new sn(f,2));function v(M,m,h,b,x,g,D,C,R,N,T){const E=g/R,U=D/N,k=g/2,q=D/2,re=C/2,le=R+1,K=N+1;let ue=0,j=0;const me=new Z;for(let ye=0;ye<K;ye++){const Re=ye*U-q;for(let ke=0;ke<le;ke++){const Ge=ke*E-k;me[M]=Ge*b,me[m]=Re*x,me[h]=re,u.push(me.x,me.y,me.z),me[M]=0,me[m]=0,me[h]=C>0?1:-1,c.push(me.x,me.y,me.z),f.push(ke/R),f.push(1-ye/N),ue+=1}}for(let ye=0;ye<N;ye++)for(let Re=0;Re<R;Re++){const ke=d+Re+le*ye,Ge=d+Re+le*(ye+1),ce=d+(Re+1)+le*(ye+1),pe=d+(Re+1)+le*ye;l.push(ke,Ge,pe),l.push(Ge,ce,pe),j+=6}a.addGroup(p,j,T),p+=j,d+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ts(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Xt(n){const e={};for(let t=0;t<n.length;t++){const i=ts(n[t]);for(const r in i)e[r]=i[r]}return e}function V_(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const G_={clone:ts,merge:Xt};var W_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vi extends $s{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W_,this.fragmentShader=$_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=V_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Vh extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new Z,hf=new at,pf=new at;class _n extends Vh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=sc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sc*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,hf,pf),t.subVectors(pf,hf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Pa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Pr=-90,Lr=1;class X_ extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new _n(Pr,Lr,e,t);r.layers=this.layers,this.add(r);const s=new _n(Pr,Lr,e,t);s.layers=this.layers,this.add(s);const o=new _n(Pr,Lr,e,t);o.layers=this.layers,this.add(o);const a=new _n(Pr,Lr,e,t);a.layers=this.layers,this.add(a);const l=new _n(Pr,Lr,e,t);l.layers=this.layers,this.add(l);const u=new _n(Pr,Lr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,u),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(f,d,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Gh extends nn{constructor(e,t,i,r,s,o,a,l,u,c){e=e!==void 0?e:[],t=t!==void 0?t:Zr,super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class q_ extends gr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Gh(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xs(5,5,5),s=new Vi({name:"CubemapFromEquirect",uniforms:ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Oi});s.uniforms.tEquirect.value=t;const o=new yn(r,s),a=t.minFilter;return t.minFilter===ur&&(t.minFilter=Xn),new X_(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Za=new Z,Y_=new Z,j_=new Ke;class rr{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Za.subVectors(i,t).cross(Y_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Za),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||j_.getNormalMatrix(e),r=this.coplanarPoint(Za).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const er=new da,xo=new Z;class Wh{constructor(e=new rr,t=new rr,i=new rr,r=new rr,s=new rr,o=new rr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],u=r[4],c=r[5],f=r[6],d=r[7],p=r[8],v=r[9],M=r[10],m=r[11],h=r[12],b=r[13],x=r[14],g=r[15];if(i[0].setComponents(l-s,d-u,m-p,g-h).normalize(),i[1].setComponents(l+s,d+u,m+p,g+h).normalize(),i[2].setComponents(l+o,d+c,m+v,g+b).normalize(),i[3].setComponents(l-o,d-c,m-v,g-b).normalize(),i[4].setComponents(l-a,d-f,m-M,g-x).normalize(),t===di)i[5].setComponents(l+a,d+f,m+M,g+x).normalize();else if(t===jo)i[5].setComponents(a,f,M,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(xo.x=r.normal.x>0?e.max.x:e.min.x,xo.y=r.normal.y>0?e.max.y:e.min.y,xo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $h(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function K_(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){const c=l.array,f=l.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,c);else{f.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<f.length;p++){const v=f[d],M=f[p];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++d,f[d]=M)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){const M=f[p];n.bufferSubData(u,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}class ha extends zn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,f=e/a,d=t/l,p=[],v=[],M=[],m=[];for(let h=0;h<c;h++){const b=h*d-o;for(let x=0;x<u;x++){const g=x*f-s;v.push(g,-b,0),M.push(0,0,1),m.push(x/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<a;b++){const x=b+u*h,g=b+u*(h+1),D=b+1+u*(h+1),C=b+1+u*h;p.push(x,g,C),p.push(g,D,C)}this.setIndex(p),this.setAttribute("position",new sn(v,3)),this.setAttribute("normal",new sn(M,3)),this.setAttribute("uv",new sn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ha(e.width,e.height,e.widthSegments,e.heightSegments)}}var Z_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J_=`#ifdef USE_ALPHAHASH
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
#endif`,Q_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ix=`#ifdef USE_AOMAP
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
#endif`,rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sx=`#ifdef USE_BATCHING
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
#endif`,ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ux=`#ifdef USE_IRIDESCENCE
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
#endif`,fx=`#ifdef USE_BUMPMAP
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
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mx=`#define PI 3.141592653589793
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
} // validated`,yx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bx=`#ifdef USE_GRADIENTMAP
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
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vx=`uniform bool receiveShadow;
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
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yx=`PhysicalMaterial material;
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
#endif`,jx=`struct PhysicalMaterial {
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
}`,Kx=`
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oM=`#if defined( USE_POINTS_UV )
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
#endif`,aM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dM=`#ifdef USE_MORPHTARGETS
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
#endif`,hM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_M=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xM=`#ifdef USE_NORMALMAP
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
#endif`,MM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,EM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,AM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,CM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,IM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NM=`float getShadowMask() {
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
}`,FM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OM=`#ifdef USE_SKINNING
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
#endif`,BM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kM=`#ifdef USE_SKINNING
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
#endif`,zM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,HM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,WM=`#ifdef USE_TRANSMISSION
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
#endif`,$M=`#ifdef USE_TRANSMISSION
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
#endif`,XM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const KM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZM=`uniform sampler2D t2D;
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
}`,JM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`#include <common>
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
}`,iy=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ry=`#define DISTANCE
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
}`,sy=`#define DISTANCE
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`uniform float scale;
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
}`,cy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#define LAMBERT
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
}`,hy=`#define LAMBERT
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
}`,py=`#define MATCAP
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
}`,my=`#define MATCAP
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
}`,gy=`#define NORMAL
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
}`,vy=`#define NORMAL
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
}`,_y=`#define PHONG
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
}`,xy=`#define PHONG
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
}`,My=`#define STANDARD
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
}`,yy=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,Ey=`#define TOON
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
}`,by=`uniform float size;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,wy=`uniform vec3 color;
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
}`,Cy=`uniform float rotation;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Z_,alphahash_pars_fragment:J_,alphamap_fragment:Q_,alphamap_pars_fragment:ex,alphatest_fragment:tx,alphatest_pars_fragment:nx,aomap_fragment:ix,aomap_pars_fragment:rx,batching_pars_vertex:sx,batching_vertex:ox,begin_vertex:ax,beginnormal_vertex:lx,bsdfs:cx,iridescence_fragment:ux,bumpmap_pars_fragment:fx,clipping_planes_fragment:dx,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:px,clipping_planes_vertex:mx,color_fragment:gx,color_pars_fragment:vx,color_pars_vertex:_x,color_vertex:xx,common:Mx,cube_uv_reflection_fragment:yx,defaultnormal_vertex:Sx,displacementmap_pars_vertex:Ex,displacementmap_vertex:bx,emissivemap_fragment:Tx,emissivemap_pars_fragment:Ax,colorspace_fragment:wx,colorspace_pars_fragment:Cx,envmap_fragment:Rx,envmap_common_pars_fragment:Px,envmap_pars_fragment:Lx,envmap_pars_vertex:Dx,envmap_physical_pars_fragment:Gx,envmap_vertex:Ix,fog_vertex:Ux,fog_pars_vertex:Nx,fog_fragment:Fx,fog_pars_fragment:Ox,gradientmap_pars_fragment:Bx,lightmap_pars_fragment:kx,lights_lambert_fragment:zx,lights_lambert_pars_fragment:Hx,lights_pars_begin:Vx,lights_toon_fragment:Wx,lights_toon_pars_fragment:$x,lights_phong_fragment:Xx,lights_phong_pars_fragment:qx,lights_physical_fragment:Yx,lights_physical_pars_fragment:jx,lights_fragment_begin:Kx,lights_fragment_maps:Zx,lights_fragment_end:Jx,logdepthbuf_fragment:Qx,logdepthbuf_pars_fragment:eM,logdepthbuf_pars_vertex:tM,logdepthbuf_vertex:nM,map_fragment:iM,map_pars_fragment:rM,map_particle_fragment:sM,map_particle_pars_fragment:oM,metalnessmap_fragment:aM,metalnessmap_pars_fragment:lM,morphinstance_vertex:cM,morphcolor_vertex:uM,morphnormal_vertex:fM,morphtarget_pars_vertex:dM,morphtarget_vertex:hM,normal_fragment_begin:pM,normal_fragment_maps:mM,normal_pars_fragment:gM,normal_pars_vertex:vM,normal_vertex:_M,normalmap_pars_fragment:xM,clearcoat_normal_fragment_begin:MM,clearcoat_normal_fragment_maps:yM,clearcoat_pars_fragment:SM,iridescence_pars_fragment:EM,opaque_fragment:bM,packing:TM,premultiplied_alpha_fragment:AM,project_vertex:wM,dithering_fragment:CM,dithering_pars_fragment:RM,roughnessmap_fragment:PM,roughnessmap_pars_fragment:LM,shadowmap_pars_fragment:DM,shadowmap_pars_vertex:IM,shadowmap_vertex:UM,shadowmask_pars_fragment:NM,skinbase_vertex:FM,skinning_pars_vertex:OM,skinning_vertex:BM,skinnormal_vertex:kM,specularmap_fragment:zM,specularmap_pars_fragment:HM,tonemapping_fragment:VM,tonemapping_pars_fragment:GM,transmission_fragment:WM,transmission_pars_fragment:$M,uv_pars_fragment:XM,uv_pars_vertex:qM,uv_vertex:YM,worldpos_vertex:jM,background_vert:KM,background_frag:ZM,backgroundCube_vert:JM,backgroundCube_frag:QM,cube_vert:ey,cube_frag:ty,depth_vert:ny,depth_frag:iy,distanceRGBA_vert:ry,distanceRGBA_frag:sy,equirect_vert:oy,equirect_frag:ay,linedashed_vert:ly,linedashed_frag:cy,meshbasic_vert:uy,meshbasic_frag:fy,meshlambert_vert:dy,meshlambert_frag:hy,meshmatcap_vert:py,meshmatcap_frag:my,meshnormal_vert:gy,meshnormal_frag:vy,meshphong_vert:_y,meshphong_frag:xy,meshphysical_vert:My,meshphysical_frag:yy,meshtoon_vert:Sy,meshtoon_frag:Ey,points_vert:by,points_frag:Ty,shadow_vert:Ay,shadow_frag:wy,sprite_vert:Cy,sprite_frag:Ry},Me={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},$n={basic:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ut(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Xt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Xt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ut(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Xt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Xt([Me.points,Me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Xt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Xt([Me.common,Me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Xt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Xt([Me.sprite,Me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Xt([Me.common,Me.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Xt([Me.lights,Me.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};$n.physical={uniforms:Xt([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Mo={r:0,b:0,g:0},tr=new _i,Py=new wt;function Ly(n,e,t,i,r,s,o){const a=new ut(0);let l=s===!0?0:1,u,c,f=null,d=0,p=null;function v(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function M(b){let x=!1;const g=v(b);g===null?h(a,l):g&&g.isColor&&(h(g,1),x=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,x){const g=v(x);g&&(g.isCubeTexture||g.mapping===ua)?(c===void 0&&(c=new yn(new Xs(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:ts($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),tr.copy(x.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Py.makeRotationFromEuler(tr)),c.material.toneMapped=tt.getTransfer(g.colorSpace)!==dt,(f!==g||d!==g.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=g,d=g.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(u===void 0&&(u=new yn(new ha(2,2),new Vi({name:"BackgroundMaterial",uniforms:ts($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=g,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=tt.getTransfer(g.colorSpace)!==dt,g.matrixAutoUpdate===!0&&g.updateMatrix(),u.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||d!==g.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=g,d=g.version,p=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function h(b,x){b.getRGB(Mo,Hh(n)),i.buffers.color.setClear(Mo.r,Mo.g,Mo.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),l=x,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(a,l)},render:M,addToRenderList:m}}function Dy(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(E,U,k,q,re){let le=!1;const K=f(q,k,U);s!==K&&(s=K,u(s.object)),le=p(E,q,k,re),le&&v(E,q,k,re),re!==null&&e.update(re,n.ELEMENT_ARRAY_BUFFER),(le||o)&&(o=!1,g(E,U,k,q),re!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function l(){return n.createVertexArray()}function u(E){return n.bindVertexArray(E)}function c(E){return n.deleteVertexArray(E)}function f(E,U,k){const q=k.wireframe===!0;let re=i[E.id];re===void 0&&(re={},i[E.id]=re);let le=re[U.id];le===void 0&&(le={},re[U.id]=le);let K=le[q];return K===void 0&&(K=d(l()),le[q]=K),K}function d(E){const U=[],k=[],q=[];for(let re=0;re<t;re++)U[re]=0,k[re]=0,q[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:q,object:E,attributes:{},index:null}}function p(E,U,k,q){const re=s.attributes,le=U.attributes;let K=0;const ue=k.getAttributes();for(const j in ue)if(ue[j].location>=0){const ye=re[j];let Re=le[j];if(Re===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(Re=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(Re=E.instanceColor)),ye===void 0||ye.attribute!==Re||Re&&ye.data!==Re.data)return!0;K++}return s.attributesNum!==K||s.index!==q}function v(E,U,k,q){const re={},le=U.attributes;let K=0;const ue=k.getAttributes();for(const j in ue)if(ue[j].location>=0){let ye=le[j];ye===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(ye=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(ye=E.instanceColor));const Re={};Re.attribute=ye,ye&&ye.data&&(Re.data=ye.data),re[j]=Re,K++}s.attributes=re,s.attributesNum=K,s.index=q}function M(){const E=s.newAttributes;for(let U=0,k=E.length;U<k;U++)E[U]=0}function m(E){h(E,0)}function h(E,U){const k=s.newAttributes,q=s.enabledAttributes,re=s.attributeDivisors;k[E]=1,q[E]===0&&(n.enableVertexAttribArray(E),q[E]=1),re[E]!==U&&(n.vertexAttribDivisor(E,U),re[E]=U)}function b(){const E=s.newAttributes,U=s.enabledAttributes;for(let k=0,q=U.length;k<q;k++)U[k]!==E[k]&&(n.disableVertexAttribArray(k),U[k]=0)}function x(E,U,k,q,re,le,K){K===!0?n.vertexAttribIPointer(E,U,k,re,le):n.vertexAttribPointer(E,U,k,q,re,le)}function g(E,U,k,q){M();const re=q.attributes,le=k.getAttributes(),K=U.defaultAttributeValues;for(const ue in le){const j=le[ue];if(j.location>=0){let me=re[ue];if(me===void 0&&(ue==="instanceMatrix"&&E.instanceMatrix&&(me=E.instanceMatrix),ue==="instanceColor"&&E.instanceColor&&(me=E.instanceColor)),me!==void 0){const ye=me.normalized,Re=me.itemSize,ke=e.get(me);if(ke===void 0)continue;const Ge=ke.buffer,ce=ke.type,pe=ke.bytesPerElement,Ae=ce===n.INT||ce===n.UNSIGNED_INT||me.gpuType===Lc;if(me.isInterleavedBufferAttribute){const xe=me.data,Oe=xe.stride,Ne=me.offset;if(xe.isInstancedInterleavedBuffer){for(let We=0;We<j.locationSize;We++)h(j.location+We,xe.meshPerAttribute);E.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let We=0;We<j.locationSize;We++)m(j.location+We);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let We=0;We<j.locationSize;We++)x(j.location+We,Re/j.locationSize,ce,ye,Oe*pe,(Ne+Re/j.locationSize*We)*pe,Ae)}else{if(me.isInstancedBufferAttribute){for(let xe=0;xe<j.locationSize;xe++)h(j.location+xe,me.meshPerAttribute);E.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let xe=0;xe<j.locationSize;xe++)m(j.location+xe);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let xe=0;xe<j.locationSize;xe++)x(j.location+xe,Re/j.locationSize,ce,ye,Re*pe,Re/j.locationSize*xe*pe,Ae)}}else if(K!==void 0){const ye=K[ue];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv(j.location,ye);break;case 3:n.vertexAttrib3fv(j.location,ye);break;case 4:n.vertexAttrib4fv(j.location,ye);break;default:n.vertexAttrib1fv(j.location,ye)}}}}b()}function D(){N();for(const E in i){const U=i[E];for(const k in U){const q=U[k];for(const re in q)c(q[re].object),delete q[re];delete U[k]}delete i[E]}}function C(E){if(i[E.id]===void 0)return;const U=i[E.id];for(const k in U){const q=U[k];for(const re in q)c(q[re].object),delete q[re];delete U[k]}delete i[E.id]}function R(E){for(const U in i){const k=i[U];if(k[E.id]===void 0)continue;const q=k[E.id];for(const re in q)c(q[re].object),delete q[re];delete k[E.id]}}function N(){T(),o=!0,s!==r&&(s=r,u(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:T,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function Iy(n,e,t){let i;function r(u){i=u}function s(u,c){n.drawArrays(i,u,c),t.update(c,i,1)}function o(u,c,f){f!==0&&(n.drawArraysInstanced(i,u,c,f),t.update(c,i,f))}function a(u,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,f);let p=0;for(let v=0;v<f;v++)p+=c[v];t.update(p,i,1)}function l(u,c,f,d){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<u.length;v++)o(u[v],c[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(i,u,0,c,0,d,0,f);let v=0;for(let M=0;M<f;M++)v+=c[M]*d[M];t.update(v,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Uy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==In&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const N=R===Hs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==vi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==fi&&!N)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=v>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:D,maxSamples:C}}function Ny(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new rr,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=c(f,d,0)},this.setState=function(f,d,p){const v=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,h=n.get(f);if(!r||v===null||v.length===0||s&&!m)s?c(null):u();else{const b=s?0:i,x=b*4;let g=h.clippingState||null;l.value=g,g=c(v,d,x,p);for(let D=0;D!==x;++D)g[D]=t[D];h.clippingState=g,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,d,p,v){const M=f!==null?f.length:0;let m=null;if(M!==0){if(m=l.value,v!==!0||m===null){const h=p+M*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<h)&&(m=new Float32Array(h));for(let x=0,g=p;x!==M;++x,g+=4)o.copy(f[x]).applyMatrix4(b,a),o.normal.toArray(m,g),m[g+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}function Fy(n){let e=new WeakMap;function t(o,a){return a===Rl?o.mapping=Zr:a===Pl&&(o.mapping=Jr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Rl||a===Pl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const u=new q_(l.height);return u.fromEquirectangularTexture(n,o),e.set(o,u),o.addEventListener("dispose",r),t(u.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Oy extends Vh{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Nr=4,mf=[.125,.215,.35,.446,.526,.582],lr=20,Ja=new Oy,gf=new ut;let Qa=null,el=0,tl=0,nl=!1;const sr=(1+Math.sqrt(5))/2,Dr=1/sr,vf=[new Z(-sr,Dr,0),new Z(sr,Dr,0),new Z(-Dr,0,sr),new Z(Dr,0,sr),new Z(0,sr,-Dr),new Z(0,sr,Dr),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class _f{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Qa=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qa,el,tl),this._renderer.xr.enabled=nl,e.scissorTest=!1,yo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zr||e.mapping===Jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qa=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:Hs,format:In,colorSpace:is,depthBuffer:!1},r=xf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xf(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=By(s)),this._blurMaterial=ky(s,e,t)}return r}_compileMaterial(e){const t=new yn(this._lodPlanes[0],e);this._renderer.compile(t,Ja)}_sceneToCubeUV(e,t,i,r){const a=new _n(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,d=c.toneMapping;c.getClearColor(gf),c.toneMapping=Bi,c.autoClear=!1;const p=new ws({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),v=new yn(new Xs,p);let M=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,M=!0):(p.color.copy(gf),M=!0);for(let h=0;h<6;h++){const b=h%3;b===0?(a.up.set(0,l[h],0),a.lookAt(u[h],0,0)):b===1?(a.up.set(0,0,l[h]),a.lookAt(0,u[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,u[h]));const x=this._cubeSize;yo(r,b*x,h>2?x:0,x,x),c.setRenderTarget(r),M&&c.render(v,a),c.render(e,a)}v.geometry.dispose(),v.material.dispose(),c.toneMapping=d,c.autoClear=f,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Zr||e.mapping===Jr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mf());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new yn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;yo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ja)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=vf[(r-s-1)%vf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,f=new yn(this._lodPlanes[r],u),d=u.uniforms,p=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*lr-1),M=s/v,m=isFinite(s)?1+Math.floor(c*M):lr;m>lr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lr}`);const h=[];let b=0;for(let R=0;R<lr;++R){const N=R/M,T=Math.exp(-N*N/2);h.push(T),R===0?b+=T:R<m&&(b+=2*T)}for(let R=0;R<h.length;R++)h[R]=h[R]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=v,d.mipInt.value=x-i;const g=this._sizeLods[r],D=3*g*(r>x-Nr?r-x+Nr:0),C=4*(this._cubeSize-g);yo(t,D,C,3*g,2*g),l.setRenderTarget(t),l.render(f,Ja)}}function By(n){const e=[],t=[],i=[];let r=n;const s=n-Nr+1+mf.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Nr?l=mf[o-n+Nr-1]:o===0&&(l=0),i.push(l);const u=1/(a-2),c=-u,f=1+u,d=[c,c,f,c,f,f,c,c,f,f,c,f],p=6,v=6,M=3,m=2,h=1,b=new Float32Array(M*v*p),x=new Float32Array(m*v*p),g=new Float32Array(h*v*p);for(let C=0;C<p;C++){const R=C%3*2/3-1,N=C>2?0:-1,T=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];b.set(T,M*v*C),x.set(d,m*v*C);const E=[C,C,C,C,C,C];g.set(E,h*v*C)}const D=new zn;D.setAttribute("position",new Yn(b,M)),D.setAttribute("uv",new Yn(x,m)),D.setAttribute("faceIndex",new Yn(g,h)),e.push(D),r>Nr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function xf(n,e,t){const i=new gr(n,e,t);return i.texture.mapping=ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ky(n,e,t){const i=new Float32Array(lr),r=new Z(0,1,0);return new Vi({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Mf(){return new Vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function yf(){return new Vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}function zy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,u=l===Rl||l===Pl,c=l===Zr||l===Jr;if(u||c){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new _f(n)),f=u?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return u&&p&&p.height>0||c&&p&&r(p)?(t===null&&(t=new _f(n)),f=u?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const u=6;for(let c=0;c<u;c++)a[c]!==void 0&&l++;return l===u}function s(a){const l=a.target;l.removeEventListener("dispose",s);const u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Hy(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&_s("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Vy(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const v in d.attributes)e.remove(d.attributes[v]);for(const v in d.morphAttributes){const M=d.morphAttributes[v];for(let m=0,h=M.length;m<h;m++)e.remove(M[m])}d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const v in d)e.update(d[v],n.ARRAY_BUFFER);const p=f.morphAttributes;for(const v in p){const M=p[v];for(let m=0,h=M.length;m<h;m++)e.update(M[m],n.ARRAY_BUFFER)}}function u(f){const d=[],p=f.index,v=f.attributes.position;let M=0;if(p!==null){const b=p.array;M=p.version;for(let x=0,g=b.length;x<g;x+=3){const D=b[x+0],C=b[x+1],R=b[x+2];d.push(D,C,C,R,R,D)}}else if(v!==void 0){const b=v.array;M=v.version;for(let x=0,g=b.length/3-1;x<g;x+=3){const D=x+0,C=x+1,R=x+2;d.push(D,C,C,R,R,D)}}else return;const m=new(Ih(d)?zh:kh)(d,1);m.version=M;const h=s.get(f);h&&e.remove(h),s.set(f,m)}function c(f){const d=s.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&u(f)}else u(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:c}}function Gy(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function u(d,p,v){v!==0&&(n.drawElementsInstanced(i,p,s,d*o,v),t.update(p,i,v))}function c(d,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,v);let m=0;for(let h=0;h<v;h++)m+=p[h];t.update(m,i,1)}function f(d,p,v,M){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)u(d[h]/o,p[h],M[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,M,0,v);let h=0;for(let b=0;b<v;b++)h+=p[b]*M[b];t.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function Wy(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $y(n,e,t){const i=new WeakMap,r=new At;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let T=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),M===!0&&(x=3);let g=a.attributes.position.count*x,D=1;g>e.maxTextureSize&&(D=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);const C=new Float32Array(g*D*4*f),R=new Nh(C,g,D,f);R.type=fi,R.needsUpdate=!0;const N=x*4;for(let E=0;E<f;E++){const U=m[E],k=h[E],q=b[E],re=g*D*4*E;for(let le=0;le<U.count;le++){const K=le*N;p===!0&&(r.fromBufferAttribute(U,le),C[re+K+0]=r.x,C[re+K+1]=r.y,C[re+K+2]=r.z,C[re+K+3]=0),v===!0&&(r.fromBufferAttribute(k,le),C[re+K+4]=r.x,C[re+K+5]=r.y,C[re+K+6]=r.z,C[re+K+7]=0),M===!0&&(r.fromBufferAttribute(q,le),C[re+K+8]=r.x,C[re+K+9]=r.y,C[re+K+10]=r.z,C[re+K+11]=q.itemSize===4?r.w:1)}}d={count:f,texture:R,size:new at(g,D)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let M=0;M<u.length;M++)p+=u[M];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Xy(n,e,t,i){let r=new WeakMap;function s(l){const u=i.render.frame,c=l.geometry,f=e.get(l,c);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function a(l){const u=l.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}class Xh extends nn{constructor(e,t,i,r,s,o,a,l,u,c=Vr){if(c!==Vr&&c!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Vr&&(i=mr),i===void 0&&c===es&&(i=Qr),super(null,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Nn,this.minFilter=l!==void 0?l:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const qh=new nn,Sf=new Xh(1,1),Yh=new Nh,jh=new L_,Kh=new Gh,Ef=[],bf=[],Tf=new Float32Array(16),Af=new Float32Array(9),wf=new Float32Array(4);function ss(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ef[r];if(s===void 0&&(s=new Float32Array(r),Ef[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pa(n,e){let t=bf[e];t===void 0&&(t=new Int32Array(e),bf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function jy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function Ky(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function Zy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,i))return;wf.set(i),n.uniformMatrix2fv(this.addr,!1,wf),Ut(t,i)}}function Jy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,i))return;Af.set(i),n.uniformMatrix3fv(this.addr,!1,Af),Ut(t,i)}}function Qy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,i))return;Tf.set(i),n.uniformMatrix4fv(this.addr,!1,Tf),Ut(t,i)}}function eS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function nS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function iS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function rS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function oS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function aS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function lS(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Sf.compareFunction=Dh,s=Sf):s=qh,t.setTexture2D(e||s,r)}function cS(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||jh,r)}function uS(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Kh,r)}function fS(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Yh,r)}function dS(n){switch(n){case 5126:return qy;case 35664:return Yy;case 35665:return jy;case 35666:return Ky;case 35674:return Zy;case 35675:return Jy;case 35676:return Qy;case 5124:case 35670:return eS;case 35667:case 35671:return tS;case 35668:case 35672:return nS;case 35669:case 35673:return iS;case 5125:return rS;case 36294:return sS;case 36295:return oS;case 36296:return aS;case 35678:case 36198:case 36298:case 36306:case 35682:return lS;case 35679:case 36299:case 36307:return cS;case 35680:case 36300:case 36308:case 36293:return uS;case 36289:case 36303:case 36311:case 36292:return fS}}function hS(n,e){n.uniform1fv(this.addr,e)}function pS(n,e){const t=ss(e,this.size,2);n.uniform2fv(this.addr,t)}function mS(n,e){const t=ss(e,this.size,3);n.uniform3fv(this.addr,t)}function gS(n,e){const t=ss(e,this.size,4);n.uniform4fv(this.addr,t)}function vS(n,e){const t=ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _S(n,e){const t=ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xS(n,e){const t=ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function MS(n,e){n.uniform1iv(this.addr,e)}function yS(n,e){n.uniform2iv(this.addr,e)}function SS(n,e){n.uniform3iv(this.addr,e)}function ES(n,e){n.uniform4iv(this.addr,e)}function bS(n,e){n.uniform1uiv(this.addr,e)}function TS(n,e){n.uniform2uiv(this.addr,e)}function AS(n,e){n.uniform3uiv(this.addr,e)}function wS(n,e){n.uniform4uiv(this.addr,e)}function CS(n,e,t){const i=this.cache,r=e.length,s=pa(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||qh,s[o])}function RS(n,e,t){const i=this.cache,r=e.length,s=pa(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||jh,s[o])}function PS(n,e,t){const i=this.cache,r=e.length,s=pa(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Kh,s[o])}function LS(n,e,t){const i=this.cache,r=e.length,s=pa(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Yh,s[o])}function DS(n){switch(n){case 5126:return hS;case 35664:return pS;case 35665:return mS;case 35666:return gS;case 35674:return vS;case 35675:return _S;case 35676:return xS;case 5124:case 35670:return MS;case 35667:case 35671:return yS;case 35668:case 35672:return SS;case 35669:case 35673:return ES;case 5125:return bS;case 36294:return TS;case 36295:return AS;case 36296:return wS;case 35678:case 36198:case 36298:case 36306:case 35682:return CS;case 35679:case 36299:case 36307:return RS;case 35680:case 36300:case 36308:case 36293:return PS;case 36289:case 36303:case 36311:case 36292:return LS}}class IS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dS(t.type)}}class US{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=DS(t.type)}}class NS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const il=/(\w+)(\])?(\[|\.)?/g;function Cf(n,e){n.seq.push(e),n.map[e.id]=e}function FS(n,e,t){const i=n.name,r=i.length;for(il.lastIndex=0;;){const s=il.exec(i),o=il.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Cf(t,u===void 0?new IS(a,n,e):new US(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new NS(a),Cf(t,f)),t=f}}}class ko{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);FS(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Rf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const OS=37297;let BS=0;function kS(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Pf=new Ke;function zS(n){tt._getMatrix(Pf,tt.workingColorSpace,n);const e=`mat3( ${Pf.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case fa:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Lf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+kS(n.getShaderSource(e),o)}else return r}function HS(n,e){const t=zS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function VS(n,e){let t;switch(e){case i_:t="Linear";break;case r_:t="Reinhard";break;case s_:t="Cineon";break;case o_:t="ACESFilmic";break;case l_:t="AgX";break;case c_:t="Neutral";break;case a_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const So=new Z;function GS(){tt.getLuminanceCoefficients(So);const n=So.x.toFixed(4),e=So.y.toFixed(4),t=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function $S(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function XS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xs(n){return n!==""}function Df(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function If(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qS=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(n){return n.replace(qS,jS)}const YS=new Map;function jS(n,e){let t=Ze[e];if(t===void 0){const i=YS.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return oc(t)}const KS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(n){return n.replace(KS,ZS)}function ZS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Nf(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function JS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function QS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zr:case Jr:e="ENVMAP_TYPE_CUBE";break;case ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function e1(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Jr:e="ENVMAP_MODE_REFRACTION";break}return e}function t1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mh:e="ENVMAP_BLENDING_MULTIPLY";break;case t_:e="ENVMAP_BLENDING_MIX";break;case n_:e="ENVMAP_BLENDING_ADD";break}return e}function n1(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function i1(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=JS(t),u=QS(t),c=e1(t),f=t1(t),d=n1(t),p=WS(t),v=$S(s),M=r.createProgram();let m,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(xs).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(xs).join(`
`),h.length>0&&(h+=`
`)):(m=[Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),h=[Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Bi?VS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,HS("linearToOutputTexel",t.outputColorSpace),GS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),o=oc(o),o=Df(o,t),o=If(o,t),a=oc(a),a=Df(a,t),a=If(a,t),o=Uf(o),a=Uf(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const x=b+m+o,g=b+h+a,D=Rf(r,r.VERTEX_SHADER,x),C=Rf(r,r.FRAGMENT_SHADER,g);r.attachShader(M,D),r.attachShader(M,C),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function R(U){if(n.debug.checkShaderErrors){const k=r.getProgramInfoLog(M).trim(),q=r.getShaderInfoLog(D).trim(),re=r.getShaderInfoLog(C).trim();let le=!0,K=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(le=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,M,D,C);else{const ue=Lf(r,D,"vertex"),j=Lf(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+ue+`
`+j)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(q===""||re==="")&&(K=!1);K&&(U.diagnostics={runnable:le,programLog:k,vertexShader:{log:q,prefix:m},fragmentShader:{log:re,prefix:h}})}r.deleteShader(D),r.deleteShader(C),N=new ko(r,M),T=XS(r,M)}let N;this.getUniforms=function(){return N===void 0&&R(this),N};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(M,OS)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BS++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=D,this.fragmentShader=C,this}let r1=0;class s1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new o1(e),t.set(e,i)),i}}class o1{constructor(e){this.id=r1++,this.code=e,this.usedTimes=0}}function a1(n,e,t,i,r,s,o){const a=new Oh,l=new s1,u=new Set,c=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(T){return u.add(T),T===0?"uv":`uv${T}`}function m(T,E,U,k,q){const re=k.fog,le=q.geometry,K=T.isMeshStandardMaterial?k.environment:null,ue=(T.isMeshStandardMaterial?t:e).get(T.envMap||K),j=ue&&ue.mapping===ua?ue.image.height:null,me=v[T.type];T.precision!==null&&(p=r.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const ye=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Re=ye!==void 0?ye.length:0;let ke=0;le.morphAttributes.position!==void 0&&(ke=1),le.morphAttributes.normal!==void 0&&(ke=2),le.morphAttributes.color!==void 0&&(ke=3);let Ge,ce,pe,Ae;if(me){const ct=$n[me];Ge=ct.vertexShader,ce=ct.fragmentShader}else Ge=T.vertexShader,ce=T.fragmentShader,l.update(T),pe=l.getVertexShaderID(T),Ae=l.getFragmentShaderID(T);const xe=n.getRenderTarget(),Oe=n.state.buffers.depth.getReversed(),Ne=q.isInstancedMesh===!0,We=q.isBatchedMesh===!0,ft=!!T.map,L=!!T.matcap,z=!!ue,w=!!T.aoMap,fe=!!T.lightMap,ie=!!T.bumpMap,F=!!T.normalMap,P=!!T.displacementMap,H=!!T.emissiveMap,V=!!T.metalnessMap,S=!!T.roughnessMap,y=T.anisotropy>0,O=T.clearcoat>0,Y=T.dispersion>0,ee=T.iridescence>0,J=T.sheen>0,W=T.transmission>0,B=y&&!!T.anisotropyMap,I=O&&!!T.clearcoatMap,he=O&&!!T.clearcoatNormalMap,ae=O&&!!T.clearcoatRoughnessMap,ge=ee&&!!T.iridescenceMap,Ce=ee&&!!T.iridescenceThicknessMap,Le=J&&!!T.sheenColorMap,_e=J&&!!T.sheenRoughnessMap,He=!!T.specularMap,$e=!!T.specularColorMap,lt=!!T.specularIntensityMap,G=W&&!!T.transmissionMap,Ee=W&&!!T.thicknessMap,oe=!!T.gradientMap,de=!!T.alphaMap,we=T.alphaTest>0,be=!!T.alphaHash,Ye=!!T.extensions;let yt=Bi;T.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(yt=n.toneMapping);const kt={shaderID:me,shaderType:T.type,shaderName:T.name,vertexShader:Ge,fragmentShader:ce,defines:T.defines,customVertexShaderID:pe,customFragmentShaderID:Ae,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:We,batchingColor:We&&q._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&q.instanceColor!==null,instancingMorph:Ne&&q.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:is,alphaToCoverage:!!T.alphaToCoverage,map:ft,matcap:L,envMap:z,envMapMode:z&&ue.mapping,envMapCubeUVHeight:j,aoMap:w,lightMap:fe,bumpMap:ie,normalMap:F,displacementMap:d&&P,emissiveMap:H,normalMapObjectSpace:F&&T.normalMapType===p_,normalMapTangentSpace:F&&T.normalMapType===h_,metalnessMap:V,roughnessMap:S,anisotropy:y,anisotropyMap:B,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:he,clearcoatRoughnessMap:ae,dispersion:Y,iridescence:ee,iridescenceMap:ge,iridescenceThicknessMap:Ce,sheen:J,sheenColorMap:Le,sheenRoughnessMap:_e,specularMap:He,specularColorMap:$e,specularIntensityMap:lt,transmission:W,transmissionMap:G,thicknessMap:Ee,gradientMap:oe,opaque:T.transparent===!1&&T.blending===Hr&&T.alphaToCoverage===!1,alphaMap:de,alphaTest:we,alphaHash:be,combine:T.combine,mapUv:ft&&M(T.map.channel),aoMapUv:w&&M(T.aoMap.channel),lightMapUv:fe&&M(T.lightMap.channel),bumpMapUv:ie&&M(T.bumpMap.channel),normalMapUv:F&&M(T.normalMap.channel),displacementMapUv:P&&M(T.displacementMap.channel),emissiveMapUv:H&&M(T.emissiveMap.channel),metalnessMapUv:V&&M(T.metalnessMap.channel),roughnessMapUv:S&&M(T.roughnessMap.channel),anisotropyMapUv:B&&M(T.anisotropyMap.channel),clearcoatMapUv:I&&M(T.clearcoatMap.channel),clearcoatNormalMapUv:he&&M(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&M(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&M(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&M(T.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&M(T.sheenColorMap.channel),sheenRoughnessMapUv:_e&&M(T.sheenRoughnessMap.channel),specularMapUv:He&&M(T.specularMap.channel),specularColorMapUv:$e&&M(T.specularColorMap.channel),specularIntensityMapUv:lt&&M(T.specularIntensityMap.channel),transmissionMapUv:G&&M(T.transmissionMap.channel),thicknessMapUv:Ee&&M(T.thicknessMap.channel),alphaMapUv:de&&M(T.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(F||y),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!le.attributes.uv&&(ft||de),fog:!!re,useFog:T.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Oe,skinning:q.isSkinnedMesh===!0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:ke,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:ft&&T.map.isVideoTexture===!0&&tt.getTransfer(T.map.colorSpace)===dt,decodeVideoTextureEmissive:H&&T.emissiveMap.isVideoTexture===!0&&tt.getTransfer(T.emissiveMap.colorSpace)===dt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ui,flipSided:T.side===tn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ye&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&T.extensions.multiDraw===!0||We)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return kt.vertexUv1s=u.has(1),kt.vertexUv2s=u.has(2),kt.vertexUv3s=u.has(3),u.clear(),kt}function h(T){const E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(const U in T.defines)E.push(U),E.push(T.defines[U]);return T.isRawShaderMaterial===!1&&(b(E,T),x(E,T),E.push(n.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function b(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function x(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function g(T){const E=v[T.type];let U;if(E){const k=$n[E];U=G_.clone(k.uniforms)}else U=T.uniforms;return U}function D(T,E){let U;for(let k=0,q=c.length;k<q;k++){const re=c[k];if(re.cacheKey===E){U=re,++U.usedTimes;break}}return U===void 0&&(U=new i1(n,E,T,s),c.push(U)),U}function C(T){if(--T.usedTimes===0){const E=c.indexOf(T);c[E]=c[c.length-1],c.pop(),T.destroy()}}function R(T){l.remove(T)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:g,acquireProgram:D,releaseProgram:C,releaseShaderCache:R,programs:c,dispose:N}}function l1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function c1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ff(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Of(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,p,v,M,m){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:v,renderOrder:f.renderOrder,z:M,group:m},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=v,h.renderOrder=f.renderOrder,h.z=M,h.group=m),e++,h}function a(f,d,p,v,M,m){const h=o(f,d,p,v,M,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(f,d,p,v,M,m){const h=o(f,d,p,v,M,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function u(f,d){t.length>1&&t.sort(f||c1),i.length>1&&i.sort(d||Ff),r.length>1&&r.sort(d||Ff)}function c(){for(let f=e,d=n.length;f<d;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:c,sort:u}}function u1(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Of,n.set(i,[o])):r>=s.length?(o=new Of,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function f1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new ut};break;case"SpotLight":t={position:new Z,direction:new Z,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function d1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let h1=0;function p1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function m1(n){const e=new f1,t=d1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Z);const r=new Z,s=new wt,o=new wt;function a(u){let c=0,f=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,v=0,M=0,m=0,h=0,b=0,x=0,g=0,D=0,C=0,R=0;u.sort(p1);for(let T=0,E=u.length;T<E;T++){const U=u[T],k=U.color,q=U.intensity,re=U.distance,le=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)c+=k.r*q,f+=k.g*q,d+=k.b*q;else if(U.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(U.sh.coefficients[K],q);R++}else if(U.isDirectionalLight){const K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const ue=U.shadow,j=t.get(U);j.shadowIntensity=ue.intensity,j.shadowBias=ue.bias,j.shadowNormalBias=ue.normalBias,j.shadowRadius=ue.radius,j.shadowMapSize=ue.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=le,i.directionalShadowMatrix[p]=U.shadow.matrix,b++}i.directional[p]=K,p++}else if(U.isSpotLight){const K=e.get(U);K.position.setFromMatrixPosition(U.matrixWorld),K.color.copy(k).multiplyScalar(q),K.distance=re,K.coneCos=Math.cos(U.angle),K.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),K.decay=U.decay,i.spot[M]=K;const ue=U.shadow;if(U.map&&(i.spotLightMap[D]=U.map,D++,ue.updateMatrices(U),U.castShadow&&C++),i.spotLightMatrix[M]=ue.matrix,U.castShadow){const j=t.get(U);j.shadowIntensity=ue.intensity,j.shadowBias=ue.bias,j.shadowNormalBias=ue.normalBias,j.shadowRadius=ue.radius,j.shadowMapSize=ue.mapSize,i.spotShadow[M]=j,i.spotShadowMap[M]=le,g++}M++}else if(U.isRectAreaLight){const K=e.get(U);K.color.copy(k).multiplyScalar(q),K.halfWidth.set(U.width*.5,0,0),K.halfHeight.set(0,U.height*.5,0),i.rectArea[m]=K,m++}else if(U.isPointLight){const K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),K.distance=U.distance,K.decay=U.decay,U.castShadow){const ue=U.shadow,j=t.get(U);j.shadowIntensity=ue.intensity,j.shadowBias=ue.bias,j.shadowNormalBias=ue.normalBias,j.shadowRadius=ue.radius,j.shadowMapSize=ue.mapSize,j.shadowCameraNear=ue.camera.near,j.shadowCameraFar=ue.camera.far,i.pointShadow[v]=j,i.pointShadowMap[v]=le,i.pointShadowMatrix[v]=U.shadow.matrix,x++}i.point[v]=K,v++}else if(U.isHemisphereLight){const K=e.get(U);K.skyColor.copy(U.color).multiplyScalar(q),K.groundColor.copy(U.groundColor).multiplyScalar(q),i.hemi[h]=K,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=d;const N=i.hash;(N.directionalLength!==p||N.pointLength!==v||N.spotLength!==M||N.rectAreaLength!==m||N.hemiLength!==h||N.numDirectionalShadows!==b||N.numPointShadows!==x||N.numSpotShadows!==g||N.numSpotMaps!==D||N.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=M,i.rectArea.length=m,i.point.length=v,i.hemi.length=h,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=g+D-C,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,N.directionalLength=p,N.pointLength=v,N.spotLength=M,N.rectAreaLength=m,N.hemiLength=h,N.numDirectionalShadows=b,N.numPointShadows=x,N.numSpotShadows=g,N.numSpotMaps=D,N.numLightProbes=R,i.version=h1++)}function l(u,c){let f=0,d=0,p=0,v=0,M=0;const m=c.matrixWorldInverse;for(let h=0,b=u.length;h<b;h++){const x=u[h];if(x.isDirectionalLight){const g=i.directional[f];g.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),f++}else if(x.isSpotLight){const g=i.spot[p];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const g=i.rectArea[v];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),g.halfWidth.set(x.width*.5,0,0),g.halfHeight.set(0,x.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){const g=i.point[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const g=i.hemi[M];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(m),M++}}}return{setup:a,setupView:l,state:i}}function Bf(n){const e=new m1(n),t=[],i=[];function r(c){u.camera=c,t.length=0,i.length=0}function s(c){t.push(c)}function o(c){i.push(c)}function a(){e.setup(t)}function l(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function g1(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Bf(n),e.set(r,[a])):s>=o.length?(a=new Bf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class v1 extends $s{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=f_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _1 extends $s{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
}`;function y1(n,e,t){let i=new Wh;const r=new at,s=new at,o=new At,a=new v1({depthPacking:d_}),l=new _1,u={},c=t.maxTextureSize,f={[Hi]:tn,[tn]:Hi,[ui]:ui},d=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:x1,fragmentShader:M1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const v=new zn;v.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new yn(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xh;let h=this.type;this.render=function(C,R,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const T=n.getRenderTarget(),E=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Oi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const q=h!==ri&&this.type===ri,re=h===ri&&this.type!==ri;for(let le=0,K=C.length;le<K;le++){const ue=C[le],j=ue.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);const me=j.getFrameExtents();if(r.multiply(me),s.copy(j.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/me.x),r.x=s.x*me.x,j.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/me.y),r.y=s.y*me.y,j.mapSize.y=s.y)),j.map===null||q===!0||re===!0){const Re=this.type!==ri?{minFilter:Nn,magFilter:Nn}:{};j.map!==null&&j.map.dispose(),j.map=new gr(r.x,r.y,Re),j.map.texture.name=ue.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();const ye=j.getViewportCount();for(let Re=0;Re<ye;Re++){const ke=j.getViewport(Re);o.set(s.x*ke.x,s.y*ke.y,s.x*ke.z,s.y*ke.w),k.viewport(o),j.updateMatrices(ue,Re),i=j.getFrustum(),g(R,N,j.camera,ue,this.type)}j.isPointLightShadow!==!0&&this.type===ri&&b(j,N),j.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(T,E,U)};function b(C,R){const N=e.update(M);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new gr(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,N,d,M,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,N,p,M,null)}function x(C,R,N,T){let E=null;const U=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)E=U;else if(E=N.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const k=E.uuid,q=R.uuid;let re=u[k];re===void 0&&(re={},u[k]=re);let le=re[q];le===void 0&&(le=E.clone(),re[q]=le,R.addEventListener("dispose",D)),E=le}if(E.visible=R.visible,E.wireframe=R.wireframe,T===ri?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:f[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,N.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const k=n.properties.get(E);k.light=N}return E}function g(C,R,N,T,E){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&E===ri)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);const q=e.update(C),re=C.material;if(Array.isArray(re)){const le=q.groups;for(let K=0,ue=le.length;K<ue;K++){const j=le[K],me=re[j.materialIndex];if(me&&me.visible){const ye=x(C,me,T,E);C.onBeforeShadow(n,C,R,N,q,ye,j),n.renderBufferDirect(N,null,q,ye,C,j),C.onAfterShadow(n,C,R,N,q,ye,j)}}}else if(re.visible){const le=x(C,re,T,E);C.onBeforeShadow(n,C,R,N,q,le,null),n.renderBufferDirect(N,null,q,le,C,null),C.onAfterShadow(n,C,R,N,q,le,null)}}const k=C.children;for(let q=0,re=k.length;q<re;q++)g(k[q],R,N,T,E)}function D(C){C.target.removeEventListener("dispose",D);for(const N in u){const T=u[N],E=C.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}const S1={[Sl]:El,[bl]:wl,[Tl]:Cl,[Kr]:Al,[El]:Sl,[wl]:bl,[Cl]:Tl,[Al]:Kr};function E1(n,e){function t(){let G=!1;const Ee=new At;let oe=null;const de=new At(0,0,0,0);return{setMask:function(we){oe!==we&&!G&&(n.colorMask(we,we,we,we),oe=we)},setLocked:function(we){G=we},setClear:function(we,be,Ye,yt,kt){kt===!0&&(we*=yt,be*=yt,Ye*=yt),Ee.set(we,be,Ye,yt),de.equals(Ee)===!1&&(n.clearColor(we,be,Ye,yt),de.copy(Ee))},reset:function(){G=!1,oe=null,de.set(-1,0,0,0)}}}function i(){let G=!1,Ee=!1,oe=null,de=null,we=null;return{setReversed:function(be){if(Ee!==be){const Ye=e.get("EXT_clip_control");Ee?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const yt=we;we=null,this.setClear(yt)}Ee=be},getReversed:function(){return Ee},setTest:function(be){be?xe(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(be){oe!==be&&!G&&(n.depthMask(be),oe=be)},setFunc:function(be){if(Ee&&(be=S1[be]),de!==be){switch(be){case Sl:n.depthFunc(n.NEVER);break;case El:n.depthFunc(n.ALWAYS);break;case bl:n.depthFunc(n.LESS);break;case Kr:n.depthFunc(n.LEQUAL);break;case Tl:n.depthFunc(n.EQUAL);break;case Al:n.depthFunc(n.GEQUAL);break;case wl:n.depthFunc(n.GREATER);break;case Cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=be}},setLocked:function(be){G=be},setClear:function(be){we!==be&&(Ee&&(be=1-be),n.clearDepth(be),we=be)},reset:function(){G=!1,oe=null,de=null,we=null,Ee=!1}}}function r(){let G=!1,Ee=null,oe=null,de=null,we=null,be=null,Ye=null,yt=null,kt=null;return{setTest:function(ct){G||(ct?xe(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(ct){Ee!==ct&&!G&&(n.stencilMask(ct),Ee=ct)},setFunc:function(ct,An,jn){(oe!==ct||de!==An||we!==jn)&&(n.stencilFunc(ct,An,jn),oe=ct,de=An,we=jn)},setOp:function(ct,An,jn){(be!==ct||Ye!==An||yt!==jn)&&(n.stencilOp(ct,An,jn),be=ct,Ye=An,yt=jn)},setLocked:function(ct){G=ct},setClear:function(ct){kt!==ct&&(n.clearStencil(ct),kt=ct)},reset:function(){G=!1,Ee=null,oe=null,de=null,we=null,be=null,Ye=null,yt=null,kt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,u=new WeakMap;let c={},f={},d=new WeakMap,p=[],v=null,M=!1,m=null,h=null,b=null,x=null,g=null,D=null,C=null,R=new ut(0,0,0),N=0,T=!1,E=null,U=null,k=null,q=null,re=null;const le=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,ue=0;const j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(j)[1]),K=ue>=1):j.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),K=ue>=2);let me=null,ye={};const Re=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),Ge=new At().fromArray(Re),ce=new At().fromArray(ke);function pe(G,Ee,oe,de){const we=new Uint8Array(4),be=n.createTexture();n.bindTexture(G,be),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<oe;Ye++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Ee,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(Ee+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return be}const Ae={};Ae[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(n.DEPTH_TEST),o.setFunc(Kr),ie(!1),F(Hu),xe(n.CULL_FACE),w(Oi);function xe(G){c[G]!==!0&&(n.enable(G),c[G]=!0)}function Oe(G){c[G]!==!1&&(n.disable(G),c[G]=!1)}function Ne(G,Ee){return f[G]!==Ee?(n.bindFramebuffer(G,Ee),f[G]=Ee,G===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ee),G===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ee),!0):!1}function We(G,Ee){let oe=p,de=!1;if(G){oe=d.get(Ee),oe===void 0&&(oe=[],d.set(Ee,oe));const we=G.textures;if(oe.length!==we.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Ye=we.length;be<Ye;be++)oe[be]=n.COLOR_ATTACHMENT0+be;oe.length=we.length,de=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,de=!0);de&&n.drawBuffers(oe)}function ft(G){return v!==G?(n.useProgram(G),v=G,!0):!1}const L={[ar]:n.FUNC_ADD,[Bv]:n.FUNC_SUBTRACT,[kv]:n.FUNC_REVERSE_SUBTRACT};L[zv]=n.MIN,L[Hv]=n.MAX;const z={[Vv]:n.ZERO,[Gv]:n.ONE,[Wv]:n.SRC_COLOR,[Ml]:n.SRC_ALPHA,[Kv]:n.SRC_ALPHA_SATURATE,[Yv]:n.DST_COLOR,[Xv]:n.DST_ALPHA,[$v]:n.ONE_MINUS_SRC_COLOR,[yl]:n.ONE_MINUS_SRC_ALPHA,[jv]:n.ONE_MINUS_DST_COLOR,[qv]:n.ONE_MINUS_DST_ALPHA,[Zv]:n.CONSTANT_COLOR,[Jv]:n.ONE_MINUS_CONSTANT_COLOR,[Qv]:n.CONSTANT_ALPHA,[e_]:n.ONE_MINUS_CONSTANT_ALPHA};function w(G,Ee,oe,de,we,be,Ye,yt,kt,ct){if(G===Oi){M===!0&&(Oe(n.BLEND),M=!1);return}if(M===!1&&(xe(n.BLEND),M=!0),G!==Ov){if(G!==m||ct!==T){if((h!==ar||g!==ar)&&(n.blendEquation(n.FUNC_ADD),h=ar,g=ar),ct)switch(G){case Hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vu:n.blendFunc(n.ONE,n.ONE);break;case Gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,x=null,D=null,C=null,R.set(0,0,0),N=0,m=G,T=ct}return}we=we||Ee,be=be||oe,Ye=Ye||de,(Ee!==h||we!==g)&&(n.blendEquationSeparate(L[Ee],L[we]),h=Ee,g=we),(oe!==b||de!==x||be!==D||Ye!==C)&&(n.blendFuncSeparate(z[oe],z[de],z[be],z[Ye]),b=oe,x=de,D=be,C=Ye),(yt.equals(R)===!1||kt!==N)&&(n.blendColor(yt.r,yt.g,yt.b,kt),R.copy(yt),N=kt),m=G,T=!1}function fe(G,Ee){G.side===ui?Oe(n.CULL_FACE):xe(n.CULL_FACE);let oe=G.side===tn;Ee&&(oe=!oe),ie(oe),G.blending===Hr&&G.transparent===!1?w(Oi):w(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);const de=G.stencilWrite;a.setTest(de),de&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),H(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(G){E!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),E=G)}function F(G){G!==Uv?(xe(n.CULL_FACE),G!==U&&(G===Hu?n.cullFace(n.BACK):G===Nv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),U=G}function P(G){G!==k&&(K&&n.lineWidth(G),k=G)}function H(G,Ee,oe){G?(xe(n.POLYGON_OFFSET_FILL),(q!==Ee||re!==oe)&&(n.polygonOffset(Ee,oe),q=Ee,re=oe)):Oe(n.POLYGON_OFFSET_FILL)}function V(G){G?xe(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function S(G){G===void 0&&(G=n.TEXTURE0+le-1),me!==G&&(n.activeTexture(G),me=G)}function y(G,Ee,oe){oe===void 0&&(me===null?oe=n.TEXTURE0+le-1:oe=me);let de=ye[oe];de===void 0&&(de={type:void 0,texture:void 0},ye[oe]=de),(de.type!==G||de.texture!==Ee)&&(me!==oe&&(n.activeTexture(oe),me=oe),n.bindTexture(G,Ee||Ae[G]),de.type=G,de.texture=Ee)}function O(){const G=ye[me];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function W(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function B(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function I(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(G){Ge.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Ge.copy(G))}function _e(G){ce.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ce.copy(G))}function He(G,Ee){let oe=u.get(Ee);oe===void 0&&(oe=new WeakMap,u.set(Ee,oe));let de=oe.get(G);de===void 0&&(de=n.getUniformBlockIndex(Ee,G.name),oe.set(G,de))}function $e(G,Ee){const de=u.get(Ee).get(G);l.get(Ee)!==de&&(n.uniformBlockBinding(Ee,de,G.__bindingPointIndex),l.set(Ee,de))}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},me=null,ye={},f={},d=new WeakMap,p=[],v=null,M=!1,m=null,h=null,b=null,x=null,g=null,D=null,C=null,R=new ut(0,0,0),N=0,T=!1,E=null,U=null,k=null,q=null,re=null,Ge.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:xe,disable:Oe,bindFramebuffer:Ne,drawBuffers:We,useProgram:ft,setBlending:w,setMaterial:fe,setFlipSided:ie,setCullFace:F,setLineWidth:P,setPolygonOffset:H,setScissorTest:V,activeTexture:S,bindTexture:y,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:ee,texImage2D:ge,texImage3D:Ce,updateUBOMapping:He,uniformBlockBinding:$e,texStorage2D:he,texStorage3D:ae,texSubImage2D:J,texSubImage3D:W,compressedTexSubImage2D:B,compressedTexSubImage3D:I,scissor:Le,viewport:_e,reset:lt}}function kf(n,e,t,i){const r=b1(i);switch(t){case Th:return n*e;case wh:return n*e;case Ch:return n*e*2;case Rh:return n*e/r.components*r.byteLength;case Uc:return n*e/r.components*r.byteLength;case Ph:return n*e*2/r.components*r.byteLength;case Nc:return n*e*2/r.components*r.byteLength;case Ah:return n*e*3/r.components*r.byteLength;case In:return n*e*4/r.components*r.byteLength;case Fc:return n*e*4/r.components*r.byteLength;case Uo:case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:case Fl:return Math.max(n,16)*Math.max(e,8)/4;case Il:case Nl:return Math.max(n,8)*Math.max(e,8)/2;case Ol:case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bo:case ec:case tc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lh:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ic:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b1(n){switch(n){case vi:case Sh:return{byteLength:1,components:1};case Ns:case Eh:case Hs:return{byteLength:2,components:1};case Dc:case Ic:return{byteLength:2,components:4};case mr:case Lc:case fi:return{byteLength:4,components:1};case bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function T1(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new at,c=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(S,y){return p?new OffscreenCanvas(S,y):Ko("canvas")}function M(S,y,O){let Y=1;const ee=V(S);if((ee.width>O||ee.height>O)&&(Y=O/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const J=Math.floor(Y*ee.width),W=Math.floor(Y*ee.height);f===void 0&&(f=v(J,W));const B=y?v(J,W):f;return B.width=J,B.height=W,B.getContext("2d").drawImage(S,0,0,J,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+J+"x"+W+")."),B}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),S;return S}function m(S){return S.generateMipmaps}function h(S){n.generateMipmap(S)}function b(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(S,y,O,Y,ee=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let J=y;if(y===n.RED&&(O===n.FLOAT&&(J=n.R32F),O===n.HALF_FLOAT&&(J=n.R16F),O===n.UNSIGNED_BYTE&&(J=n.R8)),y===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.R8UI),O===n.UNSIGNED_SHORT&&(J=n.R16UI),O===n.UNSIGNED_INT&&(J=n.R32UI),O===n.BYTE&&(J=n.R8I),O===n.SHORT&&(J=n.R16I),O===n.INT&&(J=n.R32I)),y===n.RG&&(O===n.FLOAT&&(J=n.RG32F),O===n.HALF_FLOAT&&(J=n.RG16F),O===n.UNSIGNED_BYTE&&(J=n.RG8)),y===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RG8UI),O===n.UNSIGNED_SHORT&&(J=n.RG16UI),O===n.UNSIGNED_INT&&(J=n.RG32UI),O===n.BYTE&&(J=n.RG8I),O===n.SHORT&&(J=n.RG16I),O===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGB8UI),O===n.UNSIGNED_SHORT&&(J=n.RGB16UI),O===n.UNSIGNED_INT&&(J=n.RGB32UI),O===n.BYTE&&(J=n.RGB8I),O===n.SHORT&&(J=n.RGB16I),O===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),O===n.UNSIGNED_INT&&(J=n.RGBA32UI),O===n.BYTE&&(J=n.RGBA8I),O===n.SHORT&&(J=n.RGBA16I),O===n.INT&&(J=n.RGBA32I)),y===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),y===n.RGBA){const W=ee?fa:tt.getTransfer(Y);O===n.FLOAT&&(J=n.RGBA32F),O===n.HALF_FLOAT&&(J=n.RGBA16F),O===n.UNSIGNED_BYTE&&(J=W===dt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function g(S,y){let O;return S?y===null||y===mr||y===Qr?O=n.DEPTH24_STENCIL8:y===fi?O=n.DEPTH32F_STENCIL8:y===Ns&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===mr||y===Qr?O=n.DEPTH_COMPONENT24:y===fi?O=n.DEPTH_COMPONENT32F:y===Ns&&(O=n.DEPTH_COMPONENT16),O}function D(S,y){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Nn&&S.minFilter!==Xn?Math.log2(Math.max(y.width,y.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?y.mipmaps.length:1}function C(S){const y=S.target;y.removeEventListener("dispose",C),N(y),y.isVideoTexture&&c.delete(y)}function R(S){const y=S.target;y.removeEventListener("dispose",R),E(y)}function N(S){const y=i.get(S);if(y.__webglInit===void 0)return;const O=S.source,Y=d.get(O);if(Y){const ee=Y[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&T(S),Object.keys(Y).length===0&&d.delete(O)}i.remove(S)}function T(S){const y=i.get(S);n.deleteTexture(y.__webglTexture);const O=S.source,Y=d.get(O);delete Y[y.__cacheKey],o.memory.textures--}function E(S){const y=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let ee=0;ee<y.__webglFramebuffer[Y].length;ee++)n.deleteFramebuffer(y.__webglFramebuffer[Y][ee]);else n.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)n.deleteFramebuffer(y.__webglFramebuffer[Y]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=S.textures;for(let Y=0,ee=O.length;Y<ee;Y++){const J=i.get(O[Y]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(O[Y])}i.remove(S)}let U=0;function k(){U=0}function q(){const S=U;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),U+=1,S}function re(S){const y=[];return y.push(S.wrapS),y.push(S.wrapT),y.push(S.wrapR||0),y.push(S.magFilter),y.push(S.minFilter),y.push(S.anisotropy),y.push(S.internalFormat),y.push(S.format),y.push(S.type),y.push(S.generateMipmaps),y.push(S.premultiplyAlpha),y.push(S.flipY),y.push(S.unpackAlignment),y.push(S.colorSpace),y.join()}function le(S,y){const O=i.get(S);if(S.isVideoTexture&&P(S),S.isRenderTargetTexture===!1&&S.version>0&&O.__version!==S.version){const Y=S.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(O,S,y);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+y)}function K(S,y){const O=i.get(S);if(S.version>0&&O.__version!==S.version){ce(O,S,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+y)}function ue(S,y){const O=i.get(S);if(S.version>0&&O.__version!==S.version){ce(O,S,y);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+y)}function j(S,y){const O=i.get(S);if(S.version>0&&O.__version!==S.version){pe(O,S,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+y)}const me={[Ll]:n.REPEAT,[cr]:n.CLAMP_TO_EDGE,[Dl]:n.MIRRORED_REPEAT},ye={[Nn]:n.NEAREST,[u_]:n.NEAREST_MIPMAP_NEAREST,[to]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[Ra]:n.LINEAR_MIPMAP_NEAREST,[ur]:n.LINEAR_MIPMAP_LINEAR},Re={[m_]:n.NEVER,[y_]:n.ALWAYS,[g_]:n.LESS,[Dh]:n.LEQUAL,[v_]:n.EQUAL,[M_]:n.GEQUAL,[__]:n.GREATER,[x_]:n.NOTEQUAL};function ke(S,y){if(y.type===fi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Xn||y.magFilter===Ra||y.magFilter===to||y.magFilter===ur||y.minFilter===Xn||y.minFilter===Ra||y.minFilter===to||y.minFilter===ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,me[y.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,me[y.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,me[y.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,ye[y.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,ye[y.minFilter]),y.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,Re[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Nn||y.minFilter!==to&&y.minFilter!==ur||y.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ge(S,y){let O=!1;S.__webglInit===void 0&&(S.__webglInit=!0,y.addEventListener("dispose",C));const Y=y.source;let ee=d.get(Y);ee===void 0&&(ee={},d.set(Y,ee));const J=re(y);if(J!==S.__cacheKey){ee[J]===void 0&&(ee[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),ee[J].usedTimes++;const W=ee[S.__cacheKey];W!==void 0&&(ee[S.__cacheKey].usedTimes--,W.usedTimes===0&&T(y)),S.__cacheKey=J,S.__webglTexture=ee[J].texture}return O}function ce(S,y,O){let Y=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=n.TEXTURE_3D);const ee=Ge(S,y),J=y.source;t.bindTexture(Y,S.__webglTexture,n.TEXTURE0+O);const W=i.get(J);if(J.version!==W.__version||ee===!0){t.activeTexture(n.TEXTURE0+O);const B=tt.getPrimaries(tt.workingColorSpace),I=y.colorSpace===Ii?null:tt.getPrimaries(y.colorSpace),he=y.colorSpace===Ii||B===I?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let ae=M(y.image,!1,r.maxTextureSize);ae=H(y,ae);const ge=s.convert(y.format,y.colorSpace),Ce=s.convert(y.type);let Le=x(y.internalFormat,ge,Ce,y.colorSpace,y.isVideoTexture);ke(Y,y);let _e;const He=y.mipmaps,$e=y.isVideoTexture!==!0,lt=W.__version===void 0||ee===!0,G=J.dataReady,Ee=D(y,ae);if(y.isDepthTexture)Le=g(y.format===es,y.type),lt&&($e?t.texStorage2D(n.TEXTURE_2D,1,Le,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Le,ae.width,ae.height,0,ge,Ce,null));else if(y.isDataTexture)if(He.length>0){$e&&lt&&t.texStorage2D(n.TEXTURE_2D,Ee,Le,He[0].width,He[0].height);for(let oe=0,de=He.length;oe<de;oe++)_e=He[oe],$e?G&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,_e.width,_e.height,ge,Ce,_e.data):t.texImage2D(n.TEXTURE_2D,oe,Le,_e.width,_e.height,0,ge,Ce,_e.data);y.generateMipmaps=!1}else $e?(lt&&t.texStorage2D(n.TEXTURE_2D,Ee,Le,ae.width,ae.height),G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae.width,ae.height,ge,Ce,ae.data)):t.texImage2D(n.TEXTURE_2D,0,Le,ae.width,ae.height,0,ge,Ce,ae.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){$e&&lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Le,He[0].width,He[0].height,ae.depth);for(let oe=0,de=He.length;oe<de;oe++)if(_e=He[oe],y.format!==In)if(ge!==null)if($e){if(G)if(y.layerUpdates.size>0){const we=kf(_e.width,_e.height,y.format,y.type);for(const be of y.layerUpdates){const Ye=_e.data.subarray(be*we/_e.data.BYTES_PER_ELEMENT,(be+1)*we/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,be,_e.width,_e.height,1,ge,Ye)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,_e.width,_e.height,ae.depth,ge,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Le,_e.width,_e.height,ae.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?G&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,_e.width,_e.height,ae.depth,ge,Ce,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Le,_e.width,_e.height,ae.depth,0,ge,Ce,_e.data)}else{$e&&lt&&t.texStorage2D(n.TEXTURE_2D,Ee,Le,He[0].width,He[0].height);for(let oe=0,de=He.length;oe<de;oe++)_e=He[oe],y.format!==In?ge!==null?$e?G&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,_e.width,_e.height,ge,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?G&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,_e.width,_e.height,ge,Ce,_e.data):t.texImage2D(n.TEXTURE_2D,oe,Le,_e.width,_e.height,0,ge,Ce,_e.data)}else if(y.isDataArrayTexture)if($e){if(lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Le,ae.width,ae.height,ae.depth),G)if(y.layerUpdates.size>0){const oe=kf(ae.width,ae.height,y.format,y.type);for(const de of y.layerUpdates){const we=ae.data.subarray(de*oe/ae.data.BYTES_PER_ELEMENT,(de+1)*oe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,ae.width,ae.height,1,ge,Ce,we)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ge,Ce,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,ae.width,ae.height,ae.depth,0,ge,Ce,ae.data);else if(y.isData3DTexture)$e?(lt&&t.texStorage3D(n.TEXTURE_3D,Ee,Le,ae.width,ae.height,ae.depth),G&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ge,Ce,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Le,ae.width,ae.height,ae.depth,0,ge,Ce,ae.data);else if(y.isFramebufferTexture){if(lt)if($e)t.texStorage2D(n.TEXTURE_2D,Ee,Le,ae.width,ae.height);else{let oe=ae.width,de=ae.height;for(let we=0;we<Ee;we++)t.texImage2D(n.TEXTURE_2D,we,Le,oe,de,0,ge,Ce,null),oe>>=1,de>>=1}}else if(He.length>0){if($e&&lt){const oe=V(He[0]);t.texStorage2D(n.TEXTURE_2D,Ee,Le,oe.width,oe.height)}for(let oe=0,de=He.length;oe<de;oe++)_e=He[oe],$e?G&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ge,Ce,_e):t.texImage2D(n.TEXTURE_2D,oe,Le,ge,Ce,_e);y.generateMipmaps=!1}else if($e){if(lt){const oe=V(ae);t.texStorage2D(n.TEXTURE_2D,Ee,Le,oe.width,oe.height)}G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Ce,ae)}else t.texImage2D(n.TEXTURE_2D,0,Le,ge,Ce,ae);m(y)&&h(Y),W.__version=J.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function pe(S,y,O){if(y.image.length!==6)return;const Y=Ge(S,y),ee=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+O);const J=i.get(ee);if(ee.version!==J.__version||Y===!0){t.activeTexture(n.TEXTURE0+O);const W=tt.getPrimaries(tt.workingColorSpace),B=y.colorSpace===Ii?null:tt.getPrimaries(y.colorSpace),I=y.colorSpace===Ii||W===B?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,I);const he=y.isCompressedTexture||y.image[0].isCompressedTexture,ae=y.image[0]&&y.image[0].isDataTexture,ge=[];for(let de=0;de<6;de++)!he&&!ae?ge[de]=M(y.image[de],!0,r.maxCubemapSize):ge[de]=ae?y.image[de].image:y.image[de],ge[de]=H(y,ge[de]);const Ce=ge[0],Le=s.convert(y.format,y.colorSpace),_e=s.convert(y.type),He=x(y.internalFormat,Le,_e,y.colorSpace),$e=y.isVideoTexture!==!0,lt=J.__version===void 0||Y===!0,G=ee.dataReady;let Ee=D(y,Ce);ke(n.TEXTURE_CUBE_MAP,y);let oe;if(he){$e&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,He,Ce.width,Ce.height);for(let de=0;de<6;de++){oe=ge[de].mipmaps;for(let we=0;we<oe.length;we++){const be=oe[we];y.format!==In?Le!==null?$e?G&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we,0,0,be.width,be.height,Le,be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we,He,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we,0,0,be.width,be.height,Le,_e,be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we,He,be.width,be.height,0,Le,_e,be.data)}}}else{if(oe=y.mipmaps,$e&&lt){oe.length>0&&Ee++;const de=V(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,He,de.width,de.height)}for(let de=0;de<6;de++)if(ae){$e?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ge[de].width,ge[de].height,Le,_e,ge[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,He,ge[de].width,ge[de].height,0,Le,_e,ge[de].data);for(let we=0;we<oe.length;we++){const Ye=oe[we].image[de].image;$e?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we+1,0,0,Ye.width,Ye.height,Le,_e,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we+1,He,Ye.width,Ye.height,0,Le,_e,Ye.data)}}else{$e?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Le,_e,ge[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,He,Le,_e,ge[de]);for(let we=0;we<oe.length;we++){const be=oe[we];$e?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we+1,0,0,Le,_e,be.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we+1,He,Le,_e,be.image[de])}}}m(y)&&h(n.TEXTURE_CUBE_MAP),J.__version=ee.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function Ae(S,y,O,Y,ee,J){const W=s.convert(O.format,O.colorSpace),B=s.convert(O.type),I=x(O.internalFormat,W,B,O.colorSpace),he=i.get(y),ae=i.get(O);if(ae.__renderTarget=y,!he.__hasExternalTextures){const ge=Math.max(1,y.width>>J),Ce=Math.max(1,y.height>>J);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,I,ge,Ce,y.depth,0,W,B,null):t.texImage2D(ee,J,I,ge,Ce,0,W,B,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),F(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,ee,ae.__webglTexture,0,ie(y)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,ee,ae.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(S,y,O){if(n.bindRenderbuffer(n.RENDERBUFFER,S),y.depthBuffer){const Y=y.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,J=g(y.stencilBuffer,ee),W=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=ie(y);F(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B,J,y.width,y.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,B,J,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,J,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,S)}else{const Y=y.textures;for(let ee=0;ee<Y.length;ee++){const J=Y[ee],W=s.convert(J.format,J.colorSpace),B=s.convert(J.type),I=x(J.internalFormat,W,B,J.colorSpace),he=ie(y);O&&F(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,I,y.width,y.height):F(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,I,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,I,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(S,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),le(y.depthTexture,0);const ee=Y.__webglTexture,J=ie(y);if(y.depthTexture.format===Vr)F(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(y.depthTexture.format===es)F(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ne(S){const y=i.get(S),O=S.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==S.depthTexture){const Y=S.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){const ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=Y}if(S.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Oe(y.__webglFramebuffer,S)}else if(O){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=n.createRenderbuffer(),xe(y.__webglDepthbuffer[Y],S,!1);else{const ee=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,J)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),xe(y.__webglDepthbuffer,S,!1);else{const Y=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(S,y,O){const Y=i.get(S);y!==void 0&&Ae(Y.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ne(S)}function ft(S){const y=S.texture,O=i.get(S),Y=i.get(y);S.addEventListener("dispose",R);const ee=S.textures,J=S.isWebGLCubeRenderTarget===!0,W=ee.length>1;if(W||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=y.version,o.memory.textures++),J){O.__webglFramebuffer=[];for(let B=0;B<6;B++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[B]=[];for(let I=0;I<y.mipmaps.length;I++)O.__webglFramebuffer[B][I]=n.createFramebuffer()}else O.__webglFramebuffer[B]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let B=0;B<y.mipmaps.length;B++)O.__webglFramebuffer[B]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(W)for(let B=0,I=ee.length;B<I;B++){const he=i.get(ee[B]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),o.memory.textures++)}if(S.samples>0&&F(S)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let B=0;B<ee.length;B++){const I=ee[B];O.__webglColorRenderbuffer[B]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[B]);const he=s.convert(I.format,I.colorSpace),ae=s.convert(I.type),ge=x(I.internalFormat,he,ae,I.colorSpace,S.isXRRenderTarget===!0),Ce=ie(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,ge,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,O.__webglColorRenderbuffer[B])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),xe(O.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),ke(n.TEXTURE_CUBE_MAP,y);for(let B=0;B<6;B++)if(y.mipmaps&&y.mipmaps.length>0)for(let I=0;I<y.mipmaps.length;I++)Ae(O.__webglFramebuffer[B][I],S,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,I);else Ae(O.__webglFramebuffer[B],S,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);m(y)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(W){for(let B=0,I=ee.length;B<I;B++){const he=ee[B],ae=i.get(he);t.bindTexture(n.TEXTURE_2D,ae.__webglTexture),ke(n.TEXTURE_2D,he),Ae(O.__webglFramebuffer,S,he,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,0),m(he)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let B=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(B=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,Y.__webglTexture),ke(B,y),y.mipmaps&&y.mipmaps.length>0)for(let I=0;I<y.mipmaps.length;I++)Ae(O.__webglFramebuffer[I],S,y,n.COLOR_ATTACHMENT0,B,I);else Ae(O.__webglFramebuffer,S,y,n.COLOR_ATTACHMENT0,B,0);m(y)&&h(B),t.unbindTexture()}S.depthBuffer&&Ne(S)}function L(S){const y=S.textures;for(let O=0,Y=y.length;O<Y;O++){const ee=y[O];if(m(ee)){const J=b(S),W=i.get(ee).__webglTexture;t.bindTexture(J,W),h(J),t.unbindTexture()}}}const z=[],w=[];function fe(S){if(S.samples>0){if(F(S)===!1){const y=S.textures,O=S.width,Y=S.height;let ee=n.COLOR_BUFFER_BIT;const J=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=i.get(S),B=y.length>1;if(B)for(let I=0;I<y.length;I++)t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,W.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let I=0;I<y.length;I++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),B){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,W.__webglColorRenderbuffer[I]);const he=i.get(y[I]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,O,Y,0,0,O,Y,ee,n.NEAREST),l===!0&&(z.length=0,w.length=0,z.push(n.COLOR_ATTACHMENT0+I),S.depthBuffer&&S.resolveDepthBuffer===!1&&(z.push(J),w.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,w)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,z))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),B)for(let I=0;I<y.length;I++){t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,W.__webglColorRenderbuffer[I]);const he=i.get(y[I]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,W.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){const y=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ie(S){return Math.min(r.maxSamples,S.samples)}function F(S){const y=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function P(S){const y=o.render.frame;c.get(S)!==y&&(c.set(S,y),S.update())}function H(S,y){const O=S.colorSpace,Y=S.format,ee=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||O!==is&&O!==Ii&&(tt.getTransfer(O)===dt?(Y!==In||ee!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function V(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(u.width=S.naturalWidth||S.width,u.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(u.width=S.displayWidth,u.height=S.displayHeight):(u.width=S.width,u.height=S.height),u}this.allocateTextureUnit=q,this.resetTextureUnits=k,this.setTexture2D=le,this.setTexture2DArray=K,this.setTexture3D=ue,this.setTextureCube=j,this.rebindTextures=We,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=F}function A1(n,e){function t(i,r=Ii){let s;const o=tt.getTransfer(r);if(i===vi)return n.UNSIGNED_BYTE;if(i===Dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ic)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sh)return n.BYTE;if(i===Eh)return n.SHORT;if(i===Ns)return n.UNSIGNED_SHORT;if(i===Lc)return n.INT;if(i===mr)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===Hs)return n.HALF_FLOAT;if(i===Th)return n.ALPHA;if(i===Ah)return n.RGB;if(i===In)return n.RGBA;if(i===wh)return n.LUMINANCE;if(i===Ch)return n.LUMINANCE_ALPHA;if(i===Vr)return n.DEPTH_COMPONENT;if(i===es)return n.DEPTH_STENCIL;if(i===Rh)return n.RED;if(i===Uc)return n.RED_INTEGER;if(i===Ph)return n.RG;if(i===Nc)return n.RG_INTEGER;if(i===Fc)return n.RGBA_INTEGER;if(i===Uo||i===No||i===Fo||i===Oo)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===No)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Il||i===Ul||i===Nl||i===Fl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Il)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ol||i===Bl||i===kl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ol||i===Bl)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===kl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===zl||i===Hl||i===Vl||i===Gl||i===Wl||i===$l||i===Xl||i===ql||i===Yl||i===jl||i===Kl||i===Zl||i===Jl||i===Ql)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$l)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ql)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ql)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bo||i===ec||i===tc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Bo)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ec)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lh||i===nc||i===ic||i===rc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Bo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class w1 extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ms extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C1={type:"move"};class rl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,i),h=this._getHandJoint(u,M);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=c.position.distanceTo(f.position),p=.02,v=.005;u.inputState.pinching&&d>p+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ms;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const R1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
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

}`;class L1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new nn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Vi({vertexShader:R1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yn(new ha(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D1 extends rs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,f=null,d=null,p=null,v=null;const M=new L1,m=t.getContextAttributes();let h=null,b=null;const x=[],g=[],D=new at;let C=null;const R=new _n;R.viewport=new At;const N=new _n;N.viewport=new At;const T=[R,N],E=new w1;let U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let pe=x[ce];return pe===void 0&&(pe=new rl,x[ce]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ce){let pe=x[ce];return pe===void 0&&(pe=new rl,x[ce]=pe),pe.getGripSpace()},this.getHand=function(ce){let pe=x[ce];return pe===void 0&&(pe=new rl,x[ce]=pe),pe.getHandSpace()};function q(ce){const pe=g.indexOf(ce.inputSource);if(pe===-1)return;const Ae=x[pe];Ae!==void 0&&(Ae.update(ce.inputSource,ce.frame,u||o),Ae.dispatchEvent({type:ce.type,data:ce.inputSource}))}function re(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",re),r.removeEventListener("inputsourceschange",le);for(let ce=0;ce<x.length;ce++){const pe=g[ce];pe!==null&&(g[ce]=null,x[ce].disconnect(pe))}U=null,k=null,M.reset(),e.setRenderTarget(h),p=null,d=null,f=null,r=null,b=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){s=ce,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ce){u=ce},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(ce){if(r=ce,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",re),r.addEventListener("inputsourceschange",le),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(D),r.renderState.layers===void 0){const pe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new gr(p.framebufferWidth,p.framebufferHeight,{format:In,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let pe=null,Ae=null,xe=null;m.depth&&(xe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=m.stencil?es:Vr,Ae=m.stencil?Qr:mr);const Oe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};f=new XRWebGLBinding(r,t),d=f.createProjectionLayer(Oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new gr(d.textureWidth,d.textureHeight,{format:In,type:vi,depthTexture:new Xh(d.textureWidth,d.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Ge.setContext(r),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function le(ce){for(let pe=0;pe<ce.removed.length;pe++){const Ae=ce.removed[pe],xe=g.indexOf(Ae);xe>=0&&(g[xe]=null,x[xe].disconnect(Ae))}for(let pe=0;pe<ce.added.length;pe++){const Ae=ce.added[pe];let xe=g.indexOf(Ae);if(xe===-1){for(let Ne=0;Ne<x.length;Ne++)if(Ne>=g.length){g.push(Ae),xe=Ne;break}else if(g[Ne]===null){g[Ne]=Ae,xe=Ne;break}if(xe===-1)break}const Oe=x[xe];Oe&&Oe.connect(Ae)}}const K=new Z,ue=new Z;function j(ce,pe,Ae){K.setFromMatrixPosition(pe.matrixWorld),ue.setFromMatrixPosition(Ae.matrixWorld);const xe=K.distanceTo(ue),Oe=pe.projectionMatrix.elements,Ne=Ae.projectionMatrix.elements,We=Oe[14]/(Oe[10]-1),ft=Oe[14]/(Oe[10]+1),L=(Oe[9]+1)/Oe[5],z=(Oe[9]-1)/Oe[5],w=(Oe[8]-1)/Oe[0],fe=(Ne[8]+1)/Ne[0],ie=We*w,F=We*fe,P=xe/(-w+fe),H=P*-w;if(pe.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(H),ce.translateZ(P),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),Oe[10]===-1)ce.projectionMatrix.copy(pe.projectionMatrix),ce.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const V=We+P,S=ft+P,y=ie-H,O=F+(xe-H),Y=L*ft/S*V,ee=z*ft/S*V;ce.projectionMatrix.makePerspective(y,O,Y,ee,V,S),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function me(ce,pe){pe===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(pe.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(r===null)return;let pe=ce.near,Ae=ce.far;M.texture!==null&&(M.depthNear>0&&(pe=M.depthNear),M.depthFar>0&&(Ae=M.depthFar)),E.near=N.near=R.near=pe,E.far=N.far=R.far=Ae,(U!==E.near||k!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),U=E.near,k=E.far),R.layers.mask=ce.layers.mask|2,N.layers.mask=ce.layers.mask|4,E.layers.mask=R.layers.mask|N.layers.mask;const xe=ce.parent,Oe=E.cameras;me(E,xe);for(let Ne=0;Ne<Oe.length;Ne++)me(Oe[Ne],xe);Oe.length===2?j(E,R,N):E.projectionMatrix.copy(R.projectionMatrix),ye(ce,E,xe)};function ye(ce,pe,Ae){Ae===null?ce.matrix.copy(pe.matrixWorld):(ce.matrix.copy(Ae.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(pe.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(pe.projectionMatrix),ce.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=sc*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ce){l=ce,d!==null&&(d.fixedFoveation=ce),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ce)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(E)};let Re=null;function ke(ce,pe){if(c=pe.getViewerPose(u||o),v=pe,c!==null){const Ae=c.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let xe=!1;Ae.length!==E.cameras.length&&(E.cameras.length=0,xe=!0);for(let Ne=0;Ne<Ae.length;Ne++){const We=Ae[Ne];let ft=null;if(p!==null)ft=p.getViewport(We);else{const z=f.getViewSubImage(d,We);ft=z.viewport,Ne===0&&(e.setRenderTargetTextures(b,z.colorTexture,d.ignoreDepthValues?void 0:z.depthStencilTexture),e.setRenderTarget(b))}let L=T[Ne];L===void 0&&(L=new _n,L.layers.enable(Ne),L.viewport=new At,T[Ne]=L),L.matrix.fromArray(We.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(We.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(ft.x,ft.y,ft.width,ft.height),Ne===0&&(E.matrix.copy(L.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),xe===!0&&E.cameras.push(L)}const Oe=r.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")){const Ne=f.getDepthInformation(Ae[0]);Ne&&Ne.isValid&&Ne.texture&&M.init(e,Ne,r.renderState)}}for(let Ae=0;Ae<x.length;Ae++){const xe=g[Ae],Oe=x[Ae];xe!==null&&Oe!==void 0&&Oe.update(xe,pe,u||o)}Re&&Re(ce,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),v=null}const Ge=new $h;Ge.setAnimationLoop(ke),this.setAnimationLoop=function(ce){Re=ce},this.dispose=function(){}}}const nr=new _i,I1=new wt;function U1(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,Hh(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,b,x,g){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),c(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,g)):h.isMeshMatcapMaterial?(s(m,h),v(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),M(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,b,x):h.isSpriteMaterial?u(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===tn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===tn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const b=e.get(h),x=b.envMap,g=b.envMapRotation;x&&(m.envMap.value=x,nr.copy(g),nr.x*=-1,nr.y*=-1,nr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),m.envMapRotation.value.setFromMatrix4(I1.makeRotationFromEuler(nr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,b,x){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*b,m.scale.value=x*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,b){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===tn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,h){h.matcap&&(m.matcap.value=h.matcap)}function M(m,h){const b=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function N1(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){const g=x.program;i.uniformBlockBinding(b,g)}function u(b,x){let g=r[b.id];g===void 0&&(v(b),g=c(b),r[b.id]=g,b.addEventListener("dispose",m));const D=x.program;i.updateUBOMapping(b,D);const C=e.render.frame;s[b.id]!==C&&(d(b),s[b.id]=C)}function c(b){const x=f();b.__bindingPointIndex=x;const g=n.createBuffer(),D=b.__size,C=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,D,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,g),g}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const x=r[b.id],g=b.uniforms,D=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let C=0,R=g.length;C<R;C++){const N=Array.isArray(g[C])?g[C]:[g[C]];for(let T=0,E=N.length;T<E;T++){const U=N[T];if(p(U,C,T,D)===!0){const k=U.__offset,q=Array.isArray(U.value)?U.value:[U.value];let re=0;for(let le=0;le<q.length;le++){const K=q[le],ue=M(K);typeof K=="number"||typeof K=="boolean"?(U.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,k+re,U.__data)):K.isMatrix3?(U.__data[0]=K.elements[0],U.__data[1]=K.elements[1],U.__data[2]=K.elements[2],U.__data[3]=0,U.__data[4]=K.elements[3],U.__data[5]=K.elements[4],U.__data[6]=K.elements[5],U.__data[7]=0,U.__data[8]=K.elements[6],U.__data[9]=K.elements[7],U.__data[10]=K.elements[8],U.__data[11]=0):(K.toArray(U.__data,re),re+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,x,g,D){const C=b.value,R=x+"_"+g;if(D[R]===void 0)return typeof C=="number"||typeof C=="boolean"?D[R]=C:D[R]=C.clone(),!0;{const N=D[R];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return D[R]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function v(b){const x=b.uniforms;let g=0;const D=16;for(let R=0,N=x.length;R<N;R++){const T=Array.isArray(x[R])?x[R]:[x[R]];for(let E=0,U=T.length;E<U;E++){const k=T[E],q=Array.isArray(k.value)?k.value:[k.value];for(let re=0,le=q.length;re<le;re++){const K=q[re],ue=M(K),j=g%D,me=j%ue.boundary,ye=j+me;g+=me,ye!==0&&D-ye<ue.storage&&(g+=D-ye),k.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=g,g+=ue.storage}}}const C=g%D;return C>0&&(g+=D-C),b.__size=g,b.__cache={},this}function M(b){const x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){const x=b.target;x.removeEventListener("dispose",m);const g=o.indexOf(x.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function h(){for(const b in r)n.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:u,dispose:h}}class F1{constructor(e={}){const{canvas:t=E_(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const v=new Uint32Array(4),M=new Int32Array(4);let m=null,h=null;const b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gn,this.toneMapping=Bi,this.toneMappingExposure=1;const g=this;let D=!1,C=0,R=0,N=null,T=-1,E=null;const U=new At,k=new At;let q=null;const re=new ut(0);let le=0,K=t.width,ue=t.height,j=1,me=null,ye=null;const Re=new At(0,0,K,ue),ke=new At(0,0,K,ue);let Ge=!1;const ce=new Wh;let pe=!1,Ae=!1;const xe=new wt,Oe=new wt,Ne=new Z,We=new At,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let L=!1;function z(){return N===null?j:1}let w=i;function fe(A,$){return t.getContext(A,$)}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pc}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",be,!1),w===null){const $="webgl2";if(w=fe($,A),w===null)throw fe($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ie,F,P,H,V,S,y,O,Y,ee,J,W,B,I,he,ae,ge,Ce,Le,_e,He,$e,lt,G;function Ee(){ie=new Hy(w),ie.init(),$e=new A1(w,ie),F=new Uy(w,ie,e,$e),P=new E1(w,ie),F.reverseDepthBuffer&&d&&P.buffers.depth.setReversed(!0),H=new Wy(w),V=new l1,S=new T1(w,ie,P,V,F,$e,H),y=new Fy(g),O=new zy(g),Y=new K_(w),lt=new Dy(w,Y),ee=new Vy(w,Y,H,lt),J=new Xy(w,ee,Y,H),Le=new $y(w,F,S),ae=new Ny(V),W=new a1(g,y,O,ie,F,lt,ae),B=new U1(g,V),I=new u1,he=new g1(ie),Ce=new Ly(g,y,O,P,J,p,l),ge=new y1(g,J,F),G=new N1(w,H,F,P),_e=new Iy(w,ie,H),He=new Gy(w,ie,H),H.programs=W.programs,g.capabilities=F,g.extensions=ie,g.properties=V,g.renderLists=I,g.shadowMap=ge,g.state=P,g.info=H}Ee();const oe=new D1(g,w);this.xr=oe,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const A=ie.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ie.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(K,ue,!1))},this.getSize=function(A){return A.set(K,ue)},this.setSize=function(A,$,te=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,ue=$,t.width=Math.floor(A*j),t.height=Math.floor($*j),te===!0&&(t.style.width=A+"px",t.style.height=$+"px"),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(K*j,ue*j).floor()},this.setDrawingBufferSize=function(A,$,te){K=A,ue=$,j=te,t.width=Math.floor(A*te),t.height=Math.floor($*te),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(U)},this.getViewport=function(A){return A.copy(Re)},this.setViewport=function(A,$,te,ne){A.isVector4?Re.set(A.x,A.y,A.z,A.w):Re.set(A,$,te,ne),P.viewport(U.copy(Re).multiplyScalar(j).round())},this.getScissor=function(A){return A.copy(ke)},this.setScissor=function(A,$,te,ne){A.isVector4?ke.set(A.x,A.y,A.z,A.w):ke.set(A,$,te,ne),P.scissor(k.copy(ke).multiplyScalar(j).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(A){P.setScissorTest(Ge=A)},this.setOpaqueSort=function(A){me=A},this.setTransparentSort=function(A){ye=A},this.getClearColor=function(A){return A.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(A=!0,$=!0,te=!0){let ne=0;if(A){let X=!1;if(N!==null){const ve=N.texture.format;X=ve===Fc||ve===Nc||ve===Uc}if(X){const ve=N.texture.type,Te=ve===vi||ve===mr||ve===Ns||ve===Qr||ve===Dc||ve===Ic,De=Ce.getClearColor(),Ie=Ce.getClearAlpha(),qe=De.r,je=De.g,Ue=De.b;Te?(v[0]=qe,v[1]=je,v[2]=Ue,v[3]=Ie,w.clearBufferuiv(w.COLOR,0,v)):(M[0]=qe,M[1]=je,M[2]=Ue,M[3]=Ie,w.clearBufferiv(w.COLOR,0,M))}else ne|=w.COLOR_BUFFER_BIT}$&&(ne|=w.DEPTH_BUFFER_BIT),te&&(ne|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",be,!1),I.dispose(),he.dispose(),V.dispose(),y.dispose(),O.dispose(),J.dispose(),lt.dispose(),G.dispose(),W.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Vc),oe.removeEventListener("sessionend",Gc),$i.stop()};function de(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const A=H.autoReset,$=ge.enabled,te=ge.autoUpdate,ne=ge.needsUpdate,X=ge.type;Ee(),H.autoReset=A,ge.enabled=$,ge.autoUpdate=te,ge.needsUpdate=ne,ge.type=X}function be(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ye(A){const $=A.target;$.removeEventListener("dispose",Ye),yt($)}function yt(A){kt(A),V.remove(A)}function kt(A){const $=V.get(A).programs;$!==void 0&&($.forEach(function(te){W.releaseProgram(te)}),A.isShaderMaterial&&W.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,te,ne,X,ve){$===null&&($=ft);const Te=X.isMesh&&X.matrixWorld.determinant()<0,De=fp(A,$,te,ne,X);P.setMaterial(ne,Te);let Ie=te.index,qe=1;if(ne.wireframe===!0){if(Ie=ee.getWireframeAttribute(te),Ie===void 0)return;qe=2}const je=te.drawRange,Ue=te.attributes.position;let nt=je.start*qe,gt=(je.start+je.count)*qe;ve!==null&&(nt=Math.max(nt,ve.start*qe),gt=Math.min(gt,(ve.start+ve.count)*qe)),Ie!==null?(nt=Math.max(nt,0),gt=Math.min(gt,Ie.count)):Ue!=null&&(nt=Math.max(nt,0),gt=Math.min(gt,Ue.count));const _t=gt-nt;if(_t<0||_t===1/0)return;lt.setup(X,ne,De,te,Ie);let jt,rt=_e;if(Ie!==null&&(jt=Y.get(Ie),rt=He,rt.setIndex(jt)),X.isMesh)ne.wireframe===!0?(P.setLineWidth(ne.wireframeLinewidth*z()),rt.setMode(w.LINES)):rt.setMode(w.TRIANGLES);else if(X.isLine){let Fe=ne.linewidth;Fe===void 0&&(Fe=1),P.setLineWidth(Fe*z()),X.isLineSegments?rt.setMode(w.LINES):X.isLineLoop?rt.setMode(w.LINE_LOOP):rt.setMode(w.LINE_STRIP)}else X.isPoints?rt.setMode(w.POINTS):X.isSprite&&rt.setMode(w.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)rt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))rt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Fe=X._multiDrawStarts,Kn=X._multiDrawCounts,st=X._multiDrawCount,wn=Ie?Y.get(Ie).bytesPerElement:1,vr=V.get(ne).currentProgram.getUniforms();for(let on=0;on<st;on++)vr.setValue(w,"_gl_DrawID",on),rt.render(Fe[on]/wn,Kn[on])}else if(X.isInstancedMesh)rt.renderInstances(nt,_t,X.count);else if(te.isInstancedBufferGeometry){const Fe=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Kn=Math.min(te.instanceCount,Fe);rt.renderInstances(nt,_t,Kn)}else rt.render(nt,_t)};function ct(A,$,te){A.transparent===!0&&A.side===ui&&A.forceSinglePass===!1?(A.side=tn,A.needsUpdate=!0,Ys(A,$,te),A.side=Hi,A.needsUpdate=!0,Ys(A,$,te),A.side=ui):Ys(A,$,te)}this.compile=function(A,$,te=null){te===null&&(te=A),h=he.get(te),h.init($),x.push(h),te.traverseVisible(function(X){X.isLight&&X.layers.test($.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),A!==te&&A.traverseVisible(function(X){X.isLight&&X.layers.test($.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),h.setupLights();const ne=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ve=X.material;if(ve)if(Array.isArray(ve))for(let Te=0;Te<ve.length;Te++){const De=ve[Te];ct(De,te,X),ne.add(De)}else ct(ve,te,X),ne.add(ve)}),x.pop(),h=null,ne},this.compileAsync=function(A,$,te=null){const ne=this.compile(A,$,te);return new Promise(X=>{function ve(){if(ne.forEach(function(Te){V.get(Te).currentProgram.isReady()&&ne.delete(Te)}),ne.size===0){X(A);return}setTimeout(ve,10)}ie.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let An=null;function jn(A){An&&An(A)}function Vc(){$i.stop()}function Gc(){$i.start()}const $i=new $h;$i.setAnimationLoop(jn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(A){An=A,oe.setAnimationLoop(A),A===null?$i.stop():$i.start()},oe.addEventListener("sessionstart",Vc),oe.addEventListener("sessionend",Gc),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera($),$=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(g,A,$,N),h=he.get(A,x.length),h.init($),x.push(h),Oe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ce.setFromProjectionMatrix(Oe),Ae=this.localClippingEnabled,pe=ae.init(this.clippingPlanes,Ae),m=I.get(A,b.length),m.init(),b.push(m),oe.enabled===!0&&oe.isPresenting===!0){const ve=g.xr.getDepthSensingMesh();ve!==null&&ga(ve,$,-1/0,g.sortObjects)}ga(A,$,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(me,ye),L=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,L&&Ce.addToRenderList(m,A),this.info.render.frame++,pe===!0&&ae.beginShadows();const te=h.state.shadowsArray;ge.render(te,A,$),pe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=m.opaque,X=m.transmissive;if(h.setupLights(),$.isArrayCamera){const ve=$.cameras;if(X.length>0)for(let Te=0,De=ve.length;Te<De;Te++){const Ie=ve[Te];$c(ne,X,A,Ie)}L&&Ce.render(A);for(let Te=0,De=ve.length;Te<De;Te++){const Ie=ve[Te];Wc(m,A,Ie,Ie.viewport)}}else X.length>0&&$c(ne,X,A,$),L&&Ce.render(A),Wc(m,A,$);N!==null&&(S.updateMultisampleRenderTarget(N),S.updateRenderTargetMipmap(N)),A.isScene===!0&&A.onAfterRender(g,A,$),lt.resetDefaultState(),T=-1,E=null,x.pop(),x.length>0?(h=x[x.length-1],pe===!0&&ae.setGlobalState(g.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ga(A,$,te,ne){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)h.pushLight(A),A.castShadow&&h.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ce.intersectsSprite(A)){ne&&We.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Oe);const Te=J.update(A),De=A.material;De.visible&&m.push(A,Te,De,te,We.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ce.intersectsObject(A))){const Te=J.update(A),De=A.material;if(ne&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),We.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),We.copy(Te.boundingSphere.center)),We.applyMatrix4(A.matrixWorld).applyMatrix4(Oe)),Array.isArray(De)){const Ie=Te.groups;for(let qe=0,je=Ie.length;qe<je;qe++){const Ue=Ie[qe],nt=De[Ue.materialIndex];nt&&nt.visible&&m.push(A,Te,nt,te,We.z,Ue)}}else De.visible&&m.push(A,Te,De,te,We.z,null)}}const ve=A.children;for(let Te=0,De=ve.length;Te<De;Te++)ga(ve[Te],$,te,ne)}function Wc(A,$,te,ne){const X=A.opaque,ve=A.transmissive,Te=A.transparent;h.setupLightsView(te),pe===!0&&ae.setGlobalState(g.clippingPlanes,te),ne&&P.viewport(U.copy(ne)),X.length>0&&qs(X,$,te),ve.length>0&&qs(ve,$,te),Te.length>0&&qs(Te,$,te),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function $c(A,$,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ne.id]===void 0&&(h.state.transmissionRenderTarget[ne.id]=new gr(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Hs:vi,minFilter:ur,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const ve=h.state.transmissionRenderTarget[ne.id],Te=ne.viewport||U;ve.setSize(Te.z,Te.w);const De=g.getRenderTarget();g.setRenderTarget(ve),g.getClearColor(re),le=g.getClearAlpha(),le<1&&g.setClearColor(16777215,.5),g.clear(),L&&Ce.render(te);const Ie=g.toneMapping;g.toneMapping=Bi;const qe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),h.setupLightsView(ne),pe===!0&&ae.setGlobalState(g.clippingPlanes,ne),qs(A,te,ne),S.updateMultisampleRenderTarget(ve),S.updateRenderTargetMipmap(ve),ie.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Ue=0,nt=$.length;Ue<nt;Ue++){const gt=$[Ue],_t=gt.object,jt=gt.geometry,rt=gt.material,Fe=gt.group;if(rt.side===ui&&_t.layers.test(ne.layers)){const Kn=rt.side;rt.side=tn,rt.needsUpdate=!0,Xc(_t,te,ne,jt,rt,Fe),rt.side=Kn,rt.needsUpdate=!0,je=!0}}je===!0&&(S.updateMultisampleRenderTarget(ve),S.updateRenderTargetMipmap(ve))}g.setRenderTarget(De),g.setClearColor(re,le),qe!==void 0&&(ne.viewport=qe),g.toneMapping=Ie}function qs(A,$,te){const ne=$.isScene===!0?$.overrideMaterial:null;for(let X=0,ve=A.length;X<ve;X++){const Te=A[X],De=Te.object,Ie=Te.geometry,qe=ne===null?Te.material:ne,je=Te.group;De.layers.test(te.layers)&&Xc(De,$,te,Ie,qe,je)}}function Xc(A,$,te,ne,X,ve){A.onBeforeRender(g,$,te,ne,X,ve),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(g,$,te,ne,A,ve),X.transparent===!0&&X.side===ui&&X.forceSinglePass===!1?(X.side=tn,X.needsUpdate=!0,g.renderBufferDirect(te,$,ne,X,A,ve),X.side=Hi,X.needsUpdate=!0,g.renderBufferDirect(te,$,ne,X,A,ve),X.side=ui):g.renderBufferDirect(te,$,ne,X,A,ve),A.onAfterRender(g,$,te,ne,X,ve)}function Ys(A,$,te){$.isScene!==!0&&($=ft);const ne=V.get(A),X=h.state.lights,ve=h.state.shadowsArray,Te=X.state.version,De=W.getParameters(A,X.state,ve,$,te),Ie=W.getProgramCacheKey(De);let qe=ne.programs;ne.environment=A.isMeshStandardMaterial?$.environment:null,ne.fog=$.fog,ne.envMap=(A.isMeshStandardMaterial?O:y).get(A.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",Ye),qe=new Map,ne.programs=qe);let je=qe.get(Ie);if(je!==void 0){if(ne.currentProgram===je&&ne.lightsStateVersion===Te)return Yc(A,De),je}else De.uniforms=W.getUniforms(A),A.onBeforeCompile(De,g),je=W.acquireProgram(De,Ie),qe.set(Ie,je),ne.uniforms=De.uniforms;const Ue=ne.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=ae.uniform),Yc(A,De),ne.needsLights=hp(A),ne.lightsStateVersion=Te,ne.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.lightProbe.value=X.state.probe,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.directionalShadowMap.value=X.state.directionalShadowMap,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotShadowMap.value=X.state.spotShadowMap,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMap.value=X.state.pointShadowMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),ne.currentProgram=je,ne.uniformsList=null,je}function qc(A){if(A.uniformsList===null){const $=A.currentProgram.getUniforms();A.uniformsList=ko.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function Yc(A,$){const te=V.get(A);te.outputColorSpace=$.outputColorSpace,te.batching=$.batching,te.batchingColor=$.batchingColor,te.instancing=$.instancing,te.instancingColor=$.instancingColor,te.instancingMorph=$.instancingMorph,te.skinning=$.skinning,te.morphTargets=$.morphTargets,te.morphNormals=$.morphNormals,te.morphColors=$.morphColors,te.morphTargetsCount=$.morphTargetsCount,te.numClippingPlanes=$.numClippingPlanes,te.numIntersection=$.numClipIntersection,te.vertexAlphas=$.vertexAlphas,te.vertexTangents=$.vertexTangents,te.toneMapping=$.toneMapping}function fp(A,$,te,ne,X){$.isScene!==!0&&($=ft),S.resetTextureUnits();const ve=$.fog,Te=ne.isMeshStandardMaterial?$.environment:null,De=N===null?g.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:is,Ie=(ne.isMeshStandardMaterial?O:y).get(ne.envMap||Te),qe=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,je=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ue=!!te.morphAttributes.position,nt=!!te.morphAttributes.normal,gt=!!te.morphAttributes.color;let _t=Bi;ne.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(_t=g.toneMapping);const jt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,rt=jt!==void 0?jt.length:0,Fe=V.get(ne),Kn=h.state.lights;if(pe===!0&&(Ae===!0||A!==E)){const dn=A===E&&ne.id===T;ae.setState(ne,A,dn)}let st=!1;ne.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Kn.state.version||Fe.outputColorSpace!==De||X.isBatchedMesh&&Fe.batching===!1||!X.isBatchedMesh&&Fe.batching===!0||X.isBatchedMesh&&Fe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Fe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Fe.instancing===!1||!X.isInstancedMesh&&Fe.instancing===!0||X.isSkinnedMesh&&Fe.skinning===!1||!X.isSkinnedMesh&&Fe.skinning===!0||X.isInstancedMesh&&Fe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Fe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Fe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Fe.instancingMorph===!1&&X.morphTexture!==null||Fe.envMap!==Ie||ne.fog===!0&&Fe.fog!==ve||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ae.numPlanes||Fe.numIntersection!==ae.numIntersection)||Fe.vertexAlphas!==qe||Fe.vertexTangents!==je||Fe.morphTargets!==Ue||Fe.morphNormals!==nt||Fe.morphColors!==gt||Fe.toneMapping!==_t||Fe.morphTargetsCount!==rt)&&(st=!0):(st=!0,Fe.__version=ne.version);let wn=Fe.currentProgram;st===!0&&(wn=Ys(ne,$,X));let vr=!1,on=!1,os=!1;const xt=wn.getUniforms(),Hn=Fe.uniforms;if(P.useProgram(wn.program)&&(vr=!0,on=!0,os=!0),ne.id!==T&&(T=ne.id,on=!0),vr||E!==A){P.buffers.depth.getReversed()?(xe.copy(A.projectionMatrix),T_(xe),A_(xe),xt.setValue(w,"projectionMatrix",xe)):xt.setValue(w,"projectionMatrix",A.projectionMatrix),xt.setValue(w,"viewMatrix",A.matrixWorldInverse);const yi=xt.map.cameraPosition;yi!==void 0&&yi.setValue(w,Ne.setFromMatrixPosition(A.matrixWorld)),F.logarithmicDepthBuffer&&xt.setValue(w,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&xt.setValue(w,"isOrthographic",A.isOrthographicCamera===!0),E!==A&&(E=A,on=!0,os=!0)}if(X.isSkinnedMesh){xt.setOptional(w,X,"bindMatrix"),xt.setOptional(w,X,"bindMatrixInverse");const dn=X.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),xt.setValue(w,"boneTexture",dn.boneTexture,S))}X.isBatchedMesh&&(xt.setOptional(w,X,"batchingTexture"),xt.setValue(w,"batchingTexture",X._matricesTexture,S),xt.setOptional(w,X,"batchingIdTexture"),xt.setValue(w,"batchingIdTexture",X._indirectTexture,S),xt.setOptional(w,X,"batchingColorTexture"),X._colorsTexture!==null&&xt.setValue(w,"batchingColorTexture",X._colorsTexture,S));const as=te.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&Le.update(X,te,wn),(on||Fe.receiveShadow!==X.receiveShadow)&&(Fe.receiveShadow=X.receiveShadow,xt.setValue(w,"receiveShadow",X.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Hn.envMap.value=Ie,Hn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&$.environment!==null&&(Hn.envMapIntensity.value=$.environmentIntensity),on&&(xt.setValue(w,"toneMappingExposure",g.toneMappingExposure),Fe.needsLights&&dp(Hn,os),ve&&ne.fog===!0&&B.refreshFogUniforms(Hn,ve),B.refreshMaterialUniforms(Hn,ne,j,ue,h.state.transmissionRenderTarget[A.id]),ko.upload(w,qc(Fe),Hn,S)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(ko.upload(w,qc(Fe),Hn,S),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&xt.setValue(w,"center",X.center),xt.setValue(w,"modelViewMatrix",X.modelViewMatrix),xt.setValue(w,"normalMatrix",X.normalMatrix),xt.setValue(w,"modelMatrix",X.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const dn=ne.uniformsGroups;for(let yi=0,Si=dn.length;yi<Si;yi++){const jc=dn[yi];G.update(jc,wn),G.bind(jc,wn)}}return wn}function dp(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function hp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(A,$,te){V.get(A.texture).__webglTexture=$,V.get(A.depthTexture).__webglTexture=te;const ne=V.get(A);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,$){const te=V.get(A);te.__webglFramebuffer=$,te.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,te=0){N=A,C=$,R=te;let ne=!0,X=null,ve=!1,Te=!1;if(A){const Ie=V.get(A);if(Ie.__useDefaultFramebuffer!==void 0)P.bindFramebuffer(w.FRAMEBUFFER,null),ne=!1;else if(Ie.__webglFramebuffer===void 0)S.setupRenderTarget(A);else if(Ie.__hasExternalTextures)S.rebindTextures(A,V.get(A.texture).__webglTexture,V.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ue=A.depthTexture;if(Ie.__boundDepthTexture!==Ue){if(Ue!==null&&V.has(Ue)&&(A.width!==Ue.image.width||A.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(A)}}const qe=A.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Te=!0);const je=V.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(je[$])?X=je[$][te]:X=je[$],ve=!0):A.samples>0&&S.useMultisampledRTT(A)===!1?X=V.get(A).__webglMultisampledFramebuffer:Array.isArray(je)?X=je[te]:X=je,U.copy(A.viewport),k.copy(A.scissor),q=A.scissorTest}else U.copy(Re).multiplyScalar(j).floor(),k.copy(ke).multiplyScalar(j).floor(),q=Ge;if(P.bindFramebuffer(w.FRAMEBUFFER,X)&&ne&&P.drawBuffers(A,X),P.viewport(U),P.scissor(k),P.setScissorTest(q),ve){const Ie=V.get(A.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ie.__webglTexture,te)}else if(Te){const Ie=V.get(A.texture),qe=$||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ie.__webglTexture,te||0,qe)}T=-1},this.readRenderTargetPixels=function(A,$,te,ne,X,ve,Te){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=V.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(De=De[Te]),De){P.bindFramebuffer(w.FRAMEBUFFER,De);try{const Ie=A.texture,qe=Ie.format,je=Ie.type;if(!F.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-ne&&te>=0&&te<=A.height-X&&w.readPixels($,te,ne,X,$e.convert(qe),$e.convert(je),ve)}finally{const Ie=N!==null?V.get(N).__webglFramebuffer:null;P.bindFramebuffer(w.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(A,$,te,ne,X,ve,Te){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=V.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(De=De[Te]),De){const Ie=A.texture,qe=Ie.format,je=Ie.type;if(!F.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=A.width-ne&&te>=0&&te<=A.height-X){P.bindFramebuffer(w.FRAMEBUFFER,De);const Ue=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Ue),w.bufferData(w.PIXEL_PACK_BUFFER,ve.byteLength,w.STREAM_READ),w.readPixels($,te,ne,X,$e.convert(qe),$e.convert(je),0);const nt=N!==null?V.get(N).__webglFramebuffer:null;P.bindFramebuffer(w.FRAMEBUFFER,nt);const gt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await b_(w,gt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Ue),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ve),w.deleteBuffer(Ue),w.deleteSync(gt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,$=null,te=0){A.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1]);const ne=Math.pow(2,-te),X=Math.floor(A.image.width*ne),ve=Math.floor(A.image.height*ne),Te=$!==null?$.x:0,De=$!==null?$.y:0;S.setTexture2D(A,0),w.copyTexSubImage2D(w.TEXTURE_2D,te,0,0,Te,De,X,ve),P.unbindTexture()},this.copyTextureToTexture=function(A,$,te=null,ne=null,X=0){A.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,A=arguments[1],$=arguments[2],X=arguments[3]||0,te=null);let ve,Te,De,Ie,qe,je,Ue,nt,gt;const _t=A.isCompressedTexture?A.mipmaps[X]:A.image;te!==null?(ve=te.max.x-te.min.x,Te=te.max.y-te.min.y,De=te.isBox3?te.max.z-te.min.z:1,Ie=te.min.x,qe=te.min.y,je=te.isBox3?te.min.z:0):(ve=_t.width,Te=_t.height,De=_t.depth||1,Ie=0,qe=0,je=0),ne!==null?(Ue=ne.x,nt=ne.y,gt=ne.z):(Ue=0,nt=0,gt=0);const jt=$e.convert($.format),rt=$e.convert($.type);let Fe;$.isData3DTexture?(S.setTexture3D($,0),Fe=w.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(S.setTexture2DArray($,0),Fe=w.TEXTURE_2D_ARRAY):(S.setTexture2D($,0),Fe=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,$.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,$.unpackAlignment);const Kn=w.getParameter(w.UNPACK_ROW_LENGTH),st=w.getParameter(w.UNPACK_IMAGE_HEIGHT),wn=w.getParameter(w.UNPACK_SKIP_PIXELS),vr=w.getParameter(w.UNPACK_SKIP_ROWS),on=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,_t.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,_t.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ie),w.pixelStorei(w.UNPACK_SKIP_ROWS,qe),w.pixelStorei(w.UNPACK_SKIP_IMAGES,je);const os=A.isDataArrayTexture||A.isData3DTexture,xt=$.isDataArrayTexture||$.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Hn=V.get(A),as=V.get($),dn=V.get(Hn.__renderTarget),yi=V.get(as.__renderTarget);P.bindFramebuffer(w.READ_FRAMEBUFFER,dn.__webglFramebuffer),P.bindFramebuffer(w.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let Si=0;Si<De;Si++)os&&w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,V.get(A).__webglTexture,X,je+Si),A.isDepthTexture?(xt&&w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,V.get($).__webglTexture,X,gt+Si),w.blitFramebuffer(Ie,qe,ve,Te,Ue,nt,ve,Te,w.DEPTH_BUFFER_BIT,w.NEAREST)):xt?w.copyTexSubImage3D(Fe,X,Ue,nt,gt+Si,Ie,qe,ve,Te):w.copyTexSubImage2D(Fe,X,Ue,nt,gt+Si,Ie,qe,ve,Te);P.bindFramebuffer(w.READ_FRAMEBUFFER,null),P.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else xt?A.isDataTexture||A.isData3DTexture?w.texSubImage3D(Fe,X,Ue,nt,gt,ve,Te,De,jt,rt,_t.data):$.isCompressedArrayTexture?w.compressedTexSubImage3D(Fe,X,Ue,nt,gt,ve,Te,De,jt,_t.data):w.texSubImage3D(Fe,X,Ue,nt,gt,ve,Te,De,jt,rt,_t):A.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,X,Ue,nt,ve,Te,jt,rt,_t.data):A.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,X,Ue,nt,_t.width,_t.height,jt,_t.data):w.texSubImage2D(w.TEXTURE_2D,X,Ue,nt,ve,Te,jt,rt,_t);w.pixelStorei(w.UNPACK_ROW_LENGTH,Kn),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,st),w.pixelStorei(w.UNPACK_SKIP_PIXELS,wn),w.pixelStorei(w.UNPACK_SKIP_ROWS,vr),w.pixelStorei(w.UNPACK_SKIP_IMAGES,on),X===0&&$.generateMipmaps&&w.generateMipmap(Fe),P.unbindTexture()},this.copyTextureToTexture3D=function(A,$,te=null,ne=null,X=0){return A.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,A=arguments[2],$=arguments[3],X=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,$,te,ne,X)},this.initRenderTarget=function(A){V.get(A).__webglFramebuffer===void 0&&S.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?S.setTextureCube(A,0):A.isData3DTexture?S.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?S.setTexture2DArray(A,0):S.setTexture2D(A,0),P.unbindTexture()},this.resetState=function(){C=0,R=0,N=null,P.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class O1 extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Zh extends $s{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zf=new wt,ac=new Fh,Eo=new da,bo=new Z;class B1 extends rn{constructor(e=new zn,t=new Zh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(r),Eo.radius+=s,e.ray.intersectsSphere(Eo)===!1)return;zf.copy(r).invert(),ac.copy(e.ray).applyMatrix4(zf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,M=p;v<M;v++){const m=u.getX(v);bo.fromBufferAttribute(f,m),Hf(bo,m,l,r,e,t,this)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,M=p;v<M;v++)bo.fromBufferAttribute(f,v),Hf(bo,v,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Hf(n,e,t,i,r,s,o){const a=ac.distanceSqToPoint(n);if(a<t){const l=new Z;ac.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Bc extends zn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new sn(s,3)),this.setAttribute("normal",new sn(s.slice(),3)),this.setAttribute("uv",new sn(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const x=new Z,g=new Z,D=new Z;for(let C=0;C<t.length;C+=3)p(t[C+0],x),p(t[C+1],g),p(t[C+2],D),l(x,g,D,b)}function l(b,x,g,D){const C=D+1,R=[];for(let N=0;N<=C;N++){R[N]=[];const T=b.clone().lerp(g,N/C),E=x.clone().lerp(g,N/C),U=C-N;for(let k=0;k<=U;k++)k===0&&N===C?R[N][k]=T:R[N][k]=T.clone().lerp(E,k/U)}for(let N=0;N<C;N++)for(let T=0;T<2*(C-N)-1;T++){const E=Math.floor(T/2);T%2===0?(d(R[N][E+1]),d(R[N+1][E]),d(R[N][E])):(d(R[N][E+1]),d(R[N+1][E+1]),d(R[N+1][E]))}}function u(b){const x=new Z;for(let g=0;g<s.length;g+=3)x.x=s[g+0],x.y=s[g+1],x.z=s[g+2],x.normalize().multiplyScalar(b),s[g+0]=x.x,s[g+1]=x.y,s[g+2]=x.z}function c(){const b=new Z;for(let x=0;x<s.length;x+=3){b.x=s[x+0],b.y=s[x+1],b.z=s[x+2];const g=m(b)/2/Math.PI+.5,D=h(b)/Math.PI+.5;o.push(g,1-D)}v(),f()}function f(){for(let b=0;b<o.length;b+=6){const x=o[b+0],g=o[b+2],D=o[b+4],C=Math.max(x,g,D),R=Math.min(x,g,D);C>.9&&R<.1&&(x<.2&&(o[b+0]+=1),g<.2&&(o[b+2]+=1),D<.2&&(o[b+4]+=1))}}function d(b){s.push(b.x,b.y,b.z)}function p(b,x){const g=b*3;x.x=e[g+0],x.y=e[g+1],x.z=e[g+2]}function v(){const b=new Z,x=new Z,g=new Z,D=new Z,C=new at,R=new at,N=new at;for(let T=0,E=0;T<s.length;T+=9,E+=6){b.set(s[T+0],s[T+1],s[T+2]),x.set(s[T+3],s[T+4],s[T+5]),g.set(s[T+6],s[T+7],s[T+8]),C.set(o[E+0],o[E+1]),R.set(o[E+2],o[E+3]),N.set(o[E+4],o[E+5]),D.copy(b).add(x).add(g).divideScalar(3);const U=m(D);M(C,E+0,b,U),M(R,E+2,x,U),M(N,E+4,g,U)}}function M(b,x,g,D){D<0&&b.x===1&&(o[x]=b.x-1),g.x===0&&g.z===0&&(o[x]=D/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function h(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bc(e.vertices,e.indices,e.radius,e.details)}}class Zo extends Bc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zo(e.radius,e.detail)}}class kc extends zn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],u=[],c=new Z,f=new Z,d=new Z;for(let p=0;p<=i;p++)for(let v=0;v<=r;v++){const M=v/r*s,m=p/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),c.x=e*Math.cos(M),c.y=e*Math.sin(M),d.subVectors(f,c).normalize(),l.push(d.x,d.y,d.z),u.push(v/r),u.push(p/i)}for(let p=1;p<=i;p++)for(let v=1;v<=r;v++){const M=(r+1)*p+v-1,m=(r+1)*(p-1)+v-1,h=(r+1)*(p-1)+v,b=(r+1)*p+v;o.push(M,m,b),o.push(m,h,b)}this.setIndex(o),this.setAttribute("position",new sn(a,3)),this.setAttribute("normal",new sn(l,3)),this.setAttribute("uv",new sn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pc);const k1=Ct({__name:"HeroCanvas",setup(n){const e=Ve(null);let t=()=>{};return sa(()=>{const i=e.value;if(!i)return;const r=window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=new O1,o=new _n(32,1,.1,40);o.position.set(0,.1,7.2);const a=new F1({alpha:!0,antialias:!0});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.appendChild(a.domElement);const l=new Ms,u=new Zo(1.72,1),c=new ws({color:366185,wireframe:!0,transparent:!0,opacity:.55}),f=new yn(u,c),d=new Zo(1.02,0),p=new ws({color:1579035,wireframe:!0,transparent:!0,opacity:.22}),v=new yn(d,p),M=new kc(2.35,.008,12,96),m=new ws({color:292951,transparent:!0,opacity:.7}),h=new yn(M,m);h.rotation.x=Math.PI/2.35;const b=140,x=[];for(let le=0;le<b;le+=1){const K=Math.acos(1-2*(le+.5)/b),ue=Math.PI*(1+Math.sqrt(5))*le,j=2.65;x.push(j*Math.sin(K)*Math.cos(ue),j*Math.sin(K)*Math.sin(ue),j*Math.cos(K))}const g=new zn;g.setAttribute("position",new sn(x,3));const D=new Zh({color:366185,size:.03,transparent:!0,opacity:.7}),C=new B1(g,D);l.add(f,v,h,C),s.add(l);let R=0,N=0,T=0,E=0;const U=()=>{const le=i.clientWidth||1,K=i.clientHeight||1;o.aspect=le/K,o.updateProjectionMatrix(),a.setSize(le,K,!1)};U();const k=new ResizeObserver(U);k.observe(i);const q=le=>{const K=i.getBoundingClientRect();R=(le.clientX-K.left)/K.width-.5,N=(le.clientY-K.top)/K.height-.5};window.addEventListener("pointermove",q);const re=()=>{r||(T+=.0022),l.rotation.y=T+R*.35,l.rotation.x=N*.25,v.rotation.y=-T*1.4,h.rotation.z+=r?0:.002,a.render(s,o),E=requestAnimationFrame(re)};re(),t=()=>{cancelAnimationFrame(E),k.disconnect(),window.removeEventListener("pointermove",q),u.dispose(),d.dispose(),M.dispose(),g.dispose(),c.dispose(),p.dispose(),m.dispose(),D.dispose(),a.dispose(),a.domElement.remove()}}),oa(()=>t()),(i,r)=>(Q(),se("div",{ref_key:"host",ref:e,class:"hero-canvas","aria-hidden":"true"},null,512))}});function zc(n){let e=n+1,t="";for(;e>0;){const i=(e-1)%26;t=String.fromCharCode(65+i)+t,e=Math.floor((e-1)/26)}return t}function Jh(n){let e=0;for(const t of n.toUpperCase())e=e*26+(t.charCodeAt(0)-64);return e-1}function Je(n,e){return`${zc(n)}${e+1}`}function vn(n){const e=/^([A-Za-z]+)(\d+)$/.exec(n.trim());return e?{col:Jh(e[1]),row:Number(e[2])-1}:null}function z1(n){const[e,t]=n.split(":"),i=vn(e),r=vn(t||e);if(!i||!r)return[];const s=[],o=Math.min(i.col,r.col),a=Math.max(i.col,r.col),l=Math.min(i.row,r.row),u=Math.max(i.row,r.row);for(let c=l;c<=u;c+=1)for(let f=o;f<=a;f+=1)s.push(Je(f,c));return s}function H1(n){const e=[];let t=0;const i=n.trim();for(;t<i.length;){const r=i[t];if(r===" "||r==="	"){t+=1;continue}if("+-*/^&=<>(),:".includes(r)){const s=i.slice(t,t+2);s==="<="||s===">="||s==="<>"?(e.push({kind:"op",value:s}),t+=2):(e.push({kind:"op",value:r}),t+=1);continue}if(r==='"'){let s="";for(t+=1;t<i.length&&i[t]!=='"';)s+=i[t],t+=1;t+=1,e.push({kind:"str",value:s});continue}if(/[0-9.]/.test(r)){let s="";for(;t<i.length&&/[0-9.]/.test(i[t]);)s+=i[t],t+=1;e.push({kind:"num",value:Number(s)});continue}if(/[A-Za-z_]/.test(r)){let s="";for(;t<i.length&&/[A-Za-z0-9_]/.test(i[t]);)s+=i[t],t+=1;vn(s)?e.push({kind:"ref",value:s.toUpperCase()}):e.push({kind:"name",value:s.toUpperCase()});continue}throw new Error("#ERROR")}return e}function Et(n){return typeof n=="number"?n:n===""||n.startsWith("#")?n===""?0:NaN:Number(String(n).replace(/[$,%]/g,""))}function Qh(n,e,t=new Set){const i=n.startsWith("=")?n.slice(1):n,r=H1(i);let s=0;const o=()=>r[s],a=()=>r[s++],l=b=>{if(t.has(b))return"#CYCLE";const x=e(b);if(x.startsWith("=")){t.add(b);const D=Qh(x,e,t);if(t.delete(b),String(D).startsWith("#"))return D;const C=Et(D);return Number.isFinite(C)&&D!==""?String(C):D}if(x==="")return"";const g=Number(x);return Number.isFinite(g)&&x.trim()!==""?String(g):x},u=b=>z1(b).map(x=>l(x)),c=()=>{let b=f();const x=o();if((x==null?void 0:x.kind)==="op"&&["=","<>","<",">","<=",">="].includes(x.value)){a();const g=f(),D=Et(b),C=Et(g),R=Number.isFinite(D)&&Number.isFinite(C)&&b!==""&&g!=="",N=R?D:String(b),T=R?C:String(g);return x.value==="="?N===T?1:0:x.value==="<>"?N!==T?1:0:x.value==="<"?N<T?1:0:x.value===">"?N>T?1:0:x.value==="<="?N<=T?1:0:N>=T?1:0}return b},f=()=>{var b,x;let g=d();for(;((b=o())==null?void 0:b.kind)==="op"&&((x=o())==null?void 0:x.value)==="&";)a(),g=`${g}${d()}`;return g},d=()=>{var b,x,g;let D=p();for(;((b=o())==null?void 0:b.kind)==="op"&&(((x=o())==null?void 0:x.value)==="+"||((g=o())==null?void 0:g.value)==="-");){const C=a().value,R=p();if(String(D).startsWith("#")||String(R).startsWith("#"))return String(D).startsWith("#")?D:R;const N=Et(D),T=Et(R);if(!Number.isFinite(N)||!Number.isFinite(T))return"#VALUE";D=C==="+"?N+T:N-T}return D},p=()=>{var b,x,g;let D=v();for(;((b=o())==null?void 0:b.kind)==="op"&&(((x=o())==null?void 0:x.value)==="*"||((g=o())==null?void 0:g.value)==="/");){const C=a().value,R=v(),N=Et(D),T=Et(R);if(!Number.isFinite(N)||!Number.isFinite(T))return"#VALUE";if(C==="/"&&T===0)return"#DIV/0";D=C==="*"?N*T:N/T}return D},v=()=>{var b,x;let g=M();if(((b=o())==null?void 0:b.kind)==="op"&&((x=o())==null?void 0:x.value)==="^"){a();const D=v(),C=Et(g),R=Et(D);if(!Number.isFinite(C)||!Number.isFinite(R))return"#VALUE";g=C**R}return g},M=()=>{var b,x,g,D;if(((b=o())==null?void 0:b.kind)==="op"&&((x=o())==null?void 0:x.value)==="-"){a();const C=Et(M());return Number.isFinite(C)?-C:"#VALUE"}return((g=o())==null?void 0:g.kind)==="op"&&((D=o())==null?void 0:D.value)==="+"&&a(),h()},m=()=>{var b,x,g;const D=r[s+1],C=!D||D.kind==="op"&&(D.value===","||D.value===")");if(((b=o())==null?void 0:b.kind)==="ref"&&(C||(D==null?void 0:D.kind)==="op"&&D.value===":")){const R=String(a().value);if(((x=o())==null?void 0:x.kind)==="op"&&((g=o())==null?void 0:g.value)===":"){a();const N=o();if((N==null?void 0:N.kind)!=="ref")throw new Error("#ERROR");return a(),{values:u(`${R}:${N.value}`)}}return{values:[l(R)]}}return{values:[c()]}},h=()=>{var b,x,g,D,C;const R=o();if(!R)throw new Error("#ERROR");if(R.kind==="num"||R.kind==="str")return a(),R.value;if(R.kind==="ref")return a(),l(R.value);if(R.kind==="op"&&R.value==="("){a();const N=c();if(((b=o())==null?void 0:b.value)!==")")throw new Error("#ERROR");return a(),N}if(R.kind==="name"){if(a(),((x=o())==null?void 0:x.value)!=="(")throw new Error("#NAME");a();const N=[];if(((g=o())==null?void 0:g.value)!==")")for(N.push(m().values);((D=o())==null?void 0:D.value)===",";)a(),N.push(m().values);if(((C=o())==null?void 0:C.value)!==")")throw new Error("#ERROR");return a(),G1(R.value,N)}throw new Error("#ERROR")};try{const b=c();return s!==r.length?"#ERROR":typeof b=="number"&&!Number.isFinite(b)?"#VALUE":String(b)}catch(b){const x=b instanceof Error?b.message:"#ERROR";return x.startsWith("#")?x:"#ERROR"}}function V1(n){return n.map(e=>typeof e=="number"?e:Number(e)).filter(e=>Number.isFinite(e))}function Vf(n,e){const t=e.trim(),i=/^(<=|>=|<>|<|>|=)/.exec(t),r=i?t.slice(i[0].length):t,s=Et(n),o=Et(r),a=Number.isFinite(s)&&Number.isFinite(o)&&String(n)!==""&&r!=="",l=a?s:String(n).toLowerCase(),u=a?o:r.toLowerCase();return!i||i[0]==="="?l===u:i[0]==="<>"?l!==u:i[0]==="<"?l<u:i[0]===">"?l>u:i[0]==="<="?l<=u:l>=u}function G1(n,e){var t,i;const r=e.flat(),s=V1(r);if(n==="SUM")return s.reduce((o,a)=>o+a,0);if(n==="AVERAGE")return s.length?s.reduce((o,a)=>o+a,0)/s.length:"#DIV/0";if(n==="COUNT")return s.length;if(n==="MIN")return s.length?Math.min(...s):0;if(n==="MAX")return s.length?Math.max(...s):0;if(n==="ABS")return Math.abs(Et(r[0]??0));if(n==="SQRT"){const o=Et(r[0]??0);return o<0?"#VALUE":Math.sqrt(o)}if(n==="POWER")return Et(r[0]??0)**Et(r[1]??1);if(n==="ROUND"){const o=10**Et(r[1]??0);return Math.round(Et(r[0]??0)*o)/o}if(n==="IF")return Et(r[0])?r[1]??"":r[2]??"";if(n==="IFERROR")return String(r[0]??"").startsWith("#")?r[1]??"":r[0]??"";if(n==="AND")return r.every(o=>!!Et(o))?1:0;if(n==="OR")return r.some(o=>!!Et(o))?1:0;if(n==="CONCAT")return r.map(String).join("");if(n==="LEN")return String(r[0]??"").length;if(n==="COUNTIF"){const o=e[0]||[],a=String(((t=e[1])==null?void 0:t[0])??"");return o.filter(l=>Vf(l,a)).length}if(n==="SUMIF"){const o=e[0]||[],a=String(((i=e[1])==null?void 0:i[0])??""),l=e[2]||o;let u=0;return o.forEach((c,f)=>{if(!Vf(c,a))return;const d=Et(l[f]??0);Number.isFinite(d)&&(u+=d)}),u}return"#NAME"}function ep(n,e=30,t=12){return{name:n,cells:{},rows:e,cols:t,freezeHeader:!0}}function tp(n){return{sheets:n!=null&&n.length?n:[ep("Sheet1")],active:0}}function W1(n){return n.sheets[n.active]||n.sheets[0]}function Ln(n,e){var t;return((t=n.cells[e])==null?void 0:t.raw)??""}function en(n,e){const t=Ln(n,e);return t.startsWith("=")?Qh(t,i=>Ln(n,i)):t}function $1(n,e){if(!e||e==="general"||n===""||n.startsWith("#"))return n;const t=Number(n);return Number.isFinite(t)?e==="currency"?t.toLocaleString("en-US",{style:"currency",currency:"USD"}):e==="percent"?`${(t*100).toFixed(1)}%`:t.toLocaleString("en-US",{maximumFractionDigits:2}):n}function Wr(n,e,t){const i=e.toUpperCase(),r=n.cells[i];if(!t&&!(r!=null&&r.style)){delete n.cells[i];return}n.cells[i]={raw:t,style:r==null?void 0:r.style}}function X1(n,e,t){for(const i of e){const r=i.toUpperCase(),s=n.cells[r]||{raw:""};n.cells[r]={raw:s.raw,style:{...s.style,...t}}}}function Hc(n){const e={};for(let t=0;t<n.cols;t+=1){const i=en(n,Je(t,0)).trim().toLowerCase();i&&(e[i]=t)}return e}function zo(n,e){const t=Hc(n),i=e.trim().toLowerCase();if(i in t)return t[i];const r=/^[a-z]+$/i.test(e.trim())?Jh(e.trim()):-1;if(r>=0&&r<n.cols)return r;const s=Object.keys(t).find(o=>o.includes(i)||i.includes(o));return s?t[s]:-1}function np(n){let e=0;for(const t of Object.keys(n.cells)){const i=vn(t);i&&n.cells[t].raw&&(e=Math.max(e,i.row))}return e}function hr(n){const e=np(n);let t=0;for(let i=1;i<=e;i+=1){const r=Ln(n,Je(0,i)).trim();if(r&&!r.startsWith("="))t=i;else if(t)break}return t}function q1(n,e){return n.startsWith("=")?n.replace(/([A-Za-z]+)(\d+)/g,(t,i,r)=>{const s=e.get(Number(r)-1);return s==null?t:`${i}${s+1}`}):n}function ip(n,e,t="asc"){const i=hr(n);if(i<1)return;const r=[];for(let o=1;o<=i;o+=1){const a={};for(let l=0;l<n.cols;l+=1){const u=n.cells[Je(l,o)];u&&(a[l]={raw:u.raw,style:u.style?{...u.style}:void 0})}r.push({from:o,record:a,value:en(n,Je(e,o))})}r.sort((o,a)=>{const l=Number(o.value),u=Number(a.value),c=Number.isFinite(l)&&Number.isFinite(u)&&o.value!==""&&a.value!==""?l-u:o.value.localeCompare(a.value);return t==="desc"?-c:c});const s=new Map;r.forEach((o,a)=>s.set(o.from,a+1));for(let o=1;o<=i;o+=1)for(let a=0;a<n.cols;a+=1)delete n.cells[Je(a,o)];r.forEach((o,a)=>{for(const[l,u]of Object.entries(o.record))n.cells[Je(Number(l),a+1)]={raw:q1(u.raw,s),style:u.style}})}function Y1(n,e,t){var i;for(const r of e){if(r.type==="set"){const s=r.cell.toUpperCase();vn(s)&&Wr(n,s,r.value);continue}if(r.type==="sort"){const s=zo(n,r.column);s>=0&&ip(n,s,r.direction||"asc"),t.filter=null;continue}if(r.type==="filter"){const s=zo(n,r.column);t.filter=s<0?null:{column:s,contains:r.contains};continue}if(r.type==="clearFilter"){t.filter=null;continue}if(r.type==="highlight"){const s=zo(n,r.column);if(s<0)continue;const o=hr(n);for(let a=1;a<=o;a+=1){const l=Je(s,a),u=Number(en(n,l)),c=r.op===">"?u>r.value:r.op==="<"?u<r.value:u===r.value;Number.isFinite(u)&&c&&t.highlights.add(l)}continue}if(r.type==="addColumn"){let s=0;for(;s<n.cols&&(i=n.cells[Je(s,0)])!=null&&i.raw;)s+=1;s>=n.cols&&(n.cols+=1),Wr(n,Je(s,0),r.header);const o=hr(n);for(let a=1;a<=o;a+=1){const l=r.formula.replace(/([A-Z]+)2\b/g,(u,c)=>`${c}${a+1}`);Wr(n,Je(s,a),l.startsWith("=")?l:`=${l}`)}X1(n,[Je(s,0)],{bold:!0})}}}function sl(n,e){const t=zo(n,e);return t<0?null:zc(t)}function j1(n,e){const t=Hc(n),i=hr(n);let r=null;for(const[s,o]of Object.entries(t)){const a=new Map;for(let l=1;l<=i;l+=1){const u=en(n,Je(o,l)).trim().toLowerCase();if(u.length<3||!e.includes(u)||/^-?\d+(\.\d+)?$/.test(u))continue;const c=en(n,Je(0,l)).trim()||`row ${l+1}`,f=a.get(u)||[];f.push(c),a.set(u,f)}for(const[l,u]of a)(!r||l.length>r.value.length)&&(r={column:s,value:l,labels:u})}return r}function To(n,e){const t=e.trim(),i=t.toLowerCase(),r=Hc(n),s=Object.keys(r),o=s.find(d=>i.includes(d)),a=s.find(d=>/amount|total|revenue|price|sales|cost/.test(d));if(/clear filter|show all/.test(i))return{message:"Filter cleared.",actions:[{type:"clearFilter"}]};const l=t.match(/^(?:set|write|put)\s+([A-Za-z]+\d+)\s+(?:to|=)\s+(.+)$/i);if(l){const d=l[2].trim();return{message:`Wrote ${l[1].toUpperCase()}.`,actions:[{type:"set",cell:l[1].toUpperCase(),value:d}]}}const u=t.match(/(=[A-Za-z0-9$+\-*/^().,: ]+)\s+(?:in|into|at)\s+([A-Za-z]+\d+)/i)||t.match(/(?:write|put|set)\s+(=[A-Za-z0-9$+\-*/^().,: ]+)\s+(?:in|into|at)\s+([A-Za-z]+\d+)/i);if(u)return{message:`Wrote ${u[2].toUpperCase()}.`,actions:[{type:"set",cell:u[2].toUpperCase(),value:u[1].replace(/\s+/g,"")}]};if(/highest|largest|maximum|lowest|smallest|minimum/.test(i)&&(o||a)){const d=o||a||"",p=r[d],v=hr(n);let M=0,m=/lowest|smallest|minimum/.test(i)?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY;for(let h=1;h<=v;h+=1){const b=Number(en(n,Je(p,h)));Number.isFinite(b)&&(/lowest|smallest|minimum/.test(i)?b<m:b>m)&&(m=b,M=h)}if(M)return{message:`${en(n,Je(0,M))||`row ${M+1}`} has the ${/lowest|smallest|minimum/.test(i)?"lowest":"highest"} ${d}: ${m}.`,actions:[]}}const c=i.match(/filter\s+([a-z0-9 ]+?)\s+(?:to|for|is|=)?\s*(.+)$/)||i.match(/(?:show|only)\s+(.+)/);if(/filter|show|only/.test(i)&&o&&c){const d=(c[2]||c[1]).replace(o,"").replace(/\b(status|rows|where|to|for|is)\b/g,"").trim();if(d)return{message:`Showing rows where ${o} contains “${d}”.`,actions:[{type:"filter",column:o,contains:d}]}}if(/sort/.test(i)&&(o||a)){const d=o||a||s[0],p=/desc|high|largest|newest/.test(i)?"desc":"asc";return{message:`Sorted by ${d}, ${p==="desc"?"high to low":"low to high"}.`,actions:[{type:"sort",column:d,direction:p}]}}if(/highlight|mark/.test(i)&&(o||a)){const d=o||a||"",p=Number((i.match(/-?\d+(\.\d+)?/)||[])[0]);if(d&&Number.isFinite(p)){const v=/below|under|less/.test(i)?"<":">";return{message:`Highlighted ${d} values ${v} ${p}.`,actions:[{type:"highlight",column:d,op:v,value:p}]}}}const f=j1(n,i);if(f&&/who|which|name|list|how many|customers|rows|paid|overdue|open/.test(i)&&!/filter|sort|highlight|sum|average|margin/.test(i)){const d=f.labels.length,p=f.labels.join(", ");return{message:/how many|count/.test(i)?`${d} rows where ${f.column} is ${f.value}: ${p}.`:`${p}.`,actions:[]}}if(/margin|profit/.test(i)){const d=s.find(v=>/revenue|sales|amount|price/.test(v)),p=s.find(v=>/cost|expense/.test(v));if(d&&p){const v=sl(n,d),M=sl(n,p);return{message:`Added a margin column from ${d} and ${p}.`,actions:[{type:"addColumn",header:"Margin",formula:`=${v}2-${M}2`}]}}}if(/sum|total|average|avg|count|min|max/.test(i)&&(o||a)){const d=o||a||"",p=sl(n,d),v=hr(n);if(p&&v>=1){const M=/average|avg/.test(i)?"AVERAGE":/count/.test(i)?"COUNT":/min/.test(i)?"MIN":/max/.test(i)?"MAX":"SUM",m=`${p}${v+3}`;return{message:`${M} of ${d} is in ${m}.`,actions:[{type:"set",cell:`${p}${v+2}`,value:M},{type:"set",cell:m,value:`=${M}(${p}2:${p}${v+1})`}]}}}if(/explain|summar|insight|what/.test(i)){const d=hr(n);let p=0;for(let M=1;M<=d;M+=1)Ln(n,Je(0,M)).trim()&&(p+=1);const v=s.slice(0,4).map(M=>{const m=r[M];let h=0,b=0;for(let x=1;x<=d;x+=1){if(Ln(n,Je(m,x)).startsWith("="))continue;const g=Number(en(n,Je(m,x)));Number.isFinite(g)&&en(n,Je(m,x))!==""&&(h+=g,b+=1)}return b?`${M} totals ${Math.round(h*100)/100}`:`${M} is text`});return{message:`${p} data rows. ${v.join(". ")}.`,actions:[]}}return{message:"Try “sum the amount”, “=C2-D2”, “sort by amount”, “filter status overdue”, “name the paid customers”, “add a margin column”, or “explain this sheet”.",actions:[]}}async function K1(n,e,t){if(!t)return To(n,e);const i=[],r=Math.min(np(n),12);for(let s=0;s<=r;s+=1){const o=[];for(let a=0;a<Math.min(n.cols,8);a+=1)o.push(en(n,Je(a,s)));i.push(o.join("	"))}try{const s=await t.chat([{role:"system",content:'You operate a spreadsheet. Reply with JSON only: {"message":"...","actions":[...]}. Actions are set, sort, filter, clearFilter, highlight, addColumn. Cell refs are A1. Formulas and expressions start with =. Use set to write a formula such as =SUM(C2:C6) or =C2-D2.'},{role:"user",content:`Sheet:
${i.join(`
`)}

Request: ${e}`}]),o=s.indexOf("{"),a=s.lastIndexOf("}");if(o<0||a<o)return To(n,e);const l=JSON.parse(s.slice(o,a+1));return!l||!Array.isArray(l.actions)?To(n,e):{message:l.message||"Updated the sheet.",actions:l.actions}}catch{return To(n,e)}}function Z1(n){const e=[];let t=[],i="",r=!1;const s=n.replace(/^\uFEFF/,"");for(let o=0;o<s.length;o+=1){const a=s[o];if(r){a==='"'&&s[o+1]==='"'?(i+='"',o+=1):a==='"'?r=!1:i+=a;continue}a==='"'?r=!0:a===","?(t.push(i),i=""):a===`
`?(t.push(i),e.push(t),t=[],i=""):a!=="\r"&&(i+=a)}return(i.length||t.length)&&(t.push(i),e.push(t)),e.filter(o=>o.some(a=>a!==""))}function rp(n,e){const t={name:n,cells:{},rows:Math.max(e.length+8,24),cols:Math.max(...e.map(i=>i.length),8),freezeHeader:!0};return e.forEach((i,r)=>{i.forEach((s,o)=>{s!==""&&(t.cells[Je(o,r)]={raw:s})})}),t}function J1(n,e){const t=[];for(let i=0;i<n.rows;i+=1){const r=[];let s=!1;for(let o=0;o<n.cols;o+=1){const a=e(Je(o,i));a&&(s=!0),r.push(/[",\n]/.test(a)?`"${a.replace(/"/g,'""')}"`:a)}s&&t.push(r.join(","))}return t.join(`
`)}const Q1={class:"aivue-sheet__ribbon"},eE={class:"aivue-sheet__file"},tE=["disabled"],nE=["disabled"],iE={class:"aivue-sheet__formula"},rE=["onKeydown"],sE=["onMousedown","onDblclick"],oE=["onKeydown"],aE={key:1},lE={class:"aivue-sheet__tabs"},cE=["onClick"],uE={class:"aivue-sheet__asks"},fE=["onClick"],dE={class:"aivue-sheet__ask"},hE=["disabled"],pE={key:0,class:"aivue-sheet__note"},mE={key:1,class:"aivue-sheet__note"},gE=Ct({__name:"AiSpreadsheet",props:{modelValue:{},client:{},theme:{default:"dark"}},emits:["update:modelValue"],setup(n,{emit:e}){const t=n,i=e,r=$r(t.modelValue?C(t.modelValue):tp()),s=Pt(()=>W1(r)),o=Ve("A1"),a=Ve("A1"),l=Ve(""),u=Ve(""),c=Ve(""),f=Ve("A1"),d=Ve(!1),p=Ve(""),v=Ve(""),M=Ve(!1),m=Ve(null),h=$r(new Set),b=Ve([]),x=Ve(t.theme),g=["Explain this sheet","Sum the amount","Name the paid customers","Sort by amount","Filter status overdue","Highlight amount above 1000","Add a margin column","Clear filter"];En(()=>t.theme,F=>{x.value=F}),En(()=>t.modelValue,F=>{F&&(r.sheets=C(F).sheets,r.active=F.active)}),En(r,()=>{i("update:modelValue",C(r)),d.value||(c.value=Ln(s.value,o.value))},{deep:!0});const D=Pt(()=>{const F=[];for(let P=0;P<s.value.rows;P+=1){if(P===0||!m.value){F.push(P);continue}const H=en(s.value,Je(m.value.column,P)).toLowerCase();if(H.includes(m.value.contains.toLowerCase())){F.push(P);continue}const V=Array.from({length:s.value.cols},(S,y)=>en(s.value,Je(y,P))).some(Boolean);!H&&V&&F.push(P)}return F});function C(F){return JSON.parse(JSON.stringify(F))}function R(){b.value.push(C(r)),b.value.length>40&&b.value.shift()}function N(){const F=b.value.pop();F&&(r.sheets=F.sheets,r.active=F.active,c.value=Ln(s.value,o.value))}function T(F,P){return Je(F,P)}function E(F){var P;return((P=s.value.cells[F])==null?void 0:P.style)||{}}function U(F,P){const H=Je(F,P),V=en(s.value,H);return $1(V,E(H).format)}function k(){const F=vn(a.value),P=vn(o.value);if(!F||!P)return[o.value];const H=[];for(let V=Math.min(F.row,P.row);V<=Math.max(F.row,P.row);V+=1)for(let S=Math.min(F.col,P.col);S<=Math.max(F.col,P.col);S+=1)H.push(Je(S,V));return H}function q(F,P){const H=Je(F,P);return{active:H===o.value,selected:k().includes(H),mark:h.has(H)}}function re(F,P){const H=E(Je(F,P));return{fontWeight:H.bold?600:400,fontStyle:H.italic?"italic":"normal",textAlign:H.align||"left"}}function le(F,P,H){Re();const V=Je(F,P);o.value=V,f.value=V,H||(a.value=V),c.value=Ln(s.value,V),l.value=""}function K(F,P){le(F,P,!1),l.value=o.value,u.value=Ln(s.value,o.value),yc(()=>ue==null?void 0:ue.focus())}let ue=null;function j(F){ue=F}function me(){l.value&&(R(),Wr(s.value,l.value,u.value),l.value="",c.value=u.value)}function ye(){l.value=""}function Re(){const F=f.value||o.value;c.value!==Ln(s.value,F)&&(R(),Wr(s.value,F,c.value))}function ke(){Re()}function Ge(F){if(l.value)return;const P=vn(o.value);if(!P)return;const H=(V,S)=>{const y=Math.max(0,Math.min(s.value.cols-1,V)),O=Math.max(0,Math.min(s.value.rows-1,S));le(y,O,F.shiftKey)};F.key==="ArrowRight"&&(F.preventDefault(),H(P.col+1,P.row)),F.key==="ArrowLeft"&&(F.preventDefault(),H(P.col-1,P.row)),F.key==="ArrowDown"&&(F.preventDefault(),H(P.col,P.row+1)),F.key==="ArrowUp"&&(F.preventDefault(),H(P.col,P.row-1)),F.key==="Enter"&&(F.preventDefault(),K(P.col,P.row)),(F.key==="Backspace"||F.key==="Delete")&&(F.preventDefault(),R(),k().forEach(V=>Wr(s.value,V,""))),F.key.length===1&&!F.metaKey&&!F.ctrlKey&&(K(P.col,P.row),u.value=F.key)}function ce(F){R();const P=!E(o.value)[F];k().forEach(H=>{const V=s.value.cells[H]||{raw:""};s.value.cells[H]={raw:V.raw,style:{...V.style,[F]:P}}})}function pe(F){R(),k().forEach(P=>{const H=s.value.cells[P]||{raw:""};s.value.cells[P]={raw:H.raw,style:{...H.style,align:F}}})}function Ae(F){R(),k().forEach(P=>{const H=s.value.cells[P]||{raw:""};s.value.cells[P]={raw:H.raw,style:{...H.style,format:F}}})}function xe(){const F=vn(o.value);if(F){R(),s.value.rows+=1;for(let P=s.value.rows-1;P>F.row;P-=1)for(let H=0;H<s.value.cols;H+=1){const V=Je(H,P-1),S=Je(H,P);s.value.cells[V]?s.value.cells[S]=s.value.cells[V]:delete s.value.cells[S]}for(let P=0;P<s.value.cols;P+=1)delete s.value.cells[Je(P,F.row)]}}function Oe(){const F=vn(o.value);if(F){R(),s.value.cols+=1;for(let P=s.value.cols-1;P>F.col;P-=1)for(let H=0;H<s.value.rows;H+=1){const V=Je(P-1,H),S=Je(P,H);s.value.cells[V]?s.value.cells[S]=s.value.cells[V]:delete s.value.cells[S]}for(let P=0;P<s.value.rows;P+=1)delete s.value.cells[Je(F.col,P)]}}function Ne(){const F=vn(o.value);if(!(!F||F.row===0)){R();for(let P=F.row;P<s.value.rows-1;P+=1)for(let H=0;H<s.value.cols;H+=1){const V=Je(H,P+1),S=Je(H,P);s.value.cells[V]?s.value.cells[S]=s.value.cells[V]:delete s.value.cells[S]}for(let P=0;P<s.value.cols;P+=1)delete s.value.cells[Je(P,s.value.rows-1)]}}function We(){const F=vn(o.value);F&&(R(),ip(s.value,F.col,"asc"),m.value=null)}function ft(){s.value.freezeHeader=!s.value.freezeHeader}function L(){m.value=null,v.value="Filter cleared."}function z(){R(),r.sheets.push(ep(`Sheet${r.sheets.length+1}`)),r.active=r.sheets.length-1}function w(){const F=J1(s.value,S=>en(s.value,S)),P=new Blob([F],{type:"text/csv"}),H=URL.createObjectURL(P),V=document.createElement("a");V.href=H,V.download=`${s.value.name}.csv`,V.click(),URL.revokeObjectURL(H)}async function fe(F){var P;const H=(P=F.target.files)==null?void 0:P[0];if(!H)return;const V=await H.text();R();const S=rp(H.name.replace(/\.csv$/i,"")||"Imported",Z1(V));r.sheets.splice(r.active,1,S)}async function ie(){const F=p.value.trim();if(!(!F||M.value)){M.value=!0,v.value="";try{R();const P=await K1(s.value,F,t.client);Y1(s.value,P.actions,{get filter(){return m.value},set filter(H){m.value=H},highlights:h}),v.value=P.message}catch(P){v.value=P instanceof Error?P.message:"The sheet could not answer that."}finally{M.value=!1}}}return c.value=Ln(s.value,o.value),(F,P)=>(Q(),se("div",{class:Tt(["aivue-sheet",{"aivue-sheet--light":x.value==="light"}])},[_("div",Q1,[_("label",eE,[P[14]||(P[14]=et(" Open CSV ")),_("input",{type:"file",accept:".csv,text/csv",onChange:fe},null,32)]),_("button",{type:"button",onClick:w},"Export CSV"),_("button",{type:"button",disabled:!b.value.length,onClick:N},"Undo",8,tE),P[16]||(P[16]=_("span",{class:"aivue-sheet__rule"},null,-1)),_("button",{type:"button",class:Tt({on:E(o.value).bold}),onClick:P[0]||(P[0]=H=>ce("bold"))},"B",2),_("button",{type:"button",class:Tt({on:E(o.value).italic}),onClick:P[1]||(P[1]=H=>ce("italic"))},P[15]||(P[15]=[_("i",null,"I",-1)]),2),_("button",{type:"button",onClick:P[2]||(P[2]=H=>pe("left"))},"Left"),_("button",{type:"button",onClick:P[3]||(P[3]=H=>pe("center"))},"Center"),_("button",{type:"button",onClick:P[4]||(P[4]=H=>pe("right"))},"Right"),_("button",{type:"button",onClick:P[5]||(P[5]=H=>Ae("currency"))},"$"),_("button",{type:"button",onClick:P[6]||(P[6]=H=>Ae("percent"))},"%"),_("button",{type:"button",onClick:P[7]||(P[7]=H=>Ae("number"))},"123"),P[17]||(P[17]=_("span",{class:"aivue-sheet__rule"},null,-1)),_("button",{type:"button",onClick:xe},"Insert row"),_("button",{type:"button",onClick:Oe},"Insert column"),_("button",{type:"button",onClick:Ne},"Delete row"),_("button",{type:"button",onClick:We},"Sort"),_("button",{type:"button",class:Tt({on:s.value.freezeHeader}),onClick:ft},"Freeze",2),_("button",{type:"button",disabled:!m.value,onClick:L},"Clear filter",8,nE),_("button",{type:"button",onClick:z},"New sheet"),_("button",{type:"button",onClick:P[8]||(P[8]=H=>x.value=x.value==="dark"?"light":"dark")},Pe(x.value==="dark"?"Light":"Dark"),1)]),_("div",iE,[_("span",null,Pe(o.value),1),P[18]||(P[18]=_("span",{class:"aivue-sheet__fx"},"fx",-1)),Ui(_("input",{"onUpdate:modelValue":P[9]||(P[9]=H=>c.value=H),"aria-label":"Formula bar",placeholder:"Value or expression, such as =SUM(C2:C6)",onFocus:P[10]||(P[10]=H=>{f.value=o.value,d.value=!0}),onKeydown:Io(xn(ke,["prevent"]),["enter"]),onBlur:P[11]||(P[11]=H=>{d.value=!1,ke()})},null,40,rE),[[Fi,c.value]])]),_("div",{class:"aivue-sheet__grid",tabindex:"0",onKeydown:Ge},[_("table",null,[_("thead",null,[_("tr",null,[P[19]||(P[19]=_("th",{class:"aivue-sheet__corner"},null,-1)),(Q(!0),se(Se,null,mt(s.value.cols,H=>(Q(),se("th",{key:H},Pe(Qe(zc)(H-1)),1))),128))])]),_("tbody",null,[(Q(!0),se(Se,null,mt(D.value,H=>(Q(),se("tr",{key:H,class:Tt({frozen:s.value.freezeHeader&&H===0})},[_("th",null,Pe(H+1),1),(Q(!0),se(Se,null,mt(s.value.cols,V=>(Q(),se("td",{key:V,class:Tt(q(V-1,H)),style:qt(re(V-1,H)),onMousedown:xn(S=>le(V-1,H,S.shiftKey),["prevent"]),onDblclick:S=>K(V-1,H)},[l.value===T(V-1,H)?Ui((Q(),se("input",{key:0,ref_for:!0,ref:j,"onUpdate:modelValue":P[12]||(P[12]=S=>u.value=S),onBlur:me,onKeydown:[Io(xn(me,["prevent"]),["enter"]),Io(xn(ye,["prevent"]),["esc"])]},null,40,oE)),[[Fi,u.value]]):(Q(),se("span",aE,Pe(U(V-1,H)),1))],46,sE))),128))],2))),128))])])],32),_("div",lE,[(Q(!0),se(Se,null,mt(r.sheets,(H,V)=>(Q(),se("button",{key:H.name+V,type:"button",class:Tt({on:V===r.active}),onClick:S=>r.active=V},Pe(H.name),11,cE))),128))]),_("form",{class:"aivue-sheet__ai",onSubmit:xn(ie,["prevent"])},[_("p",null,"Ask the sheet"+Pe(F.client?" with AI":""),1),_("div",uE,[(Q(),se(Se,null,mt(g,H=>_("button",{key:H,type:"button",onClick:V=>{p.value=H,ie()}},Pe(H),9,fE)),64))]),_("div",dE,[Ui(_("input",{"onUpdate:modelValue":P[13]||(P[13]=H=>p.value=H),"aria-label":"Ask the sheet",placeholder:"Sum the amount, write =C2-D2 in E2, sort by amount…"},null,512),[[Fi,p.value]]),_("button",{type:"submit",disabled:M.value},Pe(M.value?"Working":"Ask"),9,hE)]),m.value?(Q(),se("p",pE,"Filter on. Clear filter shows every row.")):fn("",!0),v.value?(Q(),se("p",mE,Pe(v.value),1)):fn("",!0)],32)],2))}}),vE=gE;function Mt(n){const[e,t,i]=n.split("-").map(Number);return Math.round(Date.UTC(e,t-1,i)/864e5)}function sp(n){return new Date(n*864e5).toISOString().slice(0,10)}function Mn(n,e){return sp(Mt(n)+e)}function Gi(n,e){return Math.max(0,Mt(e)-Mt(n))}function lc(){const n=new Date;return sp(Math.round(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5))}function Ir(n){return JSON.parse(JSON.stringify(n))}function op(n){return n.milestone?0:Gi(n.start,n.end)+1}function _E(n){const e=new Date(`${n}T00:00:00Z`).getUTCDay();return e===0||e===6}function xE(n){return n.split(/[\s,]+/).map(e=>e.trim()).filter(Boolean)}function kn(n,e){return n.tasks.filter(t=>t.parentId===e)}function Ft(n,e){return n.tasks.find(t=>t.id===e)}function ma(n,e){const t=[],i=r=>{for(const s of kn(n,r))t.push(s.id),i(s.id)};return i(e),t}function ME(n){const e=t=>{const i=Ft(n,t);if(!i)return;const r=kn(n,t).map(u=>e(u.id)).filter(Boolean);if(!r.length)return i;const s=r.map(u=>Mt(u.start)),o=r.map(u=>Mt(u.end));i.start=Mn("1970-01-01",Math.min(...s)-Mt("1970-01-01")),i.end=Mn("1970-01-01",Math.max(...o)-Mt("1970-01-01"));const a=r.reduce((u,c)=>u+Math.max(1,Gi(c.start,c.end)+(c.milestone?0:1)),0),l=r.reduce((u,c)=>{const f=Math.max(1,Gi(c.start,c.end)+(c.milestone?0:1));return u+c.progress*f},0);return i.progress=Math.round(l/a),r.every(u=>u.status==="done")?i.status="done":r.some(u=>u.status==="active"||u.status==="done")&&(i.status="active"),i};for(const t of kn(n,null))e(t.id)}function xi(n){var e;const t=new Map(n.tasks.map(s=>[s.id,s]));let i=!0,r=0;for(;i&&r<n.tasks.length+2;){i=!1,r+=1;for(const s of n.tasks){if(!((e=s.dependsOn)!=null&&e.length)||kn(n,s.id).length)continue;let o=Mt(s.start);for(const a of s.dependsOn){const l=t.get(a);l&&(o=Math.max(o,Mt(l.end)+1))}if(o>Mt(s.start)){const a=s.milestone?0:Gi(s.start,s.end);s.start=Mn("1970-01-01",o-Mt("1970-01-01")),s.end=Mn(s.start,a),i=!0}}}ME(n)}function ap(n,e,t){const i=[e,...ma(n,e)];for(const r of n.tasks)i.includes(r.id)&&(r.start=Mn(r.start,t),r.end=Mn(r.end,t));xi(n)}function lp(n){const e=n.tasks.filter(c=>!kn(n,c.id).length),t=new Map(e.map(c=>[c.id,c])),i=new Map,r=new Map,s=[],o=new Set,a=c=>{if(!o.has(c.id)){o.add(c.id);for(const f of c.dependsOn||[]){const d=t.get(f);d&&a(d)}s.push(c)}};e.forEach(a);let l=0;for(const c of s){const f=Math.max(Mt(c.start),...(c.dependsOn||[]).map(d=>(i.get(d)??Mt(c.start)-1)+1))+(c.milestone?0:Gi(c.start,c.end));i.set(c.id,f),l=Math.max(l,f)}for(const c of[...s].reverse()){const f=e.filter(v=>{var M;return(M=v.dependsOn)==null?void 0:M.includes(c.id)}),d=f.length?Math.min(...f.map(v=>(r.get(v.id)??l)-1)):l,p=c.milestone?0:Gi(c.start,c.end);r.set(c.id,d-p)}const u=new Set;for(const c of e){const f=Mt(c.start);(r.get(c.id)??f)-f<=0&&u.add(c.id)}for(const c of n.tasks)kn(n,c.id).some(f=>u.has(f.id)||ma(n,f.id).some(d=>u.has(d)))&&u.add(c.id);return u}function yE(n,e="",t="",i=""){const r=e.trim().toLowerCase(),s=[],o=l=>{const u=`${l.name} ${l.assignee||""} ${l.status}`.toLowerCase(),c=!r||u.includes(r),f=!t||l.status===t,d=!i||l.assignee===i;return c&&f&&d?!0:ma(n,l.id).some(p=>{const v=Ft(n,p);return v?o(v):!1})},a=(l,u,c)=>{for(const f of kn(n,l))o(f)&&(c||s.push({...f,depth:u}),a(f.id,u+1,c||!!f.collapsed))};return a(null,0,!1),s}function SE(n,e,t){const i=o=>e==="duration"?op(o):e==="progress"?o.progress:String(o[e]||"").toLowerCase(),r=[],s=o=>{const a=kn(n,o).slice().sort((l,u)=>{const c=i(l),f=i(u);return c<f?-1*t:c>f?1*t:0});for(const l of a)r.push(l),s(l.id)};s(null),n.tasks=r}function ol(n){n.baseline=Object.fromEntries(n.tasks.map(e=>[e.id,{start:e.start,end:e.end}]))}function EE(n,e,t){const i=Ft(n,e);!i||i.milestone||(i.end=Mt(t)<Mt(i.start)?i.start:t,xi(n))}function bE(n){const e=n.tasks.map(t=>Number(t.id.replace(/\D/g,""))||0);return`t${Math.max(0,...e)+1}`}function cp(n,e){const t={name:n,tasks:e.map(i=>({...i,dependsOn:i.dependsOn?[...i.dependsOn]:[]}))};return xi(t),t}function Gf(n,e){const t={};for(const i of e){if(i.type==="update"){const r=Ft(n,i.id);r&&Object.assign(r,i.patch)}if(i.type==="add"&&n.tasks.push({...i.task,dependsOn:i.task.dependsOn?[...i.task.dependsOn]:[]}),i.type==="remove"){const r=new Set([i.id,...ma(n,i.id)]);n.tasks=n.tasks.filter(s=>!r.has(s.id));for(const s of n.tasks)s.dependsOn=(s.dependsOn||[]).filter(o=>!r.has(o))}if(i.type==="shift"&&ap(n,i.id,i.days),i.type==="expand")for(const r of n.tasks)r.collapsed=i.collapsed;i.type==="filter"&&(i.query!==void 0&&(t.query=i.query),i.status!==void 0&&(t.status=i.status),i.assignee!==void 0&&(t.assignee=i.assignee)),i.type==="critical"&&(t.critical=i.on),i.type==="baseline"&&(t.baseline=i.on),i.type==="weekend"&&(t.weekend=i.on)}return xi(n),t}function Wf(n,e,t="New task"){var i;const r=n.tasks.filter(a=>a.parentId===e).at(-1),s=(r==null?void 0:r.end)||((i=n.tasks[0])==null?void 0:i.start)||"2026-01-06",o={id:bE(n),parentId:e,name:t,start:s,end:s,progress:0,status:"open",dependsOn:r?[r.id]:[]};return n.tasks.push(o),xi(n),o}function TE(n,e){const t=Ft(n,e);if(!t)return;const i=n.tasks.filter(o=>o.parentId===t.parentId),r=i.findIndex(o=>o.id===e),s=i[r-1];s&&(t.parentId=s.id,s.collapsed=!1,xi(n))}function AE(n,e){const t=Ft(n,e);if(!(t!=null&&t.parentId))return;const i=Ft(n,t.parentId);t.parentId=(i==null?void 0:i.parentId)??null,xi(n)}function $f(n,e){const t=e.toLowerCase();return[...n.tasks].sort((i,r)=>r.name.length-i.name.length).find(i=>t.includes(i.name.toLowerCase()))}function Ao(n,e){var t,i;const r=e.trim(),s=r.toLowerCase(),o=$f(n,r);if(/expand all/.test(s))return{message:"Expanded every task.",actions:[{type:"expand",collapsed:!1}]};if(/collapse all/.test(s))return{message:"Collapsed every group.",actions:[{type:"expand",collapsed:!0}]};if(/critical/.test(s))return{message:"Critical tasks are marked on the timeline.",actions:[{type:"critical",on:!0}]};if(/baseline/.test(s))return{message:"Baseline dates are on the timeline.",actions:[{type:"baseline",on:!0}]};if(/weekend/.test(s))return{message:"Weekends are marked on the timeline.",actions:[{type:"weekend",on:!0}]};const a=n.tasks.map(d=>d.assignee).find(d=>d&&s.includes(d.toLowerCase()));if(/filter|show|only/.test(s)&&a)return{message:`Showing tasks for ${a}.`,actions:[{type:"filter",assignee:a,status:"",query:""}]};const l=["open","active","done","hold"].find(d=>s.includes(d)||d==="active"&&/in progress/.test(s));if(/filter|show|only/.test(s)&&l)return{message:`Showing ${l} tasks.`,actions:[{type:"filter",status:l,query:""}]};if(/clear filter|show all/.test(s))return{message:"Filter cleared.",actions:[{type:"filter",status:"",query:"",assignee:""}]};const u=r.match(/assign\s+(.+?)\s+to\s+([A-Za-z][\w-]*)/i);if(u){const d=$f(n,u[1])||o;if(d)return{message:`${d.name} is assigned to ${u[2]}.`,actions:[{type:"update",id:d.id,patch:{assignee:u[2]}}]}}if(/complete|mark .* done|finish/.test(s)&&o)return{message:`${o.name} is done.`,actions:[{type:"update",id:o.id,patch:{status:"done",progress:100}}]};const c=s.match(/(?:shift|move|delay|slip)\s+.*?(-?\d+)\s+day/);if(c&&o){const d=Number(c[1])*(/earlier|back/.test(s)?-1:1);return{message:`Moved ${o.name} by ${d} day${Math.abs(d)===1?"":"s"}.`,actions:[{type:"shift",id:o.id,days:d}]}}const f=s.match(/(\d+)\s*%/);if(f&&o){const d=Math.max(0,Math.min(100,Number(f[1])));return{message:`${o.name} is ${d}% complete.`,actions:[{type:"update",id:o.id,patch:{progress:d,status:d===100?"done":"active"}}]}}if(/add|create/.test(s)){const d=r.replace(/^(add|create)\s+(a\s+)?(task\s+)?/i,"").replace(/^["']|["']$/g,"")||"New task";return{message:`Added ${d}.`,actions:[{type:"add",task:{id:`t${Date.now().toString().slice(-6)}`,parentId:o!=null&&o.id&&kn(n,o.id).length?o.id:(o==null?void 0:o.parentId)??null,name:d,start:(o==null?void 0:o.end)||((t=n.tasks[0])==null?void 0:t.start)||"2026-01-06",end:(o==null?void 0:o.end)||((i=n.tasks[0])==null?void 0:i.start)||"2026-01-06",progress:0,status:"open",dependsOn:o?[o.id]:[]}}]}}if(/explain|summar|status|what|how/.test(s)){const d=n.tasks.filter(m=>!kn(n,m.id).length),p=d.filter(m=>m.status==="done").length,v=[...lp(n)].map(m=>{var h;return(h=Ft(n,m))==null?void 0:h.name}).filter(Boolean).slice(0,4),M=n.tasks.find(m=>!m.parentId);return{message:`${n.name}: ${p} of ${d.length} tasks done. ${M?`${M.progress}% overall.`:""} Critical path includes ${v.join(", ")||"no linked tasks"}.`,actions:[]}}return o?{message:`${o.name} runs ${o.start} to ${o.end}, ${o.progress}% , ${o.status}.`,actions:[]}:{message:"Try “explain this plan”, “mark Wireframes done”, “shift Editor 3 days”, “filter active”, or “show the critical path”.",actions:[]}}async function wE(n,e,t){if(!t)return Ao(n,e);const i=n.tasks.map(r=>`${r.id}	${r.parentId||""}	${r.name}	${r.start}	${r.end}	${r.progress}	${r.status}	${(r.dependsOn||[]).join(",")}`).join(`
`);try{const r=await t.chat([{role:"system",content:'You operate a project timeline. Reply with JSON only: {"message":"...","actions":[...]}. Actions are update, add, remove, shift, expand, filter, critical, baseline, weekend. Dates are YYYY-MM-DD. Use task ids from the plan.'},{role:"user",content:`Plan ${n.name}:
${i}

Request: ${e}`}]),s=r.indexOf("{"),o=r.lastIndexOf("}");if(s<0||o<s)return Ao(n,e);const a=JSON.parse(r.slice(s,o+1));return!a||!Array.isArray(a.actions)?Ao(n,e):{message:a.message||"Updated the plan.",actions:a.actions}}catch{return Ao(n,e)}}function CE(n){const e="id,parentId,name,start,end,progress,status,assignee,milestone,dependsOn",t=n.tasks.map(i=>[i.id,i.parentId||"",Xf(i.name),i.start,i.end,String(i.progress),i.status,Xf(i.assignee||""),i.milestone?"1":"0",(i.dependsOn||[]).join(" ")].join(","));return[e,...t].join(`
`)}function RE(n,e){const t=e.trim().split(/\r?\n/).slice(1).filter(Boolean).map(i=>{const r=PE(i);return{id:r[0],parentId:r[1]||null,name:r[2],start:r[3],end:r[4],progress:Number(r[5])||0,status:r[6]||"open",assignee:r[7]||void 0,milestone:r[8]==="1",dependsOn:r[9]?r[9].split(/\s+/):[]}});return cp(n,t)}function Xf(n){return/[",\n]/.test(n)?`"${n.replace(/"/g,'""')}"`:n}function PE(n){const e=[];let t="",i=!1;for(let r=0;r<n.length;r+=1){const s=n[r];s==='"'?i&&n[r+1]==='"'?(t+='"',r+=1):i=!i:s===","&&!i?(e.push(t),t=""):t+=s}return e.push(t),e}function St(n){return Mn(lc(),n)}function up(){return cp("Studio launch",[{id:"t1",parentId:null,name:"Studio launch",start:St(0),end:St(39),progress:0,status:"active"},{id:"t2",parentId:"t1",name:"Research",start:St(0),end:St(10),progress:0,status:"active"},{id:"t3",parentId:"t2",name:"Interviews",start:St(0),end:St(4),progress:100,status:"done",assignee:"Mina"},{id:"t4",parentId:"t2",name:"Scope",start:St(6),end:St(10),progress:60,status:"active",assignee:"Jules",dependsOn:["t3"]},{id:"t5",parentId:"t1",name:"Design",start:St(13),end:St(24),progress:0,status:"open"},{id:"t6",parentId:"t5",name:"Wireframes",start:St(13),end:St(17),progress:20,status:"active",assignee:"Noor",dependsOn:["t4"]},{id:"t7",parentId:"t5",name:"Visual system",start:St(20),end:St(24),progress:0,status:"open",assignee:"Noor",dependsOn:["t6"]},{id:"t8",parentId:"t1",name:"Build",start:St(27),end:St(38),progress:0,status:"open"},{id:"t9",parentId:"t8",name:"Editor",start:St(27),end:St(31),progress:0,status:"open",assignee:"Ari",dependsOn:["t7"]},{id:"t10",parentId:"t8",name:"Timeline",start:St(34),end:St(38),progress:0,status:"open",assignee:"Ari",dependsOn:["t9"]},{id:"t11",parentId:"t1",name:"Ship",start:St(39),end:St(39),progress:0,status:"open",milestone:!0,dependsOn:["t10"]}])}const LE={class:"aivue-gantt__ribbon"},DE=["disabled"],IE=["disabled"],UE=["disabled"],NE=["disabled"],FE=["disabled"],OE=["disabled"],BE=["disabled"],kE={class:"aivue-gantt__file"},zE={class:"aivue-gantt__tools"},HE=["value"],VE={class:"aivue-gantt__board"},GE={class:"aivue-gantt__grid"},WE=["onClick"],$E=["onClick"],XE={key:1,class:"aivue-gantt__twist"},qE=["value","onChange"],YE=["value","onChange"],jE=["value","onChange"],KE=["value","onChange"],ZE=["value","onChange"],JE=["value","onChange"],QE=["value","onChange"],eb=["value","onChange"],tb=["width","height"],nb=["d"],ib=["onMousedown"],rb=["onMousedown"],sb=["onMousedown"],ob={class:"aivue-gantt__asks"},ab=["onClick"],lb={class:"aivue-gantt__ask"},cb=["disabled"],ub={key:0,class:"aivue-gantt__note"},fb=Ct({__name:"AiGantt",props:{modelValue:{},client:{},theme:{default:"dark"}},emits:["update:modelValue"],setup(n,{emit:e}){var t;const i=n,r=e,s=$r(Ir(i.modelValue||up())),o=Ve(((t=s.tasks[0])==null?void 0:t.id)||""),a=Ve(""),l=Ve(""),u=Ve(""),c=Ve("week"),f=Ve(!1),d=Ve(!0),p=Ve(!1),v=Ve(i.theme),M=Ve(""),m=Ve(""),h=Ve(!1),b=Ve([]),x=Ve([]),g=Ve(null),D=Ve(""),C=Ve(1),R=["Explain this plan","Show the critical path","Mark Wireframes done","Shift Editor 3 days","Filter active","Show Noor","Save a baseline"];En(()=>i.theme,W=>{v.value=W}),En(()=>i.modelValue,W=>{if(!W)return;const B=Ir(W);s.name=B.name,s.tasks=B.tasks,s.baseline=B.baseline}),En(s,()=>r("update:modelValue",Ir(s)),{deep:!0});const N=Pt(()=>yE(s,a.value,l.value,u.value)),T=Pt(()=>lp(s)),E=Pt(()=>[...new Set(s.tasks.map(W=>W.assignee).filter(Boolean))]),U=Pt(()=>c.value==="day"?28:c.value==="week"?16:8),k=Pt(()=>{const W=s.tasks.map(Le=>Mt(Le.start)),B=s.tasks.map(Le=>Mt(Le.end)),I=Mt(lc()),he=Math.min(...W),ae=Math.max(...B),ge=(I>=he-7&&I<=ae+7?Math.min(he,I):he)-2,Ce=(I>=he-7&&I<=ae+7?Math.max(ae,I):ae)+4;return{min:ge,max:Ce}}),q=Pt(()=>(k.value.max-k.value.min+1)*U.value),re=Pt(()=>{const W=Mt(lc());return W<k.value.min||W>k.value.max?-1:(W-k.value.min)*U.value}),le=Pt(()=>{if(!d.value)return[];const W=[];for(let B=k.value.min;B<=k.value.max;B+=1){const I=Mn("1970-01-01",B);_E(I)&&W.push({key:I,left:(B-k.value.min)*U.value,width:U.value})}return W}),K=Pt(()=>{const W=[];if(c.value==="month"){let I=k.value.min;for(;I<=k.value.max;){const he=Mn("1970-01-01",I),ae=new Date(`${he}T00:00:00Z`),ge=Date.UTC(ae.getUTCFullYear(),ae.getUTCMonth()+1,1)/864e5,Ce=Math.min(k.value.max+1,ge);W.push({key:he,label:ae.toLocaleString("en-US",{month:"short",timeZone:"UTC"}),width:(Ce-I)*U.value}),I=Ce}return W}const B=c.value==="week"?7:1;for(let I=k.value.min;I<=k.value.max;I+=B){const he=Mn("1970-01-01",I);W.push({key:he,label:c.value==="day"?he.slice(8):he.slice(5),width:Math.min(B,k.value.max-I+1)*U.value})}return W}),ue=Pt(()=>{const W=new Map(N.value.map((I,he)=>[I.id,he])),B=[];for(const I of N.value)for(const he of I.dependsOn||[]){const ae=N.value.find(He=>He.id===he);if(!ae||!W.has(he))continue;const ge=me(ae)+ye(ae),Ce=(W.get(he)||0)*36+18,Le=me(I),_e=(W.get(I.id)||0)*36+18;B.push({key:`${he}-${I.id}`,d:`M ${ge} ${Ce} C ${ge+12} ${Ce}, ${Le-12} ${_e}, ${Le} ${_e}`})}return B});function j(W){return kn(s,W).length>0}function me(W){return(Mt(W.start)-k.value.min)*U.value}function ye(W){return W.milestone?14:Math.max(U.value,(Gi(W.start,W.end)+1)*U.value)}function Re(W){var B;const I=(B=s.baseline)==null?void 0:B[W];return I?(Mt(I.start)-k.value.min)*U.value:0}function ke(W){var B;const I=(B=s.baseline)==null?void 0:B[W.id];return I?W.milestone?14:Math.max(U.value,(Gi(I.start,I.end)+1)*U.value):0}function Ge(){b.value.push(Ir(s)),b.value.length>40&&b.value.shift(),x.value=[]}function ce(W){s.name=W.name,s.tasks=W.tasks,s.baseline=W.baseline}function pe(){const W=b.value.pop();W&&(x.value.push(Ir(s)),ce(W))}function Ae(){const W=x.value.pop();W&&(b.value.push(Ir(s)),ce(W))}function xe(W){Ge();for(const B of s.tasks)B.collapsed=W}function Oe(W){const B=Ft(s,W);B&&(B.collapsed=!B.collapsed)}function Ne(W,B){const I=Ft(s,W);I&&(Ge(),Object.assign(I,B),B.progress===100&&(I.status="done"),B.milestone&&(I.end=I.start,I.progress=I.progress||0),xi(s))}function We(W,B){const I=Ft(s,W);!I||I.milestone||(Ge(),I.end=Mn(I.start,Math.max(0,B-1)),xi(s))}function ft(){var W;Ge();const B=o.value?((W=Ft(s,o.value))==null?void 0:W.parentId)??null:null;o.value=Wf(s,B).id}function L(){if(!o.value)return;Ge();const W=Ft(s,o.value);W&&(W.collapsed=!1),o.value=Wf(s,o.value).id}function z(){var W;o.value&&(Ge(),Gf(s,[{type:"remove",id:o.value}]),o.value=((W=s.tasks[0])==null?void 0:W.id)||"")}function w(){o.value&&(Ge(),TE(s,o.value))}function fe(){o.value&&(Ge(),AE(s,o.value))}function ie(){const W=o.value?Ft(s,o.value):void 0;W&&Ne(W.id,{milestone:!W.milestone})}function F(){s.baseline||(Ge(),ol(s)),p.value=!p.value}function P(W){Ge(),C.value=D.value===W&&C.value===1?-1:1,D.value=W,SE(s,W,C.value)}function H(W){const B=["month","week","day"],I=Math.max(0,Math.min(B.length-1,B.indexOf(c.value)+W));c.value=B[I]}function V(W){var B;(B=g.value)==null||B.scrollBy({left:W*Math.max(160,(g.value.clientWidth||240)*.8),behavior:"smooth"})}function S(){!g.value||re.value<0||g.value.scrollTo({left:Math.max(0,re.value-g.value.clientWidth/3),behavior:"smooth"})}function y(){const W=new Blob([CE(s)],{type:"text/csv"}),B=URL.createObjectURL(W),I=document.createElement("a");I.href=B,I.download=`${s.name}.csv`,I.click(),URL.revokeObjectURL(B)}async function O(W){var B;const I=(B=W.target.files)==null?void 0:B[0];if(!I)return;Ge();const he=RE(I.name.replace(/\.csv$/i,"")||"Imported",await I.text());s.name=he.name,s.tasks=he.tasks,s.baseline=void 0}function Y(W,B){var I;o.value=W;const he=B.clientX,ae=(I=Ft(s,W))==null?void 0:I.start;if(!ae)return;Ge();const ge=Le=>{const _e=Math.round((Le.clientX-he)/U.value),He=Ft(s,W);if(!He)return;const $e=_e-(Mt(He.start)-Mt(ae));$e&&ap(s,W,$e)},Ce=()=>{window.removeEventListener("mousemove",ge),window.removeEventListener("mouseup",Ce)};window.addEventListener("mousemove",ge),window.addEventListener("mouseup",Ce)}function ee(W,B){var I;o.value=W;const he=B.clientX,ae=(I=Ft(s,W))==null?void 0:I.end;if(!ae)return;Ge();const ge=Le=>{const _e=Math.round((Le.clientX-he)/U.value);EE(s,W,Mn(ae,_e))},Ce=()=>{window.removeEventListener("mousemove",ge),window.removeEventListener("mouseup",Ce)};window.addEventListener("mousemove",ge),window.addEventListener("mouseup",Ce)}async function J(){const W=M.value.trim();if(!(!W||h.value)){h.value=!0,m.value="";try{if(Ge(),/save a baseline|save baseline/i.test(W)){ol(s),p.value=!0,m.value="Baseline saved from the current dates.";return}const B=await wE(s,W,i.client),I=Gf(s,B.actions);I.query!==void 0&&(a.value=I.query),I.status!==void 0&&(l.value=I.status),I.assignee!==void 0&&(u.value=I.assignee),I.critical!==void 0&&(f.value=I.critical),I.baseline!==void 0&&(s.baseline||ol(s),p.value=I.baseline),I.weekend!==void 0&&(d.value=I.weekend),m.value=B.message}catch(B){m.value=B instanceof Error?B.message:"The timeline could not answer that."}finally{h.value=!1}}}return(W,B)=>(Q(),se("div",{class:Tt(["aivue-gantt",{"aivue-gantt--light":v.value==="light"}])},[_("div",LE,[_("button",{type:"button",onClick:B[0]||(B[0]=I=>xe(!1))},"Expand all"),_("button",{type:"button",onClick:B[1]||(B[1]=I=>xe(!0))},"Collapse all"),_("button",{type:"button",onClick:ft},"Add"),_("button",{type:"button",disabled:!o.value,onClick:L},"Add child",8,DE),_("button",{type:"button",disabled:!o.value,onClick:z},"Delete",8,IE),_("button",{type:"button",disabled:!o.value,onClick:w},"Indent",8,UE),_("button",{type:"button",disabled:!o.value,onClick:fe},"Outdent",8,NE),_("button",{type:"button",disabled:!o.value,onClick:ie},"Milestone",8,FE),_("button",{type:"button",disabled:!b.value.length,onClick:pe},"Undo",8,OE),_("button",{type:"button",disabled:!x.value.length,onClick:Ae},"Redo",8,BE),_("button",{type:"button",onClick:B[2]||(B[2]=I=>V(-1))},"Prev"),_("button",{type:"button",onClick:S},"Today"),_("button",{type:"button",onClick:B[3]||(B[3]=I=>V(1))},"Next"),_("button",{type:"button",onClick:B[4]||(B[4]=I=>H(-1))},"Zoom out"),_("button",{type:"button",onClick:B[5]||(B[5]=I=>H(1))},"Zoom in"),_("button",{type:"button",onClick:B[6]||(B[6]=I=>c.value="month")},"Fit"),_("button",{type:"button",class:Tt({on:f.value}),onClick:B[7]||(B[7]=I=>f.value=!f.value)},"Critical path",2),_("button",{type:"button",class:Tt({on:p.value}),onClick:F},"Baseline",2),_("button",{type:"button",class:Tt({on:d.value}),onClick:B[8]||(B[8]=I=>d.value=!d.value)},"Weekends",2),_("label",kE,[B[21]||(B[21]=et("Open CSV")),_("input",{type:"file",accept:".csv,text/csv",onChange:O},null,32)]),_("button",{type:"button",onClick:y},"Export CSV"),_("button",{type:"button",onClick:B[9]||(B[9]=I=>v.value=v.value==="dark"?"light":"dark")},Pe(v.value==="dark"?"Light":"Dark"),1)]),_("div",zE,[Ui(_("input",{"onUpdate:modelValue":B[10]||(B[10]=I=>a.value=I),"aria-label":"Search tasks",placeholder:"Search tasks"},null,512),[[Fi,a.value]]),Ui(_("select",{"onUpdate:modelValue":B[11]||(B[11]=I=>l.value=I),"aria-label":"Filter status"},B[22]||(B[22]=[Qd('<option value="">All statuses</option><option value="open">Open</option><option value="active">Active</option><option value="done">Done</option><option value="hold">Hold</option>',5)]),512),[[xl,l.value]]),Ui(_("select",{"onUpdate:modelValue":B[12]||(B[12]=I=>u.value=I),"aria-label":"Filter assignee"},[B[23]||(B[23]=_("option",{value:""},"All assignees",-1)),(Q(!0),se(Se,null,mt(E.value,I=>(Q(),se("option",{key:I,value:I},Pe(I),9,HE))),128))],512),[[xl,u.value]]),_("span",null,Pe(s.name),1)]),_("div",VE,[_("div",GE,[_("table",null,[_("thead",null,[_("tr",null,[_("th",null,[_("button",{type:"button",class:"aivue-gantt__sort",onClick:B[13]||(B[13]=I=>P("name"))},"Task")]),_("th",null,[_("button",{type:"button",class:"aivue-gantt__sort",onClick:B[14]||(B[14]=I=>P("assignee"))},"Assignee")]),_("th",null,[_("button",{type:"button",class:"aivue-gantt__sort",onClick:B[15]||(B[15]=I=>P("start"))},"Start")]),_("th",null,[_("button",{type:"button",class:"aivue-gantt__sort",onClick:B[16]||(B[16]=I=>P("end"))},"End")]),_("th",null,[_("button",{type:"button",class:"aivue-gantt__sort",onClick:B[17]||(B[17]=I=>P("duration"))},"Days")]),_("th",null,[_("button",{type:"button",class:"aivue-gantt__sort",onClick:B[18]||(B[18]=I=>P("progress"))},"Progress")]),_("th",null,[_("button",{type:"button",class:"aivue-gantt__sort",onClick:B[19]||(B[19]=I=>P("status"))},"Status")]),B[24]||(B[24]=_("th",null,"Depends",-1))])]),_("tbody",null,[(Q(!0),se(Se,null,mt(N.value,I=>(Q(),se("tr",{key:I.id,class:Tt({on:I.id===o.value}),onClick:he=>o.value=I.id},[_("td",null,[_("div",{class:"aivue-gantt__name",style:qt({paddingLeft:`${I.depth*14}px`})},[j(I.id)?(Q(),se("button",{key:0,class:"aivue-gantt__twist",type:"button",onClick:xn(he=>Oe(I.id),["stop"])},Pe(I.collapsed?"+":"–"),9,$E)):(Q(),se("span",XE)),_("input",{value:I.name,onChange:he=>Ne(I.id,{name:he.target.value})},null,40,qE)],4)]),_("td",null,[_("input",{value:I.assignee||"",onChange:he=>Ne(I.id,{assignee:he.target.value})},null,40,YE)]),_("td",null,[_("input",{type:"date",value:I.start,onChange:he=>Ne(I.id,{start:he.target.value})},null,40,jE)]),_("td",null,[_("input",{type:"date",value:I.end,onChange:he=>Ne(I.id,{end:he.target.value})},null,40,KE)]),_("td",null,[_("input",{type:"number",min:"0",value:Qe(op)(I),onChange:he=>We(I.id,Number(he.target.value))},null,40,ZE)]),_("td",null,[_("input",{type:"number",min:"0",max:"100",value:I.progress,onChange:he=>Ne(I.id,{progress:Number(he.target.value)})},null,40,JE)]),_("td",null,[_("select",{value:I.status,onChange:he=>Ne(I.id,{status:he.target.value})},B[25]||(B[25]=[_("option",{value:"open"},"Open",-1),_("option",{value:"active"},"Active",-1),_("option",{value:"done"},"Done",-1),_("option",{value:"hold"},"Hold",-1)]),40,QE)]),_("td",null,[_("input",{value:(I.dependsOn||[]).join(" "),onChange:he=>Ne(I.id,{dependsOn:Qe(xE)(he.target.value)})},null,40,eb)])],10,WE))),128))])])]),_("div",{class:"aivue-gantt__chart",ref_key:"chart",ref:g},[_("div",{class:"aivue-gantt__scale",style:qt({width:`${q.value}px`})},[(Q(!0),se(Se,null,mt(K.value,I=>(Q(),se("div",{key:I.key,class:"aivue-gantt__tick",style:qt({width:`${I.width}px`})},Pe(I.label),5))),128))],4),(Q(!0),se(Se,null,mt(le.value,I=>(Q(),se("div",{key:I.key,class:"aivue-gantt__weekend",style:qt({left:`${I.left}px`,width:`${I.width}px`})},null,4))),128)),re.value>=0?(Q(),se("div",{key:0,class:"aivue-gantt__today",style:qt({left:`${re.value}px`})},null,4)):fn("",!0),(Q(),se("svg",{class:"links",width:q.value,height:N.value.length*36},[(Q(!0),se(Se,null,mt(ue.value,I=>(Q(),se("path",{key:I.key,d:I.d,fill:"none",stroke:"#34d399","stroke-width":"1.2"},null,8,nb))),128))],8,tb)),(Q(!0),se(Se,null,mt(N.value,I=>{var he;return Q(),se("div",{key:I.id,class:"aivue-gantt__lane",style:qt({width:`${q.value}px`})},[p.value&&(he=s.baseline)!=null&&he[I.id]?(Q(),se("div",{key:0,class:"aivue-gantt__base",style:qt({left:`${Re(I.id)}px`,width:`${ke(I)}px`})},null,4)):fn("",!0),I.milestone?(Q(),se("div",{key:1,class:Tt(["aivue-gantt__mile",{critical:f.value&&T.value.has(I.id)}]),style:qt({left:`${me(I)}px`}),onMousedown:xn(ae=>Y(I.id,ae),["prevent"])},null,46,ib)):(Q(),se("div",{key:2,class:Tt(["aivue-gantt__bar",{critical:f.value&&T.value.has(I.id)}]),style:qt({left:`${me(I)}px`,width:`${ye(I)}px`}),onMousedown:xn(ae=>Y(I.id,ae),["prevent"])},[_("i",{style:qt({width:`${I.progress}%`})},null,4),_("b",{class:"aivue-gantt__handle",onMousedown:xn(ae=>ee(I.id,ae),["stop","prevent"])},null,40,sb)],46,rb))],4)}),128))],512)]),_("form",{class:"aivue-gantt__ai",onSubmit:xn(J,["prevent"])},[_("p",null,"Ask the timeline"+Pe(W.client?" with AI":""),1),_("div",ob,[(Q(),se(Se,null,mt(R,I=>_("button",{key:I,type:"button",onClick:he=>{M.value=I,J()}},Pe(I),9,ab)),64))]),_("div",lb,[Ui(_("input",{"onUpdate:modelValue":B[20]||(B[20]=I=>M.value=I),"aria-label":"Ask the timeline",placeholder:"Explain this plan, mark Wireframes done, assign Scope to Jules…"},null,512),[[Fi,M.value]]),_("button",{type:"submit",disabled:h.value},Pe(h.value?"Working":"Ask"),9,cb)]),m.value?(Q(),se("p",ub,Pe(m.value),1)):fn("",!0)],32)],2))}}),db=fb,wo=[{name:"@aivue/agent",group:"Runtime",text:"Streaming runs, tools, approvals, shared page state, and generative UI.",controls:"AiAgent, AiThread, AiMessage, AiReasoning, AiToolCall, AiApproval, AiPlan, AiSources, AiSuggestions, AiContext, AiComposer, useAgent"},{name:"@aivue/stream-markdown",group:"Runtime",text:"Markdown that stays valid while tokens are still arriving.",controls:"AiStreamMarkdown"},{name:"@aivue/cli",group:"Runtime",text:"Scaffold an agent panel or a Nuxt plugin from the terminal.",controls:"aivue add agent, aivue add nuxt"},{name:"@aivue/core",group:"Runtime",text:"One client for GPT-6.1 Sol, Claude Sonnet 5.5, Gemini 3.8 Flash, DeepSeek Flash, Hugging Face, and Ollama.",controls:"AIClient, useAIClient"},{name:"@aivue/chatbot",group:"Conversation",text:"Multi-provider chat with streaming, voice, attachments, and RAG.",controls:"AiChatWindow, AiChatRAG, useChatEngine"},{name:"@aivue/chatbot-storage",group:"Conversation",text:"Persist threads so a conversation survives a reload.",controls:"Storage adapters for the chatbot"},{name:"@aivue/browser-llm",group:"Conversation",text:"Run a model in the browser with WebGPU. No key leaves the page.",controls:"AiBrowserLLM, useBrowserLLM"},{name:"@aivue/mcp-client",group:"Conversation",text:"Connect the agent to Model Context Protocol tools and resources.",controls:"AiMcpClient, useMcp"},{name:"@aivue/writer",group:"Writing",text:"Rewrite, shorten, expand, fix grammar, change tone, and continue in place.",controls:"AiWriter, useWriter"},{name:"@aivue/summarizer",group:"Writing",text:"Short, medium, or long summaries, as a paragraph, bullets, or a plain explanation.",controls:"AiSummarizer, useSummarizer"},{name:"@aivue/translate",group:"Writing",text:"Detect a language, translate, and switch formality.",controls:"AiTranslate, useTranslate"},{name:"@aivue/moderation",group:"Writing",text:"Score a draft for hate, harassment, sexual content, violence, self-harm, and spam.",controls:"AiModeration, useModeration"},{name:"@aivue/smart-datatable",group:"Data",text:"Ask a table a question and let the agent filter, explain, and act on rows.",controls:"AiSmartDataTable"},{name:"@aivue/spreadsheet",group:"Data",text:"An Excel-like sheet with expressions, theme, CSV, and a prompt that can total, sort, and explain it.",controls:"AiSpreadsheet"},{name:"@aivue/gantt",group:"Data",text:"A project timeline with hierarchy, assignees, dependencies, baseline, zoom, critical path, CSV, and a prompt that can edit the plan.",controls:"AiGantt"},{name:"@aivue/tabular-intelligence",group:"Data",text:"Statistics, charts, and models over rows you already have.",controls:"AiTabularIntelligence"},{name:"@aivue/hierarchical-memory",group:"Data",text:"Memory trees for long documents and wide tables.",controls:"AiHierarchicalMemory"},{name:"@aivue/doc-intelligence",group:"Data",text:"Pull structured fields from invoices, receipts, and identity documents.",controls:"AiDocIntelligence"},{name:"@aivue/image-caption",group:"Data",text:"Write a caption for an uploaded or remote image.",controls:"AiImageCaption"},{name:"@aivue/guided-form",group:"Input",text:"Turn a schema into one question at a time, with the model beside the field.",controls:"AiGuidedForm"},{name:"@aivue/smartform",group:"Input",text:"Validation that reads the intent of the form, not only the regex.",controls:"AiSmartForm"},{name:"@aivue/autosuggest",group:"Input",text:"Suggestions ranked for the field the user is in.",controls:"AiAutosuggest"},{name:"@aivue/predictive-input",group:"Input",text:"Finish the sentence the user has started.",controls:"AiPredictiveInput"},{name:"@aivue/voice-actions",group:"Input",text:"Turn speech into commands the page can run.",controls:"AiVoiceActions"},{name:"@aivue/smart-notify",group:"Surface",text:"Group notifications and time them to attention.",controls:"AiSmartNotify"},{name:"@aivue/emotion-ui",group:"Surface",text:"Let the interface follow the tone of what the user just said.",controls:"AiEmotionUi"},{name:"@aivue/analytics",group:"Surface",text:"See how people and agents move through a conversation.",controls:"AiAnalytics"},{name:"@aivue/360-spin",group:"Surface",text:"A product turntable the agent can narrate.",controls:"Ai360Spin"},{name:"@aivue/ai-360-generator",group:"Surface",text:"Build a 360° view from a single product image.",controls:"Ai360Generator"}],hb={"@aivue/agent":"orbit","@aivue/stream-markdown":"lines","@aivue/cli":"terminal","@aivue/core":"hex","@aivue/chatbot":"chat","@aivue/chatbot-storage":"database","@aivue/browser-llm":"cpu","@aivue/mcp-client":"nodes","@aivue/writer":"pen","@aivue/summarizer":"list","@aivue/translate":"translate","@aivue/moderation":"shield","@aivue/smart-datatable":"table","@aivue/spreadsheet":"table","@aivue/tabular-intelligence":"chart","@aivue/hierarchical-memory":"tree","@aivue/doc-intelligence":"doc","@aivue/image-caption":"image","@aivue/guided-form":"form","@aivue/smartform":"check","@aivue/autosuggest":"suggest","@aivue/predictive-input":"cursor","@aivue/voice-actions":"mic","@aivue/smart-notify":"bell","@aivue/emotion-ui":"face","@aivue/analytics":"chart","@aivue/360-spin":"spin","@aivue/ai-360-generator":"cube"},pb=[{index:"01",icon:"lines",title:"Stream the run",text:"Tokens, reasoning, and markdown land in the thread while the model is still writing."},{index:"02",icon:"tool",title:"Call the page",text:"Tools you register can filter a table, open a document, or change the screen the user is looking at."},{index:"03",icon:"approval",title:"Wait for a person",text:"A refund, a send, or a delete pauses on an approval instead of running itself."},{index:"04",icon:"panel",title:"Render your component",text:"The agent can place your Vue component in the thread and share state with it."}],mb=[{name:"AiThread",icon:"thread",package:"@aivue/agent",text:"The scroll of a run: messages, tools, and the composer."},{name:"AiMessage",icon:"message",package:"@aivue/agent",text:"One turn, from the person or from the agent."},{name:"AiReasoning",icon:"reason",package:"@aivue/agent",text:"The model’s working notes, separate from the answer."},{name:"AiToolCall",icon:"tool",package:"@aivue/agent",text:"Name, arguments, and result of a tool, as they arrive."},{name:"AiApproval",icon:"approval",package:"@aivue/agent",text:"A pause with approve and reject, before a sensitive tool runs."},{name:"AiPlan",icon:"list",package:"@aivue/agent",text:"The steps the agent plans, and which one it is on."},{name:"AiSources",icon:"doc",package:"@aivue/agent",text:"The pages and records a reply is drawn from."},{name:"AiSuggestions",icon:"suggest",package:"@aivue/agent",text:"Follow-up prompts the person can send in one click."},{name:"AiContext",icon:"chart",package:"@aivue/agent",text:"How much of the context window this thread has used."},{name:"AiComposer",icon:"composer",package:"@aivue/agent",text:"The field that starts the next turn."},{name:"AiAgent",icon:"panel",package:"@aivue/agent",text:"The whole panel: thread, status, and approval events."},{name:"useAgent",icon:"play",package:"@aivue/agent",text:"Play an event stream, register tools, and share state with the page."},{name:"AiStreamMarkdown",icon:"lines",package:"@aivue/stream-markdown",text:"Incomplete markdown that does not flicker or break a fence."}],gb=[{src:"hero",title:"The suite",text:"Chat, forms, and vision on one surface."},{src:"chatbot",title:"Conversation",text:"A thread with voice, files, and RAG."},{src:"smartform",title:"Forms",text:"Validation that reads the field, not only the regex."},{src:"autosuggest",title:"Input",text:"Suggestions beside the cursor."},{src:"caption",title:"Vision",text:"A caption for the image on the page."},{src:"analytics",title:"Signal",text:"How people and agents move through a run."}],vb="data:image/svg+xml,%3csvg%20width='640'%20height='400'%20viewBox='0%200%20640%20400'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='640'%20height='400'%20rx='28'%20fill='%23F4F4F5'/%3e%3cg%20opacity='0.55'%20stroke='%23E4E4E7'%3e%3cpath%20d='M40%2080h560M40%20160h560M40%20240h560M40%20320h560'/%3e%3cpath%20d='M80%2040v320M200%2040v320M320%2040v320M440%2040v320M560%2040v320'/%3e%3c/g%3e%3cg%20filter='url(%23s)'%3e%3crect%20x='78'%20y='86'%20width='220'%20height='228'%20rx='18'%20fill='%23FFFFFF'/%3e%3crect%20x='96'%20y='108'%20width='88'%20height='10'%20rx='5'%20fill='%2334D399'/%3e%3crect%20x='96'%20y='140'%20width='150'%20height='36'%20rx='12'%20fill='%2309090B'/%3e%3crect%20x='110'%20y='154'%20width='92'%20height='8'%20rx='4'%20fill='%23A7F3D0'/%3e%3crect%20x='132'%20y='190'%20width='148'%20height='36'%20rx='12'%20fill='%23ECFDF5'/%3e%3crect%20x='146'%20y='204'%20width='100'%20height='8'%20rx='4'%20fill='%2352525B'/%3e%3crect%20x='96'%20y='246'%20width='168'%20height='36'%20rx='12'%20fill='%2318181B'/%3e%3crect%20x='110'%20y='260'%20width='110'%20height='8'%20rx='4'%20fill='%2334D399'/%3e%3c/g%3e%3cg%20filter='url(%23s)'%3e%3crect%20x='250'%20y='58'%20width='168'%20height='120'%20rx='18'%20fill='%2318181B'/%3e%3ccircle%20cx='278'%20cy='90'%20r='10'%20fill='%2334D399'/%3e%3crect%20x='298'%20y='84'%20width='88'%20height='8'%20rx='4'%20fill='%23A7F3D0'/%3e%3crect%20x='270'%20y='116'%20width='128'%20height='8'%20rx='4'%20fill='%2352525B'/%3e%3crect%20x='270'%20y='134'%20width='96'%20height='8'%20rx='4'%20fill='%2352525B'/%3e%3c/g%3e%3cg%20filter='url(%23s)'%3e%3crect%20x='360'%20y='168'%20width='210'%20height='168'%20rx='18'%20fill='%23FFFFFF'/%3e%3crect%20x='380'%20y='190'%20width='70'%20height='8'%20rx='4'%20fill='%2334D399'/%3e%3crect%20x='380'%20y='214'%20width='170'%20height='28'%20rx='8'%20fill='%23ECFDF5'%20stroke='%237DCEA0'%20stroke-width='1.5'/%3e%3crect%20x='380'%20y='254'%20width='170'%20height='28'%20rx='8'%20fill='%23FFF'%20stroke='%23E7A3A3'%20stroke-width='1.5'/%3e%3crect%20x='380'%20y='296'%20width='72'%20height='18'%20rx='9'%20fill='%2309090B'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='s'%20x='50'%20y='30'%20width='560'%20height='340'%20filterUnits='userSpaceOnUse'%3e%3cfeDropShadow%20dx='0'%20dy='10'%20stdDeviation='12'%20flood-color='%2318181B'%20flood-opacity='0.12'/%3e%3c/filter%3e%3c/defs%3e%3c/svg%3e",_b="data:image/svg+xml,%3csvg%20width='640'%20height='400'%20viewBox='0%200%20640%20400'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='640'%20height='400'%20rx='28'%20fill='%23F4F4F5'/%3e%3crect%20x='70'%20y='36'%20width='500'%20height='328'%20rx='24'%20fill='%23FFFFFF'/%3e%3crect%20x='70'%20y='36'%20width='500'%20height='56'%20rx='24'%20fill='%2318181B'/%3e%3crect%20x='70'%20y='68'%20width='500'%20height='24'%20fill='%2318181B'/%3e%3ccircle%20cx='108'%20cy='64'%20r='12'%20fill='%2334D399'/%3e%3crect%20x='132'%20y='58'%20width='92'%20height='8'%20rx='4'%20fill='%23A7F3D0'/%3e%3crect%20x='102'%20y='124'%20width='210'%20height='44'%20rx='16'%20fill='%23ECFDF5'/%3e%3crect%20x='118'%20y='142'%20width='140'%20height='8'%20rx='4'%20fill='%2352525B'/%3e%3crect%20x='300'%20y='186'%20width='240'%20height='64'%20rx='16'%20fill='%2309090B'/%3e%3crect%20x='318'%20y='204'%20width='160'%20height='8'%20rx='4'%20fill='%23A7F3D0'/%3e%3crect%20x='318'%20y='222'%20width='120'%20height='8'%20rx='4'%20fill='%2334D399'/%3e%3crect%20x='102'%20y='270'%20width='168'%20height='36'%20rx='16'%20fill='%23ECFDF5'/%3e%3crect%20x='118'%20y='284'%20width='110'%20height='8'%20rx='4'%20fill='%2352525B'/%3e%3crect%20x='102'%20y='322'%20width='436'%20height='22'%20rx='11'%20fill='%23F4F4F5'%20stroke='%23E4E4E7'/%3e%3c/svg%3e",xb="data:image/svg+xml,%3csvg%20width='640'%20height='400'%20viewBox='0%200%20640%20400'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='640'%20height='400'%20rx='28'%20fill='%23F4F4F5'/%3e%3crect%20x='120'%20y='40'%20width='400'%20height='320'%20rx='24'%20fill='%23FFFFFF'/%3e%3crect%20x='148'%20y='68'%20width='120'%20height='12'%20rx='6'%20fill='%2318181B'/%3e%3crect%20x='148'%20y='92'%20width='220'%20height='8'%20rx='4'%20fill='%2334D399'/%3e%3crect%20x='148'%20y='124'%20width='64'%20height='8'%20rx='4'%20fill='%2371717A'/%3e%3crect%20x='148'%20y='140'%20width='344'%20height='40'%20rx='12'%20fill='%23FFFFFF'%20stroke='%237DCEA0'%20stroke-width='1.6'/%3e%3ccircle%20cx='464'%20cy='160'%20r='8'%20fill='%231F8A4C'/%3e%3cpath%20d='M460%20160l2.4%202.4%205-5'%20stroke='%23fff'%20stroke-width='1.4'%20stroke-linecap='round'/%3e%3crect%20x='148'%20y='198'%20width='64'%20height='8'%20rx='4'%20fill='%2371717A'/%3e%3crect%20x='148'%20y='214'%20width='344'%20height='40'%20rx='12'%20fill='%23FFFFFF'%20stroke='%23E7A3A3'%20stroke-width='1.6'/%3e%3ccircle%20cx='464'%20cy='234'%20r='8'%20fill='%23C45252'/%3e%3cpath%20d='M461%20231l6%206M467%20231l-6%206'%20stroke='%23fff'%20stroke-width='1.4'%20stroke-linecap='round'/%3e%3crect%20x='148'%20y='278'%20width='120'%20height='36'%20rx='18'%20fill='%2309090B'/%3e%3crect%20x='176'%20y='292'%20width='64'%20height='8'%20rx='4'%20fill='%23A7F3D0'/%3e%3crect%20x='280'%20y='278'%20width='120'%20height='36'%20rx='18'%20fill='%23ECFDF5'/%3e%3crect%20x='304'%20y='292'%20width='72'%20height='8'%20rx='4'%20fill='%2352525B'/%3e%3c/svg%3e",Mb="data:image/svg+xml,%3csvg%20width='640'%20height='400'%20viewBox='0%200%20640%20400'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='640'%20height='400'%20rx='28'%20fill='%23F4F4F5'/%3e%3crect%20x='90'%20y='70'%20width='460'%20height='64'%20rx='18'%20fill='%23FFFFFF'/%3e%3ccircle%20cx='132'%20cy='102'%20r='14'%20fill='%23ECFDF5'/%3e%3cpath%20d='M138%20108l6%206'%20stroke='%2352525B'%20stroke-width='1.8'%20stroke-linecap='round'/%3e%3ccircle%20cx='132'%20cy='102'%20r='6'%20stroke='%2352525B'%20stroke-width='1.6'/%3e%3crect%20x='164'%20y='96'%20width='140'%20height='10'%20rx='5'%20fill='%2318181B'/%3e%3crect%20x='312'%20y='94'%20width='2'%20height='16'%20rx='1'%20fill='%2334D399'/%3e%3crect%20x='90'%20y='150'%20width='460'%20height='180'%20rx='18'%20fill='%23FFFFFF'/%3e%3crect%20x='114'%20y='174'%20width='412'%20height='36'%20rx='10'%20fill='%23ECFDF5'/%3e%3crect%20x='132'%20y='188'%20width='160'%20height='8'%20rx='4'%20fill='%2318181B'/%3e%3crect%20x='114'%20y='222'%20width='412'%20height='36'%20rx='10'%20fill='%23FAFAFA'/%3e%3crect%20x='132'%20y='236'%20width='120'%20height='8'%20rx='4'%20fill='%23A1A1AA'/%3e%3crect%20x='114'%20y='270'%20width='412'%20height='36'%20rx='10'%20fill='%23FAFAFA'/%3e%3crect%20x='132'%20y='284'%20width='180'%20height='8'%20rx='4'%20fill='%23A1A1AA'/%3e%3c/svg%3e",yb="data:image/svg+xml,%3csvg%20width='640'%20height='400'%20viewBox='0%200%20640%20400'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='640'%20height='400'%20rx='28'%20fill='%23F4F4F5'/%3e%3crect%20x='56'%20y='48'%20width='300'%20height='304'%20rx='22'%20fill='%2318181B'/%3e%3ccircle%20cx='130'%20cy='120'%20r='22'%20fill='%2334D399'/%3e%3cpath%20d='M72%20300l70-78%2048%2040%2036-28%2074%2066v28H72z'%20fill='%2327272A'/%3e%3cpath%20d='M72%20300l70-60%2048%2034%2036-22%2074%2048v20H72z'%20fill='%2310B981'/%3e%3crect%20x='380'%20y='72'%20width='200'%20height='256'%20rx='22'%20fill='%23FFFFFF'/%3e%3crect%20x='404'%20y='100'%20width='88'%20height='10'%20rx='5'%20fill='%2334D399'/%3e%3crect%20x='404'%20y='132'%20width='152'%20height='8'%20rx='4'%20fill='%2318181B'/%3e%3crect%20x='404'%20y='152'%20width='128'%20height='8'%20rx='4'%20fill='%2371717A'/%3e%3crect%20x='404'%20y='172'%20width='140'%20height='8'%20rx='4'%20fill='%2371717A'/%3e%3crect%20x='404'%20y='210'%20width='152'%20height='36'%20rx='10'%20fill='%23ECFDF5'/%3e%3crect%20x='418'%20y='224'%20width='90'%20height='8'%20rx='4'%20fill='%2352525B'/%3e%3crect%20x='404'%20y='258'%20width='120'%20height='28'%20rx='14'%20fill='%2309090B'/%3e%3crect%20x='422'%20y='268'%20width='84'%20height='8'%20rx='4'%20fill='%23A7F3D0'/%3e%3c/svg%3e",Sb="data:image/svg+xml,%3csvg%20width='640'%20height='400'%20viewBox='0%200%20640%20400'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='640'%20height='400'%20rx='28'%20fill='%23F4F4F5'/%3e%3crect%20x='48'%20y='48'%20width='360'%20height='304'%20rx='22'%20fill='%23FFFFFF'/%3e%3crect%20x='76'%20y='76'%20width='100'%20height='10'%20rx='5'%20fill='%2318181B'/%3e%3cpath%20d='M84%20300h292'%20stroke='%23E4E4E7'/%3e%3crect%20x='104'%20y='220'%20width='28'%20height='80'%20rx='6'%20fill='%23D4D4D8'/%3e%3crect%20x='152'%20y='180'%20width='28'%20height='120'%20rx='6'%20fill='%2334D399'/%3e%3crect%20x='200'%20y='150'%20width='28'%20height='150'%20rx='6'%20fill='%2334D399'/%3e%3crect%20x='248'%20y='120'%20width='28'%20height='180'%20rx='6'%20fill='%2318181B'/%3e%3crect%20x='296'%20y='168'%20width='28'%20height='132'%20rx='6'%20fill='%2334D399'/%3e%3cpath%20d='M118%20210l48-28%2048-22%2048-24%2048%2036'%20stroke='%2310B981'%20stroke-width='2'%20stroke-linecap='round'/%3e%3crect%20x='428'%20y='48'%20width='164'%20height='92'%20rx='18'%20fill='%2318181B'/%3e%3crect%20x='448'%20y='70'%20width='72'%20height='8'%20rx='4'%20fill='%2334D399'/%3e%3crect%20x='448'%20y='92'%20width='96'%20height='16'%20rx='6'%20fill='%23A7F3D0'/%3e%3crect%20x='428'%20y='156'%20width='164'%20height='92'%20rx='18'%20fill='%23FFFFFF'/%3e%3crect%20x='448'%20y='178'%20width='72'%20height='8'%20rx='4'%20fill='%2334D399'/%3e%3crect%20x='448'%20y='200'%20width='80'%20height='16'%20rx='6'%20fill='%2318181B'/%3e%3crect%20x='428'%20y='264'%20width='164'%20height='88'%20rx='18'%20fill='%23FFFFFF'/%3e%3crect%20x='448'%20y='286'%20width='72'%20height='8'%20rx='4'%20fill='%2334D399'/%3e%3crect%20x='448'%20y='308'%20width='110'%20height='16'%20rx='6'%20fill='%2352525B'/%3e%3c/svg%3e",Eb={key:0},bb={class:"library-bar"},Tb={key:1,class:"studio"},Ab={class:"nav"},wb={class:"mark",href:"#top"},Cb={class:"nav-links"},Rb={class:"nav-cta",href:"https://github.com/reachbrt/VueAI"},Pb={id:"top"},Lb={class:"hero"},Db={class:"hero-copy"},Ib={class:"hero-actions"},Ub={class:"btn btn-ghost",href:"#packages"},Nb={class:"hero-stage"},Fb={class:"orbit","aria-hidden":"true"},Ob={class:"slab slab-back"},Bb={class:"slab slab-mid"},kb={class:"slab slab-front"},zb={class:"section","aria-label":"How a run moves"},Hb={class:"steps"},Vb={class:"badge"},Gb={class:"section scenes","aria-label":"Product scenes"},Wb={class:"scene-grid"},$b=["src","alt"],Xb={id:"architecture",class:"section"},qb={class:"lanes"},Yb={id:"spreadsheet",class:"section"},jb={id:"gantt",class:"section"},Kb={id:"agent",class:"section"},Zb={id:"controls",class:"section"},Jb={class:"control-index"},Qb={class:"badge"},eT={id:"packages",class:"section"},tT={class:"section-intro"},nT={class:"package-grid"},iT=["href"],rT={class:"card-top"},sT={class:"badge"},oT={class:"dock","aria-label":"Studio"},aT={class:"dock-mark",href:"#top"},lT=Ct({__name:"SiteApp",setup(n){const e={hero:vb,chatbot:_b,smartform:xb,autosuggest:Mb,caption:yb,analytics:Sb},t=["Runtime","Conversation","Writing","Data","Input","Surface"],i=Pt(()=>t.map(u=>({name:u,items:wo.filter(c=>c.group===u)}))),r=void 0,s=up(),o=tp([rp("Invoices",[["Customer","Status","Amount","Cost"],["Northwind","overdue","1840","920"],["Contoso","paid","640","210"],["Fabrikam","overdue","420","180"],["Adventure","open","1280","700"],["Litware","paid","960","410"]])]),a=hm(()=>qg(()=>import("./App-DSrvE9NT.js").then(u=>u.A),__vite__mapDeps([0,1]))),l=Ve(!1);return En(l,u=>{document.body.style.background=u?"":"#ffffff",document.body.style.color=u?"":"#09090b"},{immediate:!0}),(u,c)=>l.value?(Q(),se("div",Eb,[_("div",bb,[c[3]||(c[3]=_("strong",null,"Component library",-1)),_("button",{type:"button",onClick:c[0]||(c[0]=f=>l.value=!1)},"Back to studio")]),Be(Qe(a))])):(Q(),se("div",Tb,[_("header",Ab,[_("a",wb,[Be(Lt,{name:"orbit"}),c[4]||(c[4]=et(" VueAI",-1))]),_("nav",Cb,[c[6]||(c[6]=Qd('<a href="#architecture">Architecture</a><a href="#spreadsheet">Spreadsheet</a><a href="#gantt">Gantt</a><a href="#agent">Agent</a><a href="#controls">Controls</a><a href="#packages">Packages</a>',6)),_("button",{type:"button",onClick:c[1]||(c[1]=f=>l.value=!0)},"Library"),_("a",Rb,[Be(Lt,{name:"github"}),c[5]||(c[5]=et(" GitHub",-1))])])]),_("main",Pb,[_("section",Lb,[_("div",Db,[c[8]||(c[8]=_("p",{class:"kicker"},[_("span",null,"[ 000 ]"),et(" Agent runtime for Vue")],-1)),c[9]||(c[9]=_("h1",null,[_("span",null,"A component suite"),_("span",null,"the agent can call,"),_("span",{class:"hero-accent"},"on the page it is in.")],-1)),c[10]||(c[10]=_("p",{class:"lede"},"Streaming, tools, approvals, and your own Vue components inside the thread. Every package below is a control the agent can use, and a component you can place on its own.",-1)),_("div",Ib,[c[7]||(c[7]=_("a",{class:"btn",href:"#agent"},"Open the studio",-1)),_("a",Ub,"All "+Pe(Qe(wo).length)+" packages",1)])]),_("div",Nb,[c[20]||(c[20]=_("div",{class:"hero-grid","aria-hidden":"true"},null,-1)),Be(k1),_("div",Fb,[_("article",Ob,[_("p",null,[Be(Lt,{name:"database"}),c[11]||(c[11]=et(" Shared state",-1))]),c[12]||(c[12]=_("strong",null,"filter = overdue",-1)),c[13]||(c[13]=_("span",null,"The table and the thread read the same object.",-1))]),_("article",Bb,[_("p",null,[Be(Lt,{name:"tool"}),c[14]||(c[14]=et(" Tool",-1))]),c[15]||(c[15]=_("strong",null,"filter_invoices",-1)),c[16]||(c[16]=_("span",null,'{"status":"overdue"} · 2 rows',-1))]),_("article",kb,[_("p",null,[Be(Lt,{name:"approval"}),c[17]||(c[17]=et(" Approval",-1))]),c[18]||(c[18]=_("strong",null,"Refund invoice 1042",-1)),c[19]||(c[19]=_("span",null,"Waiting. The agent does not send it alone.",-1))])])])]),_("section",zb,[c[21]||(c[21]=_("p",{class:"kicker"},[_("span",null,"[ 001 ]"),et(" How a run moves")],-1)),_("div",Hb,[(Q(!0),se(Se,null,mt(Qe(pb),f=>(Q(),se("article",{key:f.index,class:"step"},[_("div",Vb,[Be(Lt,{name:f.icon},null,8,["name"])]),_("p",null,Pe(f.index),1),_("h2",null,Pe(f.title),1),_("span",null,Pe(f.text),1)]))),128))])]),_("section",Gb,[c[22]||(c[22]=_("div",{class:"section-intro"},[_("div",null,[_("p",{class:"kicker"},[_("span",null,"[ 002 ]"),et(" Scenes")]),_("h2",null,"Scenes from the suite.")]),_("p",null,"The same components, drawn as the surfaces a person actually uses.")],-1)),_("div",Wb,[(Q(!0),se(Se,null,mt(Qe(gb),f=>(Q(),se("figure",{key:f.title},[_("img",{src:e[f.src],alt:f.title},null,8,$b),_("figcaption",null,[_("strong",null,Pe(f.title),1),_("span",null,Pe(f.text),1)])]))),128))])]),_("section",Xb,[c[23]||(c[23]=_("div",{class:"section-intro"},[_("div",null,[_("p",{class:"kicker"},[_("span",null,"[ 003 ]"),et(" Architecture")]),_("h2",null,[et("One repo. "),_("em",null,"Every feature.")])]),_("p",null,"VueAI is a single GitHub repository. The agent sits on the page, the core client talks to the model, and each package is a feature you can use on its own.")],-1)),c[24]||(c[24]=_("img",{class:"architecture",src:Yg,alt:"Architecture of the VueAI suite: the page, the agent, the model client, and six feature groups."},null,-1)),_("div",qb,[(Q(!0),se(Se,null,mt(i.value,f=>(Q(),se("article",{key:f.name},[_("p",null,Pe(f.name),1),_("h3",null,Pe(f.items.length)+" packages",1),_("ul",null,[(Q(!0),se(Se,null,mt(f.items,d=>(Q(),se("li",{key:d.name},[_("strong",null,Pe(d.name.replace("@aivue/","")),1),_("span",null,Pe(d.text),1)]))),128))])]))),128))])]),_("section",Yb,[c[25]||(c[25]=_("div",{class:"section-intro"},[_("div",null,[_("p",{class:"kicker"},[_("span",null,"[ 004 ]"),et(" Spreadsheet")]),_("h2",null,[et("A sheet "),_("em",null,"you can ask.")])]),_("p",null,"Edit cells, write an expression, switch the theme, and ask the sheet. Totals, sort, filter, and a short explanation land back on the same grid.")],-1)),Be(Qe(vE),{"model-value":Qe(o),client:Qe(r),theme:"light"},null,8,["model-value","client"])]),_("section",jb,[c[26]||(c[26]=_("div",{class:"section-intro"},[_("div",null,[_("p",{class:"kicker"},[_("span",null,"[ 005 ]"),et(" Gantt")]),_("h2",null,[et("A timeline "),_("em",null,"you can ask.")])]),_("p",null,"Expand the work, edit dates, drag or resize a bar, and ask the plan. Assignees, weekends, baseline, and the critical path stay on the same board.")],-1)),Be(Qe(db),{"model-value":Qe(s),client:Qe(r),theme:"light"},null,8,["model-value","client"])]),_("section",Kb,[Be(fv)]),_("section",Zb,[c[27]||(c[27]=_("div",{class:"section-intro"},[_("div",null,[_("p",{class:"kicker"},[_("span",null,"[ 007 ]"),et(" Controls")]),_("h2",null,[et("Controls, "),_("em",null,"each on its own.")])]),_("p",null,"These are the pieces inside the agent panel. Place one in a page, or let the runtime compose them. The cards below are the exported components, not a mock.")],-1)),_("div",Jb,[(Q(!0),se(Se,null,mt(Qe(mb),f=>(Q(),se("article",{key:f.name},[_("div",Qb,[Be(Lt,{name:f.icon},null,8,["name"])]),_("p",null,Pe(f.package),1),_("h3",null,Pe(f.name),1),_("span",null,Pe(f.text),1)]))),128))]),Be(Iv,{onLibrary:c[2]||(c[2]=f=>l.value=!0)})]),_("section",eT,[_("div",tT,[c[28]||(c[28]=_("div",null,[_("p",{class:"kicker"},[_("span",null,"[ 008 ]"),et(" Packages")]),_("h2",null,"Every package.")],-1)),_("p",null,Pe(Qe(wo).length)+" packages, from the runtime to the field the user is typing in. Open a card for the npm page and its README.",1)]),_("div",nT,[(Q(!0),se(Se,null,mt(Qe(wo),f=>(Q(),se("a",{key:f.name,href:`https://www.npmjs.com/package/${f.name}`},[_("div",rT,[_("div",sT,[Be(Lt,{name:Qe(hb)[f.name]||"orbit"},null,8,["name"])]),_("p",null,Pe(f.group),1)]),_("strong",null,Pe(f.name),1),_("span",null,Pe(f.text),1),_("em",null,Pe(f.controls),1)],8,iT))),128))])])]),c[31]||(c[31]=_("footer",{class:"site-footer"},[_("span",null,"VueAI · MIT"),_("span",null,[_("a",{href:"https://github.com/reachbrt/VueAI"},"GitHub"),et(" · "),_("a",{href:"https://www.npmjs.com/package/@aivue/agent"},"npm")])],-1)),_("nav",oT,[_("a",aT,[Be(Lt,{name:"orbit"})]),c[29]||(c[29]=_("p",null,[_("span",null,"[ 000 ]"),et(" VueAI")],-1)),c[30]||(c[30]=_("a",{class:"dock-cta",href:"#packages"},"Packages",-1))])]))}});Vg(lT).mount("#app");export{up as $,yd as A,rp as B,db as C,oa as D,qt as E,Se as F,Ld as G,Jt as H,$r as I,yc as J,fl as K,uT as L,hT as M,vE as N,eh as O,Id as P,dT as T,tp as Y,qg as _,_ as a,mt as b,se as c,Ct as d,fn as e,cT as f,Be as g,Ui as h,Fi as i,xl as j,Ug as k,Ng as l,Qd as m,Tt as n,Q as o,sa as p,En as q,Ve as r,Io as s,Pe as t,Qe as u,pT as v,xn as w,fT as x,et as y,Pt as z};
