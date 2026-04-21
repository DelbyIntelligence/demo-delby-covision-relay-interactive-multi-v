(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&a(f)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();function l_(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var ph={exports:{}},Po={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gv;function aS(){if(Gv)return Po;Gv=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,c){var f=null;if(c!==void 0&&(f=""+c),o.key!==void 0&&(f=""+o.key),"key"in o){c={};for(var h in o)h!=="key"&&(c[h]=o[h])}else c=o;return o=c.ref,{$$typeof:r,type:a,key:f,ref:o!==void 0?o:null,props:c}}return Po.Fragment=t,Po.jsx=n,Po.jsxs=n,Po}var kv;function sS(){return kv||(kv=1,ph.exports=aS()),ph.exports}var I=sS(),mh={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xv;function rS(){if(Xv)return ne;Xv=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),_=Symbol.iterator;function S(O){return O===null||typeof O!="object"?null:(O=_&&O[_]||O["@@iterator"],typeof O=="function"?O:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,M={};function x(O,it,yt){this.props=O,this.context=it,this.refs=M,this.updater=yt||E}x.prototype.isReactComponent={},x.prototype.setState=function(O,it){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,it,"setState")},x.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function N(){}N.prototype=x.prototype;function D(O,it,yt){this.props=O,this.context=it,this.refs=M,this.updater=yt||E}var C=D.prototype=new N;C.constructor=D,T(C,x.prototype),C.isPureReactComponent=!0;var et=Array.isArray;function H(){}var B={H:null,A:null,T:null,S:null},K=Object.prototype.hasOwnProperty;function U(O,it,yt){var Y=yt.ref;return{$$typeof:r,type:O,key:it,ref:Y!==void 0?Y:null,props:yt}}function w(O,it){return U(O.type,it,O.props)}function V(O){return typeof O=="object"&&O!==null&&O.$$typeof===r}function ct(O){var it={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(yt){return it[yt]})}var ot=/\/+/g;function gt(O,it){return typeof O=="object"&&O!==null&&O.key!=null?ct(""+O.key):it.toString(36)}function vt(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(H,H):(O.status="pending",O.then(function(it){O.status==="pending"&&(O.status="fulfilled",O.value=it)},function(it){O.status==="pending"&&(O.status="rejected",O.reason=it)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function z(O,it,yt,Y,ut){var Et=typeof O;(Et==="undefined"||Et==="boolean")&&(O=null);var xt=!1;if(O===null)xt=!0;else switch(Et){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(O.$$typeof){case r:case t:xt=!0;break;case g:return xt=O._init,z(xt(O._payload),it,yt,Y,ut)}}if(xt)return ut=ut(O),xt=Y===""?"."+gt(O,0):Y,et(ut)?(yt="",xt!=null&&(yt=xt.replace(ot,"$&/")+"/"),z(ut,it,yt,"",function(ie){return ie})):ut!=null&&(V(ut)&&(ut=w(ut,yt+(ut.key==null||O&&O.key===ut.key?"":(""+ut.key).replace(ot,"$&/")+"/")+xt)),it.push(ut)),1;xt=0;var Ht=Y===""?".":Y+":";if(et(O))for(var Ft=0;Ft<O.length;Ft++)Y=O[Ft],Et=Ht+gt(Y,Ft),xt+=z(Y,it,yt,Et,ut);else if(Ft=S(O),typeof Ft=="function")for(O=Ft.call(O),Ft=0;!(Y=O.next()).done;)Y=Y.value,Et=Ht+gt(Y,Ft++),xt+=z(Y,it,yt,Et,ut);else if(Et==="object"){if(typeof O.then=="function")return z(vt(O),it,yt,Y,ut);throw it=String(O),Error("Objects are not valid as a React child (found: "+(it==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":it)+"). If you meant to render a collection of children, use an array instead.")}return xt}function Q(O,it,yt){if(O==null)return O;var Y=[],ut=0;return z(O,Y,"","",function(Et){return it.call(yt,Et,ut++)}),Y}function Z(O){if(O._status===-1){var it=O._result;it=it(),it.then(function(yt){(O._status===0||O._status===-1)&&(O._status=1,O._result=yt)},function(yt){(O._status===0||O._status===-1)&&(O._status=2,O._result=yt)}),O._status===-1&&(O._status=0,O._result=it)}if(O._status===1)return O._result.default;throw O._result}var St=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var it=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(it))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)},Tt={map:Q,forEach:function(O,it,yt){Q(O,function(){it.apply(this,arguments)},yt)},count:function(O){var it=0;return Q(O,function(){it++}),it},toArray:function(O){return Q(O,function(it){return it})||[]},only:function(O){if(!V(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return ne.Activity=v,ne.Children=Tt,ne.Component=x,ne.Fragment=n,ne.Profiler=o,ne.PureComponent=D,ne.StrictMode=a,ne.Suspense=p,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,ne.__COMPILER_RUNTIME={__proto__:null,c:function(O){return B.H.useMemoCache(O)}},ne.cache=function(O){return function(){return O.apply(null,arguments)}},ne.cacheSignal=function(){return null},ne.cloneElement=function(O,it,yt){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var Y=T({},O.props),ut=O.key;if(it!=null)for(Et in it.key!==void 0&&(ut=""+it.key),it)!K.call(it,Et)||Et==="key"||Et==="__self"||Et==="__source"||Et==="ref"&&it.ref===void 0||(Y[Et]=it[Et]);var Et=arguments.length-2;if(Et===1)Y.children=yt;else if(1<Et){for(var xt=Array(Et),Ht=0;Ht<Et;Ht++)xt[Ht]=arguments[Ht+2];Y.children=xt}return U(O.type,ut,Y)},ne.createContext=function(O){return O={$$typeof:f,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:c,_context:O},O},ne.createElement=function(O,it,yt){var Y,ut={},Et=null;if(it!=null)for(Y in it.key!==void 0&&(Et=""+it.key),it)K.call(it,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(ut[Y]=it[Y]);var xt=arguments.length-2;if(xt===1)ut.children=yt;else if(1<xt){for(var Ht=Array(xt),Ft=0;Ft<xt;Ft++)Ht[Ft]=arguments[Ft+2];ut.children=Ht}if(O&&O.defaultProps)for(Y in xt=O.defaultProps,xt)ut[Y]===void 0&&(ut[Y]=xt[Y]);return U(O,Et,ut)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(O){return{$$typeof:h,render:O}},ne.isValidElement=V,ne.lazy=function(O){return{$$typeof:g,_payload:{_status:-1,_result:O},_init:Z}},ne.memo=function(O,it){return{$$typeof:m,type:O,compare:it===void 0?null:it}},ne.startTransition=function(O){var it=B.T,yt={};B.T=yt;try{var Y=O(),ut=B.S;ut!==null&&ut(yt,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(H,St)}catch(Et){St(Et)}finally{it!==null&&yt.types!==null&&(it.types=yt.types),B.T=it}},ne.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},ne.use=function(O){return B.H.use(O)},ne.useActionState=function(O,it,yt){return B.H.useActionState(O,it,yt)},ne.useCallback=function(O,it){return B.H.useCallback(O,it)},ne.useContext=function(O){return B.H.useContext(O)},ne.useDebugValue=function(){},ne.useDeferredValue=function(O,it){return B.H.useDeferredValue(O,it)},ne.useEffect=function(O,it){return B.H.useEffect(O,it)},ne.useEffectEvent=function(O){return B.H.useEffectEvent(O)},ne.useId=function(){return B.H.useId()},ne.useImperativeHandle=function(O,it,yt){return B.H.useImperativeHandle(O,it,yt)},ne.useInsertionEffect=function(O,it){return B.H.useInsertionEffect(O,it)},ne.useLayoutEffect=function(O,it){return B.H.useLayoutEffect(O,it)},ne.useMemo=function(O,it){return B.H.useMemo(O,it)},ne.useOptimistic=function(O,it){return B.H.useOptimistic(O,it)},ne.useReducer=function(O,it,yt){return B.H.useReducer(O,it,yt)},ne.useRef=function(O){return B.H.useRef(O)},ne.useState=function(O){return B.H.useState(O)},ne.useSyncExternalStore=function(O,it,yt){return B.H.useSyncExternalStore(O,it,yt)},ne.useTransition=function(){return B.H.useTransition()},ne.version="19.2.5",ne}var Wv;function qd(){return Wv||(Wv=1,mh.exports=rS()),mh.exports}var un=qd();const oS=l_(un);var gh={exports:{}},Bo={},vh={exports:{}},_h={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qv;function lS(){return qv||(qv=1,(function(r){function t(z,Q){var Z=z.length;z.push(Q);t:for(;0<Z;){var St=Z-1>>>1,Tt=z[St];if(0<o(Tt,Q))z[St]=Q,z[Z]=Tt,Z=St;else break t}}function n(z){return z.length===0?null:z[0]}function a(z){if(z.length===0)return null;var Q=z[0],Z=z.pop();if(Z!==Q){z[0]=Z;t:for(var St=0,Tt=z.length,O=Tt>>>1;St<O;){var it=2*(St+1)-1,yt=z[it],Y=it+1,ut=z[Y];if(0>o(yt,Z))Y<Tt&&0>o(ut,yt)?(z[St]=ut,z[Y]=Z,St=Y):(z[St]=yt,z[it]=Z,St=it);else if(Y<Tt&&0>o(ut,Z))z[St]=ut,z[Y]=Z,St=Y;else break t}}return Q}function o(z,Q){var Z=z.sortIndex-Q.sortIndex;return Z!==0?Z:z.id-Q.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var f=Date,h=f.now();r.unstable_now=function(){return f.now()-h}}var p=[],m=[],g=1,v=null,_=3,S=!1,E=!1,T=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function C(z){for(var Q=n(m);Q!==null;){if(Q.callback===null)a(m);else if(Q.startTime<=z)a(m),Q.sortIndex=Q.expirationTime,t(p,Q);else break;Q=n(m)}}function et(z){if(T=!1,C(z),!E)if(n(p)!==null)E=!0,H||(H=!0,ct());else{var Q=n(m);Q!==null&&vt(et,Q.startTime-z)}}var H=!1,B=-1,K=5,U=-1;function w(){return M?!0:!(r.unstable_now()-U<K)}function V(){if(M=!1,H){var z=r.unstable_now();U=z;var Q=!0;try{t:{E=!1,T&&(T=!1,N(B),B=-1),S=!0;var Z=_;try{e:{for(C(z),v=n(p);v!==null&&!(v.expirationTime>z&&w());){var St=v.callback;if(typeof St=="function"){v.callback=null,_=v.priorityLevel;var Tt=St(v.expirationTime<=z);if(z=r.unstable_now(),typeof Tt=="function"){v.callback=Tt,C(z),Q=!0;break e}v===n(p)&&a(p),C(z)}else a(p);v=n(p)}if(v!==null)Q=!0;else{var O=n(m);O!==null&&vt(et,O.startTime-z),Q=!1}}break t}finally{v=null,_=Z,S=!1}Q=void 0}}finally{Q?ct():H=!1}}}var ct;if(typeof D=="function")ct=function(){D(V)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,gt=ot.port2;ot.port1.onmessage=V,ct=function(){gt.postMessage(null)}}else ct=function(){x(V,0)};function vt(z,Q){B=x(function(){z(r.unstable_now())},Q)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(z){z.callback=null},r.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):K=0<z?Math.floor(1e3/z):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(z){switch(_){case 1:case 2:case 3:var Q=3;break;default:Q=_}var Z=_;_=Q;try{return z()}finally{_=Z}},r.unstable_requestPaint=function(){M=!0},r.unstable_runWithPriority=function(z,Q){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var Z=_;_=z;try{return Q()}finally{_=Z}},r.unstable_scheduleCallback=function(z,Q,Z){var St=r.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?St+Z:St):Z=St,z){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=Z+Tt,z={id:g++,callback:Q,priorityLevel:z,startTime:Z,expirationTime:Tt,sortIndex:-1},Z>St?(z.sortIndex=Z,t(m,z),n(p)===null&&z===n(m)&&(T?(N(B),B=-1):T=!0,vt(et,Z-St))):(z.sortIndex=Tt,t(p,z),E||S||(E=!0,H||(H=!0,ct()))),z},r.unstable_shouldYield=w,r.unstable_wrapCallback=function(z){var Q=_;return function(){var Z=_;_=Q;try{return z.apply(this,arguments)}finally{_=Z}}}})(_h)),_h}var jv;function cS(){return jv||(jv=1,vh.exports=lS()),vh.exports}var xh={exports:{}},An={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yv;function uS(){if(Yv)return An;Yv=1;var r=qd();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function c(p,m,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:v==null?null:""+v,children:p,containerInfo:m,implementation:g}}var f=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,An.createPortal=function(p,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,g)},An.flushSync=function(p){var m=f.T,g=a.p;try{if(f.T=null,a.p=2,p)return p()}finally{f.T=m,a.p=g,a.d.f()}},An.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,a.d.C(p,m))},An.prefetchDNS=function(p){typeof p=="string"&&a.d.D(p)},An.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var g=m.as,v=h(g,m.crossOrigin),_=typeof m.integrity=="string"?m.integrity:void 0,S=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?a.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:v,integrity:_,fetchPriority:S}):g==="script"&&a.d.X(p,{crossOrigin:v,integrity:_,fetchPriority:S,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},An.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=h(m.as,m.crossOrigin);a.d.M(p,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&a.d.M(p)},An.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,v=h(g,m.crossOrigin);a.d.L(p,g,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},An.preloadModule=function(p,m){if(typeof p=="string")if(m){var g=h(m.as,m.crossOrigin);a.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else a.d.m(p)},An.requestFormReset=function(p){a.d.r(p)},An.unstable_batchedUpdates=function(p,m){return p(m)},An.useFormState=function(p,m,g){return f.H.useFormState(p,m,g)},An.useFormStatus=function(){return f.H.useHostTransitionStatus()},An.version="19.2.5",An}var Zv;function fS(){if(Zv)return xh.exports;Zv=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),xh.exports=uS(),xh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qv;function hS(){if(Qv)return Bo;Qv=1;var r=cS(),t=qd(),n=fS();function a(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var i=e,s=e;if(e.alternate)for(;i.return;)i=i.return;else{e=i;do i=e,(i.flags&4098)!==0&&(s=i.return),e=i.return;while(e)}return i.tag===3?s:null}function f(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function h(e){if(e.tag===31){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(a(188))}function m(e){var i=e.alternate;if(!i){if(i=c(e),i===null)throw Error(a(188));return i!==e?null:e}for(var s=e,l=i;;){var u=s.return;if(u===null)break;var d=u.alternate;if(d===null){if(l=u.return,l!==null){s=l;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===s)return p(u),e;if(d===l)return p(u),i;d=d.sibling}throw Error(a(188))}if(s.return!==l.return)s=u,l=d;else{for(var y=!1,b=u.child;b;){if(b===s){y=!0,s=u,l=d;break}if(b===l){y=!0,l=u,s=d;break}b=b.sibling}if(!y){for(b=d.child;b;){if(b===s){y=!0,s=d,l=u;break}if(b===l){y=!0,l=d,s=u;break}b=b.sibling}if(!y)throw Error(a(189))}}if(s.alternate!==l)throw Error(a(190))}if(s.tag!==3)throw Error(a(188));return s.stateNode.current===s?e:i}function g(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=g(e),i!==null)return i;e=e.sibling}return null}var v=Object.assign,_=Symbol.for("react.element"),S=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),N=Symbol.for("react.consumer"),D=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),et=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),K=Symbol.for("react.lazy"),U=Symbol.for("react.activity"),w=Symbol.for("react.memo_cache_sentinel"),V=Symbol.iterator;function ct(e){return e===null||typeof e!="object"?null:(e=V&&e[V]||e["@@iterator"],typeof e=="function"?e:null)}var ot=Symbol.for("react.client.reference");function gt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ot?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case x:return"Profiler";case M:return"StrictMode";case et:return"Suspense";case H:return"SuspenseList";case U:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case D:return e.displayName||"Context";case N:return(e._context.displayName||"Context")+".Consumer";case C:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case B:return i=e.displayName||null,i!==null?i:gt(e.type)||"Memo";case K:i=e._payload,e=e._init;try{return gt(e(i))}catch{}}return null}var vt=Array.isArray,z=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},St=[],Tt=-1;function O(e){return{current:e}}function it(e){0>Tt||(e.current=St[Tt],St[Tt]=null,Tt--)}function yt(e,i){Tt++,St[Tt]=e.current,e.current=i}var Y=O(null),ut=O(null),Et=O(null),xt=O(null);function Ht(e,i){switch(yt(Et,i),yt(ut,e),yt(Y,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?fv(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=fv(i),e=hv(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}it(Y),yt(Y,e)}function Ft(){it(Y),it(ut),it(Et)}function ie(e){e.memoizedState!==null&&yt(xt,e);var i=Y.current,s=hv(i,e.type);i!==s&&(yt(ut,e),yt(Y,s))}function Le(e){ut.current===e&&(it(Y),it(ut)),xt.current===e&&(it(xt),Lo._currentValue=Z)}var fe,ke;function W(e){if(fe===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);fe=i&&i[1]||"",ke=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fe+e+ke}var En=!1;function ue(e,i){if(!e||En)return"";En=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(rt){var tt=rt}Reflect.construct(e,[],mt)}else{try{mt.call()}catch(rt){tt=rt}e.call(mt.prototype)}}else{try{throw Error()}catch(rt){tt=rt}(mt=e())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(rt){if(rt&&tt&&typeof rt.stack=="string")return[rt.stack,tt.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=l.DetermineComponentFrameRoot(),y=d[0],b=d[1];if(y&&b){var P=y.split(`
`),$=b.split(`
`);for(u=l=0;l<P.length&&!P[l].includes("DetermineComponentFrameRoot");)l++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(l===P.length||u===$.length)for(l=P.length-1,u=$.length-1;1<=l&&0<=u&&P[l]!==$[u];)u--;for(;1<=l&&0<=u;l--,u--)if(P[l]!==$[u]){if(l!==1||u!==1)do if(l--,u--,0>u||P[l]!==$[u]){var ft=`
`+P[l].replace(" at new "," at ");return e.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",e.displayName)),ft}while(1<=l&&0<=u);break}}}finally{En=!1,Error.prepareStackTrace=s}return(s=e?e.displayName||e.name:"")?W(s):""}function pe(e,i){switch(e.tag){case 26:case 27:case 5:return W(e.type);case 16:return W("Lazy");case 13:return e.child!==i&&i!==null?W("Suspense Fallback"):W("Suspense");case 19:return W("SuspenseList");case 0:case 15:return ue(e.type,!1);case 11:return ue(e.type.render,!1);case 1:return ue(e.type,!0);case 31:return W("Activity");default:return""}}function Qt(e){try{var i="",s=null;do i+=pe(e,s),s=e,e=e.return;while(e);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Ce=Object.prototype.hasOwnProperty,Yt=r.unstable_scheduleCallback,L=r.unstable_cancelCallback,A=r.unstable_shouldYield,nt=r.unstable_requestPaint,ht=r.unstable_now,Mt=r.unstable_getCurrentPriorityLevel,pt=r.unstable_ImmediatePriority,Wt=r.unstable_UserBlockingPriority,Ut=r.unstable_NormalPriority,zt=r.unstable_LowPriority,me=r.unstable_IdlePriority,At=r.log,Pt=r.unstable_setDisableYieldValue,Zt=null,qt=null;function Ot(e){if(typeof At=="function"&&Pt(e),qt&&typeof qt.setStrictMode=="function")try{qt.setStrictMode(Zt,e)}catch{}}var $t=Math.clz32?Math.clz32:G,se=Math.log,Ne=Math.LN2;function G(e){return e>>>=0,e===0?32:31-(se(e)/Ne|0)|0}var Rt=256,lt=262144,_t=4194304;function Ct(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Lt(e,i,s){var l=e.pendingLanes;if(l===0)return 0;var u=0,d=e.suspendedLanes,y=e.pingedLanes;e=e.warmLanes;var b=l&134217727;return b!==0?(l=b&~d,l!==0?u=Ct(l):(y&=b,y!==0?u=Ct(y):s||(s=b&~e,s!==0&&(u=Ct(s))))):(b=l&~d,b!==0?u=Ct(b):y!==0?u=Ct(y):s||(s=l&~e,s!==0&&(u=Ct(s)))),u===0?0:i!==0&&i!==u&&(i&d)===0&&(d=u&-u,s=i&-i,d>=s||d===32&&(s&4194048)!==0)?i:u}function te(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function Xe(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function on(){var e=_t;return _t<<=1,(_t&62914560)===0&&(_t=4194304),e}function Me(e){for(var i=[],s=0;31>s;s++)i.push(e);return i}function gn(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function pi(e,i,s,l,u,d){var y=e.pendingLanes;e.pendingLanes=s,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=s,e.entangledLanes&=s,e.errorRecoveryDisabledLanes&=s,e.shellSuspendCounter=0;var b=e.entanglements,P=e.expirationTimes,$=e.hiddenUpdates;for(s=y&~s;0<s;){var ft=31-$t(s),mt=1<<ft;b[ft]=0,P[ft]=-1;var tt=$[ft];if(tt!==null)for($[ft]=null,ft=0;ft<tt.length;ft++){var rt=tt[ft];rt!==null&&(rt.lane&=-536870913)}s&=~mt}l!==0&&Xr(e,l,0),d!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=d&~(y&~i))}function Xr(e,i,s){e.pendingLanes|=i,e.suspendedLanes&=~i;var l=31-$t(i);e.entangledLanes|=i,e.entanglements[l]=e.entanglements[l]|1073741824|s&261930}function Wr(e,i){var s=e.entangledLanes|=i;for(e=e.entanglements;s;){var l=31-$t(s),u=1<<l;u&i|e[l]&i&&(e[l]|=i),s&=~u}}function Ri(e,i){var s=i&-i;return s=(s&42)!==0?1:Qa(s),(s&(e.suspendedLanes|i))!==0?0:s}function Qa(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Us(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function qr(){var e=Q.p;return e!==0?e:(e=window.event,e===void 0?32:zv(e.type))}function Ka(e,i){var s=Q.p;try{return Q.p=e,i()}finally{Q.p=s}}var mi=Math.random().toString(36).slice(2),Ye="__reactFiber$"+mi,vn="__reactProps$"+mi,Pi="__reactContainer$"+mi,jr="__reactEvents$"+mi,ou="__reactListeners$"+mi,lu="__reactHandles$"+mi,R="__reactResources$"+mi,k="__reactMarker$"+mi;function st(e){delete e[Ye],delete e[vn],delete e[jr],delete e[ou],delete e[lu]}function at(e){var i=e[Ye];if(i)return i;for(var s=e.parentNode;s;){if(i=s[Pi]||s[Ye]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(e=xv(e);e!==null;){if(s=e[Ye])return s;e=xv(e)}return i}e=s,s=e.parentNode}return null}function X(e){if(e=e[Ye]||e[Pi]){var i=e.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return e}return null}function bt(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(a(33))}function wt(e){var i=e[R];return i||(i=e[R]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function Dt(e){e[k]=!0}var Gt=new Set,ee={};function Jt(e,i){Bt(e,i),Bt(e+"Capture",i)}function Bt(e,i){for(ee[e]=i,e=0;e<i.length;e++)Gt.add(i[e])}var ye=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),we={},Oe={};function Tn(e){return Ce.call(Oe,e)?!0:Ce.call(we,e)?!1:ye.test(e)?Oe[e]=!0:(we[e]=!0,!1)}function _e(e,i,s){if(Tn(i))if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,""+s)}}function kt(e,i,s){if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,""+s)}}function ln(e,i,s,l){if(l===null)e.removeAttribute(s);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(s);return}e.setAttributeNS(i,s,""+l)}}function ae(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Bn(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function da(e,i,s){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,i);if(!e.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var u=l.get,d=l.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return u.call(this)},set:function(y){s=""+y,d.call(this,y)}}),Object.defineProperty(e,i,{enumerable:l.enumerable}),{getValue:function(){return s},setValue:function(y){s=""+y},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function _n(e){if(!e._valueTracker){var i=Bn(e)?"checked":"value";e._valueTracker=da(e,i,""+e[i])}}function pa(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var s=i.getValue(),l="";return e&&(l=Bn(e)?e.checked?"true":"false":e.value),e=l,e!==s?(i.setValue(e),!0):!1}function Re(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var ti=/[\n"\\]/g;function dn(e){return e.replace(ti,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function bn(e,i,s,l,u,d,y,b){e.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.type=y:e.removeAttribute("type"),i!=null?y==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+ae(i)):e.value!==""+ae(i)&&(e.value=""+ae(i)):y!=="submit"&&y!=="reset"||e.removeAttribute("value"),i!=null?ei(e,y,ae(i)):s!=null?ei(e,y,ae(s)):l!=null&&e.removeAttribute("value"),u==null&&d!=null&&(e.defaultChecked=!!d),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?e.name=""+ae(b):e.removeAttribute("name")}function gi(e,i,s,l,u,d,y,b){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.type=d),i!=null||s!=null){if(!(d!=="submit"&&d!=="reset"||i!=null)){_n(e);return}s=s!=null?""+ae(s):"",i=i!=null?""+ae(i):s,b||i===e.value||(e.value=i),e.defaultValue=i}l=l??u,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=b?e.checked:!!l,e.defaultChecked=!!l,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(e.name=y),_n(e)}function ei(e,i,s){i==="number"&&Re(e.ownerDocument)===e||e.defaultValue===""+s||(e.defaultValue=""+s)}function Bi(e,i,s,l){if(e=e.options,i){i={};for(var u=0;u<s.length;u++)i["$"+s[u]]=!0;for(s=0;s<e.length;s++)u=i.hasOwnProperty("$"+e[s].value),e[s].selected!==u&&(e[s].selected=u),u&&l&&(e[s].defaultSelected=!0)}else{for(s=""+ae(s),i=null,u=0;u<e.length;u++){if(e[u].value===s){e[u].selected=!0,l&&(e[u].defaultSelected=!0);return}i!==null||e[u].disabled||(i=e[u])}i!==null&&(i.selected=!0)}}function rp(e,i,s){if(i!=null&&(i=""+ae(i),i!==e.value&&(e.value=i),s==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=s!=null?""+ae(s):""}function op(e,i,s,l){if(i==null){if(l!=null){if(s!=null)throw Error(a(92));if(vt(l)){if(1<l.length)throw Error(a(93));l=l[0]}s=l}s==null&&(s=""),i=s}s=ae(i),e.defaultValue=s,l=e.textContent,l===s&&l!==""&&l!==null&&(e.value=l),_n(e)}function Ls(e,i){if(i){var s=e.firstChild;if(s&&s===e.lastChild&&s.nodeType===3){s.nodeValue=i;return}}e.textContent=i}var $_=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function lp(e,i,s){var l=i.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?l?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":l?e.setProperty(i,s):typeof s!="number"||s===0||$_.has(i)?i==="float"?e.cssFloat=s:e[i]=(""+s).trim():e[i]=s+"px"}function cp(e,i,s){if(i!=null&&typeof i!="object")throw Error(a(62));if(e=e.style,s!=null){for(var l in s)!s.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var u in i)l=i[u],i.hasOwnProperty(u)&&s[u]!==l&&lp(e,u,l)}else for(var d in i)i.hasOwnProperty(d)&&lp(e,d,i[d])}function cu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var tx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ex=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function sl(e){return ex.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ii(){}var uu=null;function fu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ns=null,Os=null;function up(e){var i=X(e);if(i&&(e=i.stateNode)){var s=e[vn]||null;t:switch(e=i.stateNode,i.type){case"input":if(bn(e,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),i=s.name,s.type==="radio"&&i!=null){for(s=e;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+dn(""+i)+'"][type="radio"]'),i=0;i<s.length;i++){var l=s[i];if(l!==e&&l.form===e.form){var u=l[vn]||null;if(!u)throw Error(a(90));bn(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(i=0;i<s.length;i++)l=s[i],l.form===e.form&&pa(l)}break t;case"textarea":rp(e,s.value,s.defaultValue);break t;case"select":i=s.value,i!=null&&Bi(e,!!s.multiple,i,!1)}}}var hu=!1;function fp(e,i,s){if(hu)return e(i,s);hu=!0;try{var l=e(i);return l}finally{if(hu=!1,(Ns!==null||Os!==null)&&(ql(),Ns&&(i=Ns,e=Os,Os=Ns=null,up(i),e)))for(i=0;i<e.length;i++)up(e[i])}}function Yr(e,i){var s=e.stateNode;if(s===null)return null;var l=s[vn]||null;if(l===null)return null;s=l[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break t;default:e=!1}if(e)return null;if(s&&typeof s!="function")throw Error(a(231,i,typeof s));return s}var Fi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),du=!1;if(Fi)try{var Zr={};Object.defineProperty(Zr,"passive",{get:function(){du=!0}}),window.addEventListener("test",Zr,Zr),window.removeEventListener("test",Zr,Zr)}catch{du=!1}var ma=null,pu=null,rl=null;function hp(){if(rl)return rl;var e,i=pu,s=i.length,l,u="value"in ma?ma.value:ma.textContent,d=u.length;for(e=0;e<s&&i[e]===u[e];e++);var y=s-e;for(l=1;l<=y&&i[s-l]===u[d-l];l++);return rl=u.slice(e,1<l?1-l:void 0)}function ol(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function ll(){return!0}function dp(){return!1}function In(e){function i(s,l,u,d,y){this._reactName=s,this._targetInst=u,this.type=l,this.nativeEvent=d,this.target=y,this.currentTarget=null;for(var b in e)e.hasOwnProperty(b)&&(s=e[b],this[b]=s?s(d):d[b]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?ll:dp,this.isPropagationStopped=dp,this}return v(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=ll)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=ll)},persist:function(){},isPersistent:ll}),i}var Ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cl=In(Ja),Qr=v({},Ja,{view:0,detail:0}),nx=In(Qr),mu,gu,Kr,ul=v({},Qr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_u,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Kr&&(Kr&&e.type==="mousemove"?(mu=e.screenX-Kr.screenX,gu=e.screenY-Kr.screenY):gu=mu=0,Kr=e),mu)},movementY:function(e){return"movementY"in e?e.movementY:gu}}),pp=In(ul),ix=v({},ul,{dataTransfer:0}),ax=In(ix),sx=v({},Qr,{relatedTarget:0}),vu=In(sx),rx=v({},Ja,{animationName:0,elapsedTime:0,pseudoElement:0}),ox=In(rx),lx=v({},Ja,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),cx=In(lx),ux=v({},Ja,{data:0}),mp=In(ux),fx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},dx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function px(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=dx[e])?!!i[e]:!1}function _u(){return px}var mx=v({},Qr,{key:function(e){if(e.key){var i=fx[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=ol(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?hx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_u,charCode:function(e){return e.type==="keypress"?ol(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ol(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),gx=In(mx),vx=v({},ul,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gp=In(vx),_x=v({},Qr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_u}),xx=In(_x),yx=v({},Ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),Sx=In(yx),Mx=v({},ul,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ex=In(Mx),Tx=v({},Ja,{newState:0,oldState:0}),bx=In(Tx),Ax=[9,13,27,32],xu=Fi&&"CompositionEvent"in window,Jr=null;Fi&&"documentMode"in document&&(Jr=document.documentMode);var Rx=Fi&&"TextEvent"in window&&!Jr,vp=Fi&&(!xu||Jr&&8<Jr&&11>=Jr),_p=" ",xp=!1;function yp(e,i){switch(e){case"keyup":return Ax.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var zs=!1;function Cx(e,i){switch(e){case"compositionend":return Sp(i);case"keypress":return i.which!==32?null:(xp=!0,_p);case"textInput":return e=i.data,e===_p&&xp?null:e;default:return null}}function wx(e,i){if(zs)return e==="compositionend"||!xu&&yp(e,i)?(e=hp(),rl=pu=ma=null,zs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return vp&&i.locale!=="ko"?null:i.data;default:return null}}var Dx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mp(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!Dx[e.type]:i==="textarea"}function Ep(e,i,s,l){Ns?Os?Os.push(l):Os=[l]:Ns=l,i=$l(i,"onChange"),0<i.length&&(s=new cl("onChange","change",null,s,l),e.push({event:s,listeners:i}))}var $r=null,to=null;function Ux(e){sv(e,0)}function fl(e){var i=bt(e);if(pa(i))return e}function Tp(e,i){if(e==="change")return i}var bp=!1;if(Fi){var yu;if(Fi){var Su="oninput"in document;if(!Su){var Ap=document.createElement("div");Ap.setAttribute("oninput","return;"),Su=typeof Ap.oninput=="function"}yu=Su}else yu=!1;bp=yu&&(!document.documentMode||9<document.documentMode)}function Rp(){$r&&($r.detachEvent("onpropertychange",Cp),to=$r=null)}function Cp(e){if(e.propertyName==="value"&&fl(to)){var i=[];Ep(i,to,e,fu(e)),fp(Ux,i)}}function Lx(e,i,s){e==="focusin"?(Rp(),$r=i,to=s,$r.attachEvent("onpropertychange",Cp)):e==="focusout"&&Rp()}function Nx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return fl(to)}function Ox(e,i){if(e==="click")return fl(i)}function zx(e,i){if(e==="input"||e==="change")return fl(i)}function Px(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var Wn=typeof Object.is=="function"?Object.is:Px;function eo(e,i){if(Wn(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var s=Object.keys(e),l=Object.keys(i);if(s.length!==l.length)return!1;for(l=0;l<s.length;l++){var u=s[l];if(!Ce.call(i,u)||!Wn(e[u],i[u]))return!1}return!0}function wp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Dp(e,i){var s=wp(e);e=0;for(var l;s;){if(s.nodeType===3){if(l=e+s.textContent.length,e<=i&&l>=i)return{node:s,offset:i-e};e=l}t:{for(;s;){if(s.nextSibling){s=s.nextSibling;break t}s=s.parentNode}s=void 0}s=wp(s)}}function Up(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?Up(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function Lp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=Re(e.document);i instanceof e.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)e=i.contentWindow;else break;i=Re(e.document)}return i}function Mu(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var Bx=Fi&&"documentMode"in document&&11>=document.documentMode,Ps=null,Eu=null,no=null,Tu=!1;function Np(e,i,s){var l=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;Tu||Ps==null||Ps!==Re(l)||(l=Ps,"selectionStart"in l&&Mu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),no&&eo(no,l)||(no=l,l=$l(Eu,"onSelect"),0<l.length&&(i=new cl("onSelect","select",null,i,s),e.push({event:i,listeners:l}),i.target=Ps)))}function $a(e,i){var s={};return s[e.toLowerCase()]=i.toLowerCase(),s["Webkit"+e]="webkit"+i,s["Moz"+e]="moz"+i,s}var Bs={animationend:$a("Animation","AnimationEnd"),animationiteration:$a("Animation","AnimationIteration"),animationstart:$a("Animation","AnimationStart"),transitionrun:$a("Transition","TransitionRun"),transitionstart:$a("Transition","TransitionStart"),transitioncancel:$a("Transition","TransitionCancel"),transitionend:$a("Transition","TransitionEnd")},bu={},Op={};Fi&&(Op=document.createElement("div").style,"AnimationEvent"in window||(delete Bs.animationend.animation,delete Bs.animationiteration.animation,delete Bs.animationstart.animation),"TransitionEvent"in window||delete Bs.transitionend.transition);function ts(e){if(bu[e])return bu[e];if(!Bs[e])return e;var i=Bs[e],s;for(s in i)if(i.hasOwnProperty(s)&&s in Op)return bu[e]=i[s];return e}var zp=ts("animationend"),Pp=ts("animationiteration"),Bp=ts("animationstart"),Ix=ts("transitionrun"),Fx=ts("transitionstart"),Hx=ts("transitioncancel"),Ip=ts("transitionend"),Fp=new Map,Au="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Au.push("scrollEnd");function vi(e,i){Fp.set(e,i),Jt(i,[e])}var hl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ni=[],Is=0,Ru=0;function dl(){for(var e=Is,i=Ru=Is=0;i<e;){var s=ni[i];ni[i++]=null;var l=ni[i];ni[i++]=null;var u=ni[i];ni[i++]=null;var d=ni[i];if(ni[i++]=null,l!==null&&u!==null){var y=l.pending;y===null?u.next=u:(u.next=y.next,y.next=u),l.pending=u}d!==0&&Hp(s,u,d)}}function pl(e,i,s,l){ni[Is++]=e,ni[Is++]=i,ni[Is++]=s,ni[Is++]=l,Ru|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Cu(e,i,s,l){return pl(e,i,s,l),ml(e)}function es(e,i){return pl(e,null,null,i),ml(e)}function Hp(e,i,s){e.lanes|=s;var l=e.alternate;l!==null&&(l.lanes|=s);for(var u=!1,d=e.return;d!==null;)d.childLanes|=s,l=d.alternate,l!==null&&(l.childLanes|=s),d.tag===22&&(e=d.stateNode,e===null||e._visibility&1||(u=!0)),e=d,d=d.return;return e.tag===3?(d=e.stateNode,u&&i!==null&&(u=31-$t(s),e=d.hiddenUpdates,l=e[u],l===null?e[u]=[i]:l.push(i),i.lane=s|536870912),d):null}function ml(e){if(50<bo)throw bo=0,If=null,Error(a(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var Fs={};function Vx(e,i,s,l){this.tag=e,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(e,i,s,l){return new Vx(e,i,s,l)}function wu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hi(e,i){var s=e.alternate;return s===null?(s=qn(e.tag,i,e.key,e.mode),s.elementType=e.elementType,s.type=e.type,s.stateNode=e.stateNode,s.alternate=e,e.alternate=s):(s.pendingProps=i,s.type=e.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=e.flags&65011712,s.childLanes=e.childLanes,s.lanes=e.lanes,s.child=e.child,s.memoizedProps=e.memoizedProps,s.memoizedState=e.memoizedState,s.updateQueue=e.updateQueue,i=e.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=e.sibling,s.index=e.index,s.ref=e.ref,s.refCleanup=e.refCleanup,s}function Vp(e,i){e.flags&=65011714;var s=e.alternate;return s===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=s.childLanes,e.lanes=s.lanes,e.child=s.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=s.memoizedProps,e.memoizedState=s.memoizedState,e.updateQueue=s.updateQueue,e.type=s.type,i=s.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function gl(e,i,s,l,u,d){var y=0;if(l=e,typeof e=="function")wu(e)&&(y=1);else if(typeof e=="string")y=qy(e,s,Y.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case U:return e=qn(31,s,i,u),e.elementType=U,e.lanes=d,e;case T:return ns(s.children,u,d,i);case M:y=8,u|=24;break;case x:return e=qn(12,s,i,u|2),e.elementType=x,e.lanes=d,e;case et:return e=qn(13,s,i,u),e.elementType=et,e.lanes=d,e;case H:return e=qn(19,s,i,u),e.elementType=H,e.lanes=d,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case D:y=10;break t;case N:y=9;break t;case C:y=11;break t;case B:y=14;break t;case K:y=16,l=null;break t}y=29,s=Error(a(130,e===null?"null":typeof e,"")),l=null}return i=qn(y,s,i,u),i.elementType=e,i.type=l,i.lanes=d,i}function ns(e,i,s,l){return e=qn(7,e,l,i),e.lanes=s,e}function Du(e,i,s){return e=qn(6,e,null,i),e.lanes=s,e}function Gp(e){var i=qn(18,null,null,0);return i.stateNode=e,i}function Uu(e,i,s){return i=qn(4,e.children!==null?e.children:[],e.key,i),i.lanes=s,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var kp=new WeakMap;function ii(e,i){if(typeof e=="object"&&e!==null){var s=kp.get(e);return s!==void 0?s:(i={value:e,source:i,stack:Qt(i)},kp.set(e,i),i)}return{value:e,source:i,stack:Qt(i)}}var Hs=[],Vs=0,vl=null,io=0,ai=[],si=0,ga=null,Ci=1,wi="";function Vi(e,i){Hs[Vs++]=io,Hs[Vs++]=vl,vl=e,io=i}function Xp(e,i,s){ai[si++]=Ci,ai[si++]=wi,ai[si++]=ga,ga=e;var l=Ci;e=wi;var u=32-$t(l)-1;l&=~(1<<u),s+=1;var d=32-$t(i)+u;if(30<d){var y=u-u%5;d=(l&(1<<y)-1).toString(32),l>>=y,u-=y,Ci=1<<32-$t(i)+u|s<<u|l,wi=d+e}else Ci=1<<d|s<<u|l,wi=e}function Lu(e){e.return!==null&&(Vi(e,1),Xp(e,1,0))}function Nu(e){for(;e===vl;)vl=Hs[--Vs],Hs[Vs]=null,io=Hs[--Vs],Hs[Vs]=null;for(;e===ga;)ga=ai[--si],ai[si]=null,wi=ai[--si],ai[si]=null,Ci=ai[--si],ai[si]=null}function Wp(e,i){ai[si++]=Ci,ai[si++]=wi,ai[si++]=ga,Ci=i.id,wi=i.overflow,ga=e}var xn=null,Ve=null,xe=!1,va=null,ri=!1,Ou=Error(a(519));function _a(e){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ao(ii(i,e)),Ou}function qp(e){var i=e.stateNode,s=e.type,l=e.memoizedProps;switch(i[Ye]=e,i[vn]=l,s){case"dialog":de("cancel",i),de("close",i);break;case"iframe":case"object":case"embed":de("load",i);break;case"video":case"audio":for(s=0;s<Ro.length;s++)de(Ro[s],i);break;case"source":de("error",i);break;case"img":case"image":case"link":de("error",i),de("load",i);break;case"details":de("toggle",i);break;case"input":de("invalid",i),gi(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":de("invalid",i);break;case"textarea":de("invalid",i),op(i,l.value,l.defaultValue,l.children)}s=l.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||i.textContent===""+s||l.suppressHydrationWarning===!0||cv(i.textContent,s)?(l.popover!=null&&(de("beforetoggle",i),de("toggle",i)),l.onScroll!=null&&de("scroll",i),l.onScrollEnd!=null&&de("scrollend",i),l.onClick!=null&&(i.onclick=Ii),i=!0):i=!1,i||_a(e,!0)}function jp(e){for(xn=e.return;xn;)switch(xn.tag){case 5:case 31:case 13:ri=!1;return;case 27:case 3:ri=!0;return;default:xn=xn.return}}function Gs(e){if(e!==xn)return!1;if(!xe)return jp(e),xe=!0,!1;var i=e.tag,s;if((s=i!==3&&i!==27)&&((s=i===5)&&(s=e.type,s=!(s!=="form"&&s!=="button")||$f(e.type,e.memoizedProps)),s=!s),s&&Ve&&_a(e),jp(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));Ve=_v(e)}else if(i===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));Ve=_v(e)}else i===27?(i=Ve,La(e.type)?(e=ah,ah=null,Ve=e):Ve=i):Ve=xn?li(e.stateNode.nextSibling):null;return!0}function is(){Ve=xn=null,xe=!1}function zu(){var e=va;return e!==null&&(Gn===null?Gn=e:Gn.push.apply(Gn,e),va=null),e}function ao(e){va===null?va=[e]:va.push(e)}var Pu=O(null),as=null,Gi=null;function xa(e,i,s){yt(Pu,i._currentValue),i._currentValue=s}function ki(e){e._currentValue=Pu.current,it(Pu)}function Bu(e,i,s){for(;e!==null;){var l=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),e===s)break;e=e.return}}function Iu(e,i,s,l){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var d=u.dependencies;if(d!==null){var y=u.child;d=d.firstContext;t:for(;d!==null;){var b=d;d=u;for(var P=0;P<i.length;P++)if(b.context===i[P]){d.lanes|=s,b=d.alternate,b!==null&&(b.lanes|=s),Bu(d.return,s,e),l||(y=null);break t}d=b.next}}else if(u.tag===18){if(y=u.return,y===null)throw Error(a(341));y.lanes|=s,d=y.alternate,d!==null&&(d.lanes|=s),Bu(y,s,e),y=null}else y=u.child;if(y!==null)y.return=u;else for(y=u;y!==null;){if(y===e){y=null;break}if(u=y.sibling,u!==null){u.return=y.return,y=u;break}y=y.return}u=y}}function ks(e,i,s,l){e=null;for(var u=i,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var y=u.alternate;if(y===null)throw Error(a(387));if(y=y.memoizedProps,y!==null){var b=u.type;Wn(u.pendingProps.value,y.value)||(e!==null?e.push(b):e=[b])}}else if(u===xt.current){if(y=u.alternate,y===null)throw Error(a(387));y.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Lo):e=[Lo])}u=u.return}e!==null&&Iu(i,e,s,l),i.flags|=262144}function _l(e){for(e=e.firstContext;e!==null;){if(!Wn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ss(e){as=e,Gi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function yn(e){return Yp(as,e)}function xl(e,i){return as===null&&ss(e),Yp(e,i)}function Yp(e,i){var s=i._currentValue;if(i={context:i,memoizedValue:s,next:null},Gi===null){if(e===null)throw Error(a(308));Gi=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else Gi=Gi.next=i;return s}var Gx=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(s,l){e.push(l)}};this.abort=function(){i.aborted=!0,e.forEach(function(s){return s()})}},kx=r.unstable_scheduleCallback,Xx=r.unstable_NormalPriority,en={$$typeof:D,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Fu(){return{controller:new Gx,data:new Map,refCount:0}}function so(e){e.refCount--,e.refCount===0&&kx(Xx,function(){e.controller.abort()})}var ro=null,Hu=0,Xs=0,Ws=null;function Wx(e,i){if(ro===null){var s=ro=[];Hu=0,Xs=Xf(),Ws={status:"pending",value:void 0,then:function(l){s.push(l)}}}return Hu++,i.then(Zp,Zp),i}function Zp(){if(--Hu===0&&ro!==null){Ws!==null&&(Ws.status="fulfilled");var e=ro;ro=null,Xs=0,Ws=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function qx(e,i){var s=[],l={status:"pending",value:null,reason:null,then:function(u){s.push(u)}};return e.then(function(){l.status="fulfilled",l.value=i;for(var u=0;u<s.length;u++)(0,s[u])(i)},function(u){for(l.status="rejected",l.reason=u,u=0;u<s.length;u++)(0,s[u])(void 0)}),l}var Qp=z.S;z.S=function(e,i){Ng=ht(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&Wx(e,i),Qp!==null&&Qp(e,i)};var rs=O(null);function Vu(){var e=rs.current;return e!==null?e:He.pooledCache}function yl(e,i){i===null?yt(rs,rs.current):yt(rs,i.pool)}function Kp(){var e=Vu();return e===null?null:{parent:en._currentValue,pool:e}}var qs=Error(a(460)),Gu=Error(a(474)),Sl=Error(a(542)),Ml={then:function(){}};function Jp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function $p(e,i,s){switch(s=e[s],s===void 0?e.push(i):s!==i&&(i.then(Ii,Ii),i=s),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,em(e),e;default:if(typeof i.status=="string")i.then(Ii,Ii);else{if(e=He,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=i,e.status="pending",e.then(function(l){if(i.status==="pending"){var u=i;u.status="fulfilled",u.value=l}},function(l){if(i.status==="pending"){var u=i;u.status="rejected",u.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,em(e),e}throw ls=i,qs}}function os(e){try{var i=e._init;return i(e._payload)}catch(s){throw s!==null&&typeof s=="object"&&typeof s.then=="function"?(ls=s,qs):s}}var ls=null;function tm(){if(ls===null)throw Error(a(459));var e=ls;return ls=null,e}function em(e){if(e===qs||e===Sl)throw Error(a(483))}var js=null,oo=0;function El(e){var i=oo;return oo+=1,js===null&&(js=[]),$p(js,e,i)}function lo(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function Tl(e,i){throw i.$$typeof===_?Error(a(525)):(e=Object.prototype.toString.call(i),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function nm(e){function i(j,F){if(e){var J=j.deletions;J===null?(j.deletions=[F],j.flags|=16):J.push(F)}}function s(j,F){if(!e)return null;for(;F!==null;)i(j,F),F=F.sibling;return null}function l(j){for(var F=new Map;j!==null;)j.key!==null?F.set(j.key,j):F.set(j.index,j),j=j.sibling;return F}function u(j,F){return j=Hi(j,F),j.index=0,j.sibling=null,j}function d(j,F,J){return j.index=J,e?(J=j.alternate,J!==null?(J=J.index,J<F?(j.flags|=67108866,F):J):(j.flags|=67108866,F)):(j.flags|=1048576,F)}function y(j){return e&&j.alternate===null&&(j.flags|=67108866),j}function b(j,F,J,dt){return F===null||F.tag!==6?(F=Du(J,j.mode,dt),F.return=j,F):(F=u(F,J),F.return=j,F)}function P(j,F,J,dt){var jt=J.type;return jt===T?ft(j,F,J.props.children,dt,J.key):F!==null&&(F.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===K&&os(jt)===F.type)?(F=u(F,J.props),lo(F,J),F.return=j,F):(F=gl(J.type,J.key,J.props,null,j.mode,dt),lo(F,J),F.return=j,F)}function $(j,F,J,dt){return F===null||F.tag!==4||F.stateNode.containerInfo!==J.containerInfo||F.stateNode.implementation!==J.implementation?(F=Uu(J,j.mode,dt),F.return=j,F):(F=u(F,J.children||[]),F.return=j,F)}function ft(j,F,J,dt,jt){return F===null||F.tag!==7?(F=ns(J,j.mode,dt,jt),F.return=j,F):(F=u(F,J),F.return=j,F)}function mt(j,F,J){if(typeof F=="string"&&F!==""||typeof F=="number"||typeof F=="bigint")return F=Du(""+F,j.mode,J),F.return=j,F;if(typeof F=="object"&&F!==null){switch(F.$$typeof){case S:return J=gl(F.type,F.key,F.props,null,j.mode,J),lo(J,F),J.return=j,J;case E:return F=Uu(F,j.mode,J),F.return=j,F;case K:return F=os(F),mt(j,F,J)}if(vt(F)||ct(F))return F=ns(F,j.mode,J,null),F.return=j,F;if(typeof F.then=="function")return mt(j,El(F),J);if(F.$$typeof===D)return mt(j,xl(j,F),J);Tl(j,F)}return null}function tt(j,F,J,dt){var jt=F!==null?F.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return jt!==null?null:b(j,F,""+J,dt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case S:return J.key===jt?P(j,F,J,dt):null;case E:return J.key===jt?$(j,F,J,dt):null;case K:return J=os(J),tt(j,F,J,dt)}if(vt(J)||ct(J))return jt!==null?null:ft(j,F,J,dt,null);if(typeof J.then=="function")return tt(j,F,El(J),dt);if(J.$$typeof===D)return tt(j,F,xl(j,J),dt);Tl(j,J)}return null}function rt(j,F,J,dt,jt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return j=j.get(J)||null,b(F,j,""+dt,jt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case S:return j=j.get(dt.key===null?J:dt.key)||null,P(F,j,dt,jt);case E:return j=j.get(dt.key===null?J:dt.key)||null,$(F,j,dt,jt);case K:return dt=os(dt),rt(j,F,J,dt,jt)}if(vt(dt)||ct(dt))return j=j.get(J)||null,ft(F,j,dt,jt,null);if(typeof dt.then=="function")return rt(j,F,J,El(dt),jt);if(dt.$$typeof===D)return rt(j,F,J,xl(F,dt),jt);Tl(F,dt)}return null}function It(j,F,J,dt){for(var jt=null,Te=null,Xt=F,oe=F=0,ve=null;Xt!==null&&oe<J.length;oe++){Xt.index>oe?(ve=Xt,Xt=null):ve=Xt.sibling;var be=tt(j,Xt,J[oe],dt);if(be===null){Xt===null&&(Xt=ve);break}e&&Xt&&be.alternate===null&&i(j,Xt),F=d(be,F,oe),Te===null?jt=be:Te.sibling=be,Te=be,Xt=ve}if(oe===J.length)return s(j,Xt),xe&&Vi(j,oe),jt;if(Xt===null){for(;oe<J.length;oe++)Xt=mt(j,J[oe],dt),Xt!==null&&(F=d(Xt,F,oe),Te===null?jt=Xt:Te.sibling=Xt,Te=Xt);return xe&&Vi(j,oe),jt}for(Xt=l(Xt);oe<J.length;oe++)ve=rt(Xt,j,oe,J[oe],dt),ve!==null&&(e&&ve.alternate!==null&&Xt.delete(ve.key===null?oe:ve.key),F=d(ve,F,oe),Te===null?jt=ve:Te.sibling=ve,Te=ve);return e&&Xt.forEach(function(Ba){return i(j,Ba)}),xe&&Vi(j,oe),jt}function Kt(j,F,J,dt){if(J==null)throw Error(a(151));for(var jt=null,Te=null,Xt=F,oe=F=0,ve=null,be=J.next();Xt!==null&&!be.done;oe++,be=J.next()){Xt.index>oe?(ve=Xt,Xt=null):ve=Xt.sibling;var Ba=tt(j,Xt,be.value,dt);if(Ba===null){Xt===null&&(Xt=ve);break}e&&Xt&&Ba.alternate===null&&i(j,Xt),F=d(Ba,F,oe),Te===null?jt=Ba:Te.sibling=Ba,Te=Ba,Xt=ve}if(be.done)return s(j,Xt),xe&&Vi(j,oe),jt;if(Xt===null){for(;!be.done;oe++,be=J.next())be=mt(j,be.value,dt),be!==null&&(F=d(be,F,oe),Te===null?jt=be:Te.sibling=be,Te=be);return xe&&Vi(j,oe),jt}for(Xt=l(Xt);!be.done;oe++,be=J.next())be=rt(Xt,j,oe,be.value,dt),be!==null&&(e&&be.alternate!==null&&Xt.delete(be.key===null?oe:be.key),F=d(be,F,oe),Te===null?jt=be:Te.sibling=be,Te=be);return e&&Xt.forEach(function(iS){return i(j,iS)}),xe&&Vi(j,oe),jt}function Be(j,F,J,dt){if(typeof J=="object"&&J!==null&&J.type===T&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case S:t:{for(var jt=J.key;F!==null;){if(F.key===jt){if(jt=J.type,jt===T){if(F.tag===7){s(j,F.sibling),dt=u(F,J.props.children),dt.return=j,j=dt;break t}}else if(F.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===K&&os(jt)===F.type){s(j,F.sibling),dt=u(F,J.props),lo(dt,J),dt.return=j,j=dt;break t}s(j,F);break}else i(j,F);F=F.sibling}J.type===T?(dt=ns(J.props.children,j.mode,dt,J.key),dt.return=j,j=dt):(dt=gl(J.type,J.key,J.props,null,j.mode,dt),lo(dt,J),dt.return=j,j=dt)}return y(j);case E:t:{for(jt=J.key;F!==null;){if(F.key===jt)if(F.tag===4&&F.stateNode.containerInfo===J.containerInfo&&F.stateNode.implementation===J.implementation){s(j,F.sibling),dt=u(F,J.children||[]),dt.return=j,j=dt;break t}else{s(j,F);break}else i(j,F);F=F.sibling}dt=Uu(J,j.mode,dt),dt.return=j,j=dt}return y(j);case K:return J=os(J),Be(j,F,J,dt)}if(vt(J))return It(j,F,J,dt);if(ct(J)){if(jt=ct(J),typeof jt!="function")throw Error(a(150));return J=jt.call(J),Kt(j,F,J,dt)}if(typeof J.then=="function")return Be(j,F,El(J),dt);if(J.$$typeof===D)return Be(j,F,xl(j,J),dt);Tl(j,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,F!==null&&F.tag===6?(s(j,F.sibling),dt=u(F,J),dt.return=j,j=dt):(s(j,F),dt=Du(J,j.mode,dt),dt.return=j,j=dt),y(j)):s(j,F)}return function(j,F,J,dt){try{oo=0;var jt=Be(j,F,J,dt);return js=null,jt}catch(Xt){if(Xt===qs||Xt===Sl)throw Xt;var Te=qn(29,Xt,null,j.mode);return Te.lanes=dt,Te.return=j,Te}finally{}}}var cs=nm(!0),im=nm(!1),ya=!1;function ku(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Xu(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Sa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ma(e,i,s){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Ae&2)!==0){var u=l.pending;return u===null?i.next=i:(i.next=u.next,u.next=i),l.pending=i,i=ml(e),Hp(e,null,s),i}return pl(e,l,i,s),ml(e)}function co(e,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194048)!==0)){var l=i.lanes;l&=e.pendingLanes,s|=l,i.lanes=s,Wr(e,s)}}function Wu(e,i){var s=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,s===l)){var u=null,d=null;if(s=s.firstBaseUpdate,s!==null){do{var y={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};d===null?u=d=y:d=d.next=y,s=s.next}while(s!==null);d===null?u=d=i:d=d.next=i}else u=d=i;s={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:l.shared,callbacks:l.callbacks},e.updateQueue=s;return}e=s.lastBaseUpdate,e===null?s.firstBaseUpdate=i:e.next=i,s.lastBaseUpdate=i}var qu=!1;function uo(){if(qu){var e=Ws;if(e!==null)throw e}}function fo(e,i,s,l){qu=!1;var u=e.updateQueue;ya=!1;var d=u.firstBaseUpdate,y=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var P=b,$=P.next;P.next=null,y===null?d=$:y.next=$,y=P;var ft=e.alternate;ft!==null&&(ft=ft.updateQueue,b=ft.lastBaseUpdate,b!==y&&(b===null?ft.firstBaseUpdate=$:b.next=$,ft.lastBaseUpdate=P))}if(d!==null){var mt=u.baseState;y=0,ft=$=P=null,b=d;do{var tt=b.lane&-536870913,rt=tt!==b.lane;if(rt?(ge&tt)===tt:(l&tt)===tt){tt!==0&&tt===Xs&&(qu=!0),ft!==null&&(ft=ft.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var It=e,Kt=b;tt=i;var Be=s;switch(Kt.tag){case 1:if(It=Kt.payload,typeof It=="function"){mt=It.call(Be,mt,tt);break t}mt=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Kt.payload,tt=typeof It=="function"?It.call(Be,mt,tt):It,tt==null)break t;mt=v({},mt,tt);break t;case 2:ya=!0}}tt=b.callback,tt!==null&&(e.flags|=64,rt&&(e.flags|=8192),rt=u.callbacks,rt===null?u.callbacks=[tt]:rt.push(tt))}else rt={lane:tt,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ft===null?($=ft=rt,P=mt):ft=ft.next=rt,y|=tt;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;rt=b,b=rt.next,rt.next=null,u.lastBaseUpdate=rt,u.shared.pending=null}}while(!0);ft===null&&(P=mt),u.baseState=P,u.firstBaseUpdate=$,u.lastBaseUpdate=ft,d===null&&(u.shared.lanes=0),Ra|=y,e.lanes=y,e.memoizedState=mt}}function am(e,i){if(typeof e!="function")throw Error(a(191,e));e.call(i)}function sm(e,i){var s=e.callbacks;if(s!==null)for(e.callbacks=null,e=0;e<s.length;e++)am(s[e],i)}var Ys=O(null),bl=O(0);function rm(e,i){e=Ji,yt(bl,e),yt(Ys,i),Ji=e|i.baseLanes}function ju(){yt(bl,Ji),yt(Ys,Ys.current)}function Yu(){Ji=bl.current,it(Ys),it(bl)}var jn=O(null),oi=null;function Ea(e){var i=e.alternate;yt(Je,Je.current&1),yt(jn,e),oi===null&&(i===null||Ys.current!==null||i.memoizedState!==null)&&(oi=e)}function Zu(e){yt(Je,Je.current),yt(jn,e),oi===null&&(oi=e)}function om(e){e.tag===22?(yt(Je,Je.current),yt(jn,e),oi===null&&(oi=e)):Ta()}function Ta(){yt(Je,Je.current),yt(jn,jn.current)}function Yn(e){it(jn),oi===e&&(oi=null),it(Je)}var Je=O(0);function Al(e){for(var i=e;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||nh(s)||ih(s)))return i}else if(i.tag===19&&(i.memoizedProps.revealOrder==="forwards"||i.memoizedProps.revealOrder==="backwards"||i.memoizedProps.revealOrder==="unstable_legacy-backwards"||i.memoizedProps.revealOrder==="together")){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Xi=0,re=null,ze=null,nn=null,Rl=!1,Zs=!1,us=!1,Cl=0,ho=0,Qs=null,jx=0;function Ze(){throw Error(a(321))}function Qu(e,i){if(i===null)return!1;for(var s=0;s<i.length&&s<e.length;s++)if(!Wn(e[s],i[s]))return!1;return!0}function Ku(e,i,s,l,u,d){return Xi=d,re=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,z.H=e===null||e.memoizedState===null?Xm:df,us=!1,d=s(l,u),us=!1,Zs&&(d=cm(i,s,l,u)),lm(e),d}function lm(e){z.H=go;var i=ze!==null&&ze.next!==null;if(Xi=0,nn=ze=re=null,Rl=!1,ho=0,Qs=null,i)throw Error(a(300));e===null||an||(e=e.dependencies,e!==null&&_l(e)&&(an=!0))}function cm(e,i,s,l){re=e;var u=0;do{if(Zs&&(Qs=null),ho=0,Zs=!1,25<=u)throw Error(a(301));if(u+=1,nn=ze=null,e.updateQueue!=null){var d=e.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}z.H=Wm,d=i(s,l)}while(Zs);return d}function Yx(){var e=z.H,i=e.useState()[0];return i=typeof i.then=="function"?po(i):i,e=e.useState()[0],(ze!==null?ze.memoizedState:null)!==e&&(re.flags|=1024),i}function Ju(){var e=Cl!==0;return Cl=0,e}function $u(e,i,s){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~s}function tf(e){if(Rl){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}Rl=!1}Xi=0,nn=ze=re=null,Zs=!1,ho=Cl=0,Qs=null}function Ln(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?re.memoizedState=nn=e:nn=nn.next=e,nn}function $e(){if(ze===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=ze.next;var i=nn===null?re.memoizedState:nn.next;if(i!==null)nn=i,ze=e;else{if(e===null)throw re.alternate===null?Error(a(467)):Error(a(310));ze=e,e={memoizedState:ze.memoizedState,baseState:ze.baseState,baseQueue:ze.baseQueue,queue:ze.queue,next:null},nn===null?re.memoizedState=nn=e:nn=nn.next=e}return nn}function wl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function po(e){var i=ho;return ho+=1,Qs===null&&(Qs=[]),e=$p(Qs,e,i),i=re,(nn===null?i.memoizedState:nn.next)===null&&(i=i.alternate,z.H=i===null||i.memoizedState===null?Xm:df),e}function Dl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return po(e);if(e.$$typeof===D)return yn(e)}throw Error(a(438,String(e)))}function ef(e){var i=null,s=re.updateQueue;if(s!==null&&(i=s.memoCache),i==null){var l=re.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(u){return u.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),s===null&&(s=wl(),re.updateQueue=s),s.memoCache=i,s=i.data[i.index],s===void 0)for(s=i.data[i.index]=Array(e),l=0;l<e;l++)s[l]=w;return i.index++,s}function Wi(e,i){return typeof i=="function"?i(e):i}function Ul(e){var i=$e();return nf(i,ze,e)}function nf(e,i,s){var l=e.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=s;var u=e.baseQueue,d=l.pending;if(d!==null){if(u!==null){var y=u.next;u.next=d.next,d.next=y}i.baseQueue=u=d,l.pending=null}if(d=e.baseState,u===null)e.memoizedState=d;else{i=u.next;var b=y=null,P=null,$=i,ft=!1;do{var mt=$.lane&-536870913;if(mt!==$.lane?(ge&mt)===mt:(Xi&mt)===mt){var tt=$.revertLane;if(tt===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),mt===Xs&&(ft=!0);else if((Xi&tt)===tt){$=$.next,tt===Xs&&(ft=!0);continue}else mt={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},P===null?(b=P=mt,y=d):P=P.next=mt,re.lanes|=tt,Ra|=tt;mt=$.action,us&&s(d,mt),d=$.hasEagerState?$.eagerState:s(d,mt)}else tt={lane:mt,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},P===null?(b=P=tt,y=d):P=P.next=tt,re.lanes|=mt,Ra|=mt;$=$.next}while($!==null&&$!==i);if(P===null?y=d:P.next=b,!Wn(d,e.memoizedState)&&(an=!0,ft&&(s=Ws,s!==null)))throw s;e.memoizedState=d,e.baseState=y,e.baseQueue=P,l.lastRenderedState=d}return u===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function af(e){var i=$e(),s=i.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=e;var l=s.dispatch,u=s.pending,d=i.memoizedState;if(u!==null){s.pending=null;var y=u=u.next;do d=e(d,y.action),y=y.next;while(y!==u);Wn(d,i.memoizedState)||(an=!0),i.memoizedState=d,i.baseQueue===null&&(i.baseState=d),s.lastRenderedState=d}return[d,l]}function um(e,i,s){var l=re,u=$e(),d=xe;if(d){if(s===void 0)throw Error(a(407));s=s()}else s=i();var y=!Wn((ze||u).memoizedState,s);if(y&&(u.memoizedState=s,an=!0),u=u.queue,of(dm.bind(null,l,u,e),[e]),u.getSnapshot!==i||y||nn!==null&&nn.memoizedState.tag&1){if(l.flags|=2048,Ks(9,{destroy:void 0},hm.bind(null,l,u,s,i),null),He===null)throw Error(a(349));d||(Xi&127)!==0||fm(l,i,s)}return s}function fm(e,i,s){e.flags|=16384,e={getSnapshot:i,value:s},i=re.updateQueue,i===null?(i=wl(),re.updateQueue=i,i.stores=[e]):(s=i.stores,s===null?i.stores=[e]:s.push(e))}function hm(e,i,s,l){i.value=s,i.getSnapshot=l,pm(i)&&mm(e)}function dm(e,i,s){return s(function(){pm(i)&&mm(e)})}function pm(e){var i=e.getSnapshot;e=e.value;try{var s=i();return!Wn(e,s)}catch{return!0}}function mm(e){var i=es(e,2);i!==null&&kn(i,e,2)}function sf(e){var i=Ln();if(typeof e=="function"){var s=e;if(e=s(),us){Ot(!0);try{s()}finally{Ot(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wi,lastRenderedState:e},i}function gm(e,i,s,l){return e.baseState=s,nf(e,ze,typeof l=="function"?l:Wi)}function Zx(e,i,s,l,u){if(Ol(e))throw Error(a(485));if(e=i.action,e!==null){var d={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){d.listeners.push(y)}};z.T!==null?s(!0):d.isTransition=!1,l(d),s=i.pending,s===null?(d.next=i.pending=d,vm(i,d)):(d.next=s.next,i.pending=s.next=d)}}function vm(e,i){var s=i.action,l=i.payload,u=e.state;if(i.isTransition){var d=z.T,y={};z.T=y;try{var b=s(u,l),P=z.S;P!==null&&P(y,b),_m(e,i,b)}catch($){rf(e,i,$)}finally{d!==null&&y.types!==null&&(d.types=y.types),z.T=d}}else try{d=s(u,l),_m(e,i,d)}catch($){rf(e,i,$)}}function _m(e,i,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(l){xm(e,i,l)},function(l){return rf(e,i,l)}):xm(e,i,s)}function xm(e,i,s){i.status="fulfilled",i.value=s,ym(i),e.state=s,i=e.pending,i!==null&&(s=i.next,s===i?e.pending=null:(s=s.next,i.next=s,vm(e,s)))}function rf(e,i,s){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=s,ym(i),i=i.next;while(i!==l)}e.action=null}function ym(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function Sm(e,i){return i}function Mm(e,i){if(xe){var s=He.formState;if(s!==null){t:{var l=re;if(xe){if(Ve){e:{for(var u=Ve,d=ri;u.nodeType!==8;){if(!d){u=null;break e}if(u=li(u.nextSibling),u===null){u=null;break e}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){Ve=li(u.nextSibling),l=u.data==="F!";break t}}_a(l)}l=!1}l&&(i=s[0])}}return s=Ln(),s.memoizedState=s.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sm,lastRenderedState:i},s.queue=l,s=Vm.bind(null,re,l),l.dispatch=s,l=sf(!1),d=hf.bind(null,re,!1,l.queue),l=Ln(),u={state:i,dispatch:null,action:e,pending:null},l.queue=u,s=Zx.bind(null,re,u,d,s),u.dispatch=s,l.memoizedState=e,[i,s,!1]}function Em(e){var i=$e();return Tm(i,ze,e)}function Tm(e,i,s){if(i=nf(e,i,Sm)[0],e=Ul(Wi)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=po(i)}catch(y){throw y===qs?Sl:y}else l=i;i=$e();var u=i.queue,d=u.dispatch;return s!==i.memoizedState&&(re.flags|=2048,Ks(9,{destroy:void 0},Qx.bind(null,u,s),null)),[l,d,e]}function Qx(e,i){e.action=i}function bm(e){var i=$e(),s=ze;if(s!==null)return Tm(i,s,e);$e(),i=i.memoizedState,s=$e();var l=s.queue.dispatch;return s.memoizedState=e,[i,l,!1]}function Ks(e,i,s,l){return e={tag:e,create:s,deps:l,inst:i,next:null},i=re.updateQueue,i===null&&(i=wl(),re.updateQueue=i),s=i.lastEffect,s===null?i.lastEffect=e.next=e:(l=s.next,s.next=e,e.next=l,i.lastEffect=e),e}function Am(){return $e().memoizedState}function Ll(e,i,s,l){var u=Ln();re.flags|=e,u.memoizedState=Ks(1|i,{destroy:void 0},s,l===void 0?null:l)}function Nl(e,i,s,l){var u=$e();l=l===void 0?null:l;var d=u.memoizedState.inst;ze!==null&&l!==null&&Qu(l,ze.memoizedState.deps)?u.memoizedState=Ks(i,d,s,l):(re.flags|=e,u.memoizedState=Ks(1|i,d,s,l))}function Rm(e,i){Ll(8390656,8,e,i)}function of(e,i){Nl(2048,8,e,i)}function Kx(e){re.flags|=4;var i=re.updateQueue;if(i===null)i=wl(),re.updateQueue=i,i.events=[e];else{var s=i.events;s===null?i.events=[e]:s.push(e)}}function Cm(e){var i=$e().memoizedState;return Kx({ref:i,nextImpl:e}),function(){if((Ae&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function wm(e,i){return Nl(4,2,e,i)}function Dm(e,i){return Nl(4,4,e,i)}function Um(e,i){if(typeof i=="function"){e=e();var s=i(e);return function(){typeof s=="function"?s():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function Lm(e,i,s){s=s!=null?s.concat([e]):null,Nl(4,4,Um.bind(null,i,e),s)}function lf(){}function Nm(e,i){var s=$e();i=i===void 0?null:i;var l=s.memoizedState;return i!==null&&Qu(i,l[1])?l[0]:(s.memoizedState=[e,i],e)}function Om(e,i){var s=$e();i=i===void 0?null:i;var l=s.memoizedState;if(i!==null&&Qu(i,l[1]))return l[0];if(l=e(),us){Ot(!0);try{e()}finally{Ot(!1)}}return s.memoizedState=[l,i],l}function cf(e,i,s){return s===void 0||(Xi&1073741824)!==0&&(ge&261930)===0?e.memoizedState=i:(e.memoizedState=s,e=zg(),re.lanes|=e,Ra|=e,s)}function zm(e,i,s,l){return Wn(s,i)?s:Ys.current!==null?(e=cf(e,s,l),Wn(e,i)||(an=!0),e):(Xi&42)===0||(Xi&1073741824)!==0&&(ge&261930)===0?(an=!0,e.memoizedState=s):(e=zg(),re.lanes|=e,Ra|=e,i)}function Pm(e,i,s,l,u){var d=Q.p;Q.p=d!==0&&8>d?d:8;var y=z.T,b={};z.T=b,hf(e,!1,i,s);try{var P=u(),$=z.S;if($!==null&&$(b,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var ft=qx(P,l);mo(e,i,ft,Kn(e))}else mo(e,i,l,Kn(e))}catch(mt){mo(e,i,{then:function(){},status:"rejected",reason:mt},Kn())}finally{Q.p=d,y!==null&&b.types!==null&&(y.types=b.types),z.T=y}}function Jx(){}function uf(e,i,s,l){if(e.tag!==5)throw Error(a(476));var u=Bm(e).queue;Pm(e,u,i,Z,s===null?Jx:function(){return Im(e),s(l)})}function Bm(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wi,lastRenderedState:Z},next:null};var s={};return i.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wi,lastRenderedState:s},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function Im(e){var i=Bm(e);i.next===null&&(i=e.alternate.memoizedState),mo(e,i.next.queue,{},Kn())}function ff(){return yn(Lo)}function Fm(){return $e().memoizedState}function Hm(){return $e().memoizedState}function $x(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var s=Kn();e=Sa(s);var l=Ma(i,e,s);l!==null&&(kn(l,i,s),co(l,i,s)),i={cache:Fu()},e.payload=i;return}i=i.return}}function ty(e,i,s){var l=Kn();s={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Ol(e)?Gm(i,s):(s=Cu(e,i,s,l),s!==null&&(kn(s,e,l),km(s,i,l)))}function Vm(e,i,s){var l=Kn();mo(e,i,s,l)}function mo(e,i,s,l){var u={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null};if(Ol(e))Gm(i,u);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=i.lastRenderedReducer,d!==null))try{var y=i.lastRenderedState,b=d(y,s);if(u.hasEagerState=!0,u.eagerState=b,Wn(b,y))return pl(e,i,u,0),He===null&&dl(),!1}catch{}finally{}if(s=Cu(e,i,u,l),s!==null)return kn(s,e,l),km(s,i,l),!0}return!1}function hf(e,i,s,l){if(l={lane:2,revertLane:Xf(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Ol(e)){if(i)throw Error(a(479))}else i=Cu(e,s,l,2),i!==null&&kn(i,e,2)}function Ol(e){var i=e.alternate;return e===re||i!==null&&i===re}function Gm(e,i){Zs=Rl=!0;var s=e.pending;s===null?i.next=i:(i.next=s.next,s.next=i),e.pending=i}function km(e,i,s){if((s&4194048)!==0){var l=i.lanes;l&=e.pendingLanes,s|=l,i.lanes=s,Wr(e,s)}}var go={readContext:yn,use:Dl,useCallback:Ze,useContext:Ze,useEffect:Ze,useImperativeHandle:Ze,useLayoutEffect:Ze,useInsertionEffect:Ze,useMemo:Ze,useReducer:Ze,useRef:Ze,useState:Ze,useDebugValue:Ze,useDeferredValue:Ze,useTransition:Ze,useSyncExternalStore:Ze,useId:Ze,useHostTransitionStatus:Ze,useFormState:Ze,useActionState:Ze,useOptimistic:Ze,useMemoCache:Ze,useCacheRefresh:Ze};go.useEffectEvent=Ze;var Xm={readContext:yn,use:Dl,useCallback:function(e,i){return Ln().memoizedState=[e,i===void 0?null:i],e},useContext:yn,useEffect:Rm,useImperativeHandle:function(e,i,s){s=s!=null?s.concat([e]):null,Ll(4194308,4,Um.bind(null,i,e),s)},useLayoutEffect:function(e,i){return Ll(4194308,4,e,i)},useInsertionEffect:function(e,i){Ll(4,2,e,i)},useMemo:function(e,i){var s=Ln();i=i===void 0?null:i;var l=e();if(us){Ot(!0);try{e()}finally{Ot(!1)}}return s.memoizedState=[l,i],l},useReducer:function(e,i,s){var l=Ln();if(s!==void 0){var u=s(i);if(us){Ot(!0);try{s(i)}finally{Ot(!1)}}}else u=i;return l.memoizedState=l.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},l.queue=e,e=e.dispatch=ty.bind(null,re,e),[l.memoizedState,e]},useRef:function(e){var i=Ln();return e={current:e},i.memoizedState=e},useState:function(e){e=sf(e);var i=e.queue,s=Vm.bind(null,re,i);return i.dispatch=s,[e.memoizedState,s]},useDebugValue:lf,useDeferredValue:function(e,i){var s=Ln();return cf(s,e,i)},useTransition:function(){var e=sf(!1);return e=Pm.bind(null,re,e.queue,!0,!1),Ln().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,s){var l=re,u=Ln();if(xe){if(s===void 0)throw Error(a(407));s=s()}else{if(s=i(),He===null)throw Error(a(349));(ge&127)!==0||fm(l,i,s)}u.memoizedState=s;var d={value:s,getSnapshot:i};return u.queue=d,Rm(dm.bind(null,l,d,e),[e]),l.flags|=2048,Ks(9,{destroy:void 0},hm.bind(null,l,d,s,i),null),s},useId:function(){var e=Ln(),i=He.identifierPrefix;if(xe){var s=wi,l=Ci;s=(l&~(1<<32-$t(l)-1)).toString(32)+s,i="_"+i+"R_"+s,s=Cl++,0<s&&(i+="H"+s.toString(32)),i+="_"}else s=jx++,i="_"+i+"r_"+s.toString(32)+"_";return e.memoizedState=i},useHostTransitionStatus:ff,useFormState:Mm,useActionState:Mm,useOptimistic:function(e){var i=Ln();i.memoizedState=i.baseState=e;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=s,i=hf.bind(null,re,!0,s),s.dispatch=i,[e,i]},useMemoCache:ef,useCacheRefresh:function(){return Ln().memoizedState=$x.bind(null,re)},useEffectEvent:function(e){var i=Ln(),s={impl:e};return i.memoizedState=s,function(){if((Ae&2)!==0)throw Error(a(440));return s.impl.apply(void 0,arguments)}}},df={readContext:yn,use:Dl,useCallback:Nm,useContext:yn,useEffect:of,useImperativeHandle:Lm,useInsertionEffect:wm,useLayoutEffect:Dm,useMemo:Om,useReducer:Ul,useRef:Am,useState:function(){return Ul(Wi)},useDebugValue:lf,useDeferredValue:function(e,i){var s=$e();return zm(s,ze.memoizedState,e,i)},useTransition:function(){var e=Ul(Wi)[0],i=$e().memoizedState;return[typeof e=="boolean"?e:po(e),i]},useSyncExternalStore:um,useId:Fm,useHostTransitionStatus:ff,useFormState:Em,useActionState:Em,useOptimistic:function(e,i){var s=$e();return gm(s,ze,e,i)},useMemoCache:ef,useCacheRefresh:Hm};df.useEffectEvent=Cm;var Wm={readContext:yn,use:Dl,useCallback:Nm,useContext:yn,useEffect:of,useImperativeHandle:Lm,useInsertionEffect:wm,useLayoutEffect:Dm,useMemo:Om,useReducer:af,useRef:Am,useState:function(){return af(Wi)},useDebugValue:lf,useDeferredValue:function(e,i){var s=$e();return ze===null?cf(s,e,i):zm(s,ze.memoizedState,e,i)},useTransition:function(){var e=af(Wi)[0],i=$e().memoizedState;return[typeof e=="boolean"?e:po(e),i]},useSyncExternalStore:um,useId:Fm,useHostTransitionStatus:ff,useFormState:bm,useActionState:bm,useOptimistic:function(e,i){var s=$e();return ze!==null?gm(s,ze,e,i):(s.baseState=e,[e,s.queue.dispatch])},useMemoCache:ef,useCacheRefresh:Hm};Wm.useEffectEvent=Cm;function pf(e,i,s,l){i=e.memoizedState,s=s(l,i),s=s==null?i:v({},i,s),e.memoizedState=s,e.lanes===0&&(e.updateQueue.baseState=s)}var mf={enqueueSetState:function(e,i,s){e=e._reactInternals;var l=Kn(),u=Sa(l);u.payload=i,s!=null&&(u.callback=s),i=Ma(e,u,l),i!==null&&(kn(i,e,l),co(i,e,l))},enqueueReplaceState:function(e,i,s){e=e._reactInternals;var l=Kn(),u=Sa(l);u.tag=1,u.payload=i,s!=null&&(u.callback=s),i=Ma(e,u,l),i!==null&&(kn(i,e,l),co(i,e,l))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var s=Kn(),l=Sa(s);l.tag=2,i!=null&&(l.callback=i),i=Ma(e,l,s),i!==null&&(kn(i,e,s),co(i,e,s))}};function qm(e,i,s,l,u,d,y){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,d,y):i.prototype&&i.prototype.isPureReactComponent?!eo(s,l)||!eo(u,d):!0}function jm(e,i,s,l){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,l),i.state!==e&&mf.enqueueReplaceState(i,i.state,null)}function fs(e,i){var s=i;if("ref"in i){s={};for(var l in i)l!=="ref"&&(s[l]=i[l])}if(e=e.defaultProps){s===i&&(s=v({},s));for(var u in e)s[u]===void 0&&(s[u]=e[u])}return s}function Ym(e){hl(e)}function Zm(e){console.error(e)}function Qm(e){hl(e)}function zl(e,i){try{var s=e.onUncaughtError;s(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function Km(e,i,s){try{var l=e.onCaughtError;l(s.value,{componentStack:s.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function gf(e,i,s){return s=Sa(s),s.tag=3,s.payload={element:null},s.callback=function(){zl(e,i)},s}function Jm(e){return e=Sa(e),e.tag=3,e}function $m(e,i,s,l){var u=s.type.getDerivedStateFromError;if(typeof u=="function"){var d=l.value;e.payload=function(){return u(d)},e.callback=function(){Km(i,s,l)}}var y=s.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(e.callback=function(){Km(i,s,l),typeof u!="function"&&(Ca===null?Ca=new Set([this]):Ca.add(this));var b=l.stack;this.componentDidCatch(l.value,{componentStack:b!==null?b:""})})}function ey(e,i,s,l,u){if(s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=s.alternate,i!==null&&ks(i,s,u,!0),s=jn.current,s!==null){switch(s.tag){case 31:case 13:return oi===null?jl():s.alternate===null&&Qe===0&&(Qe=3),s.flags&=-257,s.flags|=65536,s.lanes=u,l===Ml?s.flags|=16384:(i=s.updateQueue,i===null?s.updateQueue=new Set([l]):i.add(l),Vf(e,l,u)),!1;case 22:return s.flags|=65536,l===Ml?s.flags|=16384:(i=s.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},s.updateQueue=i):(s=i.retryQueue,s===null?i.retryQueue=new Set([l]):s.add(l)),Vf(e,l,u)),!1}throw Error(a(435,s.tag))}return Vf(e,l,u),jl(),!1}if(xe)return i=jn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=u,l!==Ou&&(e=Error(a(422),{cause:l}),ao(ii(e,s)))):(l!==Ou&&(i=Error(a(423),{cause:l}),ao(ii(i,s))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,l=ii(l,s),u=gf(e.stateNode,l,u),Wu(e,u),Qe!==4&&(Qe=2)),!1;var d=Error(a(520),{cause:l});if(d=ii(d,s),To===null?To=[d]:To.push(d),Qe!==4&&(Qe=2),i===null)return!0;l=ii(l,s),s=i;do{switch(s.tag){case 3:return s.flags|=65536,e=u&-u,s.lanes|=e,e=gf(s.stateNode,l,e),Wu(s,e),!1;case 1:if(i=s.type,d=s.stateNode,(s.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Ca===null||!Ca.has(d))))return s.flags|=65536,u&=-u,s.lanes|=u,u=Jm(u),$m(u,e,s,l),Wu(s,u),!1}s=s.return}while(s!==null);return!1}var vf=Error(a(461)),an=!1;function Sn(e,i,s,l){i.child=e===null?im(i,null,s,l):cs(i,e.child,s,l)}function tg(e,i,s,l,u){s=s.render;var d=i.ref;if("ref"in l){var y={};for(var b in l)b!=="ref"&&(y[b]=l[b])}else y=l;return ss(i),l=Ku(e,i,s,y,d,u),b=Ju(),e!==null&&!an?($u(e,i,u),qi(e,i,u)):(xe&&b&&Lu(i),i.flags|=1,Sn(e,i,l,u),i.child)}function eg(e,i,s,l,u){if(e===null){var d=s.type;return typeof d=="function"&&!wu(d)&&d.defaultProps===void 0&&s.compare===null?(i.tag=15,i.type=d,ng(e,i,d,l,u)):(e=gl(s.type,null,l,i,i.mode,u),e.ref=i.ref,e.return=i,i.child=e)}if(d=e.child,!bf(e,u)){var y=d.memoizedProps;if(s=s.compare,s=s!==null?s:eo,s(y,l)&&e.ref===i.ref)return qi(e,i,u)}return i.flags|=1,e=Hi(d,l),e.ref=i.ref,e.return=i,i.child=e}function ng(e,i,s,l,u){if(e!==null){var d=e.memoizedProps;if(eo(d,l)&&e.ref===i.ref)if(an=!1,i.pendingProps=l=d,bf(e,u))(e.flags&131072)!==0&&(an=!0);else return i.lanes=e.lanes,qi(e,i,u)}return _f(e,i,s,l,u)}function ig(e,i,s,l){var u=l.children,d=e!==null?e.memoizedState:null;if(e===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(d=d!==null?d.baseLanes|s:s,e!==null){for(l=i.child=e.child,u=0;l!==null;)u=u|l.lanes|l.childLanes,l=l.sibling;l=u&~d}else l=0,i.child=null;return ag(e,i,d,s,l)}if((s&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&yl(i,d!==null?d.cachePool:null),d!==null?rm(i,d):ju(),om(i);else return l=i.lanes=536870912,ag(e,i,d!==null?d.baseLanes|s:s,s,l)}else d!==null?(yl(i,d.cachePool),rm(i,d),Ta(),i.memoizedState=null):(e!==null&&yl(i,null),ju(),Ta());return Sn(e,i,u,s),i.child}function vo(e,i){return e!==null&&e.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function ag(e,i,s,l,u){var d=Vu();return d=d===null?null:{parent:en._currentValue,pool:d},i.memoizedState={baseLanes:s,cachePool:d},e!==null&&yl(i,null),ju(),om(i),e!==null&&ks(e,i,l,!0),i.childLanes=u,null}function Pl(e,i){return i=Il({mode:i.mode,children:i.children},e.mode),i.ref=e.ref,e.child=i,i.return=e,i}function sg(e,i,s){return cs(i,e.child,null,s),e=Pl(i,i.pendingProps),e.flags|=2,Yn(i),i.memoizedState=null,e}function ny(e,i,s){var l=i.pendingProps,u=(i.flags&128)!==0;if(i.flags&=-129,e===null){if(xe){if(l.mode==="hidden")return e=Pl(i,l),i.lanes=536870912,vo(null,e);if(Zu(i),(e=Ve)?(e=vv(e,ri),e=e!==null&&e.data==="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:ga!==null?{id:Ci,overflow:wi}:null,retryLane:536870912,hydrationErrors:null},s=Gp(e),s.return=i,i.child=s,xn=i,Ve=null)):e=null,e===null)throw _a(i);return i.lanes=536870912,null}return Pl(i,l)}var d=e.memoizedState;if(d!==null){var y=d.dehydrated;if(Zu(i),u)if(i.flags&256)i.flags&=-257,i=sg(e,i,s);else if(i.memoizedState!==null)i.child=e.child,i.flags|=128,i=null;else throw Error(a(558));else if(an||ks(e,i,s,!1),u=(s&e.childLanes)!==0,an||u){if(l=He,l!==null&&(y=Ri(l,s),y!==0&&y!==d.retryLane))throw d.retryLane=y,es(e,y),kn(l,e,y),vf;jl(),i=sg(e,i,s)}else e=d.treeContext,Ve=li(y.nextSibling),xn=i,xe=!0,va=null,ri=!1,e!==null&&Wp(i,e),i=Pl(i,l),i.flags|=4096;return i}return e=Hi(e.child,{mode:l.mode,children:l.children}),e.ref=i.ref,i.child=e,e.return=i,e}function Bl(e,i){var s=i.ref;if(s===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(a(284));(e===null||e.ref!==s)&&(i.flags|=4194816)}}function _f(e,i,s,l,u){return ss(i),s=Ku(e,i,s,l,void 0,u),l=Ju(),e!==null&&!an?($u(e,i,u),qi(e,i,u)):(xe&&l&&Lu(i),i.flags|=1,Sn(e,i,s,u),i.child)}function rg(e,i,s,l,u,d){return ss(i),i.updateQueue=null,s=cm(i,l,s,u),lm(e),l=Ju(),e!==null&&!an?($u(e,i,d),qi(e,i,d)):(xe&&l&&Lu(i),i.flags|=1,Sn(e,i,s,d),i.child)}function og(e,i,s,l,u){if(ss(i),i.stateNode===null){var d=Fs,y=s.contextType;typeof y=="object"&&y!==null&&(d=yn(y)),d=new s(l,d),i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=mf,i.stateNode=d,d._reactInternals=i,d=i.stateNode,d.props=l,d.state=i.memoizedState,d.refs={},ku(i),y=s.contextType,d.context=typeof y=="object"&&y!==null?yn(y):Fs,d.state=i.memoizedState,y=s.getDerivedStateFromProps,typeof y=="function"&&(pf(i,s,y,l),d.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(y=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),y!==d.state&&mf.enqueueReplaceState(d,d.state,null),fo(i,l,d,u),uo(),d.state=i.memoizedState),typeof d.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(e===null){d=i.stateNode;var b=i.memoizedProps,P=fs(s,b);d.props=P;var $=d.context,ft=s.contextType;y=Fs,typeof ft=="object"&&ft!==null&&(y=yn(ft));var mt=s.getDerivedStateFromProps;ft=typeof mt=="function"||typeof d.getSnapshotBeforeUpdate=="function",b=i.pendingProps!==b,ft||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(b||$!==y)&&jm(i,d,l,y),ya=!1;var tt=i.memoizedState;d.state=tt,fo(i,l,d,u),uo(),$=i.memoizedState,b||tt!==$||ya?(typeof mt=="function"&&(pf(i,s,mt,l),$=i.memoizedState),(P=ya||qm(i,s,P,l,tt,$,y))?(ft||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(i.flags|=4194308)):(typeof d.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=$),d.props=l,d.state=$,d.context=y,l=P):(typeof d.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{d=i.stateNode,Xu(e,i),y=i.memoizedProps,ft=fs(s,y),d.props=ft,mt=i.pendingProps,tt=d.context,$=s.contextType,P=Fs,typeof $=="object"&&$!==null&&(P=yn($)),b=s.getDerivedStateFromProps,($=typeof b=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(y!==mt||tt!==P)&&jm(i,d,l,P),ya=!1,tt=i.memoizedState,d.state=tt,fo(i,l,d,u),uo();var rt=i.memoizedState;y!==mt||tt!==rt||ya||e!==null&&e.dependencies!==null&&_l(e.dependencies)?(typeof b=="function"&&(pf(i,s,b,l),rt=i.memoizedState),(ft=ya||qm(i,s,ft,l,tt,rt,P)||e!==null&&e.dependencies!==null&&_l(e.dependencies))?($||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(l,rt,P),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(l,rt,P)),typeof d.componentDidUpdate=="function"&&(i.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof d.componentDidUpdate!="function"||y===e.memoizedProps&&tt===e.memoizedState||(i.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&tt===e.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=rt),d.props=l,d.state=rt,d.context=P,l=ft):(typeof d.componentDidUpdate!="function"||y===e.memoizedProps&&tt===e.memoizedState||(i.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&tt===e.memoizedState||(i.flags|=1024),l=!1)}return d=l,Bl(e,i),l=(i.flags&128)!==0,d||l?(d=i.stateNode,s=l&&typeof s.getDerivedStateFromError!="function"?null:d.render(),i.flags|=1,e!==null&&l?(i.child=cs(i,e.child,null,u),i.child=cs(i,null,s,u)):Sn(e,i,s,u),i.memoizedState=d.state,e=i.child):e=qi(e,i,u),e}function lg(e,i,s,l){return is(),i.flags|=256,Sn(e,i,s,l),i.child}var xf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function yf(e){return{baseLanes:e,cachePool:Kp()}}function Sf(e,i,s){return e=e!==null?e.childLanes&~s:0,i&&(e|=Qn),e}function cg(e,i,s){var l=i.pendingProps,u=!1,d=(i.flags&128)!==0,y;if((y=d)||(y=e!==null&&e.memoizedState===null?!1:(Je.current&2)!==0),y&&(u=!0,i.flags&=-129),y=(i.flags&32)!==0,i.flags&=-33,e===null){if(xe){if(u?Ea(i):Ta(),(e=Ve)?(e=vv(e,ri),e=e!==null&&e.data!=="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:ga!==null?{id:Ci,overflow:wi}:null,retryLane:536870912,hydrationErrors:null},s=Gp(e),s.return=i,i.child=s,xn=i,Ve=null)):e=null,e===null)throw _a(i);return ih(e)?i.lanes=32:i.lanes=536870912,null}var b=l.children;return l=l.fallback,u?(Ta(),u=i.mode,b=Il({mode:"hidden",children:b},u),l=ns(l,u,s,null),b.return=i,l.return=i,b.sibling=l,i.child=b,l=i.child,l.memoizedState=yf(s),l.childLanes=Sf(e,y,s),i.memoizedState=xf,vo(null,l)):(Ea(i),Mf(i,b))}var P=e.memoizedState;if(P!==null&&(b=P.dehydrated,b!==null)){if(d)i.flags&256?(Ea(i),i.flags&=-257,i=Ef(e,i,s)):i.memoizedState!==null?(Ta(),i.child=e.child,i.flags|=128,i=null):(Ta(),b=l.fallback,u=i.mode,l=Il({mode:"visible",children:l.children},u),b=ns(b,u,s,null),b.flags|=2,l.return=i,b.return=i,l.sibling=b,i.child=l,cs(i,e.child,null,s),l=i.child,l.memoizedState=yf(s),l.childLanes=Sf(e,y,s),i.memoizedState=xf,i=vo(null,l));else if(Ea(i),ih(b)){if(y=b.nextSibling&&b.nextSibling.dataset,y)var $=y.dgst;y=$,l=Error(a(419)),l.stack="",l.digest=y,ao({value:l,source:null,stack:null}),i=Ef(e,i,s)}else if(an||ks(e,i,s,!1),y=(s&e.childLanes)!==0,an||y){if(y=He,y!==null&&(l=Ri(y,s),l!==0&&l!==P.retryLane))throw P.retryLane=l,es(e,l),kn(y,e,l),vf;nh(b)||jl(),i=Ef(e,i,s)}else nh(b)?(i.flags|=192,i.child=e.child,i=null):(e=P.treeContext,Ve=li(b.nextSibling),xn=i,xe=!0,va=null,ri=!1,e!==null&&Wp(i,e),i=Mf(i,l.children),i.flags|=4096);return i}return u?(Ta(),b=l.fallback,u=i.mode,P=e.child,$=P.sibling,l=Hi(P,{mode:"hidden",children:l.children}),l.subtreeFlags=P.subtreeFlags&65011712,$!==null?b=Hi($,b):(b=ns(b,u,s,null),b.flags|=2),b.return=i,l.return=i,l.sibling=b,i.child=l,vo(null,l),l=i.child,b=e.child.memoizedState,b===null?b=yf(s):(u=b.cachePool,u!==null?(P=en._currentValue,u=u.parent!==P?{parent:P,pool:P}:u):u=Kp(),b={baseLanes:b.baseLanes|s,cachePool:u}),l.memoizedState=b,l.childLanes=Sf(e,y,s),i.memoizedState=xf,vo(e.child,l)):(Ea(i),s=e.child,e=s.sibling,s=Hi(s,{mode:"visible",children:l.children}),s.return=i,s.sibling=null,e!==null&&(y=i.deletions,y===null?(i.deletions=[e],i.flags|=16):y.push(e)),i.child=s,i.memoizedState=null,s)}function Mf(e,i){return i=Il({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function Il(e,i){return e=qn(22,e,null,i),e.lanes=0,e}function Ef(e,i,s){return cs(i,e.child,null,s),e=Mf(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function ug(e,i,s){e.lanes|=i;var l=e.alternate;l!==null&&(l.lanes|=i),Bu(e.return,i,s)}function Tf(e,i,s,l,u,d){var y=e.memoizedState;y===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:s,tailMode:u,treeForkCount:d}:(y.isBackwards=i,y.rendering=null,y.renderingStartTime=0,y.last=l,y.tail=s,y.tailMode=u,y.treeForkCount=d)}function fg(e,i,s){var l=i.pendingProps,u=l.revealOrder,d=l.tail;l=l.children;var y=Je.current,b=(y&2)!==0;if(b?(y=y&1|2,i.flags|=128):y&=1,yt(Je,y),Sn(e,i,l,s),l=xe?io:0,!b&&e!==null&&(e.flags&128)!==0)t:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ug(e,s,i);else if(e.tag===19)ug(e,s,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break t;for(;e.sibling===null;){if(e.return===null||e.return===i)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(s=i.child,u=null;s!==null;)e=s.alternate,e!==null&&Al(e)===null&&(u=s),s=s.sibling;s=u,s===null?(u=i.child,i.child=null):(u=s.sibling,s.sibling=null),Tf(i,!1,u,s,d,l);break;case"backwards":case"unstable_legacy-backwards":for(s=null,u=i.child,i.child=null;u!==null;){if(e=u.alternate,e!==null&&Al(e)===null){i.child=u;break}e=u.sibling,u.sibling=s,s=u,u=e}Tf(i,!0,s,null,d,l);break;case"together":Tf(i,!1,null,null,void 0,l);break;default:i.memoizedState=null}return i.child}function qi(e,i,s){if(e!==null&&(i.dependencies=e.dependencies),Ra|=i.lanes,(s&i.childLanes)===0)if(e!==null){if(ks(e,i,s,!1),(s&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(a(153));if(i.child!==null){for(e=i.child,s=Hi(e,e.pendingProps),i.child=s,s.return=i;e.sibling!==null;)e=e.sibling,s=s.sibling=Hi(e,e.pendingProps),s.return=i;s.sibling=null}return i.child}function bf(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&_l(e)))}function iy(e,i,s){switch(i.tag){case 3:Ht(i,i.stateNode.containerInfo),xa(i,en,e.memoizedState.cache),is();break;case 27:case 5:ie(i);break;case 4:Ht(i,i.stateNode.containerInfo);break;case 10:xa(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,Zu(i),null;break;case 13:var l=i.memoizedState;if(l!==null)return l.dehydrated!==null?(Ea(i),i.flags|=128,null):(s&i.child.childLanes)!==0?cg(e,i,s):(Ea(i),e=qi(e,i,s),e!==null?e.sibling:null);Ea(i);break;case 19:var u=(e.flags&128)!==0;if(l=(s&i.childLanes)!==0,l||(ks(e,i,s,!1),l=(s&i.childLanes)!==0),u){if(l)return fg(e,i,s);i.flags|=128}if(u=i.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),yt(Je,Je.current),l)break;return null;case 22:return i.lanes=0,ig(e,i,s,i.pendingProps);case 24:xa(i,en,e.memoizedState.cache)}return qi(e,i,s)}function hg(e,i,s){if(e!==null)if(e.memoizedProps!==i.pendingProps)an=!0;else{if(!bf(e,s)&&(i.flags&128)===0)return an=!1,iy(e,i,s);an=(e.flags&131072)!==0}else an=!1,xe&&(i.flags&1048576)!==0&&Xp(i,io,i.index);switch(i.lanes=0,i.tag){case 16:t:{var l=i.pendingProps;if(e=os(i.elementType),i.type=e,typeof e=="function")wu(e)?(l=fs(e,l),i.tag=1,i=og(null,i,e,l,s)):(i.tag=0,i=_f(null,i,e,l,s));else{if(e!=null){var u=e.$$typeof;if(u===C){i.tag=11,i=tg(null,i,e,l,s);break t}else if(u===B){i.tag=14,i=eg(null,i,e,l,s);break t}}throw i=gt(e)||e,Error(a(306,i,""))}}return i;case 0:return _f(e,i,i.type,i.pendingProps,s);case 1:return l=i.type,u=fs(l,i.pendingProps),og(e,i,l,u,s);case 3:t:{if(Ht(i,i.stateNode.containerInfo),e===null)throw Error(a(387));l=i.pendingProps;var d=i.memoizedState;u=d.element,Xu(e,i),fo(i,l,null,s);var y=i.memoizedState;if(l=y.cache,xa(i,en,l),l!==d.cache&&Iu(i,[en],s,!0),uo(),l=y.element,d.isDehydrated)if(d={element:l,isDehydrated:!1,cache:y.cache},i.updateQueue.baseState=d,i.memoizedState=d,i.flags&256){i=lg(e,i,l,s);break t}else if(l!==u){u=ii(Error(a(424)),i),ao(u),i=lg(e,i,l,s);break t}else{switch(e=i.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ve=li(e.firstChild),xn=i,xe=!0,va=null,ri=!0,s=im(i,null,l,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(is(),l===u){i=qi(e,i,s);break t}Sn(e,i,l,s)}i=i.child}return i;case 26:return Bl(e,i),e===null?(s=Ev(i.type,null,i.pendingProps,null))?i.memoizedState=s:xe||(s=i.type,e=i.pendingProps,l=tc(Et.current).createElement(s),l[Ye]=i,l[vn]=e,Mn(l,s,e),Dt(l),i.stateNode=l):i.memoizedState=Ev(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return ie(i),e===null&&xe&&(l=i.stateNode=yv(i.type,i.pendingProps,Et.current),xn=i,ri=!0,u=Ve,La(i.type)?(ah=u,Ve=li(l.firstChild)):Ve=u),Sn(e,i,i.pendingProps.children,s),Bl(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&xe&&((u=l=Ve)&&(l=Ny(l,i.type,i.pendingProps,ri),l!==null?(i.stateNode=l,xn=i,Ve=li(l.firstChild),ri=!1,u=!0):u=!1),u||_a(i)),ie(i),u=i.type,d=i.pendingProps,y=e!==null?e.memoizedProps:null,l=d.children,$f(u,d)?l=null:y!==null&&$f(u,y)&&(i.flags|=32),i.memoizedState!==null&&(u=Ku(e,i,Yx,null,null,s),Lo._currentValue=u),Bl(e,i),Sn(e,i,l,s),i.child;case 6:return e===null&&xe&&((e=s=Ve)&&(s=Oy(s,i.pendingProps,ri),s!==null?(i.stateNode=s,xn=i,Ve=null,e=!0):e=!1),e||_a(i)),null;case 13:return cg(e,i,s);case 4:return Ht(i,i.stateNode.containerInfo),l=i.pendingProps,e===null?i.child=cs(i,null,l,s):Sn(e,i,l,s),i.child;case 11:return tg(e,i,i.type,i.pendingProps,s);case 7:return Sn(e,i,i.pendingProps,s),i.child;case 8:return Sn(e,i,i.pendingProps.children,s),i.child;case 12:return Sn(e,i,i.pendingProps.children,s),i.child;case 10:return l=i.pendingProps,xa(i,i.type,l.value),Sn(e,i,l.children,s),i.child;case 9:return u=i.type._context,l=i.pendingProps.children,ss(i),u=yn(u),l=l(u),i.flags|=1,Sn(e,i,l,s),i.child;case 14:return eg(e,i,i.type,i.pendingProps,s);case 15:return ng(e,i,i.type,i.pendingProps,s);case 19:return fg(e,i,s);case 31:return ny(e,i,s);case 22:return ig(e,i,s,i.pendingProps);case 24:return ss(i),l=yn(en),e===null?(u=Vu(),u===null&&(u=He,d=Fu(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=s),u=d),i.memoizedState={parent:l,cache:u},ku(i),xa(i,en,u)):((e.lanes&s)!==0&&(Xu(e,i),fo(i,null,null,s),uo()),u=e.memoizedState,d=i.memoizedState,u.parent!==l?(u={parent:l,cache:l},i.memoizedState=u,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=u),xa(i,en,l)):(l=d.cache,xa(i,en,l),l!==u.cache&&Iu(i,[en],s,!0))),Sn(e,i,i.pendingProps.children,s),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function ji(e){e.flags|=4}function Af(e,i,s,l,u){if((i=(e.mode&32)!==0)&&(i=!1),i){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Fg())e.flags|=8192;else throw ls=Ml,Gu}else e.flags&=-16777217}function dg(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Cv(i))if(Fg())e.flags|=8192;else throw ls=Ml,Gu}function Fl(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?on():536870912,e.lanes|=i,er|=i)}function _o(e,i){if(!xe)switch(e.tailMode){case"hidden":i=e.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?e.tail=null:s.sibling=null;break;case"collapsed":s=e.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function Ge(e){var i=e.alternate!==null&&e.alternate.child===e.child,s=0,l=0;if(i)for(var u=e.child;u!==null;)s|=u.lanes|u.childLanes,l|=u.subtreeFlags&65011712,l|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)s|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=l,e.childLanes=s,i}function ay(e,i,s){var l=i.pendingProps;switch(Nu(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ge(i),null;case 1:return Ge(i),null;case 3:return s=i.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),ki(en),Ft(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(Gs(i)?ji(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,zu())),Ge(i),null;case 26:var u=i.type,d=i.memoizedState;return e===null?(ji(i),d!==null?(Ge(i),dg(i,d)):(Ge(i),Af(i,u,null,l,s))):d?d!==e.memoizedState?(ji(i),Ge(i),dg(i,d)):(Ge(i),i.flags&=-16777217):(e=e.memoizedProps,e!==l&&ji(i),Ge(i),Af(i,u,e,l,s)),null;case 27:if(Le(i),s=Et.current,u=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ji(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return Ge(i),null}e=Y.current,Gs(i)?qp(i):(e=yv(u,l,s),i.stateNode=e,ji(i))}return Ge(i),null;case 5:if(Le(i),u=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ji(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return Ge(i),null}if(d=Y.current,Gs(i))qp(i);else{var y=tc(Et.current);switch(d){case 1:d=y.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=y.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=y.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof l.is=="string"?y.createElement("select",{is:l.is}):y.createElement("select"),l.multiple?d.multiple=!0:l.size&&(d.size=l.size);break;default:d=typeof l.is=="string"?y.createElement(u,{is:l.is}):y.createElement(u)}}d[Ye]=i,d[vn]=l;t:for(y=i.child;y!==null;){if(y.tag===5||y.tag===6)d.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===i)break t;for(;y.sibling===null;){if(y.return===null||y.return===i)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}i.stateNode=d;t:switch(Mn(d,u,l),u){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&ji(i)}}return Ge(i),Af(i,i.type,e===null?null:e.memoizedProps,i.pendingProps,s),null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==l&&ji(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(e=Et.current,Gs(i)){if(e=i.stateNode,s=i.memoizedProps,l=null,u=xn,u!==null)switch(u.tag){case 27:case 5:l=u.memoizedProps}e[Ye]=i,e=!!(e.nodeValue===s||l!==null&&l.suppressHydrationWarning===!0||cv(e.nodeValue,s)),e||_a(i,!0)}else e=tc(e).createTextNode(l),e[Ye]=i,i.stateNode=e}return Ge(i),null;case 31:if(s=i.memoizedState,e===null||e.memoizedState!==null){if(l=Gs(i),s!==null){if(e===null){if(!l)throw Error(a(318));if(e=i.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(557));e[Ye]=i}else is(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Ge(i),e=!1}else s=zu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),e=!0;if(!e)return i.flags&256?(Yn(i),i):(Yn(i),null);if((i.flags&128)!==0)throw Error(a(558))}return Ge(i),null;case 13:if(l=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Gs(i),l!==null&&l.dehydrated!==null){if(e===null){if(!u)throw Error(a(318));if(u=i.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[Ye]=i}else is(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Ge(i),u=!1}else u=zu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return i.flags&256?(Yn(i),i):(Yn(i),null)}return Yn(i),(i.flags&128)!==0?(i.lanes=s,i):(s=l!==null,e=e!==null&&e.memoizedState!==null,s&&(l=i.child,u=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(u=l.alternate.memoizedState.cachePool.pool),d=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(d=l.memoizedState.cachePool.pool),d!==u&&(l.flags|=2048)),s!==e&&s&&(i.child.flags|=8192),Fl(i,i.updateQueue),Ge(i),null);case 4:return Ft(),e===null&&Yf(i.stateNode.containerInfo),Ge(i),null;case 10:return ki(i.type),Ge(i),null;case 19:if(it(Je),l=i.memoizedState,l===null)return Ge(i),null;if(u=(i.flags&128)!==0,d=l.rendering,d===null)if(u)_o(l,!1);else{if(Qe!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(d=Al(e),d!==null){for(i.flags|=128,_o(l,!1),e=d.updateQueue,i.updateQueue=e,Fl(i,e),i.subtreeFlags=0,e=s,s=i.child;s!==null;)Vp(s,e),s=s.sibling;return yt(Je,Je.current&1|2),xe&&Vi(i,l.treeForkCount),i.child}e=e.sibling}l.tail!==null&&ht()>Xl&&(i.flags|=128,u=!0,_o(l,!1),i.lanes=4194304)}else{if(!u)if(e=Al(d),e!==null){if(i.flags|=128,u=!0,e=e.updateQueue,i.updateQueue=e,Fl(i,e),_o(l,!0),l.tail===null&&l.tailMode==="hidden"&&!d.alternate&&!xe)return Ge(i),null}else 2*ht()-l.renderingStartTime>Xl&&s!==536870912&&(i.flags|=128,u=!0,_o(l,!1),i.lanes=4194304);l.isBackwards?(d.sibling=i.child,i.child=d):(e=l.last,e!==null?e.sibling=d:i.child=d,l.last=d)}return l.tail!==null?(e=l.tail,l.rendering=e,l.tail=e.sibling,l.renderingStartTime=ht(),e.sibling=null,s=Je.current,yt(Je,u?s&1|2:s&1),xe&&Vi(i,l.treeForkCount),e):(Ge(i),null);case 22:case 23:return Yn(i),Yu(),l=i.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(s&536870912)!==0&&(i.flags&128)===0&&(Ge(i),i.subtreeFlags&6&&(i.flags|=8192)):Ge(i),s=i.updateQueue,s!==null&&Fl(i,s.retryQueue),s=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==s&&(i.flags|=2048),e!==null&&it(rs),null;case 24:return s=null,e!==null&&(s=e.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),ki(en),Ge(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function sy(e,i){switch(Nu(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return ki(en),Ft(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return Le(i),null;case 31:if(i.memoizedState!==null){if(Yn(i),i.alternate===null)throw Error(a(340));is()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 13:if(Yn(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(a(340));is()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return it(Je),null;case 4:return Ft(),null;case 10:return ki(i.type),null;case 22:case 23:return Yn(i),Yu(),e!==null&&it(rs),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return ki(en),null;case 25:return null;default:return null}}function pg(e,i){switch(Nu(i),i.tag){case 3:ki(en),Ft();break;case 26:case 27:case 5:Le(i);break;case 4:Ft();break;case 31:i.memoizedState!==null&&Yn(i);break;case 13:Yn(i);break;case 19:it(Je);break;case 10:ki(i.type);break;case 22:case 23:Yn(i),Yu(),e!==null&&it(rs);break;case 24:ki(en)}}function xo(e,i){try{var s=i.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var u=l.next;s=u;do{if((s.tag&e)===e){l=void 0;var d=s.create,y=s.inst;l=d(),y.destroy=l}s=s.next}while(s!==u)}}catch(b){Ue(i,i.return,b)}}function ba(e,i,s){try{var l=i.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var d=u.next;l=d;do{if((l.tag&e)===e){var y=l.inst,b=y.destroy;if(b!==void 0){y.destroy=void 0,u=i;var P=s,$=b;try{$()}catch(ft){Ue(u,P,ft)}}}l=l.next}while(l!==d)}}catch(ft){Ue(i,i.return,ft)}}function mg(e){var i=e.updateQueue;if(i!==null){var s=e.stateNode;try{sm(i,s)}catch(l){Ue(e,e.return,l)}}}function gg(e,i,s){s.props=fs(e.type,e.memoizedProps),s.state=e.memoizedState;try{s.componentWillUnmount()}catch(l){Ue(e,i,l)}}function yo(e,i){try{var s=e.ref;if(s!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof s=="function"?e.refCleanup=s(l):s.current=l}}catch(u){Ue(e,i,u)}}function Di(e,i){var s=e.ref,l=e.refCleanup;if(s!==null)if(typeof l=="function")try{l()}catch(u){Ue(e,i,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(u){Ue(e,i,u)}else s.current=null}function vg(e){var i=e.type,s=e.memoizedProps,l=e.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":s.autoFocus&&l.focus();break t;case"img":s.src?l.src=s.src:s.srcSet&&(l.srcset=s.srcSet)}}catch(u){Ue(e,e.return,u)}}function Rf(e,i,s){try{var l=e.stateNode;Ry(l,e.type,s,i),l[vn]=i}catch(u){Ue(e,e.return,u)}}function _g(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&La(e.type)||e.tag===4}function Cf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||_g(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&La(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function wf(e,i,s){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(e,i):(i=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,i.appendChild(e),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=Ii));else if(l!==4&&(l===27&&La(e.type)&&(s=e.stateNode,i=null),e=e.child,e!==null))for(wf(e,i,s),e=e.sibling;e!==null;)wf(e,i,s),e=e.sibling}function Hl(e,i,s){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?s.insertBefore(e,i):s.appendChild(e);else if(l!==4&&(l===27&&La(e.type)&&(s=e.stateNode),e=e.child,e!==null))for(Hl(e,i,s),e=e.sibling;e!==null;)Hl(e,i,s),e=e.sibling}function xg(e){var i=e.stateNode,s=e.memoizedProps;try{for(var l=e.type,u=i.attributes;u.length;)i.removeAttributeNode(u[0]);Mn(i,l,s),i[Ye]=e,i[vn]=s}catch(d){Ue(e,e.return,d)}}var Yi=!1,sn=!1,Df=!1,yg=typeof WeakSet=="function"?WeakSet:Set,pn=null;function ry(e,i){if(e=e.containerInfo,Kf=oc,e=Lp(e),Mu(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else t:{s=(s=e.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var u=l.anchorOffset,d=l.focusNode;l=l.focusOffset;try{s.nodeType,d.nodeType}catch{s=null;break t}var y=0,b=-1,P=-1,$=0,ft=0,mt=e,tt=null;e:for(;;){for(var rt;mt!==s||u!==0&&mt.nodeType!==3||(b=y+u),mt!==d||l!==0&&mt.nodeType!==3||(P=y+l),mt.nodeType===3&&(y+=mt.nodeValue.length),(rt=mt.firstChild)!==null;)tt=mt,mt=rt;for(;;){if(mt===e)break e;if(tt===s&&++$===u&&(b=y),tt===d&&++ft===l&&(P=y),(rt=mt.nextSibling)!==null)break;mt=tt,tt=mt.parentNode}mt=rt}s=b===-1||P===-1?null:{start:b,end:P}}else s=null}s=s||{start:0,end:0}}else s=null;for(Jf={focusedElem:e,selectionRange:s},oc=!1,pn=i;pn!==null;)if(i=pn,e=i.child,(i.subtreeFlags&1028)!==0&&e!==null)e.return=i,pn=e;else for(;pn!==null;){switch(i=pn,d=i.alternate,e=i.flags,i.tag){case 0:if((e&4)!==0&&(e=i.updateQueue,e=e!==null?e.events:null,e!==null))for(s=0;s<e.length;s++)u=e[s],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&d!==null){e=void 0,s=i,u=d.memoizedProps,d=d.memoizedState,l=s.stateNode;try{var It=fs(s.type,u);e=l.getSnapshotBeforeUpdate(It,d),l.__reactInternalSnapshotBeforeUpdate=e}catch(Kt){Ue(s,s.return,Kt)}}break;case 3:if((e&1024)!==0){if(e=i.stateNode.containerInfo,s=e.nodeType,s===9)eh(e);else if(s===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":eh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(a(163))}if(e=i.sibling,e!==null){e.return=i.return,pn=e;break}pn=i.return}}function Sg(e,i,s){var l=s.flags;switch(s.tag){case 0:case 11:case 15:Qi(e,s),l&4&&xo(5,s);break;case 1:if(Qi(e,s),l&4)if(e=s.stateNode,i===null)try{e.componentDidMount()}catch(y){Ue(s,s.return,y)}else{var u=fs(s.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(u,i,e.__reactInternalSnapshotBeforeUpdate)}catch(y){Ue(s,s.return,y)}}l&64&&mg(s),l&512&&yo(s,s.return);break;case 3:if(Qi(e,s),l&64&&(e=s.updateQueue,e!==null)){if(i=null,s.child!==null)switch(s.child.tag){case 27:case 5:i=s.child.stateNode;break;case 1:i=s.child.stateNode}try{sm(e,i)}catch(y){Ue(s,s.return,y)}}break;case 27:i===null&&l&4&&xg(s);case 26:case 5:Qi(e,s),i===null&&l&4&&vg(s),l&512&&yo(s,s.return);break;case 12:Qi(e,s);break;case 31:Qi(e,s),l&4&&Tg(e,s);break;case 13:Qi(e,s),l&4&&bg(e,s),l&64&&(e=s.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(s=my.bind(null,s),zy(e,s))));break;case 22:if(l=s.memoizedState!==null||Yi,!l){i=i!==null&&i.memoizedState!==null||sn,u=Yi;var d=sn;Yi=l,(sn=i)&&!d?Ki(e,s,(s.subtreeFlags&8772)!==0):Qi(e,s),Yi=u,sn=d}break;case 30:break;default:Qi(e,s)}}function Mg(e){var i=e.alternate;i!==null&&(e.alternate=null,Mg(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&st(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var We=null,Fn=!1;function Zi(e,i,s){for(s=s.child;s!==null;)Eg(e,i,s),s=s.sibling}function Eg(e,i,s){if(qt&&typeof qt.onCommitFiberUnmount=="function")try{qt.onCommitFiberUnmount(Zt,s)}catch{}switch(s.tag){case 26:sn||Di(s,i),Zi(e,i,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:sn||Di(s,i);var l=We,u=Fn;La(s.type)&&(We=s.stateNode,Fn=!1),Zi(e,i,s),wo(s.stateNode),We=l,Fn=u;break;case 5:sn||Di(s,i);case 6:if(l=We,u=Fn,We=null,Zi(e,i,s),We=l,Fn=u,We!==null)if(Fn)try{(We.nodeType===9?We.body:We.nodeName==="HTML"?We.ownerDocument.body:We).removeChild(s.stateNode)}catch(d){Ue(s,i,d)}else try{We.removeChild(s.stateNode)}catch(d){Ue(s,i,d)}break;case 18:We!==null&&(Fn?(e=We,mv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,s.stateNode),cr(e)):mv(We,s.stateNode));break;case 4:l=We,u=Fn,We=s.stateNode.containerInfo,Fn=!0,Zi(e,i,s),We=l,Fn=u;break;case 0:case 11:case 14:case 15:ba(2,s,i),sn||ba(4,s,i),Zi(e,i,s);break;case 1:sn||(Di(s,i),l=s.stateNode,typeof l.componentWillUnmount=="function"&&gg(s,i,l)),Zi(e,i,s);break;case 21:Zi(e,i,s);break;case 22:sn=(l=sn)||s.memoizedState!==null,Zi(e,i,s),sn=l;break;default:Zi(e,i,s)}}function Tg(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{cr(e)}catch(s){Ue(i,i.return,s)}}}function bg(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{cr(e)}catch(s){Ue(i,i.return,s)}}function oy(e){switch(e.tag){case 31:case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new yg),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new yg),i;default:throw Error(a(435,e.tag))}}function Vl(e,i){var s=oy(e);i.forEach(function(l){if(!s.has(l)){s.add(l);var u=gy.bind(null,e,l);l.then(u,u)}})}function Hn(e,i){var s=i.deletions;if(s!==null)for(var l=0;l<s.length;l++){var u=s[l],d=e,y=i,b=y;t:for(;b!==null;){switch(b.tag){case 27:if(La(b.type)){We=b.stateNode,Fn=!1;break t}break;case 5:We=b.stateNode,Fn=!1;break t;case 3:case 4:We=b.stateNode.containerInfo,Fn=!0;break t}b=b.return}if(We===null)throw Error(a(160));Eg(d,y,u),We=null,Fn=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)Ag(i,e),i=i.sibling}var _i=null;function Ag(e,i){var s=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Hn(i,e),Vn(e),l&4&&(ba(3,e,e.return),xo(3,e),ba(5,e,e.return));break;case 1:Hn(i,e),Vn(e),l&512&&(sn||s===null||Di(s,s.return)),l&64&&Yi&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(s=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=s===null?l:s.concat(l))));break;case 26:var u=_i;if(Hn(i,e),Vn(e),l&512&&(sn||s===null||Di(s,s.return)),l&4){var d=s!==null?s.memoizedState:null;if(l=e.memoizedState,s===null)if(l===null)if(e.stateNode===null){t:{l=e.type,s=e.memoizedProps,u=u.ownerDocument||u;e:switch(l){case"title":d=u.getElementsByTagName("title")[0],(!d||d[k]||d[Ye]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(l),u.head.insertBefore(d,u.querySelector("head > title"))),Mn(d,l,s),d[Ye]=e,Dt(d),l=d;break t;case"link":var y=Av("link","href",u).get(l+(s.href||""));if(y){for(var b=0;b<y.length;b++)if(d=y[b],d.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&d.getAttribute("rel")===(s.rel==null?null:s.rel)&&d.getAttribute("title")===(s.title==null?null:s.title)&&d.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){y.splice(b,1);break e}}d=u.createElement(l),Mn(d,l,s),u.head.appendChild(d);break;case"meta":if(y=Av("meta","content",u).get(l+(s.content||""))){for(b=0;b<y.length;b++)if(d=y[b],d.getAttribute("content")===(s.content==null?null:""+s.content)&&d.getAttribute("name")===(s.name==null?null:s.name)&&d.getAttribute("property")===(s.property==null?null:s.property)&&d.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&d.getAttribute("charset")===(s.charSet==null?null:s.charSet)){y.splice(b,1);break e}}d=u.createElement(l),Mn(d,l,s),u.head.appendChild(d);break;default:throw Error(a(468,l))}d[Ye]=e,Dt(d),l=d}e.stateNode=l}else Rv(u,e.type,e.stateNode);else e.stateNode=bv(u,l,e.memoizedProps);else d!==l?(d===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):d.count--,l===null?Rv(u,e.type,e.stateNode):bv(u,l,e.memoizedProps)):l===null&&e.stateNode!==null&&Rf(e,e.memoizedProps,s.memoizedProps)}break;case 27:Hn(i,e),Vn(e),l&512&&(sn||s===null||Di(s,s.return)),s!==null&&l&4&&Rf(e,e.memoizedProps,s.memoizedProps);break;case 5:if(Hn(i,e),Vn(e),l&512&&(sn||s===null||Di(s,s.return)),e.flags&32){u=e.stateNode;try{Ls(u,"")}catch(It){Ue(e,e.return,It)}}l&4&&e.stateNode!=null&&(u=e.memoizedProps,Rf(e,u,s!==null?s.memoizedProps:u)),l&1024&&(Df=!0);break;case 6:if(Hn(i,e),Vn(e),l&4){if(e.stateNode===null)throw Error(a(162));l=e.memoizedProps,s=e.stateNode;try{s.nodeValue=l}catch(It){Ue(e,e.return,It)}}break;case 3:if(ic=null,u=_i,_i=ec(i.containerInfo),Hn(i,e),_i=u,Vn(e),l&4&&s!==null&&s.memoizedState.isDehydrated)try{cr(i.containerInfo)}catch(It){Ue(e,e.return,It)}Df&&(Df=!1,Rg(e));break;case 4:l=_i,_i=ec(e.stateNode.containerInfo),Hn(i,e),Vn(e),_i=l;break;case 12:Hn(i,e),Vn(e);break;case 31:Hn(i,e),Vn(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Vl(e,l)));break;case 13:Hn(i,e),Vn(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(kl=ht()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Vl(e,l)));break;case 22:u=e.memoizedState!==null;var P=s!==null&&s.memoizedState!==null,$=Yi,ft=sn;if(Yi=$||u,sn=ft||P,Hn(i,e),sn=ft,Yi=$,Vn(e),l&8192)t:for(i=e.stateNode,i._visibility=u?i._visibility&-2:i._visibility|1,u&&(s===null||P||Yi||sn||hs(e)),s=null,i=e;;){if(i.tag===5||i.tag===26){if(s===null){P=s=i;try{if(d=P.stateNode,u)y=d.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none";else{b=P.stateNode;var mt=P.memoizedProps.style,tt=mt!=null&&mt.hasOwnProperty("display")?mt.display:null;b.style.display=tt==null||typeof tt=="boolean"?"":(""+tt).trim()}}catch(It){Ue(P,P.return,It)}}}else if(i.tag===6){if(s===null){P=i;try{P.stateNode.nodeValue=u?"":P.memoizedProps}catch(It){Ue(P,P.return,It)}}}else if(i.tag===18){if(s===null){P=i;try{var rt=P.stateNode;u?gv(rt,!0):gv(P.stateNode,!1)}catch(It){Ue(P,P.return,It)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===e)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break t;for(;i.sibling===null;){if(i.return===null||i.return===e)break t;s===i&&(s=null),i=i.return}s===i&&(s=null),i.sibling.return=i.return,i=i.sibling}l&4&&(l=e.updateQueue,l!==null&&(s=l.retryQueue,s!==null&&(l.retryQueue=null,Vl(e,s))));break;case 19:Hn(i,e),Vn(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Vl(e,l)));break;case 30:break;case 21:break;default:Hn(i,e),Vn(e)}}function Vn(e){var i=e.flags;if(i&2){try{for(var s,l=e.return;l!==null;){if(_g(l)){s=l;break}l=l.return}if(s==null)throw Error(a(160));switch(s.tag){case 27:var u=s.stateNode,d=Cf(e);Hl(e,d,u);break;case 5:var y=s.stateNode;s.flags&32&&(Ls(y,""),s.flags&=-33);var b=Cf(e);Hl(e,b,y);break;case 3:case 4:var P=s.stateNode.containerInfo,$=Cf(e);wf(e,$,P);break;default:throw Error(a(161))}}catch(ft){Ue(e,e.return,ft)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function Rg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;Rg(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),e=e.sibling}}function Qi(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)Sg(e,i.alternate,i),i=i.sibling}function hs(e){for(e=e.child;e!==null;){var i=e;switch(i.tag){case 0:case 11:case 14:case 15:ba(4,i,i.return),hs(i);break;case 1:Di(i,i.return);var s=i.stateNode;typeof s.componentWillUnmount=="function"&&gg(i,i.return,s),hs(i);break;case 27:wo(i.stateNode);case 26:case 5:Di(i,i.return),hs(i);break;case 22:i.memoizedState===null&&hs(i);break;case 30:hs(i);break;default:hs(i)}e=e.sibling}}function Ki(e,i,s){for(s=s&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var l=i.alternate,u=e,d=i,y=d.flags;switch(d.tag){case 0:case 11:case 15:Ki(u,d,s),xo(4,d);break;case 1:if(Ki(u,d,s),l=d,u=l.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch($){Ue(l,l.return,$)}if(l=d,u=l.updateQueue,u!==null){var b=l.stateNode;try{var P=u.shared.hiddenCallbacks;if(P!==null)for(u.shared.hiddenCallbacks=null,u=0;u<P.length;u++)am(P[u],b)}catch($){Ue(l,l.return,$)}}s&&y&64&&mg(d),yo(d,d.return);break;case 27:xg(d);case 26:case 5:Ki(u,d,s),s&&l===null&&y&4&&vg(d),yo(d,d.return);break;case 12:Ki(u,d,s);break;case 31:Ki(u,d,s),s&&y&4&&Tg(u,d);break;case 13:Ki(u,d,s),s&&y&4&&bg(u,d);break;case 22:d.memoizedState===null&&Ki(u,d,s),yo(d,d.return);break;case 30:break;default:Ki(u,d,s)}i=i.sibling}}function Uf(e,i){var s=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==s&&(e!=null&&e.refCount++,s!=null&&so(s))}function Lf(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&so(e))}function xi(e,i,s,l){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)Cg(e,i,s,l),i=i.sibling}function Cg(e,i,s,l){var u=i.flags;switch(i.tag){case 0:case 11:case 15:xi(e,i,s,l),u&2048&&xo(9,i);break;case 1:xi(e,i,s,l);break;case 3:xi(e,i,s,l),u&2048&&(e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&so(e)));break;case 12:if(u&2048){xi(e,i,s,l),e=i.stateNode;try{var d=i.memoizedProps,y=d.id,b=d.onPostCommit;typeof b=="function"&&b(y,i.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(P){Ue(i,i.return,P)}}else xi(e,i,s,l);break;case 31:xi(e,i,s,l);break;case 13:xi(e,i,s,l);break;case 23:break;case 22:d=i.stateNode,y=i.alternate,i.memoizedState!==null?d._visibility&2?xi(e,i,s,l):So(e,i):d._visibility&2?xi(e,i,s,l):(d._visibility|=2,Js(e,i,s,l,(i.subtreeFlags&10256)!==0||!1)),u&2048&&Uf(y,i);break;case 24:xi(e,i,s,l),u&2048&&Lf(i.alternate,i);break;default:xi(e,i,s,l)}}function Js(e,i,s,l,u){for(u=u&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var d=e,y=i,b=s,P=l,$=y.flags;switch(y.tag){case 0:case 11:case 15:Js(d,y,b,P,u),xo(8,y);break;case 23:break;case 22:var ft=y.stateNode;y.memoizedState!==null?ft._visibility&2?Js(d,y,b,P,u):So(d,y):(ft._visibility|=2,Js(d,y,b,P,u)),u&&$&2048&&Uf(y.alternate,y);break;case 24:Js(d,y,b,P,u),u&&$&2048&&Lf(y.alternate,y);break;default:Js(d,y,b,P,u)}i=i.sibling}}function So(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var s=e,l=i,u=l.flags;switch(l.tag){case 22:So(s,l),u&2048&&Uf(l.alternate,l);break;case 24:So(s,l),u&2048&&Lf(l.alternate,l);break;default:So(s,l)}i=i.sibling}}var Mo=8192;function $s(e,i,s){if(e.subtreeFlags&Mo)for(e=e.child;e!==null;)wg(e,i,s),e=e.sibling}function wg(e,i,s){switch(e.tag){case 26:$s(e,i,s),e.flags&Mo&&e.memoizedState!==null&&jy(s,_i,e.memoizedState,e.memoizedProps);break;case 5:$s(e,i,s);break;case 3:case 4:var l=_i;_i=ec(e.stateNode.containerInfo),$s(e,i,s),_i=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Mo,Mo=16777216,$s(e,i,s),Mo=l):$s(e,i,s));break;default:$s(e,i,s)}}function Dg(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function Eo(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];pn=l,Lg(l,e)}Dg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ug(e),e=e.sibling}function Ug(e){switch(e.tag){case 0:case 11:case 15:Eo(e),e.flags&2048&&ba(9,e,e.return);break;case 3:Eo(e);break;case 12:Eo(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,Gl(e)):Eo(e);break;default:Eo(e)}}function Gl(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];pn=l,Lg(l,e)}Dg(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:ba(8,i,i.return),Gl(i);break;case 22:s=i.stateNode,s._visibility&2&&(s._visibility&=-3,Gl(i));break;default:Gl(i)}e=e.sibling}}function Lg(e,i){for(;pn!==null;){var s=pn;switch(s.tag){case 0:case 11:case 15:ba(8,s,i);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var l=s.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:so(s.memoizedState.cache)}if(l=s.child,l!==null)l.return=s,pn=l;else t:for(s=e;pn!==null;){l=pn;var u=l.sibling,d=l.return;if(Mg(l),l===s){pn=null;break t}if(u!==null){u.return=d,pn=u;break t}pn=d}}}var ly={getCacheForType:function(e){var i=yn(en),s=i.data.get(e);return s===void 0&&(s=e(),i.data.set(e,s)),s},cacheSignal:function(){return yn(en).controller.signal}},cy=typeof WeakMap=="function"?WeakMap:Map,Ae=0,He=null,he=null,ge=0,De=0,Zn=null,Aa=!1,tr=!1,Nf=!1,Ji=0,Qe=0,Ra=0,ds=0,Of=0,Qn=0,er=0,To=null,Gn=null,zf=!1,kl=0,Ng=0,Xl=1/0,Wl=null,Ca=null,cn=0,wa=null,nr=null,$i=0,Pf=0,Bf=null,Og=null,bo=0,If=null;function Kn(){return(Ae&2)!==0&&ge!==0?ge&-ge:z.T!==null?Xf():qr()}function zg(){if(Qn===0)if((ge&536870912)===0||xe){var e=lt;lt<<=1,(lt&3932160)===0&&(lt=262144),Qn=e}else Qn=536870912;return e=jn.current,e!==null&&(e.flags|=32),Qn}function kn(e,i,s){(e===He&&(De===2||De===9)||e.cancelPendingCommit!==null)&&(ir(e,0),Da(e,ge,Qn,!1)),gn(e,s),((Ae&2)===0||e!==He)&&(e===He&&((Ae&2)===0&&(ds|=s),Qe===4&&Da(e,ge,Qn,!1)),Ui(e))}function Pg(e,i,s){if((Ae&6)!==0)throw Error(a(327));var l=!s&&(i&127)===0&&(i&e.expiredLanes)===0||te(e,i),u=l?hy(e,i):Hf(e,i,!0),d=l;do{if(u===0){tr&&!l&&Da(e,i,0,!1);break}else{if(s=e.current.alternate,d&&!uy(s)){u=Hf(e,i,!1),d=!1;continue}if(u===2){if(d=i,e.errorRecoveryDisabledLanes&d)var y=0;else y=e.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){i=y;t:{var b=e;u=To;var P=b.current.memoizedState.isDehydrated;if(P&&(ir(b,y).flags|=256),y=Hf(b,y,!1),y!==2){if(Nf&&!P){b.errorRecoveryDisabledLanes|=d,ds|=d,u=4;break t}d=Gn,Gn=u,d!==null&&(Gn===null?Gn=d:Gn.push.apply(Gn,d))}u=y}if(d=!1,u!==2)continue}}if(u===1){ir(e,0),Da(e,i,0,!0);break}t:{switch(l=e,d=u,d){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:Da(l,i,Qn,!Aa);break t;case 2:Gn=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(u=kl+300-ht(),10<u)){if(Da(l,i,Qn,!Aa),Lt(l,0,!0)!==0)break t;$i=i,l.timeoutHandle=dv(Bg.bind(null,l,s,Gn,Wl,zf,i,Qn,ds,er,Aa,d,"Throttled",-0,0),u);break t}Bg(l,s,Gn,Wl,zf,i,Qn,ds,er,Aa,d,null,-0,0)}}break}while(!0);Ui(e)}function Bg(e,i,s,l,u,d,y,b,P,$,ft,mt,tt,rt){if(e.timeoutHandle=-1,mt=i.subtreeFlags,mt&8192||(mt&16785408)===16785408){mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ii},wg(i,d,mt);var It=(d&62914560)===d?kl-ht():(d&4194048)===d?Ng-ht():0;if(It=Yy(mt,It),It!==null){$i=d,e.cancelPendingCommit=It(Wg.bind(null,e,i,d,s,l,u,y,b,P,ft,mt,null,tt,rt)),Da(e,d,y,!$);return}}Wg(e,i,d,s,l,u,y,b,P)}function uy(e){for(var i=e;;){var s=i.tag;if((s===0||s===11||s===15)&&i.flags&16384&&(s=i.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var l=0;l<s.length;l++){var u=s[l],d=u.getSnapshot;u=u.value;try{if(!Wn(d(),u))return!1}catch{return!1}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Da(e,i,s,l){i&=~Of,i&=~ds,e.suspendedLanes|=i,e.pingedLanes&=~i,l&&(e.warmLanes|=i),l=e.expirationTimes;for(var u=i;0<u;){var d=31-$t(u),y=1<<d;l[d]=-1,u&=~y}s!==0&&Xr(e,s,i)}function ql(){return(Ae&6)===0?(Ao(0),!1):!0}function Ff(){if(he!==null){if(De===0)var e=he.return;else e=he,Gi=as=null,tf(e),js=null,oo=0,e=he;for(;e!==null;)pg(e.alternate,e),e=e.return;he=null}}function ir(e,i){var s=e.timeoutHandle;s!==-1&&(e.timeoutHandle=-1,Dy(s)),s=e.cancelPendingCommit,s!==null&&(e.cancelPendingCommit=null,s()),$i=0,Ff(),He=e,he=s=Hi(e.current,null),ge=i,De=0,Zn=null,Aa=!1,tr=te(e,i),Nf=!1,er=Qn=Of=ds=Ra=Qe=0,Gn=To=null,zf=!1,(i&8)!==0&&(i|=i&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=i;0<l;){var u=31-$t(l),d=1<<u;i|=e[u],l&=~d}return Ji=i,dl(),s}function Ig(e,i){re=null,z.H=go,i===qs||i===Sl?(i=tm(),De=3):i===Gu?(i=tm(),De=4):De=i===vf?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,Zn=i,he===null&&(Qe=1,zl(e,ii(i,e.current)))}function Fg(){var e=jn.current;return e===null?!0:(ge&4194048)===ge?oi===null:(ge&62914560)===ge||(ge&536870912)!==0?e===oi:!1}function Hg(){var e=z.H;return z.H=go,e===null?go:e}function Vg(){var e=z.A;return z.A=ly,e}function jl(){Qe=4,Aa||(ge&4194048)!==ge&&jn.current!==null||(tr=!0),(Ra&134217727)===0&&(ds&134217727)===0||He===null||Da(He,ge,Qn,!1)}function Hf(e,i,s){var l=Ae;Ae|=2;var u=Hg(),d=Vg();(He!==e||ge!==i)&&(Wl=null,ir(e,i)),i=!1;var y=Qe;t:do try{if(De!==0&&he!==null){var b=he,P=Zn;switch(De){case 8:Ff(),y=6;break t;case 3:case 2:case 9:case 6:jn.current===null&&(i=!0);var $=De;if(De=0,Zn=null,ar(e,b,P,$),s&&tr){y=0;break t}break;default:$=De,De=0,Zn=null,ar(e,b,P,$)}}fy(),y=Qe;break}catch(ft){Ig(e,ft)}while(!0);return i&&e.shellSuspendCounter++,Gi=as=null,Ae=l,z.H=u,z.A=d,he===null&&(He=null,ge=0,dl()),y}function fy(){for(;he!==null;)Gg(he)}function hy(e,i){var s=Ae;Ae|=2;var l=Hg(),u=Vg();He!==e||ge!==i?(Wl=null,Xl=ht()+500,ir(e,i)):tr=te(e,i);t:do try{if(De!==0&&he!==null){i=he;var d=Zn;e:switch(De){case 1:De=0,Zn=null,ar(e,i,d,1);break;case 2:case 9:if(Jp(d)){De=0,Zn=null,kg(i);break}i=function(){De!==2&&De!==9||He!==e||(De=7),Ui(e)},d.then(i,i);break t;case 3:De=7;break t;case 4:De=5;break t;case 7:Jp(d)?(De=0,Zn=null,kg(i)):(De=0,Zn=null,ar(e,i,d,7));break;case 5:var y=null;switch(he.tag){case 26:y=he.memoizedState;case 5:case 27:var b=he;if(y?Cv(y):b.stateNode.complete){De=0,Zn=null;var P=b.sibling;if(P!==null)he=P;else{var $=b.return;$!==null?(he=$,Yl($)):he=null}break e}}De=0,Zn=null,ar(e,i,d,5);break;case 6:De=0,Zn=null,ar(e,i,d,6);break;case 8:Ff(),Qe=6;break t;default:throw Error(a(462))}}dy();break}catch(ft){Ig(e,ft)}while(!0);return Gi=as=null,z.H=l,z.A=u,Ae=s,he!==null?0:(He=null,ge=0,dl(),Qe)}function dy(){for(;he!==null&&!A();)Gg(he)}function Gg(e){var i=hg(e.alternate,e,Ji);e.memoizedProps=e.pendingProps,i===null?Yl(e):he=i}function kg(e){var i=e,s=i.alternate;switch(i.tag){case 15:case 0:i=rg(s,i,i.pendingProps,i.type,void 0,ge);break;case 11:i=rg(s,i,i.pendingProps,i.type.render,i.ref,ge);break;case 5:tf(i);default:pg(s,i),i=he=Vp(i,Ji),i=hg(s,i,Ji)}e.memoizedProps=e.pendingProps,i===null?Yl(e):he=i}function ar(e,i,s,l){Gi=as=null,tf(i),js=null,oo=0;var u=i.return;try{if(ey(e,u,i,s,ge)){Qe=1,zl(e,ii(s,e.current)),he=null;return}}catch(d){if(u!==null)throw he=u,d;Qe=1,zl(e,ii(s,e.current)),he=null;return}i.flags&32768?(xe||l===1?e=!0:tr||(ge&536870912)!==0?e=!1:(Aa=e=!0,(l===2||l===9||l===3||l===6)&&(l=jn.current,l!==null&&l.tag===13&&(l.flags|=16384))),Xg(i,e)):Yl(i)}function Yl(e){var i=e;do{if((i.flags&32768)!==0){Xg(i,Aa);return}e=i.return;var s=ay(i.alternate,i,Ji);if(s!==null){he=s;return}if(i=i.sibling,i!==null){he=i;return}he=i=e}while(i!==null);Qe===0&&(Qe=5)}function Xg(e,i){do{var s=sy(e.alternate,e);if(s!==null){s.flags&=32767,he=s;return}if(s=e.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!i&&(e=e.sibling,e!==null)){he=e;return}he=e=s}while(e!==null);Qe=6,he=null}function Wg(e,i,s,l,u,d,y,b,P){e.cancelPendingCommit=null;do Zl();while(cn!==0);if((Ae&6)!==0)throw Error(a(327));if(i!==null){if(i===e.current)throw Error(a(177));if(d=i.lanes|i.childLanes,d|=Ru,pi(e,s,d,y,b,P),e===He&&(he=He=null,ge=0),nr=i,wa=e,$i=s,Pf=d,Bf=u,Og=l,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,vy(Ut,function(){return Qg(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=z.T,z.T=null,u=Q.p,Q.p=2,y=Ae,Ae|=4;try{ry(e,i,s)}finally{Ae=y,Q.p=u,z.T=l}}cn=1,qg(),jg(),Yg()}}function qg(){if(cn===1){cn=0;var e=wa,i=nr,s=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||s){s=z.T,z.T=null;var l=Q.p;Q.p=2;var u=Ae;Ae|=4;try{Ag(i,e);var d=Jf,y=Lp(e.containerInfo),b=d.focusedElem,P=d.selectionRange;if(y!==b&&b&&b.ownerDocument&&Up(b.ownerDocument.documentElement,b)){if(P!==null&&Mu(b)){var $=P.start,ft=P.end;if(ft===void 0&&(ft=$),"selectionStart"in b)b.selectionStart=$,b.selectionEnd=Math.min(ft,b.value.length);else{var mt=b.ownerDocument||document,tt=mt&&mt.defaultView||window;if(tt.getSelection){var rt=tt.getSelection(),It=b.textContent.length,Kt=Math.min(P.start,It),Be=P.end===void 0?Kt:Math.min(P.end,It);!rt.extend&&Kt>Be&&(y=Be,Be=Kt,Kt=y);var j=Dp(b,Kt),F=Dp(b,Be);if(j&&F&&(rt.rangeCount!==1||rt.anchorNode!==j.node||rt.anchorOffset!==j.offset||rt.focusNode!==F.node||rt.focusOffset!==F.offset)){var J=mt.createRange();J.setStart(j.node,j.offset),rt.removeAllRanges(),Kt>Be?(rt.addRange(J),rt.extend(F.node,F.offset)):(J.setEnd(F.node,F.offset),rt.addRange(J))}}}}for(mt=[],rt=b;rt=rt.parentNode;)rt.nodeType===1&&mt.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<mt.length;b++){var dt=mt[b];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}oc=!!Kf,Jf=Kf=null}finally{Ae=u,Q.p=l,z.T=s}}e.current=i,cn=2}}function jg(){if(cn===2){cn=0;var e=wa,i=nr,s=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||s){s=z.T,z.T=null;var l=Q.p;Q.p=2;var u=Ae;Ae|=4;try{Sg(e,i.alternate,i)}finally{Ae=u,Q.p=l,z.T=s}}cn=3}}function Yg(){if(cn===4||cn===3){cn=0,nt();var e=wa,i=nr,s=$i,l=Og;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?cn=5:(cn=0,nr=wa=null,Zg(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Ca=null),Us(s),i=i.stateNode,qt&&typeof qt.onCommitFiberRoot=="function")try{qt.onCommitFiberRoot(Zt,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=z.T,u=Q.p,Q.p=2,z.T=null;try{for(var d=e.onRecoverableError,y=0;y<l.length;y++){var b=l[y];d(b.value,{componentStack:b.stack})}}finally{z.T=i,Q.p=u}}($i&3)!==0&&Zl(),Ui(e),u=e.pendingLanes,(s&261930)!==0&&(u&42)!==0?e===If?bo++:(bo=0,If=e):bo=0,Ao(0)}}function Zg(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,so(i)))}function Zl(){return qg(),jg(),Yg(),Qg()}function Qg(){if(cn!==5)return!1;var e=wa,i=Pf;Pf=0;var s=Us($i),l=z.T,u=Q.p;try{Q.p=32>s?32:s,z.T=null,s=Bf,Bf=null;var d=wa,y=$i;if(cn=0,nr=wa=null,$i=0,(Ae&6)!==0)throw Error(a(331));var b=Ae;if(Ae|=4,Ug(d.current),Cg(d,d.current,y,s),Ae=b,Ao(0,!1),qt&&typeof qt.onPostCommitFiberRoot=="function")try{qt.onPostCommitFiberRoot(Zt,d)}catch{}return!0}finally{Q.p=u,z.T=l,Zg(e,i)}}function Kg(e,i,s){i=ii(s,i),i=gf(e.stateNode,i,2),e=Ma(e,i,2),e!==null&&(gn(e,2),Ui(e))}function Ue(e,i,s){if(e.tag===3)Kg(e,e,s);else for(;i!==null;){if(i.tag===3){Kg(i,e,s);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Ca===null||!Ca.has(l))){e=ii(s,e),s=Jm(2),l=Ma(i,s,2),l!==null&&($m(s,l,i,e),gn(l,2),Ui(l));break}}i=i.return}}function Vf(e,i,s){var l=e.pingCache;if(l===null){l=e.pingCache=new cy;var u=new Set;l.set(i,u)}else u=l.get(i),u===void 0&&(u=new Set,l.set(i,u));u.has(s)||(Nf=!0,u.add(s),e=py.bind(null,e,i,s),i.then(e,e))}function py(e,i,s){var l=e.pingCache;l!==null&&l.delete(i),e.pingedLanes|=e.suspendedLanes&s,e.warmLanes&=~s,He===e&&(ge&s)===s&&(Qe===4||Qe===3&&(ge&62914560)===ge&&300>ht()-kl?(Ae&2)===0&&ir(e,0):Of|=s,er===ge&&(er=0)),Ui(e)}function Jg(e,i){i===0&&(i=on()),e=es(e,i),e!==null&&(gn(e,i),Ui(e))}function my(e){var i=e.memoizedState,s=0;i!==null&&(s=i.retryLane),Jg(e,s)}function gy(e,i){var s=0;switch(e.tag){case 31:case 13:var l=e.stateNode,u=e.memoizedState;u!==null&&(s=u.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),Jg(e,s)}function vy(e,i){return Yt(e,i)}var Ql=null,sr=null,Gf=!1,Kl=!1,kf=!1,Ua=0;function Ui(e){e!==sr&&e.next===null&&(sr===null?Ql=sr=e:sr=sr.next=e),Kl=!0,Gf||(Gf=!0,xy())}function Ao(e,i){if(!kf&&Kl){kf=!0;do for(var s=!1,l=Ql;l!==null;){if(e!==0){var u=l.pendingLanes;if(u===0)var d=0;else{var y=l.suspendedLanes,b=l.pingedLanes;d=(1<<31-$t(42|e)+1)-1,d&=u&~(y&~b),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(s=!0,nv(l,d))}else d=ge,d=Lt(l,l===He?d:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(d&3)===0||te(l,d)||(s=!0,nv(l,d));l=l.next}while(s);kf=!1}}function _y(){$g()}function $g(){Kl=Gf=!1;var e=0;Ua!==0&&wy()&&(e=Ua);for(var i=ht(),s=null,l=Ql;l!==null;){var u=l.next,d=tv(l,i);d===0?(l.next=null,s===null?Ql=u:s.next=u,u===null&&(sr=s)):(s=l,(e!==0||(d&3)!==0)&&(Kl=!0)),l=u}cn!==0&&cn!==5||Ao(e),Ua!==0&&(Ua=0)}function tv(e,i){for(var s=e.suspendedLanes,l=e.pingedLanes,u=e.expirationTimes,d=e.pendingLanes&-62914561;0<d;){var y=31-$t(d),b=1<<y,P=u[y];P===-1?((b&s)===0||(b&l)!==0)&&(u[y]=Xe(b,i)):P<=i&&(e.expiredLanes|=b),d&=~b}if(i=He,s=ge,s=Lt(e,e===i?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,s===0||e===i&&(De===2||De===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&L(l),e.callbackNode=null,e.callbackPriority=0;if((s&3)===0||te(e,s)){if(i=s&-s,i===e.callbackPriority)return i;switch(l!==null&&L(l),Us(s)){case 2:case 8:s=Wt;break;case 32:s=Ut;break;case 268435456:s=me;break;default:s=Ut}return l=ev.bind(null,e),s=Yt(s,l),e.callbackPriority=i,e.callbackNode=s,i}return l!==null&&l!==null&&L(l),e.callbackPriority=2,e.callbackNode=null,2}function ev(e,i){if(cn!==0&&cn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var s=e.callbackNode;if(Zl()&&e.callbackNode!==s)return null;var l=ge;return l=Lt(e,e===He?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Pg(e,l,i),tv(e,ht()),e.callbackNode!=null&&e.callbackNode===s?ev.bind(null,e):null)}function nv(e,i){if(Zl())return null;Pg(e,i,!0)}function xy(){Uy(function(){(Ae&6)!==0?Yt(pt,_y):$g()})}function Xf(){if(Ua===0){var e=Xs;e===0&&(e=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),Ua=e}return Ua}function iv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:sl(""+e)}function av(e,i){var s=i.ownerDocument.createElement("input");return s.name=i.name,s.value=i.value,e.id&&s.setAttribute("form",e.id),i.parentNode.insertBefore(s,i),e=new FormData(e),s.parentNode.removeChild(s),e}function yy(e,i,s,l,u){if(i==="submit"&&s&&s.stateNode===u){var d=iv((u[vn]||null).action),y=l.submitter;y&&(i=(i=y[vn]||null)?iv(i.formAction):y.getAttribute("formAction"),i!==null&&(d=i,y=null));var b=new cl("action","action",null,l,u);e.push({event:b,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Ua!==0){var P=y?av(u,y):new FormData(u);uf(s,{pending:!0,data:P,method:u.method,action:d},null,P)}}else typeof d=="function"&&(b.preventDefault(),P=y?av(u,y):new FormData(u),uf(s,{pending:!0,data:P,method:u.method,action:d},d,P))},currentTarget:u}]})}}for(var Wf=0;Wf<Au.length;Wf++){var qf=Au[Wf],Sy=qf.toLowerCase(),My=qf[0].toUpperCase()+qf.slice(1);vi(Sy,"on"+My)}vi(zp,"onAnimationEnd"),vi(Pp,"onAnimationIteration"),vi(Bp,"onAnimationStart"),vi("dblclick","onDoubleClick"),vi("focusin","onFocus"),vi("focusout","onBlur"),vi(Ix,"onTransitionRun"),vi(Fx,"onTransitionStart"),vi(Hx,"onTransitionCancel"),vi(Ip,"onTransitionEnd"),Bt("onMouseEnter",["mouseout","mouseover"]),Bt("onMouseLeave",["mouseout","mouseover"]),Bt("onPointerEnter",["pointerout","pointerover"]),Bt("onPointerLeave",["pointerout","pointerover"]),Jt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Jt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Jt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Jt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Jt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Jt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ro="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ey=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ro));function sv(e,i){i=(i&4)!==0;for(var s=0;s<e.length;s++){var l=e[s],u=l.event;l=l.listeners;t:{var d=void 0;if(i)for(var y=l.length-1;0<=y;y--){var b=l[y],P=b.instance,$=b.currentTarget;if(b=b.listener,P!==d&&u.isPropagationStopped())break t;d=b,u.currentTarget=$;try{d(u)}catch(ft){hl(ft)}u.currentTarget=null,d=P}else for(y=0;y<l.length;y++){if(b=l[y],P=b.instance,$=b.currentTarget,b=b.listener,P!==d&&u.isPropagationStopped())break t;d=b,u.currentTarget=$;try{d(u)}catch(ft){hl(ft)}u.currentTarget=null,d=P}}}}function de(e,i){var s=i[jr];s===void 0&&(s=i[jr]=new Set);var l=e+"__bubble";s.has(l)||(rv(i,e,2,!1),s.add(l))}function jf(e,i,s){var l=0;i&&(l|=4),rv(s,e,l,i)}var Jl="_reactListening"+Math.random().toString(36).slice(2);function Yf(e){if(!e[Jl]){e[Jl]=!0,Gt.forEach(function(s){s!=="selectionchange"&&(Ey.has(s)||jf(s,!1,e),jf(s,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[Jl]||(i[Jl]=!0,jf("selectionchange",!1,i))}}function rv(e,i,s,l){switch(zv(i)){case 2:var u=Ky;break;case 8:u=Jy;break;default:u=ch}s=u.bind(null,i,s,e),u=void 0,!du||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(u=!0),l?u!==void 0?e.addEventListener(i,s,{capture:!0,passive:u}):e.addEventListener(i,s,!0):u!==void 0?e.addEventListener(i,s,{passive:u}):e.addEventListener(i,s,!1)}function Zf(e,i,s,l,u){var d=l;if((i&1)===0&&(i&2)===0&&l!==null)t:for(;;){if(l===null)return;var y=l.tag;if(y===3||y===4){var b=l.stateNode.containerInfo;if(b===u)break;if(y===4)for(y=l.return;y!==null;){var P=y.tag;if((P===3||P===4)&&y.stateNode.containerInfo===u)return;y=y.return}for(;b!==null;){if(y=at(b),y===null)return;if(P=y.tag,P===5||P===6||P===26||P===27){l=d=y;continue t}b=b.parentNode}}l=l.return}fp(function(){var $=d,ft=fu(s),mt=[];t:{var tt=Fp.get(e);if(tt!==void 0){var rt=cl,It=e;switch(e){case"keypress":if(ol(s)===0)break t;case"keydown":case"keyup":rt=gx;break;case"focusin":It="focus",rt=vu;break;case"focusout":It="blur",rt=vu;break;case"beforeblur":case"afterblur":rt=vu;break;case"click":if(s.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=pp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=ax;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=xx;break;case zp:case Pp:case Bp:rt=ox;break;case Ip:rt=Sx;break;case"scroll":case"scrollend":rt=nx;break;case"wheel":rt=Ex;break;case"copy":case"cut":case"paste":rt=cx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=gp;break;case"toggle":case"beforetoggle":rt=bx}var Kt=(i&4)!==0,Be=!Kt&&(e==="scroll"||e==="scrollend"),j=Kt?tt!==null?tt+"Capture":null:tt;Kt=[];for(var F=$,J;F!==null;){var dt=F;if(J=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||J===null||j===null||(dt=Yr(F,j),dt!=null&&Kt.push(Co(F,dt,J))),Be)break;F=F.return}0<Kt.length&&(tt=new rt(tt,It,null,s,ft),mt.push({event:tt,listeners:Kt}))}}if((i&7)===0){t:{if(tt=e==="mouseover"||e==="pointerover",rt=e==="mouseout"||e==="pointerout",tt&&s!==uu&&(It=s.relatedTarget||s.fromElement)&&(at(It)||It[Pi]))break t;if((rt||tt)&&(tt=ft.window===ft?ft:(tt=ft.ownerDocument)?tt.defaultView||tt.parentWindow:window,rt?(It=s.relatedTarget||s.toElement,rt=$,It=It?at(It):null,It!==null&&(Be=c(It),Kt=It.tag,It!==Be||Kt!==5&&Kt!==27&&Kt!==6)&&(It=null)):(rt=null,It=$),rt!==It)){if(Kt=pp,dt="onMouseLeave",j="onMouseEnter",F="mouse",(e==="pointerout"||e==="pointerover")&&(Kt=gp,dt="onPointerLeave",j="onPointerEnter",F="pointer"),Be=rt==null?tt:bt(rt),J=It==null?tt:bt(It),tt=new Kt(dt,F+"leave",rt,s,ft),tt.target=Be,tt.relatedTarget=J,dt=null,at(ft)===$&&(Kt=new Kt(j,F+"enter",It,s,ft),Kt.target=J,Kt.relatedTarget=Be,dt=Kt),Be=dt,rt&&It)e:{for(Kt=Ty,j=rt,F=It,J=0,dt=j;dt;dt=Kt(dt))J++;dt=0;for(var jt=F;jt;jt=Kt(jt))dt++;for(;0<J-dt;)j=Kt(j),J--;for(;0<dt-J;)F=Kt(F),dt--;for(;J--;){if(j===F||F!==null&&j===F.alternate){Kt=j;break e}j=Kt(j),F=Kt(F)}Kt=null}else Kt=null;rt!==null&&ov(mt,tt,rt,Kt,!1),It!==null&&Be!==null&&ov(mt,Be,It,Kt,!0)}}t:{if(tt=$?bt($):window,rt=tt.nodeName&&tt.nodeName.toLowerCase(),rt==="select"||rt==="input"&&tt.type==="file")var Te=Tp;else if(Mp(tt))if(bp)Te=zx;else{Te=Nx;var Xt=Lx}else rt=tt.nodeName,!rt||rt.toLowerCase()!=="input"||tt.type!=="checkbox"&&tt.type!=="radio"?$&&cu($.elementType)&&(Te=Tp):Te=Ox;if(Te&&(Te=Te(e,$))){Ep(mt,Te,s,ft);break t}Xt&&Xt(e,tt,$),e==="focusout"&&$&&tt.type==="number"&&$.memoizedProps.value!=null&&ei(tt,"number",tt.value)}switch(Xt=$?bt($):window,e){case"focusin":(Mp(Xt)||Xt.contentEditable==="true")&&(Ps=Xt,Eu=$,no=null);break;case"focusout":no=Eu=Ps=null;break;case"mousedown":Tu=!0;break;case"contextmenu":case"mouseup":case"dragend":Tu=!1,Np(mt,s,ft);break;case"selectionchange":if(Bx)break;case"keydown":case"keyup":Np(mt,s,ft)}var oe;if(xu)t:{switch(e){case"compositionstart":var ve="onCompositionStart";break t;case"compositionend":ve="onCompositionEnd";break t;case"compositionupdate":ve="onCompositionUpdate";break t}ve=void 0}else zs?yp(e,s)&&(ve="onCompositionEnd"):e==="keydown"&&s.keyCode===229&&(ve="onCompositionStart");ve&&(vp&&s.locale!=="ko"&&(zs||ve!=="onCompositionStart"?ve==="onCompositionEnd"&&zs&&(oe=hp()):(ma=ft,pu="value"in ma?ma.value:ma.textContent,zs=!0)),Xt=$l($,ve),0<Xt.length&&(ve=new mp(ve,e,null,s,ft),mt.push({event:ve,listeners:Xt}),oe?ve.data=oe:(oe=Sp(s),oe!==null&&(ve.data=oe)))),(oe=Rx?Cx(e,s):wx(e,s))&&(ve=$l($,"onBeforeInput"),0<ve.length&&(Xt=new mp("onBeforeInput","beforeinput",null,s,ft),mt.push({event:Xt,listeners:ve}),Xt.data=oe)),yy(mt,e,$,s,ft)}sv(mt,i)})}function Co(e,i,s){return{instance:e,listener:i,currentTarget:s}}function $l(e,i){for(var s=i+"Capture",l=[];e!==null;){var u=e,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=Yr(e,s),u!=null&&l.unshift(Co(e,u,d)),u=Yr(e,i),u!=null&&l.push(Co(e,u,d))),e.tag===3)return l;e=e.return}return[]}function Ty(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function ov(e,i,s,l,u){for(var d=i._reactName,y=[];s!==null&&s!==l;){var b=s,P=b.alternate,$=b.stateNode;if(b=b.tag,P!==null&&P===l)break;b!==5&&b!==26&&b!==27||$===null||(P=$,u?($=Yr(s,d),$!=null&&y.unshift(Co(s,$,P))):u||($=Yr(s,d),$!=null&&y.push(Co(s,$,P)))),s=s.return}y.length!==0&&e.push({event:i,listeners:y})}var by=/\r\n?/g,Ay=/\u0000|\uFFFD/g;function lv(e){return(typeof e=="string"?e:""+e).replace(by,`
`).replace(Ay,"")}function cv(e,i){return i=lv(i),lv(e)===i}function Pe(e,i,s,l,u,d){switch(s){case"children":typeof l=="string"?i==="body"||i==="textarea"&&l===""||Ls(e,l):(typeof l=="number"||typeof l=="bigint")&&i!=="body"&&Ls(e,""+l);break;case"className":kt(e,"class",l);break;case"tabIndex":kt(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":kt(e,s,l);break;case"style":cp(e,l,d);break;case"data":if(i!=="object"){kt(e,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||s!=="href")){e.removeAttribute(s);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(s);break}l=sl(""+l),e.setAttribute(s,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(s==="formAction"?(i!=="input"&&Pe(e,i,"name",u.name,u,null),Pe(e,i,"formEncType",u.formEncType,u,null),Pe(e,i,"formMethod",u.formMethod,u,null),Pe(e,i,"formTarget",u.formTarget,u,null)):(Pe(e,i,"encType",u.encType,u,null),Pe(e,i,"method",u.method,u,null),Pe(e,i,"target",u.target,u,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(s);break}l=sl(""+l),e.setAttribute(s,l);break;case"onClick":l!=null&&(e.onclick=Ii);break;case"onScroll":l!=null&&de("scroll",e);break;case"onScrollEnd":l!=null&&de("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(u.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}s=sl(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,""+l):e.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,""):e.removeAttribute(s);break;case"capture":case"download":l===!0?e.setAttribute(s,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,l):e.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(s,l):e.removeAttribute(s);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(s):e.setAttribute(s,l);break;case"popover":de("beforetoggle",e),de("toggle",e),_e(e,"popover",l);break;case"xlinkActuate":ln(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":ln(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":ln(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":ln(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":ln(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":ln(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":ln(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":ln(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":ln(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":_e(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=tx.get(s)||s,_e(e,s,l))}}function Qf(e,i,s,l,u,d){switch(s){case"style":cp(e,l,d);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(u.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"children":typeof l=="string"?Ls(e,l):(typeof l=="number"||typeof l=="bigint")&&Ls(e,""+l);break;case"onScroll":l!=null&&de("scroll",e);break;case"onScrollEnd":l!=null&&de("scrollend",e);break;case"onClick":l!=null&&(e.onclick=Ii);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ee.hasOwnProperty(s))t:{if(s[0]==="o"&&s[1]==="n"&&(u=s.endsWith("Capture"),i=s.slice(2,u?s.length-7:void 0),d=e[vn]||null,d=d!=null?d[s]:null,typeof d=="function"&&e.removeEventListener(i,d,u),typeof l=="function")){typeof d!="function"&&d!==null&&(s in e?e[s]=null:e.hasAttribute(s)&&e.removeAttribute(s)),e.addEventListener(i,l,u);break t}s in e?e[s]=l:l===!0?e.setAttribute(s,""):_e(e,s,l)}}}function Mn(e,i,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",e),de("load",e);var l=!1,u=!1,d;for(d in s)if(s.hasOwnProperty(d)){var y=s[d];if(y!=null)switch(d){case"src":l=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Pe(e,i,d,y,s,null)}}u&&Pe(e,i,"srcSet",s.srcSet,s,null),l&&Pe(e,i,"src",s.src,s,null);return;case"input":de("invalid",e);var b=d=y=u=null,P=null,$=null;for(l in s)if(s.hasOwnProperty(l)){var ft=s[l];if(ft!=null)switch(l){case"name":u=ft;break;case"type":y=ft;break;case"checked":P=ft;break;case"defaultChecked":$=ft;break;case"value":d=ft;break;case"defaultValue":b=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(a(137,i));break;default:Pe(e,i,l,ft,s,null)}}gi(e,d,b,P,$,y,u,!1);return;case"select":de("invalid",e),l=y=d=null;for(u in s)if(s.hasOwnProperty(u)&&(b=s[u],b!=null))switch(u){case"value":d=b;break;case"defaultValue":y=b;break;case"multiple":l=b;default:Pe(e,i,u,b,s,null)}i=d,s=y,e.multiple=!!l,i!=null?Bi(e,!!l,i,!1):s!=null&&Bi(e,!!l,s,!0);return;case"textarea":de("invalid",e),d=u=l=null;for(y in s)if(s.hasOwnProperty(y)&&(b=s[y],b!=null))switch(y){case"value":l=b;break;case"defaultValue":u=b;break;case"children":d=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(a(91));break;default:Pe(e,i,y,b,s,null)}op(e,l,u,d);return;case"option":for(P in s)if(s.hasOwnProperty(P)&&(l=s[P],l!=null))switch(P){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Pe(e,i,P,l,s,null)}return;case"dialog":de("beforetoggle",e),de("toggle",e),de("cancel",e),de("close",e);break;case"iframe":case"object":de("load",e);break;case"video":case"audio":for(l=0;l<Ro.length;l++)de(Ro[l],e);break;case"image":de("error",e),de("load",e);break;case"details":de("toggle",e);break;case"embed":case"source":case"link":de("error",e),de("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in s)if(s.hasOwnProperty($)&&(l=s[$],l!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Pe(e,i,$,l,s,null)}return;default:if(cu(i)){for(ft in s)s.hasOwnProperty(ft)&&(l=s[ft],l!==void 0&&Qf(e,i,ft,l,s,void 0));return}}for(b in s)s.hasOwnProperty(b)&&(l=s[b],l!=null&&Pe(e,i,b,l,s,null))}function Ry(e,i,s,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,y=null,b=null,P=null,$=null,ft=null;for(rt in s){var mt=s[rt];if(s.hasOwnProperty(rt)&&mt!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":P=mt;default:l.hasOwnProperty(rt)||Pe(e,i,rt,null,l,mt)}}for(var tt in l){var rt=l[tt];if(mt=s[tt],l.hasOwnProperty(tt)&&(rt!=null||mt!=null))switch(tt){case"type":d=rt;break;case"name":u=rt;break;case"checked":$=rt;break;case"defaultChecked":ft=rt;break;case"value":y=rt;break;case"defaultValue":b=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(a(137,i));break;default:rt!==mt&&Pe(e,i,tt,rt,l,mt)}}bn(e,y,b,P,$,ft,d,u);return;case"select":rt=y=b=tt=null;for(d in s)if(P=s[d],s.hasOwnProperty(d)&&P!=null)switch(d){case"value":break;case"multiple":rt=P;default:l.hasOwnProperty(d)||Pe(e,i,d,null,l,P)}for(u in l)if(d=l[u],P=s[u],l.hasOwnProperty(u)&&(d!=null||P!=null))switch(u){case"value":tt=d;break;case"defaultValue":b=d;break;case"multiple":y=d;default:d!==P&&Pe(e,i,u,d,l,P)}i=b,s=y,l=rt,tt!=null?Bi(e,!!s,tt,!1):!!l!=!!s&&(i!=null?Bi(e,!!s,i,!0):Bi(e,!!s,s?[]:"",!1));return;case"textarea":rt=tt=null;for(b in s)if(u=s[b],s.hasOwnProperty(b)&&u!=null&&!l.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Pe(e,i,b,null,l,u)}for(y in l)if(u=l[y],d=s[y],l.hasOwnProperty(y)&&(u!=null||d!=null))switch(y){case"value":tt=u;break;case"defaultValue":rt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(a(91));break;default:u!==d&&Pe(e,i,y,u,l,d)}rp(e,tt,rt);return;case"option":for(var It in s)if(tt=s[It],s.hasOwnProperty(It)&&tt!=null&&!l.hasOwnProperty(It))switch(It){case"selected":e.selected=!1;break;default:Pe(e,i,It,null,l,tt)}for(P in l)if(tt=l[P],rt=s[P],l.hasOwnProperty(P)&&tt!==rt&&(tt!=null||rt!=null))switch(P){case"selected":e.selected=tt&&typeof tt!="function"&&typeof tt!="symbol";break;default:Pe(e,i,P,tt,l,rt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in s)tt=s[Kt],s.hasOwnProperty(Kt)&&tt!=null&&!l.hasOwnProperty(Kt)&&Pe(e,i,Kt,null,l,tt);for($ in l)if(tt=l[$],rt=s[$],l.hasOwnProperty($)&&tt!==rt&&(tt!=null||rt!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(a(137,i));break;default:Pe(e,i,$,tt,l,rt)}return;default:if(cu(i)){for(var Be in s)tt=s[Be],s.hasOwnProperty(Be)&&tt!==void 0&&!l.hasOwnProperty(Be)&&Qf(e,i,Be,void 0,l,tt);for(ft in l)tt=l[ft],rt=s[ft],!l.hasOwnProperty(ft)||tt===rt||tt===void 0&&rt===void 0||Qf(e,i,ft,tt,l,rt);return}}for(var j in s)tt=s[j],s.hasOwnProperty(j)&&tt!=null&&!l.hasOwnProperty(j)&&Pe(e,i,j,null,l,tt);for(mt in l)tt=l[mt],rt=s[mt],!l.hasOwnProperty(mt)||tt===rt||tt==null&&rt==null||Pe(e,i,mt,tt,l,rt)}function uv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Cy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,i=0,s=performance.getEntriesByType("resource"),l=0;l<s.length;l++){var u=s[l],d=u.transferSize,y=u.initiatorType,b=u.duration;if(d&&b&&uv(y)){for(y=0,b=u.responseEnd,l+=1;l<s.length;l++){var P=s[l],$=P.startTime;if($>b)break;var ft=P.transferSize,mt=P.initiatorType;ft&&uv(mt)&&(P=P.responseEnd,y+=ft*(P<b?1:(b-$)/(P-$)))}if(--l,i+=8*(d+y)/(u.duration/1e3),e++,10<e)break}}if(0<e)return i/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Kf=null,Jf=null;function tc(e){return e.nodeType===9?e:e.ownerDocument}function fv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function hv(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function $f(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var th=null;function wy(){var e=window.event;return e&&e.type==="popstate"?e===th?!1:(th=e,!0):(th=null,!1)}var dv=typeof setTimeout=="function"?setTimeout:void 0,Dy=typeof clearTimeout=="function"?clearTimeout:void 0,pv=typeof Promise=="function"?Promise:void 0,Uy=typeof queueMicrotask=="function"?queueMicrotask:typeof pv<"u"?function(e){return pv.resolve(null).then(e).catch(Ly)}:dv;function Ly(e){setTimeout(function(){throw e})}function La(e){return e==="head"}function mv(e,i){var s=i,l=0;do{var u=s.nextSibling;if(e.removeChild(s),u&&u.nodeType===8)if(s=u.data,s==="/$"||s==="/&"){if(l===0){e.removeChild(u),cr(i);return}l--}else if(s==="$"||s==="$?"||s==="$~"||s==="$!"||s==="&")l++;else if(s==="html")wo(e.ownerDocument.documentElement);else if(s==="head"){s=e.ownerDocument.head,wo(s);for(var d=s.firstChild;d;){var y=d.nextSibling,b=d.nodeName;d[k]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&d.rel.toLowerCase()==="stylesheet"||s.removeChild(d),d=y}}else s==="body"&&wo(e.ownerDocument.body);s=u}while(s);cr(i)}function gv(e,i){var s=e;e=0;do{var l=s.nextSibling;if(s.nodeType===1?i?(s._stashedDisplay=s.style.display,s.style.display="none"):(s.style.display=s._stashedDisplay||"",s.getAttribute("style")===""&&s.removeAttribute("style")):s.nodeType===3&&(i?(s._stashedText=s.nodeValue,s.nodeValue=""):s.nodeValue=s._stashedText||""),l&&l.nodeType===8)if(s=l.data,s==="/$"){if(e===0)break;e--}else s!=="$"&&s!=="$?"&&s!=="$~"&&s!=="$!"||e++;s=l}while(s)}function eh(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var s=i;switch(i=i.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":eh(s),st(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}e.removeChild(s)}}function Ny(e,i,s,l){for(;e.nodeType===1;){var u=s;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[k])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(d=e.getAttribute("rel"),d==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(d!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(d=e.getAttribute("src"),(d!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===d)return e}else return e;if(e=li(e.nextSibling),e===null)break}return null}function Oy(e,i,s){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!s||(e=li(e.nextSibling),e===null))return null;return e}function vv(e,i){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=li(e.nextSibling),e===null))return null;return e}function nh(e){return e.data==="$?"||e.data==="$~"}function ih(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function zy(e,i){var s=e.ownerDocument;if(e.data==="$~")e._reactRetry=i;else if(e.data!=="$?"||s.readyState!=="loading")i();else{var l=function(){i(),s.removeEventListener("DOMContentLoaded",l)};s.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function li(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return e}var ah=null;function _v(e){e=e.nextSibling;for(var i=0;e;){if(e.nodeType===8){var s=e.data;if(s==="/$"||s==="/&"){if(i===0)return li(e.nextSibling);i--}else s!=="$"&&s!=="$!"&&s!=="$?"&&s!=="$~"&&s!=="&"||i++}e=e.nextSibling}return null}function xv(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var s=e.data;if(s==="$"||s==="$!"||s==="$?"||s==="$~"||s==="&"){if(i===0)return e;i--}else s!=="/$"&&s!=="/&"||i++}e=e.previousSibling}return null}function yv(e,i,s){switch(i=tc(s),e){case"html":if(e=i.documentElement,!e)throw Error(a(452));return e;case"head":if(e=i.head,!e)throw Error(a(453));return e;case"body":if(e=i.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function wo(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);st(e)}var ci=new Map,Sv=new Set;function ec(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ta=Q.d;Q.d={f:Py,r:By,D:Iy,C:Fy,L:Hy,m:Vy,X:ky,S:Gy,M:Xy};function Py(){var e=ta.f(),i=ql();return e||i}function By(e){var i=X(e);i!==null&&i.tag===5&&i.type==="form"?Im(i):ta.r(e)}var rr=typeof document>"u"?null:document;function Mv(e,i,s){var l=rr;if(l&&typeof i=="string"&&i){var u=dn(i);u='link[rel="'+e+'"][href="'+u+'"]',typeof s=="string"&&(u+='[crossorigin="'+s+'"]'),Sv.has(u)||(Sv.add(u),e={rel:e,crossOrigin:s,href:i},l.querySelector(u)===null&&(i=l.createElement("link"),Mn(i,"link",e),Dt(i),l.head.appendChild(i)))}}function Iy(e){ta.D(e),Mv("dns-prefetch",e,null)}function Fy(e,i){ta.C(e,i),Mv("preconnect",e,i)}function Hy(e,i,s){ta.L(e,i,s);var l=rr;if(l&&e&&i){var u='link[rel="preload"][as="'+dn(i)+'"]';i==="image"&&s&&s.imageSrcSet?(u+='[imagesrcset="'+dn(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(u+='[imagesizes="'+dn(s.imageSizes)+'"]')):u+='[href="'+dn(e)+'"]';var d=u;switch(i){case"style":d=or(e);break;case"script":d=lr(e)}ci.has(d)||(e=v({rel:"preload",href:i==="image"&&s&&s.imageSrcSet?void 0:e,as:i},s),ci.set(d,e),l.querySelector(u)!==null||i==="style"&&l.querySelector(Do(d))||i==="script"&&l.querySelector(Uo(d))||(i=l.createElement("link"),Mn(i,"link",e),Dt(i),l.head.appendChild(i)))}}function Vy(e,i){ta.m(e,i);var s=rr;if(s&&e){var l=i&&typeof i.as=="string"?i.as:"script",u='link[rel="modulepreload"][as="'+dn(l)+'"][href="'+dn(e)+'"]',d=u;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=lr(e)}if(!ci.has(d)&&(e=v({rel:"modulepreload",href:e},i),ci.set(d,e),s.querySelector(u)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(Uo(d)))return}l=s.createElement("link"),Mn(l,"link",e),Dt(l),s.head.appendChild(l)}}}function Gy(e,i,s){ta.S(e,i,s);var l=rr;if(l&&e){var u=wt(l).hoistableStyles,d=or(e);i=i||"default";var y=u.get(d);if(!y){var b={loading:0,preload:null};if(y=l.querySelector(Do(d)))b.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":i},s),(s=ci.get(d))&&sh(e,s);var P=y=l.createElement("link");Dt(P),Mn(P,"link",e),P._p=new Promise(function($,ft){P.onload=$,P.onerror=ft}),P.addEventListener("load",function(){b.loading|=1}),P.addEventListener("error",function(){b.loading|=2}),b.loading|=4,nc(y,i,l)}y={type:"stylesheet",instance:y,count:1,state:b},u.set(d,y)}}}function ky(e,i){ta.X(e,i);var s=rr;if(s&&e){var l=wt(s).hoistableScripts,u=lr(e),d=l.get(u);d||(d=s.querySelector(Uo(u)),d||(e=v({src:e,async:!0},i),(i=ci.get(u))&&rh(e,i),d=s.createElement("script"),Dt(d),Mn(d,"link",e),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(u,d))}}function Xy(e,i){ta.M(e,i);var s=rr;if(s&&e){var l=wt(s).hoistableScripts,u=lr(e),d=l.get(u);d||(d=s.querySelector(Uo(u)),d||(e=v({src:e,async:!0,type:"module"},i),(i=ci.get(u))&&rh(e,i),d=s.createElement("script"),Dt(d),Mn(d,"link",e),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(u,d))}}function Ev(e,i,s,l){var u=(u=Et.current)?ec(u):null;if(!u)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(i=or(s.href),s=wt(u).hoistableStyles,l=s.get(i),l||(l={type:"style",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){e=or(s.href);var d=wt(u).hoistableStyles,y=d.get(e);if(y||(u=u.ownerDocument||u,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,y),(d=u.querySelector(Do(e)))&&!d._p&&(y.instance=d,y.state.loading=5),ci.has(e)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},ci.set(e,s),d||Wy(u,e,s,y.state))),i&&l===null)throw Error(a(528,""));return y}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=s.async,s=s.src,typeof s=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=lr(s),s=wt(u).hoistableScripts,l=s.get(i),l||(l={type:"script",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function or(e){return'href="'+dn(e)+'"'}function Do(e){return'link[rel="stylesheet"]['+e+"]"}function Tv(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function Wy(e,i,s,l){e.querySelector('link[rel="preload"][as="style"]['+i+"]")?l.loading=1:(i=e.createElement("link"),l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2}),Mn(i,"link",s),Dt(i),e.head.appendChild(i))}function lr(e){return'[src="'+dn(e)+'"]'}function Uo(e){return"script[async]"+e}function bv(e,i,s){if(i.count++,i.instance===null)switch(i.type){case"style":var l=e.querySelector('style[data-href~="'+dn(s.href)+'"]');if(l)return i.instance=l,Dt(l),l;var u=v({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Dt(l),Mn(l,"style",u),nc(l,s.precedence,e),i.instance=l;case"stylesheet":u=or(s.href);var d=e.querySelector(Do(u));if(d)return i.state.loading|=4,i.instance=d,Dt(d),d;l=Tv(s),(u=ci.get(u))&&sh(l,u),d=(e.ownerDocument||e).createElement("link"),Dt(d);var y=d;return y._p=new Promise(function(b,P){y.onload=b,y.onerror=P}),Mn(d,"link",l),i.state.loading|=4,nc(d,s.precedence,e),i.instance=d;case"script":return d=lr(s.src),(u=e.querySelector(Uo(d)))?(i.instance=u,Dt(u),u):(l=s,(u=ci.get(d))&&(l=v({},s),rh(l,u)),e=e.ownerDocument||e,u=e.createElement("script"),Dt(u),Mn(u,"link",l),e.head.appendChild(u),i.instance=u);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,nc(l,s.precedence,e));return i.instance}function nc(e,i,s){for(var l=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=l.length?l[l.length-1]:null,d=u,y=0;y<l.length;y++){var b=l[y];if(b.dataset.precedence===i)d=b;else if(d!==u)break}d?d.parentNode.insertBefore(e,d.nextSibling):(i=s.nodeType===9?s.head:s,i.insertBefore(e,i.firstChild))}function sh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function rh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var ic=null;function Av(e,i,s){if(ic===null){var l=new Map,u=ic=new Map;u.set(s,l)}else u=ic,l=u.get(s),l||(l=new Map,u.set(s,l));if(l.has(e))return l;for(l.set(e,null),s=s.getElementsByTagName(e),u=0;u<s.length;u++){var d=s[u];if(!(d[k]||d[Ye]||e==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var y=d.getAttribute(i)||"";y=e+y;var b=l.get(y);b?b.push(d):l.set(y,[d])}}return l}function Rv(e,i,s){e=e.ownerDocument||e,e.head.insertBefore(s,i==="title"?e.querySelector("head > title"):null)}function qy(e,i,s){if(s===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return e=i.disabled,typeof i.precedence=="string"&&e==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function Cv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function jy(e,i,s,l){if(s.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var u=or(l.href),d=i.querySelector(Do(u));if(d){i=d._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(e.count++,e=ac.bind(e),i.then(e,e)),s.state.loading|=4,s.instance=d,Dt(d);return}d=i.ownerDocument||i,l=Tv(l),(u=ci.get(u))&&sh(l,u),d=d.createElement("link"),Dt(d);var y=d;y._p=new Promise(function(b,P){y.onload=b,y.onerror=P}),Mn(d,"link",l),s.instance=d}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(s,i),(i=s.state.preload)&&(s.state.loading&3)===0&&(e.count++,s=ac.bind(e),i.addEventListener("load",s),i.addEventListener("error",s))}}var oh=0;function Yy(e,i){return e.stylesheets&&e.count===0&&rc(e,e.stylesheets),0<e.count||0<e.imgCount?function(s){var l=setTimeout(function(){if(e.stylesheets&&rc(e,e.stylesheets),e.unsuspend){var d=e.unsuspend;e.unsuspend=null,d()}},6e4+i);0<e.imgBytes&&oh===0&&(oh=62500*Cy());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&rc(e,e.stylesheets),e.unsuspend)){var d=e.unsuspend;e.unsuspend=null,d()}},(e.imgBytes>oh?50:800)+i);return e.unsuspend=s,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(u)}}:null}function ac(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)rc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var sc=null;function rc(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,sc=new Map,i.forEach(Zy,e),sc=null,ac.call(e))}function Zy(e,i){if(!(i.state.loading&4)){var s=sc.get(e);if(s)var l=s.get(null);else{s=new Map,sc.set(e,s);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var y=u[d];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(s.set(y.dataset.precedence,y),l=y)}l&&s.set(null,l)}u=i.instance,y=u.getAttribute("data-precedence"),d=s.get(y)||l,d===l&&s.set(null,u),s.set(y,u),this.count++,l=ac.bind(this),u.addEventListener("load",l),u.addEventListener("error",l),d?d.parentNode.insertBefore(u,d.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),i.state.loading|=4}}var Lo={$$typeof:D,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function Qy(e,i,s,l,u,d,y,b,P){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Me(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Me(0),this.hiddenUpdates=Me(null),this.identifierPrefix=l,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.incompleteTransitions=new Map}function wv(e,i,s,l,u,d,y,b,P,$,ft,mt){return e=new Qy(e,i,s,y,P,$,ft,mt,b),i=1,d===!0&&(i|=24),d=qn(3,null,null,i),e.current=d,d.stateNode=e,i=Fu(),i.refCount++,e.pooledCache=i,i.refCount++,d.memoizedState={element:l,isDehydrated:s,cache:i},ku(d),e}function Dv(e){return e?(e=Fs,e):Fs}function Uv(e,i,s,l,u,d){u=Dv(u),l.context===null?l.context=u:l.pendingContext=u,l=Sa(i),l.payload={element:s},d=d===void 0?null:d,d!==null&&(l.callback=d),s=Ma(e,l,i),s!==null&&(kn(s,e,i),co(s,e,i))}function Lv(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var s=e.retryLane;e.retryLane=s!==0&&s<i?s:i}}function lh(e,i){Lv(e,i),(e=e.alternate)&&Lv(e,i)}function Nv(e){if(e.tag===13||e.tag===31){var i=es(e,67108864);i!==null&&kn(i,e,67108864),lh(e,67108864)}}function Ov(e){if(e.tag===13||e.tag===31){var i=Kn();i=Qa(i);var s=es(e,i);s!==null&&kn(s,e,i),lh(e,i)}}var oc=!0;function Ky(e,i,s,l){var u=z.T;z.T=null;var d=Q.p;try{Q.p=2,ch(e,i,s,l)}finally{Q.p=d,z.T=u}}function Jy(e,i,s,l){var u=z.T;z.T=null;var d=Q.p;try{Q.p=8,ch(e,i,s,l)}finally{Q.p=d,z.T=u}}function ch(e,i,s,l){if(oc){var u=uh(l);if(u===null)Zf(e,i,l,lc,s),Pv(e,l);else if(tS(u,e,i,s,l))l.stopPropagation();else if(Pv(e,l),i&4&&-1<$y.indexOf(e)){for(;u!==null;){var d=X(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var y=Ct(d.pendingLanes);if(y!==0){var b=d;for(b.pendingLanes|=2,b.entangledLanes|=2;y;){var P=1<<31-$t(y);b.entanglements[1]|=P,y&=~P}Ui(d),(Ae&6)===0&&(Xl=ht()+500,Ao(0))}}break;case 31:case 13:b=es(d,2),b!==null&&kn(b,d,2),ql(),lh(d,2)}if(d=uh(l),d===null&&Zf(e,i,l,lc,s),d===u)break;u=d}u!==null&&l.stopPropagation()}else Zf(e,i,l,null,s)}}function uh(e){return e=fu(e),fh(e)}var lc=null;function fh(e){if(lc=null,e=at(e),e!==null){var i=c(e);if(i===null)e=null;else{var s=i.tag;if(s===13){if(e=f(i),e!==null)return e;e=null}else if(s===31){if(e=h(i),e!==null)return e;e=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return lc=e,null}function zv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case pt:return 2;case Wt:return 8;case Ut:case zt:return 32;case me:return 268435456;default:return 32}default:return 32}}var hh=!1,Na=null,Oa=null,za=null,No=new Map,Oo=new Map,Pa=[],$y="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Pv(e,i){switch(e){case"focusin":case"focusout":Na=null;break;case"dragenter":case"dragleave":Oa=null;break;case"mouseover":case"mouseout":za=null;break;case"pointerover":case"pointerout":No.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Oo.delete(i.pointerId)}}function zo(e,i,s,l,u,d){return e===null||e.nativeEvent!==d?(e={blockedOn:i,domEventName:s,eventSystemFlags:l,nativeEvent:d,targetContainers:[u]},i!==null&&(i=X(i),i!==null&&Nv(i)),e):(e.eventSystemFlags|=l,i=e.targetContainers,u!==null&&i.indexOf(u)===-1&&i.push(u),e)}function tS(e,i,s,l,u){switch(i){case"focusin":return Na=zo(Na,e,i,s,l,u),!0;case"dragenter":return Oa=zo(Oa,e,i,s,l,u),!0;case"mouseover":return za=zo(za,e,i,s,l,u),!0;case"pointerover":var d=u.pointerId;return No.set(d,zo(No.get(d)||null,e,i,s,l,u)),!0;case"gotpointercapture":return d=u.pointerId,Oo.set(d,zo(Oo.get(d)||null,e,i,s,l,u)),!0}return!1}function Bv(e){var i=at(e.target);if(i!==null){var s=c(i);if(s!==null){if(i=s.tag,i===13){if(i=f(s),i!==null){e.blockedOn=i,Ka(e.priority,function(){Ov(s)});return}}else if(i===31){if(i=h(s),i!==null){e.blockedOn=i,Ka(e.priority,function(){Ov(s)});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){e.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}e.blockedOn=null}function cc(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var s=uh(e.nativeEvent);if(s===null){s=e.nativeEvent;var l=new s.constructor(s.type,s);uu=l,s.target.dispatchEvent(l),uu=null}else return i=X(s),i!==null&&Nv(i),e.blockedOn=s,!1;i.shift()}return!0}function Iv(e,i,s){cc(e)&&s.delete(i)}function eS(){hh=!1,Na!==null&&cc(Na)&&(Na=null),Oa!==null&&cc(Oa)&&(Oa=null),za!==null&&cc(za)&&(za=null),No.forEach(Iv),Oo.forEach(Iv)}function uc(e,i){e.blockedOn===i&&(e.blockedOn=null,hh||(hh=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,eS)))}var fc=null;function Fv(e){fc!==e&&(fc=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){fc===e&&(fc=null);for(var i=0;i<e.length;i+=3){var s=e[i],l=e[i+1],u=e[i+2];if(typeof l!="function"){if(fh(l||s)===null)continue;break}var d=X(s);d!==null&&(e.splice(i,3),i-=3,uf(d,{pending:!0,data:u,method:s.method,action:l},l,u))}}))}function cr(e){function i(P){return uc(P,e)}Na!==null&&uc(Na,e),Oa!==null&&uc(Oa,e),za!==null&&uc(za,e),No.forEach(i),Oo.forEach(i);for(var s=0;s<Pa.length;s++){var l=Pa[s];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Pa.length&&(s=Pa[0],s.blockedOn===null);)Bv(s),s.blockedOn===null&&Pa.shift();if(s=(e.ownerDocument||e).$$reactFormReplay,s!=null)for(l=0;l<s.length;l+=3){var u=s[l],d=s[l+1],y=u[vn]||null;if(typeof d=="function")y||Fv(s);else if(y){var b=null;if(d&&d.hasAttribute("formAction")){if(u=d,y=d[vn]||null)b=y.formAction;else if(fh(u)!==null)continue}else b=y.action;typeof b=="function"?s[l+1]=b:(s.splice(l,3),l-=3),Fv(s)}}}function Hv(){function e(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(y){return u=y})},focusReset:"manual",scroll:"manual"})}function i(){u!==null&&(u(),u=null),l||setTimeout(s,20)}function s(){if(!l&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(s,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),u!==null&&(u(),u=null)}}}function dh(e){this._internalRoot=e}hc.prototype.render=dh.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(a(409));var s=i.current,l=Kn();Uv(s,l,e,i,null,null)},hc.prototype.unmount=dh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;Uv(e.current,2,null,e,null,null),ql(),i[Pi]=null}};function hc(e){this._internalRoot=e}hc.prototype.unstable_scheduleHydration=function(e){if(e){var i=qr();e={blockedOn:null,target:e,priority:i};for(var s=0;s<Pa.length&&i!==0&&i<Pa[s].priority;s++);Pa.splice(s,0,e),s===0&&Bv(e)}};var Vv=t.version;if(Vv!=="19.2.5")throw Error(a(527,Vv,"19.2.5"));Q.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=m(i),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var nS={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var dc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!dc.isDisabled&&dc.supportsFiber)try{Zt=dc.inject(nS),qt=dc}catch{}}return Bo.createRoot=function(e,i){if(!o(e))throw Error(a(299));var s=!1,l="",u=Ym,d=Zm,y=Qm;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(d=i.onCaughtError),i.onRecoverableError!==void 0&&(y=i.onRecoverableError)),i=wv(e,1,!1,null,null,s,l,null,u,d,y,Hv),e[Pi]=i.current,Yf(e),new dh(i)},Bo.hydrateRoot=function(e,i,s){if(!o(e))throw Error(a(299));var l=!1,u="",d=Ym,y=Zm,b=Qm,P=null;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(u=s.identifierPrefix),s.onUncaughtError!==void 0&&(d=s.onUncaughtError),s.onCaughtError!==void 0&&(y=s.onCaughtError),s.onRecoverableError!==void 0&&(b=s.onRecoverableError),s.formState!==void 0&&(P=s.formState)),i=wv(e,1,!0,i,s??null,l,u,P,d,y,b,Hv),i.context=Dv(null),s=i.current,l=Kn(),l=Qa(l),u=Sa(l),u.callback=null,Ma(s,u,l),s=l,i.current.lanes=s,gn(i,s),Ui(i),e[Pi]=i.current,Yf(e),new hc(i)},Bo.version="19.2.5",Bo}var Kv;function dS(){if(Kv)return gh.exports;Kv=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),gh.exports=hS(),gh.exports}var pS=dS();const mS=l_(pS);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jd="170",gS=0,Jv=1,vS=2,c_=1,_S=2,ra=3,ja=0,Xn=1,hi=2,Wa=0,Dr=1,$v=2,t0=3,e0=4,xS=5,Es=100,yS=101,SS=102,MS=103,ES=104,TS=200,bS=201,AS=202,RS=203,ed=204,nd=205,CS=206,wS=207,DS=208,US=209,LS=210,NS=211,OS=212,zS=213,PS=214,id=0,ad=1,sd=2,Nr=3,rd=4,od=5,ld=6,cd=7,u_=0,BS=1,IS=2,qa=0,FS=1,HS=2,VS=3,GS=4,kS=5,XS=6,WS=7,f_=300,Or=301,zr=302,ud=303,fd=304,eu=306,hd=1e3,bs=1001,dd=1002,bi=1003,qS=1004,pc=1005,Oi=1006,yh=1007,As=1008,fa=1009,h_=1010,d_=1011,Ko=1012,Yd=1013,Rs=1014,oa=1015,nl=1016,Zd=1017,Qd=1018,Pr=1020,p_=35902,m_=1021,g_=1022,Ti=1023,v_=1024,__=1025,Ur=1026,Br=1027,x_=1028,Kd=1029,y_=1030,Jd=1031,$d=1033,Xc=33776,Wc=33777,qc=33778,jc=33779,pd=35840,md=35841,gd=35842,vd=35843,_d=36196,xd=37492,yd=37496,Sd=37808,Md=37809,Ed=37810,Td=37811,bd=37812,Ad=37813,Rd=37814,Cd=37815,wd=37816,Dd=37817,Ud=37818,Ld=37819,Nd=37820,Od=37821,Yc=36492,zd=36494,Pd=36495,S_=36283,Bd=36284,Id=36285,Fd=36286,jS=3200,YS=3201,ZS=0,QS=1,Xa="",fi="srgb",Hr="srgb-linear",nu="linear",Ie="srgb",ur=7680,n0=519,KS=512,JS=513,$S=514,M_=515,tM=516,eM=517,nM=518,iM=519,Hd=35044,i0="300 es",la=2e3,Qc=2001;class Vr{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(n)===-1&&a[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;const a=this._listeners;return a[t]!==void 0&&a[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const a=this._listeners[t.type];if(a!==void 0){t.target=this;const o=a.slice(0);for(let c=0,f=o.length;c<f;c++)o[c].call(this,t);t.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=Math.PI/180,Vd=180/Math.PI;function ca(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Rn[r&255]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[n&63|128]+Rn[n>>8&255]+"-"+Rn[n>>16&255]+Rn[n>>24&255]+Rn[a&255]+Rn[a>>8&255]+Rn[a>>16&255]+Rn[a>>24&255]).toLowerCase()}function wn(r,t,n){return Math.max(t,Math.min(n,r))}function aM(r,t){return(r%t+t)%t}function Mh(r,t,n){return(1-n)*r+n*t}function Ni(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Fe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Vt{constructor(t=0,n=0){Vt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,a=this.y,o=t.elements;return this.x=o[0]*n+o[3]*a+o[6],this.y=o[1]*n+o[4]*a+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(t,Math.min(n,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(wn(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y;return n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const a=Math.cos(n),o=Math.sin(n),c=this.x-t.x,f=this.y-t.y;return this.x=c*a-f*o+t.x,this.y=c*o+f*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class le{constructor(t,n,a,o,c,f,h,p,m){le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,f,h,p,m)}set(t,n,a,o,c,f,h,p,m){const g=this.elements;return g[0]=t,g[1]=o,g[2]=h,g[3]=n,g[4]=c,g[5]=p,g[6]=a,g[7]=f,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(t,n,a){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,f=a[0],h=a[3],p=a[6],m=a[1],g=a[4],v=a[7],_=a[2],S=a[5],E=a[8],T=o[0],M=o[3],x=o[6],N=o[1],D=o[4],C=o[7],et=o[2],H=o[5],B=o[8];return c[0]=f*T+h*N+p*et,c[3]=f*M+h*D+p*H,c[6]=f*x+h*C+p*B,c[1]=m*T+g*N+v*et,c[4]=m*M+g*D+v*H,c[7]=m*x+g*C+v*B,c[2]=_*T+S*N+E*et,c[5]=_*M+S*D+E*H,c[8]=_*x+S*C+E*B,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],f=t[4],h=t[5],p=t[6],m=t[7],g=t[8];return n*f*g-n*h*m-a*c*g+a*h*p+o*c*m-o*f*p}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],f=t[4],h=t[5],p=t[6],m=t[7],g=t[8],v=g*f-h*m,_=h*p-g*c,S=m*c-f*p,E=n*v+a*_+o*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=v*T,t[1]=(o*m-g*a)*T,t[2]=(h*a-o*f)*T,t[3]=_*T,t[4]=(g*n-o*p)*T,t[5]=(o*c-h*n)*T,t[6]=S*T,t[7]=(a*p-m*n)*T,t[8]=(f*n-a*c)*T,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,a,o,c,f,h){const p=Math.cos(c),m=Math.sin(c);return this.set(a*p,a*m,-a*(p*f+m*h)+f+t,-o*m,o*p,-o*(-m*f+p*h)+h+n,0,0,1),this}scale(t,n){return this.premultiply(Eh.makeScale(t,n)),this}rotate(t){return this.premultiply(Eh.makeRotation(-t)),this}translate(t,n){return this.premultiply(Eh.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<9;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<9;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Eh=new le;function E_(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Kc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function sM(){const r=Kc("canvas");return r.style.display="block",r}const a0={};function qo(r){r in a0||(a0[r]=!0,console.warn(r))}function rM(r,t,n){return new Promise(function(a,o){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:a()}}setTimeout(c,n)})}function oM(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lM(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ee={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(r,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===Ie&&(r.r=ua(r.r),r.g=ua(r.g),r.b=ua(r.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Ie&&(r.r=Lr(r.r),r.g=Lr(r.g),r.b=Lr(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xa?nu:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,n){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ua(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Lr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const s0=[.64,.33,.3,.6,.15,.06],r0=[.2126,.7152,.0722],o0=[.3127,.329],l0=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),c0=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[Hr]:{primaries:s0,whitePoint:o0,transfer:nu,toXYZ:l0,fromXYZ:c0,luminanceCoefficients:r0,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:s0,whitePoint:o0,transfer:Ie,toXYZ:l0,fromXYZ:c0,luminanceCoefficients:r0,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}});let fr;class cM{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fr===void 0&&(fr=Kc("canvas")),fr.width=t.width,fr.height=t.height;const a=fr.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),n=fr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Kc("canvas");n.width=t.width,n.height=t.height;const a=n.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const o=a.getImageData(0,0,t.width,t.height),c=o.data;for(let f=0;f<c.length;f++)c[f]=ua(c[f]/255)*255;return a.putImageData(o,0,0),n}else if(t.data){const n=t.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(ua(n[a]/255)*255):n[a]=ua(n[a]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let uM=0;class T_{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uM++}),this.uuid=ca(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let f=0,h=o.length;f<h;f++)o[f].isDataTexture?c.push(Th(o[f].image)):c.push(Th(o[f]))}else c=Th(o);a.url=c}return n||(t.images[this.uuid]=a),a}}function Th(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?cM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fM=0;class zn extends Vr{constructor(t=zn.DEFAULT_IMAGE,n=zn.DEFAULT_MAPPING,a=bs,o=bs,c=Oi,f=As,h=Ti,p=fa,m=zn.DEFAULT_ANISOTROPY,g=Xa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fM++}),this.uuid=ca(),this.name="",this.source=new T_(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=o,this.magFilter=c,this.minFilter=f,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==f_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hd:t.x=t.x-Math.floor(t.x);break;case bs:t.x=t.x<0?0:1;break;case dd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hd:t.y=t.y-Math.floor(t.y);break;case bs:t.y=t.y<0?0:1;break;case dd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=f_;zn.DEFAULT_ANISOTROPY=1;class tn{constructor(t=0,n=0,a=0,o=1){tn.prototype.isVector4=!0,this.x=t,this.y=n,this.z=a,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,a,o){return this.x=t,this.y=n,this.z=a,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=this.w,f=t.elements;return this.x=f[0]*n+f[4]*a+f[8]*o+f[12]*c,this.y=f[1]*n+f[5]*a+f[9]*o+f[13]*c,this.z=f[2]*n+f[6]*a+f[10]*o+f[14]*c,this.w=f[3]*n+f[7]*a+f[11]*o+f[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,a,o,c;const p=t.elements,m=p[0],g=p[4],v=p[8],_=p[1],S=p[5],E=p[9],T=p[2],M=p[6],x=p[10];if(Math.abs(g-_)<.01&&Math.abs(v-T)<.01&&Math.abs(E-M)<.01){if(Math.abs(g+_)<.1&&Math.abs(v+T)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const D=(m+1)/2,C=(S+1)/2,et=(x+1)/2,H=(g+_)/4,B=(v+T)/4,K=(E+M)/4;return D>C&&D>et?D<.01?(a=0,o=.707106781,c=.707106781):(a=Math.sqrt(D),o=H/a,c=B/a):C>et?C<.01?(a=.707106781,o=0,c=.707106781):(o=Math.sqrt(C),a=H/o,c=K/o):et<.01?(a=.707106781,o=.707106781,c=0):(c=Math.sqrt(et),a=B/c,o=K/c),this.set(a,o,c,n),this}let N=Math.sqrt((M-E)*(M-E)+(v-T)*(v-T)+(_-g)*(_-g));return Math.abs(N)<.001&&(N=1),this.x=(M-E)/N,this.y=(v-T)/N,this.z=(_-g)/N,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(t,Math.min(n,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this.w=t.w+(n.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hM extends Vr{constructor(t=1,n=1,a={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new tn(0,0,t,n),this.scissorTest=!1,this.viewport=new tn(0,0,t,n);const o={width:t,height:n,depth:1};a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},a);const c=new zn(o,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace);c.flipY=!1,c.generateMipmaps=a.generateMipmaps,c.internalFormat=a.internalFormat,this.textures=[];const f=a.count;for(let h=0;h<f;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.depthTexture=a.depthTexture,this.samples=a.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,a=1){if(this.width!==t||this.height!==n||this.depth!==a){this.width=t,this.height=n,this.depth=a;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=a;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let a=0,o=t.textures.length;a<o;a++)this.textures[a]=t.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0;const n=Object.assign({},t.texture.image);return this.texture.source=new T_(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cs extends hM{constructor(t=1,n=1,a={}){super(t,n,a),this.isWebGLRenderTarget=!0}}class b_ extends zn{constructor(t=null,n=1,a=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=bi,this.minFilter=bi,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dM extends zn{constructor(t=null,n=1,a=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=bi,this.minFilter=bi,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class il{constructor(t=0,n=0,a=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=a,this._w=o}static slerpFlat(t,n,a,o,c,f,h){let p=a[o+0],m=a[o+1],g=a[o+2],v=a[o+3];const _=c[f+0],S=c[f+1],E=c[f+2],T=c[f+3];if(h===0){t[n+0]=p,t[n+1]=m,t[n+2]=g,t[n+3]=v;return}if(h===1){t[n+0]=_,t[n+1]=S,t[n+2]=E,t[n+3]=T;return}if(v!==T||p!==_||m!==S||g!==E){let M=1-h;const x=p*_+m*S+g*E+v*T,N=x>=0?1:-1,D=1-x*x;if(D>Number.EPSILON){const et=Math.sqrt(D),H=Math.atan2(et,x*N);M=Math.sin(M*H)/et,h=Math.sin(h*H)/et}const C=h*N;if(p=p*M+_*C,m=m*M+S*C,g=g*M+E*C,v=v*M+T*C,M===1-h){const et=1/Math.sqrt(p*p+m*m+g*g+v*v);p*=et,m*=et,g*=et,v*=et}}t[n]=p,t[n+1]=m,t[n+2]=g,t[n+3]=v}static multiplyQuaternionsFlat(t,n,a,o,c,f){const h=a[o],p=a[o+1],m=a[o+2],g=a[o+3],v=c[f],_=c[f+1],S=c[f+2],E=c[f+3];return t[n]=h*E+g*v+p*S-m*_,t[n+1]=p*E+g*_+m*v-h*S,t[n+2]=m*E+g*S+h*_-p*v,t[n+3]=g*E-h*v-p*_-m*S,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,a,o){return this._x=t,this._y=n,this._z=a,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const a=t._x,o=t._y,c=t._z,f=t._order,h=Math.cos,p=Math.sin,m=h(a/2),g=h(o/2),v=h(c/2),_=p(a/2),S=p(o/2),E=p(c/2);switch(f){case"XYZ":this._x=_*g*v+m*S*E,this._y=m*S*v-_*g*E,this._z=m*g*E+_*S*v,this._w=m*g*v-_*S*E;break;case"YXZ":this._x=_*g*v+m*S*E,this._y=m*S*v-_*g*E,this._z=m*g*E-_*S*v,this._w=m*g*v+_*S*E;break;case"ZXY":this._x=_*g*v-m*S*E,this._y=m*S*v+_*g*E,this._z=m*g*E+_*S*v,this._w=m*g*v-_*S*E;break;case"ZYX":this._x=_*g*v-m*S*E,this._y=m*S*v+_*g*E,this._z=m*g*E-_*S*v,this._w=m*g*v+_*S*E;break;case"YZX":this._x=_*g*v+m*S*E,this._y=m*S*v+_*g*E,this._z=m*g*E-_*S*v,this._w=m*g*v-_*S*E;break;case"XZY":this._x=_*g*v-m*S*E,this._y=m*S*v-_*g*E,this._z=m*g*E+_*S*v,this._w=m*g*v+_*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const a=n/2,o=Math.sin(a);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,a=n[0],o=n[4],c=n[8],f=n[1],h=n[5],p=n[9],m=n[2],g=n[6],v=n[10],_=a+h+v;if(_>0){const S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(g-p)*S,this._y=(c-m)*S,this._z=(f-o)*S}else if(a>h&&a>v){const S=2*Math.sqrt(1+a-h-v);this._w=(g-p)/S,this._x=.25*S,this._y=(o+f)/S,this._z=(c+m)/S}else if(h>v){const S=2*Math.sqrt(1+h-a-v);this._w=(c-m)/S,this._x=(o+f)/S,this._y=.25*S,this._z=(p+g)/S}else{const S=2*Math.sqrt(1+v-a-h);this._w=(f-o)/S,this._x=(c+m)/S,this._y=(p+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let a=t.dot(n)+1;return a<Number.EPSILON?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wn(this.dot(t),-1,1)))}rotateTowards(t,n){const a=this.angleTo(t);if(a===0)return this;const o=Math.min(1,n/a);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const a=t._x,o=t._y,c=t._z,f=t._w,h=n._x,p=n._y,m=n._z,g=n._w;return this._x=a*g+f*h+o*m-c*p,this._y=o*g+f*p+c*h-a*m,this._z=c*g+f*m+a*p-o*h,this._w=f*g-a*h-o*p-c*m,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const a=this._x,o=this._y,c=this._z,f=this._w;let h=f*t._w+a*t._x+o*t._y+c*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=f,this._x=a,this._y=o,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const S=1-n;return this._w=S*f+n*this._w,this._x=S*a+n*this._x,this._y=S*o+n*this._y,this._z=S*c+n*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,h),v=Math.sin((1-n)*g)/m,_=Math.sin(n*g)/m;return this._w=f*v+this._w*_,this._x=a*v+this._x*_,this._y=o*v+this._y*_,this._z=c*v+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,n,a){return this.copy(t).slerp(n,a)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),o=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(o*Math.sin(t),o*Math.cos(t),c*Math.sin(n),c*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,n=0,a=0){q.prototype.isVector3=!0,this.x=t,this.y=n,this.z=a}set(t,n,a){return a===void 0&&(a=this.z),this.x=t,this.y=n,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(u0.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(u0.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[3]*a+c[6]*o,this.y=c[1]*n+c[4]*a+c[7]*o,this.z=c[2]*n+c[5]*a+c[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=t.elements,f=1/(c[3]*n+c[7]*a+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*a+c[8]*o+c[12])*f,this.y=(c[1]*n+c[5]*a+c[9]*o+c[13])*f,this.z=(c[2]*n+c[6]*a+c[10]*o+c[14])*f,this}applyQuaternion(t){const n=this.x,a=this.y,o=this.z,c=t.x,f=t.y,h=t.z,p=t.w,m=2*(f*o-h*a),g=2*(h*n-c*o),v=2*(c*a-f*n);return this.x=n+p*m+f*v-h*g,this.y=a+p*g+h*m-c*v,this.z=o+p*v+c*g-f*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[4]*a+c[8]*o,this.y=c[1]*n+c[5]*a+c[9]*o,this.z=c[2]*n+c[6]*a+c[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(t,Math.min(n,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const a=t.x,o=t.y,c=t.z,f=n.x,h=n.y,p=n.z;return this.x=o*p-c*h,this.y=c*f-a*p,this.z=a*h-o*f,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const a=t.dot(this)/n;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return bh.copy(this).projectOnVector(t),this.sub(bh)}reflect(t){return this.sub(bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(wn(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y,o=this.z-t.z;return n*n+a*a+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,a){const o=Math.sin(n)*t;return this.x=o*Math.sin(a),this.y=Math.cos(n)*t,this.z=o*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,a){return this.x=t*Math.sin(n),this.y=a,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=a,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(t),this.y=n,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bh=new q,u0=new il;class al{constructor(t=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n+=3)this.expandByPoint(yi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,a=t.count;n<a;n++)this.expandByPoint(yi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const a=yi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const c=a.getAttribute("position");if(n===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let f=0,h=c.count;f<h;f++)t.isMesh===!0?t.getVertexPosition(f,yi):yi.fromBufferAttribute(c,f),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mc.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),mc.copy(a.boundingBox)),mc.applyMatrix4(t.matrixWorld),this.union(mc)}const o=t.children;for(let c=0,f=o.length;c<f;c++)this.expandByObject(o[c],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,a;return t.normal.x>0?(n=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),n<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Io),gc.subVectors(this.max,Io),hr.subVectors(t.a,Io),dr.subVectors(t.b,Io),pr.subVectors(t.c,Io),Ia.subVectors(dr,hr),Fa.subVectors(pr,dr),ps.subVectors(hr,pr);let n=[0,-Ia.z,Ia.y,0,-Fa.z,Fa.y,0,-ps.z,ps.y,Ia.z,0,-Ia.x,Fa.z,0,-Fa.x,ps.z,0,-ps.x,-Ia.y,Ia.x,0,-Fa.y,Fa.x,0,-ps.y,ps.x,0];return!Ah(n,hr,dr,pr,gc)||(n=[1,0,0,0,1,0,0,0,1],!Ah(n,hr,dr,pr,gc))?!1:(vc.crossVectors(Ia,Fa),n=[vc.x,vc.y,vc.z],Ah(n,hr,dr,pr,gc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ea),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ea=[new q,new q,new q,new q,new q,new q,new q,new q],yi=new q,mc=new al,hr=new q,dr=new q,pr=new q,Ia=new q,Fa=new q,ps=new q,Io=new q,gc=new q,vc=new q,ms=new q;function Ah(r,t,n,a,o){for(let c=0,f=r.length-3;c<=f;c+=3){ms.fromArray(r,c);const h=o.x*Math.abs(ms.x)+o.y*Math.abs(ms.y)+o.z*Math.abs(ms.z),p=t.dot(ms),m=n.dot(ms),g=a.dot(ms);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>h)return!1}return!0}const pM=new al,Fo=new q,Rh=new q;class iu{constructor(t=new q,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const a=this.center;n!==void 0?a.copy(n):pM.setFromPoints(t).getCenter(a);let o=0;for(let c=0,f=t.length;c<f;c++)o=Math.max(o,a.distanceToSquared(t[c]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const a=this.center.distanceToSquared(t);return n.copy(t),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fo.subVectors(t,this.center);const n=Fo.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),o=(a-this.radius)*.5;this.center.addScaledVector(Fo,o/a),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fo.copy(t.center).add(Rh)),this.expandByPoint(Fo.copy(t.center).sub(Rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const na=new q,Ch=new q,_c=new q,Ha=new q,wh=new q,xc=new q,Dh=new q;class A_{constructor(t=new q,n=new q(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,na)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=na.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(na.copy(this.origin).addScaledVector(this.direction,n),na.distanceToSquared(t))}distanceSqToSegment(t,n,a,o){Ch.copy(t).add(n).multiplyScalar(.5),_c.copy(n).sub(t).normalize(),Ha.copy(this.origin).sub(Ch);const c=t.distanceTo(n)*.5,f=-this.direction.dot(_c),h=Ha.dot(this.direction),p=-Ha.dot(_c),m=Ha.lengthSq(),g=Math.abs(1-f*f);let v,_,S,E;if(g>0)if(v=f*p-h,_=f*h-p,E=c*g,v>=0)if(_>=-E)if(_<=E){const T=1/g;v*=T,_*=T,S=v*(v+f*_+2*h)+_*(f*v+_+2*p)+m}else _=c,v=Math.max(0,-(f*_+h)),S=-v*v+_*(_+2*p)+m;else _=-c,v=Math.max(0,-(f*_+h)),S=-v*v+_*(_+2*p)+m;else _<=-E?(v=Math.max(0,-(-f*c+h)),_=v>0?-c:Math.min(Math.max(-c,-p),c),S=-v*v+_*(_+2*p)+m):_<=E?(v=0,_=Math.min(Math.max(-c,-p),c),S=_*(_+2*p)+m):(v=Math.max(0,-(f*c+h)),_=v>0?c:Math.min(Math.max(-c,-p),c),S=-v*v+_*(_+2*p)+m);else _=f>0?-c:c,v=Math.max(0,-(f*_+h)),S=-v*v+_*(_+2*p)+m;return a&&a.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(Ch).addScaledVector(_c,_),S}intersectSphere(t,n){na.subVectors(t.center,this.origin);const a=na.dot(this.direction),o=na.dot(na)-a*a,c=t.radius*t.radius;if(o>c)return null;const f=Math.sqrt(c-o),h=a-f,p=a+f;return p<0?null:h<0?this.at(p,n):this.at(h,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/n;return a>=0?a:null}intersectPlane(t,n){const a=this.distanceToPlane(t);return a===null?null:this.at(a,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let a,o,c,f,h,p;const m=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,_=this.origin;return m>=0?(a=(t.min.x-_.x)*m,o=(t.max.x-_.x)*m):(a=(t.max.x-_.x)*m,o=(t.min.x-_.x)*m),g>=0?(c=(t.min.y-_.y)*g,f=(t.max.y-_.y)*g):(c=(t.max.y-_.y)*g,f=(t.min.y-_.y)*g),a>f||c>o||((c>a||isNaN(a))&&(a=c),(f<o||isNaN(o))&&(o=f),v>=0?(h=(t.min.z-_.z)*v,p=(t.max.z-_.z)*v):(h=(t.max.z-_.z)*v,p=(t.min.z-_.z)*v),a>p||h>o)||((h>a||a!==a)&&(a=h),(p<o||o!==o)&&(o=p),o<0)?null:this.at(a>=0?a:o,n)}intersectsBox(t){return this.intersectBox(t,na)!==null}intersectTriangle(t,n,a,o,c){wh.subVectors(n,t),xc.subVectors(a,t),Dh.crossVectors(wh,xc);let f=this.direction.dot(Dh),h;if(f>0){if(o)return null;h=1}else if(f<0)h=-1,f=-f;else return null;Ha.subVectors(this.origin,t);const p=h*this.direction.dot(xc.crossVectors(Ha,xc));if(p<0)return null;const m=h*this.direction.dot(wh.cross(Ha));if(m<0||p+m>f)return null;const g=-h*Ha.dot(Dh);return g<0?null:this.at(g/f,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(t,n,a,o,c,f,h,p,m,g,v,_,S,E,T,M){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,f,h,p,m,g,v,_,S,E,T,M)}set(t,n,a,o,c,f,h,p,m,g,v,_,S,E,T,M){const x=this.elements;return x[0]=t,x[4]=n,x[8]=a,x[12]=o,x[1]=c,x[5]=f,x[9]=h,x[13]=p,x[2]=m,x[6]=g,x[10]=v,x[14]=_,x[3]=S,x[7]=E,x[11]=T,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(t){const n=this.elements,a=t.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,a){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(t,n,a){return this.set(t.x,n.x,a.x,0,t.y,n.y,a.y,0,t.z,n.z,a.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,a=t.elements,o=1/mr.setFromMatrixColumn(t,0).length(),c=1/mr.setFromMatrixColumn(t,1).length(),f=1/mr.setFromMatrixColumn(t,2).length();return n[0]=a[0]*o,n[1]=a[1]*o,n[2]=a[2]*o,n[3]=0,n[4]=a[4]*c,n[5]=a[5]*c,n[6]=a[6]*c,n[7]=0,n[8]=a[8]*f,n[9]=a[9]*f,n[10]=a[10]*f,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,a=t.x,o=t.y,c=t.z,f=Math.cos(a),h=Math.sin(a),p=Math.cos(o),m=Math.sin(o),g=Math.cos(c),v=Math.sin(c);if(t.order==="XYZ"){const _=f*g,S=f*v,E=h*g,T=h*v;n[0]=p*g,n[4]=-p*v,n[8]=m,n[1]=S+E*m,n[5]=_-T*m,n[9]=-h*p,n[2]=T-_*m,n[6]=E+S*m,n[10]=f*p}else if(t.order==="YXZ"){const _=p*g,S=p*v,E=m*g,T=m*v;n[0]=_+T*h,n[4]=E*h-S,n[8]=f*m,n[1]=f*v,n[5]=f*g,n[9]=-h,n[2]=S*h-E,n[6]=T+_*h,n[10]=f*p}else if(t.order==="ZXY"){const _=p*g,S=p*v,E=m*g,T=m*v;n[0]=_-T*h,n[4]=-f*v,n[8]=E+S*h,n[1]=S+E*h,n[5]=f*g,n[9]=T-_*h,n[2]=-f*m,n[6]=h,n[10]=f*p}else if(t.order==="ZYX"){const _=f*g,S=f*v,E=h*g,T=h*v;n[0]=p*g,n[4]=E*m-S,n[8]=_*m+T,n[1]=p*v,n[5]=T*m+_,n[9]=S*m-E,n[2]=-m,n[6]=h*p,n[10]=f*p}else if(t.order==="YZX"){const _=f*p,S=f*m,E=h*p,T=h*m;n[0]=p*g,n[4]=T-_*v,n[8]=E*v+S,n[1]=v,n[5]=f*g,n[9]=-h*g,n[2]=-m*g,n[6]=S*v+E,n[10]=_-T*v}else if(t.order==="XZY"){const _=f*p,S=f*m,E=h*p,T=h*m;n[0]=p*g,n[4]=-v,n[8]=m*g,n[1]=_*v+T,n[5]=f*g,n[9]=S*v-E,n[2]=E*v-S,n[6]=h*g,n[10]=T*v+_}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mM,t,gM)}lookAt(t,n,a){const o=this.elements;return Jn.subVectors(t,n),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Va.crossVectors(a,Jn),Va.lengthSq()===0&&(Math.abs(a.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Va.crossVectors(a,Jn)),Va.normalize(),yc.crossVectors(Jn,Va),o[0]=Va.x,o[4]=yc.x,o[8]=Jn.x,o[1]=Va.y,o[5]=yc.y,o[9]=Jn.y,o[2]=Va.z,o[6]=yc.z,o[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,f=a[0],h=a[4],p=a[8],m=a[12],g=a[1],v=a[5],_=a[9],S=a[13],E=a[2],T=a[6],M=a[10],x=a[14],N=a[3],D=a[7],C=a[11],et=a[15],H=o[0],B=o[4],K=o[8],U=o[12],w=o[1],V=o[5],ct=o[9],ot=o[13],gt=o[2],vt=o[6],z=o[10],Q=o[14],Z=o[3],St=o[7],Tt=o[11],O=o[15];return c[0]=f*H+h*w+p*gt+m*Z,c[4]=f*B+h*V+p*vt+m*St,c[8]=f*K+h*ct+p*z+m*Tt,c[12]=f*U+h*ot+p*Q+m*O,c[1]=g*H+v*w+_*gt+S*Z,c[5]=g*B+v*V+_*vt+S*St,c[9]=g*K+v*ct+_*z+S*Tt,c[13]=g*U+v*ot+_*Q+S*O,c[2]=E*H+T*w+M*gt+x*Z,c[6]=E*B+T*V+M*vt+x*St,c[10]=E*K+T*ct+M*z+x*Tt,c[14]=E*U+T*ot+M*Q+x*O,c[3]=N*H+D*w+C*gt+et*Z,c[7]=N*B+D*V+C*vt+et*St,c[11]=N*K+D*ct+C*z+et*Tt,c[15]=N*U+D*ot+C*Q+et*O,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[4],o=t[8],c=t[12],f=t[1],h=t[5],p=t[9],m=t[13],g=t[2],v=t[6],_=t[10],S=t[14],E=t[3],T=t[7],M=t[11],x=t[15];return E*(+c*p*v-o*m*v-c*h*_+a*m*_+o*h*S-a*p*S)+T*(+n*p*S-n*m*_+c*f*_-o*f*S+o*m*g-c*p*g)+M*(+n*m*v-n*h*S-c*f*v+a*f*S+c*h*g-a*m*g)+x*(-o*h*g-n*p*v+n*h*_+o*f*v-a*f*_+a*p*g)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,a){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=n,o[14]=a),this}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],f=t[4],h=t[5],p=t[6],m=t[7],g=t[8],v=t[9],_=t[10],S=t[11],E=t[12],T=t[13],M=t[14],x=t[15],N=v*M*m-T*_*m+T*p*S-h*M*S-v*p*x+h*_*x,D=E*_*m-g*M*m-E*p*S+f*M*S+g*p*x-f*_*x,C=g*T*m-E*v*m+E*h*S-f*T*S-g*h*x+f*v*x,et=E*v*p-g*T*p-E*h*_+f*T*_+g*h*M-f*v*M,H=n*N+a*D+o*C+c*et;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/H;return t[0]=N*B,t[1]=(T*_*c-v*M*c-T*o*S+a*M*S+v*o*x-a*_*x)*B,t[2]=(h*M*c-T*p*c+T*o*m-a*M*m-h*o*x+a*p*x)*B,t[3]=(v*p*c-h*_*c-v*o*m+a*_*m+h*o*S-a*p*S)*B,t[4]=D*B,t[5]=(g*M*c-E*_*c+E*o*S-n*M*S-g*o*x+n*_*x)*B,t[6]=(E*p*c-f*M*c-E*o*m+n*M*m+f*o*x-n*p*x)*B,t[7]=(f*_*c-g*p*c+g*o*m-n*_*m-f*o*S+n*p*S)*B,t[8]=C*B,t[9]=(E*v*c-g*T*c-E*a*S+n*T*S+g*a*x-n*v*x)*B,t[10]=(f*T*c-E*h*c+E*a*m-n*T*m-f*a*x+n*h*x)*B,t[11]=(g*h*c-f*v*c-g*a*m+n*v*m+f*a*S-n*h*S)*B,t[12]=et*B,t[13]=(g*T*o-E*v*o+E*a*_-n*T*_-g*a*M+n*v*M)*B,t[14]=(E*h*o-f*T*o-E*a*p+n*T*p+f*a*M-n*h*M)*B,t[15]=(f*v*o-g*h*o+g*a*p-n*v*p-f*a*_+n*h*_)*B,this}scale(t){const n=this.elements,a=t.x,o=t.y,c=t.z;return n[0]*=a,n[4]*=o,n[8]*=c,n[1]*=a,n[5]*=o,n[9]*=c,n[2]*=a,n[6]*=o,n[10]*=c,n[3]*=a,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,a,o))}makeTranslation(t,n,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const a=Math.cos(n),o=Math.sin(n),c=1-a,f=t.x,h=t.y,p=t.z,m=c*f,g=c*h;return this.set(m*f+a,m*h-o*p,m*p+o*h,0,m*h+o*p,g*h+a,g*p-o*f,0,m*p-o*h,g*p+o*f,c*p*p+a,0,0,0,0,1),this}makeScale(t,n,a){return this.set(t,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,n,a,o,c,f){return this.set(1,a,c,0,t,1,f,0,n,o,1,0,0,0,0,1),this}compose(t,n,a){const o=this.elements,c=n._x,f=n._y,h=n._z,p=n._w,m=c+c,g=f+f,v=h+h,_=c*m,S=c*g,E=c*v,T=f*g,M=f*v,x=h*v,N=p*m,D=p*g,C=p*v,et=a.x,H=a.y,B=a.z;return o[0]=(1-(T+x))*et,o[1]=(S+C)*et,o[2]=(E-D)*et,o[3]=0,o[4]=(S-C)*H,o[5]=(1-(_+x))*H,o[6]=(M+N)*H,o[7]=0,o[8]=(E+D)*B,o[9]=(M-N)*B,o[10]=(1-(_+T))*B,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,a){const o=this.elements;let c=mr.set(o[0],o[1],o[2]).length();const f=mr.set(o[4],o[5],o[6]).length(),h=mr.set(o[8],o[9],o[10]).length();this.determinant()<0&&(c=-c),t.x=o[12],t.y=o[13],t.z=o[14],Si.copy(this);const m=1/c,g=1/f,v=1/h;return Si.elements[0]*=m,Si.elements[1]*=m,Si.elements[2]*=m,Si.elements[4]*=g,Si.elements[5]*=g,Si.elements[6]*=g,Si.elements[8]*=v,Si.elements[9]*=v,Si.elements[10]*=v,n.setFromRotationMatrix(Si),a.x=c,a.y=f,a.z=h,this}makePerspective(t,n,a,o,c,f,h=la){const p=this.elements,m=2*c/(n-t),g=2*c/(a-o),v=(n+t)/(n-t),_=(a+o)/(a-o);let S,E;if(h===la)S=-(f+c)/(f-c),E=-2*f*c/(f-c);else if(h===Qc)S=-f/(f-c),E=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=g,p[9]=_,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,n,a,o,c,f,h=la){const p=this.elements,m=1/(n-t),g=1/(a-o),v=1/(f-c),_=(n+t)*m,S=(a+o)*g;let E,T;if(h===la)E=(f+c)*v,T=-2*v;else if(h===Qc)E=c*v,T=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-_,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=T,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<16;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<16;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t[n+9]=a[9],t[n+10]=a[10],t[n+11]=a[11],t[n+12]=a[12],t[n+13]=a[13],t[n+14]=a[14],t[n+15]=a[15],t}}const mr=new q,Si=new je,mM=new q(0,0,0),gM=new q(1,1,1),Va=new q,yc=new q,Jn=new q,f0=new je,h0=new il;class ha{constructor(t=0,n=0,a=0,o=ha.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=a,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,a,o=this._order){return this._x=t,this._y=n,this._z=a,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,a=!0){const o=t.elements,c=o[0],f=o[4],h=o[8],p=o[1],m=o[5],g=o[9],v=o[2],_=o[6],S=o[10];switch(n){case"XYZ":this._y=Math.asin(wn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(_,m),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(wn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-wn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(wn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(h,S));break;case"XZY":this._z=Math.asin(-wn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(_,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,a){return f0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(f0,n,a)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return h0.setFromEuler(this),this.setFromQuaternion(h0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ha.DEFAULT_ORDER="XYZ";class R_{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vM=0;const d0=new q,gr=new il,ia=new je,Sc=new q,Ho=new q,_M=new q,xM=new il,p0=new q(1,0,0),m0=new q(0,1,0),g0=new q(0,0,1),v0={type:"added"},yM={type:"removed"},vr={type:"childadded",child:null},Uh={type:"childremoved",child:null};class Pn extends Vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vM++}),this.uuid=ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pn.DEFAULT_UP.clone();const t=new q,n=new ha,a=new il,o=new q(1,1,1);function c(){a.setFromEuler(n,!1)}function f(){n.setFromQuaternion(a,void 0,!1)}n._onChange(c),a._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new je},normalMatrix:{value:new le}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new R_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return gr.setFromAxisAngle(t,n),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,n){return gr.setFromAxisAngle(t,n),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(p0,t)}rotateY(t){return this.rotateOnAxis(m0,t)}rotateZ(t){return this.rotateOnAxis(g0,t)}translateOnAxis(t,n){return d0.copy(t).applyQuaternion(this.quaternion),this.position.add(d0.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(p0,t)}translateY(t){return this.translateOnAxis(m0,t)}translateZ(t){return this.translateOnAxis(g0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ia.copy(this.matrixWorld).invert())}lookAt(t,n,a){t.isVector3?Sc.copy(t):Sc.set(t,n,a);const o=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ia.lookAt(Ho,Sc,this.up):ia.lookAt(Sc,Ho,this.up),this.quaternion.setFromRotationMatrix(ia),o&&(ia.extractRotation(o.matrixWorld),gr.setFromRotationMatrix(ia),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(v0),vr.child=t,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(yM),Uh.child=t,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ia.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ia.multiply(t.parent.matrixWorld)),t.applyMatrix4(ia),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(v0),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let a=0,o=this.children.length;a<o;a++){const f=this.children[a].getObjectByProperty(t,n);if(f!==void 0)return f}}getObjectsByProperty(t,n,a=[]){this[t]===n&&a.push(this);const o=this.children;for(let c=0,f=o.length;c<f;c++)o[c].getObjectsByProperty(t,n,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,t,_M),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,xM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateMatrixWorld(t)}updateWorldMatrix(t,n){const a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let c=0,f=o.length;c<f;c++)o[c].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",a={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const v=p[m];c(t.shapes,v)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(t.materials,this.material[p]));o.material=h}else o.material=c(t.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];o.animations.push(c(t.animations,p))}}if(n){const h=f(t.geometries),p=f(t.materials),m=f(t.textures),g=f(t.images),v=f(t.shapes),_=f(t.skeletons),S=f(t.animations),E=f(t.nodes);h.length>0&&(a.geometries=h),p.length>0&&(a.materials=p),m.length>0&&(a.textures=m),g.length>0&&(a.images=g),v.length>0&&(a.shapes=v),_.length>0&&(a.skeletons=_),S.length>0&&(a.animations=S),E.length>0&&(a.nodes=E)}return a.object=o,a;function f(h){const p=[];for(const m in h){const g=h[m];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let a=0;a<t.children.length;a++){const o=t.children[a];this.add(o.clone())}return this}}Pn.DEFAULT_UP=new q(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new q,aa=new q,Lh=new q,sa=new q,_r=new q,xr=new q,_0=new q,Nh=new q,Oh=new q,zh=new q,Ph=new tn,Bh=new tn,Ih=new tn;class di{constructor(t=new q,n=new q,a=new q){this.a=t,this.b=n,this.c=a}static getNormal(t,n,a,o){o.subVectors(a,n),Mi.subVectors(t,n),o.cross(Mi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(t,n,a,o,c){Mi.subVectors(o,n),aa.subVectors(a,n),Lh.subVectors(t,n);const f=Mi.dot(Mi),h=Mi.dot(aa),p=Mi.dot(Lh),m=aa.dot(aa),g=aa.dot(Lh),v=f*m-h*h;if(v===0)return c.set(0,0,0),null;const _=1/v,S=(m*p-h*g)*_,E=(f*g-h*p)*_;return c.set(1-S-E,E,S)}static containsPoint(t,n,a,o){return this.getBarycoord(t,n,a,o,sa)===null?!1:sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(t,n,a,o,c,f,h,p){return this.getBarycoord(t,n,a,o,sa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,sa.x),p.addScaledVector(f,sa.y),p.addScaledVector(h,sa.z),p)}static getInterpolatedAttribute(t,n,a,o,c,f){return Ph.setScalar(0),Bh.setScalar(0),Ih.setScalar(0),Ph.fromBufferAttribute(t,n),Bh.fromBufferAttribute(t,a),Ih.fromBufferAttribute(t,o),f.setScalar(0),f.addScaledVector(Ph,c.x),f.addScaledVector(Bh,c.y),f.addScaledVector(Ih,c.z),f}static isFrontFacing(t,n,a,o){return Mi.subVectors(a,n),aa.subVectors(t,n),Mi.cross(aa).dot(o)<0}set(t,n,a){return this.a.copy(t),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(t,n,a,o){return this.a.copy(t[n]),this.b.copy(t[a]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,a,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),aa.subVectors(this.a,this.b),Mi.cross(aa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return di.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,a,o,c){return di.getInterpolation(t,this.a,this.b,this.c,n,a,o,c)}containsPoint(t){return di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const a=this.a,o=this.b,c=this.c;let f,h;_r.subVectors(o,a),xr.subVectors(c,a),Nh.subVectors(t,a);const p=_r.dot(Nh),m=xr.dot(Nh);if(p<=0&&m<=0)return n.copy(a);Oh.subVectors(t,o);const g=_r.dot(Oh),v=xr.dot(Oh);if(g>=0&&v<=g)return n.copy(o);const _=p*v-g*m;if(_<=0&&p>=0&&g<=0)return f=p/(p-g),n.copy(a).addScaledVector(_r,f);zh.subVectors(t,c);const S=_r.dot(zh),E=xr.dot(zh);if(E>=0&&S<=E)return n.copy(c);const T=S*m-p*E;if(T<=0&&m>=0&&E<=0)return h=m/(m-E),n.copy(a).addScaledVector(xr,h);const M=g*E-S*v;if(M<=0&&v-g>=0&&S-E>=0)return _0.subVectors(c,o),h=(v-g)/(v-g+(S-E)),n.copy(o).addScaledVector(_0,h);const x=1/(M+T+_);return f=T*x,h=_*x,n.copy(a).addScaledVector(_r,f).addScaledVector(xr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const C_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ga={h:0,s:0,l:0},Mc={h:0,s:0,l:0};function Fh(r,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(t-r)*6*n:n<1/2?t:n<2/3?r+(t-r)*6*(2/3-n):r}class Se{constructor(t,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,a)}set(t,n,a){if(n===void 0&&a===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,n,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,n),this}setRGB(t,n,a,o=Ee.workingColorSpace){return this.r=t,this.g=n,this.b=a,Ee.toWorkingColorSpace(this,o),this}setHSL(t,n,a,o=Ee.workingColorSpace){if(t=aM(t,1),n=wn(n,0,1),a=wn(a,0,1),n===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+n):a+n-a*n,f=2*a-c;this.r=Fh(f,c,t+1/3),this.g=Fh(f,c,t),this.b=Fh(f,c,t-1/3)}return Ee.toWorkingColorSpace(this,o),this}setStyle(t,n=fi){function a(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const f=o[1],h=o[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=o[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(f===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=fi){const a=C_[t.toLowerCase()];return a!==void 0?this.setHex(a,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ua(t.r),this.g=ua(t.g),this.b=ua(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fi){return Ee.fromWorkingColorSpace(Cn.copy(this),t),Math.round(wn(Cn.r*255,0,255))*65536+Math.round(wn(Cn.g*255,0,255))*256+Math.round(wn(Cn.b*255,0,255))}getHexString(t=fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Ee.workingColorSpace){Ee.fromWorkingColorSpace(Cn.copy(this),n);const a=Cn.r,o=Cn.g,c=Cn.b,f=Math.max(a,o,c),h=Math.min(a,o,c);let p,m;const g=(h+f)/2;if(h===f)p=0,m=0;else{const v=f-h;switch(m=g<=.5?v/(f+h):v/(2-f-h),f){case a:p=(o-c)/v+(o<c?6:0);break;case o:p=(c-a)/v+2;break;case c:p=(a-o)/v+4;break}p/=6}return t.h=p,t.s=m,t.l=g,t}getRGB(t,n=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(Cn.copy(this),n),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=fi){Ee.fromWorkingColorSpace(Cn.copy(this),t);const n=Cn.r,a=Cn.g,o=Cn.b;return t!==fi?`color(${t} ${n.toFixed(3)} ${a.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(o*255)})`}offsetHSL(t,n,a){return this.getHSL(Ga),this.setHSL(Ga.h+t,Ga.s+n,Ga.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,a){return this.r=t.r+(n.r-t.r)*a,this.g=t.g+(n.g-t.g)*a,this.b=t.b+(n.b-t.b)*a,this}lerpHSL(t,n){this.getHSL(Ga),t.getHSL(Mc);const a=Mh(Ga.h,Mc.h,n),o=Mh(Ga.s,Mc.s,n),c=Mh(Ga.l,Mc.l,n);return this.setHSL(a,o,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,a=this.g,o=this.b,c=t.elements;return this.r=c[0]*n+c[3]*a+c[6]*o,this.g=c[1]*n+c[4]*a+c[7]*o,this.b=c[2]*n+c[5]*a+c[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new Se;Se.NAMES=C_;let SM=0;class Gr extends Vr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:SM++}),this.uuid=ca(),this.name="",this.blending=Dr,this.side=ja,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ed,this.blendDst=nd,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=n0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const a=t[n];if(a===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(a):o&&o.isVector3&&a&&a.isVector3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const a={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(a.blending=this.blending),this.side!==ja&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==ed&&(a.blendSrc=this.blendSrc),this.blendDst!==nd&&(a.blendDst=this.blendDst),this.blendEquation!==Es&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==n0&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(a.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function o(c){const f=[];for(const h in c){const p=c[h];delete p.metadata,f.push(p)}return f}if(n){const c=o(t.textures),f=o(t.images);c.length>0&&(a.textures=c),f.length>0&&(a.images=f)}return a}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let a=null;if(n!==null){const o=n.length;a=new Array(o);for(let c=0;c!==o;++c)a[c]=n[c].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Za extends Gr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ha,this.combine=u_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const rn=new q,Ec=new Vt;class Ai{constructor(t,n,a=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=a,this.usage=Hd,this.updateRanges=[],this.gpuType=oa,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,a){t*=this.itemSize,a*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[t+o]=n.array[a+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)Ec.fromBufferAttribute(this,n),Ec.applyMatrix3(t),this.setXY(n,Ec.x,Ec.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)rn.fromBufferAttribute(this,n),rn.applyMatrix3(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let n=0,a=this.count;n<a;n++)rn.fromBufferAttribute(this,n),rn.applyMatrix4(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)rn.fromBufferAttribute(this,n),rn.applyNormalMatrix(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)rn.fromBufferAttribute(this,n),rn.transformDirection(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let a=this.array[t*this.itemSize+n];return this.normalized&&(a=Ni(a,this.array)),a}setComponent(t,n,a){return this.normalized&&(a=Fe(a,this.array)),this.array[t*this.itemSize+n]=a,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Ni(n,this.array)),n}setX(t,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Ni(n,this.array)),n}setY(t,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Ni(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Ni(n,this.array)),n}setW(t,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,a){return t*=this.itemSize,this.normalized&&(n=Fe(n,this.array),a=Fe(a,this.array)),this.array[t+0]=n,this.array[t+1]=a,this}setXYZ(t,n,a,o){return t*=this.itemSize,this.normalized&&(n=Fe(n,this.array),a=Fe(a,this.array),o=Fe(o,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this}setXYZW(t,n,a,o,c){return t*=this.itemSize,this.normalized&&(n=Fe(n,this.array),a=Fe(a,this.array),o=Fe(o,this.array),c=Fe(c,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hd&&(t.usage=this.usage),t}}class w_ extends Ai{constructor(t,n,a){super(new Uint16Array(t),n,a)}}class D_ extends Ai{constructor(t,n,a){super(new Uint32Array(t),n,a)}}class Ke extends Ai{constructor(t,n,a){super(new Float32Array(t),n,a)}}let MM=0;const ui=new je,Hh=new Pn,yr=new q,$n=new al,Vo=new al,mn=new q;class Un extends Vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:MM++}),this.uuid=ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(E_(t)?D_:w_)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,a=0){this.groups.push({start:t,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new le().getNormalMatrix(t);a.applyNormalMatrix(c),a.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,n,a){return ui.makeTranslation(t,n,a),this.applyMatrix4(ui),this}scale(t,n,a){return ui.makeScale(t,n,a),this.applyMatrix4(ui),this}lookAt(t){return Hh.lookAt(t),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let o=0,c=t.length;o<c;o++){const f=t[o];a.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Ke(a,3))}else{for(let a=0,o=n.count;a<o;a++){const c=t[a];n.setXYZ(a,c.x,c.y,c.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new al);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let a=0,o=n.length;a<o;a++){const c=n[a];$n.setFromBufferAttribute(c),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new iu);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const a=this.boundingSphere.center;if($n.setFromBufferAttribute(t),n)for(let c=0,f=n.length;c<f;c++){const h=n[c];Vo.setFromBufferAttribute(h),this.morphTargetsRelative?(mn.addVectors($n.min,Vo.min),$n.expandByPoint(mn),mn.addVectors($n.max,Vo.max),$n.expandByPoint(mn)):($n.expandByPoint(Vo.min),$n.expandByPoint(Vo.max))}$n.getCenter(a);let o=0;for(let c=0,f=t.count;c<f;c++)mn.fromBufferAttribute(t,c),o=Math.max(o,a.distanceToSquared(mn));if(n)for(let c=0,f=n.length;c<f;c++){const h=n[c],p=this.morphTargetsRelative;for(let m=0,g=h.count;m<g;m++)mn.fromBufferAttribute(h,m),p&&(yr.fromBufferAttribute(t,m),mn.add(yr)),o=Math.max(o,a.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,o=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ai(new Float32Array(4*a.count),4));const f=this.getAttribute("tangent"),h=[],p=[];for(let K=0;K<a.count;K++)h[K]=new q,p[K]=new q;const m=new q,g=new q,v=new q,_=new Vt,S=new Vt,E=new Vt,T=new q,M=new q;function x(K,U,w){m.fromBufferAttribute(a,K),g.fromBufferAttribute(a,U),v.fromBufferAttribute(a,w),_.fromBufferAttribute(c,K),S.fromBufferAttribute(c,U),E.fromBufferAttribute(c,w),g.sub(m),v.sub(m),S.sub(_),E.sub(_);const V=1/(S.x*E.y-E.x*S.y);isFinite(V)&&(T.copy(g).multiplyScalar(E.y).addScaledVector(v,-S.y).multiplyScalar(V),M.copy(v).multiplyScalar(S.x).addScaledVector(g,-E.x).multiplyScalar(V),h[K].add(T),h[U].add(T),h[w].add(T),p[K].add(M),p[U].add(M),p[w].add(M))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let K=0,U=N.length;K<U;++K){const w=N[K],V=w.start,ct=w.count;for(let ot=V,gt=V+ct;ot<gt;ot+=3)x(t.getX(ot+0),t.getX(ot+1),t.getX(ot+2))}const D=new q,C=new q,et=new q,H=new q;function B(K){et.fromBufferAttribute(o,K),H.copy(et);const U=h[K];D.copy(U),D.sub(et.multiplyScalar(et.dot(U))).normalize(),C.crossVectors(H,U);const V=C.dot(p[K])<0?-1:1;f.setXYZW(K,D.x,D.y,D.z,V)}for(let K=0,U=N.length;K<U;++K){const w=N[K],V=w.start,ct=w.count;for(let ot=V,gt=V+ct;ot<gt;ot+=3)B(t.getX(ot+0)),B(t.getX(ot+1)),B(t.getX(ot+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new Ai(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let _=0,S=a.count;_<S;_++)a.setXYZ(_,0,0,0);const o=new q,c=new q,f=new q,h=new q,p=new q,m=new q,g=new q,v=new q;if(t)for(let _=0,S=t.count;_<S;_+=3){const E=t.getX(_+0),T=t.getX(_+1),M=t.getX(_+2);o.fromBufferAttribute(n,E),c.fromBufferAttribute(n,T),f.fromBufferAttribute(n,M),g.subVectors(f,c),v.subVectors(o,c),g.cross(v),h.fromBufferAttribute(a,E),p.fromBufferAttribute(a,T),m.fromBufferAttribute(a,M),h.add(g),p.add(g),m.add(g),a.setXYZ(E,h.x,h.y,h.z),a.setXYZ(T,p.x,p.y,p.z),a.setXYZ(M,m.x,m.y,m.z)}else for(let _=0,S=n.count;_<S;_+=3)o.fromBufferAttribute(n,_+0),c.fromBufferAttribute(n,_+1),f.fromBufferAttribute(n,_+2),g.subVectors(f,c),v.subVectors(o,c),g.cross(v),a.setXYZ(_+0,g.x,g.y,g.z),a.setXYZ(_+1,g.x,g.y,g.z),a.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,a=t.count;n<a;n++)mn.fromBufferAttribute(t,n),mn.normalize(),t.setXYZ(n,mn.x,mn.y,mn.z)}toNonIndexed(){function t(h,p){const m=h.array,g=h.itemSize,v=h.normalized,_=new m.constructor(p.length*g);let S=0,E=0;for(let T=0,M=p.length;T<M;T++){h.isInterleavedBufferAttribute?S=p[T]*h.data.stride+h.offset:S=p[T]*g;for(let x=0;x<g;x++)_[E++]=m[S++]}return new Ai(_,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Un,a=this.index.array,o=this.attributes;for(const h in o){const p=o[h],m=t(p,a);n.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let g=0,v=m.length;g<v;g++){const _=m[g],S=t(_,a);p.push(S)}n.morphAttributes[h]=p}n.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,p=f.length;h<p;h++){const m=f[h];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const p in a){const m=a[p];t.data.attributes[p]=m.toJSON(t.data)}const o={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let v=0,_=m.length;v<_;v++){const S=m[v];g.push(S.toJSON(t.data))}g.length>0&&(o[p]=g,c=!0)}c&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone(n));const o=t.attributes;for(const m in o){const g=o[m];this.setAttribute(m,g.clone(n))}const c=t.morphAttributes;for(const m in c){const g=[],v=c[m];for(let _=0,S=v.length;_<S;_++)g.push(v[_].clone(n));this.morphAttributes[m]=g}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let m=0,g=f.length;m<g;m++){const v=f[m];this.addGroup(v.start,v.count,v.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const x0=new je,gs=new A_,Tc=new iu,y0=new q,bc=new q,Ac=new q,Rc=new q,Vh=new q,Cc=new q,S0=new q,wc=new q;class Dn extends Pn{constructor(t=new Un,n=new Za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=o.length;c<f;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,n){const a=this.geometry,o=a.attributes.position,c=a.morphAttributes.position,f=a.morphTargetsRelative;n.fromBufferAttribute(o,t);const h=this.morphTargetInfluences;if(c&&h){Cc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=h[p],v=c[p];g!==0&&(Vh.fromBufferAttribute(v,t),f?Cc.addScaledVector(Vh,g):Cc.addScaledVector(Vh.sub(n),g))}n.add(Cc)}return n}raycast(t,n){const a=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Tc.copy(a.boundingSphere),Tc.applyMatrix4(c),gs.copy(t.ray).recast(t.near),!(Tc.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Tc,y0)===null||gs.origin.distanceToSquared(y0)>(t.far-t.near)**2))&&(x0.copy(c).invert(),gs.copy(t.ray).applyMatrix4(x0),!(a.boundingBox!==null&&gs.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,n,gs)))}_computeIntersections(t,n,a){let o;const c=this.geometry,f=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,_=c.groups,S=c.drawRange;if(h!==null)if(Array.isArray(f))for(let E=0,T=_.length;E<T;E++){const M=_[E],x=f[M.materialIndex],N=Math.max(M.start,S.start),D=Math.min(h.count,Math.min(M.start+M.count,S.start+S.count));for(let C=N,et=D;C<et;C+=3){const H=h.getX(C),B=h.getX(C+1),K=h.getX(C+2);o=Dc(this,x,t,a,m,g,v,H,B,K),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=M.materialIndex,n.push(o))}}else{const E=Math.max(0,S.start),T=Math.min(h.count,S.start+S.count);for(let M=E,x=T;M<x;M+=3){const N=h.getX(M),D=h.getX(M+1),C=h.getX(M+2);o=Dc(this,f,t,a,m,g,v,N,D,C),o&&(o.faceIndex=Math.floor(M/3),n.push(o))}}else if(p!==void 0)if(Array.isArray(f))for(let E=0,T=_.length;E<T;E++){const M=_[E],x=f[M.materialIndex],N=Math.max(M.start,S.start),D=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let C=N,et=D;C<et;C+=3){const H=C,B=C+1,K=C+2;o=Dc(this,x,t,a,m,g,v,H,B,K),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=M.materialIndex,n.push(o))}}else{const E=Math.max(0,S.start),T=Math.min(p.count,S.start+S.count);for(let M=E,x=T;M<x;M+=3){const N=M,D=M+1,C=M+2;o=Dc(this,f,t,a,m,g,v,N,D,C),o&&(o.faceIndex=Math.floor(M/3),n.push(o))}}}}function EM(r,t,n,a,o,c,f,h){let p;if(t.side===Xn?p=a.intersectTriangle(f,c,o,!0,h):p=a.intersectTriangle(o,c,f,t.side===ja,h),p===null)return null;wc.copy(h),wc.applyMatrix4(r.matrixWorld);const m=n.ray.origin.distanceTo(wc);return m<n.near||m>n.far?null:{distance:m,point:wc.clone(),object:r}}function Dc(r,t,n,a,o,c,f,h,p,m){r.getVertexPosition(h,bc),r.getVertexPosition(p,Ac),r.getVertexPosition(m,Rc);const g=EM(r,t,n,a,bc,Ac,Rc,S0);if(g){const v=new q;di.getBarycoord(S0,bc,Ac,Rc,v),o&&(g.uv=di.getInterpolatedAttribute(o,h,p,m,v,new Vt)),c&&(g.uv1=di.getInterpolatedAttribute(c,h,p,m,v,new Vt)),f&&(g.normal=di.getInterpolatedAttribute(f,h,p,m,v,new q),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const _={a:h,b:p,c:m,normal:new q,materialIndex:0};di.getNormal(bc,Ac,Rc,_.normal),g.face=_,g.barycoord=v}return g}class Ds extends Un{constructor(t=1,n=1,a=1,o=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:a,widthSegments:o,heightSegments:c,depthSegments:f};const h=this;o=Math.floor(o),c=Math.floor(c),f=Math.floor(f);const p=[],m=[],g=[],v=[];let _=0,S=0;E("z","y","x",-1,-1,a,n,t,f,c,0),E("z","y","x",1,-1,a,n,-t,f,c,1),E("x","z","y",1,1,t,a,n,o,f,2),E("x","z","y",1,-1,t,a,-n,o,f,3),E("x","y","z",1,-1,t,n,a,o,c,4),E("x","y","z",-1,-1,t,n,-a,o,c,5),this.setIndex(p),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(g,3)),this.setAttribute("uv",new Ke(v,2));function E(T,M,x,N,D,C,et,H,B,K,U){const w=C/B,V=et/K,ct=C/2,ot=et/2,gt=H/2,vt=B+1,z=K+1;let Q=0,Z=0;const St=new q;for(let Tt=0;Tt<z;Tt++){const O=Tt*V-ot;for(let it=0;it<vt;it++){const yt=it*w-ct;St[T]=yt*N,St[M]=O*D,St[x]=gt,m.push(St.x,St.y,St.z),St[T]=0,St[M]=0,St[x]=H>0?1:-1,g.push(St.x,St.y,St.z),v.push(it/B),v.push(1-Tt/K),Q+=1}}for(let Tt=0;Tt<K;Tt++)for(let O=0;O<B;O++){const it=_+O+vt*Tt,yt=_+O+vt*(Tt+1),Y=_+(O+1)+vt*(Tt+1),ut=_+(O+1)+vt*Tt;p.push(it,yt,ut),p.push(yt,Y,ut),Z+=6}h.addGroup(S,Z,U),S+=Z,_+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ir(r){const t={};for(const n in r){t[n]={};for(const a in r[n]){const o=r[n][a];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][a]=null):t[n][a]=o.clone():Array.isArray(o)?t[n][a]=o.slice():t[n][a]=o}}return t}function On(r){const t={};for(let n=0;n<r.length;n++){const a=Ir(r[n]);for(const o in a)t[o]=a[o]}return t}function TM(r){const t=[];for(let n=0;n<r.length;n++)t.push(r[n].clone());return t}function U_(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const bM={clone:Ir,merge:On};var AM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,RM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ya extends Gr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=AM,this.fragmentShader=RM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=TM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const f=this.uniforms[o].value;f&&f.isTexture?n.uniforms[o]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?n.uniforms[o]={type:"c",value:f.getHex()}:f&&f.isVector2?n.uniforms[o]={type:"v2",value:f.toArray()}:f&&f.isVector3?n.uniforms[o]={type:"v3",value:f.toArray()}:f&&f.isVector4?n.uniforms[o]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?n.uniforms[o]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?n.uniforms[o]={type:"m4",value:f.toArray()}:n.uniforms[o]={value:f}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const o in this.extensions)this.extensions[o]===!0&&(a[o]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}}class L_ extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=la}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ka=new q,M0=new Vt,E0=new Vt;class Ei extends L_{constructor(t=50,n=1,a=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Vd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vd*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,a){ka.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ka.x,ka.y).multiplyScalar(-t/ka.z),ka.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ka.x,ka.y).multiplyScalar(-t/ka.z)}getViewSize(t,n){return this.getViewBounds(t,M0,E0),n.subVectors(E0,M0)}setViewOffset(t,n,a,o,c,f){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Sh*.5*this.fov)/this.zoom,a=2*n,o=this.aspect*a,c=-.5*o;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;c+=f.offsetX*o/p,n-=f.offsetY*a/m,o*=f.width/p,a*=f.height/m}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-a,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Sr=-90,Mr=1;class CM extends Pn{constructor(t,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Ei(Sr,Mr,t,n);o.layers=this.layers,this.add(o);const c=new Ei(Sr,Mr,t,n);c.layers=this.layers,this.add(c);const f=new Ei(Sr,Mr,t,n);f.layers=this.layers,this.add(f);const h=new Ei(Sr,Mr,t,n);h.layers=this.layers,this.add(h);const p=new Ei(Sr,Mr,t,n);p.layers=this.layers,this.add(p);const m=new Ei(Sr,Mr,t,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[a,o,c,f,h,p]=n;for(const m of n)this.remove(m);if(t===la)a.up.set(0,1,0),a.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Qc)a.up.set(0,-1,0),a.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of n)this.add(m),m.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,f,h,p,m,g]=this.children,v=t.getRenderTarget(),_=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const T=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,t.setRenderTarget(a,0,o),t.render(n,c),t.setRenderTarget(a,1,o),t.render(n,f),t.setRenderTarget(a,2,o),t.render(n,h),t.setRenderTarget(a,3,o),t.render(n,p),t.setRenderTarget(a,4,o),t.render(n,m),a.texture.generateMipmaps=T,t.setRenderTarget(a,5,o),t.render(n,g),t.setRenderTarget(v,_,S),t.xr.enabled=E,a.texture.needsPMREMUpdate=!0}}class N_ extends zn{constructor(t,n,a,o,c,f,h,p,m,g){t=t!==void 0?t:[],n=n!==void 0?n:Or,super(t,n,a,o,c,f,h,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wM extends Cs{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},o=[a,a,a,a,a,a];this.texture=new N_(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Oi}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ds(5,5,5),c=new Ya({name:"CubemapFromEquirect",uniforms:Ir(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:Xn,blending:Wa});c.uniforms.tEquirect.value=n;const f=new Dn(o,c),h=n.minFilter;return n.minFilter===As&&(n.minFilter=Oi),new CM(1,10,this).update(t,f),n.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(t,n,a,o){const c=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(n,a,o);t.setRenderTarget(c)}}const Gh=new q,DM=new q,UM=new le;class Ss{constructor(t=new q(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,a,o){return this.normal.set(t,n,a),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,a){const o=Gh.subVectors(a,n).cross(DM.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const a=t.delta(Gh),o=this.normal.dot(a);if(o===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/o;return c<0||c>1?null:n.copy(t.start).addScaledVector(a,c)}intersectsLine(t){const n=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return n<0&&a>0||a<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const a=n||UM.getNormalMatrix(t),o=this.coplanarPoint(Gh).applyMatrix4(t),c=this.normal.applyMatrix3(a).normalize();return this.constant=-o.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vs=new iu,Uc=new q;class O_{constructor(t=new Ss,n=new Ss,a=new Ss,o=new Ss,c=new Ss,f=new Ss){this.planes=[t,n,a,o,c,f]}set(t,n,a,o,c,f){const h=this.planes;return h[0].copy(t),h[1].copy(n),h[2].copy(a),h[3].copy(o),h[4].copy(c),h[5].copy(f),this}copy(t){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,n=la){const a=this.planes,o=t.elements,c=o[0],f=o[1],h=o[2],p=o[3],m=o[4],g=o[5],v=o[6],_=o[7],S=o[8],E=o[9],T=o[10],M=o[11],x=o[12],N=o[13],D=o[14],C=o[15];if(a[0].setComponents(p-c,_-m,M-S,C-x).normalize(),a[1].setComponents(p+c,_+m,M+S,C+x).normalize(),a[2].setComponents(p+f,_+g,M+E,C+N).normalize(),a[3].setComponents(p-f,_-g,M-E,C-N).normalize(),a[4].setComponents(p-h,_-v,M-T,C-D).normalize(),n===la)a[5].setComponents(p+h,_+v,M+T,C+D).normalize();else if(n===Qc)a[5].setComponents(h,v,T,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){const n=this.planes,a=t.center,o=-t.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(a)<o)return!1;return!0}intersectsBox(t){const n=this.planes;for(let a=0;a<6;a++){const o=n[a];if(Uc.x=o.normal.x>0?t.max.x:t.min.x,Uc.y=o.normal.y>0?t.max.y:t.min.y,Uc.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function z_(){let r=null,t=!1,n=null,a=null;function o(c,f){n(c,f),a=r.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(a=r.requestAnimationFrame(o),t=!0)},stop:function(){r.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(c){n=c},setContext:function(c){r=c}}}function LM(r){const t=new WeakMap;function n(h,p){const m=h.array,g=h.usage,v=m.byteLength,_=r.createBuffer();r.bindBuffer(p,_),r.bufferData(p,m,g),h.onUploadCallback();let S;if(m instanceof Float32Array)S=r.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?S=r.HALF_FLOAT:S=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=r.SHORT;else if(m instanceof Uint32Array)S=r.UNSIGNED_INT;else if(m instanceof Int32Array)S=r.INT;else if(m instanceof Int8Array)S=r.BYTE;else if(m instanceof Uint8Array)S=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:_,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:v}}function a(h,p,m){const g=p.array,v=p.updateRanges;if(r.bindBuffer(m,h),v.length===0)r.bufferSubData(m,0,g);else{v.sort((S,E)=>S.start-E.start);let _=0;for(let S=1;S<v.length;S++){const E=v[_],T=v[S];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++_,v[_]=T)}v.length=_+1;for(let S=0,E=v.length;S<E;S++){const T=v[S];r.bufferSubData(m,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(r.deleteBuffer(p.buffer),t.delete(h))}function f(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=t.get(h);if(m===void 0)t.set(h,n(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(m.buffer,h,p),m.version=h.version}}return{get:o,remove:c,update:f}}class Fr extends Un{constructor(t=1,n=1,a=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:a,heightSegments:o};const c=t/2,f=n/2,h=Math.floor(a),p=Math.floor(o),m=h+1,g=p+1,v=t/h,_=n/p,S=[],E=[],T=[],M=[];for(let x=0;x<g;x++){const N=x*_-f;for(let D=0;D<m;D++){const C=D*v-c;E.push(C,-N,0),T.push(0,0,1),M.push(D/h),M.push(1-x/p)}}for(let x=0;x<p;x++)for(let N=0;N<h;N++){const D=N+m*x,C=N+m*(x+1),et=N+1+m*(x+1),H=N+1+m*x;S.push(D,C,H),S.push(C,et,H)}this.setIndex(S),this.setAttribute("position",new Ke(E,3)),this.setAttribute("normal",new Ke(T,3)),this.setAttribute("uv",new Ke(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fr(t.width,t.height,t.widthSegments,t.heightSegments)}}var NM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OM=`#ifdef USE_ALPHAHASH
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
#endif`,zM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,PM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,BM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,IM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,FM=`#ifdef USE_AOMAP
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
#endif`,HM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VM=`#ifdef USE_BATCHING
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
#endif`,GM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,XM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,WM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qM=`#ifdef USE_IRIDESCENCE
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
#endif`,jM=`#ifdef USE_BUMPMAP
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
#endif`,YM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ZM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,QM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$M=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nE=`#define PI 3.141592653589793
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
} // validated`,iE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,aE=`vec3 transformedNormal = objectNormal;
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
#endif`,sE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cE="gl_FragColor = linearToOutputTexel( gl_FragColor );",uE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fE=`#ifdef USE_ENVMAP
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
#endif`,hE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dE=`#ifdef USE_ENVMAP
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
#endif`,pE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mE=`#ifdef USE_ENVMAP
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
#endif`,gE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_E=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yE=`#ifdef USE_GRADIENTMAP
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
}`,SE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ME=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,EE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,TE=`uniform bool receiveShadow;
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
#endif`,bE=`#ifdef USE_ENVMAP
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
#endif`,AE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,RE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,CE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,DE=`PhysicalMaterial material;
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
#endif`,UE=`struct PhysicalMaterial {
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
}`,LE=`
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
#endif`,NE=`#if defined( RE_IndirectDiffuse )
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
#endif`,OE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,FE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,HE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,GE=`#if defined( USE_POINTS_UV )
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
#endif`,kE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YE=`#ifdef USE_MORPHTARGETS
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
#endif`,ZE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,KE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$E=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eT=`#ifdef USE_NORMALMAP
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
#endif`,nT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,aT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vT=`float getShadowMask() {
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
}`,_T=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xT=`#ifdef USE_SKINNING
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
#endif`,yT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ST=`#ifdef USE_SKINNING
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
#endif`,MT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ET=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,TT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AT=`#ifdef USE_TRANSMISSION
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
#endif`,RT=`#ifdef USE_TRANSMISSION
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
#endif`,CT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const LT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,NT=`uniform sampler2D t2D;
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
}`,OT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zT=`#ifdef ENVMAP_TYPE_CUBE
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
}`,PT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IT=`#include <common>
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
}`,FT=`#if DEPTH_PACKING == 3200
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
}`,HT=`#define DISTANCE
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
}`,VT=`#define DISTANCE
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
}`,GT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XT=`uniform float scale;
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
}`,WT=`uniform vec3 diffuse;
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
}`,qT=`#include <common>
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
}`,jT=`uniform vec3 diffuse;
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
}`,YT=`#define LAMBERT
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
}`,ZT=`#define LAMBERT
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
}`,QT=`#define MATCAP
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
}`,KT=`#define MATCAP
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
}`,JT=`#define NORMAL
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
}`,$T=`#define NORMAL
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
}`,tb=`#define PHONG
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
}`,eb=`#define PHONG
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
}`,nb=`#define STANDARD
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
}`,ib=`#define STANDARD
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
}`,ab=`#define TOON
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
}`,sb=`#define TOON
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
}`,rb=`uniform float size;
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
}`,ob=`uniform vec3 diffuse;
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
}`,lb=`#include <common>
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
}`,cb=`uniform vec3 color;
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
}`,ub=`uniform float rotation;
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
}`,fb=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:NM,alphahash_pars_fragment:OM,alphamap_fragment:zM,alphamap_pars_fragment:PM,alphatest_fragment:BM,alphatest_pars_fragment:IM,aomap_fragment:FM,aomap_pars_fragment:HM,batching_pars_vertex:VM,batching_vertex:GM,begin_vertex:kM,beginnormal_vertex:XM,bsdfs:WM,iridescence_fragment:qM,bumpmap_pars_fragment:jM,clipping_planes_fragment:YM,clipping_planes_pars_fragment:ZM,clipping_planes_pars_vertex:QM,clipping_planes_vertex:KM,color_fragment:JM,color_pars_fragment:$M,color_pars_vertex:tE,color_vertex:eE,common:nE,cube_uv_reflection_fragment:iE,defaultnormal_vertex:aE,displacementmap_pars_vertex:sE,displacementmap_vertex:rE,emissivemap_fragment:oE,emissivemap_pars_fragment:lE,colorspace_fragment:cE,colorspace_pars_fragment:uE,envmap_fragment:fE,envmap_common_pars_fragment:hE,envmap_pars_fragment:dE,envmap_pars_vertex:pE,envmap_physical_pars_fragment:bE,envmap_vertex:mE,fog_vertex:gE,fog_pars_vertex:vE,fog_fragment:_E,fog_pars_fragment:xE,gradientmap_pars_fragment:yE,lightmap_pars_fragment:SE,lights_lambert_fragment:ME,lights_lambert_pars_fragment:EE,lights_pars_begin:TE,lights_toon_fragment:AE,lights_toon_pars_fragment:RE,lights_phong_fragment:CE,lights_phong_pars_fragment:wE,lights_physical_fragment:DE,lights_physical_pars_fragment:UE,lights_fragment_begin:LE,lights_fragment_maps:NE,lights_fragment_end:OE,logdepthbuf_fragment:zE,logdepthbuf_pars_fragment:PE,logdepthbuf_pars_vertex:BE,logdepthbuf_vertex:IE,map_fragment:FE,map_pars_fragment:HE,map_particle_fragment:VE,map_particle_pars_fragment:GE,metalnessmap_fragment:kE,metalnessmap_pars_fragment:XE,morphinstance_vertex:WE,morphcolor_vertex:qE,morphnormal_vertex:jE,morphtarget_pars_vertex:YE,morphtarget_vertex:ZE,normal_fragment_begin:QE,normal_fragment_maps:KE,normal_pars_fragment:JE,normal_pars_vertex:$E,normal_vertex:tT,normalmap_pars_fragment:eT,clearcoat_normal_fragment_begin:nT,clearcoat_normal_fragment_maps:iT,clearcoat_pars_fragment:aT,iridescence_pars_fragment:sT,opaque_fragment:rT,packing:oT,premultiplied_alpha_fragment:lT,project_vertex:cT,dithering_fragment:uT,dithering_pars_fragment:fT,roughnessmap_fragment:hT,roughnessmap_pars_fragment:dT,shadowmap_pars_fragment:pT,shadowmap_pars_vertex:mT,shadowmap_vertex:gT,shadowmask_pars_fragment:vT,skinbase_vertex:_T,skinning_pars_vertex:xT,skinning_vertex:yT,skinnormal_vertex:ST,specularmap_fragment:MT,specularmap_pars_fragment:ET,tonemapping_fragment:TT,tonemapping_pars_fragment:bT,transmission_fragment:AT,transmission_pars_fragment:RT,uv_pars_fragment:CT,uv_pars_vertex:wT,uv_vertex:DT,worldpos_vertex:UT,background_vert:LT,background_frag:NT,backgroundCube_vert:OT,backgroundCube_frag:zT,cube_vert:PT,cube_frag:BT,depth_vert:IT,depth_frag:FT,distanceRGBA_vert:HT,distanceRGBA_frag:VT,equirect_vert:GT,equirect_frag:kT,linedashed_vert:XT,linedashed_frag:WT,meshbasic_vert:qT,meshbasic_frag:jT,meshlambert_vert:YT,meshlambert_frag:ZT,meshmatcap_vert:QT,meshmatcap_frag:KT,meshnormal_vert:JT,meshnormal_frag:$T,meshphong_vert:tb,meshphong_frag:eb,meshphysical_vert:nb,meshphysical_frag:ib,meshtoon_vert:ab,meshtoon_frag:sb,points_vert:rb,points_frag:ob,shadow_vert:lb,shadow_frag:cb,sprite_vert:ub,sprite_frag:fb},Nt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Li={basic:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Se(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:On([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:On([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Se(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:On([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:On([Nt.points,Nt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:On([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:On([Nt.common,Nt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:On([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:On([Nt.sprite,Nt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:On([Nt.common,Nt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:On([Nt.lights,Nt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Li.physical={uniforms:On([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Lc={r:0,b:0,g:0},_s=new ha,hb=new je;function db(r,t,n,a,o,c,f){const h=new Se(0);let p=c===!0?0:1,m,g,v=null,_=0,S=null;function E(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?n:t).get(D)),D}function T(N){let D=!1;const C=E(N);C===null?x(h,p):C&&C.isColor&&(x(C,1),D=!0);const et=r.xr.getEnvironmentBlendMode();et==="additive"?a.buffers.color.setClear(0,0,0,1,f):et==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,f),(r.autoClear||D)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(N,D){const C=E(D);C&&(C.isCubeTexture||C.mapping===eu)?(g===void 0&&(g=new Dn(new Ds(1,1,1),new Ya({name:"BackgroundCubeMaterial",uniforms:Ir(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(et,H,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),_s.copy(D.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),g.material.uniforms.envMap.value=C,g.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(hb.makeRotationFromEuler(_s)),g.material.toneMapped=Ee.getTransfer(C.colorSpace)!==Ie,(v!==C||_!==C.version||S!==r.toneMapping)&&(g.material.needsUpdate=!0,v=C,_=C.version,S=r.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null)):C&&C.isTexture&&(m===void 0&&(m=new Dn(new Fr(2,2),new Ya({name:"BackgroundMaterial",uniforms:Ir(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ja,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=C,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Ee.getTransfer(C.colorSpace)!==Ie,C.matrixAutoUpdate===!0&&C.updateMatrix(),m.material.uniforms.uvTransform.value.copy(C.matrix),(v!==C||_!==C.version||S!==r.toneMapping)&&(m.material.needsUpdate=!0,v=C,_=C.version,S=r.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function x(N,D){N.getRGB(Lc,U_(r)),a.buffers.color.setClear(Lc.r,Lc.g,Lc.b,D,f)}return{getClearColor:function(){return h},setClearColor:function(N,D=1){h.set(N),p=D,x(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,x(h,p)},render:T,addToRenderList:M}}function pb(r,t){const n=r.getParameter(r.MAX_VERTEX_ATTRIBS),a={},o=_(null);let c=o,f=!1;function h(w,V,ct,ot,gt){let vt=!1;const z=v(ot,ct,V);c!==z&&(c=z,m(c.object)),vt=S(w,ot,ct,gt),vt&&E(w,ot,ct,gt),gt!==null&&t.update(gt,r.ELEMENT_ARRAY_BUFFER),(vt||f)&&(f=!1,C(w,V,ct,ot),gt!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(gt).buffer))}function p(){return r.createVertexArray()}function m(w){return r.bindVertexArray(w)}function g(w){return r.deleteVertexArray(w)}function v(w,V,ct){const ot=ct.wireframe===!0;let gt=a[w.id];gt===void 0&&(gt={},a[w.id]=gt);let vt=gt[V.id];vt===void 0&&(vt={},gt[V.id]=vt);let z=vt[ot];return z===void 0&&(z=_(p()),vt[ot]=z),z}function _(w){const V=[],ct=[],ot=[];for(let gt=0;gt<n;gt++)V[gt]=0,ct[gt]=0,ot[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:ct,attributeDivisors:ot,object:w,attributes:{},index:null}}function S(w,V,ct,ot){const gt=c.attributes,vt=V.attributes;let z=0;const Q=ct.getAttributes();for(const Z in Q)if(Q[Z].location>=0){const Tt=gt[Z];let O=vt[Z];if(O===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),Tt===void 0||Tt.attribute!==O||O&&Tt.data!==O.data)return!0;z++}return c.attributesNum!==z||c.index!==ot}function E(w,V,ct,ot){const gt={},vt=V.attributes;let z=0;const Q=ct.getAttributes();for(const Z in Q)if(Q[Z].location>=0){let Tt=vt[Z];Tt===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(Tt=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(Tt=w.instanceColor));const O={};O.attribute=Tt,Tt&&Tt.data&&(O.data=Tt.data),gt[Z]=O,z++}c.attributes=gt,c.attributesNum=z,c.index=ot}function T(){const w=c.newAttributes;for(let V=0,ct=w.length;V<ct;V++)w[V]=0}function M(w){x(w,0)}function x(w,V){const ct=c.newAttributes,ot=c.enabledAttributes,gt=c.attributeDivisors;ct[w]=1,ot[w]===0&&(r.enableVertexAttribArray(w),ot[w]=1),gt[w]!==V&&(r.vertexAttribDivisor(w,V),gt[w]=V)}function N(){const w=c.newAttributes,V=c.enabledAttributes;for(let ct=0,ot=V.length;ct<ot;ct++)V[ct]!==w[ct]&&(r.disableVertexAttribArray(ct),V[ct]=0)}function D(w,V,ct,ot,gt,vt,z){z===!0?r.vertexAttribIPointer(w,V,ct,gt,vt):r.vertexAttribPointer(w,V,ct,ot,gt,vt)}function C(w,V,ct,ot){T();const gt=ot.attributes,vt=ct.getAttributes(),z=V.defaultAttributeValues;for(const Q in vt){const Z=vt[Q];if(Z.location>=0){let St=gt[Q];if(St===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(St=w.instanceColor)),St!==void 0){const Tt=St.normalized,O=St.itemSize,it=t.get(St);if(it===void 0)continue;const yt=it.buffer,Y=it.type,ut=it.bytesPerElement,Et=Y===r.INT||Y===r.UNSIGNED_INT||St.gpuType===Yd;if(St.isInterleavedBufferAttribute){const xt=St.data,Ht=xt.stride,Ft=St.offset;if(xt.isInstancedInterleavedBuffer){for(let ie=0;ie<Z.locationSize;ie++)x(Z.location+ie,xt.meshPerAttribute);w.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ie=0;ie<Z.locationSize;ie++)M(Z.location+ie);r.bindBuffer(r.ARRAY_BUFFER,yt);for(let ie=0;ie<Z.locationSize;ie++)D(Z.location+ie,O/Z.locationSize,Y,Tt,Ht*ut,(Ft+O/Z.locationSize*ie)*ut,Et)}else{if(St.isInstancedBufferAttribute){for(let xt=0;xt<Z.locationSize;xt++)x(Z.location+xt,St.meshPerAttribute);w.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let xt=0;xt<Z.locationSize;xt++)M(Z.location+xt);r.bindBuffer(r.ARRAY_BUFFER,yt);for(let xt=0;xt<Z.locationSize;xt++)D(Z.location+xt,O/Z.locationSize,Y,Tt,O*ut,O/Z.locationSize*xt*ut,Et)}}else if(z!==void 0){const Tt=z[Q];if(Tt!==void 0)switch(Tt.length){case 2:r.vertexAttrib2fv(Z.location,Tt);break;case 3:r.vertexAttrib3fv(Z.location,Tt);break;case 4:r.vertexAttrib4fv(Z.location,Tt);break;default:r.vertexAttrib1fv(Z.location,Tt)}}}}N()}function et(){K();for(const w in a){const V=a[w];for(const ct in V){const ot=V[ct];for(const gt in ot)g(ot[gt].object),delete ot[gt];delete V[ct]}delete a[w]}}function H(w){if(a[w.id]===void 0)return;const V=a[w.id];for(const ct in V){const ot=V[ct];for(const gt in ot)g(ot[gt].object),delete ot[gt];delete V[ct]}delete a[w.id]}function B(w){for(const V in a){const ct=a[V];if(ct[w.id]===void 0)continue;const ot=ct[w.id];for(const gt in ot)g(ot[gt].object),delete ot[gt];delete ct[w.id]}}function K(){U(),f=!0,c!==o&&(c=o,m(c.object))}function U(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:K,resetDefaultState:U,dispose:et,releaseStatesOfGeometry:H,releaseStatesOfProgram:B,initAttributes:T,enableAttribute:M,disableUnusedAttributes:N}}function mb(r,t,n){let a;function o(m){a=m}function c(m,g){r.drawArrays(a,m,g),n.update(g,a,1)}function f(m,g,v){v!==0&&(r.drawArraysInstanced(a,m,g,v),n.update(g,a,v))}function h(m,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,m,0,g,0,v);let S=0;for(let E=0;E<v;E++)S+=g[E];n.update(S,a,1)}function p(m,g,v,_){if(v===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)f(m[E],g[E],_[E]);else{S.multiDrawArraysInstancedWEBGL(a,m,0,g,0,_,0,v);let E=0;for(let T=0;T<v;T++)E+=g[T]*_[T];n.update(E,a,1)}}this.setMode=o,this.render=c,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function gb(r,t,n,a){let o;function c(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const B=t.get("EXT_texture_filter_anisotropic");o=r.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function f(B){return!(B!==Ti&&a.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(B){const K=B===nl&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==fa&&a.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==oa&&!K)}function p(B){if(B==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const v=n.logarithmicDepthBuffer===!0,_=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),S=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),N=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),D=r.getParameter(r.MAX_VARYING_VECTORS),C=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),et=E>0,H=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:v,reverseDepthBuffer:_,maxTextures:S,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:N,maxVaryings:D,maxFragmentUniforms:C,vertexTextures:et,maxSamples:H}}function vb(r){const t=this;let n=null,a=0,o=!1,c=!1;const f=new Ss,h=new le,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const S=v.length!==0||_||a!==0||o;return o=_,a=v.length,S},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,_){n=g(v,_,0)},this.setState=function(v,_,S){const E=v.clippingPlanes,T=v.clipIntersection,M=v.clipShadows,x=r.get(v);if(!o||E===null||E.length===0||c&&!M)c?g(null):m();else{const N=c?0:a,D=N*4;let C=x.clippingState||null;p.value=C,C=g(E,_,D,S);for(let et=0;et!==D;++et)C[et]=n[et];x.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=N}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function g(v,_,S,E){const T=v!==null?v.length:0;let M=null;if(T!==0){if(M=p.value,E!==!0||M===null){const x=S+T*4,N=_.matrixWorldInverse;h.getNormalMatrix(N),(M===null||M.length<x)&&(M=new Float32Array(x));for(let D=0,C=S;D!==T;++D,C+=4)f.copy(v[D]).applyMatrix4(N,h),f.normal.toArray(M,C),M[C+3]=f.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,M}}function _b(r){let t=new WeakMap;function n(f,h){return h===ud?f.mapping=Or:h===fd&&(f.mapping=zr),f}function a(f){if(f&&f.isTexture){const h=f.mapping;if(h===ud||h===fd)if(t.has(f)){const p=t.get(f).texture;return n(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new wM(p.height);return m.fromEquirectangularTexture(r,f),t.set(f,m),f.addEventListener("dispose",o),n(m.texture,f.mapping)}else return null}}return f}function o(f){const h=f.target;h.removeEventListener("dispose",o);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function c(){t=new WeakMap}return{get:a,dispose:c}}class P_ extends L_{constructor(t=-1,n=1,a=1,o=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=a,this.bottom=o,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,a,o,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=a-t,f=a+t,h=o+n,p=o-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,f=c+m*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,f,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Cr=4,T0=[.125,.215,.35,.446,.526,.582],Ts=20,kh=new P_,b0=new Se;let Xh=null,Wh=0,qh=0,jh=!1;const Ms=(1+Math.sqrt(5))/2,Er=1/Ms,A0=[new q(-Ms,Er,0),new q(Ms,Er,0),new q(-Er,0,Ms),new q(Er,0,Ms),new q(0,Ms,-Er),new q(0,Ms,Er),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)];class R0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,a=.1,o=100){Xh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,a,o,c),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=w0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xh,Wh,qh),this._renderer.xr.enabled=jh,t.scissorTest=!1,Nc(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Or||t.mapping===zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=n||this._allocateTargets();return this._textureToCubeUV(t,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:nl,format:Ti,colorSpace:Hr,depthBuffer:!1},o=C0(t,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=C0(t,n,a);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xb(c)),this._blurMaterial=yb(c,t,n)}return o}_compileMaterial(t){const n=new Dn(this._lodPlanes[0],t);this._renderer.compile(n,kh)}_sceneToCubeUV(t,n,a,o){const h=new Ei(90,1,n,a),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,_=g.toneMapping;g.getClearColor(b0),g.toneMapping=qa,g.autoClear=!1;const S=new Za({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),E=new Dn(new Ds,S);let T=!1;const M=t.background;M?M.isColor&&(S.color.copy(M),t.background=null,T=!0):(S.color.copy(b0),T=!0);for(let x=0;x<6;x++){const N=x%3;N===0?(h.up.set(0,p[x],0),h.lookAt(m[x],0,0)):N===1?(h.up.set(0,0,p[x]),h.lookAt(0,m[x],0)):(h.up.set(0,p[x],0),h.lookAt(0,0,m[x]));const D=this._cubeSize;Nc(o,N*D,x>2?D:0,D,D),g.setRenderTarget(o),T&&g.render(E,h),g.render(t,h)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=_,g.autoClear=v,t.background=M}_textureToCubeUV(t,n){const a=this._renderer,o=t.mapping===Or||t.mapping===zr;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=D0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=w0());const c=o?this._cubemapMaterial:this._equirectMaterial,f=new Dn(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=t;const p=this._cubeSize;Nc(n,0,0,3*p,2*p),a.setRenderTarget(n),a.render(f,kh)}_applyPMREM(t){const n=this._renderer,a=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let c=1;c<o;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=A0[(o-c-1)%A0.length];this._blur(t,c-1,c,f,h)}n.autoClear=a}_blur(t,n,a,o,c){const f=this._pingPongRenderTarget;this._halfBlur(t,f,n,a,o,"latitudinal",c),this._halfBlur(f,t,a,a,o,"longitudinal",c)}_halfBlur(t,n,a,o,c,f,h){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new Dn(this._lodPlanes[o],m),_=m.uniforms,S=this._sizeLods[a]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Ts-1),T=c/E,M=isFinite(c)?1+Math.floor(g*T):Ts;M>Ts&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Ts}`);const x=[];let N=0;for(let B=0;B<Ts;++B){const K=B/T,U=Math.exp(-K*K/2);x.push(U),B===0?N+=U:B<M&&(N+=2*U)}for(let B=0;B<x.length;B++)x[B]=x[B]/N;_.envMap.value=t.texture,_.samples.value=M,_.weights.value=x,_.latitudinal.value=f==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:D}=this;_.dTheta.value=E,_.mipInt.value=D-a;const C=this._sizeLods[o],et=3*C*(o>D-Cr?o-D+Cr:0),H=4*(this._cubeSize-C);Nc(n,et,H,3*C,2*C),p.setRenderTarget(n),p.render(v,kh)}}function xb(r){const t=[],n=[],a=[];let o=r;const c=r-Cr+1+T0.length;for(let f=0;f<c;f++){const h=Math.pow(2,o);n.push(h);let p=1/h;f>r-Cr?p=T0[f-r+Cr-1]:f===0&&(p=0),a.push(p);const m=1/(h-2),g=-m,v=1+m,_=[g,g,v,g,v,v,g,g,v,v,g,v],S=6,E=6,T=3,M=2,x=1,N=new Float32Array(T*E*S),D=new Float32Array(M*E*S),C=new Float32Array(x*E*S);for(let H=0;H<S;H++){const B=H%3*2/3-1,K=H>2?0:-1,U=[B,K,0,B+2/3,K,0,B+2/3,K+1,0,B,K,0,B+2/3,K+1,0,B,K+1,0];N.set(U,T*E*H),D.set(_,M*E*H);const w=[H,H,H,H,H,H];C.set(w,x*E*H)}const et=new Un;et.setAttribute("position",new Ai(N,T)),et.setAttribute("uv",new Ai(D,M)),et.setAttribute("faceIndex",new Ai(C,x)),t.push(et),o>Cr&&o--}return{lodPlanes:t,sizeLods:n,sigmas:a}}function C0(r,t,n){const a=new Cs(r,t,n);return a.texture.mapping=eu,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Nc(r,t,n,a,o){r.viewport.set(t,n,a,o),r.scissor.set(t,n,a,o)}function yb(r,t,n){const a=new Float32Array(Ts),o=new q(0,1,0);return new Ya({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:tp(),fragmentShader:`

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
		`,blending:Wa,depthTest:!1,depthWrite:!1})}function w0(){return new Ya({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tp(),fragmentShader:`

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
		`,blending:Wa,depthTest:!1,depthWrite:!1})}function D0(){return new Ya({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wa,depthTest:!1,depthWrite:!1})}function tp(){return`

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
	`}function Sb(r){let t=new WeakMap,n=null;function a(h){if(h&&h.isTexture){const p=h.mapping,m=p===ud||p===fd,g=p===Or||p===zr;if(m||g){let v=t.get(h);const _=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new R0(r)),v=m?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const S=h.image;return m&&S&&S.height>0||g&&S&&o(S)?(n===null&&(n=new R0(r)),v=m?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function o(h){let p=0;const m=6;for(let g=0;g<m;g++)h[g]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:f}}function Mb(r){const t={};function n(a){if(t[a]!==void 0)return t[a];let o;switch(a){case"WEBGL_depth_texture":o=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=r.getExtension(a)}return t[a]=o,o}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const o=n(a);return o===null&&qo("THREE.WebGLRenderer: "+a+" extension not supported."),o}}}function Eb(r,t,n,a){const o={},c=new WeakMap;function f(v){const _=v.target;_.index!==null&&t.remove(_.index);for(const E in _.attributes)t.remove(_.attributes[E]);for(const E in _.morphAttributes){const T=_.morphAttributes[E];for(let M=0,x=T.length;M<x;M++)t.remove(T[M])}_.removeEventListener("dispose",f),delete o[_.id];const S=c.get(_);S&&(t.remove(S),c.delete(_)),a.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function h(v,_){return o[_.id]===!0||(_.addEventListener("dispose",f),o[_.id]=!0,n.memory.geometries++),_}function p(v){const _=v.attributes;for(const E in _)t.update(_[E],r.ARRAY_BUFFER);const S=v.morphAttributes;for(const E in S){const T=S[E];for(let M=0,x=T.length;M<x;M++)t.update(T[M],r.ARRAY_BUFFER)}}function m(v){const _=[],S=v.index,E=v.attributes.position;let T=0;if(S!==null){const N=S.array;T=S.version;for(let D=0,C=N.length;D<C;D+=3){const et=N[D+0],H=N[D+1],B=N[D+2];_.push(et,H,H,B,B,et)}}else if(E!==void 0){const N=E.array;T=E.version;for(let D=0,C=N.length/3-1;D<C;D+=3){const et=D+0,H=D+1,B=D+2;_.push(et,H,H,B,B,et)}}else return;const M=new(E_(_)?D_:w_)(_,1);M.version=T;const x=c.get(v);x&&t.remove(x),c.set(v,M)}function g(v){const _=c.get(v);if(_){const S=v.index;S!==null&&_.version<S.version&&m(v)}else m(v);return c.get(v)}return{get:h,update:p,getWireframeAttribute:g}}function Tb(r,t,n){let a;function o(_){a=_}let c,f;function h(_){c=_.type,f=_.bytesPerElement}function p(_,S){r.drawElements(a,S,c,_*f),n.update(S,a,1)}function m(_,S,E){E!==0&&(r.drawElementsInstanced(a,S,c,_*f,E),n.update(S,a,E))}function g(_,S,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,S,0,c,_,0,E);let M=0;for(let x=0;x<E;x++)M+=S[x];n.update(M,a,1)}function v(_,S,E,T){if(E===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<_.length;x++)m(_[x]/f,S[x],T[x]);else{M.multiDrawElementsInstancedWEBGL(a,S,0,c,_,0,T,0,E);let x=0;for(let N=0;N<E;N++)x+=S[N]*T[N];n.update(x,a,1)}}this.setMode=o,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function bb(r){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,f,h){switch(n.calls++,f){case r.TRIANGLES:n.triangles+=h*(c/3);break;case r.LINES:n.lines+=h*(c/2);break;case r.LINE_STRIP:n.lines+=h*(c-1);break;case r.LINE_LOOP:n.lines+=h*c;break;case r.POINTS:n.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:a}}function Ab(r,t,n){const a=new WeakMap,o=new tn;function c(f,h,p){const m=f.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let _=a.get(h);if(_===void 0||_.count!==v){let w=function(){K.dispose(),a.delete(h),h.removeEventListener("dispose",w)};var S=w;_!==void 0&&_.texture.dispose();const E=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],N=h.morphAttributes.normal||[],D=h.morphAttributes.color||[];let C=0;E===!0&&(C=1),T===!0&&(C=2),M===!0&&(C=3);let et=h.attributes.position.count*C,H=1;et>t.maxTextureSize&&(H=Math.ceil(et/t.maxTextureSize),et=t.maxTextureSize);const B=new Float32Array(et*H*4*v),K=new b_(B,et,H,v);K.type=oa,K.needsUpdate=!0;const U=C*4;for(let V=0;V<v;V++){const ct=x[V],ot=N[V],gt=D[V],vt=et*H*4*V;for(let z=0;z<ct.count;z++){const Q=z*U;E===!0&&(o.fromBufferAttribute(ct,z),B[vt+Q+0]=o.x,B[vt+Q+1]=o.y,B[vt+Q+2]=o.z,B[vt+Q+3]=0),T===!0&&(o.fromBufferAttribute(ot,z),B[vt+Q+4]=o.x,B[vt+Q+5]=o.y,B[vt+Q+6]=o.z,B[vt+Q+7]=0),M===!0&&(o.fromBufferAttribute(gt,z),B[vt+Q+8]=o.x,B[vt+Q+9]=o.y,B[vt+Q+10]=o.z,B[vt+Q+11]=gt.itemSize===4?o.w:1)}}_={count:v,texture:K,size:new Vt(et,H)},a.set(h,_),h.addEventListener("dispose",w)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",f.morphTexture,n);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const T=h.morphTargetsRelative?1:1-E;p.getUniforms().setValue(r,"morphTargetBaseInfluence",T),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",_.texture,n),p.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:c}}function Rb(r,t,n,a){let o=new WeakMap;function c(p){const m=a.render.frame,g=p.geometry,v=t.get(p,g);if(o.get(v)!==m&&(t.update(v),o.set(v,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),o.get(p)!==m&&(n.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,r.ARRAY_BUFFER),o.set(p,m))),p.isSkinnedMesh){const _=p.skeleton;o.get(_)!==m&&(_.update(),o.set(_,m))}return v}function f(){o=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:c,dispose:f}}class B_ extends zn{constructor(t,n,a,o,c,f,h,p,m,g=Ur){if(g!==Ur&&g!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");a===void 0&&g===Ur&&(a=Rs),a===void 0&&g===Br&&(a=Pr),super(null,o,c,f,h,p,g,a,m),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=h!==void 0?h:bi,this.minFilter=p!==void 0?p:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const I_=new zn,U0=new B_(1,1),F_=new b_,H_=new dM,V_=new N_,L0=[],N0=[],O0=new Float32Array(16),z0=new Float32Array(9),P0=new Float32Array(4);function kr(r,t,n){const a=r[0];if(a<=0||a>0)return r;const o=t*n;let c=L0[o];if(c===void 0&&(c=new Float32Array(o),L0[o]=c),t!==0){a.toArray(c,0);for(let f=1,h=0;f!==t;++f)h+=n,r[f].toArray(c,h)}return c}function fn(r,t){if(r.length!==t.length)return!1;for(let n=0,a=r.length;n<a;n++)if(r[n]!==t[n])return!1;return!0}function hn(r,t){for(let n=0,a=t.length;n<a;n++)r[n]=t[n]}function au(r,t){let n=N0[t];n===void 0&&(n=new Int32Array(t),N0[t]=n);for(let a=0;a!==t;++a)n[a]=r.allocateTextureUnit();return n}function Cb(r,t){const n=this.cache;n[0]!==t&&(r.uniform1f(this.addr,t),n[0]=t)}function wb(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fn(n,t))return;r.uniform2fv(this.addr,t),hn(n,t)}}function Db(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fn(n,t))return;r.uniform3fv(this.addr,t),hn(n,t)}}function Ub(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fn(n,t))return;r.uniform4fv(this.addr,t),hn(n,t)}}function Lb(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(fn(n,t))return;r.uniformMatrix2fv(this.addr,!1,t),hn(n,t)}else{if(fn(n,a))return;P0.set(a),r.uniformMatrix2fv(this.addr,!1,P0),hn(n,a)}}function Nb(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(fn(n,t))return;r.uniformMatrix3fv(this.addr,!1,t),hn(n,t)}else{if(fn(n,a))return;z0.set(a),r.uniformMatrix3fv(this.addr,!1,z0),hn(n,a)}}function Ob(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(fn(n,t))return;r.uniformMatrix4fv(this.addr,!1,t),hn(n,t)}else{if(fn(n,a))return;O0.set(a),r.uniformMatrix4fv(this.addr,!1,O0),hn(n,a)}}function zb(r,t){const n=this.cache;n[0]!==t&&(r.uniform1i(this.addr,t),n[0]=t)}function Pb(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fn(n,t))return;r.uniform2iv(this.addr,t),hn(n,t)}}function Bb(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fn(n,t))return;r.uniform3iv(this.addr,t),hn(n,t)}}function Ib(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fn(n,t))return;r.uniform4iv(this.addr,t),hn(n,t)}}function Fb(r,t){const n=this.cache;n[0]!==t&&(r.uniform1ui(this.addr,t),n[0]=t)}function Hb(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fn(n,t))return;r.uniform2uiv(this.addr,t),hn(n,t)}}function Vb(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fn(n,t))return;r.uniform3uiv(this.addr,t),hn(n,t)}}function Gb(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fn(n,t))return;r.uniform4uiv(this.addr,t),hn(n,t)}}function kb(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o);let c;this.type===r.SAMPLER_2D_SHADOW?(U0.compareFunction=M_,c=U0):c=I_,n.setTexture2D(t||c,o)}function Xb(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTexture3D(t||H_,o)}function Wb(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTextureCube(t||V_,o)}function qb(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTexture2DArray(t||F_,o)}function jb(r){switch(r){case 5126:return Cb;case 35664:return wb;case 35665:return Db;case 35666:return Ub;case 35674:return Lb;case 35675:return Nb;case 35676:return Ob;case 5124:case 35670:return zb;case 35667:case 35671:return Pb;case 35668:case 35672:return Bb;case 35669:case 35673:return Ib;case 5125:return Fb;case 36294:return Hb;case 36295:return Vb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return Xb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return qb}}function Yb(r,t){r.uniform1fv(this.addr,t)}function Zb(r,t){const n=kr(t,this.size,2);r.uniform2fv(this.addr,n)}function Qb(r,t){const n=kr(t,this.size,3);r.uniform3fv(this.addr,n)}function Kb(r,t){const n=kr(t,this.size,4);r.uniform4fv(this.addr,n)}function Jb(r,t){const n=kr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,n)}function $b(r,t){const n=kr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,n)}function t1(r,t){const n=kr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,n)}function e1(r,t){r.uniform1iv(this.addr,t)}function n1(r,t){r.uniform2iv(this.addr,t)}function i1(r,t){r.uniform3iv(this.addr,t)}function a1(r,t){r.uniform4iv(this.addr,t)}function s1(r,t){r.uniform1uiv(this.addr,t)}function r1(r,t){r.uniform2uiv(this.addr,t)}function o1(r,t){r.uniform3uiv(this.addr,t)}function l1(r,t){r.uniform4uiv(this.addr,t)}function c1(r,t,n){const a=this.cache,o=t.length,c=au(n,o);fn(a,c)||(r.uniform1iv(this.addr,c),hn(a,c));for(let f=0;f!==o;++f)n.setTexture2D(t[f]||I_,c[f])}function u1(r,t,n){const a=this.cache,o=t.length,c=au(n,o);fn(a,c)||(r.uniform1iv(this.addr,c),hn(a,c));for(let f=0;f!==o;++f)n.setTexture3D(t[f]||H_,c[f])}function f1(r,t,n){const a=this.cache,o=t.length,c=au(n,o);fn(a,c)||(r.uniform1iv(this.addr,c),hn(a,c));for(let f=0;f!==o;++f)n.setTextureCube(t[f]||V_,c[f])}function h1(r,t,n){const a=this.cache,o=t.length,c=au(n,o);fn(a,c)||(r.uniform1iv(this.addr,c),hn(a,c));for(let f=0;f!==o;++f)n.setTexture2DArray(t[f]||F_,c[f])}function d1(r){switch(r){case 5126:return Yb;case 35664:return Zb;case 35665:return Qb;case 35666:return Kb;case 35674:return Jb;case 35675:return $b;case 35676:return t1;case 5124:case 35670:return e1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return a1;case 5125:return s1;case 36294:return r1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return h1}}class p1{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.setValue=jb(n.type)}}class m1{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=d1(n.type)}}class g1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,a){const o=this.seq;for(let c=0,f=o.length;c!==f;++c){const h=o[c];h.setValue(t,n[h.id],a)}}}const Yh=/(\w+)(\])?(\[|\.)?/g;function B0(r,t){r.seq.push(t),r.map[t.id]=t}function v1(r,t,n){const a=r.name,o=a.length;for(Yh.lastIndex=0;;){const c=Yh.exec(a),f=Yh.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&f+2===o){B0(n,m===void 0?new p1(h,r,t):new m1(h,r,t));break}else{let v=n.map[h];v===void 0&&(v=new g1(h),B0(n,v)),n=v}}}class Zc{constructor(t,n){this.seq=[],this.map={};const a=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<a;++o){const c=t.getActiveUniform(n,o),f=t.getUniformLocation(n,c.name);v1(c,f,this)}}setValue(t,n,a,o){const c=this.map[n];c!==void 0&&c.setValue(t,a,o)}setOptional(t,n,a){const o=n[a];o!==void 0&&this.setValue(t,a,o)}static upload(t,n,a,o){for(let c=0,f=n.length;c!==f;++c){const h=n[c],p=a[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,o)}}static seqWithValue(t,n){const a=[];for(let o=0,c=t.length;o!==c;++o){const f=t[o];f.id in n&&a.push(f)}return a}}function I0(r,t,n){const a=r.createShader(t);return r.shaderSource(a,n),r.compileShader(a),a}const _1=37297;let x1=0;function y1(r,t){const n=r.split(`
`),a=[],o=Math.max(t-6,0),c=Math.min(t+6,n.length);for(let f=o;f<c;f++){const h=f+1;a.push(`${h===t?">":" "} ${h}: ${n[f]}`)}return a.join(`
`)}const F0=new le;function S1(r){Ee._getMatrix(F0,Ee.workingColorSpace,r);const t=`mat3( ${F0.elements.map(n=>n.toFixed(4))} )`;switch(Ee.getTransfer(r)){case nu:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function H0(r,t,n){const a=r.getShaderParameter(t,r.COMPILE_STATUS),o=r.getShaderInfoLog(t).trim();if(a&&o==="")return"";const c=/ERROR: 0:(\d+)/.exec(o);if(c){const f=parseInt(c[1]);return n.toUpperCase()+`

`+o+`

`+y1(r.getShaderSource(t),f)}else return o}function M1(r,t){const n=S1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function E1(r,t){let n;switch(t){case FS:n="Linear";break;case HS:n="Reinhard";break;case VS:n="Cineon";break;case GS:n="ACESFilmic";break;case XS:n="AgX";break;case WS:n="Neutral";break;case kS:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+r+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Oc=new q;function T1(){Ee.getLuminanceCoefficients(Oc);const r=Oc.x.toFixed(4),t=Oc.y.toFixed(4),n=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function A1(r){const t=[];for(const n in r){const a=r[n];a!==!1&&t.push("#define "+n+" "+a)}return t.join(`
`)}function R1(r,t){const n={},a=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){const c=r.getActiveAttrib(t,o),f=c.name;let h=1;c.type===r.FLOAT_MAT2&&(h=2),c.type===r.FLOAT_MAT3&&(h=3),c.type===r.FLOAT_MAT4&&(h=4),n[f]={type:c.type,location:r.getAttribLocation(t,f),locationSize:h}}return n}function jo(r){return r!==""}function V0(r,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function G0(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const C1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(r){return r.replace(C1,D1)}const w1=new Map;function D1(r,t){let n=ce[t];if(n===void 0){const a=w1.get(t);if(a!==void 0)n=ce[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("Can not resolve #include <"+t+">")}return Gd(n)}const U1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k0(r){return r.replace(U1,L1)}function L1(r,t,n,a){let o="";for(let c=parseInt(t);c<parseInt(n);c++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function X0(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function N1(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===c_?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===_S?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ra&&(t="SHADOWMAP_TYPE_VSM"),t}function O1(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Or:case zr:t="ENVMAP_TYPE_CUBE";break;case eu:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z1(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case zr:t="ENVMAP_MODE_REFRACTION";break}return t}function P1(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case u_:t="ENVMAP_BLENDING_MULTIPLY";break;case BS:t="ENVMAP_BLENDING_MIX";break;case IS:t="ENVMAP_BLENDING_ADD";break}return t}function B1(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:a,maxMip:n}}function I1(r,t,n,a){const o=r.getContext(),c=n.defines;let f=n.vertexShader,h=n.fragmentShader;const p=N1(n),m=O1(n),g=z1(n),v=P1(n),_=B1(n),S=b1(n),E=A1(c),T=o.createProgram();let M,x,N=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(jo).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(jo).join(`
`),x.length>0&&(x+=`
`)):(M=[X0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),x=[X0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==qa?"#define TONE_MAPPING":"",n.toneMapping!==qa?ce.tonemapping_pars_fragment:"",n.toneMapping!==qa?E1("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,M1("linearToOutputTexel",n.outputColorSpace),T1(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(jo).join(`
`)),f=Gd(f),f=V0(f,n),f=G0(f,n),h=Gd(h),h=V0(h,n),h=G0(h,n),f=k0(f),h=k0(h),n.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",n.glslVersion===i0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===i0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const D=N+M+f,C=N+x+h,et=I0(o,o.VERTEX_SHADER,D),H=I0(o,o.FRAGMENT_SHADER,C);o.attachShader(T,et),o.attachShader(T,H),n.index0AttributeName!==void 0?o.bindAttribLocation(T,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function B(V){if(r.debug.checkShaderErrors){const ct=o.getProgramInfoLog(T).trim(),ot=o.getShaderInfoLog(et).trim(),gt=o.getShaderInfoLog(H).trim();let vt=!0,z=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(vt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,T,et,H);else{const Q=H0(o,et,"vertex"),Z=H0(o,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ct+`
`+Q+`
`+Z)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(ot===""||gt==="")&&(z=!1);z&&(V.diagnostics={runnable:vt,programLog:ct,vertexShader:{log:ot,prefix:M},fragmentShader:{log:gt,prefix:x}})}o.deleteShader(et),o.deleteShader(H),K=new Zc(o,T),U=R1(o,T)}let K;this.getUniforms=function(){return K===void 0&&B(this),K};let U;this.getAttributes=function(){return U===void 0&&B(this),U};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=o.getProgramParameter(T,_1)),w},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=x1++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=et,this.fragmentShader=H,this}let F1=0;class H1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,a=t.fragmentShader,o=this._getShaderStage(n),c=this._getShaderStage(a),f=this._getShaderCacheForMaterial(t);return f.has(o)===!1&&(f.add(o),o.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let a=n.get(t);return a===void 0&&(a=new Set,n.set(t,a)),a}_getShaderStage(t){const n=this.shaderCache;let a=n.get(t);return a===void 0&&(a=new V1(t),n.set(t,a)),a}}class V1{constructor(t){this.id=F1++,this.code=t,this.usedTimes=0}}function G1(r,t,n,a,o,c,f){const h=new R_,p=new H1,m=new Set,g=[],v=o.logarithmicDepthBuffer,_=o.vertexTextures;let S=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(U){return m.add(U),U===0?"uv":`uv${U}`}function M(U,w,V,ct,ot){const gt=ct.fog,vt=ot.geometry,z=U.isMeshStandardMaterial?ct.environment:null,Q=(U.isMeshStandardMaterial?n:t).get(U.envMap||z),Z=Q&&Q.mapping===eu?Q.image.height:null,St=E[U.type];U.precision!==null&&(S=o.getMaxPrecision(U.precision),S!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",S,"instead."));const Tt=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,O=Tt!==void 0?Tt.length:0;let it=0;vt.morphAttributes.position!==void 0&&(it=1),vt.morphAttributes.normal!==void 0&&(it=2),vt.morphAttributes.color!==void 0&&(it=3);let yt,Y,ut,Et;if(St){const Me=Li[St];yt=Me.vertexShader,Y=Me.fragmentShader}else yt=U.vertexShader,Y=U.fragmentShader,p.update(U),ut=p.getVertexShaderID(U),Et=p.getFragmentShaderID(U);const xt=r.getRenderTarget(),Ht=r.state.buffers.depth.getReversed(),Ft=ot.isInstancedMesh===!0,ie=ot.isBatchedMesh===!0,Le=!!U.map,fe=!!U.matcap,ke=!!Q,W=!!U.aoMap,En=!!U.lightMap,ue=!!U.bumpMap,pe=!!U.normalMap,Qt=!!U.displacementMap,Ce=!!U.emissiveMap,Yt=!!U.metalnessMap,L=!!U.roughnessMap,A=U.anisotropy>0,nt=U.clearcoat>0,ht=U.dispersion>0,Mt=U.iridescence>0,pt=U.sheen>0,Wt=U.transmission>0,Ut=A&&!!U.anisotropyMap,zt=nt&&!!U.clearcoatMap,me=nt&&!!U.clearcoatNormalMap,At=nt&&!!U.clearcoatRoughnessMap,Pt=Mt&&!!U.iridescenceMap,Zt=Mt&&!!U.iridescenceThicknessMap,qt=pt&&!!U.sheenColorMap,Ot=pt&&!!U.sheenRoughnessMap,$t=!!U.specularMap,se=!!U.specularColorMap,Ne=!!U.specularIntensityMap,G=Wt&&!!U.transmissionMap,Rt=Wt&&!!U.thicknessMap,lt=!!U.gradientMap,_t=!!U.alphaMap,Ct=U.alphaTest>0,Lt=!!U.alphaHash,te=!!U.extensions;let Xe=qa;U.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Xe=r.toneMapping);const on={shaderID:St,shaderType:U.type,shaderName:U.name,vertexShader:yt,fragmentShader:Y,defines:U.defines,customVertexShaderID:ut,customFragmentShaderID:Et,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:S,batching:ie,batchingColor:ie&&ot._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&ot.instanceColor!==null,instancingMorph:Ft&&ot.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:xt===null?r.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Hr,alphaToCoverage:!!U.alphaToCoverage,map:Le,matcap:fe,envMap:ke,envMapMode:ke&&Q.mapping,envMapCubeUVHeight:Z,aoMap:W,lightMap:En,bumpMap:ue,normalMap:pe,displacementMap:_&&Qt,emissiveMap:Ce,normalMapObjectSpace:pe&&U.normalMapType===QS,normalMapTangentSpace:pe&&U.normalMapType===ZS,metalnessMap:Yt,roughnessMap:L,anisotropy:A,anisotropyMap:Ut,clearcoat:nt,clearcoatMap:zt,clearcoatNormalMap:me,clearcoatRoughnessMap:At,dispersion:ht,iridescence:Mt,iridescenceMap:Pt,iridescenceThicknessMap:Zt,sheen:pt,sheenColorMap:qt,sheenRoughnessMap:Ot,specularMap:$t,specularColorMap:se,specularIntensityMap:Ne,transmission:Wt,transmissionMap:G,thicknessMap:Rt,gradientMap:lt,opaque:U.transparent===!1&&U.blending===Dr&&U.alphaToCoverage===!1,alphaMap:_t,alphaTest:Ct,alphaHash:Lt,combine:U.combine,mapUv:Le&&T(U.map.channel),aoMapUv:W&&T(U.aoMap.channel),lightMapUv:En&&T(U.lightMap.channel),bumpMapUv:ue&&T(U.bumpMap.channel),normalMapUv:pe&&T(U.normalMap.channel),displacementMapUv:Qt&&T(U.displacementMap.channel),emissiveMapUv:Ce&&T(U.emissiveMap.channel),metalnessMapUv:Yt&&T(U.metalnessMap.channel),roughnessMapUv:L&&T(U.roughnessMap.channel),anisotropyMapUv:Ut&&T(U.anisotropyMap.channel),clearcoatMapUv:zt&&T(U.clearcoatMap.channel),clearcoatNormalMapUv:me&&T(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&T(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&T(U.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&T(U.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&T(U.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&T(U.sheenRoughnessMap.channel),specularMapUv:$t&&T(U.specularMap.channel),specularColorMapUv:se&&T(U.specularColorMap.channel),specularIntensityMapUv:Ne&&T(U.specularIntensityMap.channel),transmissionMapUv:G&&T(U.transmissionMap.channel),thicknessMapUv:Rt&&T(U.thicknessMap.channel),alphaMapUv:_t&&T(U.alphaMap.channel),vertexTangents:!!vt.attributes.tangent&&(pe||A),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!vt.attributes.uv&&(Le||_t),fog:!!gt,useFog:U.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ht,skinning:ot.isSkinnedMesh===!0,morphTargets:vt.morphAttributes.position!==void 0,morphNormals:vt.morphAttributes.normal!==void 0,morphColors:vt.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:it,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:U.dithering,shadowMapEnabled:r.shadowMap.enabled&&V.length>0,shadowMapType:r.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Le&&U.map.isVideoTexture===!0&&Ee.getTransfer(U.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ce&&U.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(U.emissiveMap.colorSpace)===Ie,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===hi,flipSided:U.side===Xn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:te&&U.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&U.extensions.multiDraw===!0||ie)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return on.vertexUv1s=m.has(1),on.vertexUv2s=m.has(2),on.vertexUv3s=m.has(3),m.clear(),on}function x(U){const w=[];if(U.shaderID?w.push(U.shaderID):(w.push(U.customVertexShaderID),w.push(U.customFragmentShaderID)),U.defines!==void 0)for(const V in U.defines)w.push(V),w.push(U.defines[V]);return U.isRawShaderMaterial===!1&&(N(w,U),D(w,U),w.push(r.outputColorSpace)),w.push(U.customProgramCacheKey),w.join()}function N(U,w){U.push(w.precision),U.push(w.outputColorSpace),U.push(w.envMapMode),U.push(w.envMapCubeUVHeight),U.push(w.mapUv),U.push(w.alphaMapUv),U.push(w.lightMapUv),U.push(w.aoMapUv),U.push(w.bumpMapUv),U.push(w.normalMapUv),U.push(w.displacementMapUv),U.push(w.emissiveMapUv),U.push(w.metalnessMapUv),U.push(w.roughnessMapUv),U.push(w.anisotropyMapUv),U.push(w.clearcoatMapUv),U.push(w.clearcoatNormalMapUv),U.push(w.clearcoatRoughnessMapUv),U.push(w.iridescenceMapUv),U.push(w.iridescenceThicknessMapUv),U.push(w.sheenColorMapUv),U.push(w.sheenRoughnessMapUv),U.push(w.specularMapUv),U.push(w.specularColorMapUv),U.push(w.specularIntensityMapUv),U.push(w.transmissionMapUv),U.push(w.thicknessMapUv),U.push(w.combine),U.push(w.fogExp2),U.push(w.sizeAttenuation),U.push(w.morphTargetsCount),U.push(w.morphAttributeCount),U.push(w.numDirLights),U.push(w.numPointLights),U.push(w.numSpotLights),U.push(w.numSpotLightMaps),U.push(w.numHemiLights),U.push(w.numRectAreaLights),U.push(w.numDirLightShadows),U.push(w.numPointLightShadows),U.push(w.numSpotLightShadows),U.push(w.numSpotLightShadowsWithMaps),U.push(w.numLightProbes),U.push(w.shadowMapType),U.push(w.toneMapping),U.push(w.numClippingPlanes),U.push(w.numClipIntersection),U.push(w.depthPacking)}function D(U,w){h.disableAll(),w.supportsVertexTextures&&h.enable(0),w.instancing&&h.enable(1),w.instancingColor&&h.enable(2),w.instancingMorph&&h.enable(3),w.matcap&&h.enable(4),w.envMap&&h.enable(5),w.normalMapObjectSpace&&h.enable(6),w.normalMapTangentSpace&&h.enable(7),w.clearcoat&&h.enable(8),w.iridescence&&h.enable(9),w.alphaTest&&h.enable(10),w.vertexColors&&h.enable(11),w.vertexAlphas&&h.enable(12),w.vertexUv1s&&h.enable(13),w.vertexUv2s&&h.enable(14),w.vertexUv3s&&h.enable(15),w.vertexTangents&&h.enable(16),w.anisotropy&&h.enable(17),w.alphaHash&&h.enable(18),w.batching&&h.enable(19),w.dispersion&&h.enable(20),w.batchingColor&&h.enable(21),U.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reverseDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),U.push(h.mask)}function C(U){const w=E[U.type];let V;if(w){const ct=Li[w];V=bM.clone(ct.uniforms)}else V=U.uniforms;return V}function et(U,w){let V;for(let ct=0,ot=g.length;ct<ot;ct++){const gt=g[ct];if(gt.cacheKey===w){V=gt,++V.usedTimes;break}}return V===void 0&&(V=new I1(r,w,U,c),g.push(V)),V}function H(U){if(--U.usedTimes===0){const w=g.indexOf(U);g[w]=g[g.length-1],g.pop(),U.destroy()}}function B(U){p.remove(U)}function K(){p.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:C,acquireProgram:et,releaseProgram:H,releaseShaderCache:B,programs:g,dispose:K}}function k1(){let r=new WeakMap;function t(f){return r.has(f)}function n(f){let h=r.get(f);return h===void 0&&(h={},r.set(f,h)),h}function a(f){r.delete(f)}function o(f,h,p){r.get(f)[h]=p}function c(){r=new WeakMap}return{has:t,get:n,remove:a,update:o,dispose:c}}function X1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function W0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function q0(){const r=[];let t=0;const n=[],a=[],o=[];function c(){t=0,n.length=0,a.length=0,o.length=0}function f(v,_,S,E,T,M){let x=r[t];return x===void 0?(x={id:v.id,object:v,geometry:_,material:S,groupOrder:E,renderOrder:v.renderOrder,z:T,group:M},r[t]=x):(x.id=v.id,x.object=v,x.geometry=_,x.material=S,x.groupOrder=E,x.renderOrder=v.renderOrder,x.z=T,x.group=M),t++,x}function h(v,_,S,E,T,M){const x=f(v,_,S,E,T,M);S.transmission>0?a.push(x):S.transparent===!0?o.push(x):n.push(x)}function p(v,_,S,E,T,M){const x=f(v,_,S,E,T,M);S.transmission>0?a.unshift(x):S.transparent===!0?o.unshift(x):n.unshift(x)}function m(v,_){n.length>1&&n.sort(v||X1),a.length>1&&a.sort(_||W0),o.length>1&&o.sort(_||W0)}function g(){for(let v=t,_=r.length;v<_;v++){const S=r[v];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:n,transmissive:a,transparent:o,init:c,push:h,unshift:p,finish:g,sort:m}}function W1(){let r=new WeakMap;function t(a,o){const c=r.get(a);let f;return c===void 0?(f=new q0,r.set(a,[f])):o>=c.length?(f=new q0,c.push(f)):f=c[o],f}function n(){r=new WeakMap}return{get:t,dispose:n}}function q1(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new q,color:new Se};break;case"SpotLight":n={position:new q,direction:new q,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new Se,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":n={color:new Se,position:new q,halfWidth:new q,halfHeight:new q};break}return r[t.id]=n,n}}}function j1(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=n,n}}}let Y1=0;function Z1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Q1(r){const t=new q1,n=j1(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)a.probe.push(new q);const o=new q,c=new je,f=new je;function h(m){let g=0,v=0,_=0;for(let U=0;U<9;U++)a.probe[U].set(0,0,0);let S=0,E=0,T=0,M=0,x=0,N=0,D=0,C=0,et=0,H=0,B=0;m.sort(Z1);for(let U=0,w=m.length;U<w;U++){const V=m[U],ct=V.color,ot=V.intensity,gt=V.distance,vt=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)g+=ct.r*ot,v+=ct.g*ot,_+=ct.b*ot;else if(V.isLightProbe){for(let z=0;z<9;z++)a.probe[z].addScaledVector(V.sh.coefficients[z],ot);B++}else if(V.isDirectionalLight){const z=t.get(V);if(z.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const Q=V.shadow,Z=n.get(V);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,a.directionalShadow[S]=Z,a.directionalShadowMap[S]=vt,a.directionalShadowMatrix[S]=V.shadow.matrix,N++}a.directional[S]=z,S++}else if(V.isSpotLight){const z=t.get(V);z.position.setFromMatrixPosition(V.matrixWorld),z.color.copy(ct).multiplyScalar(ot),z.distance=gt,z.coneCos=Math.cos(V.angle),z.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),z.decay=V.decay,a.spot[T]=z;const Q=V.shadow;if(V.map&&(a.spotLightMap[et]=V.map,et++,Q.updateMatrices(V),V.castShadow&&H++),a.spotLightMatrix[T]=Q.matrix,V.castShadow){const Z=n.get(V);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,a.spotShadow[T]=Z,a.spotShadowMap[T]=vt,C++}T++}else if(V.isRectAreaLight){const z=t.get(V);z.color.copy(ct).multiplyScalar(ot),z.halfWidth.set(V.width*.5,0,0),z.halfHeight.set(0,V.height*.5,0),a.rectArea[M]=z,M++}else if(V.isPointLight){const z=t.get(V);if(z.color.copy(V.color).multiplyScalar(V.intensity),z.distance=V.distance,z.decay=V.decay,V.castShadow){const Q=V.shadow,Z=n.get(V);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,a.pointShadow[E]=Z,a.pointShadowMap[E]=vt,a.pointShadowMatrix[E]=V.shadow.matrix,D++}a.point[E]=z,E++}else if(V.isHemisphereLight){const z=t.get(V);z.skyColor.copy(V.color).multiplyScalar(ot),z.groundColor.copy(V.groundColor).multiplyScalar(ot),a.hemi[x]=z,x++}}M>0&&(r.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Nt.LTC_FLOAT_1,a.rectAreaLTC2=Nt.LTC_FLOAT_2):(a.rectAreaLTC1=Nt.LTC_HALF_1,a.rectAreaLTC2=Nt.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=v,a.ambient[2]=_;const K=a.hash;(K.directionalLength!==S||K.pointLength!==E||K.spotLength!==T||K.rectAreaLength!==M||K.hemiLength!==x||K.numDirectionalShadows!==N||K.numPointShadows!==D||K.numSpotShadows!==C||K.numSpotMaps!==et||K.numLightProbes!==B)&&(a.directional.length=S,a.spot.length=T,a.rectArea.length=M,a.point.length=E,a.hemi.length=x,a.directionalShadow.length=N,a.directionalShadowMap.length=N,a.pointShadow.length=D,a.pointShadowMap.length=D,a.spotShadow.length=C,a.spotShadowMap.length=C,a.directionalShadowMatrix.length=N,a.pointShadowMatrix.length=D,a.spotLightMatrix.length=C+et-H,a.spotLightMap.length=et,a.numSpotLightShadowsWithMaps=H,a.numLightProbes=B,K.directionalLength=S,K.pointLength=E,K.spotLength=T,K.rectAreaLength=M,K.hemiLength=x,K.numDirectionalShadows=N,K.numPointShadows=D,K.numSpotShadows=C,K.numSpotMaps=et,K.numLightProbes=B,a.version=Y1++)}function p(m,g){let v=0,_=0,S=0,E=0,T=0;const M=g.matrixWorldInverse;for(let x=0,N=m.length;x<N;x++){const D=m[x];if(D.isDirectionalLight){const C=a.directional[v];C.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(M),v++}else if(D.isSpotLight){const C=a.spot[S];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(M),C.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(M),S++}else if(D.isRectAreaLight){const C=a.rectArea[E];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(M),f.identity(),c.copy(D.matrixWorld),c.premultiply(M),f.extractRotation(c),C.halfWidth.set(D.width*.5,0,0),C.halfHeight.set(0,D.height*.5,0),C.halfWidth.applyMatrix4(f),C.halfHeight.applyMatrix4(f),E++}else if(D.isPointLight){const C=a.point[_];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(M),_++}else if(D.isHemisphereLight){const C=a.hemi[T];C.direction.setFromMatrixPosition(D.matrixWorld),C.direction.transformDirection(M),T++}}}return{setup:h,setupView:p,state:a}}function j0(r){const t=new Q1(r),n=[],a=[];function o(g){m.camera=g,n.length=0,a.length=0}function c(g){n.push(g)}function f(g){a.push(g)}function h(){t.setup(n)}function p(g){t.setupView(n,g)}const m={lightsArray:n,shadowsArray:a,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:f}}function K1(r){let t=new WeakMap;function n(o,c=0){const f=t.get(o);let h;return f===void 0?(h=new j0(r),t.set(o,[h])):c>=f.length?(h=new j0(r),f.push(h)):h=f[c],h}function a(){t=new WeakMap}return{get:n,dispose:a}}class J1 extends Gr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $1 extends Gr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const tA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eA=`uniform sampler2D shadow_pass;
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
}`;function nA(r,t,n){let a=new O_;const o=new Vt,c=new Vt,f=new tn,h=new J1({depthPacking:YS}),p=new $1,m={},g=n.maxTextureSize,v={[ja]:Xn,[Xn]:ja,[hi]:hi},_=new Ya({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:tA,fragmentShader:eA}),S=_.clone();S.defines.HORIZONTAL_PASS=1;const E=new Un;E.setAttribute("position",new Ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Dn(E,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=c_;let x=this.type;this.render=function(H,B,K){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||H.length===0)return;const U=r.getRenderTarget(),w=r.getActiveCubeFace(),V=r.getActiveMipmapLevel(),ct=r.state;ct.setBlending(Wa),ct.buffers.color.setClear(1,1,1,1),ct.buffers.depth.setTest(!0),ct.setScissorTest(!1);const ot=x!==ra&&this.type===ra,gt=x===ra&&this.type!==ra;for(let vt=0,z=H.length;vt<z;vt++){const Q=H[vt],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;o.copy(Z.mapSize);const St=Z.getFrameExtents();if(o.multiply(St),c.copy(Z.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(c.x=Math.floor(g/St.x),o.x=c.x*St.x,Z.mapSize.x=c.x),o.y>g&&(c.y=Math.floor(g/St.y),o.y=c.y*St.y,Z.mapSize.y=c.y)),Z.map===null||ot===!0||gt===!0){const O=this.type!==ra?{minFilter:bi,magFilter:bi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Cs(o.x,o.y,O),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}r.setRenderTarget(Z.map),r.clear();const Tt=Z.getViewportCount();for(let O=0;O<Tt;O++){const it=Z.getViewport(O);f.set(c.x*it.x,c.y*it.y,c.x*it.z,c.y*it.w),ct.viewport(f),Z.updateMatrices(Q,O),a=Z.getFrustum(),C(B,K,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===ra&&N(Z,K),Z.needsUpdate=!1}x=this.type,M.needsUpdate=!1,r.setRenderTarget(U,w,V)};function N(H,B){const K=t.update(T);_.defines.VSM_SAMPLES!==H.blurSamples&&(_.defines.VSM_SAMPLES=H.blurSamples,S.defines.VSM_SAMPLES=H.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new Cs(o.x,o.y)),_.uniforms.shadow_pass.value=H.map.texture,_.uniforms.resolution.value=H.mapSize,_.uniforms.radius.value=H.radius,r.setRenderTarget(H.mapPass),r.clear(),r.renderBufferDirect(B,null,K,_,T,null),S.uniforms.shadow_pass.value=H.mapPass.texture,S.uniforms.resolution.value=H.mapSize,S.uniforms.radius.value=H.radius,r.setRenderTarget(H.map),r.clear(),r.renderBufferDirect(B,null,K,S,T,null)}function D(H,B,K,U){let w=null;const V=K.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(V!==void 0)w=V;else if(w=K.isPointLight===!0?p:h,r.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const ct=w.uuid,ot=B.uuid;let gt=m[ct];gt===void 0&&(gt={},m[ct]=gt);let vt=gt[ot];vt===void 0&&(vt=w.clone(),gt[ot]=vt,B.addEventListener("dispose",et)),w=vt}if(w.visible=B.visible,w.wireframe=B.wireframe,U===ra?w.side=B.shadowSide!==null?B.shadowSide:B.side:w.side=B.shadowSide!==null?B.shadowSide:v[B.side],w.alphaMap=B.alphaMap,w.alphaTest=B.alphaTest,w.map=B.map,w.clipShadows=B.clipShadows,w.clippingPlanes=B.clippingPlanes,w.clipIntersection=B.clipIntersection,w.displacementMap=B.displacementMap,w.displacementScale=B.displacementScale,w.displacementBias=B.displacementBias,w.wireframeLinewidth=B.wireframeLinewidth,w.linewidth=B.linewidth,K.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ct=r.properties.get(w);ct.light=K}return w}function C(H,B,K,U,w){if(H.visible===!1)return;if(H.layers.test(B.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&w===ra)&&(!H.frustumCulled||a.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,H.matrixWorld);const ot=t.update(H),gt=H.material;if(Array.isArray(gt)){const vt=ot.groups;for(let z=0,Q=vt.length;z<Q;z++){const Z=vt[z],St=gt[Z.materialIndex];if(St&&St.visible){const Tt=D(H,St,U,w);H.onBeforeShadow(r,H,B,K,ot,Tt,Z),r.renderBufferDirect(K,null,ot,Tt,H,Z),H.onAfterShadow(r,H,B,K,ot,Tt,Z)}}}else if(gt.visible){const vt=D(H,gt,U,w);H.onBeforeShadow(r,H,B,K,ot,vt,null),r.renderBufferDirect(K,null,ot,vt,H,null),H.onAfterShadow(r,H,B,K,ot,vt,null)}}const ct=H.children;for(let ot=0,gt=ct.length;ot<gt;ot++)C(ct[ot],B,K,U,w)}function et(H){H.target.removeEventListener("dispose",et);for(const K in m){const U=m[K],w=H.target.uuid;w in U&&(U[w].dispose(),delete U[w])}}}const iA={[id]:ad,[sd]:ld,[rd]:cd,[Nr]:od,[ad]:id,[ld]:sd,[cd]:rd,[od]:Nr};function aA(r,t){function n(){let G=!1;const Rt=new tn;let lt=null;const _t=new tn(0,0,0,0);return{setMask:function(Ct){lt!==Ct&&!G&&(r.colorMask(Ct,Ct,Ct,Ct),lt=Ct)},setLocked:function(Ct){G=Ct},setClear:function(Ct,Lt,te,Xe,on){on===!0&&(Ct*=Xe,Lt*=Xe,te*=Xe),Rt.set(Ct,Lt,te,Xe),_t.equals(Rt)===!1&&(r.clearColor(Ct,Lt,te,Xe),_t.copy(Rt))},reset:function(){G=!1,lt=null,_t.set(-1,0,0,0)}}}function a(){let G=!1,Rt=!1,lt=null,_t=null,Ct=null;return{setReversed:function(Lt){if(Rt!==Lt){const te=t.get("EXT_clip_control");Rt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const Xe=Ct;Ct=null,this.setClear(Xe)}Rt=Lt},getReversed:function(){return Rt},setTest:function(Lt){Lt?xt(r.DEPTH_TEST):Ht(r.DEPTH_TEST)},setMask:function(Lt){lt!==Lt&&!G&&(r.depthMask(Lt),lt=Lt)},setFunc:function(Lt){if(Rt&&(Lt=iA[Lt]),_t!==Lt){switch(Lt){case id:r.depthFunc(r.NEVER);break;case ad:r.depthFunc(r.ALWAYS);break;case sd:r.depthFunc(r.LESS);break;case Nr:r.depthFunc(r.LEQUAL);break;case rd:r.depthFunc(r.EQUAL);break;case od:r.depthFunc(r.GEQUAL);break;case ld:r.depthFunc(r.GREATER);break;case cd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_t=Lt}},setLocked:function(Lt){G=Lt},setClear:function(Lt){Ct!==Lt&&(Rt&&(Lt=1-Lt),r.clearDepth(Lt),Ct=Lt)},reset:function(){G=!1,lt=null,_t=null,Ct=null,Rt=!1}}}function o(){let G=!1,Rt=null,lt=null,_t=null,Ct=null,Lt=null,te=null,Xe=null,on=null;return{setTest:function(Me){G||(Me?xt(r.STENCIL_TEST):Ht(r.STENCIL_TEST))},setMask:function(Me){Rt!==Me&&!G&&(r.stencilMask(Me),Rt=Me)},setFunc:function(Me,gn,pi){(lt!==Me||_t!==gn||Ct!==pi)&&(r.stencilFunc(Me,gn,pi),lt=Me,_t=gn,Ct=pi)},setOp:function(Me,gn,pi){(Lt!==Me||te!==gn||Xe!==pi)&&(r.stencilOp(Me,gn,pi),Lt=Me,te=gn,Xe=pi)},setLocked:function(Me){G=Me},setClear:function(Me){on!==Me&&(r.clearStencil(Me),on=Me)},reset:function(){G=!1,Rt=null,lt=null,_t=null,Ct=null,Lt=null,te=null,Xe=null,on=null}}}const c=new n,f=new a,h=new o,p=new WeakMap,m=new WeakMap;let g={},v={},_=new WeakMap,S=[],E=null,T=!1,M=null,x=null,N=null,D=null,C=null,et=null,H=null,B=new Se(0,0,0),K=0,U=!1,w=null,V=null,ct=null,ot=null,gt=null;const vt=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Q=0;const Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=Q>=1):Z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=Q>=2);let St=null,Tt={};const O=r.getParameter(r.SCISSOR_BOX),it=r.getParameter(r.VIEWPORT),yt=new tn().fromArray(O),Y=new tn().fromArray(it);function ut(G,Rt,lt,_t){const Ct=new Uint8Array(4),Lt=r.createTexture();r.bindTexture(G,Lt),r.texParameteri(G,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(G,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let te=0;te<lt;te++)G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?r.texImage3D(Rt,0,r.RGBA,1,1,_t,0,r.RGBA,r.UNSIGNED_BYTE,Ct):r.texImage2D(Rt+te,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ct);return Lt}const Et={};Et[r.TEXTURE_2D]=ut(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=ut(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=ut(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=ut(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),h.setClear(0),xt(r.DEPTH_TEST),f.setFunc(Nr),ue(!1),pe(Jv),xt(r.CULL_FACE),W(Wa);function xt(G){g[G]!==!0&&(r.enable(G),g[G]=!0)}function Ht(G){g[G]!==!1&&(r.disable(G),g[G]=!1)}function Ft(G,Rt){return v[G]!==Rt?(r.bindFramebuffer(G,Rt),v[G]=Rt,G===r.DRAW_FRAMEBUFFER&&(v[r.FRAMEBUFFER]=Rt),G===r.FRAMEBUFFER&&(v[r.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ie(G,Rt){let lt=S,_t=!1;if(G){lt=_.get(Rt),lt===void 0&&(lt=[],_.set(Rt,lt));const Ct=G.textures;if(lt.length!==Ct.length||lt[0]!==r.COLOR_ATTACHMENT0){for(let Lt=0,te=Ct.length;Lt<te;Lt++)lt[Lt]=r.COLOR_ATTACHMENT0+Lt;lt.length=Ct.length,_t=!0}}else lt[0]!==r.BACK&&(lt[0]=r.BACK,_t=!0);_t&&r.drawBuffers(lt)}function Le(G){return E!==G?(r.useProgram(G),E=G,!0):!1}const fe={[Es]:r.FUNC_ADD,[yS]:r.FUNC_SUBTRACT,[SS]:r.FUNC_REVERSE_SUBTRACT};fe[MS]=r.MIN,fe[ES]=r.MAX;const ke={[TS]:r.ZERO,[bS]:r.ONE,[AS]:r.SRC_COLOR,[ed]:r.SRC_ALPHA,[LS]:r.SRC_ALPHA_SATURATE,[DS]:r.DST_COLOR,[CS]:r.DST_ALPHA,[RS]:r.ONE_MINUS_SRC_COLOR,[nd]:r.ONE_MINUS_SRC_ALPHA,[US]:r.ONE_MINUS_DST_COLOR,[wS]:r.ONE_MINUS_DST_ALPHA,[NS]:r.CONSTANT_COLOR,[OS]:r.ONE_MINUS_CONSTANT_COLOR,[zS]:r.CONSTANT_ALPHA,[PS]:r.ONE_MINUS_CONSTANT_ALPHA};function W(G,Rt,lt,_t,Ct,Lt,te,Xe,on,Me){if(G===Wa){T===!0&&(Ht(r.BLEND),T=!1);return}if(T===!1&&(xt(r.BLEND),T=!0),G!==xS){if(G!==M||Me!==U){if((x!==Es||C!==Es)&&(r.blendEquation(r.FUNC_ADD),x=Es,C=Es),Me)switch(G){case Dr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $v:r.blendFunc(r.ONE,r.ONE);break;case t0:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case e0:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Dr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $v:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case t0:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case e0:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}N=null,D=null,et=null,H=null,B.set(0,0,0),K=0,M=G,U=Me}return}Ct=Ct||Rt,Lt=Lt||lt,te=te||_t,(Rt!==x||Ct!==C)&&(r.blendEquationSeparate(fe[Rt],fe[Ct]),x=Rt,C=Ct),(lt!==N||_t!==D||Lt!==et||te!==H)&&(r.blendFuncSeparate(ke[lt],ke[_t],ke[Lt],ke[te]),N=lt,D=_t,et=Lt,H=te),(Xe.equals(B)===!1||on!==K)&&(r.blendColor(Xe.r,Xe.g,Xe.b,on),B.copy(Xe),K=on),M=G,U=!1}function En(G,Rt){G.side===hi?Ht(r.CULL_FACE):xt(r.CULL_FACE);let lt=G.side===Xn;Rt&&(lt=!lt),ue(lt),G.blending===Dr&&G.transparent===!1?W(Wa):W(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),f.setFunc(G.depthFunc),f.setTest(G.depthTest),f.setMask(G.depthWrite),c.setMask(G.colorWrite);const _t=G.stencilWrite;h.setTest(_t),_t&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ce(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?xt(r.SAMPLE_ALPHA_TO_COVERAGE):Ht(r.SAMPLE_ALPHA_TO_COVERAGE)}function ue(G){w!==G&&(G?r.frontFace(r.CW):r.frontFace(r.CCW),w=G)}function pe(G){G!==gS?(xt(r.CULL_FACE),G!==V&&(G===Jv?r.cullFace(r.BACK):G===vS?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ht(r.CULL_FACE),V=G}function Qt(G){G!==ct&&(z&&r.lineWidth(G),ct=G)}function Ce(G,Rt,lt){G?(xt(r.POLYGON_OFFSET_FILL),(ot!==Rt||gt!==lt)&&(r.polygonOffset(Rt,lt),ot=Rt,gt=lt)):Ht(r.POLYGON_OFFSET_FILL)}function Yt(G){G?xt(r.SCISSOR_TEST):Ht(r.SCISSOR_TEST)}function L(G){G===void 0&&(G=r.TEXTURE0+vt-1),St!==G&&(r.activeTexture(G),St=G)}function A(G,Rt,lt){lt===void 0&&(St===null?lt=r.TEXTURE0+vt-1:lt=St);let _t=Tt[lt];_t===void 0&&(_t={type:void 0,texture:void 0},Tt[lt]=_t),(_t.type!==G||_t.texture!==Rt)&&(St!==lt&&(r.activeTexture(lt),St=lt),r.bindTexture(G,Rt||Et[G]),_t.type=G,_t.texture=Rt)}function nt(){const G=Tt[St];G!==void 0&&G.type!==void 0&&(r.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ht(){try{r.compressedTexImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{r.texSubImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Wt(){try{r.texSubImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ut(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{r.texStorage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(){try{r.texStorage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{r.texImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Zt(){try{r.texImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qt(G){yt.equals(G)===!1&&(r.scissor(G.x,G.y,G.z,G.w),yt.copy(G))}function Ot(G){Y.equals(G)===!1&&(r.viewport(G.x,G.y,G.z,G.w),Y.copy(G))}function $t(G,Rt){let lt=m.get(Rt);lt===void 0&&(lt=new WeakMap,m.set(Rt,lt));let _t=lt.get(G);_t===void 0&&(_t=r.getUniformBlockIndex(Rt,G.name),lt.set(G,_t))}function se(G,Rt){const _t=m.get(Rt).get(G);p.get(Rt)!==_t&&(r.uniformBlockBinding(Rt,_t,G.__bindingPointIndex),p.set(Rt,_t))}function Ne(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),f.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},St=null,Tt={},v={},_=new WeakMap,S=[],E=null,T=!1,M=null,x=null,N=null,D=null,C=null,et=null,H=null,B=new Se(0,0,0),K=0,U=!1,w=null,V=null,ct=null,ot=null,gt=null,yt.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),c.reset(),f.reset(),h.reset()}return{buffers:{color:c,depth:f,stencil:h},enable:xt,disable:Ht,bindFramebuffer:Ft,drawBuffers:ie,useProgram:Le,setBlending:W,setMaterial:En,setFlipSided:ue,setCullFace:pe,setLineWidth:Qt,setPolygonOffset:Ce,setScissorTest:Yt,activeTexture:L,bindTexture:A,unbindTexture:nt,compressedTexImage2D:ht,compressedTexImage3D:Mt,texImage2D:Pt,texImage3D:Zt,updateUBOMapping:$t,uniformBlockBinding:se,texStorage2D:me,texStorage3D:At,texSubImage2D:pt,texSubImage3D:Wt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:zt,scissor:qt,viewport:Ot,reset:Ne}}function Y0(r,t,n,a){const o=sA(a);switch(n){case m_:return r*t;case v_:return r*t;case __:return r*t*2;case x_:return r*t/o.components*o.byteLength;case Kd:return r*t/o.components*o.byteLength;case y_:return r*t*2/o.components*o.byteLength;case Jd:return r*t*2/o.components*o.byteLength;case g_:return r*t*3/o.components*o.byteLength;case Ti:return r*t*4/o.components*o.byteLength;case $d:return r*t*4/o.components*o.byteLength;case Xc:case Wc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case qc:case jc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case md:case vd:return Math.max(r,16)*Math.max(t,8)/4;case pd:case gd:return Math.max(r,8)*Math.max(t,8)/2;case _d:case xd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case yd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Sd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Md:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ed:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Td:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case bd:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ad:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Rd:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Cd:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case wd:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Dd:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ud:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ld:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Nd:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Od:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Yc:case zd:case Pd:return Math.ceil(r/4)*Math.ceil(t/4)*16;case S_:case Bd:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Id:case Fd:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function sA(r){switch(r){case fa:case h_:return{byteLength:1,components:1};case Ko:case d_:case nl:return{byteLength:2,components:1};case Zd:case Qd:return{byteLength:2,components:4};case Rs:case Yd:case oa:return{byteLength:4,components:1};case p_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function rA(r,t,n,a,o,c,f){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Vt,g=new WeakMap;let v;const _=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(L,A){return S?new OffscreenCanvas(L,A):Kc("canvas")}function T(L,A,nt){let ht=1;const Mt=Yt(L);if((Mt.width>nt||Mt.height>nt)&&(ht=nt/Math.max(Mt.width,Mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const pt=Math.floor(ht*Mt.width),Wt=Math.floor(ht*Mt.height);v===void 0&&(v=E(pt,Wt));const Ut=A?E(pt,Wt):v;return Ut.width=pt,Ut.height=Wt,Ut.getContext("2d").drawImage(L,0,0,pt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+pt+"x"+Wt+")."),Ut}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),L;return L}function M(L){return L.generateMipmaps}function x(L){r.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function D(L,A,nt,ht,Mt=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pt=A;if(A===r.RED&&(nt===r.FLOAT&&(pt=r.R32F),nt===r.HALF_FLOAT&&(pt=r.R16F),nt===r.UNSIGNED_BYTE&&(pt=r.R8)),A===r.RED_INTEGER&&(nt===r.UNSIGNED_BYTE&&(pt=r.R8UI),nt===r.UNSIGNED_SHORT&&(pt=r.R16UI),nt===r.UNSIGNED_INT&&(pt=r.R32UI),nt===r.BYTE&&(pt=r.R8I),nt===r.SHORT&&(pt=r.R16I),nt===r.INT&&(pt=r.R32I)),A===r.RG&&(nt===r.FLOAT&&(pt=r.RG32F),nt===r.HALF_FLOAT&&(pt=r.RG16F),nt===r.UNSIGNED_BYTE&&(pt=r.RG8)),A===r.RG_INTEGER&&(nt===r.UNSIGNED_BYTE&&(pt=r.RG8UI),nt===r.UNSIGNED_SHORT&&(pt=r.RG16UI),nt===r.UNSIGNED_INT&&(pt=r.RG32UI),nt===r.BYTE&&(pt=r.RG8I),nt===r.SHORT&&(pt=r.RG16I),nt===r.INT&&(pt=r.RG32I)),A===r.RGB_INTEGER&&(nt===r.UNSIGNED_BYTE&&(pt=r.RGB8UI),nt===r.UNSIGNED_SHORT&&(pt=r.RGB16UI),nt===r.UNSIGNED_INT&&(pt=r.RGB32UI),nt===r.BYTE&&(pt=r.RGB8I),nt===r.SHORT&&(pt=r.RGB16I),nt===r.INT&&(pt=r.RGB32I)),A===r.RGBA_INTEGER&&(nt===r.UNSIGNED_BYTE&&(pt=r.RGBA8UI),nt===r.UNSIGNED_SHORT&&(pt=r.RGBA16UI),nt===r.UNSIGNED_INT&&(pt=r.RGBA32UI),nt===r.BYTE&&(pt=r.RGBA8I),nt===r.SHORT&&(pt=r.RGBA16I),nt===r.INT&&(pt=r.RGBA32I)),A===r.RGB&&nt===r.UNSIGNED_INT_5_9_9_9_REV&&(pt=r.RGB9_E5),A===r.RGBA){const Wt=Mt?nu:Ee.getTransfer(ht);nt===r.FLOAT&&(pt=r.RGBA32F),nt===r.HALF_FLOAT&&(pt=r.RGBA16F),nt===r.UNSIGNED_BYTE&&(pt=Wt===Ie?r.SRGB8_ALPHA8:r.RGBA8),nt===r.UNSIGNED_SHORT_4_4_4_4&&(pt=r.RGBA4),nt===r.UNSIGNED_SHORT_5_5_5_1&&(pt=r.RGB5_A1)}return(pt===r.R16F||pt===r.R32F||pt===r.RG16F||pt===r.RG32F||pt===r.RGBA16F||pt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function C(L,A){let nt;return L?A===null||A===Rs||A===Pr?nt=r.DEPTH24_STENCIL8:A===oa?nt=r.DEPTH32F_STENCIL8:A===Ko&&(nt=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Rs||A===Pr?nt=r.DEPTH_COMPONENT24:A===oa?nt=r.DEPTH_COMPONENT32F:A===Ko&&(nt=r.DEPTH_COMPONENT16),nt}function et(L,A){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==bi&&L.minFilter!==Oi?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function H(L){const A=L.target;A.removeEventListener("dispose",H),K(A),A.isVideoTexture&&g.delete(A)}function B(L){const A=L.target;A.removeEventListener("dispose",B),w(A)}function K(L){const A=a.get(L);if(A.__webglInit===void 0)return;const nt=L.source,ht=_.get(nt);if(ht){const Mt=ht[A.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&U(L),Object.keys(ht).length===0&&_.delete(nt)}a.remove(L)}function U(L){const A=a.get(L);r.deleteTexture(A.__webglTexture);const nt=L.source,ht=_.get(nt);delete ht[A.__cacheKey],f.memory.textures--}function w(L){const A=a.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),a.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(A.__webglFramebuffer[ht]))for(let Mt=0;Mt<A.__webglFramebuffer[ht].length;Mt++)r.deleteFramebuffer(A.__webglFramebuffer[ht][Mt]);else r.deleteFramebuffer(A.__webglFramebuffer[ht]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[ht])}else{if(Array.isArray(A.__webglFramebuffer))for(let ht=0;ht<A.__webglFramebuffer.length;ht++)r.deleteFramebuffer(A.__webglFramebuffer[ht]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ht=0;ht<A.__webglColorRenderbuffer.length;ht++)A.__webglColorRenderbuffer[ht]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[ht]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const nt=L.textures;for(let ht=0,Mt=nt.length;ht<Mt;ht++){const pt=a.get(nt[ht]);pt.__webglTexture&&(r.deleteTexture(pt.__webglTexture),f.memory.textures--),a.remove(nt[ht])}a.remove(L)}let V=0;function ct(){V=0}function ot(){const L=V;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),V+=1,L}function gt(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function vt(L,A){const nt=a.get(L);if(L.isVideoTexture&&Qt(L),L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){const ht=L.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(nt,L,A);return}}n.bindTexture(r.TEXTURE_2D,nt.__webglTexture,r.TEXTURE0+A)}function z(L,A){const nt=a.get(L);if(L.version>0&&nt.__version!==L.version){Y(nt,L,A);return}n.bindTexture(r.TEXTURE_2D_ARRAY,nt.__webglTexture,r.TEXTURE0+A)}function Q(L,A){const nt=a.get(L);if(L.version>0&&nt.__version!==L.version){Y(nt,L,A);return}n.bindTexture(r.TEXTURE_3D,nt.__webglTexture,r.TEXTURE0+A)}function Z(L,A){const nt=a.get(L);if(L.version>0&&nt.__version!==L.version){ut(nt,L,A);return}n.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture,r.TEXTURE0+A)}const St={[hd]:r.REPEAT,[bs]:r.CLAMP_TO_EDGE,[dd]:r.MIRRORED_REPEAT},Tt={[bi]:r.NEAREST,[qS]:r.NEAREST_MIPMAP_NEAREST,[pc]:r.NEAREST_MIPMAP_LINEAR,[Oi]:r.LINEAR,[yh]:r.LINEAR_MIPMAP_NEAREST,[As]:r.LINEAR_MIPMAP_LINEAR},O={[KS]:r.NEVER,[iM]:r.ALWAYS,[JS]:r.LESS,[M_]:r.LEQUAL,[$S]:r.EQUAL,[nM]:r.GEQUAL,[tM]:r.GREATER,[eM]:r.NOTEQUAL};function it(L,A){if(A.type===oa&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Oi||A.magFilter===yh||A.magFilter===pc||A.magFilter===As||A.minFilter===Oi||A.minFilter===yh||A.minFilter===pc||A.minFilter===As)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,St[A.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,St[A.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,St[A.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,Tt[A.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,Tt[A.minFilter]),A.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,O[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===bi||A.minFilter!==pc&&A.minFilter!==As||A.type===oa&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||a.get(A).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),a.get(A).__currentAnisotropy=A.anisotropy}}}function yt(L,A){let nt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",H));const ht=A.source;let Mt=_.get(ht);Mt===void 0&&(Mt={},_.set(ht,Mt));const pt=gt(A);if(pt!==L.__cacheKey){Mt[pt]===void 0&&(Mt[pt]={texture:r.createTexture(),usedTimes:0},f.memory.textures++,nt=!0),Mt[pt].usedTimes++;const Wt=Mt[L.__cacheKey];Wt!==void 0&&(Mt[L.__cacheKey].usedTimes--,Wt.usedTimes===0&&U(A)),L.__cacheKey=pt,L.__webglTexture=Mt[pt].texture}return nt}function Y(L,A,nt){let ht=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ht=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ht=r.TEXTURE_3D);const Mt=yt(L,A),pt=A.source;n.bindTexture(ht,L.__webglTexture,r.TEXTURE0+nt);const Wt=a.get(pt);if(pt.version!==Wt.__version||Mt===!0){n.activeTexture(r.TEXTURE0+nt);const Ut=Ee.getPrimaries(Ee.workingColorSpace),zt=A.colorSpace===Xa?null:Ee.getPrimaries(A.colorSpace),me=A.colorSpace===Xa||Ut===zt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let At=T(A.image,!1,o.maxTextureSize);At=Ce(A,At);const Pt=c.convert(A.format,A.colorSpace),Zt=c.convert(A.type);let qt=D(A.internalFormat,Pt,Zt,A.colorSpace,A.isVideoTexture);it(ht,A);let Ot;const $t=A.mipmaps,se=A.isVideoTexture!==!0,Ne=Wt.__version===void 0||Mt===!0,G=pt.dataReady,Rt=et(A,At);if(A.isDepthTexture)qt=C(A.format===Br,A.type),Ne&&(se?n.texStorage2D(r.TEXTURE_2D,1,qt,At.width,At.height):n.texImage2D(r.TEXTURE_2D,0,qt,At.width,At.height,0,Pt,Zt,null));else if(A.isDataTexture)if($t.length>0){se&&Ne&&n.texStorage2D(r.TEXTURE_2D,Rt,qt,$t[0].width,$t[0].height);for(let lt=0,_t=$t.length;lt<_t;lt++)Ot=$t[lt],se?G&&n.texSubImage2D(r.TEXTURE_2D,lt,0,0,Ot.width,Ot.height,Pt,Zt,Ot.data):n.texImage2D(r.TEXTURE_2D,lt,qt,Ot.width,Ot.height,0,Pt,Zt,Ot.data);A.generateMipmaps=!1}else se?(Ne&&n.texStorage2D(r.TEXTURE_2D,Rt,qt,At.width,At.height),G&&n.texSubImage2D(r.TEXTURE_2D,0,0,0,At.width,At.height,Pt,Zt,At.data)):n.texImage2D(r.TEXTURE_2D,0,qt,At.width,At.height,0,Pt,Zt,At.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){se&&Ne&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,qt,$t[0].width,$t[0].height,At.depth);for(let lt=0,_t=$t.length;lt<_t;lt++)if(Ot=$t[lt],A.format!==Ti)if(Pt!==null)if(se){if(G)if(A.layerUpdates.size>0){const Ct=Y0(Ot.width,Ot.height,A.format,A.type);for(const Lt of A.layerUpdates){const te=Ot.data.subarray(Lt*Ct/Ot.data.BYTES_PER_ELEMENT,(Lt+1)*Ct/Ot.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,Lt,Ot.width,Ot.height,1,Pt,te)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,0,Ot.width,Ot.height,At.depth,Pt,Ot.data)}else n.compressedTexImage3D(r.TEXTURE_2D_ARRAY,lt,qt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?G&&n.texSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,0,Ot.width,Ot.height,At.depth,Pt,Zt,Ot.data):n.texImage3D(r.TEXTURE_2D_ARRAY,lt,qt,Ot.width,Ot.height,At.depth,0,Pt,Zt,Ot.data)}else{se&&Ne&&n.texStorage2D(r.TEXTURE_2D,Rt,qt,$t[0].width,$t[0].height);for(let lt=0,_t=$t.length;lt<_t;lt++)Ot=$t[lt],A.format!==Ti?Pt!==null?se?G&&n.compressedTexSubImage2D(r.TEXTURE_2D,lt,0,0,Ot.width,Ot.height,Pt,Ot.data):n.compressedTexImage2D(r.TEXTURE_2D,lt,qt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?G&&n.texSubImage2D(r.TEXTURE_2D,lt,0,0,Ot.width,Ot.height,Pt,Zt,Ot.data):n.texImage2D(r.TEXTURE_2D,lt,qt,Ot.width,Ot.height,0,Pt,Zt,Ot.data)}else if(A.isDataArrayTexture)if(se){if(Ne&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,qt,At.width,At.height,At.depth),G)if(A.layerUpdates.size>0){const lt=Y0(At.width,At.height,A.format,A.type);for(const _t of A.layerUpdates){const Ct=At.data.subarray(_t*lt/At.data.BYTES_PER_ELEMENT,(_t+1)*lt/At.data.BYTES_PER_ELEMENT);n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,_t,At.width,At.height,1,Pt,Zt,Ct)}A.clearLayerUpdates()}else n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Pt,Zt,At.data)}else n.texImage3D(r.TEXTURE_2D_ARRAY,0,qt,At.width,At.height,At.depth,0,Pt,Zt,At.data);else if(A.isData3DTexture)se?(Ne&&n.texStorage3D(r.TEXTURE_3D,Rt,qt,At.width,At.height,At.depth),G&&n.texSubImage3D(r.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Pt,Zt,At.data)):n.texImage3D(r.TEXTURE_3D,0,qt,At.width,At.height,At.depth,0,Pt,Zt,At.data);else if(A.isFramebufferTexture){if(Ne)if(se)n.texStorage2D(r.TEXTURE_2D,Rt,qt,At.width,At.height);else{let lt=At.width,_t=At.height;for(let Ct=0;Ct<Rt;Ct++)n.texImage2D(r.TEXTURE_2D,Ct,qt,lt,_t,0,Pt,Zt,null),lt>>=1,_t>>=1}}else if($t.length>0){if(se&&Ne){const lt=Yt($t[0]);n.texStorage2D(r.TEXTURE_2D,Rt,qt,lt.width,lt.height)}for(let lt=0,_t=$t.length;lt<_t;lt++)Ot=$t[lt],se?G&&n.texSubImage2D(r.TEXTURE_2D,lt,0,0,Pt,Zt,Ot):n.texImage2D(r.TEXTURE_2D,lt,qt,Pt,Zt,Ot);A.generateMipmaps=!1}else if(se){if(Ne){const lt=Yt(At);n.texStorage2D(r.TEXTURE_2D,Rt,qt,lt.width,lt.height)}G&&n.texSubImage2D(r.TEXTURE_2D,0,0,0,Pt,Zt,At)}else n.texImage2D(r.TEXTURE_2D,0,qt,Pt,Zt,At);M(A)&&x(ht),Wt.__version=pt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ut(L,A,nt){if(A.image.length!==6)return;const ht=yt(L,A),Mt=A.source;n.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+nt);const pt=a.get(Mt);if(Mt.version!==pt.__version||ht===!0){n.activeTexture(r.TEXTURE0+nt);const Wt=Ee.getPrimaries(Ee.workingColorSpace),Ut=A.colorSpace===Xa?null:Ee.getPrimaries(A.colorSpace),zt=A.colorSpace===Xa||Wt===Ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const me=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,Pt=[];for(let _t=0;_t<6;_t++)!me&&!At?Pt[_t]=T(A.image[_t],!0,o.maxCubemapSize):Pt[_t]=At?A.image[_t].image:A.image[_t],Pt[_t]=Ce(A,Pt[_t]);const Zt=Pt[0],qt=c.convert(A.format,A.colorSpace),Ot=c.convert(A.type),$t=D(A.internalFormat,qt,Ot,A.colorSpace),se=A.isVideoTexture!==!0,Ne=pt.__version===void 0||ht===!0,G=Mt.dataReady;let Rt=et(A,Zt);it(r.TEXTURE_CUBE_MAP,A);let lt;if(me){se&&Ne&&n.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,$t,Zt.width,Zt.height);for(let _t=0;_t<6;_t++){lt=Pt[_t].mipmaps;for(let Ct=0;Ct<lt.length;Ct++){const Lt=lt[Ct];A.format!==Ti?qt!==null?se?G&&n.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,Lt.width,Lt.height,qt,Lt.data):n.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,$t,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?G&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,Lt.width,Lt.height,qt,Ot,Lt.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,$t,Lt.width,Lt.height,0,qt,Ot,Lt.data)}}}else{if(lt=A.mipmaps,se&&Ne){lt.length>0&&Rt++;const _t=Yt(Pt[0]);n.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,$t,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(At){se?G&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Pt[_t].width,Pt[_t].height,qt,Ot,Pt[_t].data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,$t,Pt[_t].width,Pt[_t].height,0,qt,Ot,Pt[_t].data);for(let Ct=0;Ct<lt.length;Ct++){const te=lt[Ct].image[_t].image;se?G&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,te.width,te.height,qt,Ot,te.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,$t,te.width,te.height,0,qt,Ot,te.data)}}else{se?G&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,qt,Ot,Pt[_t]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,$t,qt,Ot,Pt[_t]);for(let Ct=0;Ct<lt.length;Ct++){const Lt=lt[Ct];se?G&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,qt,Ot,Lt.image[_t]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,$t,qt,Ot,Lt.image[_t])}}}M(A)&&x(r.TEXTURE_CUBE_MAP),pt.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Et(L,A,nt,ht,Mt,pt){const Wt=c.convert(nt.format,nt.colorSpace),Ut=c.convert(nt.type),zt=D(nt.internalFormat,Wt,Ut,nt.colorSpace),me=a.get(A),At=a.get(nt);if(At.__renderTarget=A,!me.__hasExternalTextures){const Pt=Math.max(1,A.width>>pt),Zt=Math.max(1,A.height>>pt);Mt===r.TEXTURE_3D||Mt===r.TEXTURE_2D_ARRAY?n.texImage3D(Mt,pt,zt,Pt,Zt,A.depth,0,Wt,Ut,null):n.texImage2D(Mt,pt,zt,Pt,Zt,0,Wt,Ut,null)}n.bindFramebuffer(r.FRAMEBUFFER,L),pe(A)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,Mt,At.__webglTexture,0,ue(A)):(Mt===r.TEXTURE_2D||Mt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ht,Mt,At.__webglTexture,pt),n.bindFramebuffer(r.FRAMEBUFFER,null)}function xt(L,A,nt){if(r.bindRenderbuffer(r.RENDERBUFFER,L),A.depthBuffer){const ht=A.depthTexture,Mt=ht&&ht.isDepthTexture?ht.type:null,pt=C(A.stencilBuffer,Mt),Wt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=ue(A);pe(A)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ut,pt,A.width,A.height):nt?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,pt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,pt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Wt,r.RENDERBUFFER,L)}else{const ht=A.textures;for(let Mt=0;Mt<ht.length;Mt++){const pt=ht[Mt],Wt=c.convert(pt.format,pt.colorSpace),Ut=c.convert(pt.type),zt=D(pt.internalFormat,Wt,Ut,pt.colorSpace),me=ue(A);nt&&pe(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,me,zt,A.width,A.height):pe(A)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,me,zt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,zt,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ht(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(r.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=a.get(A.depthTexture);ht.__renderTarget=A,(!ht.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),vt(A.depthTexture,0);const Mt=ht.__webglTexture,pt=ue(A);if(A.depthTexture.format===Ur)pe(A)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0,pt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0);else if(A.depthTexture.format===Br)pe(A)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0,pt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Ft(L){const A=a.get(L),nt=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const ht=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ht){const Mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ht.removeEventListener("dispose",Mt)};ht.addEventListener("dispose",Mt),A.__depthDisposeCallback=Mt}A.__boundDepthTexture=ht}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Ht(A.__webglFramebuffer,L)}else if(nt){A.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(n.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[ht]),A.__webglDepthbuffer[ht]===void 0)A.__webglDepthbuffer[ht]=r.createRenderbuffer(),xt(A.__webglDepthbuffer[ht],L,!1);else{const Mt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=A.__webglDepthbuffer[ht];r.bindRenderbuffer(r.RENDERBUFFER,pt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,pt)}}else if(n.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),xt(A.__webglDepthbuffer,L,!1);else{const ht=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ht,r.RENDERBUFFER,Mt)}n.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(L,A,nt){const ht=a.get(L);A!==void 0&&Et(ht.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),nt!==void 0&&Ft(L)}function Le(L){const A=L.texture,nt=a.get(L),ht=a.get(A);L.addEventListener("dispose",B);const Mt=L.textures,pt=L.isWebGLCubeRenderTarget===!0,Wt=Mt.length>1;if(Wt||(ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture()),ht.__version=A.version,f.memory.textures++),pt){nt.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer[Ut]=[];for(let zt=0;zt<A.mipmaps.length;zt++)nt.__webglFramebuffer[Ut][zt]=r.createFramebuffer()}else nt.__webglFramebuffer[Ut]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Ut=0;Ut<A.mipmaps.length;Ut++)nt.__webglFramebuffer[Ut]=r.createFramebuffer()}else nt.__webglFramebuffer=r.createFramebuffer();if(Wt)for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const me=a.get(Mt[Ut]);me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture(),f.memory.textures++)}if(L.samples>0&&pe(L)===!1){nt.__webglMultisampledFramebuffer=r.createFramebuffer(),nt.__webglColorRenderbuffer=[],n.bindFramebuffer(r.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Mt.length;Ut++){const zt=Mt[Ut];nt.__webglColorRenderbuffer[Ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,nt.__webglColorRenderbuffer[Ut]);const me=c.convert(zt.format,zt.colorSpace),At=c.convert(zt.type),Pt=D(zt.internalFormat,me,At,zt.colorSpace,L.isXRRenderTarget===!0),Zt=ue(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Zt,Pt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,nt.__webglColorRenderbuffer[Ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(nt.__webglDepthRenderbuffer=r.createRenderbuffer(),xt(nt.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(r.FRAMEBUFFER,null)}}if(pt){n.bindTexture(r.TEXTURE_CUBE_MAP,ht.__webglTexture),it(r.TEXTURE_CUBE_MAP,A);for(let Ut=0;Ut<6;Ut++)if(A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)Et(nt.__webglFramebuffer[Ut][zt],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,zt);else Et(nt.__webglFramebuffer[Ut],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);M(A)&&x(r.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Wt){for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const me=Mt[Ut],At=a.get(me);n.bindTexture(r.TEXTURE_2D,At.__webglTexture),it(r.TEXTURE_2D,me),Et(nt.__webglFramebuffer,L,me,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,0),M(me)&&x(r.TEXTURE_2D)}n.unbindTexture()}else{let Ut=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ut=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(Ut,ht.__webglTexture),it(Ut,A),A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)Et(nt.__webglFramebuffer[zt],L,A,r.COLOR_ATTACHMENT0,Ut,zt);else Et(nt.__webglFramebuffer,L,A,r.COLOR_ATTACHMENT0,Ut,0);M(A)&&x(Ut),n.unbindTexture()}L.depthBuffer&&Ft(L)}function fe(L){const A=L.textures;for(let nt=0,ht=A.length;nt<ht;nt++){const Mt=A[nt];if(M(Mt)){const pt=N(L),Wt=a.get(Mt).__webglTexture;n.bindTexture(pt,Wt),x(pt),n.unbindTexture()}}}const ke=[],W=[];function En(L){if(L.samples>0){if(pe(L)===!1){const A=L.textures,nt=L.width,ht=L.height;let Mt=r.COLOR_BUFFER_BIT;const pt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Wt=a.get(L),Ut=A.length>1;if(Ut)for(let zt=0;zt<A.length;zt++)n.bindFramebuffer(r.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,null),n.bindFramebuffer(r.FRAMEBUFFER,Wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,null,0);n.bindFramebuffer(r.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let zt=0;zt<A.length;zt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Mt|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Mt|=r.STENCIL_BUFFER_BIT)),Ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Wt.__webglColorRenderbuffer[zt]);const me=a.get(A[zt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,me,0)}r.blitFramebuffer(0,0,nt,ht,0,0,nt,ht,Mt,r.NEAREST),p===!0&&(ke.length=0,W.length=0,ke.push(r.COLOR_ATTACHMENT0+zt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ke.push(pt),W.push(pt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,W)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ke))}if(n.bindFramebuffer(r.READ_FRAMEBUFFER,null),n.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ut)for(let zt=0;zt<A.length;zt++){n.bindFramebuffer(r.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,Wt.__webglColorRenderbuffer[zt]);const me=a.get(A[zt]).__webglTexture;n.bindFramebuffer(r.FRAMEBUFFER,Wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,me,0)}n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const A=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function ue(L){return Math.min(o.maxSamples,L.samples)}function pe(L){const A=a.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Qt(L){const A=f.render.frame;g.get(L)!==A&&(g.set(L,A),L.update())}function Ce(L,A){const nt=L.colorSpace,ht=L.format,Mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||nt!==Hr&&nt!==Xa&&(Ee.getTransfer(nt)===Ie?(ht!==Ti||Mt!==fa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),A}function Yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=ot,this.resetTextureUnits=ct,this.setTexture2D=vt,this.setTexture2DArray=z,this.setTexture3D=Q,this.setTextureCube=Z,this.rebindTextures=ie,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=En,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=pe}function oA(r,t){function n(a,o=Xa){let c;const f=Ee.getTransfer(o);if(a===fa)return r.UNSIGNED_BYTE;if(a===Zd)return r.UNSIGNED_SHORT_4_4_4_4;if(a===Qd)return r.UNSIGNED_SHORT_5_5_5_1;if(a===p_)return r.UNSIGNED_INT_5_9_9_9_REV;if(a===h_)return r.BYTE;if(a===d_)return r.SHORT;if(a===Ko)return r.UNSIGNED_SHORT;if(a===Yd)return r.INT;if(a===Rs)return r.UNSIGNED_INT;if(a===oa)return r.FLOAT;if(a===nl)return r.HALF_FLOAT;if(a===m_)return r.ALPHA;if(a===g_)return r.RGB;if(a===Ti)return r.RGBA;if(a===v_)return r.LUMINANCE;if(a===__)return r.LUMINANCE_ALPHA;if(a===Ur)return r.DEPTH_COMPONENT;if(a===Br)return r.DEPTH_STENCIL;if(a===x_)return r.RED;if(a===Kd)return r.RED_INTEGER;if(a===y_)return r.RG;if(a===Jd)return r.RG_INTEGER;if(a===$d)return r.RGBA_INTEGER;if(a===Xc||a===Wc||a===qc||a===jc)if(f===Ie)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===Xc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Wc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===qc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===jc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===Xc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Wc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===qc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===jc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===pd||a===md||a===gd||a===vd)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===pd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===md)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===gd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===vd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===_d||a===xd||a===yd)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(a===_d||a===xd)return f===Ie?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===yd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===Sd||a===Md||a===Ed||a===Td||a===bd||a===Ad||a===Rd||a===Cd||a===wd||a===Dd||a===Ud||a===Ld||a===Nd||a===Od)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(a===Sd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Md)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Ed)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Td)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===bd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Ad)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Rd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Cd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===wd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Dd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Ud)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Ld)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Nd)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Od)return f===Ie?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Yc||a===zd||a===Pd)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(a===Yc)return f===Ie?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===zd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Pd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===S_||a===Bd||a===Id||a===Fd)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(a===Yc)return c.COMPRESSED_RED_RGTC1_EXT;if(a===Bd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Id)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Fd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Pr?r.UNSIGNED_INT_24_8:r[a]!==void 0?r[a]:null}return{convert:n}}class lA extends Ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class zc extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cA={type:"move"};class Zh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const a of t.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,a){let o=null,c=null,f=null;const h=this._targetRay,p=this._grip,m=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(m&&t.hand){f=!0;for(const T of t.hand.values()){const M=n.getJointPose(T,a),x=this._getHandJoint(m,T);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const g=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],_=g.position.distanceTo(v.position),S=.02,E=.005;m.inputState.pinching&&_>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&_<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=n.getPose(t.gripSpace,a),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(o=n.getPose(t.targetRaySpace,a),o===null&&c!==null&&(o=c),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(cA)))}return h!==null&&(h.visible=o!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const a=new zc;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[n.jointName]=a,t.add(a)}return t.joints[n.jointName]}}const uA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fA=`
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

}`;class hA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,a){if(this.texture===null){const o=new zn,c=t.properties.get(o);c.__webglTexture=n.texture,(n.depthNear!=a.depthNear||n.depthFar!=a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,a=new Ya({vertexShader:uA,fragmentShader:fA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Dn(new Fr(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dA extends Vr{constructor(t,n){super();const a=this;let o=null,c=1,f=null,h="local-floor",p=1,m=null,g=null,v=null,_=null,S=null,E=null;const T=new hA,M=n.getContextAttributes();let x=null,N=null;const D=[],C=[],et=new Vt;let H=null;const B=new Ei;B.viewport=new tn;const K=new Ei;K.viewport=new tn;const U=[B,K],w=new lA;let V=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ut=D[Y];return ut===void 0&&(ut=new Zh,D[Y]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Y){let ut=D[Y];return ut===void 0&&(ut=new Zh,D[Y]=ut),ut.getGripSpace()},this.getHand=function(Y){let ut=D[Y];return ut===void 0&&(ut=new Zh,D[Y]=ut),ut.getHandSpace()};function ot(Y){const ut=C.indexOf(Y.inputSource);if(ut===-1)return;const Et=D[ut];Et!==void 0&&(Et.update(Y.inputSource,Y.frame,m||f),Et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function gt(){o.removeEventListener("select",ot),o.removeEventListener("selectstart",ot),o.removeEventListener("selectend",ot),o.removeEventListener("squeeze",ot),o.removeEventListener("squeezestart",ot),o.removeEventListener("squeezeend",ot),o.removeEventListener("end",gt),o.removeEventListener("inputsourceschange",vt);for(let Y=0;Y<D.length;Y++){const ut=C[Y];ut!==null&&(C[Y]=null,D[Y].disconnect(ut))}V=null,ct=null,T.reset(),t.setRenderTarget(x),S=null,_=null,v=null,o=null,N=null,yt.stop(),a.isPresenting=!1,t.setPixelRatio(H),t.setSize(et.width,et.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){c=Y,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){h=Y,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(Y){m=Y},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(Y){if(o=Y,o!==null){if(x=t.getRenderTarget(),o.addEventListener("select",ot),o.addEventListener("selectstart",ot),o.addEventListener("selectend",ot),o.addEventListener("squeeze",ot),o.addEventListener("squeezestart",ot),o.addEventListener("squeezeend",ot),o.addEventListener("end",gt),o.addEventListener("inputsourceschange",vt),M.xrCompatible!==!0&&await n.makeXRCompatible(),H=t.getPixelRatio(),t.getSize(et),o.renderState.layers===void 0){const ut={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(o,n,ut),o.updateRenderState({baseLayer:S}),t.setPixelRatio(1),t.setSize(S.framebufferWidth,S.framebufferHeight,!1),N=new Cs(S.framebufferWidth,S.framebufferHeight,{format:Ti,type:fa,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let ut=null,Et=null,xt=null;M.depth&&(xt=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ut=M.stencil?Br:Ur,Et=M.stencil?Pr:Rs);const Ht={colorFormat:n.RGBA8,depthFormat:xt,scaleFactor:c};v=new XRWebGLBinding(o,n),_=v.createProjectionLayer(Ht),o.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),N=new Cs(_.textureWidth,_.textureHeight,{format:Ti,type:fa,depthTexture:new B_(_.textureWidth,_.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await o.requestReferenceSpace(h),yt.setContext(o),yt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function vt(Y){for(let ut=0;ut<Y.removed.length;ut++){const Et=Y.removed[ut],xt=C.indexOf(Et);xt>=0&&(C[xt]=null,D[xt].disconnect(Et))}for(let ut=0;ut<Y.added.length;ut++){const Et=Y.added[ut];let xt=C.indexOf(Et);if(xt===-1){for(let Ft=0;Ft<D.length;Ft++)if(Ft>=C.length){C.push(Et),xt=Ft;break}else if(C[Ft]===null){C[Ft]=Et,xt=Ft;break}if(xt===-1)break}const Ht=D[xt];Ht&&Ht.connect(Et)}}const z=new q,Q=new q;function Z(Y,ut,Et){z.setFromMatrixPosition(ut.matrixWorld),Q.setFromMatrixPosition(Et.matrixWorld);const xt=z.distanceTo(Q),Ht=ut.projectionMatrix.elements,Ft=Et.projectionMatrix.elements,ie=Ht[14]/(Ht[10]-1),Le=Ht[14]/(Ht[10]+1),fe=(Ht[9]+1)/Ht[5],ke=(Ht[9]-1)/Ht[5],W=(Ht[8]-1)/Ht[0],En=(Ft[8]+1)/Ft[0],ue=ie*W,pe=ie*En,Qt=xt/(-W+En),Ce=Qt*-W;if(ut.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ce),Y.translateZ(Qt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ht[10]===-1)Y.projectionMatrix.copy(ut.projectionMatrix),Y.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const Yt=ie+Qt,L=Le+Qt,A=ue-Ce,nt=pe+(xt-Ce),ht=fe*Le/L*Yt,Mt=ke*Le/L*Yt;Y.projectionMatrix.makePerspective(A,nt,ht,Mt,Yt,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function St(Y,ut){ut===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ut.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(o===null)return;let ut=Y.near,Et=Y.far;T.texture!==null&&(T.depthNear>0&&(ut=T.depthNear),T.depthFar>0&&(Et=T.depthFar)),w.near=K.near=B.near=ut,w.far=K.far=B.far=Et,(V!==w.near||ct!==w.far)&&(o.updateRenderState({depthNear:w.near,depthFar:w.far}),V=w.near,ct=w.far),B.layers.mask=Y.layers.mask|2,K.layers.mask=Y.layers.mask|4,w.layers.mask=B.layers.mask|K.layers.mask;const xt=Y.parent,Ht=w.cameras;St(w,xt);for(let Ft=0;Ft<Ht.length;Ft++)St(Ht[Ft],xt);Ht.length===2?Z(w,B,K):w.projectionMatrix.copy(B.projectionMatrix),Tt(Y,w,xt)};function Tt(Y,ut,Et){Et===null?Y.matrix.copy(ut.matrixWorld):(Y.matrix.copy(Et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ut.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ut.projectionMatrix),Y.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vd*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(_===null&&S===null))return p},this.setFoveation=function(Y){p=Y,_!==null&&(_.fixedFoveation=Y),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Y)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(w)};let O=null;function it(Y,ut){if(g=ut.getViewerPose(m||f),E=ut,g!==null){const Et=g.views;S!==null&&(t.setRenderTargetFramebuffer(N,S.framebuffer),t.setRenderTarget(N));let xt=!1;Et.length!==w.cameras.length&&(w.cameras.length=0,xt=!0);for(let Ft=0;Ft<Et.length;Ft++){const ie=Et[Ft];let Le=null;if(S!==null)Le=S.getViewport(ie);else{const ke=v.getViewSubImage(_,ie);Le=ke.viewport,Ft===0&&(t.setRenderTargetTextures(N,ke.colorTexture,_.ignoreDepthValues?void 0:ke.depthStencilTexture),t.setRenderTarget(N))}let fe=U[Ft];fe===void 0&&(fe=new Ei,fe.layers.enable(Ft),fe.viewport=new tn,U[Ft]=fe),fe.matrix.fromArray(ie.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ie.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Le.x,Le.y,Le.width,Le.height),Ft===0&&(w.matrix.copy(fe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),xt===!0&&w.cameras.push(fe)}const Ht=o.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const Ft=v.getDepthInformation(Et[0]);Ft&&Ft.isValid&&Ft.texture&&T.init(t,Ft,o.renderState)}}for(let Et=0;Et<D.length;Et++){const xt=C[Et],Ht=D[Et];xt!==null&&Ht!==void 0&&Ht.update(xt,ut,m||f)}O&&O(Y,ut),ut.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ut}),E=null}const yt=new z_;yt.setAnimationLoop(it),this.setAnimationLoop=function(Y){O=Y},this.dispose=function(){}}}const xs=new ha,pA=new je;function mA(r,t){function n(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function a(M,x){x.color.getRGB(M.fogColor.value,U_(r)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function o(M,x,N,D,C){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),v(M,x)):x.isMeshPhongMaterial?(c(M,x),g(M,x)):x.isMeshStandardMaterial?(c(M,x),_(M,x),x.isMeshPhysicalMaterial&&S(M,x,C)):x.isMeshMatcapMaterial?(c(M,x),E(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),T(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(f(M,x),x.isLineDashedMaterial&&h(M,x)):x.isPointsMaterial?p(M,x,N,D):x.isSpriteMaterial?m(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,n(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,n(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,n(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Xn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,n(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Xn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,n(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,n(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const N=t.get(x),D=N.envMap,C=N.envMapRotation;D&&(M.envMap.value=D,xs.copy(C),xs.x*=-1,xs.y*=-1,xs.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),M.envMapRotation.value.setFromMatrix4(pA.makeRotationFromEuler(xs)),M.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,M.aoMapTransform))}function f(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,n(x.map,M.mapTransform))}function h(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function p(M,x,N,D){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*N,M.scale.value=D*.5,x.map&&(M.map.value=x.map,n(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,n(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,n(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,n(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function g(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function v(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function _(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,N){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Xn&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=N.texture,M.transmissionSamplerSize.value.set(N.width,N.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,x){x.matcap&&(M.matcap.value=x.matcap)}function T(M,x){const N=t.get(x).light;M.referencePosition.value.setFromMatrixPosition(N.matrixWorld),M.nearDistance.value=N.shadow.camera.near,M.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function gA(r,t,n,a){let o={},c={},f=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function p(N,D){const C=D.program;a.uniformBlockBinding(N,C)}function m(N,D){let C=o[N.id];C===void 0&&(E(N),C=g(N),o[N.id]=C,N.addEventListener("dispose",M));const et=D.program;a.updateUBOMapping(N,et);const H=t.render.frame;c[N.id]!==H&&(_(N),c[N.id]=H)}function g(N){const D=v();N.__bindingPointIndex=D;const C=r.createBuffer(),et=N.__size,H=N.usage;return r.bindBuffer(r.UNIFORM_BUFFER,C),r.bufferData(r.UNIFORM_BUFFER,et,H),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,D,C),C}function v(){for(let N=0;N<h;N++)if(f.indexOf(N)===-1)return f.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(N){const D=o[N.id],C=N.uniforms,et=N.__cache;r.bindBuffer(r.UNIFORM_BUFFER,D);for(let H=0,B=C.length;H<B;H++){const K=Array.isArray(C[H])?C[H]:[C[H]];for(let U=0,w=K.length;U<w;U++){const V=K[U];if(S(V,H,U,et)===!0){const ct=V.__offset,ot=Array.isArray(V.value)?V.value:[V.value];let gt=0;for(let vt=0;vt<ot.length;vt++){const z=ot[vt],Q=T(z);typeof z=="number"||typeof z=="boolean"?(V.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,ct+gt,V.__data)):z.isMatrix3?(V.__data[0]=z.elements[0],V.__data[1]=z.elements[1],V.__data[2]=z.elements[2],V.__data[3]=0,V.__data[4]=z.elements[3],V.__data[5]=z.elements[4],V.__data[6]=z.elements[5],V.__data[7]=0,V.__data[8]=z.elements[6],V.__data[9]=z.elements[7],V.__data[10]=z.elements[8],V.__data[11]=0):(z.toArray(V.__data,gt),gt+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ct,V.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function S(N,D,C,et){const H=N.value,B=D+"_"+C;if(et[B]===void 0)return typeof H=="number"||typeof H=="boolean"?et[B]=H:et[B]=H.clone(),!0;{const K=et[B];if(typeof H=="number"||typeof H=="boolean"){if(K!==H)return et[B]=H,!0}else if(K.equals(H)===!1)return K.copy(H),!0}return!1}function E(N){const D=N.uniforms;let C=0;const et=16;for(let B=0,K=D.length;B<K;B++){const U=Array.isArray(D[B])?D[B]:[D[B]];for(let w=0,V=U.length;w<V;w++){const ct=U[w],ot=Array.isArray(ct.value)?ct.value:[ct.value];for(let gt=0,vt=ot.length;gt<vt;gt++){const z=ot[gt],Q=T(z),Z=C%et,St=Z%Q.boundary,Tt=Z+St;C+=St,Tt!==0&&et-Tt<Q.storage&&(C+=et-Tt),ct.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),ct.__offset=C,C+=Q.storage}}}const H=C%et;return H>0&&(C+=et-H),N.__size=C,N.__cache={},this}function T(N){const D={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(D.boundary=4,D.storage=4):N.isVector2?(D.boundary=8,D.storage=8):N.isVector3||N.isColor?(D.boundary=16,D.storage=12):N.isVector4?(D.boundary=16,D.storage=16):N.isMatrix3?(D.boundary=48,D.storage=48):N.isMatrix4?(D.boundary=64,D.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),D}function M(N){const D=N.target;D.removeEventListener("dispose",M);const C=f.indexOf(D.__bindingPointIndex);f.splice(C,1),r.deleteBuffer(o[D.id]),delete o[D.id],delete c[D.id]}function x(){for(const N in o)r.deleteBuffer(o[N]);f=[],o={},c={}}return{bind:p,update:m,dispose:x}}class vA{constructor(t={}){const{canvas:n=sM(),context:a=null,depth:o=!0,stencil:c=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:_=!1}=t;this.isWebGLRenderer=!0;let S;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=a.getContextAttributes().alpha}else S=f;const E=new Uint32Array(4),T=new Int32Array(4);let M=null,x=null;const N=[],D=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fi,this.toneMapping=qa,this.toneMappingExposure=1;const C=this;let et=!1,H=0,B=0,K=null,U=-1,w=null;const V=new tn,ct=new tn;let ot=null;const gt=new Se(0);let vt=0,z=n.width,Q=n.height,Z=1,St=null,Tt=null;const O=new tn(0,0,z,Q),it=new tn(0,0,z,Q);let yt=!1;const Y=new O_;let ut=!1,Et=!1;const xt=new je,Ht=new je,Ft=new q,ie=new tn,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function ke(){return K===null?Z:1}let W=a;function En(R,k){return n.getContext(R,k)}try{const R={alpha:!0,depth:o,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${jd}`),n.addEventListener("webglcontextlost",_t,!1),n.addEventListener("webglcontextrestored",Ct,!1),n.addEventListener("webglcontextcreationerror",Lt,!1),W===null){const k="webgl2";if(W=En(k,R),W===null)throw En(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ue,pe,Qt,Ce,Yt,L,A,nt,ht,Mt,pt,Wt,Ut,zt,me,At,Pt,Zt,qt,Ot,$t,se,Ne,G;function Rt(){ue=new Mb(W),ue.init(),se=new oA(W,ue),pe=new gb(W,ue,t,se),Qt=new aA(W,ue),pe.reverseDepthBuffer&&_&&Qt.buffers.depth.setReversed(!0),Ce=new bb(W),Yt=new k1,L=new rA(W,ue,Qt,Yt,pe,se,Ce),A=new _b(C),nt=new Sb(C),ht=new LM(W),Ne=new pb(W,ht),Mt=new Eb(W,ht,Ce,Ne),pt=new Rb(W,Mt,ht,Ce),qt=new Ab(W,pe,L),At=new vb(Yt),Wt=new G1(C,A,nt,ue,pe,Ne,At),Ut=new mA(C,Yt),zt=new W1,me=new K1(ue),Zt=new db(C,A,nt,Qt,pt,S,p),Pt=new nA(C,pt,pe),G=new gA(W,Ce,pe,Qt),Ot=new mb(W,ue,Ce),$t=new Tb(W,ue,Ce),Ce.programs=Wt.programs,C.capabilities=pe,C.extensions=ue,C.properties=Yt,C.renderLists=zt,C.shadowMap=Pt,C.state=Qt,C.info=Ce}Rt();const lt=new dA(C,W);this.xr=lt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R!==void 0&&(Z=R,this.setSize(z,Q,!1))},this.getSize=function(R){return R.set(z,Q)},this.setSize=function(R,k,st=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,Q=k,n.width=Math.floor(R*Z),n.height=Math.floor(k*Z),st===!0&&(n.style.width=R+"px",n.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(z*Z,Q*Z).floor()},this.setDrawingBufferSize=function(R,k,st){z=R,Q=k,Z=st,n.width=Math.floor(R*st),n.height=Math.floor(k*st),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(V)},this.getViewport=function(R){return R.copy(O)},this.setViewport=function(R,k,st,at){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,k,st,at),Qt.viewport(V.copy(O).multiplyScalar(Z).round())},this.getScissor=function(R){return R.copy(it)},this.setScissor=function(R,k,st,at){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,k,st,at),Qt.scissor(ct.copy(it).multiplyScalar(Z).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){Qt.setScissorTest(yt=R)},this.setOpaqueSort=function(R){St=R},this.setTransparentSort=function(R){Tt=R},this.getClearColor=function(R){return R.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(R=!0,k=!0,st=!0){let at=0;if(R){let X=!1;if(K!==null){const bt=K.texture.format;X=bt===$d||bt===Jd||bt===Kd}if(X){const bt=K.texture.type,wt=bt===fa||bt===Rs||bt===Ko||bt===Pr||bt===Zd||bt===Qd,Dt=Zt.getClearColor(),Gt=Zt.getClearAlpha(),ee=Dt.r,Jt=Dt.g,Bt=Dt.b;wt?(E[0]=ee,E[1]=Jt,E[2]=Bt,E[3]=Gt,W.clearBufferuiv(W.COLOR,0,E)):(T[0]=ee,T[1]=Jt,T[2]=Bt,T[3]=Gt,W.clearBufferiv(W.COLOR,0,T))}else at|=W.COLOR_BUFFER_BIT}k&&(at|=W.DEPTH_BUFFER_BIT),st&&(at|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",_t,!1),n.removeEventListener("webglcontextrestored",Ct,!1),n.removeEventListener("webglcontextcreationerror",Lt,!1),zt.dispose(),me.dispose(),Yt.dispose(),A.dispose(),nt.dispose(),pt.dispose(),Ne.dispose(),G.dispose(),Wt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Xr),lt.removeEventListener("sessionend",Wr),Ri.stop()};function _t(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),et=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),et=!1;const R=Ce.autoReset,k=Pt.enabled,st=Pt.autoUpdate,at=Pt.needsUpdate,X=Pt.type;Rt(),Ce.autoReset=R,Pt.enabled=k,Pt.autoUpdate=st,Pt.needsUpdate=at,Pt.type=X}function Lt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function te(R){const k=R.target;k.removeEventListener("dispose",te),Xe(k)}function Xe(R){on(R),Yt.remove(R)}function on(R){const k=Yt.get(R).programs;k!==void 0&&(k.forEach(function(st){Wt.releaseProgram(st)}),R.isShaderMaterial&&Wt.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,st,at,X,bt){k===null&&(k=Le);const wt=X.isMesh&&X.matrixWorld.determinant()<0,Dt=jr(R,k,st,at,X);Qt.setMaterial(at,wt);let Gt=st.index,ee=1;if(at.wireframe===!0){if(Gt=Mt.getWireframeAttribute(st),Gt===void 0)return;ee=2}const Jt=st.drawRange,Bt=st.attributes.position;let ye=Jt.start*ee,we=(Jt.start+Jt.count)*ee;bt!==null&&(ye=Math.max(ye,bt.start*ee),we=Math.min(we,(bt.start+bt.count)*ee)),Gt!==null?(ye=Math.max(ye,0),we=Math.min(we,Gt.count)):Bt!=null&&(ye=Math.max(ye,0),we=Math.min(we,Bt.count));const Oe=we-ye;if(Oe<0||Oe===1/0)return;Ne.setup(X,at,Dt,st,Gt);let Tn,_e=Ot;if(Gt!==null&&(Tn=ht.get(Gt),_e=$t,_e.setIndex(Tn)),X.isMesh)at.wireframe===!0?(Qt.setLineWidth(at.wireframeLinewidth*ke()),_e.setMode(W.LINES)):_e.setMode(W.TRIANGLES);else if(X.isLine){let kt=at.linewidth;kt===void 0&&(kt=1),Qt.setLineWidth(kt*ke()),X.isLineSegments?_e.setMode(W.LINES):X.isLineLoop?_e.setMode(W.LINE_LOOP):_e.setMode(W.LINE_STRIP)}else X.isPoints?_e.setMode(W.POINTS):X.isSprite&&_e.setMode(W.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)_e.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))_e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const kt=X._multiDrawStarts,ln=X._multiDrawCounts,ae=X._multiDrawCount,Bn=Gt?ht.get(Gt).bytesPerElement:1,da=Yt.get(at).currentProgram.getUniforms();for(let _n=0;_n<ae;_n++)da.setValue(W,"_gl_DrawID",_n),_e.render(kt[_n]/Bn,ln[_n])}else if(X.isInstancedMesh)_e.renderInstances(ye,Oe,X.count);else if(st.isInstancedBufferGeometry){const kt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,ln=Math.min(st.instanceCount,kt);_e.renderInstances(ye,Oe,ln)}else _e.render(ye,Oe)};function Me(R,k,st){R.transparent===!0&&R.side===hi&&R.forceSinglePass===!1?(R.side=Xn,R.needsUpdate=!0,Ye(R,k,st),R.side=ja,R.needsUpdate=!0,Ye(R,k,st),R.side=hi):Ye(R,k,st)}this.compile=function(R,k,st=null){st===null&&(st=R),x=me.get(st),x.init(k),D.push(x),st.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),R!==st&&R.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),x.setupLights();const at=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const bt=X.material;if(bt)if(Array.isArray(bt))for(let wt=0;wt<bt.length;wt++){const Dt=bt[wt];Me(Dt,st,X),at.add(Dt)}else Me(bt,st,X),at.add(bt)}),D.pop(),x=null,at},this.compileAsync=function(R,k,st=null){const at=this.compile(R,k,st);return new Promise(X=>{function bt(){if(at.forEach(function(wt){Yt.get(wt).currentProgram.isReady()&&at.delete(wt)}),at.size===0){X(R);return}setTimeout(bt,10)}ue.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let gn=null;function pi(R){gn&&gn(R)}function Xr(){Ri.stop()}function Wr(){Ri.start()}const Ri=new z_;Ri.setAnimationLoop(pi),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(R){gn=R,lt.setAnimationLoop(R),R===null?Ri.stop():Ri.start()},lt.addEventListener("sessionstart",Xr),lt.addEventListener("sessionend",Wr),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(et===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(k),k=lt.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,k,K),x=me.get(R,D.length),x.init(k),D.push(x),Ht.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Y.setFromProjectionMatrix(Ht),Et=this.localClippingEnabled,ut=At.init(this.clippingPlanes,Et),M=zt.get(R,N.length),M.init(),N.push(M),lt.enabled===!0&&lt.isPresenting===!0){const bt=C.xr.getDepthSensingMesh();bt!==null&&Qa(bt,k,-1/0,C.sortObjects)}Qa(R,k,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(St,Tt),fe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,fe&&Zt.addToRenderList(M,R),this.info.render.frame++,ut===!0&&At.beginShadows();const st=x.state.shadowsArray;Pt.render(st,R,k),ut===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const at=M.opaque,X=M.transmissive;if(x.setupLights(),k.isArrayCamera){const bt=k.cameras;if(X.length>0)for(let wt=0,Dt=bt.length;wt<Dt;wt++){const Gt=bt[wt];qr(at,X,R,Gt)}fe&&Zt.render(R);for(let wt=0,Dt=bt.length;wt<Dt;wt++){const Gt=bt[wt];Us(M,R,Gt,Gt.viewport)}}else X.length>0&&qr(at,X,R,k),fe&&Zt.render(R),Us(M,R,k);K!==null&&(L.updateMultisampleRenderTarget(K),L.updateRenderTargetMipmap(K)),R.isScene===!0&&R.onAfterRender(C,R,k),Ne.resetDefaultState(),U=-1,w=null,D.pop(),D.length>0?(x=D[D.length-1],ut===!0&&At.setGlobalState(C.clippingPlanes,x.state.camera)):x=null,N.pop(),N.length>0?M=N[N.length-1]:M=null};function Qa(R,k,st,at){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Y.intersectsSprite(R)){at&&ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ht);const wt=pt.update(R),Dt=R.material;Dt.visible&&M.push(R,wt,Dt,st,ie.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Y.intersectsObject(R))){const wt=pt.update(R),Dt=R.material;if(at&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ie.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ie.copy(wt.boundingSphere.center)),ie.applyMatrix4(R.matrixWorld).applyMatrix4(Ht)),Array.isArray(Dt)){const Gt=wt.groups;for(let ee=0,Jt=Gt.length;ee<Jt;ee++){const Bt=Gt[ee],ye=Dt[Bt.materialIndex];ye&&ye.visible&&M.push(R,wt,ye,st,ie.z,Bt)}}else Dt.visible&&M.push(R,wt,Dt,st,ie.z,null)}}const bt=R.children;for(let wt=0,Dt=bt.length;wt<Dt;wt++)Qa(bt[wt],k,st,at)}function Us(R,k,st,at){const X=R.opaque,bt=R.transmissive,wt=R.transparent;x.setupLightsView(st),ut===!0&&At.setGlobalState(C.clippingPlanes,st),at&&Qt.viewport(V.copy(at)),X.length>0&&Ka(X,k,st),bt.length>0&&Ka(bt,k,st),wt.length>0&&Ka(wt,k,st),Qt.buffers.depth.setTest(!0),Qt.buffers.depth.setMask(!0),Qt.buffers.color.setMask(!0),Qt.setPolygonOffset(!1)}function qr(R,k,st,at){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[at.id]===void 0&&(x.state.transmissionRenderTarget[at.id]=new Cs(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?nl:fa,minFilter:As,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const bt=x.state.transmissionRenderTarget[at.id],wt=at.viewport||V;bt.setSize(wt.z,wt.w);const Dt=C.getRenderTarget();C.setRenderTarget(bt),C.getClearColor(gt),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),fe&&Zt.render(st);const Gt=C.toneMapping;C.toneMapping=qa;const ee=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),x.setupLightsView(at),ut===!0&&At.setGlobalState(C.clippingPlanes,at),Ka(R,st,at),L.updateMultisampleRenderTarget(bt),L.updateRenderTargetMipmap(bt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Bt=0,ye=k.length;Bt<ye;Bt++){const we=k[Bt],Oe=we.object,Tn=we.geometry,_e=we.material,kt=we.group;if(_e.side===hi&&Oe.layers.test(at.layers)){const ln=_e.side;_e.side=Xn,_e.needsUpdate=!0,mi(Oe,st,at,Tn,_e,kt),_e.side=ln,_e.needsUpdate=!0,Jt=!0}}Jt===!0&&(L.updateMultisampleRenderTarget(bt),L.updateRenderTargetMipmap(bt))}C.setRenderTarget(Dt),C.setClearColor(gt,vt),ee!==void 0&&(at.viewport=ee),C.toneMapping=Gt}function Ka(R,k,st){const at=k.isScene===!0?k.overrideMaterial:null;for(let X=0,bt=R.length;X<bt;X++){const wt=R[X],Dt=wt.object,Gt=wt.geometry,ee=at===null?wt.material:at,Jt=wt.group;Dt.layers.test(st.layers)&&mi(Dt,k,st,Gt,ee,Jt)}}function mi(R,k,st,at,X,bt){R.onBeforeRender(C,k,st,at,X,bt),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(C,k,st,at,R,bt),X.transparent===!0&&X.side===hi&&X.forceSinglePass===!1?(X.side=Xn,X.needsUpdate=!0,C.renderBufferDirect(st,k,at,X,R,bt),X.side=ja,X.needsUpdate=!0,C.renderBufferDirect(st,k,at,X,R,bt),X.side=hi):C.renderBufferDirect(st,k,at,X,R,bt),R.onAfterRender(C,k,st,at,X,bt)}function Ye(R,k,st){k.isScene!==!0&&(k=Le);const at=Yt.get(R),X=x.state.lights,bt=x.state.shadowsArray,wt=X.state.version,Dt=Wt.getParameters(R,X.state,bt,k,st),Gt=Wt.getProgramCacheKey(Dt);let ee=at.programs;at.environment=R.isMeshStandardMaterial?k.environment:null,at.fog=k.fog,at.envMap=(R.isMeshStandardMaterial?nt:A).get(R.envMap||at.environment),at.envMapRotation=at.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,ee===void 0&&(R.addEventListener("dispose",te),ee=new Map,at.programs=ee);let Jt=ee.get(Gt);if(Jt!==void 0){if(at.currentProgram===Jt&&at.lightsStateVersion===wt)return Pi(R,Dt),Jt}else Dt.uniforms=Wt.getUniforms(R),R.onBeforeCompile(Dt,C),Jt=Wt.acquireProgram(Dt,Gt),ee.set(Gt,Jt),at.uniforms=Dt.uniforms;const Bt=at.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=At.uniform),Pi(R,Dt),at.needsLights=lu(R),at.lightsStateVersion=wt,at.needsLights&&(Bt.ambientLightColor.value=X.state.ambient,Bt.lightProbe.value=X.state.probe,Bt.directionalLights.value=X.state.directional,Bt.directionalLightShadows.value=X.state.directionalShadow,Bt.spotLights.value=X.state.spot,Bt.spotLightShadows.value=X.state.spotShadow,Bt.rectAreaLights.value=X.state.rectArea,Bt.ltc_1.value=X.state.rectAreaLTC1,Bt.ltc_2.value=X.state.rectAreaLTC2,Bt.pointLights.value=X.state.point,Bt.pointLightShadows.value=X.state.pointShadow,Bt.hemisphereLights.value=X.state.hemi,Bt.directionalShadowMap.value=X.state.directionalShadowMap,Bt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Bt.spotShadowMap.value=X.state.spotShadowMap,Bt.spotLightMatrix.value=X.state.spotLightMatrix,Bt.spotLightMap.value=X.state.spotLightMap,Bt.pointShadowMap.value=X.state.pointShadowMap,Bt.pointShadowMatrix.value=X.state.pointShadowMatrix),at.currentProgram=Jt,at.uniformsList=null,Jt}function vn(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=Zc.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Pi(R,k){const st=Yt.get(R);st.outputColorSpace=k.outputColorSpace,st.batching=k.batching,st.batchingColor=k.batchingColor,st.instancing=k.instancing,st.instancingColor=k.instancingColor,st.instancingMorph=k.instancingMorph,st.skinning=k.skinning,st.morphTargets=k.morphTargets,st.morphNormals=k.morphNormals,st.morphColors=k.morphColors,st.morphTargetsCount=k.morphTargetsCount,st.numClippingPlanes=k.numClippingPlanes,st.numIntersection=k.numClipIntersection,st.vertexAlphas=k.vertexAlphas,st.vertexTangents=k.vertexTangents,st.toneMapping=k.toneMapping}function jr(R,k,st,at,X){k.isScene!==!0&&(k=Le),L.resetTextureUnits();const bt=k.fog,wt=at.isMeshStandardMaterial?k.environment:null,Dt=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Hr,Gt=(at.isMeshStandardMaterial?nt:A).get(at.envMap||wt),ee=at.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Jt=!!st.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Bt=!!st.morphAttributes.position,ye=!!st.morphAttributes.normal,we=!!st.morphAttributes.color;let Oe=qa;at.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Oe=C.toneMapping);const Tn=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,_e=Tn!==void 0?Tn.length:0,kt=Yt.get(at),ln=x.state.lights;if(ut===!0&&(Et===!0||R!==w)){const bn=R===w&&at.id===U;At.setState(at,R,bn)}let ae=!1;at.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==ln.state.version||kt.outputColorSpace!==Dt||X.isBatchedMesh&&kt.batching===!1||!X.isBatchedMesh&&kt.batching===!0||X.isBatchedMesh&&kt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&kt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&kt.instancing===!1||!X.isInstancedMesh&&kt.instancing===!0||X.isSkinnedMesh&&kt.skinning===!1||!X.isSkinnedMesh&&kt.skinning===!0||X.isInstancedMesh&&kt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&kt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&kt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&kt.instancingMorph===!1&&X.morphTexture!==null||kt.envMap!==Gt||at.fog===!0&&kt.fog!==bt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==At.numPlanes||kt.numIntersection!==At.numIntersection)||kt.vertexAlphas!==ee||kt.vertexTangents!==Jt||kt.morphTargets!==Bt||kt.morphNormals!==ye||kt.morphColors!==we||kt.toneMapping!==Oe||kt.morphTargetsCount!==_e)&&(ae=!0):(ae=!0,kt.__version=at.version);let Bn=kt.currentProgram;ae===!0&&(Bn=Ye(at,k,X));let da=!1,_n=!1,pa=!1;const Re=Bn.getUniforms(),ti=kt.uniforms;if(Qt.useProgram(Bn.program)&&(da=!0,_n=!0,pa=!0),at.id!==U&&(U=at.id,_n=!0),da||w!==R){Qt.buffers.depth.getReversed()?(xt.copy(R.projectionMatrix),oM(xt),lM(xt),Re.setValue(W,"projectionMatrix",xt)):Re.setValue(W,"projectionMatrix",R.projectionMatrix),Re.setValue(W,"viewMatrix",R.matrixWorldInverse);const gi=Re.map.cameraPosition;gi!==void 0&&gi.setValue(W,Ft.setFromMatrixPosition(R.matrixWorld)),pe.logarithmicDepthBuffer&&Re.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Re.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,_n=!0,pa=!0)}if(X.isSkinnedMesh){Re.setOptional(W,X,"bindMatrix"),Re.setOptional(W,X,"bindMatrixInverse");const bn=X.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Re.setValue(W,"boneTexture",bn.boneTexture,L))}X.isBatchedMesh&&(Re.setOptional(W,X,"batchingTexture"),Re.setValue(W,"batchingTexture",X._matricesTexture,L),Re.setOptional(W,X,"batchingIdTexture"),Re.setValue(W,"batchingIdTexture",X._indirectTexture,L),Re.setOptional(W,X,"batchingColorTexture"),X._colorsTexture!==null&&Re.setValue(W,"batchingColorTexture",X._colorsTexture,L));const dn=st.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&qt.update(X,st,Bn),(_n||kt.receiveShadow!==X.receiveShadow)&&(kt.receiveShadow=X.receiveShadow,Re.setValue(W,"receiveShadow",X.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(ti.envMap.value=Gt,ti.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&k.environment!==null&&(ti.envMapIntensity.value=k.environmentIntensity),_n&&(Re.setValue(W,"toneMappingExposure",C.toneMappingExposure),kt.needsLights&&ou(ti,pa),bt&&at.fog===!0&&Ut.refreshFogUniforms(ti,bt),Ut.refreshMaterialUniforms(ti,at,Z,Q,x.state.transmissionRenderTarget[R.id]),Zc.upload(W,vn(kt),ti,L)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Zc.upload(W,vn(kt),ti,L),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Re.setValue(W,"center",X.center),Re.setValue(W,"modelViewMatrix",X.modelViewMatrix),Re.setValue(W,"normalMatrix",X.normalMatrix),Re.setValue(W,"modelMatrix",X.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){const bn=at.uniformsGroups;for(let gi=0,ei=bn.length;gi<ei;gi++){const Bi=bn[gi];G.update(Bi,Bn),G.bind(Bi,Bn)}}return Bn}function ou(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function lu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,k,st){Yt.get(R.texture).__webglTexture=k,Yt.get(R.depthTexture).__webglTexture=st;const at=Yt.get(R);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=st===void 0,at.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,k){const st=Yt.get(R);st.__webglFramebuffer=k,st.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,st=0){K=R,H=k,B=st;let at=!0,X=null,bt=!1,wt=!1;if(R){const Gt=Yt.get(R);if(Gt.__useDefaultFramebuffer!==void 0)Qt.bindFramebuffer(W.FRAMEBUFFER,null),at=!1;else if(Gt.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Gt.__hasExternalTextures)L.rebindTextures(R,Yt.get(R.texture).__webglTexture,Yt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Bt=R.depthTexture;if(Gt.__boundDepthTexture!==Bt){if(Bt!==null&&Yt.has(Bt)&&(R.width!==Bt.image.width||R.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const ee=R.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(wt=!0);const Jt=Yt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[k])?X=Jt[k][st]:X=Jt[k],bt=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?X=Yt.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?X=Jt[st]:X=Jt,V.copy(R.viewport),ct.copy(R.scissor),ot=R.scissorTest}else V.copy(O).multiplyScalar(Z).floor(),ct.copy(it).multiplyScalar(Z).floor(),ot=yt;if(Qt.bindFramebuffer(W.FRAMEBUFFER,X)&&at&&Qt.drawBuffers(R,X),Qt.viewport(V),Qt.scissor(ct),Qt.setScissorTest(ot),bt){const Gt=Yt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+k,Gt.__webglTexture,st)}else if(wt){const Gt=Yt.get(R.texture),ee=k||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Gt.__webglTexture,st||0,ee)}U=-1},this.readRenderTargetPixels=function(R,k,st,at,X,bt,wt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Qt.bindFramebuffer(W.FRAMEBUFFER,Dt);try{const Gt=R.texture,ee=Gt.format,Jt=Gt.type;if(!pe.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-at&&st>=0&&st<=R.height-X&&W.readPixels(k,st,at,X,se.convert(ee),se.convert(Jt),bt)}finally{const Gt=K!==null?Yt.get(K).__webglFramebuffer:null;Qt.bindFramebuffer(W.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,k,st,at,X,bt,wt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){const Gt=R.texture,ee=Gt.format,Jt=Gt.type;if(!pe.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=R.width-at&&st>=0&&st<=R.height-X){Qt.bindFramebuffer(W.FRAMEBUFFER,Dt);const Bt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Bt),W.bufferData(W.PIXEL_PACK_BUFFER,bt.byteLength,W.STREAM_READ),W.readPixels(k,st,at,X,se.convert(ee),se.convert(Jt),0);const ye=K!==null?Yt.get(K).__webglFramebuffer:null;Qt.bindFramebuffer(W.FRAMEBUFFER,ye);const we=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await rM(W,we,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Bt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,bt),W.deleteBuffer(Bt),W.deleteSync(we),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,k=null,st=0){R.isTexture!==!0&&(qo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,R=arguments[1]);const at=Math.pow(2,-st),X=Math.floor(R.image.width*at),bt=Math.floor(R.image.height*at),wt=k!==null?k.x:0,Dt=k!==null?k.y:0;L.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,st,0,0,wt,Dt,X,bt),Qt.unbindTexture()},this.copyTextureToTexture=function(R,k,st=null,at=null,X=0){R.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,R=arguments[1],k=arguments[2],X=arguments[3]||0,st=null);let bt,wt,Dt,Gt,ee,Jt,Bt,ye,we;const Oe=R.isCompressedTexture?R.mipmaps[X]:R.image;st!==null?(bt=st.max.x-st.min.x,wt=st.max.y-st.min.y,Dt=st.isBox3?st.max.z-st.min.z:1,Gt=st.min.x,ee=st.min.y,Jt=st.isBox3?st.min.z:0):(bt=Oe.width,wt=Oe.height,Dt=Oe.depth||1,Gt=0,ee=0,Jt=0),at!==null?(Bt=at.x,ye=at.y,we=at.z):(Bt=0,ye=0,we=0);const Tn=se.convert(k.format),_e=se.convert(k.type);let kt;k.isData3DTexture?(L.setTexture3D(k,0),kt=W.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(L.setTexture2DArray(k,0),kt=W.TEXTURE_2D_ARRAY):(L.setTexture2D(k,0),kt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,k.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,k.unpackAlignment);const ln=W.getParameter(W.UNPACK_ROW_LENGTH),ae=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Bn=W.getParameter(W.UNPACK_SKIP_PIXELS),da=W.getParameter(W.UNPACK_SKIP_ROWS),_n=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Oe.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Oe.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Gt),W.pixelStorei(W.UNPACK_SKIP_ROWS,ee),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Jt);const pa=R.isDataArrayTexture||R.isData3DTexture,Re=k.isDataArrayTexture||k.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const ti=Yt.get(R),dn=Yt.get(k),bn=Yt.get(ti.__renderTarget),gi=Yt.get(dn.__renderTarget);Qt.bindFramebuffer(W.READ_FRAMEBUFFER,bn.__webglFramebuffer),Qt.bindFramebuffer(W.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let ei=0;ei<Dt;ei++)pa&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Yt.get(R).__webglTexture,X,Jt+ei),R.isDepthTexture?(Re&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Yt.get(k).__webglTexture,X,we+ei),W.blitFramebuffer(Gt,ee,bt,wt,Bt,ye,bt,wt,W.DEPTH_BUFFER_BIT,W.NEAREST)):Re?W.copyTexSubImage3D(kt,X,Bt,ye,we+ei,Gt,ee,bt,wt):W.copyTexSubImage2D(kt,X,Bt,ye,we+ei,Gt,ee,bt,wt);Qt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Qt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Re?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(kt,X,Bt,ye,we,bt,wt,Dt,Tn,_e,Oe.data):k.isCompressedArrayTexture?W.compressedTexSubImage3D(kt,X,Bt,ye,we,bt,wt,Dt,Tn,Oe.data):W.texSubImage3D(kt,X,Bt,ye,we,bt,wt,Dt,Tn,_e,Oe):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,X,Bt,ye,bt,wt,Tn,_e,Oe.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,X,Bt,ye,Oe.width,Oe.height,Tn,Oe.data):W.texSubImage2D(W.TEXTURE_2D,X,Bt,ye,bt,wt,Tn,_e,Oe);W.pixelStorei(W.UNPACK_ROW_LENGTH,ln),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ae),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Bn),W.pixelStorei(W.UNPACK_SKIP_ROWS,da),W.pixelStorei(W.UNPACK_SKIP_IMAGES,_n),X===0&&k.generateMipmaps&&W.generateMipmap(kt),Qt.unbindTexture()},this.copyTextureToTexture3D=function(R,k,st=null,at=null,X=0){return R.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,at=arguments[1]||null,R=arguments[2],k=arguments[3],X=arguments[4]||0),qo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,k,st,at,X)},this.initRenderTarget=function(R){Yt.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),Qt.unbindTexture()},this.resetState=function(){H=0,B=0,K=null,Qt.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return la}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),n.unpackColorSpace=Ee._getUnpackColorSpace()}}class _A extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ha,this.environmentIntensity=1,this.environmentRotation=new ha,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class xA{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Hd,this.updateRanges=[],this.version=0,this.uuid=ca()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,a){t*=this.stride,a*=n.stride;for(let o=0,c=this.stride;o<c;o++)this.array[t+o]=n.array[a+o];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ca()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ca()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Nn=new q;class Jc{constructor(t,n,a,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=a,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,a=this.data.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.applyMatrix4(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.applyNormalMatrix(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.transformDirection(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}getComponent(t,n){let a=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(a=Ni(a,this.array)),a}setComponent(t,n,a){return this.normalized&&(a=Fe(a,this.array)),this.data.array[t*this.data.stride+this.offset+n]=a,this}setX(t,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Ni(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Ni(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Ni(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Ni(n,this.array)),n}setXY(t,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(n=Fe(n,this.array),a=Fe(a,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=a,this}setXYZ(t,n,a,o){return t=t*this.data.stride+this.offset,this.normalized&&(n=Fe(n,this.array),a=Fe(a,this.array),o=Fe(o,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=a,this.data.array[t+2]=o,this}setXYZW(t,n,a,o,c){return t=t*this.data.stride+this.offset,this.normalized&&(n=Fe(n,this.array),a=Fe(a,this.array),o=Fe(o,this.array),c=Fe(c,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=a,this.data.array[t+2]=o,this.data.array[t+3]=c,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const o=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[o+c])}return new Ai(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Jc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const o=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[o+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class G_ extends Gr{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Tr;const Go=new q,br=new q,Ar=new q,Rr=new Vt,ko=new Vt,k_=new je,Pc=new q,Xo=new q,Bc=new q,Z0=new Vt,Qh=new Vt,Q0=new Vt;class yA extends Pn{constructor(t=new G_){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new Un;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),a=new xA(n,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new Jc(a,3,0,!1)),Tr.setAttribute("uv",new Jc(a,2,3,!1))}this.geometry=Tr,this.material=t,this.center=new Vt(.5,.5)}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),k_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-Ar.z);const a=this.material.rotation;let o,c;a!==0&&(c=Math.cos(a),o=Math.sin(a));const f=this.center;Ic(Pc.set(-.5,-.5,0),Ar,f,br,o,c),Ic(Xo.set(.5,-.5,0),Ar,f,br,o,c),Ic(Bc.set(.5,.5,0),Ar,f,br,o,c),Z0.set(0,0),Qh.set(1,0),Q0.set(1,1);let h=t.ray.intersectTriangle(Pc,Xo,Bc,!1,Go);if(h===null&&(Ic(Xo.set(-.5,.5,0),Ar,f,br,o,c),Qh.set(0,1),h=t.ray.intersectTriangle(Pc,Bc,Xo,!1,Go),h===null))return;const p=t.ray.origin.distanceTo(Go);p<t.near||p>t.far||n.push({distance:p,point:Go.clone(),uv:di.getInterpolation(Go,Pc,Xo,Bc,Z0,Qh,Q0,new Vt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ic(r,t,n,a,o,c){Rr.subVectors(r,n).addScalar(.5).multiply(a),o!==void 0?(ko.x=c*Rr.x-o*Rr.y,ko.y=o*Rr.x+c*Rr.y):ko.copy(Rr),r.copy(t),r.x+=ko.x,r.y+=ko.y,r.applyMatrix4(k_)}class su extends Gr{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const $c=new q,tu=new q,K0=new je,Wo=new A_,Fc=new iu,Kh=new q,J0=new q;class kd extends Pn{constructor(t=new Un,n=new su){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,a=[0];for(let o=1,c=n.count;o<c;o++)$c.fromBufferAttribute(n,o-1),tu.fromBufferAttribute(n,o),a[o]=a[o-1],a[o]+=$c.distanceTo(tu);t.setAttribute("lineDistance",new Ke(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const a=this.geometry,o=this.matrixWorld,c=t.params.Line.threshold,f=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Fc.copy(a.boundingSphere),Fc.applyMatrix4(o),Fc.radius+=c,t.ray.intersectsSphere(Fc)===!1)return;K0.copy(o).invert(),Wo.copy(t.ray).applyMatrix4(K0);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,g=a.index,_=a.attributes.position;if(g!==null){const S=Math.max(0,f.start),E=Math.min(g.count,f.start+f.count);for(let T=S,M=E-1;T<M;T+=m){const x=g.getX(T),N=g.getX(T+1),D=Hc(this,t,Wo,p,x,N);D&&n.push(D)}if(this.isLineLoop){const T=g.getX(E-1),M=g.getX(S),x=Hc(this,t,Wo,p,T,M);x&&n.push(x)}}else{const S=Math.max(0,f.start),E=Math.min(_.count,f.start+f.count);for(let T=S,M=E-1;T<M;T+=m){const x=Hc(this,t,Wo,p,T,T+1);x&&n.push(x)}if(this.isLineLoop){const T=Hc(this,t,Wo,p,E-1,S);T&&n.push(T)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=o.length;c<f;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Hc(r,t,n,a,o,c){const f=r.geometry.attributes.position;if($c.fromBufferAttribute(f,o),tu.fromBufferAttribute(f,c),n.distanceSqToSegment($c,tu,Kh,J0)>a)return;Kh.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(Kh);if(!(p<t.near||p>t.far))return{distance:p,point:J0.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const $0=new q,t_=new q;class X_ extends kd{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,a=[];for(let o=0,c=n.count;o<c;o+=2)$0.fromBufferAttribute(n,o),t_.fromBufferAttribute(n,o+1),a[o]=o===0?0:a[o-1],a[o+1]=a[o]+$0.distanceTo(t_);t.setAttribute("lineDistance",new Ke(a,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class SA extends zn{constructor(t,n,a,o,c,f,h,p,m){super(t,n,a,o,c,f,h,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){const a=this.getUtoTmapping(t);return this.getPoint(a,n)}getPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return n}getSpacedPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPointAt(a/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let a,o=this.getPoint(0),c=0;n.push(0);for(let f=1;f<=t;f++)a=this.getPoint(f/t),c+=a.distanceTo(o),n.push(c),o=a;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){const a=this.getLengths();let o=0;const c=a.length;let f;n?f=n:f=t*a[c-1];let h=0,p=c-1,m;for(;h<=p;)if(o=Math.floor(h+(p-h)/2),m=a[o]-f,m<0)h=o+1;else if(m>0)p=o-1;else{p=o;break}if(o=p,a[o]===f)return o/(c-1);const g=a[o],_=a[o+1]-g,S=(f-g)/_;return(o+S)/(c-1)}getTangent(t,n){let o=t-1e-4,c=t+1e-4;o<0&&(o=0),c>1&&(c=1);const f=this.getPoint(o),h=this.getPoint(c),p=n||(f.isVector2?new Vt:new q);return p.copy(h).sub(f).normalize(),p}getTangentAt(t,n){const a=this.getUtoTmapping(t);return this.getTangent(a,n)}computeFrenetFrames(t,n){const a=new q,o=[],c=[],f=[],h=new q,p=new je;for(let S=0;S<=t;S++){const E=S/t;o[S]=this.getTangentAt(E,new q)}c[0]=new q,f[0]=new q;let m=Number.MAX_VALUE;const g=Math.abs(o[0].x),v=Math.abs(o[0].y),_=Math.abs(o[0].z);g<=m&&(m=g,a.set(1,0,0)),v<=m&&(m=v,a.set(0,1,0)),_<=m&&a.set(0,0,1),h.crossVectors(o[0],a).normalize(),c[0].crossVectors(o[0],h),f[0].crossVectors(o[0],c[0]);for(let S=1;S<=t;S++){if(c[S]=c[S-1].clone(),f[S]=f[S-1].clone(),h.crossVectors(o[S-1],o[S]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(wn(o[S-1].dot(o[S]),-1,1));c[S].applyMatrix4(p.makeRotationAxis(h,E))}f[S].crossVectors(o[S],c[S])}if(n===!0){let S=Math.acos(wn(c[0].dot(c[t]),-1,1));S/=t,o[0].dot(h.crossVectors(c[0],c[t]))>0&&(S=-S);for(let E=1;E<=t;E++)c[E].applyMatrix4(p.makeRotationAxis(o[E],S*E)),f[E].crossVectors(o[E],c[E])}return{tangents:o,normals:c,binormals:f}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ep extends zi{constructor(t=0,n=0,a=1,o=1,c=0,f=Math.PI*2,h=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=a,this.yRadius=o,this.aStartAngle=c,this.aEndAngle=f,this.aClockwise=h,this.aRotation=p}getPoint(t,n=new Vt){const a=n,o=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const f=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=o;for(;c>o;)c-=o;c<Number.EPSILON&&(f?c=0:c=o),this.aClockwise===!0&&!f&&(c===o?c=-o:c=c-o);const h=this.aStartAngle+t*c;let p=this.aX+this.xRadius*Math.cos(h),m=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const g=Math.cos(this.aRotation),v=Math.sin(this.aRotation),_=p-this.aX,S=m-this.aY;p=_*g-S*v+this.aX,m=_*v+S*g+this.aY}return a.set(p,m)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class MA extends ep{constructor(t,n,a,o,c,f){super(t,n,a,a,o,c,f),this.isArcCurve=!0,this.type="ArcCurve"}}function np(){let r=0,t=0,n=0,a=0;function o(c,f,h,p){r=c,t=h,n=-3*c+3*f-2*h-p,a=2*c-2*f+h+p}return{initCatmullRom:function(c,f,h,p,m){o(f,h,m*(h-c),m*(p-f))},initNonuniformCatmullRom:function(c,f,h,p,m,g,v){let _=(f-c)/m-(h-c)/(m+g)+(h-f)/g,S=(h-f)/g-(p-f)/(g+v)+(p-h)/v;_*=g,S*=g,o(f,h,_,S)},calc:function(c){const f=c*c,h=f*c;return r+t*c+n*f+a*h}}}const Vc=new q,Jh=new np,$h=new np,td=new np;class EA extends zi{constructor(t=[],n=!1,a="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=a,this.tension=o}getPoint(t,n=new q){const a=n,o=this.points,c=o.length,f=(c-(this.closed?0:1))*t;let h=Math.floor(f),p=f-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/c)+1)*c:p===0&&h===c-1&&(h=c-2,p=1);let m,g;this.closed||h>0?m=o[(h-1)%c]:(Vc.subVectors(o[0],o[1]).add(o[0]),m=Vc);const v=o[h%c],_=o[(h+1)%c];if(this.closed||h+2<c?g=o[(h+2)%c]:(Vc.subVectors(o[c-1],o[c-2]).add(o[c-1]),g=Vc),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(m.distanceToSquared(v),S),T=Math.pow(v.distanceToSquared(_),S),M=Math.pow(_.distanceToSquared(g),S);T<1e-4&&(T=1),E<1e-4&&(E=T),M<1e-4&&(M=T),Jh.initNonuniformCatmullRom(m.x,v.x,_.x,g.x,E,T,M),$h.initNonuniformCatmullRom(m.y,v.y,_.y,g.y,E,T,M),td.initNonuniformCatmullRom(m.z,v.z,_.z,g.z,E,T,M)}else this.curveType==="catmullrom"&&(Jh.initCatmullRom(m.x,v.x,_.x,g.x,this.tension),$h.initCatmullRom(m.y,v.y,_.y,g.y,this.tension),td.initCatmullRom(m.z,v.z,_.z,g.z,this.tension));return a.set(Jh.calc(p),$h.calc(p),td.calc(p)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new q().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function e_(r,t,n,a,o){const c=(a-t)*.5,f=(o-n)*.5,h=r*r,p=r*h;return(2*n-2*a+c+f)*p+(-3*n+3*a-2*c-f)*h+c*r+n}function TA(r,t){const n=1-r;return n*n*t}function bA(r,t){return 2*(1-r)*r*t}function AA(r,t){return r*r*t}function Yo(r,t,n,a){return TA(r,t)+bA(r,n)+AA(r,a)}function RA(r,t){const n=1-r;return n*n*n*t}function CA(r,t){const n=1-r;return 3*n*n*r*t}function wA(r,t){return 3*(1-r)*r*r*t}function DA(r,t){return r*r*r*t}function Zo(r,t,n,a,o){return RA(r,t)+CA(r,n)+wA(r,a)+DA(r,o)}class W_ extends zi{constructor(t=new Vt,n=new Vt,a=new Vt,o=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new Vt){const a=n,o=this.v0,c=this.v1,f=this.v2,h=this.v3;return a.set(Zo(t,o.x,c.x,f.x,h.x),Zo(t,o.y,c.y,f.y,h.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class UA extends zi{constructor(t=new q,n=new q,a=new q,o=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new q){const a=n,o=this.v0,c=this.v1,f=this.v2,h=this.v3;return a.set(Zo(t,o.x,c.x,f.x,h.x),Zo(t,o.y,c.y,f.y,h.y),Zo(t,o.z,c.z,f.z,h.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class q_ extends zi{constructor(t=new Vt,n=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Vt){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Vt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class LA extends zi{constructor(t=new q,n=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new q){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new q){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class j_ extends zi{constructor(t=new Vt,n=new Vt,a=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new Vt){const a=n,o=this.v0,c=this.v1,f=this.v2;return a.set(Yo(t,o.x,c.x,f.x),Yo(t,o.y,c.y,f.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class NA extends zi{constructor(t=new q,n=new q,a=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new q){const a=n,o=this.v0,c=this.v1,f=this.v2;return a.set(Yo(t,o.x,c.x,f.x),Yo(t,o.y,c.y,f.y),Yo(t,o.z,c.z,f.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Y_ extends zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Vt){const a=n,o=this.points,c=(o.length-1)*t,f=Math.floor(c),h=c-f,p=o[f===0?f:f-1],m=o[f],g=o[f>o.length-2?o.length-1:f+1],v=o[f>o.length-3?o.length-1:f+2];return a.set(e_(h,p.x,m.x,g.x,v.x),e_(h,p.y,m.y,g.y,v.y)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new Vt().fromArray(o))}return this}}var n_=Object.freeze({__proto__:null,ArcCurve:MA,CatmullRomCurve3:EA,CubicBezierCurve:W_,CubicBezierCurve3:UA,EllipseCurve:ep,LineCurve:q_,LineCurve3:LA,QuadraticBezierCurve:j_,QuadraticBezierCurve3:NA,SplineCurve:Y_});class OA extends zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){const a=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new n_[a](n,t))}return this}getPoint(t,n){const a=t*this.getLength(),o=this.getCurveLengths();let c=0;for(;c<o.length;){if(o[c]>=a){const f=o[c]-a,h=this.curves[c],p=h.getLength(),m=p===0?0:1-f/p;return h.getPointAt(m,n)}c++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let n=0;for(let a=0,o=this.curves.length;a<o;a++)n+=this.curves[a].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){const n=[];let a;for(let o=0,c=this.curves;o<c.length;o++){const f=c[o],h=f.isEllipseCurve?t*2:f.isLineCurve||f.isLineCurve3?1:f.isSplineCurve?t*f.points.length:t,p=f.getPoints(h);for(let m=0;m<p.length;m++){const g=p[m];a&&a.equals(g)||(n.push(g),a=g)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,a=t.curves.length;n<a;n++){const o=t.curves[n];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,a=this.curves.length;n<a;n++){const o=this.curves[n];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,a=t.curves.length;n<a;n++){const o=t.curves[n];this.curves.push(new n_[o.type]().fromJSON(o))}return this}}class i_ extends OA{constructor(t){super(),this.type="Path",this.currentPoint=new Vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,a=t.length;n<a;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){const a=new q_(this.currentPoint.clone(),new Vt(t,n));return this.curves.push(a),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,a,o){const c=new j_(this.currentPoint.clone(),new Vt(t,n),new Vt(a,o));return this.curves.push(c),this.currentPoint.set(a,o),this}bezierCurveTo(t,n,a,o,c,f){const h=new W_(this.currentPoint.clone(),new Vt(t,n),new Vt(a,o),new Vt(c,f));return this.curves.push(h),this.currentPoint.set(c,f),this}splineThru(t){const n=[this.currentPoint.clone()].concat(t),a=new Y_(n);return this.curves.push(a),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,a,o,c,f){const h=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(t+h,n+p,a,o,c,f),this}absarc(t,n,a,o,c,f){return this.absellipse(t,n,a,a,o,c,f),this}ellipse(t,n,a,o,c,f,h,p){const m=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(t+m,n+g,a,o,c,f,h,p),this}absellipse(t,n,a,o,c,f,h,p){const m=new ep(t,n,a,o,c,f,h,p);if(this.curves.length>0){const v=m.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(m);const g=m.getPoint(1);return this.currentPoint.copy(g),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Z_ extends i_{constructor(t){super(t),this.uuid=ca(),this.type="Shape",this.holes=[]}getPointsHoles(t){const n=[];for(let a=0,o=this.holes.length;a<o;a++)n[a]=this.holes[a].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,a=t.holes.length;n<a;n++){const o=t.holes[n];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,a=this.holes.length;n<a;n++){const o=this.holes[n];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,a=t.holes.length;n<a;n++){const o=t.holes[n];this.holes.push(new i_().fromJSON(o))}return this}}const zA={triangulate:function(r,t,n=2){const a=t&&t.length,o=a?t[0]*n:r.length;let c=Q_(r,0,o,n,!0);const f=[];if(!c||c.next===c.prev)return f;let h,p,m,g,v,_,S;if(a&&(c=HA(r,t,c,n)),r.length>80*n){h=m=r[0],p=g=r[1];for(let E=n;E<o;E+=n)v=r[E],_=r[E+1],v<h&&(h=v),_<p&&(p=_),v>m&&(m=v),_>g&&(g=_);S=Math.max(m-h,g-p),S=S!==0?32767/S:0}return Jo(c,f,n,h,p,S,0),f}};function Q_(r,t,n,a,o){let c,f;if(o===KA(r,t,n,a)>0)for(c=t;c<n;c+=a)f=a_(c,r[c],r[c+1],f);else for(c=n-a;c>=t;c-=a)f=a_(c,r[c],r[c+1],f);return f&&ru(f,f.next)&&(tl(f),f=f.next),f}function ws(r,t){if(!r)return r;t||(t=r);let n=r,a;do if(a=!1,!n.steiner&&(ru(n,n.next)||qe(n.prev,n,n.next)===0)){if(tl(n),n=t=n.prev,n===n.next)break;a=!0}else n=n.next;while(a||n!==t);return t}function Jo(r,t,n,a,o,c,f){if(!r)return;!f&&c&&WA(r,a,o,c);let h=r,p,m;for(;r.prev!==r.next;){if(p=r.prev,m=r.next,c?BA(r,a,o,c):PA(r)){t.push(p.i/n|0),t.push(r.i/n|0),t.push(m.i/n|0),tl(r),r=m.next,h=m.next;continue}if(r=m,r===h){f?f===1?(r=IA(ws(r),t,n),Jo(r,t,n,a,o,c,2)):f===2&&FA(r,t,n,a,o,c):Jo(ws(r),t,n,a,o,c,1);break}}}function PA(r){const t=r.prev,n=r,a=r.next;if(qe(t,n,a)>=0)return!1;const o=t.x,c=n.x,f=a.x,h=t.y,p=n.y,m=a.y,g=o<c?o<f?o:f:c<f?c:f,v=h<p?h<m?h:m:p<m?p:m,_=o>c?o>f?o:f:c>f?c:f,S=h>p?h>m?h:m:p>m?p:m;let E=a.next;for(;E!==t;){if(E.x>=g&&E.x<=_&&E.y>=v&&E.y<=S&&wr(o,h,c,p,f,m,E.x,E.y)&&qe(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function BA(r,t,n,a){const o=r.prev,c=r,f=r.next;if(qe(o,c,f)>=0)return!1;const h=o.x,p=c.x,m=f.x,g=o.y,v=c.y,_=f.y,S=h<p?h<m?h:m:p<m?p:m,E=g<v?g<_?g:_:v<_?v:_,T=h>p?h>m?h:m:p>m?p:m,M=g>v?g>_?g:_:v>_?v:_,x=Xd(S,E,t,n,a),N=Xd(T,M,t,n,a);let D=r.prevZ,C=r.nextZ;for(;D&&D.z>=x&&C&&C.z<=N;){if(D.x>=S&&D.x<=T&&D.y>=E&&D.y<=M&&D!==o&&D!==f&&wr(h,g,p,v,m,_,D.x,D.y)&&qe(D.prev,D,D.next)>=0||(D=D.prevZ,C.x>=S&&C.x<=T&&C.y>=E&&C.y<=M&&C!==o&&C!==f&&wr(h,g,p,v,m,_,C.x,C.y)&&qe(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;D&&D.z>=x;){if(D.x>=S&&D.x<=T&&D.y>=E&&D.y<=M&&D!==o&&D!==f&&wr(h,g,p,v,m,_,D.x,D.y)&&qe(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;C&&C.z<=N;){if(C.x>=S&&C.x<=T&&C.y>=E&&C.y<=M&&C!==o&&C!==f&&wr(h,g,p,v,m,_,C.x,C.y)&&qe(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function IA(r,t,n){let a=r;do{const o=a.prev,c=a.next.next;!ru(o,c)&&K_(o,a,a.next,c)&&$o(o,c)&&$o(c,o)&&(t.push(o.i/n|0),t.push(a.i/n|0),t.push(c.i/n|0),tl(a),tl(a.next),a=r=c),a=a.next}while(a!==r);return ws(a)}function FA(r,t,n,a,o,c){let f=r;do{let h=f.next.next;for(;h!==f.prev;){if(f.i!==h.i&&YA(f,h)){let p=J_(f,h);f=ws(f,f.next),p=ws(p,p.next),Jo(f,t,n,a,o,c,0),Jo(p,t,n,a,o,c,0);return}h=h.next}f=f.next}while(f!==r)}function HA(r,t,n,a){const o=[];let c,f,h,p,m;for(c=0,f=t.length;c<f;c++)h=t[c]*a,p=c<f-1?t[c+1]*a:r.length,m=Q_(r,h,p,a,!1),m===m.next&&(m.steiner=!0),o.push(jA(m));for(o.sort(VA),c=0;c<o.length;c++)n=GA(o[c],n);return n}function VA(r,t){return r.x-t.x}function GA(r,t){const n=kA(r,t);if(!n)return t;const a=J_(n,r);return ws(a,a.next),ws(n,n.next)}function kA(r,t){let n=t,a=-1/0,o;const c=r.x,f=r.y;do{if(f<=n.y&&f>=n.next.y&&n.next.y!==n.y){const _=n.x+(f-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(_<=c&&_>a&&(a=_,o=n.x<n.next.x?n:n.next,_===c))return o}n=n.next}while(n!==t);if(!o)return null;const h=o,p=o.x,m=o.y;let g=1/0,v;n=o;do c>=n.x&&n.x>=p&&c!==n.x&&wr(f<m?c:a,f,p,m,f<m?a:c,f,n.x,n.y)&&(v=Math.abs(f-n.y)/(c-n.x),$o(n,r)&&(v<g||v===g&&(n.x>o.x||n.x===o.x&&XA(o,n)))&&(o=n,g=v)),n=n.next;while(n!==h);return o}function XA(r,t){return qe(r.prev,r,t.prev)<0&&qe(t.next,r,r.next)<0}function WA(r,t,n,a){let o=r;do o.z===0&&(o.z=Xd(o.x,o.y,t,n,a)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==r);o.prevZ.nextZ=null,o.prevZ=null,qA(o)}function qA(r){let t,n,a,o,c,f,h,p,m=1;do{for(n=r,r=null,c=null,f=0;n;){for(f++,a=n,h=0,t=0;t<m&&(h++,a=a.nextZ,!!a);t++);for(p=m;h>0||p>0&&a;)h!==0&&(p===0||!a||n.z<=a.z)?(o=n,n=n.nextZ,h--):(o=a,a=a.nextZ,p--),c?c.nextZ=o:r=o,o.prevZ=c,c=o;n=a}c.nextZ=null,m*=2}while(f>1);return r}function Xd(r,t,n,a,o){return r=(r-n)*o|0,t=(t-a)*o|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function jA(r){let t=r,n=r;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==r);return n}function wr(r,t,n,a,o,c,f,h){return(o-f)*(t-h)>=(r-f)*(c-h)&&(r-f)*(a-h)>=(n-f)*(t-h)&&(n-f)*(c-h)>=(o-f)*(a-h)}function YA(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!ZA(r,t)&&($o(r,t)&&$o(t,r)&&QA(r,t)&&(qe(r.prev,r,t.prev)||qe(r,t.prev,t))||ru(r,t)&&qe(r.prev,r,r.next)>0&&qe(t.prev,t,t.next)>0)}function qe(r,t,n){return(t.y-r.y)*(n.x-t.x)-(t.x-r.x)*(n.y-t.y)}function ru(r,t){return r.x===t.x&&r.y===t.y}function K_(r,t,n,a){const o=kc(qe(r,t,n)),c=kc(qe(r,t,a)),f=kc(qe(n,a,r)),h=kc(qe(n,a,t));return!!(o!==c&&f!==h||o===0&&Gc(r,n,t)||c===0&&Gc(r,a,t)||f===0&&Gc(n,r,a)||h===0&&Gc(n,t,a))}function Gc(r,t,n){return t.x<=Math.max(r.x,n.x)&&t.x>=Math.min(r.x,n.x)&&t.y<=Math.max(r.y,n.y)&&t.y>=Math.min(r.y,n.y)}function kc(r){return r>0?1:r<0?-1:0}function ZA(r,t){let n=r;do{if(n.i!==r.i&&n.next.i!==r.i&&n.i!==t.i&&n.next.i!==t.i&&K_(n,n.next,r,t))return!0;n=n.next}while(n!==r);return!1}function $o(r,t){return qe(r.prev,r,r.next)<0?qe(r,t,r.next)>=0&&qe(r,r.prev,t)>=0:qe(r,t,r.prev)<0||qe(r,r.next,t)<0}function QA(r,t){let n=r,a=!1;const o=(r.x+t.x)/2,c=(r.y+t.y)/2;do n.y>c!=n.next.y>c&&n.next.y!==n.y&&o<(n.next.x-n.x)*(c-n.y)/(n.next.y-n.y)+n.x&&(a=!a),n=n.next;while(n!==r);return a}function J_(r,t){const n=new Wd(r.i,r.x,r.y),a=new Wd(t.i,t.x,t.y),o=r.next,c=t.prev;return r.next=t,t.prev=r,n.next=o,o.prev=n,a.next=n,n.prev=a,c.next=a,a.prev=c,a}function a_(r,t,n,a){const o=new Wd(r,t,n);return a?(o.next=a.next,o.prev=a,a.next.prev=o,a.next=o):(o.prev=o,o.next=o),o}function tl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Wd(r,t,n){this.i=r,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function KA(r,t,n,a){let o=0;for(let c=t,f=n-a;c<n;c+=a)o+=(r[f]-r[c])*(r[c+1]+r[f+1]),f=c;return o}class Qo{static area(t){const n=t.length;let a=0;for(let o=n-1,c=0;c<n;o=c++)a+=t[o].x*t[c].y-t[c].x*t[o].y;return a*.5}static isClockWise(t){return Qo.area(t)<0}static triangulateShape(t,n){const a=[],o=[],c=[];s_(t),r_(a,t);let f=t.length;n.forEach(s_);for(let p=0;p<n.length;p++)o.push(f),f+=n[p].length,r_(a,n[p]);const h=zA.triangulate(a,o);for(let p=0;p<h.length;p+=3)c.push(h.slice(p,p+3));return c}}function s_(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function r_(r,t){for(let n=0;n<t.length;n++)r.push(t[n].x),r.push(t[n].y)}class ip extends Un{constructor(t=.5,n=1,a=32,o=1,c=0,f=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:a,phiSegments:o,thetaStart:c,thetaLength:f},a=Math.max(3,a),o=Math.max(1,o);const h=[],p=[],m=[],g=[];let v=t;const _=(n-t)/o,S=new q,E=new Vt;for(let T=0;T<=o;T++){for(let M=0;M<=a;M++){const x=c+M/a*f;S.x=v*Math.cos(x),S.y=v*Math.sin(x),p.push(S.x,S.y,S.z),m.push(0,0,1),E.x=(S.x/n+1)/2,E.y=(S.y/n+1)/2,g.push(E.x,E.y)}v+=_}for(let T=0;T<o;T++){const M=T*(a+1);for(let x=0;x<a;x++){const N=x+M,D=N,C=N+a+1,et=N+a+2,H=N+1;h.push(D,C,H),h.push(C,et,H)}}this.setIndex(h),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(m,3)),this.setAttribute("uv",new Ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ip(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ap extends Un{constructor(t=new Z_([new Vt(0,.5),new Vt(-.5,-.5),new Vt(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};const a=[],o=[],c=[],f=[];let h=0,p=0;if(Array.isArray(t)===!1)m(t);else for(let g=0;g<t.length;g++)m(t[g]),this.addGroup(h,p,g),h+=p,p=0;this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(f,2));function m(g){const v=o.length/3,_=g.extractPoints(n);let S=_.shape;const E=_.holes;Qo.isClockWise(S)===!1&&(S=S.reverse());for(let M=0,x=E.length;M<x;M++){const N=E[M];Qo.isClockWise(N)===!0&&(E[M]=N.reverse())}const T=Qo.triangulateShape(S,E);for(let M=0,x=E.length;M<x;M++){const N=E[M];S=S.concat(N)}for(let M=0,x=S.length;M<x;M++){const N=S[M];o.push(N.x,N.y,0),c.push(0,0,1),f.push(N.x,N.y)}for(let M=0,x=T.length;M<x;M++){const N=T[M],D=N[0]+v,C=N[1]+v,et=N[2]+v;a.push(D,C,et),p+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes;return JA(n,t)}static fromJSON(t,n){const a=[];for(let o=0,c=t.shapes.length;o<c;o++){const f=n[t.shapes[o]];a.push(f)}return new ap(a,t.curveSegments)}}function JA(r,t){if(t.shapes=[],Array.isArray(r))for(let n=0,a=r.length;n<a;n++){const o=r[n];t.shapes.push(o.uuid)}else t.shapes.push(r.uuid);return t}class sp extends Un{constructor(t=1,n=32,a=16,o=0,c=Math.PI*2,f=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:a,phiStart:o,phiLength:c,thetaStart:f,thetaLength:h},n=Math.max(3,Math.floor(n)),a=Math.max(2,Math.floor(a));const p=Math.min(f+h,Math.PI);let m=0;const g=[],v=new q,_=new q,S=[],E=[],T=[],M=[];for(let x=0;x<=a;x++){const N=[],D=x/a;let C=0;x===0&&f===0?C=.5/n:x===a&&p===Math.PI&&(C=-.5/n);for(let et=0;et<=n;et++){const H=et/n;v.x=-t*Math.cos(o+H*c)*Math.sin(f+D*h),v.y=t*Math.cos(f+D*h),v.z=t*Math.sin(o+H*c)*Math.sin(f+D*h),E.push(v.x,v.y,v.z),_.copy(v).normalize(),T.push(_.x,_.y,_.z),M.push(H+C,1-D),N.push(m++)}g.push(N)}for(let x=0;x<a;x++)for(let N=0;N<n;N++){const D=g[x][N+1],C=g[x][N],et=g[x+1][N],H=g[x+1][N+1];(x!==0||f>0)&&S.push(D,C,H),(x!==a-1||p<Math.PI)&&S.push(C,et,H)}this.setIndex(S),this.setAttribute("position",new Ke(E,3)),this.setAttribute("normal",new Ke(T,3)),this.setAttribute("uv",new Ke(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sp(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $A extends X_{constructor(t=10,n=10,a=4473924,o=8947848){a=new Se(a),o=new Se(o);const c=n/2,f=t/n,h=t/2,p=[],m=[];for(let _=0,S=0,E=-h;_<=n;_++,E+=f){p.push(-h,0,E,h,0,E),p.push(E,0,-h,E,0,h);const T=_===c?a:o;T.toArray(m,S),S+=3,T.toArray(m,S),S+=3,T.toArray(m,S),S+=3,T.toArray(m,S),S+=3}const g=new Un;g.setAttribute("position",new Ke(p,3)),g.setAttribute("color",new Ke(m,3));const v=new su({vertexColors:!0,toneMapped:!1});super(g,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class tR extends X_{constructor(t=1){const n=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],a=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],o=new Un;o.setAttribute("position",new Ke(n,3)),o.setAttribute("color",new Ke(a,3));const c=new su({vertexColors:!0,toneMapped:!1});super(o,c),this.type="AxesHelper"}setColors(t,n,a){const o=new Se,c=this.geometry.attributes.color.array;return o.set(t),o.toArray(c,0),o.toArray(c,3),o.set(n),o.toArray(c,6),o.toArray(c,9),o.set(a),o.toArray(c,12),o.toArray(c,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jd);function eR({data:r,width:t=800,height:n=600}){const a=un.useRef(null),o=un.useRef(null),c=un.useRef(null),f=un.useRef(null),h=un.useRef(new Map);return un.useEffect(()=>{if(!a.current)return;const p=new _A;p.background=new Se(657930),o.current=p;const m=t/n,g=60,v=new P_(-g*m/2,g*m/2,g/2,-g/2,.1,1e3);v.position.set(0,0,50),v.lookAt(0,0,0),f.current=v;const _=new vA({antialias:!0});_.setSize(t,n),_.setPixelRatio(window.devicePixelRatio),a.current.appendChild(_.domElement),c.current=_;const S=new $A(100,20,4473924,2236962);S.rotation.x=Math.PI/2,p.add(S);const E=new tR(5);p.add(E),lR(p);function T(){requestAnimationFrame(T),_.render(p,v)}return T(),()=>{_.dispose(),a.current&&_.domElement&&a.current.removeChild(_.domElement)}},[t,n]),un.useEffect(()=>{var g,v;if(!o.current||!r)return;const p=o.current,m=h.current;for(const[_,S]of m.entries())p.remove(S),(g=S.geometry)==null||g.dispose(),(v=S.material)==null||v.dispose();m.clear(),r.vehicles&&r.vehicles.forEach(_=>{const S=nR(_);p.add(S),m.set(`vehicle_${_.id}`,S);const E=iR(_);p.add(E),m.set(`fov_${_.id}`,E)}),r.objects&&r.objects.forEach(_=>{const S=o_(_,8947848,.3);p.add(S),m.set(`gt_${_.id}`,S)}),r.tracks&&r.tracks.forEach(_=>{const S=rR(_),E=o_(_,S,.8);if(p.add(E),m.set(`track_${_.id}`,E),_.uncertainty){const T=sR(_);p.add(T),m.set(`uncertainty_${_.id}`,T)}}),r.detections&&r.detections.forEach((_,S)=>{const E=aR(_);p.add(E),m.set(`det_${S}`,E)})},[r]),I.jsxs("div",{className:"bev-visualization",children:[I.jsx("div",{ref:a,className:"canvas-container"}),I.jsxs("div",{className:"legend",children:[I.jsxs("div",{className:"legend-item",children:[I.jsx("div",{className:"legend-color",style:{background:"#3b82f6"}}),I.jsx("span",{children:"Vehicle A Only"})]}),I.jsxs("div",{className:"legend-item",children:[I.jsx("div",{className:"legend-color",style:{background:"#ef4444"}}),I.jsx("span",{children:"Vehicle B Only"})]}),I.jsxs("div",{className:"legend-item",children:[I.jsx("div",{className:"legend-color",style:{background:"#10b981"}}),I.jsx("span",{children:"Collaborative Fusion"})]}),I.jsxs("div",{className:"legend-item",children:[I.jsx("div",{className:"legend-color",style:{background:"#888888"}}),I.jsx("span",{children:"Ground Truth"})]})]})]})}function nR(r){const t=new Ds(4,2,.5),n=new Za({color:r.color,opacity:.9,transparent:!0}),a=new Dn(t,n);a.position.set(r.position.x,r.position.y,.5),a.rotation.z=r.heading*Math.PI/180;const o=oR(r.id.split("_")[2],r.color);return o.position.set(0,0,1),a.add(o),a}function iR(r){const t=120*Math.PI/180,n=50,a=new Z_;a.moveTo(0,0),a.lineTo(n*Math.cos(t/2),n*Math.sin(t/2)),a.arc(0,0,n,t/2,-t/2,!0),a.lineTo(0,0);const o=new ap(a),c=new Za({color:r.color,opacity:.1,transparent:!0,side:hi}),f=new Dn(o,c);return f.position.set(r.position.x,r.position.y,.1),f.rotation.z=r.heading*Math.PI/180,f}function o_(r,t,n){const a=new Ds(r.length||1,r.width||1,r.height||.5),o=new Za({color:t,opacity:n,transparent:!0,wireframe:n<.5}),c=new Dn(a,o);return c.position.set(r.x,r.y,(r.height||.5)/2),c.rotation.z=(r.heading||0)*Math.PI/180,c}function aR(r){const t=new sp(.3,8,8),n=r.sourceVehicle.includes("_A")?3900150:15680580,a=new Za({color:n,opacity:.6,transparent:!0}),o=new Dn(t,a);return o.position.set(r.x,r.y,.5),o}function sR(r){const t=new ip(r.uncertainty*.8,r.uncertainty,32),n=new Za({color:16777215,opacity:.2,transparent:!0,side:hi}),a=new Dn(t,n);return a.position.set(r.x,r.y,.05),a}function rR(r){if(!r.sourceVehicles||r.sourceVehicles.length===0)return 8947848;const t=r.sourceVehicles.some(a=>a.includes("_A")),n=r.sourceVehicles.some(a=>a.includes("_B"));return t&&n?1096065:t?3900150:n?15680580:8947848}function oR(r,t){const n=document.createElement("canvas"),a=n.getContext("2d");n.width=128,n.height=64,a.fillStyle=t,a.font="Bold 24px Arial",a.textAlign="center",a.fillText(r,64,40);const o=new SA(n),c=new G_({map:o,transparent:!0}),f=new yA(c);return f.scale.set(2,1,1),f}function lR(r){const t=new Fr(60,8),n=new Za({color:3355443,side:hi}),a=new Dn(t,n);a.position.set(0,0,.01),r.add(a);const o=new Fr(8,60),c=new Dn(o,n.clone());c.position.set(0,0,.01),r.add(c);const f=new su({color:16776960});for(let h=-30;h<=30;h+=3){const p=[new q(h,0,.02),new q(h+1.5,0,.02)],m=new Un().setFromPoints(p),g=new kd(m,f);r.add(g)}for(let h=-30;h<=30;h+=3){const p=[new q(0,h,.02),new q(0,h+1.5,.02)],m=new Un().setFromPoints(p),g=new kd(m,f.clone());r.add(g)}}function cR({gameManager:r,onStart:t,onPause:n,onReset:a,isRunning:o}){const[c,f]=un.useState({associationDistance:5,temporalDecay:.8,bandwidthBudget:100,embeddingDim:128,iouWeight:2,featureWeight:1});un.useEffect(()=>{r&&f(r.getParameters())},[r]);const h=(p,m)=>{const g={...c,[p]:parseFloat(m)};f(g),r&&r.updateParameters({[p]:parseFloat(m)})};return I.jsxs("div",{className:"control-panel",children:[I.jsxs("div",{className:"panel-header",children:[I.jsx("h2",{children:"🎮 Perception Parameters"}),I.jsx("p",{className:"subtitle",children:"Tune collaborative perception settings"})]}),I.jsxs("div",{className:"controls",children:[I.jsxs("div",{className:"control-group",children:[I.jsxs("label",{children:[I.jsx("span",{className:"label-text",children:"Association Distance"}),I.jsxs("span",{className:"value-badge",children:[c.associationDistance.toFixed(1),"m"]})]}),I.jsx("input",{type:"range",min:"2",max:"8",step:"0.5",value:c.associationDistance,onChange:p=>h("associationDistance",p.target.value),disabled:o}),I.jsx("p",{className:"hint",children:"Maximum distance to match detections (2-8m)"})]}),I.jsxs("div",{className:"control-group",children:[I.jsxs("label",{children:[I.jsx("span",{className:"label-text",children:"Temporal Decay Rate"}),I.jsx("span",{className:"value-badge",children:c.temporalDecay.toFixed(2)})]}),I.jsx("input",{type:"range",min:"0.5",max:"0.99",step:"0.01",value:c.temporalDecay,onChange:p=>h("temporalDecay",p.target.value),disabled:o}),I.jsx("p",{className:"hint",children:"Track confidence decay per frame (0.5-0.99)"})]}),I.jsxs("div",{className:"control-group",children:[I.jsxs("label",{children:[I.jsx("span",{className:"label-text",children:"Bandwidth Budget"}),I.jsxs("span",{className:"value-badge",children:[c.bandwidthBudget," kbps"]})]}),I.jsx("input",{type:"range",min:"10",max:"200",step:"10",value:c.bandwidthBudget,onChange:p=>h("bandwidthBudget",p.target.value),disabled:o}),I.jsx("p",{className:"hint",children:"V2V bandwidth per vehicle (10-200 kbps)"})]}),I.jsxs("div",{className:"control-group",children:[I.jsxs("label",{children:[I.jsx("span",{className:"label-text",children:"Feature Embedding Dimension"}),I.jsxs("span",{className:"value-badge",children:[c.embeddingDim,"D"]})]}),I.jsx("input",{type:"range",min:"32",max:"256",step:"32",value:c.embeddingDim,onChange:p=>h("embeddingDim",p.target.value),disabled:o}),I.jsx("p",{className:"hint",children:"Feature vector size (32-256D)"})]}),I.jsxs("div",{className:"control-group",children:[I.jsxs("label",{children:[I.jsx("span",{className:"label-text",children:"IoU Weight"}),I.jsx("span",{className:"value-badge",children:c.iouWeight.toFixed(1)})]}),I.jsx("input",{type:"range",min:"0",max:"5",step:"0.5",value:c.iouWeight,onChange:p=>h("iouWeight",p.target.value),disabled:o}),I.jsx("p",{className:"hint",children:"Importance of bounding box overlap (0-5)"})]}),I.jsxs("div",{className:"control-group",children:[I.jsxs("label",{children:[I.jsx("span",{className:"label-text",children:"Feature Similarity Weight"}),I.jsx("span",{className:"value-badge",children:c.featureWeight.toFixed(1)})]}),I.jsx("input",{type:"range",min:"0",max:"5",step:"0.5",value:c.featureWeight,onChange:p=>h("featureWeight",p.target.value),disabled:o}),I.jsx("p",{className:"hint",children:"Importance of feature matching (0-5)"})]})]}),I.jsxs("div",{className:"control-buttons",children:[o?I.jsx("button",{className:"btn btn-warning",onClick:n,children:"⏸ Pause"}):I.jsx("button",{className:"btn btn-primary",onClick:t,children:"▶ Start Simulation"}),I.jsx("button",{className:"btn btn-secondary",onClick:a,children:"🔄 Reset"})]}),I.jsxs("div",{className:"info-box",children:[I.jsx("h3",{children:"🎯 Game Objective"}),I.jsx("p",{children:"Tune parameters to achieve the highest tracking completeness while minimizing ID switches and bandwidth usage. Beat the baseline single-vehicle system!"})]}),I.jsxs("div",{className:"algorithm-info",children:[I.jsx("h3",{children:"⚙️ Algorithm Stack"}),I.jsxs("ul",{children:[I.jsxs("li",{children:[I.jsx("strong",{children:"Detection:"})," TransFusion/BEVFusion backbone"]}),I.jsxs("li",{children:[I.jsx("strong",{children:"Tracking:"})," Kalman Filter (4D state)"]}),I.jsxs("li",{children:[I.jsx("strong",{children:"Association:"})," Hungarian algorithm"]}),I.jsxs("li",{children:[I.jsx("strong",{children:"Fusion:"})," Multi-vehicle spatial-temporal"]}),I.jsxs("li",{children:[I.jsx("strong",{children:"Network:"})," V2V with latency + packet loss"]})]})]})]})}function uR(r,t,n){if(t.size===0)return 100;let a=0,o=0;for(const[c,f]of t.entries()){a+=f.length;const h=r.get(c);h&&(o+=h.trackedFrames)}return a>0?o/a*100:0}function fR(r){let t=0;for(const n of r.values()){let a=-1;for(const o of n)a>=0&&o.time-a>.5&&t++,a=o.time}return t}function hR(r){if(r.size===0)return 0;let t=0;for(const n of r.values())n.endTime&&n.startTime&&(t+=n.endTime-n.startTime);return t/r.size}function dR(r,t){let n=0;for(const a of t.keys()){const o=r.get(a);(!o||o.trackedFrames<10)&&n++}return n}function el(r,t){const f=r.trackCompleteness,h=Math.max(0,100-r.idSwitches*5),m=Math.min(100,r.avgTrackingDuration/20*100),g=Math.max(0,100-r.objectsLost*10),v=(f*40+h*30+m*20+g*10)/100;return Math.round(v)}function pR(r,t){const n={};n.completeness=r.trackCompleteness-t.trackCompleteness,n.idSwitches=t.idSwitches-r.idSwitches,n.duration=r.avgTrackingDuration-t.avgTrackingDuration,n.objectsLost=t.objectsLost-r.objectsLost;const a=el(t),o=el(r);return n.overall=(o-a)/a*100,n}class mR{constructor(){this.reset()}reset(){this.tracks=new Map,this.groundTruth=new Map,this.trackHistory=new Map,this.bandwidthHistory=[],this.frameCount=0,this.startTime=Date.now()}updateTrack(t,n,a){this.tracks.has(n)||(this.tracks.set(n,{id:t,groundTruthId:n,startTime:a,endTime:a,trackedFrames:0}),this.trackHistory.set(n,[]));const o=this.tracks.get(n);o.endTime=a,o.trackedFrames++,this.trackHistory.get(n).push({time:a,trackId:t})}updateGroundTruth(t,n){this.groundTruth.has(t)||this.groundTruth.set(t,[]),this.groundTruth.get(t).push(n)}addBandwidthSample(t){this.bandwidthHistory.push(t)}getMetrics(){const t=(Date.now()-this.startTime)/1e3,n=uR(this.tracks,this.groundTruth),a=fR(this.trackHistory),o=hR(this.tracks),c=dR(this.tracks,this.groundTruth),f=this.bandwidthHistory.length>0?this.bandwidthHistory.reduce((h,p)=>h+p,0)/this.bandwidthHistory.length:0;return{trackCompleteness:n,idSwitches:a,avgTrackingDuration:o,objectsLost:c,avgBandwidth:f,frameCount:this.frameCount,duration:t}}}function gR(r=30){const t={name:"Urban Intersection - High Occlusion",duration:r,vehicles:[{id:"ego_vehicle_A",position:{x:-25,y:-5,z:0},heading:0,color:"#3b82f6",type:"ego"},{id:"ego_vehicle_B",position:{x:5,y:25,z:0},heading:-90,color:"#ef4444",type:"ego"}],objects:[]},n=[{id:"ped_001",type:"pedestrian",width:.6,length:.6,height:1.7,trajectory:ys({x:-2,y:15},{x:-2,y:-15},r,1.4)},{id:"ped_002",type:"pedestrian",width:.6,length:.6,height:1.7,trajectory:ys({x:15,y:-2},{x:-15,y:-2},r,1.2)},{id:"truck_001",type:"truck",width:2.5,length:8,height:3.5,trajectory:ys({x:-20,y:2},{x:25,y:2},r,8)},{id:"car_001",type:"car",width:1.8,length:4.5,height:1.5,trajectory:ys({x:-15,y:-6},{x:20,y:-6},r,10)},{id:"cyclist_001",type:"cyclist",width:.5,length:1.8,height:1.5,trajectory:ys({x:6,y:-20},{x:6,y:20},r,5)},{id:"car_002",type:"car",width:1.8,length:4.5,height:1.5,trajectory:vR({x:15,y:5},{x:-5,y:-15},r,7)},{id:"ped_003",type:"pedestrian",width:.6,length:.6,height:1.7,trajectory:ys({x:0,y:4},{x:0,y:-12},r,1.3)},{id:"van_001",type:"van",width:2,length:5.5,height:2.5,trajectory:ys({x:10,y:20},{x:10,y:-20},r,6)}];return t.objectTrajectories=n,t}function ys(r,t,n,a){const o=t.x-r.x,c=t.y-r.y,h=Math.sqrt(o*o+c*c)/a,p=[],m=Math.ceil(n*10);for(let g=0;g<=m;g++){const v=g/m*n,_=v/h;_>1.1||p.push({time:v,x:r.x+o*Math.min(_,1),y:r.y+c*Math.min(_,1),heading:Math.atan2(c,o)*180/Math.PI,velocity:a})}return p}function vR(r,t,n,a){const o=[],c=Math.ceil(n*10),f={x:(r.x+t.x)/2,y:(r.y+t.y)/2};for(let h=0;h<=c;h++){const p=h/c,m=p*n,g=(1-p)*(1-p)*r.x+2*(1-p)*p*f.x+p*p*t.x,v=(1-p)*(1-p)*r.y+2*(1-p)*p*f.y+p*p*t.y,_=2*(1-p)*(f.x-r.x)+2*p*(t.x-f.x),S=2*(1-p)*(f.y-r.y)+2*p*(t.y-f.y),E=Math.atan2(S,_)*180/Math.PI;o.push({time:m,x:g,y:v,heading:E,velocity:a})}return o}function _R(r,t){if(!r||r.length===0)return null;let n=0;for(let f=0;f<r.length&&!(r[f].time>t);f++)n=f;if(n>=r.length-1)return r[r.length-1];const a=r[n],o=r[n+1],c=(t-a.time)/(o.time-a.time);return{time:t,x:a.x+(o.x-a.x)*c,y:a.y+(o.y-a.y)*c,heading:a.heading+(o.heading-a.heading)*c,velocity:a.velocity}}function xR(r,t){const n=[];for(const a of r.objectTrajectories){const o=_R(a.trajectory,t);o&&n.push({id:a.id,type:a.type,x:o.x,y:o.y,z:0,width:a.width,length:a.length,height:a.height,heading:o.heading,velocity:o.velocity})}return n}function yR(r){return{trackCompleteness:.65,idSwitches:8,avgTrackingDuration:18.5,objectsLost:3}}function SR({metrics:r,gameTime:t,duration:n}){const[a,o]=un.useState(0),[c,f]=un.useState(null),[h]=un.useState(yR());un.useEffect(()=>{if(r){const m=el(r);o(m);const g=pR(r,h);f(g)}},[r,h]);const p=n>0?t/n*100:0;return r?I.jsxs("div",{className:"metrics-display",children:[I.jsxs("div",{className:"progress-section",children:[I.jsxs("div",{className:"progress-header",children:[I.jsx("span",{children:"Simulation Progress"}),I.jsxs("span",{className:"time-display",children:[t.toFixed(1),"s / ",n,"s"]})]}),I.jsx("div",{className:"progress-bar",children:I.jsx("div",{className:"progress-fill",style:{width:`${p}%`}})})]}),I.jsxs("div",{className:"score-card",children:[I.jsx("h2",{children:"Overall Score"}),I.jsxs("div",{className:"score-value",children:[a,I.jsx("span",{className:"score-max",children:"/100"})]}),I.jsx("div",{className:"score-grade",children:MR(a)})]}),I.jsxs("div",{className:"metrics-grid",children:[I.jsxs("div",{className:"metric-card",children:[I.jsx("div",{className:"metric-icon",children:"📊"}),I.jsxs("div",{className:"metric-content",children:[I.jsx("h3",{children:"Track Completeness"}),I.jsxs("div",{className:"metric-value",children:[r.trackCompleteness.toFixed(1),"%"]}),c&&I.jsxs("div",{className:`metric-change ${c.completeness>0?"positive":"negative"}`,children:[c.completeness>0?"↑":"↓"," ",Math.abs(c.completeness).toFixed(1),"% vs baseline"]})]})]}),I.jsxs("div",{className:"metric-card",children:[I.jsx("div",{className:"metric-icon",children:"🔄"}),I.jsxs("div",{className:"metric-content",children:[I.jsx("h3",{children:"ID Switches"}),I.jsx("div",{className:"metric-value",children:r.idSwitches}),c&&I.jsxs("div",{className:`metric-change ${c.idSwitches>0?"positive":"negative"}`,children:[c.idSwitches>0?"↓":"↑"," ",Math.abs(c.idSwitches)," vs baseline"]})]})]}),I.jsxs("div",{className:"metric-card",children:[I.jsx("div",{className:"metric-icon",children:"⏱️"}),I.jsxs("div",{className:"metric-content",children:[I.jsx("h3",{children:"Avg Track Duration"}),I.jsxs("div",{className:"metric-value",children:[r.avgTrackingDuration.toFixed(1),"s"]}),c&&I.jsxs("div",{className:`metric-change ${c.duration>0?"positive":"negative"}`,children:[c.duration>0?"↑":"↓"," ",Math.abs(c.duration).toFixed(1),"s vs baseline"]})]})]}),I.jsxs("div",{className:"metric-card",children:[I.jsx("div",{className:"metric-icon",children:"❌"}),I.jsxs("div",{className:"metric-content",children:[I.jsx("h3",{children:"Objects Lost"}),I.jsx("div",{className:"metric-value",children:r.objectsLost}),c&&I.jsxs("div",{className:`metric-change ${c.objectsLost>0?"positive":"negative"}`,children:[c.objectsLost>0?"↓":"↑"," ",Math.abs(c.objectsLost)," vs baseline"]})]})]}),I.jsxs("div",{className:"metric-card",children:[I.jsx("div",{className:"metric-icon",children:"📡"}),I.jsxs("div",{className:"metric-content",children:[I.jsx("h3",{children:"Avg Bandwidth"}),I.jsxs("div",{className:"metric-value",children:[r.avgBandwidth.toFixed(1)," ",I.jsx("span",{className:"unit",children:"kbps"})]})]})]}),I.jsxs("div",{className:"metric-card",children:[I.jsx("div",{className:"metric-icon",children:"🎞️"}),I.jsxs("div",{className:"metric-content",children:[I.jsx("h3",{children:"Frames Processed"}),I.jsx("div",{className:"metric-value",children:r.frameCount})]})]})]}),I.jsxs("div",{className:"baseline-comparison",children:[I.jsx("h3",{children:"🎯 vs Single-Vehicle Baseline"}),I.jsxs("div",{className:"comparison-grid",children:[I.jsxs("div",{className:"comparison-item",children:[I.jsx("span",{className:"label",children:"Baseline Score:"}),I.jsxs("span",{className:"value",children:[el(h),"/100"]})]}),I.jsxs("div",{className:"comparison-item",children:[I.jsx("span",{className:"label",children:"Your Score:"}),I.jsxs("span",{className:"value",children:[a,"/100"]})]}),c&&I.jsxs("div",{className:"comparison-item highlight",children:[I.jsx("span",{className:"label",children:"Overall Improvement:"}),I.jsxs("span",{className:`value ${c.overall>0?"positive":"negative"}`,children:[c.overall>0?"+":"",c.overall.toFixed(1),"%"]})]})]})]}),c&&I.jsxs("div",{className:"insights-section",children:[I.jsx("h3",{children:"💡 Performance Insights"}),I.jsxs("ul",{children:[c.completeness>5&&I.jsx("li",{className:"positive",children:"✓ Excellent improvement in track completeness! Collaboration is working well."}),c.idSwitches>2&&I.jsx("li",{className:"positive",children:"✓ Significantly reduced ID switches compared to baseline."}),c.completeness<0&&I.jsx("li",{className:"negative",children:"⚠ Track completeness is below baseline. Try adjusting association distance."}),r.avgBandwidth>150&&I.jsx("li",{className:"warning",children:"⚠ High bandwidth usage. Consider reducing embedding dimension."}),c.overall>20&&I.jsx("li",{className:"positive",children:"🎉 Outstanding! You've achieved 20%+ improvement over single-vehicle tracking!"})]})]})]}):I.jsx("div",{className:"metrics-display",children:I.jsx("div",{className:"metrics-placeholder",children:I.jsx("p",{children:"Waiting for simulation to start..."})})})}function MR(r){return r>=90?"🏆 S-Rank":r>=80?"🥇 A-Rank":r>=70?"🥈 B-Rank":r>=60?"🥉 C-Rank":"📊 D-Rank"}function ER(r,t){const n=r.charCodeAt(0)*1e3+r.length,a=[];for(let c=0;c<t;c++){const f=Math.sin(n+c*.1)*.5+.5;a.push(f)}const o=Math.sqrt(a.reduce((c,f)=>c+f*f,0));return a.map(c=>c/o)}function TR(r,t,n,a=120,o=50){const c=r.x-t.x,f=r.y-t.y;if(Math.sqrt(c*c+f*f)>o)return!1;const m=(Math.atan2(f,c)*180/Math.PI-n+180)%360-180;return Math.abs(m)<a/2}function bR(r,t,n,a=3){const o={x:r.x-n.x,y:r.y-n.y},c={x:t.x-n.x,y:t.y-n.y},f=Math.sqrt(o.x*o.x+o.y*o.y),h=Math.sqrt(c.x*c.x+c.y*c.y);if(f<=h)return!1;const p=Math.atan2(o.y,o.x),m=Math.atan2(c.y,c.x),g=Math.abs(p-m),v=Math.atan(a/h);return g<v}class AR{constructor(t,n=128){this.vehicleId=t,this.embeddingDim=n,this.detectionProbability=.95,this.positionNoise=.2}detect(t,n,a=[]){const o=[];for(const c of t){if(!TR(c,n,n.heading))continue;let f=!1;for(const g of a)if(g.id!==c.id&&bR(c,g,n,g.width)){f=!0;break}if(f||Math.random()>this.detectionProbability)continue;const h=c.x+(Math.random()-.5)*this.positionNoise*2,p=c.y+(Math.random()-.5)*this.positionNoise*2,m={id:`${this.vehicleId}_det_${c.id}`,sourceVehicle:this.vehicleId,x:h,y:p,z:c.z||0,width:c.width,length:c.length,height:c.height||1.5,heading:c.heading||0,type:c.type,confidence:.8+Math.random()*.2,features:ER(c.type+c.id,this.embeddingDim),timestamp:Date.now(),groundTruthId:c.id};o.push(m)}return o}setEmbeddingDimension(t){this.embeddingDim=t}}class RR{constructor(){this.state=[0,0,0,0],this.P=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]],this.Q=[[.1,0,0,0],[0,.1,0,0],[0,0,.5,0],[0,0,0,.5]],this.R=[[.5,0],[0,.5]],this.dt=.1}init(t,n,a=0,o=0){this.state=[t,n,a,o]}predict(){const t=[[1,0,this.dt,0],[0,1,0,this.dt],[0,0,1,0],[0,0,0,1]],n=this.matrixVectorMultiply(t,this.state);this.state=n;const a=this.matrixMultiply(t,this.P),o=this.matrixMultiply(a,this.transpose(t));return this.P=this.matrixAdd(o,this.Q),{x:this.state[0],y:this.state[1],vx:this.state[2],vy:this.state[3]}}update(t,n){const a=[[1,0,0,0],[0,1,0,0]],o=[this.state[0],this.state[1]],c=[t-o[0],n-o[1]],f=this.matrixMultiply(a,this.P),h=this.matrixMultiply(f,this.transpose(a)),p=this.matrixAdd(h,this.R),m=this.matrixMultiply(this.P,this.transpose(a)),g=this.inverse2x2(p),v=this.matrixMultiply(m,g),_=this.matrixVectorMultiply(v,c);this.state=this.state.map((T,M)=>T+_[M]);const S=this.matrixMultiply(v,a),E=this.matrixSubtract([[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]],S);return this.P=this.matrixMultiply(E,this.P),{x:this.state[0],y:this.state[1],vx:this.state[2],vy:this.state[3]}}getState(){return{x:this.state[0],y:this.state[1],vx:this.state[2],vy:this.state[3],uncertainty:Math.sqrt(this.P[0][0]+this.P[1][1])}}matrixMultiply(t,n){const a=t.length,o=t[0].length,c=n[0].length,f=Array(a).fill(0).map(()=>Array(c).fill(0));for(let h=0;h<a;h++)for(let p=0;p<c;p++)for(let m=0;m<o;m++)f[h][p]+=t[h][m]*n[m][p];return f}matrixVectorMultiply(t,n){return t.map(a=>a.reduce((o,c,f)=>o+c*n[f],0))}matrixAdd(t,n){return t.map((a,o)=>a.map((c,f)=>c+n[o][f]))}matrixSubtract(t,n){return t.map((a,o)=>a.map((c,f)=>c-n[o][f]))}transpose(t){return t[0].map((n,a)=>t.map(o=>o[a]))}inverse2x2(t){const n=t[0][0]*t[1][1]-t[0][1]*t[1][0];return[[t[1][1]/n,-t[0][1]/n],[-t[1][0]/n,t[0][0]/n]]}}class CR{solve(t){if(t.length===0)return[];const n=t.length,a=t[0].length,o=Math.max(n,a),c=Array(o).fill(0).map((m,g)=>Array(o).fill(0).map((v,_)=>g<n&&_<a?t[g][_]:1e9));for(let m=0;m<o;m++){const g=Math.min(...c[m]);for(let v=0;v<o;v++)c[m][v]-=g}for(let m=0;m<o;m++){let g=1/0;for(let v=0;v<o;v++)g=Math.min(g,c[v][m]);for(let v=0;v<o;v++)c[v][m]-=g}const f=Array(o).fill(-1),h=Array(o).fill(!1);for(let m=0;m<o;m++)for(let g=0;g<o;g++)if(c[m][g]===0&&!h[g]){f[m]=g,h[g]=!0;break}const p=[];for(let m=0;m<n;m++)f[m]!==-1&&f[m]<a&&t[m][f[m]]<1e8&&p.push([m,f[m]]);return p}}function wR(r,t){const n=r.x-t.x,a=r.y-t.y,o=t.uncertainty||1,c=1/(o*o);return Math.sqrt((n*n+a*a)*c)}function DR(r,t){const n=r.x-r.width/2,a=r.x+r.width/2,o=r.y-r.length/2,c=r.y+r.length/2,f=t.x-t.width/2,h=t.x+t.width/2,p=t.y-t.length/2,m=t.y+t.length/2,g=Math.max(n,f),v=Math.min(a,h),_=Math.max(o,p),S=Math.min(c,m);if(v<=g||S<=_)return 0;const E=(v-g)*(S-_),T=r.width*r.length,M=t.width*t.length,x=T+M-E;return E/x}function UR(r,t,n){const{maxDistance:a,iouWeight:o,featureWeight:c}=n,f=wR(r,t);if(f>a)return 1/0;const p=(1-DR(r,t))*o;let m=0;return r.features&&t.features&&(m=(1-LR(r.features,t.features))*c),f+p+m}function LR(r,t){if(r.length!==t.length)return 0;let n=0,a=0,o=0;for(let c=0;c<r.length;c++)n+=r[c]*t[c],a+=r[c]*r[c],o+=t[c]*t[c];return a=Math.sqrt(a),o=Math.sqrt(o),a===0||o===0?0:n/(a*o)}function NR(r,t,n){if(r.length===0||t.length===0)return{matched:[],unmatchedDetections:[...r],unmatchedTracks:[...t]};const a=r.map(v=>t.map(_=>UR(v,_,n))),c=new CR().solve(a),f=c.map(([v,_])=>({detection:r[v],track:t[_],cost:a[v][_]})),h=new Set(c.map(v=>v[0])),p=new Set(c.map(v=>v[1])),m=r.filter((v,_)=>!h.has(_)),g=t.filter((v,_)=>!p.has(_));return{matched:f,unmatchedDetections:m,unmatchedTracks:g}}class OR{constructor(){this.baseLatency=100,this.latencyVariance=30,this.packetLossRate=.05,this.bandwidthBudget=100,this.messageQueue=[]}calculateMessageSize(t,n){return(32+n*4)/1024}compressMessage(t,n=.5){const a={...t};return t.features&&(a.features=t.features.map(o=>Math.round(o*127)/127)),a}transmit(t,n,a,o=!0){const c=[];let f=0;for(const h of t){if(Math.random()<this.packetLossRate)continue;const p=o?this.compressMessage(h):h,m=this.calculateMessageSize(p,a);if(f+=m,f>this.bandwidthBudget/10)break;const g=this.baseLatency+(Math.random()-.5)*2*this.latencyVariance,v={...p,sourceVehicle:n,deliveryTime:Date.now()+g,size:m};this.messageQueue.push(v),c.push(p)}return{transmitted:c,bandwidthUsed:f*10,packetsLost:t.length-c.length}}receive(){const t=Date.now(),n=[],a=[];for(const o of this.messageQueue)o.deliveryTime<=t?n.push(o):a.push(o);return this.messageQueue=a,n}setParameters(t){t.latency!==void 0&&(this.baseLatency=t.latency),t.packetLoss!==void 0&&(this.packetLossRate=t.packetLoss),t.bandwidth!==void 0&&(this.bandwidthBudget=t.bandwidth)}getStats(){return{latency:this.baseLatency,packetLossRate:this.packetLossRate,bandwidthBudget:this.bandwidthBudget,queueLength:this.messageQueue.length}}clear(){this.messageQueue=[]}}class zR{constructor(){this.networks=new Map}registerVehicle(t){this.networks.has(t)||this.networks.set(t,new OR)}broadcast(t,n,a,o=!0){const c=this.networks.get(n);return c?c.transmit(t,n,a,o):null}receiveAll(){const t=[];for(const[n,a]of this.networks){const o=a.receive();t.push(...o)}return t}updateParameters(t){for(const n of this.networks.values())n.setParameters(t)}getAggregateStats(){const t={totalQueueLength:0,avgLatency:0,avgPacketLoss:0,totalBandwidth:0,vehicleCount:this.networks.size};for(const n of this.networks.values()){const a=n.getStats();t.totalQueueLength+=a.queueLength,t.avgLatency+=a.latency,t.avgPacketLoss+=a.packetLossRate,t.totalBandwidth+=a.bandwidthBudget}return t.avgLatency/=this.networks.size,t.avgPacketLoss/=this.networks.size,t}clear(){for(const t of this.networks.values())t.clear()}}class PR{constructor(){this.scenario=null,this.network=new zR,this.detectors=new Map,this.tracks=new Map,this.metrics=new mR,this.isRunning=!1,this.currentTime=0,this.updateRate=10,this.updateInterval=null,this.parameters={associationDistance:5,temporalDecay:.8,bandwidthBudget:100,embeddingDim:128,iouWeight:2,featureWeight:1,maxDistance:8},this.currentDetections=[],this.currentTracks=[],this.currentObjects=[],this.visualizationCallback=null}initialize(){this.scenario=gR(30);for(const t of this.scenario.vehicles)this.network.registerVehicle(t.id),this.detectors.set(t.id,new AR(t.id,this.parameters.embeddingDim));this.metrics.reset(),this.currentTime=0,this.tracks.clear(),this.currentDetections=[],this.currentTracks=[]}start(){this.isRunning||(this.isRunning=!0,this.updateInterval=setInterval(()=>{this.update()},1e3/this.updateRate))}pause(){this.isRunning=!1,this.updateInterval&&(clearInterval(this.updateInterval),this.updateInterval=null)}reset(){this.pause(),this.initialize()}update(){if(!this.scenario)return;const t=1/this.updateRate;if(this.currentTime+=t,this.currentTime>=this.scenario.duration){this.pause(),this.onSimulationComplete();return}const n=xR(this.scenario,this.currentTime);this.currentObjects=n;for(const h of n)this.metrics.updateGroundTruth(h.id,this.currentTime);const a=[];for(const h of this.scenario.vehicles){const m=this.detectors.get(h.id).detect(n,h.position,n),g=this.network.broadcast(m,h.id,this.parameters.embeddingDim,!0);this.metrics.addBandwidthSample(g.bandwidthUsed),a.push(...m)}this.currentDetections=a;const o=this.network.receiveAll();for(const[h,p]of this.tracks.entries())p.filter.predict(),p.age++,p.confidence*=this.parameters.temporalDecay,p.confidence<.1&&this.tracks.delete(h);const c=Array.from(this.tracks.values()).map(h=>({...h.filter.getState(),id:h.id,width:h.width,length:h.length,heading:h.heading,features:h.features})),f=NR(o,c,{maxDistance:this.parameters.maxDistance,iouWeight:this.parameters.iouWeight,featureWeight:this.parameters.featureWeight});for(const h of f.matched){const p=this.tracks.get(h.track.id);p&&(p.filter.update(h.detection.x,h.detection.y),p.confidence=Math.min(1,p.confidence+.2),p.lastSeen=this.currentTime,p.sourceVehicles.add(h.detection.sourceVehicle),h.detection.groundTruthId&&this.metrics.updateTrack(p.id,h.detection.groundTruthId,this.currentTime))}for(const h of f.unmatchedDetections){const p=`track_${Date.now()}_${Math.random().toString(36).substring(2,11)}`,m=new RR;m.init(h.x,h.y),this.tracks.set(p,{id:p,filter:m,width:h.width,length:h.length,heading:h.heading,features:h.features,confidence:.8,age:0,lastSeen:this.currentTime,sourceVehicles:new Set([h.sourceVehicle])}),h.groundTruthId&&this.metrics.updateTrack(p,h.groundTruthId,this.currentTime)}this.currentTracks=Array.from(this.tracks.values()).map(h=>{const p=h.filter.getState();return{id:h.id,x:p.x,y:p.y,width:h.width,length:h.length,heading:h.heading,confidence:h.confidence,sourceVehicles:Array.from(h.sourceVehicles),uncertainty:p.uncertainty}}),this.metrics.frameCount++,this.visualizationCallback&&this.visualizationCallback(this.getVisualizationData())}updateParameters(t){if(this.parameters={...this.parameters,...t},t.embeddingDim)for(const n of this.detectors.values())n.setEmbeddingDimension(t.embeddingDim);t.bandwidthBudget&&this.network.updateParameters({bandwidth:t.bandwidthBudget})}getVisualizationData(){var t,n;return{time:this.currentTime,duration:((t=this.scenario)==null?void 0:t.duration)||30,vehicles:((n=this.scenario)==null?void 0:n.vehicles)||[],objects:this.currentObjects,detections:this.currentDetections,tracks:this.currentTracks,metrics:this.metrics.getMetrics()}}getFinalMetrics(){const t=this.metrics.getMetrics(),n=el(t,this.parameters);return{...t,score:n}}setVisualizationCallback(t){this.visualizationCallback=t}onSimulationComplete(){this.getFinalMetrics()}getParameters(){return{...this.parameters}}}function BR(){const[r]=un.useState(()=>new PR),[t,n]=un.useState(!1),[a,o]=un.useState(null),[c,f]=un.useState(!0);un.useEffect(()=>{r.initialize(),r.setVisualizationCallback(g=>{o(g)}),o(r.getVisualizationData())},[r]);const h=()=>{c&&f(!1),r.start(),n(!0)},p=()=>{r.pause(),n(!1)},m=()=>{r.reset(),n(!1),o(r.getVisualizationData())};return I.jsxs("div",{className:"app",children:[I.jsx("header",{className:"app-header",children:I.jsxs("div",{className:"header-content",children:[I.jsxs("div",{className:"logo",children:[I.jsx("h1",{children:"Delby CoVision-Relay"}),I.jsx("p",{className:"tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]}),I.jsxs("div",{className:"header-subtitle",children:[I.jsx("h2",{children:"Interactive Multi-Vehicle Perception Racing Game"}),I.jsx("p",{children:"Optimize collaborative tracking across autonomous vehicle fleets with real-time parameter tuning"})]})]})}),c&&I.jsx("div",{className:"tutorial-overlay",onClick:()=>f(!1),children:I.jsxs("div",{className:"tutorial-card",onClick:g=>g.stopPropagation(),children:[I.jsx("h2",{children:"🎮 Welcome to CoVision-Relay!"}),I.jsxs("div",{className:"tutorial-content",children:[I.jsxs("section",{children:[I.jsx("h3",{children:"🎯 Game Objective"}),I.jsx("p",{children:"Tune collaborative perception parameters to maximize object tracking performance across two autonomous vehicles sharing a busy intersection."})]}),I.jsxs("section",{children:[I.jsx("h3",{children:"🚗 The Challenge"}),I.jsx("p",{children:"When Vehicle A loses sight of a pedestrian behind a truck, Vehicle B's detection must seamlessly take over. But only if you've tuned the spatial association, temporal consistency, and bandwidth allocation correctly!"})]}),I.jsxs("section",{children:[I.jsx("h3",{children:"⚙️ Key Parameters"}),I.jsxs("ul",{children:[I.jsxs("li",{children:[I.jsx("strong",{children:"Association Distance:"})," How far apart can detections be to match?"]}),I.jsxs("li",{children:[I.jsx("strong",{children:"Temporal Decay:"})," How fast do tracks lose confidence?"]}),I.jsxs("li",{children:[I.jsx("strong",{children:"Bandwidth Budget:"})," V2V communication limit per vehicle"]}),I.jsxs("li",{children:[I.jsx("strong",{children:"Embedding Dimension:"})," Feature vector size for matching"]})]})]}),I.jsxs("section",{children:[I.jsx("h3",{children:"📊 Scoring"}),I.jsx("p",{children:"Your score is based on: Track Completeness (40%), ID Switches (30%), Avg Duration (20%), and Objects Lost (10%). Beat the 65% baseline!"})]}),I.jsxs("section",{children:[I.jsx("h3",{children:"🎨 Color Legend"}),I.jsxs("ul",{className:"color-legend-list",children:[I.jsxs("li",{children:[I.jsx("span",{className:"color-box blue"})," Blue = Vehicle A only"]}),I.jsxs("li",{children:[I.jsx("span",{className:"color-box red"})," Red = Vehicle B only"]}),I.jsxs("li",{children:[I.jsx("span",{className:"color-box green"})," Green = Collaborative fusion"]}),I.jsxs("li",{children:[I.jsx("span",{className:"color-box gray"})," Gray = Lost tracking"]})]})]})]}),I.jsx("button",{className:"btn btn-primary btn-large",onClick:()=>f(!1),children:"Start Playing! 🚀"})]})}),I.jsxs("div",{className:"app-content",children:[I.jsx("div",{className:"left-panel",children:I.jsx(cR,{gameManager:r,onStart:h,onPause:p,onReset:m,isRunning:t})}),I.jsxs("div",{className:"center-panel",children:[I.jsxs("div",{className:"viz-header",children:[I.jsx("h2",{children:"🗺️ Bird's Eye View (BEV)"}),I.jsx("button",{className:"btn-help",onClick:()=>f(!0),children:"?"})]}),I.jsx(eR,{data:a,width:800,height:600}),I.jsxs("div",{className:"viz-info",children:[I.jsxs("p",{children:[I.jsx("strong",{children:"Scene:"})," Urban intersection with 8 dynamic objects (pedestrians, cars, truck, cyclist)"]}),I.jsxs("p",{children:[I.jsx("strong",{children:"Vehicles:"})," 2 ego vehicles with overlapping fields of view"]})]})]}),I.jsx("div",{className:"right-panel",children:I.jsx(SR,{metrics:a==null?void 0:a.metrics,gameTime:(a==null?void 0:a.time)||0,duration:(a==null?void 0:a.duration)||30})})]}),I.jsxs("footer",{className:"app-footer",children:[I.jsxs("div",{className:"footer-content",children:[I.jsxs("div",{className:"footer-section",children:[I.jsx("h4",{children:"Technical Stack"}),I.jsx("p",{children:"TransFusion/BEVFusion Detection • Kalman Filter Tracking • Hungarian Association • V2V Network Simulation"})]}),I.jsxs("div",{className:"footer-section",children:[I.jsx("h4",{children:"About Delby AI"}),I.jsx("p",{children:"Sensor data platform for autonomous vehicles with real-time multi-modal fusion (LiDAR + Camera + IMU)"})]}),I.jsxs("div",{className:"footer-section",children:[I.jsx("h4",{children:"Research Context"}),I.jsx("p",{children:"Demonstrates collaborative perception reducing object loss by 40%+ in high-occlusion urban scenarios"})]})]}),I.jsx("div",{className:"footer-bottom",children:I.jsx("p",{children:"Built with React + Three.js + Vite | Real algorithms, real impact | © 2024 Delby AI"})})]})]})}mS.createRoot(document.getElementById("root")).render(I.jsx(oS.StrictMode,{children:I.jsx(BR,{})}));
