(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();function bp(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Yc={exports:{}},so={},Gc={exports:{}},z={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _s=Symbol.for("react.element"),Sp=Symbol.for("react.portal"),kp=Symbol.for("react.fragment"),Np=Symbol.for("react.strict_mode"),jp=Symbol.for("react.profiler"),Lp=Symbol.for("react.provider"),Tp=Symbol.for("react.context"),Rp=Symbol.for("react.forward_ref"),Ap=Symbol.for("react.suspense"),Ep=Symbol.for("react.memo"),Pp=Symbol.for("react.lazy"),el=Symbol.iterator;function Fp(e){return e===null||typeof e!="object"?null:(e=el&&e[el]||e["@@iterator"],typeof e=="function"?e:null)}var Kc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},qc=Object.assign,Qc={};function Jn(e,t,n){this.props=e,this.context=t,this.refs=Qc,this.updater=n||Kc}Jn.prototype.isReactComponent={};Jn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Jn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Xc(){}Xc.prototype=Jn.prototype;function qa(e,t,n){this.props=e,this.context=t,this.refs=Qc,this.updater=n||Kc}var Qa=qa.prototype=new Xc;Qa.constructor=qa;qc(Qa,Jn.prototype);Qa.isPureReactComponent=!0;var tl=Array.isArray,Zc=Object.prototype.hasOwnProperty,Xa={current:null},eu={key:!0,ref:!0,__self:!0,__source:!0};function tu(e,t,n){var s,r={},o=null,a=null;if(t!=null)for(s in t.ref!==void 0&&(a=t.ref),t.key!==void 0&&(o=""+t.key),t)Zc.call(t,s)&&!eu.hasOwnProperty(s)&&(r[s]=t[s]);var i=arguments.length-2;if(i===1)r.children=n;else if(1<i){for(var l=Array(i),u=0;u<i;u++)l[u]=arguments[u+2];r.children=l}if(e&&e.defaultProps)for(s in i=e.defaultProps,i)r[s]===void 0&&(r[s]=i[s]);return{$$typeof:_s,type:e,key:o,ref:a,props:r,_owner:Xa.current}}function Ip(e,t){return{$$typeof:_s,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Za(e){return typeof e=="object"&&e!==null&&e.$$typeof===_s}function Op(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var nl=/\/+/g;function No(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Op(""+e.key):t.toString(36)}function vr(e,t,n,s,r){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(o){case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case _s:case Sp:a=!0}}if(a)return a=e,r=r(a),e=s===""?"."+No(a,0):s,tl(r)?(n="",e!=null&&(n=e.replace(nl,"$&/")+"/"),vr(r,t,n,"",function(u){return u})):r!=null&&(Za(r)&&(r=Ip(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(nl,"$&/")+"/")+e)),t.push(r)),1;if(a=0,s=s===""?".":s+":",tl(e))for(var i=0;i<e.length;i++){o=e[i];var l=s+No(o,i);a+=vr(o,t,n,l,r)}else if(l=Fp(e),typeof l=="function")for(e=l.call(e),i=0;!(o=e.next()).done;)o=o.value,l=s+No(o,i++),a+=vr(o,t,n,l,r);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return a}function Ks(e,t,n){if(e==null)return e;var s=[],r=0;return vr(e,s,"","",function(o){return t.call(n,o,r++)}),s}function Hp(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ae={current:null},yr={transition:null},Dp={ReactCurrentDispatcher:Ae,ReactCurrentBatchConfig:yr,ReactCurrentOwner:Xa};function nu(){throw Error("act(...) is not supported in production builds of React.")}z.Children={map:Ks,forEach:function(e,t,n){Ks(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Ks(e,function(){t++}),t},toArray:function(e){return Ks(e,function(t){return t})||[]},only:function(e){if(!Za(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};z.Component=Jn;z.Fragment=kp;z.Profiler=jp;z.PureComponent=qa;z.StrictMode=Np;z.Suspense=Ap;z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Dp;z.act=nu;z.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var s=qc({},e.props),r=e.key,o=e.ref,a=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,a=Xa.current),t.key!==void 0&&(r=""+t.key),e.type&&e.type.defaultProps)var i=e.type.defaultProps;for(l in t)Zc.call(t,l)&&!eu.hasOwnProperty(l)&&(s[l]=t[l]===void 0&&i!==void 0?i[l]:t[l])}var l=arguments.length-2;if(l===1)s.children=n;else if(1<l){i=Array(l);for(var u=0;u<l;u++)i[u]=arguments[u+2];s.children=i}return{$$typeof:_s,type:e.type,key:r,ref:o,props:s,_owner:a}};z.createContext=function(e){return e={$$typeof:Tp,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Lp,_context:e},e.Consumer=e};z.createElement=tu;z.createFactory=function(e){var t=tu.bind(null,e);return t.type=e,t};z.createRef=function(){return{current:null}};z.forwardRef=function(e){return{$$typeof:Rp,render:e}};z.isValidElement=Za;z.lazy=function(e){return{$$typeof:Pp,_payload:{_status:-1,_result:e},_init:Hp}};z.memo=function(e,t){return{$$typeof:Ep,type:e,compare:t===void 0?null:t}};z.startTransition=function(e){var t=yr.transition;yr.transition={};try{e()}finally{yr.transition=t}};z.unstable_act=nu;z.useCallback=function(e,t){return Ae.current.useCallback(e,t)};z.useContext=function(e){return Ae.current.useContext(e)};z.useDebugValue=function(){};z.useDeferredValue=function(e){return Ae.current.useDeferredValue(e)};z.useEffect=function(e,t){return Ae.current.useEffect(e,t)};z.useId=function(){return Ae.current.useId()};z.useImperativeHandle=function(e,t,n){return Ae.current.useImperativeHandle(e,t,n)};z.useInsertionEffect=function(e,t){return Ae.current.useInsertionEffect(e,t)};z.useLayoutEffect=function(e,t){return Ae.current.useLayoutEffect(e,t)};z.useMemo=function(e,t){return Ae.current.useMemo(e,t)};z.useReducer=function(e,t,n){return Ae.current.useReducer(e,t,n)};z.useRef=function(e){return Ae.current.useRef(e)};z.useState=function(e){return Ae.current.useState(e)};z.useSyncExternalStore=function(e,t,n){return Ae.current.useSyncExternalStore(e,t,n)};z.useTransition=function(){return Ae.current.useTransition()};z.version="18.3.1";Gc.exports=z;var H=Gc.exports;const Mp=bp(H);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Up=H,zp=Symbol.for("react.element"),_p=Symbol.for("react.fragment"),$p=Object.prototype.hasOwnProperty,Bp=Up.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Wp={key:!0,ref:!0,__self:!0,__source:!0};function su(e,t,n){var s,r={},o=null,a=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(a=t.ref);for(s in t)$p.call(t,s)&&!Wp.hasOwnProperty(s)&&(r[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps,t)r[s]===void 0&&(r[s]=t[s]);return{$$typeof:zp,type:e,key:o,ref:a,props:r,_owner:Bp.current}}so.Fragment=_p;so.jsx=su;so.jsxs=su;Yc.exports=so;var c=Yc.exports,ru={exports:{}},Ye={},ou={exports:{}},au={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(N,A){var D=N.length;N.push(A);e:for(;0<D;){var _=D-1>>>1,$=N[_];if(0<r($,A))N[_]=A,N[D]=$,D=_;else break e}}function n(N){return N.length===0?null:N[0]}function s(N){if(N.length===0)return null;var A=N[0],D=N.pop();if(D!==A){N[0]=D;e:for(var _=0,$=N.length,xe=$>>>1;_<xe;){var Fe=2*(_+1)-1,st=N[Fe],q=Fe+1,he=N[q];if(0>r(st,D))q<$&&0>r(he,st)?(N[_]=he,N[q]=D,_=q):(N[_]=st,N[Fe]=D,_=Fe);else if(q<$&&0>r(he,D))N[_]=he,N[q]=D,_=q;else break e}}return A}function r(N,A){var D=N.sortIndex-A.sortIndex;return D!==0?D:N.id-A.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var a=Date,i=a.now();e.unstable_now=function(){return a.now()-i}}var l=[],u=[],d=1,h=null,f=3,w=!1,y=!1,b=!1,F=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m(N){for(var A=n(u);A!==null;){if(A.callback===null)s(u);else if(A.startTime<=N)s(u),A.sortIndex=A.expirationTime,t(l,A);else break;A=n(u)}}function x(N){if(b=!1,m(N),!y)if(n(l)!==null)y=!0,ae(C);else{var A=n(u);A!==null&&G(x,A.startTime-N)}}function C(N,A){y=!1,b&&(b=!1,v(T),T=-1),w=!0;var D=f;try{for(m(A),h=n(l);h!==null&&(!(h.expirationTime>A)||N&&!ne());){var _=h.callback;if(typeof _=="function"){h.callback=null,f=h.priorityLevel;var $=_(h.expirationTime<=A);A=e.unstable_now(),typeof $=="function"?h.callback=$:h===n(l)&&s(l),m(A)}else s(l);h=n(l)}if(h!==null)var xe=!0;else{var Fe=n(u);Fe!==null&&G(x,Fe.startTime-A),xe=!1}return xe}finally{h=null,f=D,w=!1}}var j=!1,k=null,T=-1,I=5,P=-1;function ne(){return!(e.unstable_now()-P<I)}function ee(){if(k!==null){var N=e.unstable_now();P=N;var A=!0;try{A=k(!0,N)}finally{A?U():(j=!1,k=null)}}else j=!1}var U;if(typeof p=="function")U=function(){p(ee)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,Y=ce.port2;ce.port1.onmessage=ee,U=function(){Y.postMessage(null)}}else U=function(){F(ee,0)};function ae(N){k=N,j||(j=!0,U())}function G(N,A){T=F(function(){N(e.unstable_now())},A)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(N){N.callback=null},e.unstable_continueExecution=function(){y||w||(y=!0,ae(C))},e.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<N?Math.floor(1e3/N):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return n(l)},e.unstable_next=function(N){switch(f){case 1:case 2:case 3:var A=3;break;default:A=f}var D=f;f=A;try{return N()}finally{f=D}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(N,A){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var D=f;f=N;try{return A()}finally{f=D}},e.unstable_scheduleCallback=function(N,A,D){var _=e.unstable_now();switch(typeof D=="object"&&D!==null?(D=D.delay,D=typeof D=="number"&&0<D?_+D:_):D=_,N){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=D+$,N={id:d++,callback:A,priorityLevel:N,startTime:D,expirationTime:$,sortIndex:-1},D>_?(N.sortIndex=D,t(u,N),n(l)===null&&N===n(u)&&(b?(v(T),T=-1):b=!0,G(x,D-_))):(N.sortIndex=$,t(l,N),y||w||(y=!0,ae(C))),N},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(N){var A=f;return function(){var D=f;f=A;try{return N.apply(this,arguments)}finally{f=D}}}})(au);ou.exports=au;var Vp=ou.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jp=H,Je=Vp;function S(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var iu=new Set,Ss={};function fn(e,t){Dn(e,t),Dn(e+"Capture",t)}function Dn(e,t){for(Ss[e]=t,e=0;e<t.length;e++)iu.add(t[e])}var Tt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zo=Object.prototype.hasOwnProperty,Yp=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,sl={},rl={};function Gp(e){return Zo.call(rl,e)?!0:Zo.call(sl,e)?!1:Yp.test(e)?rl[e]=!0:(sl[e]=!0,!1)}function Kp(e,t,n,s){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return s?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function qp(e,t,n,s){if(t===null||typeof t>"u"||Kp(e,t,n,s))return!0;if(s)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ee(e,t,n,s,r,o,a){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=s,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=a}var Se={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Se[e]=new Ee(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Se[t]=new Ee(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Se[e]=new Ee(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Se[e]=new Ee(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Se[e]=new Ee(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Se[e]=new Ee(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Se[e]=new Ee(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Se[e]=new Ee(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Se[e]=new Ee(e,5,!1,e.toLowerCase(),null,!1,!1)});var ei=/[\-:]([a-z])/g;function ti(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ei,ti);Se[t]=new Ee(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ei,ti);Se[t]=new Ee(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ei,ti);Se[t]=new Ee(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Se[e]=new Ee(e,1,!1,e.toLowerCase(),null,!1,!1)});Se.xlinkHref=new Ee("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Se[e]=new Ee(e,1,!1,e.toLowerCase(),null,!0,!0)});function ni(e,t,n,s){var r=Se.hasOwnProperty(t)?Se[t]:null;(r!==null?r.type!==0:s||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(qp(t,n,r,s)&&(n=null),s||r===null?Gp(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):r.mustUseProperty?e[r.propertyName]=n===null?r.type===3?!1:"":n:(t=r.attributeName,s=r.attributeNamespace,n===null?e.removeAttribute(t):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,s?e.setAttributeNS(s,t,n):e.setAttribute(t,n))))}var Pt=Jp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,qs=Symbol.for("react.element"),wn=Symbol.for("react.portal"),xn=Symbol.for("react.fragment"),si=Symbol.for("react.strict_mode"),ea=Symbol.for("react.profiler"),lu=Symbol.for("react.provider"),cu=Symbol.for("react.context"),ri=Symbol.for("react.forward_ref"),ta=Symbol.for("react.suspense"),na=Symbol.for("react.suspense_list"),oi=Symbol.for("react.memo"),Ot=Symbol.for("react.lazy"),uu=Symbol.for("react.offscreen"),ol=Symbol.iterator;function Xn(e){return e===null||typeof e!="object"?null:(e=ol&&e[ol]||e["@@iterator"],typeof e=="function"?e:null)}var oe=Object.assign,jo;function is(e){if(jo===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);jo=t&&t[1]||""}return`
`+jo+e}var Lo=!1;function To(e,t){if(!e||Lo)return"";Lo=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var s=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){s=u}e.call(t.prototype)}else{try{throw Error()}catch(u){s=u}e()}}catch(u){if(u&&s&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),o=s.stack.split(`
`),a=r.length-1,i=o.length-1;1<=a&&0<=i&&r[a]!==o[i];)i--;for(;1<=a&&0<=i;a--,i--)if(r[a]!==o[i]){if(a!==1||i!==1)do if(a--,i--,0>i||r[a]!==o[i]){var l=`
`+r[a].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=a&&0<=i);break}}}finally{Lo=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?is(e):""}function Qp(e){switch(e.tag){case 5:return is(e.type);case 16:return is("Lazy");case 13:return is("Suspense");case 19:return is("SuspenseList");case 0:case 2:case 15:return e=To(e.type,!1),e;case 11:return e=To(e.type.render,!1),e;case 1:return e=To(e.type,!0),e;default:return""}}function sa(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case xn:return"Fragment";case wn:return"Portal";case ea:return"Profiler";case si:return"StrictMode";case ta:return"Suspense";case na:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case cu:return(e.displayName||"Context")+".Consumer";case lu:return(e._context.displayName||"Context")+".Provider";case ri:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case oi:return t=e.displayName||null,t!==null?t:sa(e.type)||"Memo";case Ot:t=e._payload,e=e._init;try{return sa(e(t))}catch{}}return null}function Xp(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return sa(t);case 8:return t===si?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Kt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function du(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Zp(e){var t=du(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),s=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(a){s=""+a,o.call(this,a)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return s},setValue:function(a){s=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Qs(e){e._valueTracker||(e._valueTracker=Zp(e))}function pu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),s="";return e&&(s=du(e)?e.checked?"true":"false":e.value),e=s,e!==n?(t.setValue(e),!0):!1}function Ar(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ra(e,t){var n=t.checked;return oe({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function al(e,t){var n=t.defaultValue==null?"":t.defaultValue,s=t.checked!=null?t.checked:t.defaultChecked;n=Kt(t.value!=null?t.value:n),e._wrapperState={initialChecked:s,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function hu(e,t){t=t.checked,t!=null&&ni(e,"checked",t,!1)}function oa(e,t){hu(e,t);var n=Kt(t.value),s=t.type;if(n!=null)s==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(s==="submit"||s==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?aa(e,t.type,n):t.hasOwnProperty("defaultValue")&&aa(e,t.type,Kt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function il(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var s=t.type;if(!(s!=="submit"&&s!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function aa(e,t,n){(t!=="number"||Ar(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var ls=Array.isArray;function En(e,t,n,s){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&s&&(e[n].defaultSelected=!0)}else{for(n=""+Kt(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,s&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function ia(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(S(91));return oe({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ll(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(S(92));if(ls(n)){if(1<n.length)throw Error(S(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Kt(n)}}function fu(e,t){var n=Kt(t.value),s=Kt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),s!=null&&(e.defaultValue=""+s)}function cl(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function mu(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function la(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?mu(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Xs,gu=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,s,r){MSApp.execUnsafeLocalFunction(function(){return e(t,n,s,r)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Xs=Xs||document.createElement("div"),Xs.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Xs.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function ks(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ps={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},eh=["Webkit","ms","Moz","O"];Object.keys(ps).forEach(function(e){eh.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ps[t]=ps[e]})});function vu(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||ps.hasOwnProperty(e)&&ps[e]?(""+t).trim():t+"px"}function yu(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var s=n.indexOf("--")===0,r=vu(n,t[n],s);n==="float"&&(n="cssFloat"),s?e.setProperty(n,r):e[n]=r}}var th=oe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ca(e,t){if(t){if(th[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(S(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(S(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(S(61))}if(t.style!=null&&typeof t.style!="object")throw Error(S(62))}}function ua(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var da=null;function ai(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var pa=null,Pn=null,Fn=null;function ul(e){if(e=Ws(e)){if(typeof pa!="function")throw Error(S(280));var t=e.stateNode;t&&(t=lo(t),pa(e.stateNode,e.type,t))}}function wu(e){Pn?Fn?Fn.push(e):Fn=[e]:Pn=e}function xu(){if(Pn){var e=Pn,t=Fn;if(Fn=Pn=null,ul(e),t)for(e=0;e<t.length;e++)ul(t[e])}}function Cu(e,t){return e(t)}function bu(){}var Ro=!1;function Su(e,t,n){if(Ro)return e(t,n);Ro=!0;try{return Cu(e,t,n)}finally{Ro=!1,(Pn!==null||Fn!==null)&&(bu(),xu())}}function Ns(e,t){var n=e.stateNode;if(n===null)return null;var s=lo(n);if(s===null)return null;n=s[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(S(231,t,typeof n));return n}var ha=!1;if(Tt)try{var Zn={};Object.defineProperty(Zn,"passive",{get:function(){ha=!0}}),window.addEventListener("test",Zn,Zn),window.removeEventListener("test",Zn,Zn)}catch{ha=!1}function nh(e,t,n,s,r,o,a,i,l){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(d){this.onError(d)}}var hs=!1,Er=null,Pr=!1,fa=null,sh={onError:function(e){hs=!0,Er=e}};function rh(e,t,n,s,r,o,a,i,l){hs=!1,Er=null,nh.apply(sh,arguments)}function oh(e,t,n,s,r,o,a,i,l){if(rh.apply(this,arguments),hs){if(hs){var u=Er;hs=!1,Er=null}else throw Error(S(198));Pr||(Pr=!0,fa=u)}}function mn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function ku(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function dl(e){if(mn(e)!==e)throw Error(S(188))}function ah(e){var t=e.alternate;if(!t){if(t=mn(e),t===null)throw Error(S(188));return t!==e?null:e}for(var n=e,s=t;;){var r=n.return;if(r===null)break;var o=r.alternate;if(o===null){if(s=r.return,s!==null){n=s;continue}break}if(r.child===o.child){for(o=r.child;o;){if(o===n)return dl(r),e;if(o===s)return dl(r),t;o=o.sibling}throw Error(S(188))}if(n.return!==s.return)n=r,s=o;else{for(var a=!1,i=r.child;i;){if(i===n){a=!0,n=r,s=o;break}if(i===s){a=!0,s=r,n=o;break}i=i.sibling}if(!a){for(i=o.child;i;){if(i===n){a=!0,n=o,s=r;break}if(i===s){a=!0,s=o,n=r;break}i=i.sibling}if(!a)throw Error(S(189))}}if(n.alternate!==s)throw Error(S(190))}if(n.tag!==3)throw Error(S(188));return n.stateNode.current===n?e:t}function Nu(e){return e=ah(e),e!==null?ju(e):null}function ju(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=ju(e);if(t!==null)return t;e=e.sibling}return null}var Lu=Je.unstable_scheduleCallback,pl=Je.unstable_cancelCallback,ih=Je.unstable_shouldYield,lh=Je.unstable_requestPaint,de=Je.unstable_now,ch=Je.unstable_getCurrentPriorityLevel,ii=Je.unstable_ImmediatePriority,Tu=Je.unstable_UserBlockingPriority,Fr=Je.unstable_NormalPriority,uh=Je.unstable_LowPriority,Ru=Je.unstable_IdlePriority,ro=null,xt=null;function dh(e){if(xt&&typeof xt.onCommitFiberRoot=="function")try{xt.onCommitFiberRoot(ro,e,void 0,(e.current.flags&128)===128)}catch{}}var ct=Math.clz32?Math.clz32:fh,ph=Math.log,hh=Math.LN2;function fh(e){return e>>>=0,e===0?32:31-(ph(e)/hh|0)|0}var Zs=64,er=4194304;function cs(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ir(e,t){var n=e.pendingLanes;if(n===0)return 0;var s=0,r=e.suspendedLanes,o=e.pingedLanes,a=n&268435455;if(a!==0){var i=a&~r;i!==0?s=cs(i):(o&=a,o!==0&&(s=cs(o)))}else a=n&~r,a!==0?s=cs(a):o!==0&&(s=cs(o));if(s===0)return 0;if(t!==0&&t!==s&&!(t&r)&&(r=s&-s,o=t&-t,r>=o||r===16&&(o&4194240)!==0))return t;if(s&4&&(s|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=s;0<t;)n=31-ct(t),r=1<<n,s|=e[n],t&=~r;return s}function mh(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gh(e,t){for(var n=e.suspendedLanes,s=e.pingedLanes,r=e.expirationTimes,o=e.pendingLanes;0<o;){var a=31-ct(o),i=1<<a,l=r[a];l===-1?(!(i&n)||i&s)&&(r[a]=mh(i,t)):l<=t&&(e.expiredLanes|=i),o&=~i}}function ma(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Au(){var e=Zs;return Zs<<=1,!(Zs&4194240)&&(Zs=64),e}function Ao(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function $s(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ct(t),e[t]=n}function vh(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var s=e.eventTimes;for(e=e.expirationTimes;0<n;){var r=31-ct(n),o=1<<r;t[r]=0,s[r]=-1,e[r]=-1,n&=~o}}function li(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var s=31-ct(n),r=1<<s;r&t|e[s]&t&&(e[s]|=t),n&=~r}}var J=0;function Eu(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Pu,ci,Fu,Iu,Ou,ga=!1,tr=[],_t=null,$t=null,Bt=null,js=new Map,Ls=new Map,Dt=[],yh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function hl(e,t){switch(e){case"focusin":case"focusout":_t=null;break;case"dragenter":case"dragleave":$t=null;break;case"mouseover":case"mouseout":Bt=null;break;case"pointerover":case"pointerout":js.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ls.delete(t.pointerId)}}function es(e,t,n,s,r,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:s,nativeEvent:o,targetContainers:[r]},t!==null&&(t=Ws(t),t!==null&&ci(t)),e):(e.eventSystemFlags|=s,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function wh(e,t,n,s,r){switch(t){case"focusin":return _t=es(_t,e,t,n,s,r),!0;case"dragenter":return $t=es($t,e,t,n,s,r),!0;case"mouseover":return Bt=es(Bt,e,t,n,s,r),!0;case"pointerover":var o=r.pointerId;return js.set(o,es(js.get(o)||null,e,t,n,s,r)),!0;case"gotpointercapture":return o=r.pointerId,Ls.set(o,es(Ls.get(o)||null,e,t,n,s,r)),!0}return!1}function Hu(e){var t=nn(e.target);if(t!==null){var n=mn(t);if(n!==null){if(t=n.tag,t===13){if(t=ku(n),t!==null){e.blockedOn=t,Ou(e.priority,function(){Fu(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function wr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=va(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var s=new n.constructor(n.type,n);da=s,n.target.dispatchEvent(s),da=null}else return t=Ws(n),t!==null&&ci(t),e.blockedOn=n,!1;t.shift()}return!0}function fl(e,t,n){wr(e)&&n.delete(t)}function xh(){ga=!1,_t!==null&&wr(_t)&&(_t=null),$t!==null&&wr($t)&&($t=null),Bt!==null&&wr(Bt)&&(Bt=null),js.forEach(fl),Ls.forEach(fl)}function ts(e,t){e.blockedOn===t&&(e.blockedOn=null,ga||(ga=!0,Je.unstable_scheduleCallback(Je.unstable_NormalPriority,xh)))}function Ts(e){function t(r){return ts(r,e)}if(0<tr.length){ts(tr[0],e);for(var n=1;n<tr.length;n++){var s=tr[n];s.blockedOn===e&&(s.blockedOn=null)}}for(_t!==null&&ts(_t,e),$t!==null&&ts($t,e),Bt!==null&&ts(Bt,e),js.forEach(t),Ls.forEach(t),n=0;n<Dt.length;n++)s=Dt[n],s.blockedOn===e&&(s.blockedOn=null);for(;0<Dt.length&&(n=Dt[0],n.blockedOn===null);)Hu(n),n.blockedOn===null&&Dt.shift()}var In=Pt.ReactCurrentBatchConfig,Or=!0;function Ch(e,t,n,s){var r=J,o=In.transition;In.transition=null;try{J=1,ui(e,t,n,s)}finally{J=r,In.transition=o}}function bh(e,t,n,s){var r=J,o=In.transition;In.transition=null;try{J=4,ui(e,t,n,s)}finally{J=r,In.transition=o}}function ui(e,t,n,s){if(Or){var r=va(e,t,n,s);if(r===null)zo(e,t,s,Hr,n),hl(e,s);else if(wh(r,e,t,n,s))s.stopPropagation();else if(hl(e,s),t&4&&-1<yh.indexOf(e)){for(;r!==null;){var o=Ws(r);if(o!==null&&Pu(o),o=va(e,t,n,s),o===null&&zo(e,t,s,Hr,n),o===r)break;r=o}r!==null&&s.stopPropagation()}else zo(e,t,s,null,n)}}var Hr=null;function va(e,t,n,s){if(Hr=null,e=ai(s),e=nn(e),e!==null)if(t=mn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=ku(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Hr=e,null}function Du(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ch()){case ii:return 1;case Tu:return 4;case Fr:case uh:return 16;case Ru:return 536870912;default:return 16}default:return 16}}var Ut=null,di=null,xr=null;function Mu(){if(xr)return xr;var e,t=di,n=t.length,s,r="value"in Ut?Ut.value:Ut.textContent,o=r.length;for(e=0;e<n&&t[e]===r[e];e++);var a=n-e;for(s=1;s<=a&&t[n-s]===r[o-s];s++);return xr=r.slice(e,1<s?1-s:void 0)}function Cr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function nr(){return!0}function ml(){return!1}function Ge(e){function t(n,s,r,o,a){this._reactName=n,this._targetInst=r,this.type=s,this.nativeEvent=o,this.target=a,this.currentTarget=null;for(var i in e)e.hasOwnProperty(i)&&(n=e[i],this[i]=n?n(o):o[i]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?nr:ml,this.isPropagationStopped=ml,this}return oe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=nr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=nr)},persist:function(){},isPersistent:nr}),t}var Yn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pi=Ge(Yn),Bs=oe({},Yn,{view:0,detail:0}),Sh=Ge(Bs),Eo,Po,ns,oo=oe({},Bs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ns&&(ns&&e.type==="mousemove"?(Eo=e.screenX-ns.screenX,Po=e.screenY-ns.screenY):Po=Eo=0,ns=e),Eo)},movementY:function(e){return"movementY"in e?e.movementY:Po}}),gl=Ge(oo),kh=oe({},oo,{dataTransfer:0}),Nh=Ge(kh),jh=oe({},Bs,{relatedTarget:0}),Fo=Ge(jh),Lh=oe({},Yn,{animationName:0,elapsedTime:0,pseudoElement:0}),Th=Ge(Lh),Rh=oe({},Yn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ah=Ge(Rh),Eh=oe({},Yn,{data:0}),vl=Ge(Eh),Ph={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Fh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ih={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Oh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Ih[e])?!!t[e]:!1}function hi(){return Oh}var Hh=oe({},Bs,{key:function(e){if(e.key){var t=Ph[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Cr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Fh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hi,charCode:function(e){return e.type==="keypress"?Cr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Cr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Dh=Ge(Hh),Mh=oe({},oo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yl=Ge(Mh),Uh=oe({},Bs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hi}),zh=Ge(Uh),_h=oe({},Yn,{propertyName:0,elapsedTime:0,pseudoElement:0}),$h=Ge(_h),Bh=oe({},oo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Wh=Ge(Bh),Vh=[9,13,27,32],fi=Tt&&"CompositionEvent"in window,fs=null;Tt&&"documentMode"in document&&(fs=document.documentMode);var Jh=Tt&&"TextEvent"in window&&!fs,Uu=Tt&&(!fi||fs&&8<fs&&11>=fs),wl=" ",xl=!1;function zu(e,t){switch(e){case"keyup":return Vh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _u(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Cn=!1;function Yh(e,t){switch(e){case"compositionend":return _u(t);case"keypress":return t.which!==32?null:(xl=!0,wl);case"textInput":return e=t.data,e===wl&&xl?null:e;default:return null}}function Gh(e,t){if(Cn)return e==="compositionend"||!fi&&zu(e,t)?(e=Mu(),xr=di=Ut=null,Cn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Uu&&t.locale!=="ko"?null:t.data;default:return null}}var Kh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Kh[e.type]:t==="textarea"}function $u(e,t,n,s){wu(s),t=Dr(t,"onChange"),0<t.length&&(n=new pi("onChange","change",null,n,s),e.push({event:n,listeners:t}))}var ms=null,Rs=null;function qh(e){Zu(e,0)}function ao(e){var t=kn(e);if(pu(t))return e}function Qh(e,t){if(e==="change")return t}var Bu=!1;if(Tt){var Io;if(Tt){var Oo="oninput"in document;if(!Oo){var bl=document.createElement("div");bl.setAttribute("oninput","return;"),Oo=typeof bl.oninput=="function"}Io=Oo}else Io=!1;Bu=Io&&(!document.documentMode||9<document.documentMode)}function Sl(){ms&&(ms.detachEvent("onpropertychange",Wu),Rs=ms=null)}function Wu(e){if(e.propertyName==="value"&&ao(Rs)){var t=[];$u(t,Rs,e,ai(e)),Su(qh,t)}}function Xh(e,t,n){e==="focusin"?(Sl(),ms=t,Rs=n,ms.attachEvent("onpropertychange",Wu)):e==="focusout"&&Sl()}function Zh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ao(Rs)}function ef(e,t){if(e==="click")return ao(t)}function tf(e,t){if(e==="input"||e==="change")return ao(t)}function nf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var dt=typeof Object.is=="function"?Object.is:nf;function As(e,t){if(dt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),s=Object.keys(t);if(n.length!==s.length)return!1;for(s=0;s<n.length;s++){var r=n[s];if(!Zo.call(t,r)||!dt(e[r],t[r]))return!1}return!0}function kl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Nl(e,t){var n=kl(e);e=0;for(var s;n;){if(n.nodeType===3){if(s=e+n.textContent.length,e<=t&&s>=t)return{node:n,offset:t-e};e=s}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=kl(n)}}function Vu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Vu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ju(){for(var e=window,t=Ar();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ar(e.document)}return t}function mi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function sf(e){var t=Ju(),n=e.focusedElem,s=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Vu(n.ownerDocument.documentElement,n)){if(s!==null&&mi(n)){if(t=s.start,e=s.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=n.textContent.length,o=Math.min(s.start,r);s=s.end===void 0?o:Math.min(s.end,r),!e.extend&&o>s&&(r=s,s=o,o=r),r=Nl(n,o);var a=Nl(n,s);r&&a&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),o>s?(e.addRange(t),e.extend(a.node,a.offset)):(t.setEnd(a.node,a.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var rf=Tt&&"documentMode"in document&&11>=document.documentMode,bn=null,ya=null,gs=null,wa=!1;function jl(e,t,n){var s=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;wa||bn==null||bn!==Ar(s)||(s=bn,"selectionStart"in s&&mi(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),gs&&As(gs,s)||(gs=s,s=Dr(ya,"onSelect"),0<s.length&&(t=new pi("onSelect","select",null,t,n),e.push({event:t,listeners:s}),t.target=bn)))}function sr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Sn={animationend:sr("Animation","AnimationEnd"),animationiteration:sr("Animation","AnimationIteration"),animationstart:sr("Animation","AnimationStart"),transitionend:sr("Transition","TransitionEnd")},Ho={},Yu={};Tt&&(Yu=document.createElement("div").style,"AnimationEvent"in window||(delete Sn.animationend.animation,delete Sn.animationiteration.animation,delete Sn.animationstart.animation),"TransitionEvent"in window||delete Sn.transitionend.transition);function io(e){if(Ho[e])return Ho[e];if(!Sn[e])return e;var t=Sn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Yu)return Ho[e]=t[n];return e}var Gu=io("animationend"),Ku=io("animationiteration"),qu=io("animationstart"),Qu=io("transitionend"),Xu=new Map,Ll="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qt(e,t){Xu.set(e,t),fn(t,[e])}for(var Do=0;Do<Ll.length;Do++){var Mo=Ll[Do],of=Mo.toLowerCase(),af=Mo[0].toUpperCase()+Mo.slice(1);Qt(of,"on"+af)}Qt(Gu,"onAnimationEnd");Qt(Ku,"onAnimationIteration");Qt(qu,"onAnimationStart");Qt("dblclick","onDoubleClick");Qt("focusin","onFocus");Qt("focusout","onBlur");Qt(Qu,"onTransitionEnd");Dn("onMouseEnter",["mouseout","mouseover"]);Dn("onMouseLeave",["mouseout","mouseover"]);Dn("onPointerEnter",["pointerout","pointerover"]);Dn("onPointerLeave",["pointerout","pointerover"]);fn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fn("onBeforeInput",["compositionend","keypress","textInput","paste"]);fn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));fn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var us="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),lf=new Set("cancel close invalid load scroll toggle".split(" ").concat(us));function Tl(e,t,n){var s=e.type||"unknown-event";e.currentTarget=n,oh(s,t,void 0,e),e.currentTarget=null}function Zu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var s=e[n],r=s.event;s=s.listeners;e:{var o=void 0;if(t)for(var a=s.length-1;0<=a;a--){var i=s[a],l=i.instance,u=i.currentTarget;if(i=i.listener,l!==o&&r.isPropagationStopped())break e;Tl(r,i,u),o=l}else for(a=0;a<s.length;a++){if(i=s[a],l=i.instance,u=i.currentTarget,i=i.listener,l!==o&&r.isPropagationStopped())break e;Tl(r,i,u),o=l}}}if(Pr)throw e=fa,Pr=!1,fa=null,e}function X(e,t){var n=t[ka];n===void 0&&(n=t[ka]=new Set);var s=e+"__bubble";n.has(s)||(ed(t,e,2,!1),n.add(s))}function Uo(e,t,n){var s=0;t&&(s|=4),ed(n,e,s,t)}var rr="_reactListening"+Math.random().toString(36).slice(2);function Es(e){if(!e[rr]){e[rr]=!0,iu.forEach(function(n){n!=="selectionchange"&&(lf.has(n)||Uo(n,!1,e),Uo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[rr]||(t[rr]=!0,Uo("selectionchange",!1,t))}}function ed(e,t,n,s){switch(Du(t)){case 1:var r=Ch;break;case 4:r=bh;break;default:r=ui}n=r.bind(null,t,n,e),r=void 0,!ha||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),s?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function zo(e,t,n,s,r){var o=s;if(!(t&1)&&!(t&2)&&s!==null)e:for(;;){if(s===null)return;var a=s.tag;if(a===3||a===4){var i=s.stateNode.containerInfo;if(i===r||i.nodeType===8&&i.parentNode===r)break;if(a===4)for(a=s.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;i!==null;){if(a=nn(i),a===null)return;if(l=a.tag,l===5||l===6){s=o=a;continue e}i=i.parentNode}}s=s.return}Su(function(){var u=o,d=ai(n),h=[];e:{var f=Xu.get(e);if(f!==void 0){var w=pi,y=e;switch(e){case"keypress":if(Cr(n)===0)break e;case"keydown":case"keyup":w=Dh;break;case"focusin":y="focus",w=Fo;break;case"focusout":y="blur",w=Fo;break;case"beforeblur":case"afterblur":w=Fo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=gl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=Nh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=zh;break;case Gu:case Ku:case qu:w=Th;break;case Qu:w=$h;break;case"scroll":w=Sh;break;case"wheel":w=Wh;break;case"copy":case"cut":case"paste":w=Ah;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=yl}var b=(t&4)!==0,F=!b&&e==="scroll",v=b?f!==null?f+"Capture":null:f;b=[];for(var p=u,m;p!==null;){m=p;var x=m.stateNode;if(m.tag===5&&x!==null&&(m=x,v!==null&&(x=Ns(p,v),x!=null&&b.push(Ps(p,x,m)))),F)break;p=p.return}0<b.length&&(f=new w(f,y,null,n,d),h.push({event:f,listeners:b}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",w=e==="mouseout"||e==="pointerout",f&&n!==da&&(y=n.relatedTarget||n.fromElement)&&(nn(y)||y[Rt]))break e;if((w||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,w?(y=n.relatedTarget||n.toElement,w=u,y=y?nn(y):null,y!==null&&(F=mn(y),y!==F||y.tag!==5&&y.tag!==6)&&(y=null)):(w=null,y=u),w!==y)){if(b=gl,x="onMouseLeave",v="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(b=yl,x="onPointerLeave",v="onPointerEnter",p="pointer"),F=w==null?f:kn(w),m=y==null?f:kn(y),f=new b(x,p+"leave",w,n,d),f.target=F,f.relatedTarget=m,x=null,nn(d)===u&&(b=new b(v,p+"enter",y,n,d),b.target=m,b.relatedTarget=F,x=b),F=x,w&&y)t:{for(b=w,v=y,p=0,m=b;m;m=yn(m))p++;for(m=0,x=v;x;x=yn(x))m++;for(;0<p-m;)b=yn(b),p--;for(;0<m-p;)v=yn(v),m--;for(;p--;){if(b===v||v!==null&&b===v.alternate)break t;b=yn(b),v=yn(v)}b=null}else b=null;w!==null&&Rl(h,f,w,b,!1),y!==null&&F!==null&&Rl(h,F,y,b,!0)}}e:{if(f=u?kn(u):window,w=f.nodeName&&f.nodeName.toLowerCase(),w==="select"||w==="input"&&f.type==="file")var C=Qh;else if(Cl(f))if(Bu)C=tf;else{C=Zh;var j=Xh}else(w=f.nodeName)&&w.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(C=ef);if(C&&(C=C(e,u))){$u(h,C,n,d);break e}j&&j(e,f,u),e==="focusout"&&(j=f._wrapperState)&&j.controlled&&f.type==="number"&&aa(f,"number",f.value)}switch(j=u?kn(u):window,e){case"focusin":(Cl(j)||j.contentEditable==="true")&&(bn=j,ya=u,gs=null);break;case"focusout":gs=ya=bn=null;break;case"mousedown":wa=!0;break;case"contextmenu":case"mouseup":case"dragend":wa=!1,jl(h,n,d);break;case"selectionchange":if(rf)break;case"keydown":case"keyup":jl(h,n,d)}var k;if(fi)e:{switch(e){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else Cn?zu(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(Uu&&n.locale!=="ko"&&(Cn||T!=="onCompositionStart"?T==="onCompositionEnd"&&Cn&&(k=Mu()):(Ut=d,di="value"in Ut?Ut.value:Ut.textContent,Cn=!0)),j=Dr(u,T),0<j.length&&(T=new vl(T,e,null,n,d),h.push({event:T,listeners:j}),k?T.data=k:(k=_u(n),k!==null&&(T.data=k)))),(k=Jh?Yh(e,n):Gh(e,n))&&(u=Dr(u,"onBeforeInput"),0<u.length&&(d=new vl("onBeforeInput","beforeinput",null,n,d),h.push({event:d,listeners:u}),d.data=k))}Zu(h,t)})}function Ps(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Dr(e,t){for(var n=t+"Capture",s=[];e!==null;){var r=e,o=r.stateNode;r.tag===5&&o!==null&&(r=o,o=Ns(e,n),o!=null&&s.unshift(Ps(e,o,r)),o=Ns(e,t),o!=null&&s.push(Ps(e,o,r))),e=e.return}return s}function yn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Rl(e,t,n,s,r){for(var o=t._reactName,a=[];n!==null&&n!==s;){var i=n,l=i.alternate,u=i.stateNode;if(l!==null&&l===s)break;i.tag===5&&u!==null&&(i=u,r?(l=Ns(n,o),l!=null&&a.unshift(Ps(n,l,i))):r||(l=Ns(n,o),l!=null&&a.push(Ps(n,l,i)))),n=n.return}a.length!==0&&e.push({event:t,listeners:a})}var cf=/\r\n?/g,uf=/\u0000|\uFFFD/g;function Al(e){return(typeof e=="string"?e:""+e).replace(cf,`
`).replace(uf,"")}function or(e,t,n){if(t=Al(t),Al(e)!==t&&n)throw Error(S(425))}function Mr(){}var xa=null,Ca=null;function ba(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Sa=typeof setTimeout=="function"?setTimeout:void 0,df=typeof clearTimeout=="function"?clearTimeout:void 0,El=typeof Promise=="function"?Promise:void 0,pf=typeof queueMicrotask=="function"?queueMicrotask:typeof El<"u"?function(e){return El.resolve(null).then(e).catch(hf)}:Sa;function hf(e){setTimeout(function(){throw e})}function _o(e,t){var n=t,s=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(s===0){e.removeChild(r),Ts(t);return}s--}else n!=="$"&&n!=="$?"&&n!=="$!"||s++;n=r}while(n);Ts(t)}function Wt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Pl(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Gn=Math.random().toString(36).slice(2),wt="__reactFiber$"+Gn,Fs="__reactProps$"+Gn,Rt="__reactContainer$"+Gn,ka="__reactEvents$"+Gn,ff="__reactListeners$"+Gn,mf="__reactHandles$"+Gn;function nn(e){var t=e[wt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Rt]||n[wt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Pl(e);e!==null;){if(n=e[wt])return n;e=Pl(e)}return t}e=n,n=e.parentNode}return null}function Ws(e){return e=e[wt]||e[Rt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function kn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(S(33))}function lo(e){return e[Fs]||null}var Na=[],Nn=-1;function Xt(e){return{current:e}}function Z(e){0>Nn||(e.current=Na[Nn],Na[Nn]=null,Nn--)}function Q(e,t){Nn++,Na[Nn]=e.current,e.current=t}var qt={},Le=Xt(qt),De=Xt(!1),cn=qt;function Mn(e,t){var n=e.type.contextTypes;if(!n)return qt;var s=e.stateNode;if(s&&s.__reactInternalMemoizedUnmaskedChildContext===t)return s.__reactInternalMemoizedMaskedChildContext;var r={},o;for(o in n)r[o]=t[o];return s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function Me(e){return e=e.childContextTypes,e!=null}function Ur(){Z(De),Z(Le)}function Fl(e,t,n){if(Le.current!==qt)throw Error(S(168));Q(Le,t),Q(De,n)}function td(e,t,n){var s=e.stateNode;if(t=t.childContextTypes,typeof s.getChildContext!="function")return n;s=s.getChildContext();for(var r in s)if(!(r in t))throw Error(S(108,Xp(e)||"Unknown",r));return oe({},n,s)}function zr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||qt,cn=Le.current,Q(Le,e),Q(De,De.current),!0}function Il(e,t,n){var s=e.stateNode;if(!s)throw Error(S(169));n?(e=td(e,t,cn),s.__reactInternalMemoizedMergedChildContext=e,Z(De),Z(Le),Q(Le,e)):Z(De),Q(De,n)}var kt=null,co=!1,$o=!1;function nd(e){kt===null?kt=[e]:kt.push(e)}function gf(e){co=!0,nd(e)}function Zt(){if(!$o&&kt!==null){$o=!0;var e=0,t=J;try{var n=kt;for(J=1;e<n.length;e++){var s=n[e];do s=s(!0);while(s!==null)}kt=null,co=!1}catch(r){throw kt!==null&&(kt=kt.slice(e+1)),Lu(ii,Zt),r}finally{J=t,$o=!1}}return null}var jn=[],Ln=0,_r=null,$r=0,Qe=[],Xe=0,un=null,Nt=1,jt="";function en(e,t){jn[Ln++]=$r,jn[Ln++]=_r,_r=e,$r=t}function sd(e,t,n){Qe[Xe++]=Nt,Qe[Xe++]=jt,Qe[Xe++]=un,un=e;var s=Nt;e=jt;var r=32-ct(s)-1;s&=~(1<<r),n+=1;var o=32-ct(t)+r;if(30<o){var a=r-r%5;o=(s&(1<<a)-1).toString(32),s>>=a,r-=a,Nt=1<<32-ct(t)+r|n<<r|s,jt=o+e}else Nt=1<<o|n<<r|s,jt=e}function gi(e){e.return!==null&&(en(e,1),sd(e,1,0))}function vi(e){for(;e===_r;)_r=jn[--Ln],jn[Ln]=null,$r=jn[--Ln],jn[Ln]=null;for(;e===un;)un=Qe[--Xe],Qe[Xe]=null,jt=Qe[--Xe],Qe[Xe]=null,Nt=Qe[--Xe],Qe[Xe]=null}var Ve=null,We=null,te=!1,lt=null;function rd(e,t){var n=Ze(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Ol(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ve=e,We=Wt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ve=e,We=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=un!==null?{id:Nt,overflow:jt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ze(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ve=e,We=null,!0):!1;default:return!1}}function ja(e){return(e.mode&1)!==0&&(e.flags&128)===0}function La(e){if(te){var t=We;if(t){var n=t;if(!Ol(e,t)){if(ja(e))throw Error(S(418));t=Wt(n.nextSibling);var s=Ve;t&&Ol(e,t)?rd(s,n):(e.flags=e.flags&-4097|2,te=!1,Ve=e)}}else{if(ja(e))throw Error(S(418));e.flags=e.flags&-4097|2,te=!1,Ve=e}}}function Hl(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ve=e}function ar(e){if(e!==Ve)return!1;if(!te)return Hl(e),te=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ba(e.type,e.memoizedProps)),t&&(t=We)){if(ja(e))throw od(),Error(S(418));for(;t;)rd(e,t),t=Wt(t.nextSibling)}if(Hl(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(S(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){We=Wt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}We=null}}else We=Ve?Wt(e.stateNode.nextSibling):null;return!0}function od(){for(var e=We;e;)e=Wt(e.nextSibling)}function Un(){We=Ve=null,te=!1}function yi(e){lt===null?lt=[e]:lt.push(e)}var vf=Pt.ReactCurrentBatchConfig;function ss(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(S(309));var s=n.stateNode}if(!s)throw Error(S(147,e));var r=s,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(a){var i=r.refs;a===null?delete i[o]:i[o]=a},t._stringRef=o,t)}if(typeof e!="string")throw Error(S(284));if(!n._owner)throw Error(S(290,e))}return e}function ir(e,t){throw e=Object.prototype.toString.call(t),Error(S(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Dl(e){var t=e._init;return t(e._payload)}function ad(e){function t(v,p){if(e){var m=v.deletions;m===null?(v.deletions=[p],v.flags|=16):m.push(p)}}function n(v,p){if(!e)return null;for(;p!==null;)t(v,p),p=p.sibling;return null}function s(v,p){for(v=new Map;p!==null;)p.key!==null?v.set(p.key,p):v.set(p.index,p),p=p.sibling;return v}function r(v,p){return v=Gt(v,p),v.index=0,v.sibling=null,v}function o(v,p,m){return v.index=m,e?(m=v.alternate,m!==null?(m=m.index,m<p?(v.flags|=2,p):m):(v.flags|=2,p)):(v.flags|=1048576,p)}function a(v){return e&&v.alternate===null&&(v.flags|=2),v}function i(v,p,m,x){return p===null||p.tag!==6?(p=Ko(m,v.mode,x),p.return=v,p):(p=r(p,m),p.return=v,p)}function l(v,p,m,x){var C=m.type;return C===xn?d(v,p,m.props.children,x,m.key):p!==null&&(p.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Ot&&Dl(C)===p.type)?(x=r(p,m.props),x.ref=ss(v,p,m),x.return=v,x):(x=Tr(m.type,m.key,m.props,null,v.mode,x),x.ref=ss(v,p,m),x.return=v,x)}function u(v,p,m,x){return p===null||p.tag!==4||p.stateNode.containerInfo!==m.containerInfo||p.stateNode.implementation!==m.implementation?(p=qo(m,v.mode,x),p.return=v,p):(p=r(p,m.children||[]),p.return=v,p)}function d(v,p,m,x,C){return p===null||p.tag!==7?(p=an(m,v.mode,x,C),p.return=v,p):(p=r(p,m),p.return=v,p)}function h(v,p,m){if(typeof p=="string"&&p!==""||typeof p=="number")return p=Ko(""+p,v.mode,m),p.return=v,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case qs:return m=Tr(p.type,p.key,p.props,null,v.mode,m),m.ref=ss(v,null,p),m.return=v,m;case wn:return p=qo(p,v.mode,m),p.return=v,p;case Ot:var x=p._init;return h(v,x(p._payload),m)}if(ls(p)||Xn(p))return p=an(p,v.mode,m,null),p.return=v,p;ir(v,p)}return null}function f(v,p,m,x){var C=p!==null?p.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return C!==null?null:i(v,p,""+m,x);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case qs:return m.key===C?l(v,p,m,x):null;case wn:return m.key===C?u(v,p,m,x):null;case Ot:return C=m._init,f(v,p,C(m._payload),x)}if(ls(m)||Xn(m))return C!==null?null:d(v,p,m,x,null);ir(v,m)}return null}function w(v,p,m,x,C){if(typeof x=="string"&&x!==""||typeof x=="number")return v=v.get(m)||null,i(p,v,""+x,C);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case qs:return v=v.get(x.key===null?m:x.key)||null,l(p,v,x,C);case wn:return v=v.get(x.key===null?m:x.key)||null,u(p,v,x,C);case Ot:var j=x._init;return w(v,p,m,j(x._payload),C)}if(ls(x)||Xn(x))return v=v.get(m)||null,d(p,v,x,C,null);ir(p,x)}return null}function y(v,p,m,x){for(var C=null,j=null,k=p,T=p=0,I=null;k!==null&&T<m.length;T++){k.index>T?(I=k,k=null):I=k.sibling;var P=f(v,k,m[T],x);if(P===null){k===null&&(k=I);break}e&&k&&P.alternate===null&&t(v,k),p=o(P,p,T),j===null?C=P:j.sibling=P,j=P,k=I}if(T===m.length)return n(v,k),te&&en(v,T),C;if(k===null){for(;T<m.length;T++)k=h(v,m[T],x),k!==null&&(p=o(k,p,T),j===null?C=k:j.sibling=k,j=k);return te&&en(v,T),C}for(k=s(v,k);T<m.length;T++)I=w(k,v,T,m[T],x),I!==null&&(e&&I.alternate!==null&&k.delete(I.key===null?T:I.key),p=o(I,p,T),j===null?C=I:j.sibling=I,j=I);return e&&k.forEach(function(ne){return t(v,ne)}),te&&en(v,T),C}function b(v,p,m,x){var C=Xn(m);if(typeof C!="function")throw Error(S(150));if(m=C.call(m),m==null)throw Error(S(151));for(var j=C=null,k=p,T=p=0,I=null,P=m.next();k!==null&&!P.done;T++,P=m.next()){k.index>T?(I=k,k=null):I=k.sibling;var ne=f(v,k,P.value,x);if(ne===null){k===null&&(k=I);break}e&&k&&ne.alternate===null&&t(v,k),p=o(ne,p,T),j===null?C=ne:j.sibling=ne,j=ne,k=I}if(P.done)return n(v,k),te&&en(v,T),C;if(k===null){for(;!P.done;T++,P=m.next())P=h(v,P.value,x),P!==null&&(p=o(P,p,T),j===null?C=P:j.sibling=P,j=P);return te&&en(v,T),C}for(k=s(v,k);!P.done;T++,P=m.next())P=w(k,v,T,P.value,x),P!==null&&(e&&P.alternate!==null&&k.delete(P.key===null?T:P.key),p=o(P,p,T),j===null?C=P:j.sibling=P,j=P);return e&&k.forEach(function(ee){return t(v,ee)}),te&&en(v,T),C}function F(v,p,m,x){if(typeof m=="object"&&m!==null&&m.type===xn&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case qs:e:{for(var C=m.key,j=p;j!==null;){if(j.key===C){if(C=m.type,C===xn){if(j.tag===7){n(v,j.sibling),p=r(j,m.props.children),p.return=v,v=p;break e}}else if(j.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Ot&&Dl(C)===j.type){n(v,j.sibling),p=r(j,m.props),p.ref=ss(v,j,m),p.return=v,v=p;break e}n(v,j);break}else t(v,j);j=j.sibling}m.type===xn?(p=an(m.props.children,v.mode,x,m.key),p.return=v,v=p):(x=Tr(m.type,m.key,m.props,null,v.mode,x),x.ref=ss(v,p,m),x.return=v,v=x)}return a(v);case wn:e:{for(j=m.key;p!==null;){if(p.key===j)if(p.tag===4&&p.stateNode.containerInfo===m.containerInfo&&p.stateNode.implementation===m.implementation){n(v,p.sibling),p=r(p,m.children||[]),p.return=v,v=p;break e}else{n(v,p);break}else t(v,p);p=p.sibling}p=qo(m,v.mode,x),p.return=v,v=p}return a(v);case Ot:return j=m._init,F(v,p,j(m._payload),x)}if(ls(m))return y(v,p,m,x);if(Xn(m))return b(v,p,m,x);ir(v,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,p!==null&&p.tag===6?(n(v,p.sibling),p=r(p,m),p.return=v,v=p):(n(v,p),p=Ko(m,v.mode,x),p.return=v,v=p),a(v)):n(v,p)}return F}var zn=ad(!0),id=ad(!1),Br=Xt(null),Wr=null,Tn=null,wi=null;function xi(){wi=Tn=Wr=null}function Ci(e){var t=Br.current;Z(Br),e._currentValue=t}function Ta(e,t,n){for(;e!==null;){var s=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,s!==null&&(s.childLanes|=t)):s!==null&&(s.childLanes&t)!==t&&(s.childLanes|=t),e===n)break;e=e.return}}function On(e,t){Wr=e,wi=Tn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(He=!0),e.firstContext=null)}function tt(e){var t=e._currentValue;if(wi!==e)if(e={context:e,memoizedValue:t,next:null},Tn===null){if(Wr===null)throw Error(S(308));Tn=e,Wr.dependencies={lanes:0,firstContext:e}}else Tn=Tn.next=e;return t}var sn=null;function bi(e){sn===null?sn=[e]:sn.push(e)}function ld(e,t,n,s){var r=t.interleaved;return r===null?(n.next=n,bi(t)):(n.next=r.next,r.next=n),t.interleaved=n,At(e,s)}function At(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Ht=!1;function Si(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function cd(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Lt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Vt(e,t,n){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,V&2){var r=s.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),s.pending=t,At(e,n)}return r=s.interleaved,r===null?(t.next=t,bi(s)):(t.next=r.next,r.next=t),s.interleaved=t,At(e,n)}function br(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,li(e,n)}}function Ml(e,t){var n=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,n===s)){var r=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?r=o=a:o=o.next=a,n=n.next}while(n!==null);o===null?r=o=t:o=o.next=t}else r=o=t;n={baseState:s.baseState,firstBaseUpdate:r,lastBaseUpdate:o,shared:s.shared,effects:s.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Vr(e,t,n,s){var r=e.updateQueue;Ht=!1;var o=r.firstBaseUpdate,a=r.lastBaseUpdate,i=r.shared.pending;if(i!==null){r.shared.pending=null;var l=i,u=l.next;l.next=null,a===null?o=u:a.next=u,a=l;var d=e.alternate;d!==null&&(d=d.updateQueue,i=d.lastBaseUpdate,i!==a&&(i===null?d.firstBaseUpdate=u:i.next=u,d.lastBaseUpdate=l))}if(o!==null){var h=r.baseState;a=0,d=u=l=null,i=o;do{var f=i.lane,w=i.eventTime;if((s&f)===f){d!==null&&(d=d.next={eventTime:w,lane:0,tag:i.tag,payload:i.payload,callback:i.callback,next:null});e:{var y=e,b=i;switch(f=t,w=n,b.tag){case 1:if(y=b.payload,typeof y=="function"){h=y.call(w,h,f);break e}h=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=b.payload,f=typeof y=="function"?y.call(w,h,f):y,f==null)break e;h=oe({},h,f);break e;case 2:Ht=!0}}i.callback!==null&&i.lane!==0&&(e.flags|=64,f=r.effects,f===null?r.effects=[i]:f.push(i))}else w={eventTime:w,lane:f,tag:i.tag,payload:i.payload,callback:i.callback,next:null},d===null?(u=d=w,l=h):d=d.next=w,a|=f;if(i=i.next,i===null){if(i=r.shared.pending,i===null)break;f=i,i=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(d===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=d,t=r.shared.interleaved,t!==null){r=t;do a|=r.lane,r=r.next;while(r!==t)}else o===null&&(r.shared.lanes=0);pn|=a,e.lanes=a,e.memoizedState=h}}function Ul(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var s=e[t],r=s.callback;if(r!==null){if(s.callback=null,s=n,typeof r!="function")throw Error(S(191,r));r.call(s)}}}var Vs={},Ct=Xt(Vs),Is=Xt(Vs),Os=Xt(Vs);function rn(e){if(e===Vs)throw Error(S(174));return e}function ki(e,t){switch(Q(Os,t),Q(Is,e),Q(Ct,Vs),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:la(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=la(t,e)}Z(Ct),Q(Ct,t)}function _n(){Z(Ct),Z(Is),Z(Os)}function ud(e){rn(Os.current);var t=rn(Ct.current),n=la(t,e.type);t!==n&&(Q(Is,e),Q(Ct,n))}function Ni(e){Is.current===e&&(Z(Ct),Z(Is))}var se=Xt(0);function Jr(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Bo=[];function ji(){for(var e=0;e<Bo.length;e++)Bo[e]._workInProgressVersionPrimary=null;Bo.length=0}var Sr=Pt.ReactCurrentDispatcher,Wo=Pt.ReactCurrentBatchConfig,dn=0,re=null,me=null,ye=null,Yr=!1,vs=!1,Hs=0,yf=0;function ke(){throw Error(S(321))}function Li(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!dt(e[n],t[n]))return!1;return!0}function Ti(e,t,n,s,r,o){if(dn=o,re=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Sr.current=e===null||e.memoizedState===null?bf:Sf,e=n(s,r),vs){o=0;do{if(vs=!1,Hs=0,25<=o)throw Error(S(301));o+=1,ye=me=null,t.updateQueue=null,Sr.current=kf,e=n(s,r)}while(vs)}if(Sr.current=Gr,t=me!==null&&me.next!==null,dn=0,ye=me=re=null,Yr=!1,t)throw Error(S(300));return e}function Ri(){var e=Hs!==0;return Hs=0,e}function yt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ye===null?re.memoizedState=ye=e:ye=ye.next=e,ye}function nt(){if(me===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=me.next;var t=ye===null?re.memoizedState:ye.next;if(t!==null)ye=t,me=e;else{if(e===null)throw Error(S(310));me=e,e={memoizedState:me.memoizedState,baseState:me.baseState,baseQueue:me.baseQueue,queue:me.queue,next:null},ye===null?re.memoizedState=ye=e:ye=ye.next=e}return ye}function Ds(e,t){return typeof t=="function"?t(e):t}function Vo(e){var t=nt(),n=t.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=e;var s=me,r=s.baseQueue,o=n.pending;if(o!==null){if(r!==null){var a=r.next;r.next=o.next,o.next=a}s.baseQueue=r=o,n.pending=null}if(r!==null){o=r.next,s=s.baseState;var i=a=null,l=null,u=o;do{var d=u.lane;if((dn&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),s=u.hasEagerState?u.eagerState:e(s,u.action);else{var h={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(i=l=h,a=s):l=l.next=h,re.lanes|=d,pn|=d}u=u.next}while(u!==null&&u!==o);l===null?a=s:l.next=i,dt(s,t.memoizedState)||(He=!0),t.memoizedState=s,t.baseState=a,t.baseQueue=l,n.lastRenderedState=s}if(e=n.interleaved,e!==null){r=e;do o=r.lane,re.lanes|=o,pn|=o,r=r.next;while(r!==e)}else r===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Jo(e){var t=nt(),n=t.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=e;var s=n.dispatch,r=n.pending,o=t.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do o=e(o,a.action),a=a.next;while(a!==r);dt(o,t.memoizedState)||(He=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,s]}function dd(){}function pd(e,t){var n=re,s=nt(),r=t(),o=!dt(s.memoizedState,r);if(o&&(s.memoizedState=r,He=!0),s=s.queue,Ai(md.bind(null,n,s,e),[e]),s.getSnapshot!==t||o||ye!==null&&ye.memoizedState.tag&1){if(n.flags|=2048,Ms(9,fd.bind(null,n,s,r,t),void 0,null),we===null)throw Error(S(349));dn&30||hd(n,t,r)}return r}function hd(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=re.updateQueue,t===null?(t={lastEffect:null,stores:null},re.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function fd(e,t,n,s){t.value=n,t.getSnapshot=s,gd(t)&&vd(e)}function md(e,t,n){return n(function(){gd(t)&&vd(e)})}function gd(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!dt(e,n)}catch{return!0}}function vd(e){var t=At(e,1);t!==null&&ut(t,e,1,-1)}function zl(e){var t=yt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ds,lastRenderedState:e},t.queue=e,e=e.dispatch=Cf.bind(null,re,e),[t.memoizedState,e]}function Ms(e,t,n,s){return e={tag:e,create:t,destroy:n,deps:s,next:null},t=re.updateQueue,t===null?(t={lastEffect:null,stores:null},re.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(s=n.next,n.next=e,e.next=s,t.lastEffect=e)),e}function yd(){return nt().memoizedState}function kr(e,t,n,s){var r=yt();re.flags|=e,r.memoizedState=Ms(1|t,n,void 0,s===void 0?null:s)}function uo(e,t,n,s){var r=nt();s=s===void 0?null:s;var o=void 0;if(me!==null){var a=me.memoizedState;if(o=a.destroy,s!==null&&Li(s,a.deps)){r.memoizedState=Ms(t,n,o,s);return}}re.flags|=e,r.memoizedState=Ms(1|t,n,o,s)}function _l(e,t){return kr(8390656,8,e,t)}function Ai(e,t){return uo(2048,8,e,t)}function wd(e,t){return uo(4,2,e,t)}function xd(e,t){return uo(4,4,e,t)}function Cd(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function bd(e,t,n){return n=n!=null?n.concat([e]):null,uo(4,4,Cd.bind(null,t,e),n)}function Ei(){}function Sd(e,t){var n=nt();t=t===void 0?null:t;var s=n.memoizedState;return s!==null&&t!==null&&Li(t,s[1])?s[0]:(n.memoizedState=[e,t],e)}function kd(e,t){var n=nt();t=t===void 0?null:t;var s=n.memoizedState;return s!==null&&t!==null&&Li(t,s[1])?s[0]:(e=e(),n.memoizedState=[e,t],e)}function Nd(e,t,n){return dn&21?(dt(n,t)||(n=Au(),re.lanes|=n,pn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,He=!0),e.memoizedState=n)}function wf(e,t){var n=J;J=n!==0&&4>n?n:4,e(!0);var s=Wo.transition;Wo.transition={};try{e(!1),t()}finally{J=n,Wo.transition=s}}function jd(){return nt().memoizedState}function xf(e,t,n){var s=Yt(e);if(n={lane:s,action:n,hasEagerState:!1,eagerState:null,next:null},Ld(e))Td(t,n);else if(n=ld(e,t,n,s),n!==null){var r=Re();ut(n,e,s,r),Rd(n,t,s)}}function Cf(e,t,n){var s=Yt(e),r={lane:s,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ld(e))Td(t,r);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var a=t.lastRenderedState,i=o(a,n);if(r.hasEagerState=!0,r.eagerState=i,dt(i,a)){var l=t.interleaved;l===null?(r.next=r,bi(t)):(r.next=l.next,l.next=r),t.interleaved=r;return}}catch{}finally{}n=ld(e,t,r,s),n!==null&&(r=Re(),ut(n,e,s,r),Rd(n,t,s))}}function Ld(e){var t=e.alternate;return e===re||t!==null&&t===re}function Td(e,t){vs=Yr=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Rd(e,t,n){if(n&4194240){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,li(e,n)}}var Gr={readContext:tt,useCallback:ke,useContext:ke,useEffect:ke,useImperativeHandle:ke,useInsertionEffect:ke,useLayoutEffect:ke,useMemo:ke,useReducer:ke,useRef:ke,useState:ke,useDebugValue:ke,useDeferredValue:ke,useTransition:ke,useMutableSource:ke,useSyncExternalStore:ke,useId:ke,unstable_isNewReconciler:!1},bf={readContext:tt,useCallback:function(e,t){return yt().memoizedState=[e,t===void 0?null:t],e},useContext:tt,useEffect:_l,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,kr(4194308,4,Cd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return kr(4194308,4,e,t)},useInsertionEffect:function(e,t){return kr(4,2,e,t)},useMemo:function(e,t){var n=yt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var s=yt();return t=n!==void 0?n(t):t,s.memoizedState=s.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},s.queue=e,e=e.dispatch=xf.bind(null,re,e),[s.memoizedState,e]},useRef:function(e){var t=yt();return e={current:e},t.memoizedState=e},useState:zl,useDebugValue:Ei,useDeferredValue:function(e){return yt().memoizedState=e},useTransition:function(){var e=zl(!1),t=e[0];return e=wf.bind(null,e[1]),yt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var s=re,r=yt();if(te){if(n===void 0)throw Error(S(407));n=n()}else{if(n=t(),we===null)throw Error(S(349));dn&30||hd(s,t,n)}r.memoizedState=n;var o={value:n,getSnapshot:t};return r.queue=o,_l(md.bind(null,s,o,e),[e]),s.flags|=2048,Ms(9,fd.bind(null,s,o,n,t),void 0,null),n},useId:function(){var e=yt(),t=we.identifierPrefix;if(te){var n=jt,s=Nt;n=(s&~(1<<32-ct(s)-1)).toString(32)+n,t=":"+t+"R"+n,n=Hs++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=yf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Sf={readContext:tt,useCallback:Sd,useContext:tt,useEffect:Ai,useImperativeHandle:bd,useInsertionEffect:wd,useLayoutEffect:xd,useMemo:kd,useReducer:Vo,useRef:yd,useState:function(){return Vo(Ds)},useDebugValue:Ei,useDeferredValue:function(e){var t=nt();return Nd(t,me.memoizedState,e)},useTransition:function(){var e=Vo(Ds)[0],t=nt().memoizedState;return[e,t]},useMutableSource:dd,useSyncExternalStore:pd,useId:jd,unstable_isNewReconciler:!1},kf={readContext:tt,useCallback:Sd,useContext:tt,useEffect:Ai,useImperativeHandle:bd,useInsertionEffect:wd,useLayoutEffect:xd,useMemo:kd,useReducer:Jo,useRef:yd,useState:function(){return Jo(Ds)},useDebugValue:Ei,useDeferredValue:function(e){var t=nt();return me===null?t.memoizedState=e:Nd(t,me.memoizedState,e)},useTransition:function(){var e=Jo(Ds)[0],t=nt().memoizedState;return[e,t]},useMutableSource:dd,useSyncExternalStore:pd,useId:jd,unstable_isNewReconciler:!1};function at(e,t){if(e&&e.defaultProps){t=oe({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Ra(e,t,n,s){t=e.memoizedState,n=n(s,t),n=n==null?t:oe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var po={isMounted:function(e){return(e=e._reactInternals)?mn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var s=Re(),r=Yt(e),o=Lt(s,r);o.payload=t,n!=null&&(o.callback=n),t=Vt(e,o,r),t!==null&&(ut(t,e,r,s),br(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var s=Re(),r=Yt(e),o=Lt(s,r);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=Vt(e,o,r),t!==null&&(ut(t,e,r,s),br(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Re(),s=Yt(e),r=Lt(n,s);r.tag=2,t!=null&&(r.callback=t),t=Vt(e,r,s),t!==null&&(ut(t,e,s,n),br(t,e,s))}};function $l(e,t,n,s,r,o,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,o,a):t.prototype&&t.prototype.isPureReactComponent?!As(n,s)||!As(r,o):!0}function Ad(e,t,n){var s=!1,r=qt,o=t.contextType;return typeof o=="object"&&o!==null?o=tt(o):(r=Me(t)?cn:Le.current,s=t.contextTypes,o=(s=s!=null)?Mn(e,r):qt),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=po,e.stateNode=t,t._reactInternals=e,s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=o),t}function Bl(e,t,n,s){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,s),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,s),t.state!==e&&po.enqueueReplaceState(t,t.state,null)}function Aa(e,t,n,s){var r=e.stateNode;r.props=n,r.state=e.memoizedState,r.refs={},Si(e);var o=t.contextType;typeof o=="object"&&o!==null?r.context=tt(o):(o=Me(t)?cn:Le.current,r.context=Mn(e,o)),r.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Ra(e,t,o,n),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&po.enqueueReplaceState(r,r.state,null),Vr(e,n,r,s),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function $n(e,t){try{var n="",s=t;do n+=Qp(s),s=s.return;while(s);var r=n}catch(o){r=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:r,digest:null}}function Yo(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ea(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Nf=typeof WeakMap=="function"?WeakMap:Map;function Ed(e,t,n){n=Lt(-1,n),n.tag=3,n.payload={element:null};var s=t.value;return n.callback=function(){qr||(qr=!0,_a=s),Ea(e,t)},n}function Pd(e,t,n){n=Lt(-1,n),n.tag=3;var s=e.type.getDerivedStateFromError;if(typeof s=="function"){var r=t.value;n.payload=function(){return s(r)},n.callback=function(){Ea(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Ea(e,t),typeof s!="function"&&(Jt===null?Jt=new Set([this]):Jt.add(this));var a=t.stack;this.componentDidCatch(t.value,{componentStack:a!==null?a:""})}),n}function Wl(e,t,n){var s=e.pingCache;if(s===null){s=e.pingCache=new Nf;var r=new Set;s.set(t,r)}else r=s.get(t),r===void 0&&(r=new Set,s.set(t,r));r.has(n)||(r.add(n),e=Uf.bind(null,e,t,n),t.then(e,e))}function Vl(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Jl(e,t,n,s,r){return e.mode&1?(e.flags|=65536,e.lanes=r,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Lt(-1,1),t.tag=2,Vt(n,t,1))),n.lanes|=1),e)}var jf=Pt.ReactCurrentOwner,He=!1;function Te(e,t,n,s){t.child=e===null?id(t,null,n,s):zn(t,e.child,n,s)}function Yl(e,t,n,s,r){n=n.render;var o=t.ref;return On(t,r),s=Ti(e,t,n,s,o,r),n=Ri(),e!==null&&!He?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,Et(e,t,r)):(te&&n&&gi(t),t.flags|=1,Te(e,t,s,r),t.child)}function Gl(e,t,n,s,r){if(e===null){var o=n.type;return typeof o=="function"&&!Ui(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Fd(e,t,o,s,r)):(e=Tr(n.type,null,s,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&r)){var a=o.memoizedProps;if(n=n.compare,n=n!==null?n:As,n(a,s)&&e.ref===t.ref)return Et(e,t,r)}return t.flags|=1,e=Gt(o,s),e.ref=t.ref,e.return=t,t.child=e}function Fd(e,t,n,s,r){if(e!==null){var o=e.memoizedProps;if(As(o,s)&&e.ref===t.ref)if(He=!1,t.pendingProps=s=o,(e.lanes&r)!==0)e.flags&131072&&(He=!0);else return t.lanes=e.lanes,Et(e,t,r)}return Pa(e,t,n,s,r)}function Id(e,t,n){var s=t.pendingProps,r=s.children,o=e!==null?e.memoizedState:null;if(s.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Q(An,$e),$e|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Q(An,$e),$e|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},s=o!==null?o.baseLanes:n,Q(An,$e),$e|=s}else o!==null?(s=o.baseLanes|n,t.memoizedState=null):s=n,Q(An,$e),$e|=s;return Te(e,t,r,n),t.child}function Od(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Pa(e,t,n,s,r){var o=Me(n)?cn:Le.current;return o=Mn(t,o),On(t,r),n=Ti(e,t,n,s,o,r),s=Ri(),e!==null&&!He?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,Et(e,t,r)):(te&&s&&gi(t),t.flags|=1,Te(e,t,n,r),t.child)}function Kl(e,t,n,s,r){if(Me(n)){var o=!0;zr(t)}else o=!1;if(On(t,r),t.stateNode===null)Nr(e,t),Ad(t,n,s),Aa(t,n,s,r),s=!0;else if(e===null){var a=t.stateNode,i=t.memoizedProps;a.props=i;var l=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=tt(u):(u=Me(n)?cn:Le.current,u=Mn(t,u));var d=n.getDerivedStateFromProps,h=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(i!==s||l!==u)&&Bl(t,a,s,u),Ht=!1;var f=t.memoizedState;a.state=f,Vr(t,s,a,r),l=t.memoizedState,i!==s||f!==l||De.current||Ht?(typeof d=="function"&&(Ra(t,n,d,s),l=t.memoizedState),(i=Ht||$l(t,n,i,s,f,l,u))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=s,t.memoizedState=l),a.props=s,a.state=l,a.context=u,s=i):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),s=!1)}else{a=t.stateNode,cd(e,t),i=t.memoizedProps,u=t.type===t.elementType?i:at(t.type,i),a.props=u,h=t.pendingProps,f=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=tt(l):(l=Me(n)?cn:Le.current,l=Mn(t,l));var w=n.getDerivedStateFromProps;(d=typeof w=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(i!==h||f!==l)&&Bl(t,a,s,l),Ht=!1,f=t.memoizedState,a.state=f,Vr(t,s,a,r);var y=t.memoizedState;i!==h||f!==y||De.current||Ht?(typeof w=="function"&&(Ra(t,n,w,s),y=t.memoizedState),(u=Ht||$l(t,n,u,s,f,y,l)||!1)?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(s,y,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(s,y,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=s,t.memoizedState=y),a.props=s,a.state=y,a.context=l,s=u):(typeof a.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),s=!1)}return Fa(e,t,n,s,o,r)}function Fa(e,t,n,s,r,o){Od(e,t);var a=(t.flags&128)!==0;if(!s&&!a)return r&&Il(t,n,!1),Et(e,t,o);s=t.stateNode,jf.current=t;var i=a&&typeof n.getDerivedStateFromError!="function"?null:s.render();return t.flags|=1,e!==null&&a?(t.child=zn(t,e.child,null,o),t.child=zn(t,null,i,o)):Te(e,t,i,o),t.memoizedState=s.state,r&&Il(t,n,!0),t.child}function Hd(e){var t=e.stateNode;t.pendingContext?Fl(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Fl(e,t.context,!1),ki(e,t.containerInfo)}function ql(e,t,n,s,r){return Un(),yi(r),t.flags|=256,Te(e,t,n,s),t.child}var Ia={dehydrated:null,treeContext:null,retryLane:0};function Oa(e){return{baseLanes:e,cachePool:null,transitions:null}}function Dd(e,t,n){var s=t.pendingProps,r=se.current,o=!1,a=(t.flags&128)!==0,i;if((i=a)||(i=e!==null&&e.memoizedState===null?!1:(r&2)!==0),i?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),Q(se,r&1),e===null)return La(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(a=s.children,e=s.fallback,o?(s=t.mode,o=t.child,a={mode:"hidden",children:a},!(s&1)&&o!==null?(o.childLanes=0,o.pendingProps=a):o=mo(a,s,0,null),e=an(e,s,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Oa(n),t.memoizedState=Ia,e):Pi(t,a));if(r=e.memoizedState,r!==null&&(i=r.dehydrated,i!==null))return Lf(e,t,a,s,i,r,n);if(o){o=s.fallback,a=t.mode,r=e.child,i=r.sibling;var l={mode:"hidden",children:s.children};return!(a&1)&&t.child!==r?(s=t.child,s.childLanes=0,s.pendingProps=l,t.deletions=null):(s=Gt(r,l),s.subtreeFlags=r.subtreeFlags&14680064),i!==null?o=Gt(i,o):(o=an(o,a,n,null),o.flags|=2),o.return=t,s.return=t,s.sibling=o,t.child=s,s=o,o=t.child,a=e.child.memoizedState,a=a===null?Oa(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},o.memoizedState=a,o.childLanes=e.childLanes&~n,t.memoizedState=Ia,s}return o=e.child,e=o.sibling,s=Gt(o,{mode:"visible",children:s.children}),!(t.mode&1)&&(s.lanes=n),s.return=t,s.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=s,t.memoizedState=null,s}function Pi(e,t){return t=mo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function lr(e,t,n,s){return s!==null&&yi(s),zn(t,e.child,null,n),e=Pi(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Lf(e,t,n,s,r,o,a){if(n)return t.flags&256?(t.flags&=-257,s=Yo(Error(S(422))),lr(e,t,a,s)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=s.fallback,r=t.mode,s=mo({mode:"visible",children:s.children},r,0,null),o=an(o,r,a,null),o.flags|=2,s.return=t,o.return=t,s.sibling=o,t.child=s,t.mode&1&&zn(t,e.child,null,a),t.child.memoizedState=Oa(a),t.memoizedState=Ia,o);if(!(t.mode&1))return lr(e,t,a,null);if(r.data==="$!"){if(s=r.nextSibling&&r.nextSibling.dataset,s)var i=s.dgst;return s=i,o=Error(S(419)),s=Yo(o,s,void 0),lr(e,t,a,s)}if(i=(a&e.childLanes)!==0,He||i){if(s=we,s!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(s.suspendedLanes|a)?0:r,r!==0&&r!==o.retryLane&&(o.retryLane=r,At(e,r),ut(s,e,r,-1))}return Mi(),s=Yo(Error(S(421))),lr(e,t,a,s)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=zf.bind(null,e),r._reactRetry=t,null):(e=o.treeContext,We=Wt(r.nextSibling),Ve=t,te=!0,lt=null,e!==null&&(Qe[Xe++]=Nt,Qe[Xe++]=jt,Qe[Xe++]=un,Nt=e.id,jt=e.overflow,un=t),t=Pi(t,s.children),t.flags|=4096,t)}function Ql(e,t,n){e.lanes|=t;var s=e.alternate;s!==null&&(s.lanes|=t),Ta(e.return,t,n)}function Go(e,t,n,s,r){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:s,tail:n,tailMode:r}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=s,o.tail=n,o.tailMode=r)}function Md(e,t,n){var s=t.pendingProps,r=s.revealOrder,o=s.tail;if(Te(e,t,s.children,n),s=se.current,s&2)s=s&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ql(e,n,t);else if(e.tag===19)Ql(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}s&=1}if(Q(se,s),!(t.mode&1))t.memoizedState=null;else switch(r){case"forwards":for(n=t.child,r=null;n!==null;)e=n.alternate,e!==null&&Jr(e)===null&&(r=n),n=n.sibling;n=r,n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),Go(t,!1,r,n,o);break;case"backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Jr(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}Go(t,!0,n,null,o);break;case"together":Go(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Nr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Et(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),pn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(S(153));if(t.child!==null){for(e=t.child,n=Gt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Gt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Tf(e,t,n){switch(t.tag){case 3:Hd(t),Un();break;case 5:ud(t);break;case 1:Me(t.type)&&zr(t);break;case 4:ki(t,t.stateNode.containerInfo);break;case 10:var s=t.type._context,r=t.memoizedProps.value;Q(Br,s._currentValue),s._currentValue=r;break;case 13:if(s=t.memoizedState,s!==null)return s.dehydrated!==null?(Q(se,se.current&1),t.flags|=128,null):n&t.child.childLanes?Dd(e,t,n):(Q(se,se.current&1),e=Et(e,t,n),e!==null?e.sibling:null);Q(se,se.current&1);break;case 19:if(s=(n&t.childLanes)!==0,e.flags&128){if(s)return Md(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Q(se,se.current),s)break;return null;case 22:case 23:return t.lanes=0,Id(e,t,n)}return Et(e,t,n)}var Ud,Ha,zd,_d;Ud=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ha=function(){};zd=function(e,t,n,s){var r=e.memoizedProps;if(r!==s){e=t.stateNode,rn(Ct.current);var o=null;switch(n){case"input":r=ra(e,r),s=ra(e,s),o=[];break;case"select":r=oe({},r,{value:void 0}),s=oe({},s,{value:void 0}),o=[];break;case"textarea":r=ia(e,r),s=ia(e,s),o=[];break;default:typeof r.onClick!="function"&&typeof s.onClick=="function"&&(e.onclick=Mr)}ca(n,s);var a;n=null;for(u in r)if(!s.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var i=r[u];for(a in i)i.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ss.hasOwnProperty(u)?o||(o=[]):(o=o||[]).push(u,null));for(u in s){var l=s[u];if(i=r!=null?r[u]:void 0,s.hasOwnProperty(u)&&l!==i&&(l!=null||i!=null))if(u==="style")if(i){for(a in i)!i.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&i[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(o||(o=[]),o.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,i=i?i.__html:void 0,l!=null&&i!==l&&(o=o||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(o=o||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ss.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&X("scroll",e),o||i===l||(o=[])):(o=o||[]).push(u,l))}n&&(o=o||[]).push("style",n);var u=o;(t.updateQueue=u)&&(t.flags|=4)}};_d=function(e,t,n,s){n!==s&&(t.flags|=4)};function rs(e,t){if(!te)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function Ne(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,s=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,s|=r.subtreeFlags&14680064,s|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,s|=r.subtreeFlags,s|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=s,e.childLanes=n,t}function Rf(e,t,n){var s=t.pendingProps;switch(vi(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ne(t),null;case 1:return Me(t.type)&&Ur(),Ne(t),null;case 3:return s=t.stateNode,_n(),Z(De),Z(Le),ji(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(ar(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,lt!==null&&(Wa(lt),lt=null))),Ha(e,t),Ne(t),null;case 5:Ni(t);var r=rn(Os.current);if(n=t.type,e!==null&&t.stateNode!=null)zd(e,t,n,s,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!s){if(t.stateNode===null)throw Error(S(166));return Ne(t),null}if(e=rn(Ct.current),ar(t)){s=t.stateNode,n=t.type;var o=t.memoizedProps;switch(s[wt]=t,s[Fs]=o,e=(t.mode&1)!==0,n){case"dialog":X("cancel",s),X("close",s);break;case"iframe":case"object":case"embed":X("load",s);break;case"video":case"audio":for(r=0;r<us.length;r++)X(us[r],s);break;case"source":X("error",s);break;case"img":case"image":case"link":X("error",s),X("load",s);break;case"details":X("toggle",s);break;case"input":al(s,o),X("invalid",s);break;case"select":s._wrapperState={wasMultiple:!!o.multiple},X("invalid",s);break;case"textarea":ll(s,o),X("invalid",s)}ca(n,o),r=null;for(var a in o)if(o.hasOwnProperty(a)){var i=o[a];a==="children"?typeof i=="string"?s.textContent!==i&&(o.suppressHydrationWarning!==!0&&or(s.textContent,i,e),r=["children",i]):typeof i=="number"&&s.textContent!==""+i&&(o.suppressHydrationWarning!==!0&&or(s.textContent,i,e),r=["children",""+i]):Ss.hasOwnProperty(a)&&i!=null&&a==="onScroll"&&X("scroll",s)}switch(n){case"input":Qs(s),il(s,o,!0);break;case"textarea":Qs(s),cl(s);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(s.onclick=Mr)}s=r,t.updateQueue=s,s!==null&&(t.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=mu(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof s.is=="string"?e=a.createElement(n,{is:s.is}):(e=a.createElement(n),n==="select"&&(a=e,s.multiple?a.multiple=!0:s.size&&(a.size=s.size))):e=a.createElementNS(e,n),e[wt]=t,e[Fs]=s,Ud(e,t,!1,!1),t.stateNode=e;e:{switch(a=ua(n,s),n){case"dialog":X("cancel",e),X("close",e),r=s;break;case"iframe":case"object":case"embed":X("load",e),r=s;break;case"video":case"audio":for(r=0;r<us.length;r++)X(us[r],e);r=s;break;case"source":X("error",e),r=s;break;case"img":case"image":case"link":X("error",e),X("load",e),r=s;break;case"details":X("toggle",e),r=s;break;case"input":al(e,s),r=ra(e,s),X("invalid",e);break;case"option":r=s;break;case"select":e._wrapperState={wasMultiple:!!s.multiple},r=oe({},s,{value:void 0}),X("invalid",e);break;case"textarea":ll(e,s),r=ia(e,s),X("invalid",e);break;default:r=s}ca(n,r),i=r;for(o in i)if(i.hasOwnProperty(o)){var l=i[o];o==="style"?yu(e,l):o==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&gu(e,l)):o==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&ks(e,l):typeof l=="number"&&ks(e,""+l):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Ss.hasOwnProperty(o)?l!=null&&o==="onScroll"&&X("scroll",e):l!=null&&ni(e,o,l,a))}switch(n){case"input":Qs(e),il(e,s,!1);break;case"textarea":Qs(e),cl(e);break;case"option":s.value!=null&&e.setAttribute("value",""+Kt(s.value));break;case"select":e.multiple=!!s.multiple,o=s.value,o!=null?En(e,!!s.multiple,o,!1):s.defaultValue!=null&&En(e,!!s.multiple,s.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=Mr)}switch(n){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}}s&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ne(t),null;case 6:if(e&&t.stateNode!=null)_d(e,t,e.memoizedProps,s);else{if(typeof s!="string"&&t.stateNode===null)throw Error(S(166));if(n=rn(Os.current),rn(Ct.current),ar(t)){if(s=t.stateNode,n=t.memoizedProps,s[wt]=t,(o=s.nodeValue!==n)&&(e=Ve,e!==null))switch(e.tag){case 3:or(s.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&or(s.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else s=(n.nodeType===9?n:n.ownerDocument).createTextNode(s),s[wt]=t,t.stateNode=s}return Ne(t),null;case 13:if(Z(se),s=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(te&&We!==null&&t.mode&1&&!(t.flags&128))od(),Un(),t.flags|=98560,o=!1;else if(o=ar(t),s!==null&&s.dehydrated!==null){if(e===null){if(!o)throw Error(S(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(S(317));o[wt]=t}else Un(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ne(t),o=!1}else lt!==null&&(Wa(lt),lt=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(s=s!==null,s!==(e!==null&&e.memoizedState!==null)&&s&&(t.child.flags|=8192,t.mode&1&&(e===null||se.current&1?ge===0&&(ge=3):Mi())),t.updateQueue!==null&&(t.flags|=4),Ne(t),null);case 4:return _n(),Ha(e,t),e===null&&Es(t.stateNode.containerInfo),Ne(t),null;case 10:return Ci(t.type._context),Ne(t),null;case 17:return Me(t.type)&&Ur(),Ne(t),null;case 19:if(Z(se),o=t.memoizedState,o===null)return Ne(t),null;if(s=(t.flags&128)!==0,a=o.rendering,a===null)if(s)rs(o,!1);else{if(ge!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Jr(e),a!==null){for(t.flags|=128,rs(o,!1),s=a.updateQueue,s!==null&&(t.updateQueue=s,t.flags|=4),t.subtreeFlags=0,s=n,n=t.child;n!==null;)o=n,e=s,o.flags&=14680066,a=o.alternate,a===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=a.childLanes,o.lanes=a.lanes,o.child=a.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=a.memoizedProps,o.memoizedState=a.memoizedState,o.updateQueue=a.updateQueue,o.type=a.type,e=a.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Q(se,se.current&1|2),t.child}e=e.sibling}o.tail!==null&&de()>Bn&&(t.flags|=128,s=!0,rs(o,!1),t.lanes=4194304)}else{if(!s)if(e=Jr(a),e!==null){if(t.flags|=128,s=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),rs(o,!0),o.tail===null&&o.tailMode==="hidden"&&!a.alternate&&!te)return Ne(t),null}else 2*de()-o.renderingStartTime>Bn&&n!==1073741824&&(t.flags|=128,s=!0,rs(o,!1),t.lanes=4194304);o.isBackwards?(a.sibling=t.child,t.child=a):(n=o.last,n!==null?n.sibling=a:t.child=a,o.last=a)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=de(),t.sibling=null,n=se.current,Q(se,s?n&1|2:n&1),t):(Ne(t),null);case 22:case 23:return Di(),s=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==s&&(t.flags|=8192),s&&t.mode&1?$e&1073741824&&(Ne(t),t.subtreeFlags&6&&(t.flags|=8192)):Ne(t),null;case 24:return null;case 25:return null}throw Error(S(156,t.tag))}function Af(e,t){switch(vi(t),t.tag){case 1:return Me(t.type)&&Ur(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return _n(),Z(De),Z(Le),ji(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Ni(t),null;case 13:if(Z(se),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(S(340));Un()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Z(se),null;case 4:return _n(),null;case 10:return Ci(t.type._context),null;case 22:case 23:return Di(),null;case 24:return null;default:return null}}var cr=!1,je=!1,Ef=typeof WeakSet=="function"?WeakSet:Set,R=null;function Rn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(s){le(e,t,s)}else n.current=null}function Da(e,t,n){try{n()}catch(s){le(e,t,s)}}var Xl=!1;function Pf(e,t){if(xa=Or,e=Ju(),mi(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var s=n.getSelection&&n.getSelection();if(s&&s.rangeCount!==0){n=s.anchorNode;var r=s.anchorOffset,o=s.focusNode;s=s.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var a=0,i=-1,l=-1,u=0,d=0,h=e,f=null;t:for(;;){for(var w;h!==n||r!==0&&h.nodeType!==3||(i=a+r),h!==o||s!==0&&h.nodeType!==3||(l=a+s),h.nodeType===3&&(a+=h.nodeValue.length),(w=h.firstChild)!==null;)f=h,h=w;for(;;){if(h===e)break t;if(f===n&&++u===r&&(i=a),f===o&&++d===s&&(l=a),(w=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=w}n=i===-1||l===-1?null:{start:i,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ca={focusedElem:e,selectionRange:n},Or=!1,R=t;R!==null;)if(t=R,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,R=e;else for(;R!==null;){t=R;try{var y=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var b=y.memoizedProps,F=y.memoizedState,v=t.stateNode,p=v.getSnapshotBeforeUpdate(t.elementType===t.type?b:at(t.type,b),F);v.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(S(163))}}catch(x){le(t,t.return,x)}if(e=t.sibling,e!==null){e.return=t.return,R=e;break}R=t.return}return y=Xl,Xl=!1,y}function ys(e,t,n){var s=t.updateQueue;if(s=s!==null?s.lastEffect:null,s!==null){var r=s=s.next;do{if((r.tag&e)===e){var o=r.destroy;r.destroy=void 0,o!==void 0&&Da(t,n,o)}r=r.next}while(r!==s)}}function ho(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var s=n.create;n.destroy=s()}n=n.next}while(n!==t)}}function Ma(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function $d(e){var t=e.alternate;t!==null&&(e.alternate=null,$d(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[wt],delete t[Fs],delete t[ka],delete t[ff],delete t[mf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Bd(e){return e.tag===5||e.tag===3||e.tag===4}function Zl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Bd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ua(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Mr));else if(s!==4&&(e=e.child,e!==null))for(Ua(e,t,n),e=e.sibling;e!==null;)Ua(e,t,n),e=e.sibling}function za(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(s!==4&&(e=e.child,e!==null))for(za(e,t,n),e=e.sibling;e!==null;)za(e,t,n),e=e.sibling}var Ce=null,it=!1;function Ft(e,t,n){for(n=n.child;n!==null;)Wd(e,t,n),n=n.sibling}function Wd(e,t,n){if(xt&&typeof xt.onCommitFiberUnmount=="function")try{xt.onCommitFiberUnmount(ro,n)}catch{}switch(n.tag){case 5:je||Rn(n,t);case 6:var s=Ce,r=it;Ce=null,Ft(e,t,n),Ce=s,it=r,Ce!==null&&(it?(e=Ce,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ce.removeChild(n.stateNode));break;case 18:Ce!==null&&(it?(e=Ce,n=n.stateNode,e.nodeType===8?_o(e.parentNode,n):e.nodeType===1&&_o(e,n),Ts(e)):_o(Ce,n.stateNode));break;case 4:s=Ce,r=it,Ce=n.stateNode.containerInfo,it=!0,Ft(e,t,n),Ce=s,it=r;break;case 0:case 11:case 14:case 15:if(!je&&(s=n.updateQueue,s!==null&&(s=s.lastEffect,s!==null))){r=s=s.next;do{var o=r,a=o.destroy;o=o.tag,a!==void 0&&(o&2||o&4)&&Da(n,t,a),r=r.next}while(r!==s)}Ft(e,t,n);break;case 1:if(!je&&(Rn(n,t),s=n.stateNode,typeof s.componentWillUnmount=="function"))try{s.props=n.memoizedProps,s.state=n.memoizedState,s.componentWillUnmount()}catch(i){le(n,t,i)}Ft(e,t,n);break;case 21:Ft(e,t,n);break;case 22:n.mode&1?(je=(s=je)||n.memoizedState!==null,Ft(e,t,n),je=s):Ft(e,t,n);break;default:Ft(e,t,n)}}function ec(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Ef),t.forEach(function(s){var r=_f.bind(null,e,s);n.has(s)||(n.add(s),s.then(r,r))})}}function ot(e,t){var n=t.deletions;if(n!==null)for(var s=0;s<n.length;s++){var r=n[s];try{var o=e,a=t,i=a;e:for(;i!==null;){switch(i.tag){case 5:Ce=i.stateNode,it=!1;break e;case 3:Ce=i.stateNode.containerInfo,it=!0;break e;case 4:Ce=i.stateNode.containerInfo,it=!0;break e}i=i.return}if(Ce===null)throw Error(S(160));Wd(o,a,r),Ce=null,it=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){le(r,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Vd(t,e),t=t.sibling}function Vd(e,t){var n=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ot(t,e),mt(e),s&4){try{ys(3,e,e.return),ho(3,e)}catch(b){le(e,e.return,b)}try{ys(5,e,e.return)}catch(b){le(e,e.return,b)}}break;case 1:ot(t,e),mt(e),s&512&&n!==null&&Rn(n,n.return);break;case 5:if(ot(t,e),mt(e),s&512&&n!==null&&Rn(n,n.return),e.flags&32){var r=e.stateNode;try{ks(r,"")}catch(b){le(e,e.return,b)}}if(s&4&&(r=e.stateNode,r!=null)){var o=e.memoizedProps,a=n!==null?n.memoizedProps:o,i=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{i==="input"&&o.type==="radio"&&o.name!=null&&hu(r,o),ua(i,a);var u=ua(i,o);for(a=0;a<l.length;a+=2){var d=l[a],h=l[a+1];d==="style"?yu(r,h):d==="dangerouslySetInnerHTML"?gu(r,h):d==="children"?ks(r,h):ni(r,d,h,u)}switch(i){case"input":oa(r,o);break;case"textarea":fu(r,o);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!o.multiple;var w=o.value;w!=null?En(r,!!o.multiple,w,!1):f!==!!o.multiple&&(o.defaultValue!=null?En(r,!!o.multiple,o.defaultValue,!0):En(r,!!o.multiple,o.multiple?[]:"",!1))}r[Fs]=o}catch(b){le(e,e.return,b)}}break;case 6:if(ot(t,e),mt(e),s&4){if(e.stateNode===null)throw Error(S(162));r=e.stateNode,o=e.memoizedProps;try{r.nodeValue=o}catch(b){le(e,e.return,b)}}break;case 3:if(ot(t,e),mt(e),s&4&&n!==null&&n.memoizedState.isDehydrated)try{Ts(t.containerInfo)}catch(b){le(e,e.return,b)}break;case 4:ot(t,e),mt(e);break;case 13:ot(t,e),mt(e),r=e.child,r.flags&8192&&(o=r.memoizedState!==null,r.stateNode.isHidden=o,!o||r.alternate!==null&&r.alternate.memoizedState!==null||(Oi=de())),s&4&&ec(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(je=(u=je)||d,ot(t,e),je=u):ot(t,e),mt(e),s&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!d&&e.mode&1)for(R=e,d=e.child;d!==null;){for(h=R=d;R!==null;){switch(f=R,w=f.child,f.tag){case 0:case 11:case 14:case 15:ys(4,f,f.return);break;case 1:Rn(f,f.return);var y=f.stateNode;if(typeof y.componentWillUnmount=="function"){s=f,n=f.return;try{t=s,y.props=t.memoizedProps,y.state=t.memoizedState,y.componentWillUnmount()}catch(b){le(s,n,b)}}break;case 5:Rn(f,f.return);break;case 22:if(f.memoizedState!==null){nc(h);continue}}w!==null?(w.return=f,R=w):nc(h)}d=d.sibling}e:for(d=null,h=e;;){if(h.tag===5){if(d===null){d=h;try{r=h.stateNode,u?(o=r.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(i=h.stateNode,l=h.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,i.style.display=vu("display",a))}catch(b){le(e,e.return,b)}}}else if(h.tag===6){if(d===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(b){le(e,e.return,b)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;d===h&&(d=null),h=h.return}d===h&&(d=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:ot(t,e),mt(e),s&4&&ec(e);break;case 21:break;default:ot(t,e),mt(e)}}function mt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Bd(n)){var s=n;break e}n=n.return}throw Error(S(160))}switch(s.tag){case 5:var r=s.stateNode;s.flags&32&&(ks(r,""),s.flags&=-33);var o=Zl(e);za(e,o,r);break;case 3:case 4:var a=s.stateNode.containerInfo,i=Zl(e);Ua(e,i,a);break;default:throw Error(S(161))}}catch(l){le(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ff(e,t,n){R=e,Jd(e)}function Jd(e,t,n){for(var s=(e.mode&1)!==0;R!==null;){var r=R,o=r.child;if(r.tag===22&&s){var a=r.memoizedState!==null||cr;if(!a){var i=r.alternate,l=i!==null&&i.memoizedState!==null||je;i=cr;var u=je;if(cr=a,(je=l)&&!u)for(R=r;R!==null;)a=R,l=a.child,a.tag===22&&a.memoizedState!==null?sc(r):l!==null?(l.return=a,R=l):sc(r);for(;o!==null;)R=o,Jd(o),o=o.sibling;R=r,cr=i,je=u}tc(e)}else r.subtreeFlags&8772&&o!==null?(o.return=r,R=o):tc(e)}}function tc(e){for(;R!==null;){var t=R;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:je||ho(5,t);break;case 1:var s=t.stateNode;if(t.flags&4&&!je)if(n===null)s.componentDidMount();else{var r=t.elementType===t.type?n.memoizedProps:at(t.type,n.memoizedProps);s.componentDidUpdate(r,n.memoizedState,s.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Ul(t,o,s);break;case 3:var a=t.updateQueue;if(a!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Ul(t,a,n)}break;case 5:var i=t.stateNode;if(n===null&&t.flags&4){n=i;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var h=d.dehydrated;h!==null&&Ts(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(S(163))}je||t.flags&512&&Ma(t)}catch(f){le(t,t.return,f)}}if(t===e){R=null;break}if(n=t.sibling,n!==null){n.return=t.return,R=n;break}R=t.return}}function nc(e){for(;R!==null;){var t=R;if(t===e){R=null;break}var n=t.sibling;if(n!==null){n.return=t.return,R=n;break}R=t.return}}function sc(e){for(;R!==null;){var t=R;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{ho(4,t)}catch(l){le(t,n,l)}break;case 1:var s=t.stateNode;if(typeof s.componentDidMount=="function"){var r=t.return;try{s.componentDidMount()}catch(l){le(t,r,l)}}var o=t.return;try{Ma(t)}catch(l){le(t,o,l)}break;case 5:var a=t.return;try{Ma(t)}catch(l){le(t,a,l)}}}catch(l){le(t,t.return,l)}if(t===e){R=null;break}var i=t.sibling;if(i!==null){i.return=t.return,R=i;break}R=t.return}}var If=Math.ceil,Kr=Pt.ReactCurrentDispatcher,Fi=Pt.ReactCurrentOwner,et=Pt.ReactCurrentBatchConfig,V=0,we=null,pe=null,be=0,$e=0,An=Xt(0),ge=0,Us=null,pn=0,fo=0,Ii=0,ws=null,Oe=null,Oi=0,Bn=1/0,St=null,qr=!1,_a=null,Jt=null,ur=!1,zt=null,Qr=0,xs=0,$a=null,jr=-1,Lr=0;function Re(){return V&6?de():jr!==-1?jr:jr=de()}function Yt(e){return e.mode&1?V&2&&be!==0?be&-be:vf.transition!==null?(Lr===0&&(Lr=Au()),Lr):(e=J,e!==0||(e=window.event,e=e===void 0?16:Du(e.type)),e):1}function ut(e,t,n,s){if(50<xs)throw xs=0,$a=null,Error(S(185));$s(e,n,s),(!(V&2)||e!==we)&&(e===we&&(!(V&2)&&(fo|=n),ge===4&&Mt(e,be)),Ue(e,s),n===1&&V===0&&!(t.mode&1)&&(Bn=de()+500,co&&Zt()))}function Ue(e,t){var n=e.callbackNode;gh(e,t);var s=Ir(e,e===we?be:0);if(s===0)n!==null&&pl(n),e.callbackNode=null,e.callbackPriority=0;else if(t=s&-s,e.callbackPriority!==t){if(n!=null&&pl(n),t===1)e.tag===0?gf(rc.bind(null,e)):nd(rc.bind(null,e)),pf(function(){!(V&6)&&Zt()}),n=null;else{switch(Eu(s)){case 1:n=ii;break;case 4:n=Tu;break;case 16:n=Fr;break;case 536870912:n=Ru;break;default:n=Fr}n=ep(n,Yd.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Yd(e,t){if(jr=-1,Lr=0,V&6)throw Error(S(327));var n=e.callbackNode;if(Hn()&&e.callbackNode!==n)return null;var s=Ir(e,e===we?be:0);if(s===0)return null;if(s&30||s&e.expiredLanes||t)t=Xr(e,s);else{t=s;var r=V;V|=2;var o=Kd();(we!==e||be!==t)&&(St=null,Bn=de()+500,on(e,t));do try{Df();break}catch(i){Gd(e,i)}while(!0);xi(),Kr.current=o,V=r,pe!==null?t=0:(we=null,be=0,t=ge)}if(t!==0){if(t===2&&(r=ma(e),r!==0&&(s=r,t=Ba(e,r))),t===1)throw n=Us,on(e,0),Mt(e,s),Ue(e,de()),n;if(t===6)Mt(e,s);else{if(r=e.current.alternate,!(s&30)&&!Of(r)&&(t=Xr(e,s),t===2&&(o=ma(e),o!==0&&(s=o,t=Ba(e,o))),t===1))throw n=Us,on(e,0),Mt(e,s),Ue(e,de()),n;switch(e.finishedWork=r,e.finishedLanes=s,t){case 0:case 1:throw Error(S(345));case 2:tn(e,Oe,St);break;case 3:if(Mt(e,s),(s&130023424)===s&&(t=Oi+500-de(),10<t)){if(Ir(e,0)!==0)break;if(r=e.suspendedLanes,(r&s)!==s){Re(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=Sa(tn.bind(null,e,Oe,St),t);break}tn(e,Oe,St);break;case 4:if(Mt(e,s),(s&4194240)===s)break;for(t=e.eventTimes,r=-1;0<s;){var a=31-ct(s);o=1<<a,a=t[a],a>r&&(r=a),s&=~o}if(s=r,s=de()-s,s=(120>s?120:480>s?480:1080>s?1080:1920>s?1920:3e3>s?3e3:4320>s?4320:1960*If(s/1960))-s,10<s){e.timeoutHandle=Sa(tn.bind(null,e,Oe,St),s);break}tn(e,Oe,St);break;case 5:tn(e,Oe,St);break;default:throw Error(S(329))}}}return Ue(e,de()),e.callbackNode===n?Yd.bind(null,e):null}function Ba(e,t){var n=ws;return e.current.memoizedState.isDehydrated&&(on(e,t).flags|=256),e=Xr(e,t),e!==2&&(t=Oe,Oe=n,t!==null&&Wa(t)),e}function Wa(e){Oe===null?Oe=e:Oe.push.apply(Oe,e)}function Of(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var s=0;s<n.length;s++){var r=n[s],o=r.getSnapshot;r=r.value;try{if(!dt(o(),r))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Mt(e,t){for(t&=~Ii,t&=~fo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ct(t),s=1<<n;e[n]=-1,t&=~s}}function rc(e){if(V&6)throw Error(S(327));Hn();var t=Ir(e,0);if(!(t&1))return Ue(e,de()),null;var n=Xr(e,t);if(e.tag!==0&&n===2){var s=ma(e);s!==0&&(t=s,n=Ba(e,s))}if(n===1)throw n=Us,on(e,0),Mt(e,t),Ue(e,de()),n;if(n===6)throw Error(S(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,tn(e,Oe,St),Ue(e,de()),null}function Hi(e,t){var n=V;V|=1;try{return e(t)}finally{V=n,V===0&&(Bn=de()+500,co&&Zt())}}function hn(e){zt!==null&&zt.tag===0&&!(V&6)&&Hn();var t=V;V|=1;var n=et.transition,s=J;try{if(et.transition=null,J=1,e)return e()}finally{J=s,et.transition=n,V=t,!(V&6)&&Zt()}}function Di(){$e=An.current,Z(An)}function on(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,df(n)),pe!==null)for(n=pe.return;n!==null;){var s=n;switch(vi(s),s.tag){case 1:s=s.type.childContextTypes,s!=null&&Ur();break;case 3:_n(),Z(De),Z(Le),ji();break;case 5:Ni(s);break;case 4:_n();break;case 13:Z(se);break;case 19:Z(se);break;case 10:Ci(s.type._context);break;case 22:case 23:Di()}n=n.return}if(we=e,pe=e=Gt(e.current,null),be=$e=t,ge=0,Us=null,Ii=fo=pn=0,Oe=ws=null,sn!==null){for(t=0;t<sn.length;t++)if(n=sn[t],s=n.interleaved,s!==null){n.interleaved=null;var r=s.next,o=n.pending;if(o!==null){var a=o.next;o.next=r,s.next=a}n.pending=s}sn=null}return e}function Gd(e,t){do{var n=pe;try{if(xi(),Sr.current=Gr,Yr){for(var s=re.memoizedState;s!==null;){var r=s.queue;r!==null&&(r.pending=null),s=s.next}Yr=!1}if(dn=0,ye=me=re=null,vs=!1,Hs=0,Fi.current=null,n===null||n.return===null){ge=1,Us=t,pe=null;break}e:{var o=e,a=n.return,i=n,l=t;if(t=be,i.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,d=i,h=d.tag;if(!(d.mode&1)&&(h===0||h===11||h===15)){var f=d.alternate;f?(d.updateQueue=f.updateQueue,d.memoizedState=f.memoizedState,d.lanes=f.lanes):(d.updateQueue=null,d.memoizedState=null)}var w=Vl(a);if(w!==null){w.flags&=-257,Jl(w,a,i,o,t),w.mode&1&&Wl(o,u,t),t=w,l=u;var y=t.updateQueue;if(y===null){var b=new Set;b.add(l),t.updateQueue=b}else y.add(l);break e}else{if(!(t&1)){Wl(o,u,t),Mi();break e}l=Error(S(426))}}else if(te&&i.mode&1){var F=Vl(a);if(F!==null){!(F.flags&65536)&&(F.flags|=256),Jl(F,a,i,o,t),yi($n(l,i));break e}}o=l=$n(l,i),ge!==4&&(ge=2),ws===null?ws=[o]:ws.push(o),o=a;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var v=Ed(o,l,t);Ml(o,v);break e;case 1:i=l;var p=o.type,m=o.stateNode;if(!(o.flags&128)&&(typeof p.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Jt===null||!Jt.has(m)))){o.flags|=65536,t&=-t,o.lanes|=t;var x=Pd(o,i,t);Ml(o,x);break e}}o=o.return}while(o!==null)}Qd(n)}catch(C){t=C,pe===n&&n!==null&&(pe=n=n.return);continue}break}while(!0)}function Kd(){var e=Kr.current;return Kr.current=Gr,e===null?Gr:e}function Mi(){(ge===0||ge===3||ge===2)&&(ge=4),we===null||!(pn&268435455)&&!(fo&268435455)||Mt(we,be)}function Xr(e,t){var n=V;V|=2;var s=Kd();(we!==e||be!==t)&&(St=null,on(e,t));do try{Hf();break}catch(r){Gd(e,r)}while(!0);if(xi(),V=n,Kr.current=s,pe!==null)throw Error(S(261));return we=null,be=0,ge}function Hf(){for(;pe!==null;)qd(pe)}function Df(){for(;pe!==null&&!ih();)qd(pe)}function qd(e){var t=Zd(e.alternate,e,$e);e.memoizedProps=e.pendingProps,t===null?Qd(e):pe=t,Fi.current=null}function Qd(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Af(n,t),n!==null){n.flags&=32767,pe=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ge=6,pe=null;return}}else if(n=Rf(n,t,$e),n!==null){pe=n;return}if(t=t.sibling,t!==null){pe=t;return}pe=t=e}while(t!==null);ge===0&&(ge=5)}function tn(e,t,n){var s=J,r=et.transition;try{et.transition=null,J=1,Mf(e,t,n,s)}finally{et.transition=r,J=s}return null}function Mf(e,t,n,s){do Hn();while(zt!==null);if(V&6)throw Error(S(327));n=e.finishedWork;var r=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(S(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(vh(e,o),e===we&&(pe=we=null,be=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ur||(ur=!0,ep(Fr,function(){return Hn(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=et.transition,et.transition=null;var a=J;J=1;var i=V;V|=4,Fi.current=null,Pf(e,n),Vd(n,e),sf(Ca),Or=!!xa,Ca=xa=null,e.current=n,Ff(n),lh(),V=i,J=a,et.transition=o}else e.current=n;if(ur&&(ur=!1,zt=e,Qr=r),o=e.pendingLanes,o===0&&(Jt=null),dh(n.stateNode),Ue(e,de()),t!==null)for(s=e.onRecoverableError,n=0;n<t.length;n++)r=t[n],s(r.value,{componentStack:r.stack,digest:r.digest});if(qr)throw qr=!1,e=_a,_a=null,e;return Qr&1&&e.tag!==0&&Hn(),o=e.pendingLanes,o&1?e===$a?xs++:(xs=0,$a=e):xs=0,Zt(),null}function Hn(){if(zt!==null){var e=Eu(Qr),t=et.transition,n=J;try{if(et.transition=null,J=16>e?16:e,zt===null)var s=!1;else{if(e=zt,zt=null,Qr=0,V&6)throw Error(S(331));var r=V;for(V|=4,R=e.current;R!==null;){var o=R,a=o.child;if(R.flags&16){var i=o.deletions;if(i!==null){for(var l=0;l<i.length;l++){var u=i[l];for(R=u;R!==null;){var d=R;switch(d.tag){case 0:case 11:case 15:ys(8,d,o)}var h=d.child;if(h!==null)h.return=d,R=h;else for(;R!==null;){d=R;var f=d.sibling,w=d.return;if($d(d),d===u){R=null;break}if(f!==null){f.return=w,R=f;break}R=w}}}var y=o.alternate;if(y!==null){var b=y.child;if(b!==null){y.child=null;do{var F=b.sibling;b.sibling=null,b=F}while(b!==null)}}R=o}}if(o.subtreeFlags&2064&&a!==null)a.return=o,R=a;else e:for(;R!==null;){if(o=R,o.flags&2048)switch(o.tag){case 0:case 11:case 15:ys(9,o,o.return)}var v=o.sibling;if(v!==null){v.return=o.return,R=v;break e}R=o.return}}var p=e.current;for(R=p;R!==null;){a=R;var m=a.child;if(a.subtreeFlags&2064&&m!==null)m.return=a,R=m;else e:for(a=p;R!==null;){if(i=R,i.flags&2048)try{switch(i.tag){case 0:case 11:case 15:ho(9,i)}}catch(C){le(i,i.return,C)}if(i===a){R=null;break e}var x=i.sibling;if(x!==null){x.return=i.return,R=x;break e}R=i.return}}if(V=r,Zt(),xt&&typeof xt.onPostCommitFiberRoot=="function")try{xt.onPostCommitFiberRoot(ro,e)}catch{}s=!0}return s}finally{J=n,et.transition=t}}return!1}function oc(e,t,n){t=$n(n,t),t=Ed(e,t,1),e=Vt(e,t,1),t=Re(),e!==null&&($s(e,1,t),Ue(e,t))}function le(e,t,n){if(e.tag===3)oc(e,e,n);else for(;t!==null;){if(t.tag===3){oc(t,e,n);break}else if(t.tag===1){var s=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Jt===null||!Jt.has(s))){e=$n(n,e),e=Pd(t,e,1),t=Vt(t,e,1),e=Re(),t!==null&&($s(t,1,e),Ue(t,e));break}}t=t.return}}function Uf(e,t,n){var s=e.pingCache;s!==null&&s.delete(t),t=Re(),e.pingedLanes|=e.suspendedLanes&n,we===e&&(be&n)===n&&(ge===4||ge===3&&(be&130023424)===be&&500>de()-Oi?on(e,0):Ii|=n),Ue(e,t)}function Xd(e,t){t===0&&(e.mode&1?(t=er,er<<=1,!(er&130023424)&&(er=4194304)):t=1);var n=Re();e=At(e,t),e!==null&&($s(e,t,n),Ue(e,n))}function zf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Xd(e,n)}function _f(e,t){var n=0;switch(e.tag){case 13:var s=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:s=e.stateNode;break;default:throw Error(S(314))}s!==null&&s.delete(t),Xd(e,n)}var Zd;Zd=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||De.current)He=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return He=!1,Tf(e,t,n);He=!!(e.flags&131072)}else He=!1,te&&t.flags&1048576&&sd(t,$r,t.index);switch(t.lanes=0,t.tag){case 2:var s=t.type;Nr(e,t),e=t.pendingProps;var r=Mn(t,Le.current);On(t,n),r=Ti(null,t,s,e,r,n);var o=Ri();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Me(s)?(o=!0,zr(t)):o=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Si(t),r.updater=po,t.stateNode=r,r._reactInternals=t,Aa(t,s,e,n),t=Fa(null,t,s,!0,o,n)):(t.tag=0,te&&o&&gi(t),Te(null,t,r,n),t=t.child),t;case 16:s=t.elementType;e:{switch(Nr(e,t),e=t.pendingProps,r=s._init,s=r(s._payload),t.type=s,r=t.tag=Bf(s),e=at(s,e),r){case 0:t=Pa(null,t,s,e,n);break e;case 1:t=Kl(null,t,s,e,n);break e;case 11:t=Yl(null,t,s,e,n);break e;case 14:t=Gl(null,t,s,at(s.type,e),n);break e}throw Error(S(306,s,""))}return t;case 0:return s=t.type,r=t.pendingProps,r=t.elementType===s?r:at(s,r),Pa(e,t,s,r,n);case 1:return s=t.type,r=t.pendingProps,r=t.elementType===s?r:at(s,r),Kl(e,t,s,r,n);case 3:e:{if(Hd(t),e===null)throw Error(S(387));s=t.pendingProps,o=t.memoizedState,r=o.element,cd(e,t),Vr(t,s,null,n);var a=t.memoizedState;if(s=a.element,o.isDehydrated)if(o={element:s,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){r=$n(Error(S(423)),t),t=ql(e,t,s,n,r);break e}else if(s!==r){r=$n(Error(S(424)),t),t=ql(e,t,s,n,r);break e}else for(We=Wt(t.stateNode.containerInfo.firstChild),Ve=t,te=!0,lt=null,n=id(t,null,s,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Un(),s===r){t=Et(e,t,n);break e}Te(e,t,s,n)}t=t.child}return t;case 5:return ud(t),e===null&&La(t),s=t.type,r=t.pendingProps,o=e!==null?e.memoizedProps:null,a=r.children,ba(s,r)?a=null:o!==null&&ba(s,o)&&(t.flags|=32),Od(e,t),Te(e,t,a,n),t.child;case 6:return e===null&&La(t),null;case 13:return Dd(e,t,n);case 4:return ki(t,t.stateNode.containerInfo),s=t.pendingProps,e===null?t.child=zn(t,null,s,n):Te(e,t,s,n),t.child;case 11:return s=t.type,r=t.pendingProps,r=t.elementType===s?r:at(s,r),Yl(e,t,s,r,n);case 7:return Te(e,t,t.pendingProps,n),t.child;case 8:return Te(e,t,t.pendingProps.children,n),t.child;case 12:return Te(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(s=t.type._context,r=t.pendingProps,o=t.memoizedProps,a=r.value,Q(Br,s._currentValue),s._currentValue=a,o!==null)if(dt(o.value,a)){if(o.children===r.children&&!De.current){t=Et(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var i=o.dependencies;if(i!==null){a=o.child;for(var l=i.firstContext;l!==null;){if(l.context===s){if(o.tag===1){l=Lt(-1,n&-n),l.tag=2;var u=o.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Ta(o.return,n,t),i.lanes|=n;break}l=l.next}}else if(o.tag===10)a=o.type===t.type?null:o.child;else if(o.tag===18){if(a=o.return,a===null)throw Error(S(341));a.lanes|=n,i=a.alternate,i!==null&&(i.lanes|=n),Ta(a,n,t),a=o.sibling}else a=o.child;if(a!==null)a.return=o;else for(a=o;a!==null;){if(a===t){a=null;break}if(o=a.sibling,o!==null){o.return=a.return,a=o;break}a=a.return}o=a}Te(e,t,r.children,n),t=t.child}return t;case 9:return r=t.type,s=t.pendingProps.children,On(t,n),r=tt(r),s=s(r),t.flags|=1,Te(e,t,s,n),t.child;case 14:return s=t.type,r=at(s,t.pendingProps),r=at(s.type,r),Gl(e,t,s,r,n);case 15:return Fd(e,t,t.type,t.pendingProps,n);case 17:return s=t.type,r=t.pendingProps,r=t.elementType===s?r:at(s,r),Nr(e,t),t.tag=1,Me(s)?(e=!0,zr(t)):e=!1,On(t,n),Ad(t,s,r),Aa(t,s,r,n),Fa(null,t,s,!0,e,n);case 19:return Md(e,t,n);case 22:return Id(e,t,n)}throw Error(S(156,t.tag))};function ep(e,t){return Lu(e,t)}function $f(e,t,n,s){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ze(e,t,n,s){return new $f(e,t,n,s)}function Ui(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Bf(e){if(typeof e=="function")return Ui(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ri)return 11;if(e===oi)return 14}return 2}function Gt(e,t){var n=e.alternate;return n===null?(n=Ze(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Tr(e,t,n,s,r,o){var a=2;if(s=e,typeof e=="function")Ui(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case xn:return an(n.children,r,o,t);case si:a=8,r|=8;break;case ea:return e=Ze(12,n,t,r|2),e.elementType=ea,e.lanes=o,e;case ta:return e=Ze(13,n,t,r),e.elementType=ta,e.lanes=o,e;case na:return e=Ze(19,n,t,r),e.elementType=na,e.lanes=o,e;case uu:return mo(n,r,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case lu:a=10;break e;case cu:a=9;break e;case ri:a=11;break e;case oi:a=14;break e;case Ot:a=16,s=null;break e}throw Error(S(130,e==null?e:typeof e,""))}return t=Ze(a,n,t,r),t.elementType=e,t.type=s,t.lanes=o,t}function an(e,t,n,s){return e=Ze(7,e,s,t),e.lanes=n,e}function mo(e,t,n,s){return e=Ze(22,e,s,t),e.elementType=uu,e.lanes=n,e.stateNode={isHidden:!1},e}function Ko(e,t,n){return e=Ze(6,e,null,t),e.lanes=n,e}function qo(e,t,n){return t=Ze(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Wf(e,t,n,s,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ao(0),this.expirationTimes=Ao(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ao(0),this.identifierPrefix=s,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function zi(e,t,n,s,r,o,a,i,l){return e=new Wf(e,t,n,i,l),t===1?(t=1,o===!0&&(t|=8)):t=0,o=Ze(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:s,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Si(o),e}function Vf(e,t,n){var s=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:wn,key:s==null?null:""+s,children:e,containerInfo:t,implementation:n}}function tp(e){if(!e)return qt;e=e._reactInternals;e:{if(mn(e)!==e||e.tag!==1)throw Error(S(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Me(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(S(171))}if(e.tag===1){var n=e.type;if(Me(n))return td(e,n,t)}return t}function np(e,t,n,s,r,o,a,i,l){return e=zi(n,s,!0,e,r,o,a,i,l),e.context=tp(null),n=e.current,s=Re(),r=Yt(n),o=Lt(s,r),o.callback=t??null,Vt(n,o,r),e.current.lanes=r,$s(e,r,s),Ue(e,s),e}function go(e,t,n,s){var r=t.current,o=Re(),a=Yt(r);return n=tp(n),t.context===null?t.context=n:t.pendingContext=n,t=Lt(o,a),t.payload={element:e},s=s===void 0?null:s,s!==null&&(t.callback=s),e=Vt(r,t,a),e!==null&&(ut(e,r,a,o),br(e,r,a)),a}function Zr(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function ac(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function _i(e,t){ac(e,t),(e=e.alternate)&&ac(e,t)}function Jf(){return null}var sp=typeof reportError=="function"?reportError:function(e){console.error(e)};function $i(e){this._internalRoot=e}vo.prototype.render=$i.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(S(409));go(e,t,null,null)};vo.prototype.unmount=$i.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;hn(function(){go(null,e,null,null)}),t[Rt]=null}};function vo(e){this._internalRoot=e}vo.prototype.unstable_scheduleHydration=function(e){if(e){var t=Iu();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Dt.length&&t!==0&&t<Dt[n].priority;n++);Dt.splice(n,0,e),n===0&&Hu(e)}};function Bi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function yo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ic(){}function Yf(e,t,n,s,r){if(r){if(typeof s=="function"){var o=s;s=function(){var u=Zr(a);o.call(u)}}var a=np(t,s,e,0,null,!1,!1,"",ic);return e._reactRootContainer=a,e[Rt]=a.current,Es(e.nodeType===8?e.parentNode:e),hn(),a}for(;r=e.lastChild;)e.removeChild(r);if(typeof s=="function"){var i=s;s=function(){var u=Zr(l);i.call(u)}}var l=zi(e,0,!1,null,null,!1,!1,"",ic);return e._reactRootContainer=l,e[Rt]=l.current,Es(e.nodeType===8?e.parentNode:e),hn(function(){go(t,l,n,s)}),l}function wo(e,t,n,s,r){var o=n._reactRootContainer;if(o){var a=o;if(typeof r=="function"){var i=r;r=function(){var l=Zr(a);i.call(l)}}go(t,a,e,r)}else a=Yf(n,t,e,r,s);return Zr(a)}Pu=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=cs(t.pendingLanes);n!==0&&(li(t,n|1),Ue(t,de()),!(V&6)&&(Bn=de()+500,Zt()))}break;case 13:hn(function(){var s=At(e,1);if(s!==null){var r=Re();ut(s,e,1,r)}}),_i(e,1)}};ci=function(e){if(e.tag===13){var t=At(e,134217728);if(t!==null){var n=Re();ut(t,e,134217728,n)}_i(e,134217728)}};Fu=function(e){if(e.tag===13){var t=Yt(e),n=At(e,t);if(n!==null){var s=Re();ut(n,e,t,s)}_i(e,t)}};Iu=function(){return J};Ou=function(e,t){var n=J;try{return J=e,t()}finally{J=n}};pa=function(e,t,n){switch(t){case"input":if(oa(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var s=n[t];if(s!==e&&s.form===e.form){var r=lo(s);if(!r)throw Error(S(90));pu(s),oa(s,r)}}}break;case"textarea":fu(e,n);break;case"select":t=n.value,t!=null&&En(e,!!n.multiple,t,!1)}};Cu=Hi;bu=hn;var Gf={usingClientEntryPoint:!1,Events:[Ws,kn,lo,wu,xu,Hi]},os={findFiberByHostInstance:nn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Kf={bundleType:os.bundleType,version:os.version,rendererPackageName:os.rendererPackageName,rendererConfig:os.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Pt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Nu(e),e===null?null:e.stateNode},findFiberByHostInstance:os.findFiberByHostInstance||Jf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var dr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!dr.isDisabled&&dr.supportsFiber)try{ro=dr.inject(Kf),xt=dr}catch{}}Ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Gf;Ye.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Bi(t))throw Error(S(200));return Vf(e,t,null,n)};Ye.createRoot=function(e,t){if(!Bi(e))throw Error(S(299));var n=!1,s="",r=sp;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=zi(e,1,!1,null,null,n,!1,s,r),e[Rt]=t.current,Es(e.nodeType===8?e.parentNode:e),new $i(t)};Ye.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(S(188)):(e=Object.keys(e).join(","),Error(S(268,e)));return e=Nu(t),e=e===null?null:e.stateNode,e};Ye.flushSync=function(e){return hn(e)};Ye.hydrate=function(e,t,n){if(!yo(t))throw Error(S(200));return wo(null,e,t,!0,n)};Ye.hydrateRoot=function(e,t,n){if(!Bi(e))throw Error(S(405));var s=n!=null&&n.hydratedSources||null,r=!1,o="",a=sp;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),t=np(t,null,e,1,n??null,r,!1,o,a),e[Rt]=t.current,Es(e),s)for(e=0;e<s.length;e++)n=s[e],r=n._getVersion,r=r(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,r]:t.mutableSourceEagerHydrationData.push(n,r);return new vo(t)};Ye.render=function(e,t,n){if(!yo(t))throw Error(S(200));return wo(null,e,t,!1,n)};Ye.unmountComponentAtNode=function(e){if(!yo(e))throw Error(S(40));return e._reactRootContainer?(hn(function(){wo(null,null,e,!1,function(){e._reactRootContainer=null,e[Rt]=null})}),!0):!1};Ye.unstable_batchedUpdates=Hi;Ye.unstable_renderSubtreeIntoContainer=function(e,t,n,s){if(!yo(n))throw Error(S(200));if(e==null||e._reactInternals===void 0)throw Error(S(38));return wo(e,t,n,!1,s)};Ye.version="18.3.1-next-f1338f8080-20240426";function rp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(rp)}catch(e){console.error(e)}}rp(),ru.exports=Ye;var qf=ru.exports,op,lc=qf;op=lc.createRoot,lc.hydrateRoot;const O=e=>typeof e=="string",as=()=>{let e,t;const n=new Promise((s,r)=>{e=s,t=r});return n.resolve=e,n.reject=t,n},ds=e=>e==null?"":String(e),Qf=e=>O(e)&&/^[A-Za-z0-9_@.-]{1,128}$/.test(e)&&!e.includes("..")&&!["__proto__","constructor","prototype"].includes(e),Va=e=>{var t;return(e==null?void 0:e.callbackApi)??((t=e==null?void 0:e.constructor)==null?void 0:t.callbackApi)},Xf=(e,t,n)=>{e.forEach(s=>{t[s]&&(n[s]=t[s])})},Zf=/###/g,cc=e=>e&&e.includes("###")?e.replace(Zf,"."):e,uc=e=>!e||typeof e!="object"&&typeof e!="function",Cs=(e,t,n)=>{const s=O(t)?t.split("."):t;let r=0;for(;r<s.length-1;){if(uc(e))return{};const o=cc(s[r]);!e[o]&&n&&(e[o]=new n),Object.prototype.hasOwnProperty.call(e,o)?e=e[o]:e={},++r}return uc(e)?{}:{obj:e,k:cc(s[r])}},dc=(e,t,n)=>{const{obj:s,k:r}=Cs(e,t,Object);if(s!==void 0&&!(Array.isArray(s)&&r==="length")||t.length===1){s[r]=n;return}let o=t[t.length-1],a=t.slice(0,t.length-1),i=Cs(e,a,Object);for(;i.obj===void 0&&a.length;)o=`${a[a.length-1]}.${o}`,a=a.slice(0,a.length-1),i=Cs(e,a,Object),i!=null&&i.obj&&typeof i.obj[`${i.k}.${o}`]<"u"&&(i.obj=void 0);i.obj[`${i.k}.${o}`]=n},em=(e,t,n,s)=>{const{obj:r,k:o}=Cs(e,t,Object);(!Object.prototype.hasOwnProperty.call(r,o)||!r[o])&&(r[o]=[]),r[o].push(n)},eo=(e,t)=>{const{obj:n,k:s}=Cs(e,t);if(n&&Object.prototype.hasOwnProperty.call(n,s))return n[s]},tm=(e,t,n)=>{const s=eo(e,n);return s!==void 0?s:eo(t,n)},pc=e=>e===null||typeof e!="object"||e instanceof String,ap=(e,t,n)=>{for(const s in t)s!=="__proto__"&&s!=="constructor"&&(Object.prototype.hasOwnProperty.call(e,s)?pc(e[s])||pc(t[s])?n&&(e[s]=t[s]):ap(e[s],t[s],n):e[s]=t[s]);return e},It=e=>e.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,"\\$&"),nm={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},sm=e=>O(e)?e.replace(/[&<>"']/g,t=>nm[t]):e;class rm{constructor(t){this.capacity=t,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(t){const n=this.regExpMap.get(t);if(n!==void 0)return n;const s=new RegExp(t);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(t,s),this.regExpQueue.push(t),s}}const om=[" ",",","?","!",";"],am=new rm(20),im=(e,t,n)=>{t=t||"",n=n||"";const s=om.filter(a=>!t.includes(a)&&!n.includes(a));if(s.length===0)return!0;const r=am.getRegExp(`(${s.map(a=>a==="?"?"\\?":a).join("|")})`);let o=!r.test(e);if(!o){const a=e.indexOf(n);a>0&&!r.test(e.substring(0,a))&&(o=!0)}return o},Ja=(e,t,n=".")=>{if(!e)return;if(e[t]||!n)return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0;const s=t.split(n);let r=e;for(let o=0;o<s.length;){if(!r||typeof r!="object")return;let a,i="";for(let l=o;l<s.length;++l)if(l!==o&&(i+=n),i+=s[l],a=r[i],(typeof a=="function"||i==="__proto__")&&!Object.prototype.hasOwnProperty.call(r,i)&&(a=void 0),a!==void 0){if(["string","number","boolean"].includes(typeof a)&&l<s.length-1)continue;o+=l-o+1;break}r=a}return r},Wn=e=>e==null?void 0:e.replace(/_/g,"-"),lm={type:"logger",log(e){this.output("log",e)},warn(e){this.output("warn",e)},error(e){this.output("error",e)},output(e,t){var n,s;(s=(n=console==null?void 0:console[e])==null?void 0:n.apply)==null||s.call(n,console,t)}};class zs{constructor(t,n={}){this.init(t,n)}init(t,n={}){this.prefix=n.prefix||"i18next:",this.logger=t||lm,this.options=n,this.debug=n.debug,this.seen=new Set}log(...t){return this.forward(t,"log","",!0)}warn(...t){return this.forward(t,"warn","",!0)}error(...t){return this.forward(t,"error","")}deprecate(...t){return this.forward(t,"warn","WARNING DEPRECATED: ",!0)}once(t,n,...s){return!this.debug||this.seen.has(t)||this.seen.size>=1e3?null:(this.seen.add(t),this[n](...s))}forward(t,n,s,r){return r&&!this.debug?null:(t=t.map(o=>O(o)?o.replace(/[\r\n\x00-\x1F\x7F]/g," "):o),O(t[0])&&(t[0]=`${s}${this.prefix} ${t[0]}`),this.logger[n](t))}create(t){return new zs(this.logger,{prefix:`${this.prefix}:${t}:`,...this.options})}clone(t){return t=t||this.options,t.prefix=t.prefix||this.prefix,new zs(this.logger,t)}}var gn=new zs;const hc=new WeakSet;class xo{constructor(){this.observers={}}on(t,n){return t.split(" ").forEach(s=>{this.observers[s]||(this.observers[s]=new Map);const r=this.observers[s].get(n)||0;this.observers[s].set(n,r+1)}),this}off(t,n){(typeof t=="string"?t.split(" "):[t]).forEach(s=>{if(this.observers[s]){if(!n){delete this.observers[s];return}this.observers[s].delete(n),hc.has(n)&&this.observers[s].forEach((r,o)=>{o.listener===n&&this.observers[s].delete(o)})}})}once(t,n){const s=(...r)=>{this.off(t,s),n(...r)};return s.listener=n,hc.add(n),this.on(t,s),this}emit(t,...n){this.observers[t]&&Array.from(this.observers[t].entries()).forEach(([r,o])=>{for(let a=0;a<o;a++)r(...n)}),this.observers["*"]&&Array.from(this.observers["*"].entries()).forEach(([r,o])=>{for(let a=0;a<o;a++)r(t,...n)})}}const fc=new WeakSet,Qo=(e,...t)=>{if(t.some(n=>!O(n)))throw new TypeError(`${e}: pass language, namespace${e==="addResource"?" and key":""} as separate strings; the dotted form ('en.translation.key') was removed in i18next v27`)};class mc extends xo{constructor(t,n={ns:["translation"],defaultNS:"translation"},s=gn){super(),this.data=t||{},this.options=n,this.logger=s.create("resourceStore"),this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(t){this.options.ns.includes(t)||this.options.ns.push(t)}removeNamespaces(t){const n=this.options.ns.indexOf(t);n>-1&&this.options.ns.splice(n,1)}getResource(t,n,s,r={}){var u,d;const o=r.keySeparator!==void 0?r.keySeparator:this.options.keySeparator,a=r.ignoreJSONStructure!==void 0?r.ignoreJSONStructure:this.options.ignoreJSONStructure,i=[t,n];s&&(Array.isArray(s)?i.push(...s):O(s)&&o?i.push(...s.split(o)):i.push(s));const l=eo(this.data,i);return l!=null||!a||!O(s)?l:Ja((d=(u=this.data)==null?void 0:u[t])==null?void 0:d[n],s,o)}addResource(t,n,s,r,o={silent:!1}){Qo("addResource",t,n,s);const a=o.keySeparator!==void 0?o.keySeparator:this.options.keySeparator;let i=[t,n];s&&(i=i.concat(a?s.split(a):s)),this.addNamespaces(n),dc(this.data,i,r),o.silent||this.emit("added",t,n,s,r)}addResources(t,n,s,r={silent:!1}){Qo("addResources",t,n),Object.keys(s||{}).forEach(o=>{o==="__proto__"||o==="constructor"||this.addResource(t,n,o,s[o],{silent:!0})}),r.silent||this.emit("added",t,n,s)}addResourceBundle(t,n,s,r,o,a={silent:!1,skipCopy:!1}){Qo("addResourceBundle",t,n);const i=[t,n];this.addNamespaces(n);let l=eo(this.data,i)||{};a.skipCopy||(s=JSON.parse(JSON.stringify(s))),r?ap(l,s,o):l={...l,...s},dc(this.data,i,l),a.silent||this.emit("added",t,n,s)}removeResourceBundle(t,n){this.hasResourceBundle(t,n)&&delete this.data[t][n],this.removeNamespaces(n),this.emit("removed",t,n)}hasResourceBundle(t,n){return this.getResource(t,n)!==void 0}getResourceBundle(t,n){return n||(n=this.options.defaultNS),this.getResource(t,n)}getDataByLanguage(t){return this.data[t]}hasLanguageSomeTranslations(t){const n=this.getDataByLanguage(t);return!!(n&&Object.keys(n)||[]).find(r=>{const o=n[r];return fc.has(o)?!0:!o||Object.keys(o).length===0?!1:(typeof o=="object"&&fc.add(o),!0)})}toJSON(){return this.data}}const ip=Symbol("i18next/PATH_KEY");function cm(){const e=[],t=Object.create(null);let n;return t.get=(s,r)=>{var o;return(o=n==null?void 0:n.revoke)==null||o.call(n),r===ip?e:(e.push(r),n=Proxy.revocable(s,t),n.proxy)},Proxy.revocable(Object.create(null),t).proxy}function ln(e,t){const{[ip]:n}=e(cm()),s=(t==null?void 0:t.keySeparator)||".",r=(t==null?void 0:t.nsSeparator)??":",o=(t==null?void 0:t.enableSelector)==="strict";if(n.length>1&&r){const a=t==null?void 0:t.ns,i=o?Array.isArray(a)?a:a?[a]:null:Array.isArray(a)?a:null;if(i&&(o?i:i.length>1?i.slice(1):[]).includes(n[0]))return`${n[0]}${r}${n.slice(1).join(s)}`}return n.join(s)}const gc=e=>e===0||typeof e=="bigint"&&!e,pr=e=>!O(e)&&typeof e!="boolean"&&typeof e!="number";class to extends xo{constructor(t,n={}){super(),Xf(["resourceStore","languageUtils","pluralResolver","interpolator","backendConnector","i18nFormat","utils","postProcessors"],t,this),this.options=n,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.logger=(t.logger||gn).create("translator"),this.checkedLoadedFor={}}changeLanguage(t){t&&(this.language=t)}exists(t,n={interpolation:{}}){const s={...n};if(t==null)return!1;const r=this.resolve(t,s);if((r==null?void 0:r.res)===void 0)return!1;const o=pr(r.res);return!(s.returnObjects===!1&&o)}extractFromKey(t,n){let s=n.nsSeparator!==void 0?n.nsSeparator:this.options.nsSeparator;s===void 0&&(s=":");const r=n.keySeparator!==void 0?n.keySeparator:this.options.keySeparator;let o=n.ns||this.options.defaultNS||[];const a=s&&t.includes(s),i=a&&!this.options.userDefinedKeySeparator&&!n.keySeparator&&!this.options.userDefinedNsSeparator&&!n.nsSeparator&&!im(t,s,r);if(a&&!i){const l=t.match(this.interpolator.nestingRegexp);if(l&&l.length>0)return{key:t,namespaces:O(o)?[o]:o};const u=t.split(s);(s!==r||s===r&&this.options.ns.includes(u[0]))&&(o=u.shift()),t=u.join(r===!1?s:r)}return{key:t,namespaces:O(o)?[o]:o}}translate(t,n,s){let r=typeof n=="object"?{...n}:n;if(typeof r!="object"&&this.options.overloadTranslationOptionHandler&&(r=this.options.overloadTranslationOptionHandler(arguments)),typeof r=="object"&&(r={...r}),r||(r={}),t==null)return"";typeof t=="function"&&(t=ln(t,{...this.options,...r})),Array.isArray(t)||(t=[String(t)]),t=t.map(N=>typeof N=="function"?ln(N,{...this.options,...r}):String(N));const o=r.returnDetails!==void 0?r.returnDetails:this.options.returnDetails,a=r.keySeparator!==void 0?r.keySeparator:this.options.keySeparator,{key:i,namespaces:l}=this.extractFromKey(t[t.length-1],r),u=l[l.length-1];let d=r.nsSeparator!==void 0?r.nsSeparator:this.options.nsSeparator;d===void 0&&(d=":");const h=r.lng||this.language,f=r.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if((h==null?void 0:h.toLowerCase())==="cimode")return f?o?{res:`${u}${d}${i}`,usedKey:i,exactUsedKey:i,usedLng:h,usedNS:u,usedParams:this.getUsedParamsDetails(r)}:`${u}${d}${i}`:o?{res:i,usedKey:i,exactUsedKey:i,usedLng:h,usedNS:u,usedParams:this.getUsedParamsDetails(r)}:i;const w=this.resolve(t,r);let y=w==null?void 0:w.res;const b=(w==null?void 0:w.usedKey)||i,F=(w==null?void 0:w.exactUsedKey)||i,v=["[object Number]","[object Function]","[object RegExp]"],p=r.joinArrays!==void 0?r.joinArrays:this.options.joinArrays,m=!this.i18nFormat||this.i18nFormat.handleAsObject,x=r.count!==void 0&&!O(r.count),C=to.hasDefaultValue(r),j=x?this.pluralResolver.getSuffix(h,r.count,r):"",k=r.ordinal&&x?this.pluralResolver.getSuffix(h,r.count,{ordinal:!1}):"",T=x&&!r.ordinal&&gc(r.count),I=this.options.pluralSeparator,P=r.defaultValue??(x?r[`defaultValue${r.ordinal?`${I}ordinal${I}`:I}other`]:void 0),ne=r[`defaultValue${j}`]??r[`defaultValue${k}`]??P,ee=(T?r[`defaultValue${I}zero`]:void 0)??ne;let U=y;m&&!y&&C&&(U=ee);const ce=pr(U),Y=Object.prototype.toString.apply(U),ae=m&&U&&ce&&!v.includes(Y)&&!(O(p)&&Array.isArray(U)),G=ae&&!r.returnObjects&&!this.options.returnObjects;if(G&&this.options.returnedObjectHandler){const N=this.options.returnedObjectHandler(b,U,{...r,ns:l});return o?(w.res=N,w.usedParams=this.getUsedParamsDetails(r),w):N}if(G&&this.logger.warn("accessing an object - but returnObjects options is not enabled!"),ae&&!G){if(a){const N=Array.isArray(U),A=N?[]:{},D=N?F:b;for(const _ in U)if(Object.prototype.hasOwnProperty.call(U,_)){const $=`${D}${a}${_}`;C&&!y?A[_]=this.translate($,{...r,defaultValue:pr(ee)?ee[_]:void 0,joinArrays:!1,ns:l}):A[_]=this.translate($,{...r,joinArrays:!1,ns:l}),A[_]===$&&(A[_]=U[_])}y=A}}else if(m&&O(p)&&Array.isArray(y))y=y.join(p),y&&(y=this.extendTranslation(y,t,r,w,s));else{let N=!1,A=!1;G&&(y=void 0),!this.isValidLookup(y)&&C&&!(G&&pr(ee))&&(N=!0,y=ee),!this.isValidLookup(y)&&!(N&&y==="")&&(A=!0,y=i);const _=(r.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&A?void 0:y,$=C&&ee!==y&&this.options.updateMissing;if(!G&&(A||N||$)){if(this.logger.log($?"updateKey":"missingKey",h,u,x&&!$?`${i}${this.pluralResolver.getSuffix(h,r.count,r)}`:i,$?ee:y),a&&this.logger.debug){const q=this.resolve(i,{...r,keySeparator:!1});q&&q.res&&this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")}let xe=[];const Fe=this.languageUtils.getFallbackCodes(this.options.fallbackLng,r.lng||this.language);if(this.options.saveMissingTo==="fallback"&&Fe&&Fe[0])for(let q=0;q<Fe.length;q++)xe.push(Fe[q]);else this.options.saveMissingTo==="all"?xe=this.languageUtils.toResolveHierarchy(r.lng||this.language):xe.push(r.lng||this.language);const st=(q,he,pt)=>{var Kn,ft;const ht=C&&pt!==y?pt:_;this.options.missingKeyHandler?this.options.missingKeyHandler(q,u,he,ht,$,r):(Kn=this.backendConnector)!=null&&Kn.saveMissing&&this.backendConnector.saveMissing(q,u,he,ht,$,r,void 0,(ft=this.utils)==null?void 0:ft.hasLoadedNamespace),this.emit("missingKey",q,u,he,y)};this.options.saveMissing&&(this.options.saveMissingPlurals&&x?xe.forEach(q=>{const he=this.pluralResolver.getSuffixes(q,r),pt=r[`defaultValue${I}zero`];T&&pt!==void 0&&pt!==null&&!he.includes(`${I}zero`)&&he.push(`${I}zero`),he.forEach(ht=>{st([q],i+ht,r[`defaultValue${ht}`]??(ht===j?ne:P)??ee)})}):st(xe,i,ee))}y=this.extendTranslation(y,t,r,w,s),A&&y===i&&this.options.appendNamespaceToMissingKey&&(y=`${u}${d}${i}`),(A||N)&&this.options.parseMissingKeyHandler&&(y=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${u}${d}${i}`:i,N?y:void 0,r))}return o?(w.res=y,w.usedParams=this.getUsedParamsDetails(r),w):y}extendTranslation(t,n,s,r,o){var l,u,d;if((l=this.i18nFormat)!=null&&l.parse)t=this.i18nFormat.parse(t,{...this.options.interpolation.defaultVariables,...s},s.lng||this.language||r.usedLng,r.usedNS,r.usedKey,{resolved:r});else if(!s.skipInterpolation){s.interpolation&&this.interpolator.init({...s,interpolation:{...this.options.interpolation,...s.interpolation}});const h=O(t)&&(((u=s==null?void 0:s.interpolation)==null?void 0:u.skipOnVariables)!==void 0?s.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables);let f;if(h){const y=t.includes(this.interpolator.nestingPrefixText)?t.match(this.interpolator.nestingRegexp):null;f=y&&y.length}let w=s.replace&&!O(s.replace)?s.replace:s;if(this.options.interpolation.defaultVariables&&(w={...this.options.interpolation.defaultVariables,...w}),t=this.interpolator.interpolate(t,w,s.lng||this.language||r.usedLng,s),h){const y=t.includes(this.interpolator.nestingPrefixText)?t.match(this.interpolator.nestingRegexp):null,b=y&&y.length;f<b&&(s.nest=!1)}!s.lng&&r&&r.res&&(s.lng=this.language||r.usedLng),s.nest!==!1&&(t=this.interpolator.nest(t,(...y)=>(o==null?void 0:o[0])===y[0]&&!s.context?(this.logger.warn(`It seems you are nesting recursively key: ${y[0]} in key: ${n[0]}`),null):this.translate(...y,n),s)),s.interpolation&&this.interpolator.reset()}const a=s.postProcess||this.options.postProcess,i=O(a)?[a]:a;if(t!=null&&(i!=null&&i.length)&&s.applyPostProcessor!==!1){const h=(d=this.options)!=null&&d.postProcessPassResolved?{i18nResolved:{...r,usedParams:this.getUsedParamsDetails(s)},...s}:s;i.forEach(f=>{var y;const w=(y=this.postProcessors)==null?void 0:y[f];if(!w){this.logger.once(`postProcess:${f}`,"warn",`postProcess: '${f}' is not registered on this i18next instance; call use() with it on this instance`);return}t=w.process(t,n,h,this)??t})}return t}resolve(t,n={}){let s,r,o,a,i;return O(t)&&(t=[t]),Array.isArray(t)&&(t=t.map(l=>typeof l=="function"?ln(l,{...this.options,...n}):l)),t.forEach(l=>{if(this.isValidLookup(s))return;const u=this.extractFromKey(l,n),d=u.key;r=d;let h=u.namespaces;this.options.fallbackNS&&(h=h.concat(this.options.fallbackNS));const f=n.count!==void 0&&!O(n.count),w=f&&!n.ordinal&&gc(n.count),y=n.context!==void 0&&(O(n.context)||typeof n.context=="number")&&n.context!=="",b=n.lngs?n.lngs:this.languageUtils.toResolveHierarchy(n.lng||this.language,n.fallbackLng);h.forEach(F=>{var v,p;this.isValidLookup(s)||(i=F,!this.checkedLoadedFor[`${b[0]}-${F}`]&&((v=this.utils)!=null&&v.hasLoadedNamespace)&&!((p=this.utils)!=null&&p.hasLoadedNamespace(i))&&(this.checkedLoadedFor[`${b[0]}-${F}`]=!0,this.logger.warn(`key "${r}" for languages "${b.join(", ")}" won't get resolved as namespace "${i}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),b.forEach(m=>{var j;if(this.isValidLookup(s))return;a=m;const x=[d];if((j=this.i18nFormat)!=null&&j.addLookupKeys)this.i18nFormat.addLookupKeys(x,d,m,F,n);else{let k;f&&(k=this.pluralResolver.getSuffix(m,n.count,n));const T=`${this.options.pluralSeparator}zero`,I=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(f&&(n.ordinal&&k.startsWith(I)&&x.push(d+k.replace(I,this.options.pluralSeparator)),x.push(d+k),w&&x.push(d+T)),y){const P=`${d}${this.options.contextSeparator||"_"}${n.context}`;x.push(P),f&&(n.ordinal&&k.startsWith(I)&&x.push(P+k.replace(I,this.options.pluralSeparator)),x.push(P+k),w&&x.push(P+T))}if(f){const P=`${n.ordinal?I:this.options.pluralSeparator}other`;k!==P&&(y&&x.unshift(`${d}${this.options.contextSeparator||"_"}${n.context}${P}`),x.unshift(d+P))}}let C;for(;C=x.pop();)this.isValidLookup(s)||(o=C,s=this.getResource(m,F,C,n))}))})}),{res:s,usedKey:r,exactUsedKey:o,usedLng:a,usedNS:i}}isValidLookup(t){return t!==void 0&&!(!this.options.returnNull&&t===null)&&!(!this.options.returnEmptyString&&t==="")}getResource(t,n,s,r={}){var o;return(o=this.i18nFormat)!=null&&o.getResource?this.i18nFormat.getResource(t,n,s,r):this.resourceStore.getResource(t,n,s,r)}getUsedParamsDetails(t={}){const n=["defaultValue","ordinal","context","replace","lng","lngs","fallbackLng","ns","keySeparator","nsSeparator","returnObjects","returnDetails","joinArrays","postProcess","interpolation"],s=t.replace&&!O(t.replace);let r=s?t.replace:t;if(s&&typeof t.count<"u"&&(r={...r,count:t.count}),this.options.interpolation.defaultVariables&&(r={...this.options.interpolation.defaultVariables,...r}),!s){r={...r};for(const o of n)delete r[o]}return r}static hasDefaultValue(t){const n="defaultValue";for(const s in t)if(Object.prototype.hasOwnProperty.call(t,s)&&s.startsWith(n)&&t[s]!==void 0)return!0;return!1}}class vc{constructor(t,n=gn){this.options=t,this.supportedLngs=this.options.supportedLngs||!1,this.logger=n.create("languageUtils"),this.resolveHierarchyCache={},this.formattedCodes=new Map}clearCache(){this.resolveHierarchyCache={},this.formattedCodes.clear()}getScriptPartFromCode(t){if(t=Wn(t),!t||!t.includes("-"))return null;const n=t.split("-");return n.length===2||(n.pop(),n[n.length-1].toLowerCase()==="x")?null:this.formatLanguageCode(n.join("-"))}getLanguagePartFromCode(t){if(t=Wn(t),!t)return t;if(!t.includes("-"))return this.formatLanguageCode(t);const n=t.split("-");return this.formatLanguageCode(n[0])}formatLanguageCode(t){if(!O(t))return t;let n=this.formattedCodes.get(t);return n!==void 0||(n=this.formatUncached(t),this.formattedCodes.size>=1e3&&this.formattedCodes.clear(),this.formattedCodes.set(t,n)),n}formatUncached(t){const n=t.includes("-");if(n||this.options.cleanCode!==!1){let s;try{s=Intl.getCanonicalLocales(t)[0]}catch{}if(s&&(n||s.toLowerCase()===t.toLowerCase()))return this.options.lowerCaseLng?s.toLowerCase():s;if(s)return t.toLowerCase()}return this.options.lowerCaseLng||this.options.cleanCode&&!n?t.toLowerCase():t}isSupportedCode(t){if((this.options.load==="languageOnly"||this.options.nonExplicitSupportedLngs)&&(t=this.getLanguagePartFromCode(t)),!this.supportedLngs||!this.supportedLngs.length)return!0;if(!Array.isArray(this.supportedLngs))return this.supportedLngs.includes(t);const n=this.formatLanguageCode(t);return this.supportedLngs.some(s=>this.formatLanguageCode(s)===n)}getBestMatchFromCodes(t){if(!t)return null;let n;return t.forEach(s=>{if(n)return;const r=this.formatLanguageCode(s);(!this.options.supportedLngs||this.isSupportedCode(r))&&(n=r)}),!n&&this.options.supportedLngs&&t.forEach(s=>{if(n)return;const r=this.getScriptPartFromCode(s);if(this.isSupportedCode(r))return n=r;const o=this.getLanguagePartFromCode(s);if(this.isSupportedCode(o))return n=o;n=this.options.supportedLngs.map(a=>this.formatLanguageCode(a)).find(a=>a===o?!0:!a.includes("-")&&!o.includes("-")?!1:!!(a.includes("-")&&!o.includes("-")&&a.slice(0,a.indexOf("-"))===o))}),n||(n=this.getFallbackCodes(this.options.fallbackLng)[0]),n}getFallbackCodes(t,n){if(!t)return[];if(typeof t=="function"&&(t=t(n)),O(t)&&(t=[t]),Array.isArray(t))return t;const s=o=>Object.prototype.hasOwnProperty.call(t,o)?t[o]:void 0;if(!n)return s("default")||[];let r=s(n);return r||(r=s(this.getScriptPartFromCode(n))),r||(r=s(this.formatLanguageCode(n))),r||(r=s(this.getLanguagePartFromCode(n))),r||(r=s("default")),r||[]}toResolveHierarchy(t,n){const s=this.options.fallbackLng,r=Array.isArray(s)?s.join("|"):s;r!==this._cachedFallbackLng&&(this.resolveHierarchyCache={},this._cachedFallbackLng=r);const o=n===void 0||n===!1||O(n),a=n===void 0&&typeof this.options.fallbackLng=="function",i=O(t)&&o&&!a;let l=null;if(i){let f;n===void 0?f="undefined":n===!1?f="boolean:false":f=`string:${n}`,l=`${t.length}:${t}|${f}`}if(l!==null){const f=this.resolveHierarchyCache[l];if(f!==void 0)return f.slice()}const u=this.getFallbackCodes((n===!1?[]:n)||this.options.fallbackLng||[],t),d=[],h=f=>{f&&(this.isSupportedCode(f)?d.push(f):this.logger.warn(`rejecting language code not found in supportedLngs: ${f}`))};return O(t)&&(t.includes("-")||t.includes("_"))?(this.options.load!=="languageOnly"&&h(this.formatLanguageCode(t)),this.options.load!=="languageOnly"&&this.options.load!=="currentOnly"&&h(this.getScriptPartFromCode(t)),this.options.load!=="currentOnly"&&h(this.getLanguagePartFromCode(t))):O(t)&&h(this.formatLanguageCode(t)),u.forEach(f=>{const w=this.formatLanguageCode(f);d.includes(w)||h(w)}),l!==null?(Object.keys(this.resolveHierarchyCache).length>=1e3&&(this.resolveHierarchyCache={}),this.resolveHierarchyCache[l]=d,d.slice()):d}}const yc={zero:0,one:1,two:2,few:3,many:4,other:5},wc={select:e=>e===1?"one":"other",resolvedOptions:()=>({pluralCategories:["one","other"]})};class um{constructor(t,n={},s=gn){this.languageUtils=t,this.options=n,this.logger=s.create("pluralResolver"),this.pluralRulesCache={}}clearCache(){this.pluralRulesCache={}}getRule(t,n={}){const s=Wn(t==="dev"?"en":t),r=n.ordinal?"ordinal":"cardinal",o=JSON.stringify({cleanedCode:s,type:r});if(o in this.pluralRulesCache)return this.pluralRulesCache[o];let a;try{a=new Intl.PluralRules(s,{type:r})}catch{if(typeof Intl>"u")return this.logger.error("No Intl support, please use an Intl polyfill!"),wc;if(!t.match(/-|_/))return wc;const l=this.languageUtils.getLanguagePartFromCode(t);a=this.getRule(l,n)}return Object.keys(this.pluralRulesCache).length>=1e3&&(this.pluralRulesCache={}),this.pluralRulesCache[o]=a,a}needsPlural(t,n={}){let s=this.getRule(t,n);return s||(s=this.getRule("dev",n)),(s==null?void 0:s.resolvedOptions().pluralCategories.length)>1}getPluralFormsOfKey(t,n,s={}){return this.getSuffixes(t,s).map(r=>`${n}${r}`)}getSuffixes(t,n={}){let s=this.getRule(t,n);return s||(s=this.getRule("dev",n)),s?s.resolvedOptions().pluralCategories.sort((r,o)=>yc[r]-yc[o]).map(r=>`${this.options.prepend}${n.ordinal?`ordinal${this.options.prepend}`:""}${r}`):[]}getSuffix(t,n,s={}){const r=this.getRule(t,s);if(r){const o=typeof n=="bigint"?Number(n):n;return`${this.options.prepend}${s.ordinal?`ordinal${this.options.prepend}`:""}${r.select(o)}`}return this.logger.warn(`no plural rule found for: ${t}`),this.getSuffix("dev",n,s)}}const xc=(e,t,n,s=".",r=!0)=>{let o=tm(e,t,n);return o==null&&r&&O(n)&&(o=Ja(e,n,s),o===void 0&&(o=Ja(t,n,s))),o},Cc=e=>ds(e).replace(/["'\\&<>\u0000-\u001f]/g,t=>`\\u${t.charCodeAt(0).toString(16).padStart(4,"0")}`);class bc{constructor(t={},n=gn){var s;this.logger=n.create("interpolator"),this.options=t,this.format=((s=t==null?void 0:t.interpolation)==null?void 0:s.format)||(r=>r),this.init(t)}init(t={}){t.interpolation||(t.interpolation={escapeValue:!0});const{escape:n,escapeValue:s,useRawValueToEscape:r,prefix:o,suffix:a,formatSeparator:i,unescapeSuffix:l,unescapePrefix:u,nestingPrefix:d,nestingSuffix:h,nestingOptionsSeparator:f,maxReplaces:w,alwaysFormat:y}=t.interpolation;this.escape=n!==void 0?n:sm,this.escapeValue=s!==void 0?s:!0,this.useRawValueToEscape=r!==void 0?r:!1,this.prefix=o?It(o):"{{",this.suffix=a?It(a):"}}",this.formatSeparator=i||",",this.unescapePrefix=l?"":u?It(u):"-",this.unescapeSuffix=this.unescapePrefix?"":l?It(l):"",this.prefixText=o||"{{",this.nestingPrefixText=d||"$t(",this.nestingPrefix=It(d||"$t("),this.nestingSuffix=It(h||")"),this.nestingOptionsSeparator=f||",",this.maxReplaces=w||1e3,this.alwaysFormat=y!==void 0?y:!1,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){const t=(n,s)=>(n==null?void 0:n.source)===s?(n.lastIndex=0,n):new RegExp(s,"g");this.regexp=t(this.regexp,`${this.prefix}(.+?)${this.suffix}`),this.regexpUnescape=t(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),this.nestingRegexp=t(this.nestingRegexp,`${this.nestingPrefix}((?:[^()"']|"[^"]*"|'[^']*'|\\((?:[^()"']|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)}interpolate(t,n,s,r,o){var v;let a,i,l;const u=t,d=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},h=p=>{if(!p.includes(this.formatSeparator)){const j=xc(n,d,p,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(j,void 0,s,{...r,...n,interpolationkey:p}):j}const m=p.split(this.formatSeparator),x=m.shift().trim(),C=m.join(this.formatSeparator).trim();return this.format(xc(n,d,x,this.options.keySeparator,this.options.ignoreJSONStructure),C,s,{...r,...n,interpolationkey:x})};this.resetRegExp(),typeof t=="string"&&/\$t\([^)]*\{[^}]*\{\{-/.test(t)&&this.logger.warn("nesting options string contains a variable inserted unescaped with {{- }}: if its value is attacker-controlled it can inject additional nesting options (e.g. redirect lng/ns). Use {{var}} there, which is escaped for the options, or sanitise untrusted input before passing it to t().");const f=(r==null?void 0:r.missingInterpolationHandler)||this.options.missingInterpolationHandler,w=((v=r==null?void 0:r.interpolation)==null?void 0:v.skipOnVariables)!==void 0?r.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables;if(O(t)&&!t.includes(this.prefixText))return t;if(!o&&(o=p=>this.escapeValue?this.escape(p):p,O(t)&&t.includes(this.nestingPrefixText))){const p=new RegExp(this.nestingRegexp),m=new RegExp(`${It(this.nestingOptionsSeparator)}[ ]*{`);let x="",C=0,j;for(;j=p.exec(t);){const k=j.index+this.nestingPrefixText.length,T=m.exec(j[1]),I=T?k+T.index+T[0].length-1:-1,P=k+j[1].lastIndexOf("}")+1;I!==-1&&P>I&&!t.startsWith(this.prefixText,I)&&(x+=this.interpolate(t.slice(C,I),n,s,r,o)+t.slice(I,P),C=P)}if(C)return x+this.interpolate(t.slice(C),n,s,r,o)}const y=[{regex:this.regexpUnescape,safeValue:p=>p},{regex:this.regexp,safeValue:o}],b=[];let F=0;return y.forEach(p=>{for(l=0;a=p.regex.exec(t);){const m=a.index-F,x=b.find(([k,T])=>m>=k&&m<T);if(x){p.regex.lastIndex=x[1]+F;continue}const C=a[1].trim();if(i=h(C),i===void 0)if(typeof f=="function"){const k=f(t,a,r);i=O(k)?k:""}else if(r&&Object.prototype.hasOwnProperty.call(r,C.split(this.formatSeparator)[0].trim()))i="";else if(w){this.logger.debug&&this.logger.once(`${u}\0${a[0]}`,"warn",`missed to pass in variable ${C} for interpolating ${u}`),i=a[0];continue}else this.logger.warn(`missed to pass in variable ${C} for interpolating ${t}`),i="";else!O(i)&&!this.useRawValueToEscape&&(i=ds(i));const j=ds(p.safeValue(i));if(t=t.slice(0,a.index)+j+t.slice(a.index+a[0].length),w?(p.regex===this.regexpUnescape?b.push([a.index,a.index+j.length]):F+=j.length-a[0].length,p.regex.lastIndex+=j.length,p.regex.lastIndex-=a[0].length):p.regex.lastIndex=0,l++,l>=this.maxReplaces)break}}),t}nest(t,n,s={}){let r,o,a;const i=(h,f)=>{const w=this.nestingOptionsSeparator;if(!h.includes(w))return h;const y=h.split(new RegExp(`${It(w)}[ ]*{`)),b=`{${y[1]}`;h=y[0];let F;const v=p=>{F=this.interpolate(b,f,s.lng,s,p);const m=F.match(/'/g),x=F.match(/"/g);return(((m==null?void 0:m.length)??0)%2===0&&!x||((x==null?void 0:x.length)??0)%2!==0)&&(F=F.replace(/'/g,'"')),JSON.parse(F)};try{const p=v(Cc),m=this.escapeValue?Object.keys(p).filter(x=>x.startsWith("defaultValue")||x==="joinArrays"):[];if(m.length){const x=v(C=>Cc(this.escape(C)));m.forEach(C=>{p[C]=x[C]})}a=f?{...f,...p}:p}catch(p){return this.logger.warn(`failed parsing options string in nesting for key ${h}`,p),`${h}${w}${F}`}return a.defaultValue&&a.defaultValue.includes(this.prefix)&&delete a.defaultValue,h};if(O(t)&&!t.includes(this.nestingPrefixText))return t;const l=new RegExp(this.nestingRegexp);let u="",d=0;for(;r=l.exec(t);){let h=[];a={...s},a=a.replace&&!O(a.replace)?a.replace:a,a.applyPostProcessor=!1,delete a.defaultValue;const f=/{.*}/s.test(r[1])?r[1].lastIndexOf("}")+1:r[1].indexOf(this.formatSeparator);if(f!==-1&&(h=r[1].slice(f).split(this.formatSeparator).map(w=>w.trim()).filter(Boolean),r[1]=r[1].slice(0,f)),o=n(i.call(this,r[1].trim(),a),a),o&&r[0]===t&&!O(o))return o;O(o)||(o=ds(o)),o||(this.logger.warn(`missed to resolve ${r[1]} for nesting ${t}`),o=""),h.length&&(o=h.reduce((w,y)=>this.format(w,y,s.lng,{...s,interpolationkey:r[1].trim()}),o.trim())),u+=t.slice(d,r.index)+ds(o),d=l.lastIndex,this.regexp.lastIndex=0}return d?u+t.slice(d):t}}const dm=e=>{let t=e.toLowerCase().trim();const n={};if(e.includes("(")){const s=e.split("(");t=s[0].toLowerCase().trim();const r=s[1].slice(0,-1);t==="currency"&&!r.includes(":")?n.currency||(n.currency=r.trim()):t==="relativetime"&&!r.includes(":")?n.range||(n.range=r.trim()):r.split(";").forEach(a=>{if(a){const[i,...l]=a.split(":"),u=l.join(":").trim().replace(/^'+|'+$/g,""),d=i.trim();n[d]||(n[d]=u),u==="false"&&(n[d]=!1),u==="true"&&(n[d]=!0),!isNaN(u)&&u.trim()!==""&&(n[d]=parseInt(u,10))}})}return{formatName:t,formatOptions:n}},pm=1e3,Sc=e=>{const t=new Map;return(n,s,r)=>{let o=r;r&&r.interpolationkey&&r.formatParams&&r.formatParams[r.interpolationkey]&&r[r.interpolationkey]&&(o={...o,[r.interpolationkey]:void 0});let a;try{a=s+JSON.stringify(o)}catch{return e(Wn(s),r)(n)}let i=t.get(a);return i||(i=e(Wn(s),r),t.size>=pm&&t.delete(t.keys().next().value),t.set(a,i)),i(n)}},hm=e=>(t,n,s)=>e(Wn(n),s)(t);class fm{constructor(t={}){this.logger=gn.create("formatter"),this.options=t,this.init(t)}init(t,n={interpolation:{}}){var r;(r=t==null?void 0:t.logger)!=null&&r.create&&(this.logger=t.logger.create("formatter")),this.formatSeparator=n.interpolation.formatSeparator||",";const s=n.cacheInBuiltFormats?Sc:hm;this.formats={number:s((o,a)=>{const i=new Intl.NumberFormat(o,{...a});return l=>i.format(l)}),currency:s((o,a)=>{const i=new Intl.NumberFormat(o,{...a,style:"currency"});return l=>i.format(l)}),datetime:s((o,a)=>{const i=new Intl.DateTimeFormat(o,{...a});return l=>i.format(l)}),relativetime:s((o,a)=>{const i=new Intl.RelativeTimeFormat(o,{...a});return l=>i.format(l,a.range||"day")}),list:s((o,a)=>{const i=new Intl.ListFormat(o,{...a});return l=>i.format(l)})}}add(t,n){this.formats[t.toLowerCase().trim()]=n}addCached(t,n){this.formats[t.toLowerCase().trim()]=Sc(n)}format(t,n,s,r={}){if(!n||t==null)return t;const o=n.split(this.formatSeparator),a=[];for(let l=0;l<o.length;l++){let u=o[l];for(;u.indexOf("(")>-1&&!u.includes(")")&&l+1<o.length;)u=`${u}${this.formatSeparator}${o[++l]}`;a.push(u)}return a.reduce((l,u)=>{var f;const{formatName:d,formatOptions:h}=dm(u);if(this.formats[d]){let w=l;try{const y=((f=r==null?void 0:r.formatParams)==null?void 0:f[r.interpolationkey])||{},b=y.locale||y.lng||r.locale||r.lng||s;w=this.formats[d](l,b,{...h,...r,...y})}catch(y){this.logger.warn(y)}return w}else this.logger.warn(`there was no format function for ${d}`);return l},t)}}const mm=1e3,gm=(e,t)=>{e.pending[t]!==void 0&&(delete e.pending[t],e.pendingCount--)};class vm extends xo{constructor(t,n,s,r={}){var o,a;super(),this.backend=t,this.store=n,this.services=s,this.languageUtils=s.languageUtils,this.options=r,this.logger=(s.logger||gn).create("backendConnector"),this.waitingReads=[],this.maxParallelReads=r.maxParallelReads||10,this.readingCalls=0,this.maxRetries=r.maxRetries>=0?r.maxRetries:5,this.retryTimeout=r.retryTimeout>=1?r.retryTimeout:350,this.state={},this.failed=new Set,this.queue=[],(a=(o=this.backend)==null?void 0:o.init)==null||a.call(o,s,r.backend,r),this.callbackApi=Va(this.backend),this.backend&&this.callbackApi===void 0&&(this.backend.read||this.backend.create)&&this.logger.deprecate("backend: set callbackApi to declare the calling convention (true: read(language, namespace, callback) and create(languages, namespace, key, fallbackValue, callback, options); false: both return a promise or a value); guessing it from the number of parameters is deprecated")}queueLoad(t,n,s,r){const o={},a={},i={},l={};return t.forEach(u=>{let d=!0;n.forEach(h=>{const f=`${u}|${h}`;!s.reload&&this.store.hasResourceBundle(u,h)?this.state[f]=2:!s.reload&&this.state[f]<0||(this.state[f]===1?a[f]===void 0&&(a[f]=!0):(this.state[f]=1,d=!1,a[f]===void 0&&(a[f]=!0),o[f]===void 0&&(o[f]=!0),l[h]===void 0&&(l[h]=!0)))}),d||(i[u]=!0)}),(Object.keys(o).length||Object.keys(a).length)&&this.queue.push({pending:a,pendingCount:Object.keys(a).length,loaded:{},errors:[],callback:r}),{toLoad:Object.keys(o),pending:Object.keys(a),toLoadLanguages:Object.keys(i),toLoadNamespaces:Object.keys(l)}}loaded(t,n,s){const r=t.split("|"),o=r[0],a=r[1];if(n&&this.emit("failedLoading",o,a,n),!n&&s&&this.store.addResourceBundle(o,a,s,void 0,void 0,{skipCopy:!0}),this.state[t]=n?-1:2,n&&s&&(this.state[t]=0),this.failed.delete(t),n&&(this.failed.add(t),this.failed.size>mm)){const u=this.failed.values().next().value;this.failed.delete(u),this.state[u]<1&&delete this.state[u]}const i={},l=[];if(this.queue.forEach(u=>{if(em(u.loaded,[o],a),gm(u,t),n&&u.errors.push(n),u.pendingCount===0&&!u.done){Object.keys(u.loaded).forEach(d=>{Object.prototype.hasOwnProperty.call(i,d)||(i[d]={});const h=u.loaded[d];h.length&&h.forEach(f=>{i[d][f]===void 0&&(i[d][f]=!0)})}),u.done=!0;try{u.errors.length?u.callback(u.errors):u.callback()}catch(d){l.push(d)}}}),this.queue=this.queue.filter(u=>!u.done),this.emit("loaded",i),l.length)throw l[0]}read(t,n,s,r=0,o=this.retryTimeout,a){if(!t.length)return a(null,{});if(this.readingCalls>=this.maxParallelReads){this.waitingReads.push({lng:t,ns:n,fcName:s,tried:r,wait:o,callback:a});return}this.readingCalls++;const i=(u,d)=>{if(this.readingCalls--,this.waitingReads.length>0){const h=this.waitingReads.shift();this.read(h.lng,h.ns,h.fcName,h.tried,h.wait,h.callback)}if(u&&d&&r<this.maxRetries){setTimeout(()=>{this.read(t,n,s,r+1,o*2,a)},o);return}a(u,d)},l=this.backend[s].bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&l.length===2){let u;try{u=l(t,n)}catch(d){i(d);return}u&&typeof u.then=="function"?u.then(d=>i(null,d),i):i(null,u);return}return l(t,n,i)}prepareLoading(t,n,s={},r){if(!this.backend)return this.logger.warn("No backend was added via i18next.use. Will not load resources."),r&&r();O(t)&&(t=this.languageUtils.toResolveHierarchy(t)),O(n)&&(n=[n]);const o=this.queueLoad(t,n,s,r);if(!o.toLoad.length)return o.pending.length||r(),null;o.toLoad.forEach(a=>{this.loadOne(a)})}load(t,n,s){this.prepareLoading(t,n,{},s)}reload(t,n,s){this.prepareLoading(t,n,{reload:!0},s)}loadOne(t,n=""){const s=t.split("|"),r=s[0],o=s[1];this.read(r,o,"read",void 0,void 0,(a,i)=>{a&&this.logger.warn(`${n}loading namespace ${o} for language ${r} failed`,a),!a&&i&&this.logger.log(`${n}loaded namespace ${o} for language ${r}`,i),this.loaded(t,a,i)})}saveMissing(t,n,s,r,o,a={},i=()=>{},l=this.newestCloneHasLoadedNamespace||(d=>(d=(u=>(u=this.services)==null?void 0:u.utils)())==null?void 0:d.hasLoadedNamespace)()){var h;if(l&&!l(n)){this.logger.warn(`did not save key "${s}" as the namespace "${n}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");return}if(!(s==null||s==="")){if((h=this.backend)!=null&&h.create){const f={...a,isUpdate:o},w=this.backend.create.bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&w.length<6)try{let y;this.callbackApi===!1||w.length===5?y=w(t,n,s,r,f):y=w(t,n,s,r),y&&typeof y.then=="function"?y.then(b=>i(null,b)).catch(i):i(null,y)}catch(y){i(y)}else w(t,n,s,r,i,f)}!t||!t[0]||this.store.addResource(t[0],n,s,r)}}}const Ya=()=>({debug:!1,initAsync:!0,ns:["translation"],defaultNS:["translation"],fallbackLng:!1,fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:"all",preload:!1,keySeparator:".",nsSeparator:":",pluralSeparator:"_",contextSeparator:"_",enableSelector:!1,partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:"fallback",saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!1,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:e=>{let t={};if(typeof e[1]=="object"&&(t=e[1]),O(e[1])&&(t.defaultValue=e[1]),O(e[2])&&(t.tDescription=e[2]),typeof e[2]=="object"||typeof e[3]=="object"){const n=e[3]||e[2];Object.keys(n).forEach(s=>{t[s]=n[s]})}return t},interpolation:{escapeValue:!0,prefix:"{{",suffix:"}}",formatSeparator:",",unescapePrefix:"-",nestingPrefix:"$t(",nestingSuffix:")",nestingOptionsSeparator:",",maxReplaces:1e3,skipOnVariables:!0},cacheInBuiltFormats:!0}),kc=e=>(O(e.ns)&&(e.ns=[e.ns]),O(e.fallbackLng)&&(e.fallbackLng=[e.fallbackLng]),O(e.fallbackNS)&&(e.fallbackNS=[e.fallbackNS]),e.supportedLngs&&!e.supportedLngs.includes("cimode")&&(e.supportedLngs=e.supportedLngs.concat(["cimode"])),e),hr=()=>{},Nc=e=>{const t=Ya(),n={...t,...e};return n.interpolation={...t.interpolation,...e.interpolation},typeof n.overloadTranslationOptionHandler!="function"&&(n.overloadTranslationOptionHandler=t.overloadTranslationOptionHandler),n},jc=e=>{const t=[].concat(e.supportedLngs||[],e.preload||[]);t.push(...Object.keys(e.resources||{}));const n=e.fallbackLng;return O(n)||Array.isArray(n)?t.push(...[].concat(n)):n&&typeof n=="object"&&Object.keys(n).forEach(s=>{s!=="default"&&t.push(s),t.push(...[].concat(n[s]))}),t},Xo=(e,t)=>{var n;return!O(t)||Qf(t)||(n=e.configuredLngs)!=null&&n.has(t)?!1:(e.logger.once(`lng:${t}`,"warn",`refused the language code '${t.slice(0,64)}' from lng, changeLanguage(), the language detector or loadLanguages(): it is not configured and has other characters than letters, digits, '-', '_', '@' and '.' (or '..', or more than 128). List it in supportedLngs to use it`),!0)},ym=e=>{Object.getOwnPropertyNames(Object.getPrototypeOf(e)).forEach(n=>{typeof e[n]=="function"&&(e[n]=e[n].bind(e))})};class bs extends xo{constructor(t={},n){if(super(),this.userOptions=kc(t),this.options=Nc(this.userOptions),this.services={postProcessors:Object.create(null)},this.logger=new zs(null,this.options),this.modules={external:[]},ym(this),n&&!this.isInitialized&&!t.isClone){if(!this.userOptions.initAsync)return this.init(t,n),this;setTimeout(()=>{this.init(t,n)},0)}}init(t={},n){var u;this.isInitializing=!0,typeof t=="function"&&(n=t,t={}),t.defaultNS==null&&t.ns&&(O(t.ns)?t.defaultNS=t.ns:t.ns.includes("translation")||(t.defaultNS=t.ns[0])),kc(t);const s={...this.userOptions,...t};this.options=Nc({...this.options,...t}),s.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=s.keySeparator),s.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=s.nsSeparator),this.options.isClone||(this.configuredLngs=new Set([...this.configuredLngs||[],...jc(s)]));const r=d=>d?typeof d=="function"?new d:d:null;if(!this.options.isClone){this.logger.init(r(this.modules.logger),this.options);const{logger:d}=this;(u=this.pendingWarnings)==null||u.forEach(y=>this.logger.warn(y)),this.pendingWarnings=void 0;let h;this.modules.formatter?h=this.modules.formatter:h=fm;const f=new vc(this.options,d);this.store=new mc(this.options.resources,this.options,d);const w=this.services;w.logger=d,w.resourceStore=this.store,w.languageUtils=f,w.pluralResolver=new um(f,{prepend:this.options.pluralSeparator},d),h&&(w.formatter=r(h),w.formatter.init&&w.formatter.init(w,this.options),this.options.interpolation.format=w.formatter.format.bind(w.formatter)),w.interpolator=new bc(this.options,d),w.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this),reloadResources:this.reloadResources.bind(this)},w.backendConnector=new vm(r(this.modules.backend),w.resourceStore,w,this.options),w.backendConnector.on("*",(y,...b)=>{this.emit(y,...b)}),this.modules.languageDetector&&(w.languageDetector=r(this.modules.languageDetector),w.languageDetector.init&&w.languageDetector.init(w,this.options.detection,this.options),w.languageDetector.async&&Va(w.languageDetector)===void 0&&this.logger.deprecate("languageDetector: set callbackApi to declare how the async detect() answers (true: detect(callback); false: detect() returns a promise); guessing it from the number of parameters is deprecated")),this.modules.i18nFormat&&(w.i18nFormat=r(this.modules.i18nFormat),w.i18nFormat.init&&w.i18nFormat.init(this)),this.translator=new to(this.services,this.options),this.translator.on("*",(y,...b)=>{this.emit(y,...b)}),this.modules.external.forEach(y=>{y.init&&y.init(this)})}if(this.format=this.options.interpolation.format,n||(n=hr),this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){const d=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);d.length>0&&d[0]!=="dev"&&(this.options.lng=d[0])}!this.services.languageDetector&&!this.options.lng&&this.logger.warn("init: no languageDetector is used and no lng is defined"),["getResource","hasResourceBundle","getResourceBundle","getDataByLanguage"].forEach(d=>{this[d]=(...h)=>this.store[d](...h)}),["addResource","addResources","addResourceBundle","removeResourceBundle"].forEach(d=>{this[d]=(...h)=>(this.store[d](...h),this)});const i=as(),l=()=>{const d=(h,f)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn("init: i18next is already initialized. You should call init just once!"),this.isInitialized=!0,this.options.isClone||this.logger.log("initialized",this.options),this.emit("initialized",this.options),i.resolve(f),n(h,f)};if((this.languages||this.isLanguageChangingTo)&&!this.isInitialized)return d(null,this.t.bind(this));this.changeLanguage(this.options.lng,d)};return this.options.resources||!this.options.initAsync?l():setTimeout(l,0),i}loadResources(t,n=hr){var o,a;let s=n;const r=O(t)?t:this.language;if(typeof t=="function"&&(s=t),!this.options.resources||this.options.partialBundledLanguages){if((r==null?void 0:r.toLowerCase())==="cimode"&&(!this.options.preload||this.options.preload.length===0))return s();const i=[],l=u=>{if(!u||u==="cimode")return;this.services.languageUtils.toResolveHierarchy(u).forEach(h=>{h!=="cimode"&&(i.includes(h)||i.push(h))})};r?l(r):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(d=>l(d)),(a=(o=this.options.preload)==null?void 0:o.forEach)==null||a.call(o,u=>l(u)),this.services.backendConnector.load(i,this.options.ns,u=>{!u&&!this.resolvedLanguage&&this.language&&this.setResolvedLanguage(this.language),s(u)})}else s(null)}reloadResources(t,n,s){const r=as();if(typeof t=="function"&&(s=t,t=void 0),typeof n=="function"&&(s=n,n=void 0),!t){const o=Object.keys(this.services.backendConnector.state).map(a=>a.split("|")[0]);t=[...new Set([...this.languages||[],...o])].filter(a=>a!=="cimode")}return n||(n=this.options.ns),s||(s=hr),this.services.backendConnector.reload(t,n,o=>{r.resolve(),s(o)}),r}use(t){if(!t)throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");if(!t.type)throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");const n=s=>{if(this.modules[s]&&this.modules[s]!==t){const r=`use: this ${s} replaces the ${s} passed to an earlier use() call; only one ${s} is used per instance`;this.isInitializing||this.isInitialized?this.logger.warn(r):(this.pendingWarnings=this.pendingWarnings||[]).push(r)}this.modules[s]=t};return t.type==="backend"&&n("backend"),(t.type==="logger"||t.log&&t.warn&&t.error)&&(this.modules.logger=t),t.type==="languageDetector"&&n("languageDetector"),t.type==="i18nFormat"&&n("i18nFormat"),t.type==="postProcessor"&&(this.services.postProcessors[t.name]=t),t.type==="formatter"&&n("formatter"),t.type==="3rdParty"&&this.modules.external.push(t),this}hydrate(t,n){return this.options.isClone?this:this.services.resourceStore?(t&&!this.initializedStoreOnce&&(this.services.resourceStore.data=t,Object.values(t).forEach(s=>{Object.keys(s).forEach(r=>{this.options.ns.includes(r)||this.options.ns.push(r)})}),this.initializedStoreOnce=!0,this.isInitialized=!0),n&&!this.initializedLanguageOnce&&(this.changeLanguage(n),this.initializedLanguageOnce=!0),this):(this.logger.warn("hydrate: call init() first, the instance has no resource store yet"),this)}setResolvedLanguage(t){if(!(!t||!this.languages)&&!["cimode","dev"].includes(t)){for(let n=0;n<this.languages.length;n++){const s=this.languages[n];if(!["cimode","dev"].includes(s)&&this.store.hasLanguageSomeTranslations(s)){this.resolvedLanguage=s;break}}!this.resolvedLanguage&&!this.languages.includes(t)&&this.store.hasLanguageSomeTranslations(t)&&(this.resolvedLanguage=t,this.languages.unshift(t))}}changeLanguage(t,n){this.isLanguageChangingTo=t;const s=as();this.emit("languageChanging",t);const r=i=>{this.language=i,this.languages=this.services.languageUtils.toResolveHierarchy(i),this.resolvedLanguage=void 0,this.setResolvedLanguage(i)},o=(i,l)=>{l?this.isLanguageChangingTo===t&&(r(l),this.translator.changeLanguage(l),this.isLanguageChangingTo=void 0,this.emit("languageChanged",l),this.logger.log("languageChanged",l)):this.isLanguageChangingTo=void 0,s.resolve((...u)=>this.t(...u)),n&&n(i,(...u)=>this.t(...u))},a=i=>{var h,f;!t&&!i&&this.services.languageDetector&&(i=[]);const{supportedLngs:l}=this.options;if(i&&!l){const w=[].concat(i).filter(y=>!Xo(this,y));w.length<[].concat(i).length&&(i=w)}const u=O(i)?i:i&&i[0];let d=this.store.hasLanguageSomeTranslations(u)?u:this.services.languageUtils.getBestMatchFromCodes(O(i)?[i]:i);l&&Xo(this,d)&&(d=this.services.languageUtils.getBestMatchFromCodes([])),d&&(this.language||r(d),this.translator.language||this.translator.changeLanguage(d),(f=(h=this.services.languageDetector)==null?void 0:h.cacheUserLanguage)==null||f.call(h,d)),this.loadResources(d,w=>{o(w,d)})};if(!t&&this.services.languageDetector&&!this.services.languageDetector.async)a(this.services.languageDetector.detect());else if(!t&&this.services.languageDetector&&this.services.languageDetector.async){const i=Va(this.services.languageDetector);i===!1||i===void 0&&this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(a):this.services.languageDetector.detect(a)}else a(t);return s}getFixedT(t,n,s,r){const o=r==null?void 0:r.scopeNs,a=(i,l,...u)=>{let d;typeof l!="object"?d=this.options.overloadTranslationOptionHandler([i,l].concat(u)):d={...l},d.lng=d.lng||a.lng,d.lngs=d.lngs||a.lngs;const h=d.ns!==void 0&&d.ns!==null;d.ns=d.ns||a.ns,d.keyPrefix!==""&&(d.keyPrefix=d.keyPrefix||s||a.keyPrefix);const f={...this.options,...d};Array.isArray(o)&&!h&&(f.ns=o),typeof d.keyPrefix=="function"&&(d.keyPrefix=ln(d.keyPrefix,f));const w=this.options.keySeparator||".";let y;return d.keyPrefix&&Array.isArray(i)?y=i.map(b=>(typeof b=="function"&&(b=ln(b,f)),`${d.keyPrefix}${w}${b}`)):(typeof i=="function"&&(i=ln(i,f)),y=d.keyPrefix?`${d.keyPrefix}${w}${i}`:i),this.t(y,d)};return O(t)?a.lng=t:a.lngs=t,a.ns=n,a.keyPrefix=s,a}t(...t){return this.translator?this.translator.translate(...t):(this.logger.warn("t: called before init(); returning an empty string"),"")}exists(...t){var n;return(n=this.translator)==null?void 0:n.exists(...t)}setDefaultNamespace(t){var n;this.options.defaultNS=t,(n=this.translator)!=null&&n.options&&(this.translator.options.defaultNS=t)}hasLoadedNamespace(t,n={}){if(!this.isInitialized)return this.logger.warn("hasLoadedNamespace: i18next was not initialized",this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty",this.languages),!1;const s=n.lng||this.resolvedLanguage||this.languages[0],r=this.options?this.options.fallbackLng:!1,o=this.languages[this.languages.length-1];if(s.toLowerCase()==="cimode")return!0;const a=(u,d)=>{const h=this.services.backendConnector.state[`${u}|${d}`];return h===-1||h===0||h===2};if(n.precheck){const u=n.precheck(this,a);if(u!==void 0)return u}if(this.hasResourceBundle(s,t)||!this.services.backendConnector.backend||this.options.resources&&!this.options.partialBundledLanguages)return!0;const{languageUtils:i}=this.services,l=n.lng?i.isSupportedCode(s)&&i.toResolveHierarchy(s,!1)[0]:s;return!!((!l||a(l,t))&&(!r||a(o,t)))}loadNamespaces(t,n){const s=as();return!this.options.ns||!this.services.backendConnector?(n&&n(),Promise.resolve()):(O(t)&&(t=[t]),t.forEach(r=>{this.options.ns.includes(r)||this.options.ns.push(r)}),this.loadResources(r=>{s.resolve(),n&&n(r)}),s)}loadLanguages(t,n){const s=as();O(t)&&(t=[t]);const r=this.options.preload||[],o=t.filter(a=>!r.includes(a)&&!Xo(this,a)&&this.services.languageUtils.isSupportedCode(a));return o.length?(this.options.preload=r.concat(o),this.loadResources(a=>{s.resolve(),n&&n(a)}),s):(n&&n(),Promise.resolve())}dir(t){var r,o,a;if(t||(t=this.resolvedLanguage||(((r=this.languages)==null?void 0:r.length)>0?this.languages[0]:this.language)),!t)return"ltr";try{const i=new Intl.Locale(t);if(i&&i.getTextInfo){const l=i.getTextInfo();if(l&&l.direction)return l.direction}}catch{}const n=["ar","shu","sqr","ssh","xaa","yhd","yud","aao","abh","abv","acm","acq","acw","acx","acy","adf","ads","aeb","aec","afb","ajp","apc","apd","arb","arq","ars","ary","arz","auz","avl","ayh","ayl","ayn","ayp","bbz","pga","he","iw","ps","pbt","pbu","pst","prp","prd","ug","ur","ydd","yds","yih","ji","yi","hbo","men","xmn","fa","jpr","peo","pes","prs","dv","sam","ckb"],s=((o=this.services)==null?void 0:o.languageUtils)||new vc(Ya());return t.toLowerCase().indexOf("-latn")>1?"ltr":n.includes((a=s.getLanguagePartFromCode(t))==null?void 0:a.toLowerCase())||t.toLowerCase().indexOf("-arab")>1?"rtl":"ltr"}static createInstance(t={},n){const s=new bs(t,n);return s.createInstance=bs.createInstance,s}cloneInstance(t={},n=hr){const s=t.forkResourceStore;s&&(t={...t},delete t.forkResourceStore);const r={...this.options,preload:!1,...t,isClone:!0},o=new bs(r);if(o.logger=t.debug!==void 0||t.prefix!==void 0?this.logger.clone(t):this.logger,["store","language"].forEach(i=>{o[i]=this[i]}),o.services={...this.services},o.services.postProcessors=Object.create(this.services.postProcessors),o.services.utils={...o.services.utils,hasLoadedNamespace:o.hasLoadedNamespace.bind(o),reloadResources:o.reloadResources.bind(o)},s){const i=u=>{const d=Array.isArray(u)?[...u]:{...u};return Object.keys(d).forEach(h=>{d[h]&&typeof d[h]=="object"&&(d[h]=i(d[h]))}),d},l=i(this.store.data);o.store=new mc(l,r,this.logger),o.services.resourceStore=o.store}if(t.interpolation){const l={...Ya().interpolation,...this.options.interpolation,...t.interpolation},u={...r,interpolation:l};o.services.interpolator=new bc(u,this.logger)}return o.configuredLngs=new Set([...this.configuredLngs||[],...jc(t)]),o.translator=new to(o.services,r),o.translator.on("*",(i,...l)=>{o.emit(i,...l)}),o.init(r,n),o.translator.options=r,o.translator.backendConnector.newestCloneHasLoadedNamespace=o.hasLoadedNamespace.bind(o),o}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}const Pe=bs.createInstance();Pe.createInstance;Pe.dir;Pe.init;Pe.loadResources;Pe.reloadResources;Pe.use;Pe.changeLanguage;Pe.getFixedT;Pe.t;Pe.exists;Pe.setDefaultNamespace;Pe.hasLoadedNamespace;Pe.loadNamespaces;Pe.loadLanguages;const wm=(e,t,n,s)=>{var o,a,i,l;const r=[n,{code:t,...s||{}}];if((a=(o=e==null?void 0:e.services)==null?void 0:o.logger)!=null&&a.forward)return e.services.logger.forward(r,"warn","react-i18next::",!0);Vn(r[0])&&(r[0]=`react-i18next:: ${r[0]}`),(l=(i=e==null?void 0:e.services)==null?void 0:i.logger)!=null&&l.warn?e.services.logger.warn(...r):console!=null&&console.warn&&console.warn(...r)},Lc=new WeakMap,xm=new Set,Rr=(e,t,n,s)=>{var r;if(Vn(n)){let o=xm;const a=((r=e==null?void 0:e.services)==null?void 0:r.logger)||e;if(cp(a)&&(o=Lc.get(a),o||Lc.set(a,o=new Set)),o.has(n))return;o.add(n)}wm(e,t,n,s)},Cm=()=>{try{return!1}catch{return!1}},lp=(e,t)=>()=>{e.isInitialized?t():e.once("initialized",()=>t())},Ga=(e,t,n)=>{e.loadNamespaces(t,lp(e,n))},Tc=(e,t,n,s)=>{if(Vn(n)&&(n=[n]),e.options.preload&&e.options.preload.indexOf(t)>-1)return Ga(e,n,s);n.forEach(r=>{e.options.ns.indexOf(r)<0&&e.options.ns.push(r)}),e.loadLanguages(t,lp(e,s))},bm=(e,t,n={})=>!t.languages||!t.languages.length?(Rr(t,"NO_LANGUAGES","i18n.languages were undefined or empty",{languages:t.languages}),!0):t.hasLoadedNamespace(e,{lng:n.lng,precheck:(s,r)=>{if(n.bindI18n&&n.bindI18n.indexOf("languageChanging")>-1&&s.services.backendConnector.backend&&s.isLanguageChangingTo&&!r(s.isLanguageChangingTo,e))return!1}}),Vn=e=>typeof e=="string",cp=e=>typeof e=="object"&&e!==null,Sm=/&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,km={"&amp;":"&","&#38;":"&","&lt;":"<","&#60;":"<","&gt;":">","&#62;":">","&apos;":"'","&#39;":"'","&quot;":'"',"&#34;":'"',"&nbsp;":" ","&#160;":" ","&copy;":"©","&#169;":"©","&reg;":"®","&#174;":"®","&hellip;":"…","&#8230;":"…","&#x2F;":"/","&#47;":"/"},Nm=e=>km[e],jm=e=>e.replace(Sm,Nm);let Lm={bindI18n:"languageChanged",bindI18nStore:"",transEmptyNodeValue:"",transSupportBasicHtmlNodes:!0,transWrapTextNodes:"",transKeepBasicHtmlNodesFor:["br","strong","i","p"],useSuspense:!0,unescape:jm,transDefaultProps:void 0};const Tm=()=>Lm;let up;const Rm=e=>{up=e},Am=()=>up,Em={type:"3rdParty",init(e){Rm(e)}},Pm=H.createContext();class Fm{constructor(){this.usedNamespaces={}}addUsedNamespaces(t){t.forEach(n=>{this.usedNamespaces[n]||(this.usedNamespaces[n]=!0)})}getUsedNamespaces(){return Object.keys(this.usedNamespaces)}}const Im=(e,t)=>{if(Vn(t))return t;if(cp(t)&&Vn(t.defaultValue))return t.defaultValue;if(typeof e=="function")return"";if(Array.isArray(e)){const n=e[e.length-1];return typeof n=="function"?"":n}return e},Om=e=>{var t;return`${e.language}|${e.resolvedLanguage}|${(t=e.languages)==null?void 0:t.join(",")}`},Hm=e=>new Proxy(e,{get:(t,n)=>n==="__original"?t:Reflect.get(t,n)}),Dm={t:Im,ready:!1},Mm=()=>()=>{},Um=(e,{bindI18n:t,bindI18nStore:n},s)=>(t&&e.on(t,s),n&&e.store.on(n,s),()=>{t&&e.off(t,s),n&&e.store.off(n,s)}),Rc=new WeakMap,Ac=(e,t)=>{if(!t)return 0;let n=Rc.get(e);n||Rc.set(e,n=new Map);let s=0;return t.split(" ").forEach(r=>{n.has(r)||(n.set(r,0),e.on(r,()=>n.set(r,n.get(r)+1))),s+=n.get(r)}),s},zm=(e,{bindI18n:t,bindI18nStore:n})=>Ac(e,t)+Ac(e.store,n),Wi=(e,t={})=>{var P,ne,ee;const{i18n:n}=t,{i18n:s,defaultNS:r}=H.useContext(Pm)||{},o=n||s||Am();o&&!o.reportNamespaces&&(o.reportNamespaces=new Fm),o||Rr(o,"NO_I18NEXT_INSTANCE","useTranslation: You will need to pass in an i18next instance by using initReactI18next or by passing it via props or context. In monorepo setups, make sure there is only one instance of react-i18next.");const a=H.useMemo(()=>{var U;return{...Tm(),...(U=o==null?void 0:o.options)==null?void 0:U.react,...t}},[o,t]),{useSuspense:i,keyPrefix:l,bindI18n:u,bindI18nStore:d}=a,h=r||((P=o==null?void 0:o.options)==null?void 0:P.defaultNS),f=Vn(h)?[h]:h||["translation"],w=JSON.stringify(f),y=H.useMemo(()=>f,[w]);(ee=(ne=o==null?void 0:o.reportNamespaces)==null?void 0:ne.addUsedNamespaces)==null||ee.call(ne,y);const b=H.useCallback(U=>o?Um(o,{bindI18n:u,bindI18nStore:d},U):Mm,[o,u,d]),F=H.useRef(),v=H.useCallback(()=>{if(!o)return Dm;const U=!!(o.isInitialized||o.initializedStoreOnce)&&y.every(D=>bm(D,o,a)),ce=t.lng||o.language,Y=zm(o,a),ae=typeof l=="function"?ln(l,{...o.options,ns:y}):l,G=F.current;if(G&&G.i18n===o&&G.ready===U&&G.lng===ce&&G.namespaces===y&&G.keyPrefix===ae&&G.revision===Y)return G;const A={t:o.getFixedT(ce,a.nsMode==="fallback"?y:y[0],l,{scopeNs:y}),i18n:o,ready:U,lng:ce,namespaces:y,keyPrefix:ae,revision:Y};return F.current=A,A},[o,y,l,a,t.lng]),[p,m]=H.useState(0);let{t:x,ready:C}=H.useSyncExternalStore(b,v,v),j;o&&i&&!C&&(j=new Promise(U=>{const ce=()=>U();t.lng?Tc(o,t.lng,y,ce):Ga(o,y,ce)}),{t:x,ready:C}=v()),H.useEffect(()=>{if(o&&!C&&!i){const U=()=>m(ce=>ce+1);t.lng?Tc(o,t.lng,y,U):Ga(o,y,U)}},[o,t.lng,y,C,i,p]);const k=o||{},T=H.useRef(null),I=H.useMemo(()=>{var N;const U=k,ce=Om(U);(((N=T.current)==null?void 0:N.original)!==U||T.current.lang!==ce)&&(T.current={original:U,lang:ce,wrapper:Hm(U)});const Y=T.current.wrapper,ae=!C&&!i?(...A)=>(Rr(o,"USE_T_BEFORE_READY","useTranslation: t was called before ready. When using useSuspense: false, make sure to check the ready flag before using t."),x(...A)):x,G=[ae,Y,C];return G.t=ae,G.i18n=Y,G.ready=C,G},[x,k,C,k.resolvedLanguage,k.language,k.languages]);if(o&&i&&!C)throw Cm()&&Rr(o,"SUSPENDED_WHILE_LOADING","useTranslation: suspended while translations are loading (useSuspense is true by default). Add a <Suspense> boundary above this component, or set react.useSuspense: false in the i18next init options. https://react.i18next.com/latest/usetranslation-hook"),j;return I},dp="react-roadmap:lang",_m={tagline:"Elzero · {{n}} lessons",sections:"Sections · {{n}}",courseProgress:"Course progress",lessonsOf:"{{done}} of {{total}} lessons",lessonsOfPct:"{{done}} of {{total}} lessons · {{pct}}%",openMenu:"Open sections menu",roadmapSec:"Roadmap / Section {{n}}",light:"Light",dark:"Dark",toggleTheme:"Toggle theme",counter:"Section {{n}} · {{d}} of {{t}} done",lessonsRange:"Lessons {{a}}–{{b}} from Elzero's React playlist.",lessons:"lessons",lessonOne:"lesson",lessonOneRange:"Lesson {{a}} from Elzero's React playlist.",total:"total",completed:"completed",statusDone:"Completed",statusCur:"Current",statusSel:"Selected",topics:"Topics covered",examples:"Instructor's examples",steps:"Project steps",lessonCode:"Lesson code",source:"Source: elzero.org",assignments:"Assignments · lessons {{a}} to {{b}}",assignmentN:"Assignment {{n}}",assignmentLabel:"Assignment",watch:"Watch",closePlayer:"Close player",playlist:"Playlist",autoShort:"Autoplay",doneShort:"Done",completeShort:"Complete",autoNext:"Autoplay next",prevLesson:"Previous lesson",nextLesson:"Next lesson",markDone:"Mark complete",markUndone:"Mark not done",todoHint:"Lights up this step on your path",doneHint:"Step reached on your path",markAria:"Mark lesson {{n}} done",unmarkAria:"Mark lesson {{n}} not done",prev:"Previous section",next:"Next section",expand:"Expand sidebar",collapse:"Collapse sidebar",copy:"Copy code",copied:"Copied",fullscreen:"View code full screen",closeFs:"Close full screen",lessonLine:"Lesson {{n}} · {{title}}",linesN:"{{n}} lines",langLabel:"Language",docsTab:"Official docs",docsNone:"The official docs have no page for this lesson.",docsCredit:"Source: react.dev · CC BY 4.0",docsCh:"{{n}} challenges",docsChOne:"1 challenge",practiceTab:"Official practice",startCode:"Starting code",hideCode:"Hide code",answerLabel:"Answer",showAnswer:"Show answer",hideAnswer:"Hide answer",hintLabel:"Hint",extraTitle:"Official practice · after the playlist",extraSub:"Chapters the playlist has not reached yet: state update patterns, reducers, context, refs, effects and custom hooks.",extraCount:"{{n}} challenges"},$m={tagline:"Elzero · {{n}} درسًا",sections:"الأقسام · {{n}}",courseProgress:"تقدّم الكورس",lessonsOf:"{{done}} من {{total}} درسًا",lessonsOfPct:"{{done}} من {{total}} درسًا · {{pct}}%",openMenu:"افتح قائمة الأقسام",roadmapSec:"الخارطة / القسم {{n}}",light:"فاتح",dark:"داكن",toggleTheme:"تبديل المظهر",counter:"القسم {{n}} · أنجزت {{d}} من {{t}}",lessonsRange:"الدروس {{a}}–{{b}} من قائمة React لدى Elzero.",lessons:"دروس",lessonOne:"درس",lessonOneRange:"الدرس {{a}} من قائمة React لدى Elzero.",total:"إجمالًا",completed:"مكتمل",statusDone:"مكتمل",statusCur:"الحالي",statusSel:"المحدد",topics:"المواضيع المشروحة",examples:"أمثلة المدرّس",steps:"خطوات المشروع",lessonCode:"كود الدرس",source:"المصدر: elzero.org",assignments:"التكليفات · الدروس من {{a}} إلى {{b}}",assignmentN:"التكليف {{n}}",assignmentLabel:"التكليف",watch:"شاهد",closePlayer:"إغلاق المشغّل",playlist:"قائمة التشغيل",autoShort:"تلقائي",doneShort:"تم",completeShort:"إكمال",autoNext:"تشغيل التالي تلقائيًا",prevLesson:"الدرس السابق",nextLesson:"الدرس التالي",markDone:"تحديد كمكتمل",markUndone:"إلغاء الإكمال",todoHint:"يضيء هذه الخطوة في مسارك",doneHint:"تم بلوغ الخطوة في مسارك",markAria:"تحديد الدرس {{n}} كمكتمل",unmarkAria:"إلغاء إكمال الدرس {{n}}",prev:"القسم السابق",next:"القسم التالي",expand:"توسيع الشريط الجانبي",collapse:"طيّ الشريط الجانبي",copy:"نسخ الكود",copied:"تم النسخ",fullscreen:"عرض الكود بملء الشاشة",closeFs:"إغلاق ملء الشاشة",lessonLine:"الدرس {{n}} · {{title}}",linesN:"{{n}} سطرًا",langLabel:"اللغة",docsTab:"التوثيق الرسمي",docsNone:"لا يوجد درس مطابق في التوثيق الرسمي لهذا الدرس.",docsCredit:"المصدر: react.dev · رخصة CC BY 4.0",docsCh:"التدريبات: {{n}}",docsChOne:"التدريبات: 1",practiceTab:"تدريبات رسمية",startCode:"كود البداية",hideCode:"إخفاء الكود",answerLabel:"الحل",showAnswer:"إظهار الحل",hideAnswer:"إخفاء الحل",hintLabel:"تلميح",extraTitle:"تدريبات رسمية · بعد قائمة التشغيل",extraSub:"فصول لم تصلها القائمة بعد: أنماط تحديث الـ state، المخفّضات (reducers)، السياق (context)، والـ refs والـ effects والـ custom hooks.",extraCount:"التدريبات: {{n}}"};let Vi="en";try{const e=new URLSearchParams(location.search).get("lang"),t=localStorage.getItem(dp);Vi=e==="ar"||e==="en"?e:t==="ar"?"ar":"en"}catch{}Pe.use(Em).init({resources:{en:{translation:_m},ar:{translation:$m}},lng:Vi,fallbackLng:"en",interpolation:{escapeValue:!1}});const pp=e=>{document.documentElement.lang=e,document.documentElement.dir=e==="ar"?"rtl":"ltr";try{localStorage.setItem(dp,e)}catch{}};pp(Vi);const Bm="modulepreload",Wm=function(e,t){return new URL(e,t).href},Ec={},Pc=function(t,n,s){let r=Promise.resolve();if(n&&n.length>0){const a=document.getElementsByTagName("link"),i=document.querySelector("meta[property=csp-nonce]"),l=(i==null?void 0:i.nonce)||(i==null?void 0:i.getAttribute("nonce"));r=Promise.allSettled(n.map(u=>{if(u=Wm(u,s),u in Ec)return;Ec[u]=!0;const d=u.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!s)for(let y=a.length-1;y>=0;y--){const b=a[y];if(b.href===u&&(!d||b.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${h}`))return;const w=document.createElement("link");if(w.rel=d?"stylesheet":Bm,d||(w.as="script"),w.crossOrigin="",w.href=u,l&&w.setAttribute("nonce",l),document.head.appendChild(w),d)return new Promise((y,b)=>{w.addEventListener("load",y),w.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${u}`)))})}))}function o(a){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=a,window.dispatchEvent(i),!i.defaultPrevented)throw a}return r.then(a=>{for(const i of a||[])i.status==="rejected"&&o(i.reason);return t().catch(o)})},Vm=[{name:"Introduction & Setup",episodeRange:[1,6]},{name:"JSX & Components",episodeRange:[7,10]},{name:"Props",episodeRange:[11,19]},{name:"Rendering & Lists",episodeRange:[20,28]},{name:"Events",episodeRange:[29,32]},{name:"State",episodeRange:[33,45]},{name:"Routing",episodeRange:[46,56]},{name:"useEffect",episodeRange:[57,58]},{name:"Fetching Data",episodeRange:[59,63]},{name:"Login & Session",episodeRange:[64,72]}],Jm=[{episode:1,title:"Introduction To The Course",section:"Introduction & Setup",videoId:"PmZdQ4MiqwQ",url:"https://www.youtube.com/watch?v=PmZdQ4MiqwQ",duration:"12:18",summary:"Course kickoff: why Elzero made a React course now, why React (huge community, job market, moderate learning curve made easier in the AI era), and how to learn in the age of AI. He announces assignments after each group of lessons, section challenges, a final big practical project, and a written version of the course on the Elzero platform with all lesson code linked in each video description.",topics:[{title:"Why React",detail:"Very popular library with great support, a large community and many learning resources; in demand at companies and on freelance platforms (Egypt, Gulf, Europe). Learning curve is moderate (steeper than Vue.js) but manageable with AI tools and a structured course."},{title:"How the course works",detail:"No pure theory: every concept is shown in a practical example. Assignments after each group of lessons, challenges per section, and one major practical project at the end. All code is on the Elzero platform, linked from each video description. A written (text + images) version of the course will also be published."},{title:"Learning in the AI era",detail:"Write the code yourself the first time instead of letting AI generate it; use AI to re-explain anything unclear (once, twice, ten times, with drawings). Solve assignments yourself; if stuck, ask AI for a hint (what to look for), never for the solution. Never use code you do not understand."},{title:"Concepts over memorization",detail:"Learn the concept behind a command (e.g. 'this installs a library') rather than the exact command, so you can adapt when tools change. Skip nothing: any point you miss, take to an AI tool until it is clear."}],instructorExamples:["PHP frameworks era (Yii, Symfony, Laravel): people chose frameworks by availability of learning resources; today React has abundant resources, and AI removes that problem entirely.","A command that installs a library may change over time; if you learned the concept ('download a library') you look up the new command instead of being stuck."],projectSteps:[],note:"Pure orientation video; no code."},{episode:2,title:"What You Need to Know Before You Start",section:"Introduction & Setup",videoId:"vXL-E4JLPj8",url:"https://www.youtube.com/watch?v=vXL-E4JLPj8",duration:"5:40",summary:"What you need to know before starting: the front-end developer role and the exact prerequisite skills. Required: HTML, CSS and solid JavaScript fundamentals. Optional but useful: TypeScript, command line, Git & GitHub. He stresses reviewing specific JavaScript concepts because they are used constantly in React.",topics:[{title:"What a front-end developer does",detail:"Responsible for the front interface you see on any website. React is one of the technologies on the front-end learning path."},{title:"Required: HTML, CSS, JavaScript",detail:"Non-negotiable. Learning React without JavaScript means learning a library and programming logic at the same time, which doubles the difficulty and breaks understanding."},{title:"JavaScript concepts to master first",detail:"Review the JS fundamentals and anything you missed (arrays, functions, objects, destructuring, modules etc.) because they are used heavily in React; use ChatGPT or the Elzero JS course to fill gaps."},{title:"Optional skills",detail:"TypeScript ('JavaScript with types' — watch the first video of the channel's TS course), the command-line course (nice to have; commands used in the course are explained anyway), Git & GitHub (essential life skills; not required before React, but the course is a good chance to practice pushing your work)."},{title:"HTML/CSS depth",detail:"Concepts matter, but no deep dive needed: you will see a different way of writing them in React (JSX)."}],instructorExamples:["Someone who learned the big Elzero front-end course may have missed concepts across its many videos; this is the moment to review them before React."],projectSteps:[],note:"Orientation video; no code. No specific JS concept list is enumerated on screen in the transcript beyond 'the fundamentals'."},{episode:3,title:"Setting Up The Development Environment",section:"Introduction & Setup",videoId:"EWfxlhtcqTE",url:"https://www.youtube.com/watch?v=EWfxlhtcqTE",duration:"7:00",summary:"Setting up the development environment: the code editor, Node.js, Git Bash, browser, editor extensions (code formatter, ESLint, React Developer Tools), and verifying everything with version checks from the terminal.",topics:[{title:"Code editor and browser",detail:"VS Code to open the project folder and edit files (any editor works; learn the concept and find the equivalent) and a modern browser like Chrome to view the result."},{title:"Node.js and npm",detail:"Node.js (choose a recent supported LTS) runs the development tools and everything added while learning React; npm comes bundled with it to install libraries and run project commands. Vite, the build tool used to create the React project, also runs on Node."},{title:"Git Bash (Windows)",detail:"Optional but recommended: the bash terminal where Git commands are written; PowerShell also works."},{title:"Editor extensions",detail:"Prettier (formats messy, inconsistent code), ESLint (flags code that violates the project's coding rules), Error Lens (optional: shows error messages inline next to the line), and the React Developer Tools browser extension (inspect the React app's components in the browser). More extensions come later, introduced exactly when needed."},{title:"Verify the setup",detail:"Open a new terminal in VS Code (Terminal > New Terminal, choose Git Bash from the arrow next to the +) and run node --version and npm --version. If a version prints for each, the tools are ready. If a command is unknown, recheck the Node.js install and open a fresh terminal; if Vite later asks for a newer Node, upgrade to a supported LTS."}],instructorExamples:["Searching the Extensions tab for an extension by name and installing it.","Checking installed tool versions from the terminal before starting."],projectSteps:[],note:"Tool and extension names verified against the official written lesson (elzero.org/text-courses/reactjs/introduction/development-environment): VS Code, Chrome, Node.js LTS, npm, Git For Windows (Git Bash), Prettier, ESLint, Error Lens (optional), React Developer Tools.",examples:["Searching the Extensions tab for an extension by name and installing it.","Running node --version and npm --version in Git Bash inside VS Code to confirm the toolchain."]},{episode:4,title:"Creating Your First React App",section:"Introduction & Setup",videoId:"FaSRY19XOBY",url:"https://www.youtube.com/watch?v=FaSRY19XOBY",duration:"10:39",summary:"Creating the first React app with the Vite build tool: folder organization, npm create vite@latest, picking React + JavaScript + ESLint, running the dev server, the cd/pwd/npm run dev workflow, and why you must always know which folder your terminal is in.",topics:[{title:"Project folder organization",detail:"One main folder (his: Documents/ReactJS) holding all course projects as subfolders. Always know your current directory before running commands so you don't install libraries in the wrong place."},{title:"Build tools and Vite",detail:"A build tool (Vite, French for 'quick') installs React with all its requirements and saves setup time. React can be installed without it, but the tool handles the difficult parts. @latest pulls the current latest version — be aware versions change over time; for a client project on an old version, install that same version."},{title:"npm = Node Package Manager",detail:"Like the Windows program manager, but for packages: install, remove, update."},{title:"Creating the app",detail:"npm create vite@latest, project name 'fundamentals', framework React, language JavaScript for now (TypeScript later), linter ESLint; let it install and start the dev server. Ctrl+C stops the server."},{title:"Daily workflow commands",detail:"cd <folder> (with Tab completion) to enter the project, pwd to print the working directory, npm run dev to start the dev server (localhost:5173), Ctrl+C to stop. The React DevTools extension shows a Components panel (with 'App') in browser Inspect."},{title:"Advanced tip",detail:"The create command accepts flags (e.g. -- --template react) to pass all choices at once."}],instructorExamples:["Running npm create vite@latest first in the Windows command prompt to prove it works everywhere, then switching to Git Bash.","Opening the running app, checking the Components tab in React DevTools.","Practice task: create 2-3 throwaway projects (even a Vue one to compare), edit the App text to your name, then delete them."],projectSteps:["Created the 'fundamentals' project inside the ReactJS folder","Ran the dev server and viewed the default Vite + React page","Edited the App component text (personalized sentence)","Stopped and restarted the server with cd/npm run dev"]},{episode:5,title:"Understanding And Managing Packages",section:"Introduction & Setup",videoId:"oLkthLKyjIs",url:"https://www.youtube.com/watch?v=oLkthLKyjIs",duration:"6:14",summary:"What a package is and how to manage packages in the project: npm install / npm uninstall (npm i), where packages land (node_modules), what npm changes in package.json and the lock file, and where npm scripts like 'dev' actually live.",topics:[{title:"What a package is",detail:"A ready-made software bundle you add to a project to perform a specific task, written by people who already handled the edge cases (e.g. date formatting with time zones). npmjs.com hosts ~4.5 million packages; each package page shows install instructions, GitHub repo, weekly downloads."},{title:"Install / uninstall",detail:"npm install <name> (short: npm i <name>) downloads the package, records it with its version in package.json dependencies, updates the lock file, and puts its files in node_modules. npm uninstall <name> removes it."},{title:"Location matters (applied)",detail:"Running npm install in the wrong folder (the parent ReactJS folder instead of the project) creates stray package.json/lock/node_modules there — demonstrated live, then cleaned up and re-run correctly inside fundamentals after cd fundamentals."},{title:"Where npm run dev comes from",detail:"The 'dev' command is a script defined in package.json's scripts section; it can even be launched from the editor's script runner, but the course sticks to typing it in Git Bash."}],instructorExamples:["date-fns as a throwaway example package: installed in the wrong place on purpose, removed, then installed correctly inside fundamentals and verified in package.json and node_modules.","npm run dev failing outside a project folder, proving scripts run from the project's package.json."],projectSteps:["Installed and removed the date-fns package to practice install/uninstall","Verified the dependency entry in package.json and files in node_modules"]},{episode:6,title:"Understanding The Project Structure",section:"Introduction & Setup",videoId:"z-uPdD3w5h8",url:"https://www.youtube.com/watch?v=z-uPdD3w5h8",duration:"6:53",summary:"Tour of the Vite React project structure: node_modules, public, .gitignore, config files, README, index.html with the #root div, and src/main.jsx rendering App.jsx into #root, with a diagram of the render flow. This is orientation only; real coding starts next.",topics:[{title:"node_modules",detail:"Holds all downloaded packages. Never upload it to GitHub (huge); anyone can rebuild it with npm install from package.json."},{title:"public folder",detail:"Files here are reachable by direct URL (e.g. /image.png). Contrasts with routed app pages, where the URL does not mirror the folder tree (routing preview)."},{title:".gitignore",detail:"Lists what Git must not upload (node_modules, log files) because they are machine-specific or reproducible."},{title:"Config & docs files",detail:"ESLint and Vite config files configure those tools; README.md is the first file a visitor reads — put run instructions and notes there."},{title:"The render chain",detail:`index.html contains <div id="root">. src/main.jsx selects that element with document.getElementById('root') and renders the App component (imported from App.jsx) into it. App.jsx holds the page content; App.css styles App, index.css holds general styles. Saving a style change updates the page instantly.`}],instructorExamples:["Editing a general style in index.css to an ugly color to watch it apply live.","A generated diagram showing: index.html container → main.jsx renders App.jsx → into #root → browser displays the result."],projectSteps:[],note:"Theory tour; he explicitly says all of it will be re-explained while writing real code."},{episode:7,title:"Introduction To JSX",section:"JSX & Components",videoId:"97NdOeGCpfQ",url:"https://www.youtube.com/watch?v=97NdOeGCpfQ",duration:"9:43",summary:"First real JSX: clearing the default files, writing the App component from scratch, exporting/importing it, the single-root-element rule and Fragments, applying CSS via a className from an imported CSS file, and how to read unfamiliar JSX you find online.",topics:[{title:"Editor setup for teaching",detail:"Terminal moved to external Git Bash, mini-map hidden, high zoom for mobile viewers; learners can keep the normal VS Code terminal."},{title:"What JSX is",detail:"JavaScript XML: a syntax extension that lets you write HTML inside JavaScript. Files use the .jsx extension."},{title:"First component",detail:"Cleared App.css/index.css content, then wrote function App() returning an <h1>Learn React</h1>, and export default App. main.jsx imports it and renders it into #root. Alternative: export default function App() inline — he prefers define-then-export for organization."},{title:"One root element rule",detail:"Returning an <h1> plus a <p> errors: JSX must return a single parent. Fix 1: wrap in a <div>. Fix 2: a Fragment (<>...</>) groups elements without adding a real element to the DOM — shown in Inspect that no div is added."},{title:"Styling in JSX",detail:"Styles come from the imported CSS file; the import line is what loads it — remove it and the styles disappear. Class is applied via React's attribute (className) referencing a class defined in App.css."}],instructorExamples:["Building App.jsx live: h1 'Learn React' + a paragraph, first causing the multi-element error, then fixing with a div, then with a Fragment.","Reading a stranger's JSX snippet from Google (div > header, paragraph, span inside a Fragment, inline style object) to get used to real-world code."],projectSteps:["Cleared the default Vite styles","Rewrote App.jsx from scratch with a heading and paragraph","Practiced div wrapper vs Fragment and styling via imported CSS"]},{episode:8,title:"JavaScript Inside JSX",section:"JSX & Components",videoId:"X-uW8sMnBO8",url:"https://www.youtube.com/watch?v=X-uW8sMnBO8",duration:"4:27",summary:"Writing JavaScript inside JSX with curly braces: embedding variables and expressions, calling built-in methods, and a full mini-exercise with a course object whose values are rendered and computed in the markup. He stresses this exact pattern is what you will do all the time in React.",topics:[{title:"JS expressions in JSX",detail:"Any JavaScript can go inside { } in JSX: variables, arithmetic (50 * 50 renders 2500), and built-in methods like converting a string to upper case."},{title:"Editor hints",detail:"An unused-variable hint appears when you declare a variable without using it."},{title:"The course-data mini exercise",detail:"Create an object holding a course name, number of lessons (60) and per-lesson duration (10 minutes); render the values inside paragraphs with { }, including computed expressions like lessons * duration to show the total 600 minutes."},{title:"Why it matters",detail:"This simple render-data-into-markup pattern is the core of everyday React work; master it here."},{title:"Rule for JSX braces",detail:"Only expressions go inside { } in JSX: no variable declarations, no if statements. Prepare variables and calculations before the return; inside JSX place something that produces a value."}],instructorExamples:["50 * 50 inside braces rendering 2500.","A string converted to upper case with a built-in method inside JSX.","course = { name, lessons: 60, lessonDuration: 10 } rendered as: course name, lessons count, and lessons * 10 = 600 total minutes."],projectSteps:["Built the course-info JSX snippet rendering object data and computed totals"],note:"The video's exact variable names are lost in auto-translation; the concept is confirmed by the official written lesson (elzero.org/text-courses/reactjs/introduction/javascript-inside-jsx), which uses const courseName = 'React' and const schoolName = 'Elzero Web School' rendered with { }, plus {2 + 3} -> 5 and a className={descriptionClass} attribute example."},{episode:9,title:"Start Using Components",section:"JSX & Components",videoId:"QOOE1syC-7s",url:"https://www.youtube.com/watch?v=QOOE1syC-7s",duration:"7:02",summary:"What a component is: a unit that gathers its code and logic in one place so it can be used once or many times. He builds the CourseCard component inside App.jsx, renders it once, then three times, revisiting the single-parent rule with div vs Fragment.",topics:[{title:"What a component is",detail:"A unit that isolates all code and logic for one piece of UI in a single place, reusable once or in many places, in the same file or its own file."},{title:"Why reuse matters",detail:"A header/footer/sidebar copied into every page means editing every page for one change. One component file imported everywhere: edit once, updates everywhere. Single-use components are also fine — separation itself has value."},{title:"Components nest",detail:"App itself is a component (the parent), rendered by main.jsx; components can contain other components."},{title:"Naming convention",detail:"Component names use PascalCase: every word starts with a capital letter (CourseCard)."},{title:"Rendering multiple components",detail:"Calling <CourseCard /> three times hits the same single-parent rule; wrap them in a div or a Fragment. Preview of the future: data from an API will be looped to render many cards."}],instructorExamples:["Site pages all importing the same header/footer/sidebar instead of duplicating them.","Rendering three CourseCards inside a div, then swapping to a Fragment and comparing the DOM in Inspect (Fragment adds no element)."],projectSteps:["Created function CourseCard in App.jsx reading from the course object (title, lessons, duration, added price: 100)","Emptied App to return just the CourseCard","Rendered one card, then three cards, practicing div wrapper vs Fragment"]},{episode:10,title:"Separating Components into Files",section:"JSX & Components",videoId:"KMBdcSgQ9og",url:"https://www.youtube.com/watch?v=KMBdcSgQ9og",duration:"5:24",summary:"Moving a component into its own file: why (too many components per file, organization, reuse elsewhere), creating src/components, moving CourseCard into CourseCard.jsx with export/import, understanding relative paths (./), and the fact that a default export can be imported under any name.",topics:[{title:"Why separate files",detail:"1) A page can't hold the code of dozens of components. 2) Organization: jump to any file with Ctrl+P instead of hunting through giant files. 3) Reuse: a component in its own file can be imported anywhere. Always ask 'why' before following any instruction — research or ask AI when nobody can answer."},{title:"The components folder",detail:"Create src/components (a common organizational convention, not enforced) and one .jsx file per component."},{title:"Move + export + import",detail:"Cut the CourseCard function into components/CourseCard.jsx, export default it, then import CourseCard in App.jsx — the editor auto-suggests the path. './' means the current file's location; '../' goes one level up."},{title:"Default exports are name-agnostic",detail:"With export default, the importing file may use any name and the code still works, because exactly one thing is exported. Renaming on import is sometimes used for consistency in big projects, but keep names matching for clarity."}],instructorExamples:["Ctrl+P file search to reach a component instantly.","Pause-and-think quiz: importing the default export under a different name still works — proven live."],projectSteps:["Created src/components/CourseCard.jsx and moved the component into it","Imported it in App.jsx and confirmed the three cards still render","Practice: create 2-3 more components, import them, then delete them"]},{episode:11,title:"Props Basics",section:"Props",videoId:"GUx89takPiA",url:"https://www.youtube.com/watch?v=GUx89takPiA",duration:"6:56",summary:"Props basics: the data a parent component sends to a child. He gives each of the four CourseCards its own data (title, lessons, price), shows the props object arriving in the child, and the string-vs-number distinction (quotes vs curly braces) tested with typeof.",topics:[{title:"What props are",detail:"Props (properties) are the data the parent component sends to the child component, which receives, processes and displays them. Here: App is the parent, CourseCard the child."},{title:"Sending props",detail:'Attributes on the JSX tag (title="HTML") are gathered by React into one object and passed to the component function as its parameter. The parameter can be named anything (props, courseDetails...).'},{title:"Inspecting props",detail:"console.log the parameter to see the gathered object in the browser console."},{title:"Strings vs numbers",detail:`title="HTML" sends a string; lessons={60} (curly braces) sends a number you can multiply later. Verified live with typeof: quoted value is 'string', braced value is 'number'.`}],instructorExamples:["Four course cards: HTML (30 lessons, 15 EGP), CSS (60 lessons, 35 EGP), JS (80 lessons, 50 EGP), React (70 lessons, 40 EGP).",'typeof test proving the difference between lessons="30" and lessons={30}.'],projectSteps:["Replaced the hard-coded course object with props-driven rendering","Gave each of the four CourseCards its own title, lessons and price","Logged the props object to the console to watch it arrive"]},{episode:12,title:"Build A Page And Organize Components",section:"Props",videoId:"Z7sMsqo6pjw",url:"https://www.youtube.com/watch?v=Z7sMsqo6pjw",duration:"9:36",summary:"Building a real page layout while practicing components: a components/layout folder with Header and Footer, a Navbar component nested inside Header, per-component CSS files, and why component-scoped CSS beats dumping everything in global styles.",topics:[{title:"Layout organization",detail:"As the site grows, group layout pieces (header, footer, sidebar) in components/layout/. Header.jsx returns a header element with a logo div ('Elzero Web School') and nav links (Home, Courses, About); Footer.jsx holds a single copyright paragraph."},{title:"Prettier in action",detail:"The formatter extension from lesson 3 re-indents the whole file on save (he prefers 2-space indentation; adjustable in settings)."},{title:"Import and compose in App",detail:"import Header/Footer into App.jsx, place Header above the courses and Footer below, inside the Fragment."},{title:"Component-scoped CSS",detail:"Header gets its own header.css imported by the component itself. Rationale: some pages (e.g. report pages) have no header, so global CSS would load unused selectors there; scoping means the styles load only where the component is used."},{title:"Component inside a component",detail:"The nav block is extracted into Navbar.jsx and rendered inside Header — practicing nested composition. nav/ul/li are plain HTML elements, unrelated to React itself."},{title:"Styling pass",detail:"Off-camera CSS: header background/colors, navbar list styling, body margin reset and font-family in index.css. Purely cosmetic, no React learning value — skippable."}],instructorExamples:["Header with logo 'Elzero Web School' and links Home / Courses / About.","Extracting the nav into Navbar and watching the page stay identical after the refactor."],projectSteps:["Created components/layout/ with Header.jsx and Footer.jsx","Extracted Navbar.jsx and nested it inside Header","Added header.css imported by the Header component","Basic CSS pass: header, navbar, body reset, footer, course cards"]},{episode:13,title:"Create Design And Discussion",section:"Props",videoId:"VqOqcn7c8dQ",url:"https://www.youtube.com/watch?v=VqOqcn7c8dQ",duration:"5:06",summary:"A pure review/design catch-up video: no new React. He shows the styling pass he did off-camera (courses grid with display:grid, 3 per row, more sample courses, navbar anchor scrolling to #courses, footer with dynamic year via JavaScript, card hover box-shadow) and explains which CSS file each style belongs in.",topics:[{title:"Where each style goes",detail:"Styles for something that exists only on the main page (the courses wrapper div) go in App.css; the main element used as a container on every page goes in index.css; body and other global rules also go in index.css. Per-component files (header.css, footer.css, CourseCard styles) stay with their components."},{title:"Page structure added",detail:"A main element wraps the page content below the header; the courses div gets class 'courses' and id 'courses' so navbar links can scroll to it via anchor."},{title:"Footer details",detail:"A JavaScript expression in JSX prints the current year next to 'All rights reserved'. Inline vs block elements: a strong (inline) sits beside text, a p (block) breaks to a new line — shown live when a paragraph removal changes the layout."},{title:"Card styling",detail:"A class on the course card plus CSS including a hover box-shadow. All lesson code is on the Elzero platform."}],instructorExamples:["Clicking the navbar Courses link to scroll to #courses (visible only on long pages).","Removing a paragraph in the footer and watching inline vs block behavior change the layout."],projectSteps:["Four+ sample courses with real data in a CSS grid, 3 per row","Navbar links, footer with dynamic year, card hover shadows","Assignment: reproduce this layout yourself and make it look even better; using AI for the cosmetic CSS is fine"],note:"Review video by design; all code is published on the Elzero platform."},{episode:14,title:"Destructuring Object Props",section:"Props",videoId:"8UftQ10Unmk",url:"https://www.youtube.com/watch?v=8UftQ10Unmk",duration:"4:06",summary:"Destructuring object props: breaking the incoming props object into individual variables, doing it inside the function body or directly in the parameter list, renaming a destructured key, and why order doesn't matter (names do).",topics:[{title:"Destructuring props",detail:"const { title, lessons, price } = props turns the incoming object into standalone variables; then use the bare names in JSX instead of props.title."},{title:"Destructuring in the parameter list",detail:"function CourseCard({ title, lessons, price }) does the same extraction at the function signature; React still sends one object — you are unpacking it, not receiving three separate values."},{title:"Renaming keys",detail:"{ title: courseName } renames during destructuring, useful when the incoming name could confuse or conflict."},{title:"Order is irrelevant",detail:"Destructuring matches by key name, so listing price before title changes nothing."}],instructorExamples:["Commenting out the props.* usage after switching to destructured variables and confirming the page still renders 30, 15, 35.","Renaming title to courseInfo mid-destructure and using the new name in the markup."],projectSteps:["Refactored CourseCard to destructure props, then moved destructuring into the parameter list"]},{episode:15,title:"Default Values For Props",section:"Props",videoId:"AmP65h3quI4",url:"https://www.youtube.com/watch?v=AmP65h3quI4",duration:"5:39",summary:"Default values for props: what happens when a prop is not sent (undefined), setting fallbacks in destructuring, and the crucial difference between a missing prop and an explicitly sent empty value.",topics:[{title:"Missing props are undefined",detail:"Adding a new course card with no attributes sends an empty object; every read prints undefined (shown six times in the console). This is plain JavaScript function behavior, not React magic — one more proof that solid JS pays off in React."},{title:"Default values in destructuring",detail:"{ title = 'Course Name', lessons = 0, price = 0 }: a missing prop falls back to its default; a sent prop always wins, whatever its type."},{title:"Missing vs explicitly empty",detail:"Sending price with an empty value (e.g. an empty string) is NOT the same as omitting it: the empty value is placed as-is (renders nothing), while an omitted key is undefined and triggers the default. Demonstrated with two cards: 'Unit Test' (lessons 10, no price → prints the 0 default) versus a card given an empty price (renders blank)."},{title:"Combining rename + default",detail:"{ title: courseName = '...' } renames and sets a fallback in one step; the equals sign simply follows the new name."}],instructorExamples:["New empty course card printing undefined for every field.","'Unit Test' course (10 lessons, no price) showing the price default 0 while a card with an explicitly empty price shows blank."],projectSteps:["Added default values to the CourseCard destructuring and tested missing vs empty props"]},{episode:16,title:"Passing Objects As Props",section:"Props",videoId:"mPsKlTicXF4",url:"https://www.youtube.com/watch?v=mPsKlTicXF4",duration:"8:33",summary:"Passing whole objects as props: define a course object in App, hand it to CourseCard as a single prop, then peel it open in the child — first reaching props.course.title, then destructuring the nested object, then a second destructure into final variables. Ends by defining two course objects and rendering two cards, previewing the data-driven pattern to come.",topics:[{title:"Passing an object as a prop",detail:"Instead of title=... lessons=... price=..., define const htmlCourse = { title, lessons, price } in the parent and pass course={htmlCourse}. The child receives a props object whose 'course' key holds the whole inner object."},{title:"Reading nested data step by step",detail:"First access props.course.title (object inside object). Then destructure the inner object out of props. Then destructure title/lessons/price out of that course object into usable variables."},{title:"Rename on pass",detail:"The prop name on the tag is your choice (course={htmlCourse}); what matters is what the child destructures."},{title:"Why this is the real pattern",detail:"Real apps hold many data objects; you pass each to its component. He defines two course objects (second one: 40 lessons, 25 price) and renders a card per object — the shape of the API-driven future."}],instructorExamples:["htmlCourse object passed as one prop, then unwrapped layer by layer with console checks at each stage.","Two course objects rendered as two cards through the same CourseCard."],projectSteps:["Refactored App to define course objects and pass them whole","Refactored CourseCard to destructure the nested course prop into variables","Rendered two object-driven cards"],note:"Auto-translation dropped many code identifiers (shown as placeholders); the concepts and access pattern (props → course → fields) are as demonstrated."},{episode:17,title:"Passing Objects Training",section:"Props",videoId:"d_hP8pqUCr0",url:"https://www.youtube.com/watch?v=d_hP8pqUCr0",duration:"4:50",summary:"A consolidation review of passing objects as props: re-deriving the two-stage destructure (pull course out of props, then pull title/lessons/price out of course), writing the course object inline inside the JSX tag, and re-applying default values when fields are missing.",topics:[{title:"Two-stage destructuring recap",detail:"Stage 1: const { course } = props (or { course } in the parameter list) pulls the inner object out. Stage 2: destructure title, lessons, price out of course. Same operation, two levels."},{title:"Inline objects in JSX",detail:"You can skip the named variable and write the object directly in the tag: course={{ title: 'JS', lessons: 60, price: 50 }}. The outer braces are JSX's 'run JavaScript' braces, the inner braces are the object literal — two different pairs."},{title:"Defaults again",detail:"A card with a missing price (React JS, no price) falls back to the destructuring defaults (price = 0); a fully empty object renders all defaults (none, 0, 0); a card with only a title (TypeScript) shows the title plus defaults."}],instructorExamples:["Building a third course (JS, 60 lessons, 50 EGP) inline in the tag with no variable.","An empty object prop rendering the full set of default values."],projectSteps:["Added third and fourth courses inline and verified defaults kick in for missing fields"],note:"Checkpoint lesson: he asks viewers to confirm 100% understanding before the course goes deeper."},{episode:18,title:"Spreading Props",section:"Props",videoId:"G2AGx8zzX88",url:"https://www.youtube.com/watch?v=G2AGx8zzX88",duration:"5:47",summary:"Spreading props: sending selected fields out of an object one by one, spreading the whole object with the spread operator, and what happens when an explicit attribute after the spread overrides a spread value.",topics:[{title:"Passing picked fields",detail:"Instead of the whole object, send only what you need: title={data.title} lessons={data.lessons}. The child destructures exactly those keys — same mechanics as before, drilled again deliberately."},{title:"Spreading a whole object",detail:"{...course} passes every key of the object as an individual prop. The child receives and destructures them exactly as if they were written out one by one."},{title:"Order matters when overriding",detail:"An explicit attribute placed after the spread wins over the spread value (e.g. {...course} duration={50}: the object has no duration, so 50 is added; a later explicit key overrides an earlier spread key of the same name)."},{title:"Lesson framing",detail:"Deliberately repetitive drilling of send → receive → destructure so the mechanics become automatic before real data work begins."}],instructorExamples:["Passing only title and lessons from the data object, commenting the rest.","Adding duration={50} after the spread so the child receives a key the object never had."],projectSteps:["Switched the cards between picked-fields passing and full-object spreading, verifying identical output"]},{episode:19,title:"The Children Prop",section:"Props",videoId:"C5mJgTjA7r4",url:"https://www.youtube.com/watch?v=C5mJgTjA7r4",duration:"7:23",summary:"The children prop: passing arbitrary content between a component's opening and closing tags, why it exists (cards that differ structurally, not just in data), converting self-closing tags to containers, and rendering props.children inside the component wherever you want it.",topics:[{title:"Why children exists",detail:"On the new Elzero platform some course cards differ structurally: one has challenges, another a count of applications, another an external link. Data props alone can't express per-card content differences — you need to pass content itself."},{title:"Self-closing vs container",detail:"<CourseCard /> is self-closing and can take no content. Writing <CourseCard> ... </CourseCard> turns it into a container like any HTML element."},{title:"Receiving children",detail:"React puts everything between the tags into props.children (a name React chose). Render {children} (via destructuring) anywhere in the component; its position in the card follows where you place it."},{title:"Children are optional and arbitrary",detail:"Some cards get content, others get none — both fine. Content can be any JSX: text, links, elements."}],instructorExamples:["The platform's course cards as the motivation: one shows 'This course has challenges', another a link to elzero.org labeled 'Elzero Course'.","Three cards: HTML card gets a link child, CSS course (cssCourse object: CSS, 50 lessons, 25 EGP) gets a text sentence, JS course (60 lessons, 28 EGP) gets nothing — all rendering correctly.","The price CSS accidentally coloring the injected link because it targeted 'the last element' — a styling aside, not a React issue."],projectSteps:["Converted CourseCard tags from self-closing to containers","Rendered {children} inside the card","Gave different children to different cards (link, note, none)"]},{episode:20,title:"Conditional Rendering",section:"Rendering & Lists",videoId:"yq4FctnSglI",url:"https://www.youtube.com/watch?v=yq4FctnSglI",duration:"11:45",summary:"Conditional rendering: building UI from conditions. Using an if/else before the return to prepare values, default values feeding the condition (no price → 0 → 'Free'), checking undefined for unsent props, and the ternary operator for inline conditions inside JSX (a normal if can't go inside JSX).",topics:[{title:"Conditional rendering idea",detail:"Display content based on a condition. He demonstrates with the price: if price equals 0 (its default when unsent), show 'Free'; otherwise show the price with the currency."},{title:"Prepare values with if/else before return",detail:"Declare a variable above the return, then if (price === 0) set it to 'Free', else set it to JSX containing the price and 'EGP'. Render the variable in the card."},{title:"undefined checks for unsent props",detail:"A course with no lessons attribute arrives as undefined; lessons === undefined means the person never wrote it, and the whole message can be swapped for a fallback sentence. console.log of each card's lessons proves the four values: 30, 50, 60, undefined."},{title:"Ternary operator inside JSX",detail:"Inside JSX you can't write a normal if statement; use the ternary: condition ? true-case : false-case. Applied to both price (0 → 'Free', else price + currency) and lessons (undefined → fallback message, else the count), then pasted inline into the markup."},{title:"Boolean props as an exercise",detail:"Rather than passing different paragraph content per course, pass a boolean prop and let the component decide what to render — left as the viewer's exercise (and effectively solved via the same conditional pattern)."}],instructorExamples:["Four courses: HTML (30, 15), CSS (50, 25), JS (60, no price → 'Free'), React JS (no lessons, no price → fallback message).","Console proof that an unsent lessons prop is literally undefined.","Copy-pasting the ternary from a scratch variable straight into the JSX, then shortening the text to keep the line readable."],projectSteps:["Implemented price condition (0 → 'Free') via if/else, then via inline ternary","Implemented lessons fallback via undefined check, then via inline ternary","Removed the scratch variables after inlining both ternaries"]},{episode:21,title:"Show and Hide Content",section:"Rendering & Lists",videoId:"C9XB0IMEX8k",url:"https://www.youtube.com/watch?v=C9XB0IMEX8k",duration:"6:52",summary:"Show/hide content with conditions, plus the solution to the previous exercise: a 'challenges' prop rendered as a yes/no message via ternary, and a featured-course badge rendered only when a boolean prop is set — done with a ternary returning null, then with the shorter && pattern.",topics:[{title:"Exercise solution: boolean-ish prop",detail:`Instead of passing content per card, pass challenges="yes" (or omit it). Inside the card: challenges === 'yes' ? 'Has challenges' : 'No challenges'. Cards without the prop read undefined and show the false case.`},{title:"Conditional element rendering",detail:"For a badge that should appear only on featured courses: pass a boolean prop (default false) and render { isFeatured ? <span>Featured</span> : null }. null renders nothing — no empty space, no placeholder."},{title:"The && shortcut",detail:"{ isFeatured && <span>Featured</span> } does the same job: if the left side is truthy, render the right side; otherwise render nothing. Equivalent to the ternary-with-null version."},{title:"Badge styling",detail:"The featured badge is styled with position absolute (top/right offsets) relative to the card — a simple orange label; exact values were improvised live."}],instructorExamples:[`All courses get challenges="yes" except the first, which omits the prop — console shows 'yes' three times and undefined once.`,"Marking the first two courses as featured and watching only their badges appear."],projectSteps:["Solved the challenges exercise with a ternary message","Added the featured-course badge with ternary/null, then refactored to &&"]},{episode:22,title:"Refining Course Cards",section:"Rendering & Lists",videoId:"7AiSw-hx9ZQ",url:"https://www.youtube.com/watch?v=7AiSw-hx9ZQ",duration:"7:59",summary:"A design pass on the course card: restructuring the markup (h3 title, lessons line, one info div grouping price and challenge message, special badge, styled 'Free' label) and writing the CSS live — a deliberate nostalgia/practice session, with the React logic unchanged.",topics:[{title:"Card markup cleanup",detail:"Drop the robotic labels ('course name is', 'price is'), promote the title to an h3, give the lessons count a class, and group price + challenge into one 'info' div. Multi-cursor editing (hold Alt) changes several lines at once."},{title:"Card CSS live",detail:"h3 margin-top reset, muted color for the lessons count, info div with a 1px top border, padding and centered alignment, and spacing tuned by eye."},{title:"Special badge",detail:".special with position: absolute, top/right offsets, orange background, white bold 12px text, small padding and rounded corners, positioned relative to the card."},{title:"Free label",detail:'The price ternary now renders a <span class="free">Free</span> for free courses versus the plain price + EGP for paid ones; the free styles reuse the badge code minus positioning, recolored green.'}],instructorExamples:["Alt + multi-select to strip repeated label text across lines.","Reusing the special-badge styles as the base for the free label."],projectSteps:["Restructured CourseCard markup (h3, lessons-count, info div)","Styled card, info row, special badge and free label","Verified the layout still adapts on mobile"],note:"CSS-focused episode; React logic untouched. He says styling sessions like this will be rare."},{episode:23,title:"Separating Course Data",section:"Rendering & Lists",videoId:"SdIhu8ZpU0w",url:"https://www.youtube.com/watch?v=SdIhu8ZpU0w",duration:"7:55",summary:"Separating the course data into its own file: building the course objects (now with isPublished and tags fields), exporting a courses array from data.js, importing it into App, and rendering cards by array index — ending with the key realization that manual index wiring is error-prone and needs a loop (next video).",topics:[{title:"Real apps are data-driven",detail:"The real-app pattern: you receive a set of data, process it, display it. This video lays the groundwork for everything after it."},{title:"Richer course objects",detail:"Each course object now holds title, lessons, price, isPublished (drives the badge condition) and tags. He notes you could derive 'has tags' from the data instead of a flag — left as something the viewer can now do."},{title:"data.js module",detail:"Create data.js (plain data, not code) and export const courses = [ ...objects... ]. Named export, imported in App to use the array. In a real project this role is played by a database/API — covered later in the course."},{title:"Rendering by index",detail:"courses[0], courses[1], courses[2] feed individual CourseCards (indexing starts at 0). Adding a third course means editing App again — he 'forgets' on purpose to show the flaw: data additions must display automatically, which a loop (next lesson) solves. In production the dashboard → database flow makes this moot."},{title:"Defaults still guard the data",detail:"A course with no price renders 'Free' via the zero default; writing price: 0 explicitly behaves the same because the condition keys on zero."}],instructorExamples:["console.log of courses[0].title and courses[1].title to verify the imported data.","Alt+Shift+Down to duplicate a course block for the third course (70→28 lessons edit).","Adding a course to data.js but forgetting to wire its index in App — the exact bug that motivates map()."],projectSteps:["Moved course objects into exported courses array in data.js","Imported the array in App and rendered three cards by index","Demonstrated the missing-card bug that loops will fix"]},{episode:24,title:"Rendering Courses With Map",section:"Rendering & Lists",videoId:"Tf-qRGX6bS4",url:"https://www.youtube.com/watch?v=Tf-qRGX6bS4",duration:"7:40",summary:"Rendering courses dynamically with map(): a refresher of the map higher-order function on numbers, then mapping the courses array to CourseCard components inside JSX, adding an id field and using it as the key prop. Adding a course to data.js now appears on the page automatically.",topics:[{title:"map refresher",detail:"map is a higher-order function that runs a function on every element of an array and returns a new array: numbers.map(n => n * 2) turns [1,2,3,4] into [2,4,6,8]. Arrow-function shorthand drops the parentheses and return. Review the JS course's map lesson first if shaky."},{title:"Returning elements unchanged",detail:"map can also return each element as-is — the exact pattern used for components: for every course in courses, return its CourseCard."},{title:"map inside JSX",detail:"Inside the JSX braces: { courses.map(course => <CourseCard key={course.id} course={course} />) }. No intermediate variable needed."},{title:"id and key",detail:"An id property is added to every course object in data.js; key={course.id} on each rendered card — keys will be explained deeply in the next lessons but are required now."},{title:"Dynamic by construction",detail:"Adding course #5 and #6 to data.js makes them appear instantly with zero markup changes — the dashboard → database → page flow of real apps."}],instructorExamples:["numbers.map(n => n * 2) printing 2, 4, 6, 8, then the same array returned unchanged.","Clicking through from courses.map to the data file to show nothing is invented.","Appending two new courses to data.js and watching both cards render."],projectSteps:["Added id to every course object","Replaced per-index cards with a single courses.map render","Passed key={course.id} on each CourseCard"]},{episode:25,title:"Understanding List Keys",section:"Rendering & Lists",videoId:"gSRMzXQBqvI",url:"https://www.youtube.com/watch?v=gSRMzXQBqvI",duration:"2:33",summary:"A short chat about list keys: the key is like a national ID that lets React identify each element regardless of its position in the list, so deletions and reorders render correctly. He also puts the course id into the DOM as card-<id> on each card div, and shows the console warning when the key is removed.",topics:[{title:"What the key is for",detail:"A unique identity per element (like a national ID). When course #5 (Git) is deleted, GitHub takes its visual spot, but React still knows which element is which through the key and re-renders correctly. Deleting, swapping and reordering are all tracked by key, not position."},{title:"Keys are required",detail:"Removing key={course.id} from the mapped CourseCard produces React's warning — the key must be present on list items."},{title:"Using the id in the DOM too",detail:"The object's id is also rendered into the card's HTML id via template literals: id={`card-${id}`}, producing card-1, card-2, ... — handy for inspecting that every element carries its identity."},{title:"Full understanding comes later",detail:"Deeper key experiments (why position-independent identity matters) are promised for later practical lessons."}],instructorExamples:["Deleting the Git course (#5) and watching GitHub (#6) slide into its place while React keeps identities straight.","Inspecting the rendered cards to see card-1 through card-6 in the DOM."],projectSteps:["Added id={`card-${id}`} to the CourseCard wrapper div"]},{episode:26,title:"Filtering Courses",section:"Rendering & Lists",videoId:"f6juP1NV23I",url:"https://www.youtube.com/watch?v=f6juP1NV23I",duration:"4:02",summary:"Filtering lists: the filter() higher-order function refresher, showing only special courses (HTML, React, GitHub), chaining filter().map() directly inside the JSX, and a second example filtering free courses (price === 0). He stresses this is plain JavaScript, not React magic.",topics:[{title:"filter() refresher",detail:"filter runs a condition on every element and returns only those that pass: courses.filter(course => course.isSpecial === true). Logged result: three courses — HTML, React, GitHub. (map, filter and reduce were the higher-order functions to review from the JS course.)"},{title:"Arrow shorthand",detail:"The concise body without braces/return works here exactly as with map."},{title:"Chaining filter + map in JSX",detail:"{ courses.filter(course => course.isSpecial).map(course => <CourseCard ... />) }: each course is checked, passers flow straight into map and render; failures drop out. One chain, or keep the filter in a separate variable above the return — both shown."},{title:"This is JavaScript, not React",detail:"filter and map are JS higher-order functions; React only renders what they return."},{title:"Second condition example",detail:"course.price === 0 filters the free courses — React comes out as the free one."}],instructorExamples:["specialCourses logged to the console: HTML, React, GitHub.","Swapping the isSpecial condition for price === 0 to show only free courses."],projectSteps:["Filtered the rendered list to special courses via filter().map() chain","Re-filtered by price === 0 to show only free courses"],note:"This episode's transcript was only available in the original Arabic; extracted directly from it."},{episode:27,title:"Handling Empty Lists",section:"Rendering & Lists",videoId:"RPUt1jhXrm4",url:"https://www.youtube.com/watch?v=RPUt1jhXrm4",duration:"6:38",summary:"Handling empty lists: when a filter matches nothing it returns an empty array, and the user needs a clear message instead of a blank area. Multi-line ternary formatting with wrapping parentheses, and the length > 0 condition deciding between the list and a 'no courses' message.",topics:[{title:"The empty-result problem",detail:"A user filters for free courses; if none match, filter returns an empty array and the page shows nothing — no way to tell whether it's empty or broken. You must handle this case with a message."},{title:"Multi-line ternary layout",detail:"For big true/false branches: condition on its own line, then ( true content ) and ( false content ) each wrapped in parentheses across lines. Pure formatting, keeps long JSX readable."},{title:"The length condition",detail:"filtered.length > 0 ? ( render the mapped cards ) : ( 'We have no big courses' message ). An empty array has length 0 — a reliable, explicit check."},{title:"Test data",detail:"'Big courses' = courses with lessons > 100 (none — triggers the empty message); changing to > 50 matches JS (70) and React (80) and renders the cards."}],instructorExamples:["Toggling the lessons threshold between 100 (empty message) and 50 (two cards) to prove both branches.","console proof that the filtered array's length is 0 when nothing matches."],projectSteps:["Filtered big courses and rendered them only when the result is non-empty","Added the empty-state message in the false branch"],note:"He points out this combined code would terrify a day-one learner — by this lesson you write it easily, which is the point of the step-by-step buildup."},{episode:28,title:"Create Stats Component",section:"Rendering & Lists",videoId:"pjVTmmIpb_I",url:"https://www.youtube.com/watch?v=pjVTmmIpb_I",duration:"7:33",summary:"Creating a Stats component: passing the courses array down and computing live counts — total courses (length), free courses (filter price, with the ?? fallback for a missing price key), and special courses (filter isSpecial) — more deliberate practice on props, destructuring and higher-order functions.",topics:[{title:"Stats component idea",detail:"A stats box above the courses showing numbers like total courses, free courses, special courses. New component, exported and rendered in App, receiving the courses array as a prop; destructured on receipt and console-verified."},{title:"Total count",detail:"courses.length is the total."},{title:"Free count with a data pitfall",detail:"courses.filter(c => c.price === 0).length undercounts: a course whose price key is missing entirely isn't 0, it's undefined. The default value from lesson 15 lives in CourseCard, not here — don't mix them up. Fix: nullish coalescing, (c.price ?? 0) === 0, so a missing price counts as free."},{title:"Special count",detail:"Same pattern with isSpecial === true: filter then length. Result on the current data: 6 total, 3 special."},{title:"Same defenses apply",detail:"If the incoming stats data itself could be empty/missing, apply the same guards (defaults, empty-state handling) learned for the cards."}],instructorExamples:["The free-count bug live: removing a course's price key makes the count wrong until ?? 0 fixes it.","Ctrl+click on the passed prop to jump to the data source."],projectSteps:["Created the Stats component and passed courses into it","Computed and displayed total, free and special course counts","Handled the missing-price case with ?? 0"],note:"Auto-translation dropped many code identifiers; the computations and the ?? fix are as demonstrated."},{episode:29,title:"Events Introduction",section:"Events",videoId:"AZDtlbnkbFI",url:"https://www.youtube.com/watch?v=AZDtlbnkbFI",duration:"2:22",summary:"Events introduction: the same events known from JavaScript (click, paste, select...) — nothing new. He wires a button's onClick to a function that prints the course name to the console, just to establish the idea before going deeper.",topics:[{title:"Events are the JS events you know",detail:"Click, paste, select-box changes — no new concept, now used inside React components."},{title:"First onClick",detail:"Define a function whose job is one action (here: print the course name to the console), then attach it to a button with onClick={functionName}. 'When I click it, run this function' — the naming says it."},{title:"Reading data from the closure",detail:"The handler prints the course's data from the surrounding scope — a first taste of handlers acting on component data."}],instructorExamples:["A button on the card that prints the course name on every click, right under the new stats box."],projectSteps:["Added a button to the course card and wired onClick to a console-logging function"],note:"Intro-only lesson by design."},{episode:30,title:"Passing Arguments To Event Handlers",section:"Events",videoId:"ehRNEYZSbdk",url:"https://www.youtube.com/watch?v=ehRNEYZSbdk",duration:"3:40",summary:"Passing arguments to event handlers: the terminology (onClick prop, event handler), why onClick={handler('msg')} fires immediately on render, and the arrow-function wrapper (onClick={() => handler('msg')}) that defers the call to click time. Two buttons send different messages to one shared handler.",topics:[{title:"Terminology",detail:"onClick is a prop you pass to React telling it what to execute when the event occurs; the function you trigger is the event handler — it performs an action when the chosen event happens. All covered before in the JS course."},{title:"The immediate-invocation trap",detail:"Writing onClick={handleClick('Hello')} calls the function while the component renders — it runs as soon as the page opens, before any click. Demonstrated live."},{title:"Arrow-function wrapper",detail:"onClick={() => handleClick('Hello')}: the arrow function does nothing at render time; on click it calls the handler with your argument. This is why handlers with arguments are always wrapped."},{title:"One handler, many senders",detail:"A 'Save Course' button sends 'Save Course' and a 'Share Course' button sends 'Share Course' to the same function, which prints whichever message arrived — the argument lets one handler serve many actions."}],instructorExamples:["The console message appearing on page load when the handler is passed with parentheses — the bug the arrow wrapper fixes.","Save and Share buttons both calling the same handler with different messages."],projectSteps:["Refactored the click handler to take a message parameter","Wired two buttons through arrow-function wrappers with different arguments"]},{episode:31,title:"Understanding The Event Object",section:"Events",videoId:"EFwc9fDexLw",url:"https://www.youtube.com/watch?v=EFwc9fDexLw",duration:"3:38",summary:"Understanding the event object: the handler automatically receives an event object on click, and from it you can read the event type (e.type → 'click', a PointerEvent) and the clicked element via e.currentTarget — then use it like any DOM element (textContent, className, add classes).",topics:[{title:"The event object arrives by itself",detail:"With onClick={showInfo} and function showInfo(e), React passes the event object on click — no argument passing needed. console.log(e) shows the full object in the console."},{title:"Reading the event",detail:"e.type is the event name ('click'); the object itself is a PointerEvent. Everything about what happened lives on it."},{title:"currentTarget",detail:"e.currentTarget is the element you clicked. Once you hold it, it's a normal DOM element: read its textContent, its className, or add a class to it — demonstrated by printing the button's text ('show event info') and class ('show')."},{title:"Why it matters",detail:"Knowing what event occurred and where lets you take different actions per event — the basis of games and complex interactions (click vs double-click vs right-click). Explained in depth in the JS course."}],instructorExamples:["Drilling into the logged event object to find type and currentTarget among its properties.","Reading the button's own text and class list from e.currentTarget."],projectSteps:["Replaced the two buttons with one 'Info' button","Logged and inspected the event object, its type and currentTarget"]},{episode:32,title:"Event Propagation",section:"Events",videoId:"DLN7diHRud0",url:"https://www.youtube.com/watch?v=DLN7diHRud0",duration:"3:42",summary:"Event propagation (bubbling): clicking a button inside a card fires both the button's handler and the card's onClick, because the event bubbles up through parents. Stopping it with e.stopPropagation() in the child's handler so only the button's action runs.",topics:[{title:"Bubbling",detail:"An event on a child element propagates upward through its parents. With onClick on the card and onClick on the button inside it, clicking the button triggers the button's function and then the card's function — the event keeps rising until it finds the parent's handler."},{title:"Demo setup",detail:"The card gets an onClick that logs a message; clicking anywhere on the card (including the button area) logs it — proof the click reaches the parent."},{title:"stopPropagation",detail:"In the child's handler, take the event parameter and call e.stopPropagation() — no autocomplete, memorize it. Now the button's click runs only the button's function; clicking elsewhere on the card still runs the card's function."},{title:"Why it's important",detail:"Far more important than it looks in this simple demo; the groundwork is being laid for later lessons where nested interactive elements are everywhere."}],instructorExamples:["Clicking the button and watching both messages log (button's, then card's) before the fix.","After stopPropagation: button click logs only its own message, card body click still logs the card's."],projectSteps:["Added a card-level onClick handler","Stopped the button's event from bubbling with e.stopPropagation()"]},{episode:33,title:"What Is State ?",section:"State",videoId:"ywmqJ5QZ5N4",url:"https://www.youtube.com/watch?v=ywmqJ5QZ5N4",duration:"7:24",summary:"What is state — the theory lesson. State is the current condition of a thing; in React it is the data React reserves for a component so it survives between renders. Shopping-cart and dark/light-mode examples, 'state is the component's memory', each component owns its state, and updating state makes React re-render just the affected part.",topics:[{title:"The word 'state'",detail:"Means the current condition of something (its meaning comes from context: state of California vs state of the application). In React: the state of a specific thing in your UI."},{title:"Shopping cart example",detail:"Add a product, keep browsing, add another; open the cart and everything is there; increase a product from 1 to 2 or remove it. The cart's contents persisting and updating is exactly the state idea."},{title:"Dark/light mode example",detail:"Flip the site from light to dark and it stays dark as you move between pages — the mode is stored in state."},{title:"State = component memory",detail:"Data React reserves for the component that travels with it between renders. Each component has its own state; a component with nothing changing needs no state at all."},{title:"Update → re-render",detail:"Updating state asks React to re-render the component — only the modified part, not the whole page. The likes counter picture: button → update function changes count 0→1 → React re-runs the component function, recalculates, and updates just that paragraph in the DOM to reflect the new data."},{title:"Theory is a warm-up",detail:"If none of this clicked yet, that's fine — it exists so the practical code in the next lessons feels familiar. Behind-the-scenes storage details come later."}],instructorExamples:["E-commerce cart: add products, change quantities, remove — state persists across pages.","Likes counter diagram: increase button, update function, count 0→1, paragraph re-rendered alone."],projectSteps:[],note:"This episode's transcript was only available in the original Arabic; extracted directly from it."},{episode:34,title:"Create A Counter With useState Hook",section:"State",videoId:"TtC0m3eL7GY",url:"https://www.youtube.com/watch?v=TtC0m3eL7GY",duration:"8:35",summary:"Building a counter with the useState hook: what useState returns (a value and its updater function), array destructuring to name them [count, setCount], the initial value, and wiring an Increase button — including why the updater is wrapped in its own function instead of being called directly in onClick.",topics:[{title:"Counter component setup",detail:"New Counter component file, exported and rendered in App below the courses; old demo data removed."},{title:"useState",detail:"import { useState } from 'react'. Calling useState(0) returns an array of two elements: the current value (starts at the initial value 0) and the function that manages that value. Curious learners can jump into React's source to see how it's built — not recommended for beginners."},{title:"Array destructuring",detail:"const [count, setCount] = useState(0) names the two returned elements. Changing the initial value to 20 makes the console show 20 — proof of which element is which."},{title:"The increase flow",detail:"A handleIncrease function calls setCount(count + 1); the button's onClick runs handleIncrease. Clicking increments 1, 2, 3...; a page refresh resets to the initial value (persisting state comes later)."},{title:"Why wrap in a function",detail:"onClick={setCount(count + 1)} would call the updater during render — React literally errors that you can't update during render. Same lesson as the events videos: wrap in a function so it runs on click, not at render. After showing it, he inlines the arrow wrapper and drops the extra function: the whole counter logic is one line."}],instructorExamples:["Logging the two elements useState returns to see value + function.","React's own 'too many re-renders / cannot update during render' error proving the direct-call trap."],projectSteps:["Created the Counter component with useState(0)","Increase button increments via setCount(count + 1)","Verified re-render on each click and reset on refresh"]},{episode:35,title:"Use State To Show And Hide Counter",section:"State",videoId:"Iaip7xVczWY",url:"https://www.youtube.com/watch?v=Iaip7xVczWY",duration:"7:27",summary:"Using state to show and hide the counter: a Decrease button first, then an isVisible state with Show/Hide buttons, the ternary and && render patterns, proving state updates even while hidden, and finally merging both buttons into one toggle button with setIsVisible(!isVisible) whose label is derived, not stored.",topics:[{title:"Decrease button",detail:"Copy the Increase button, change the text to Decrease and the update to count - 1. No negative-number guard yet — noted as missing logic."},{title:"React DevTools state view",detail:"The Components tab shows the Counter's live state values; both states (count and visibility) appear and update there."},{title:"isVisible state",detail:"const [isVisible, setIsVisible] = useState(true) — initial value depends on your idea: he wants the counter visible at first. Show button: setIsVisible(true); Hide button: setIsVisible(false). Paragraph rendered with isVisible ? <p>...</p> : null, then the && equivalent."},{title:"State lives independent of visibility",detail:"Increasing the counter while its paragraph is hidden works fine (count reached 22 while hidden); Show reveals the current value. State is the component's memory, on or off screen."},{title:"One toggle button",detail:"Two buttons is wrong UX; use one: onClick={() => setIsVisible(!isVisible)} — 'not isVisible' flips the current boolean (true→false→true). This toggle technique will be used constantly."},{title:"Derive, don't store",detail:"The button's text is a ternary in the JSX: isVisible ? 'Hide' : 'Show'. The label is derived from state, never stored in state itself."}],instructorExamples:["Counting up to 22 with the paragraph hidden, then showing it to reveal 22.","Button text switching Hide→Show→Hide as the box toggles."],projectSteps:["Added Decrease button","Added isVisible state with Show and Hide buttons","Merged into a single toggle button with a derived label"],note:"This episode's transcript was only available in the original Arabic; extracted directly from it."},{episode:36,title:"Toggle Course Description With State",section:"State",videoId:"3tZ0L758Fl8",url:"https://www.youtube.com/watch?v=3tZ0L758Fl8",duration:"8:57",summary:"Applying show/hide per course card: each card gets a description field and its own toggle button, proving state is independent per component instance — and a bonus exercise, invented live, to hide the button entirely for courses that have no description.",topics:[{title:"Per-card state",detail:"Adding a description to the course data and a Show/Hide Description button to CourseCard gives every card its own independent state: toggling one card never affects the others, because each rendered component instance owns its state."},{title:"Naming states descriptively",detail:"Name the state after what it controls (e.g. showDescription) — not a long name, a clear one."},{title:"Hidden by default",detail:"This time the initial value is false: descriptions start hidden, the button reads 'Show Description'."},{title:"Plumbing the new field",detail:"The description travels data.js → prop → destructured variable → conditional paragraph; the button label flips with the same ternary pattern."},{title:"Exercise: no description, no button",detail:"Courses without a description shouldn't show the button at all. Solution: { description && <button>... } — the button renders only when the field exists. Adding a description to the React course makes its button appear instantly."}],instructorExamples:["Toggling three cards independently to prove state isolation.","The React course gaining a button the moment a description is added to its data — he had the viewer pause and solve it first."],projectSteps:["Added description to course data and piped it through props","Per-card show/hide description toggle","Conditionally rendered the button only when a description exists (the same true/false conditional-render logic from earlier lessons)"],note:"Auto-translation dropped some identifiers; the state/props flow is as demonstrated. The transcript names the toggle condition inconsistently (auto-translation); the topic follows the video title and the description field he adds in this lesson."},{episode:37,title:"Change Styles Based On State",section:"State",videoId:"a0yvIwUbiBY",url:"https://www.youtube.com/watch?v=a0yvIwUbiBY",duration:"5:01",summary:"Changing styles based on state: the counter gets a full visual refresh, and the count badge switches color by value — blue at zero, green above zero, red below zero — by computing a class name from the count state with if/else-if conditions.",topics:[{title:"Prepared classes",detail:"Three CSS classes are ready in the counter's CSS file: 'zero' (default blue), 'positive' (above zero, green), 'negative' (below zero, red). The point is the React logic, not the CSS."},{title:"Compute the class from state",detail:"let countClass = 'zero' as the default; if (count > 0) countClass = 'positive'; else if (count < 0) countClass = 'negative'. The condition runs against the count state on every render."},{title:"Combining classes",detail:"The badge paragraph needs both its base 'badge' class and the state class: className built as a string containing 'badge' plus the computed variable."},{title:"No state for the color",detail:"DevTools shows only two states (count, show/hide) — the color is derived from count, not stored. Derived values never get their own state."},{title:"Suggested exercises",detail:"Set a specific class at a specific number; show a message when the count reaches a target. Same conditional pattern, self-driven practice."}],instructorExamples:["Counting up: badge turns green; back through zero: blue; below zero: red — with DevTools open watching the state drive it."],projectSteps:["Redesigned the counter and page styling","Badge class now switches zero/positive/negative from the count state"]},{episode:38,title:"Reset And Limit Counter With State",section:"State",videoId:"nVdDpa73HA4",url:"https://www.youtube.com/watch?v=nVdDpa73HA4",duration:"5:32",summary:"Reset and limit logic for the counter: a Reset button that sets count straight to zero, disabling buttons with the disabled attribute driven by state conditions (Reset and Decrease off at zero, Increase off at the cap), and why >= 10 beats === 10 when other code paths could change the value.",topics:[{title:"Reset button",detail:"A third button: setCount(0) unconditionally — no adding or subtracting, just set the value to zero."},{title:"disabled driven by state",detail:"At count 0 the Reset button shouldn't be clickable: disabled={count === 0}. Same condition on Decrease so the counter never goes negative — the missing guard from the earlier lesson."},{title:"Capping the Increase",detail:"Ten products max: disabled={count === 10} stops Increase at 10."},{title:"=== vs >= for safety",detail:"If the only way count changes is this button, === 10 is fine. If anything else could push it past (a glitch to 11), the === cap silently fails and counting runs away; >= 10 keeps the button disabled until the value drops back below the cap."},{title:"CSS prep habit",detail:"Styles for planned lessons (including the disabled look) are prepared before recording; mid-video ideas get styled after and shown next lesson."}],instructorExamples:["Increasing to 10 locks Increase; resetting returns to zero and locks Reset and Decrease.","The 'count to a billion' failure mode if the cap only checks equality."],projectSteps:["Added Reset button setting count to 0","Disabled Reset/Decrease at 0 and Increase at the 10 cap","Prepared disabled-button styles"]},{episode:39,title:"Update Text With State",section:"State",videoId:"G6u_ucK9PfQ",url:"https://www.youtube.com/watch?v=G6u_ucK9PfQ",duration:"4:30",summary:"Updating text with state: a Name Preview mini-app — a controlled input whose value lives in state, onChange reading e.target.value into setName on every keystroke, a live preview paragraph, and a Clear button that empties the state.",topics:[{title:"Preview component",detail:"New component file with useState imported from React; const [name, setName] = useState('') — the input's initial value is an empty string."},{title:"Controlled input",detail:"The input's value={name} ties it to state, and onChange={(e) => setName(e.target.value)} feeds every keystroke back into state — the same e.target from the events lessons, now reading .value."},{title:"Live preview",detail:"A paragraph renders {name} below the input, updating on every keystroke."},{title:"Clear button",detail:"A button calling setName('') empties the input and preview at once."},{title:"Trivial app, serious concept",detail:"This exact pattern scales to real projects; big apps are these small ideas composed — don't be intimidated by more code around them."}],instructorExamples:["Typing in the field and watching the preview mirror it live.","Clear button emptying both input and preview."],projectSteps:["Built the Name Preview component with a controlled input","Added live preview paragraph and Clear button","Rendered it in App below the form area"]},{episode:40,title:"Search And Filter Courses With State",section:"State",videoId:"W8Op0sWshWk",url:"https://www.youtube.com/watch?v=W8Op0sWshWk",duration:"7:04",summary:"Searching and filtering courses with state: six more courses added to the data, a search input in App feeding a search state, filter + toLowerCase + includes to match course titles, rendering filteredCourses instead of courses, and piping the filtered list into the Stats component so the numbers follow the search.",topics:[{title:"Setup notes",detail:"Six extra courses added for realistic searching; new HTML classes and CSS are provided on the lesson page of the Elzero platform (link in the video description)."},{title:"The concept is not trivial",detail:"The Name Preview looked trivial, but 'type here, filter there' is the foundation of real search/filter features."},{title:"Search state",detail:"const [search, setSearch] = useState('') — empty string means 'not searching yet', so all courses show initially."},{title:"Case-insensitive matching",detail:"const filteredCourses = courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase())): typing 'HT' keeps HTML (title contains 'ht') and drops CSS. Both sides lowercased to avoid case issues."},{title:"The input",detail:"A label + text input above the list; onChange takes e.target.value into setSearch, exactly like the Name Preview. The rendered list switches from courses to filteredCourses."},{title:"Live stats",detail:"Passing filteredCourses (instead of courses) into the Stats component makes the statistics update as you search — one line, huge effect."}],instructorExamples:["Search 'H' leaves only HTML; search 'IT' leaves Git and GitHub (vs PHP, TypeScript, Command Line for other terms).","Stats recomputing live as the search narrows the list."],projectSteps:["Added search state and input to App","Filtered course titles case-insensitively","Rendered filteredCourses and fed them to Stats"]},{episode:41,title:"Filter Courses By Type And Price",section:"State",videoId:"_pCZM2kwuW0",url:"https://www.youtube.com/watch?v=_pCZM2kwuW0",duration:"12:54",summary:"Filter by course type: a select box (All / Free / Paid) driven by a typeFilter state, the filter logic with early returns and a fall-through 'return true' for 'all', and the crucial insight that the type filter must run on the search-filtered list, not the original courses, so both filters compose.",topics:[{title:"typeFilter state and select box",detail:"const [typeFilter, setTypeFilter] = useState('all'); a select with options all/free/paid, its value bound to the state and onChange writing e.target.value back — same controlled-input pattern as the search field."},{title:"The filter logic",detail:"Filter the list with: if (typeFilter === 'free') return course.price === 0; if (typeFilter === 'paid') return course.price > 0; return true. The final return true is the trick: 'all' never enters either if, so every course passes."},{title:"Walk-through of each branch",detail:"Step-by-step trace: choosing 'free' enters the first if and keeps or drops each course by price; choosing 'paid' skips to the second if; choosing 'all' skips both and returns everything."},{title:"Compose filters in the right order",detail:"The type filter reads from filteredCourses (the search result), not the original courses — otherwise choosing a type silently discards the search. Chained this way, search and type update together live; DevTools shows both states."},{title:"Numbers on screen",detail:"With 12 courses: 3 free, 9 paid. Searching 'IT' leaves Git + GitHub (neither free); 'L' leaves two free + the paid HTML; stats follow whichever list you pass them."},{title:"Naming is a science",detail:"His own names (filteredCourses vs typeCourses) are teaching-shot names, not by-the-book; in real projects pick names that say exactly what each list holds — bad naming misleads even its author."}],instructorExamples:["Typing 'IT' with type=free showing nothing (an empty state worth handling), type=paid showing two.","Letter 'L': two free courses + paid HTML under 'all'; one course under 'paid'."],projectSteps:["Added typeFilter state and the All/Free/Paid select","Filtered by price rules with the return-true fall-through","Chained the type filter onto the search-filtered list and re-pointed Stats"]},{episode:42,title:"Filter Special Courses With Checkbox",section:"State",videoId:"x3yOW8o0f3U",url:"https://www.youtube.com/watch?v=x3yOW8o0f3U",duration:"7:40",summary:"The third filter — a 'special courses' checkbox — and the full integration of all filters working together (search text + type select + special checkbox), plus a new 'paid' counter added to the Stats component. Final filters lesson; the naming caveat and his no-script teaching approach close it out.",topics:[{title:"Special-only checkbox state",detail:"A boolean state (default false = show everything) toggled by a checkbox: checked means 'only special courses'. Same pattern as the type filter: if the flag is on, keep courses with isSpecial === true; if off, return every course."},{title:"Checkbox wiring",detail:"The checkbox is a controlled input like the others: its checked value comes from the boolean state and onChange flips it — no id/name attributes needed for the demo."},{title:"All filters composed",detail:"Search text, type select and special checkbox all chain onto the same list and re-render together; every combination works (e.g. special + free shows only Command Line; special shows Command Line and GitHub)."},{title:"Stats extended to four",detail:"The Stats component gains a paid counter (price > 0) alongside total, free and special; stats receive the fully filtered list, so 'total' means the total after filtering — 12/3 free/9 paid with no filters, shrinking as filters apply."},{title:"Teaching without a script",detail:"Over 90% of the ideas come to him as he records — by design, so viewers see real mistakes, fixes and research. Excuse the naming; in company code it would be review-grade."}],instructorExamples:["Checking 'special' after searching: only the special courses within the current search results remain.","Stats reading total 12, free 3, paid 9, special 5 unfiltered — and dropping to 1/1/0/1 under special+free."],projectSteps:["Added the special-only checkbox and its boolean state","Composed search + type + special filters on one list","Added the paid counter to Stats"],note:"Auto-translation dropped several identifiers; filter semantics are as demonstrated. This ends the filters arc."},{episode:43,title:"Combine Course Filters",section:"State",videoId:"0l34u8su4MY",url:"https://www.youtube.com/watch?v=0l34u8su4MY",duration:"13:55",summary:"Merging the three separate filters (search text, free/paid select, special checkbox) into one allFilteredCourses list. Instead of searching for matches, each condition throws out the courses you do not want with return false, and whatever remains is shown. He also covers whether to keep filters separate or combine them, and a mistake with the search condition fixed by negating it with !.",topics:[{title:"Separate or combined filters",detail:"There is no right or wrong: it depends on your logic. Separate filters are easier to test case by case; with very complex logic, merging everything at once can let a case slip by unnoticed. Here the three filters (search text, free/paid, special only) get merged into one."},{title:"One allFilteredCourses variable",detail:"A new allFilteredCourses variable runs .filter() on the main courses data, and the old separate filtered lists are no longer used. First he logs each course to the console and returns true, so every course stays. Then he passes allFilteredCourses to both the Stats component and the courses list on the page."},{title:"Early return: remove what you do not want",detail:"Instead of looking for the courses that match, the callback reverses the logic: if a course fails a condition, return false and it is removed. Whatever is left at the end is the data you need. The callback ends with return true for every course that survives."},{title:"Search condition and the ! fix",detail:"Checking whether the lowercased title includes the search text and returning false removes the matching courses, the opposite of what is wanted (typing 'tm' removes the HTML course). Negating the condition with ! fixes it: return false when the title does not include the search text. Typing 'it' then leaves only Git and GitHub."},{title:"Free/paid and special conditions",detail:"Each filter removes a course only when two things are true. Free selected and the price is not zero: remove. Paid selected and the price equals zero: remove. Special only checked and the course is not special (isSpecial is false): remove. The free option shows three courses, two of them special."},{title:"All filters together",detail:"He tests the filters combined: free or paid, plus special only, plus a search letter all work on the same list at once. His closing advice: when you are stuck finding what to show, throw out what you do not want first and work with what is left."}],instructorExamples:["Typing 'it' in the search box: only Git and GitHub remain.","Selecting 'free': three courses remain, and two of them (Command Line and React) are special.","Using the first (wrong) condition without !: typing 'tm' removes the HTML course instead of keeping it."],projectSteps:["Created allFilteredCourses with .filter() on the main courses data and passed it to Stats and the course list","Rewrote the search, free/paid and special conditions as early return false checks","Fixed the search condition by negating it with !"],note:"Built from the original Arabic transcript of the video, plus the code on screen in lessons 44 and 45 (variable names such as allFilteredCourses checked there)."},{episode:44,title:"Reset All Course Filters",section:"State",videoId:"rZa8sfNb6gQ",url:"https://www.youtube.com/watch?v=rZa8sfNb6gQ",duration:"4:32",summary:"A Reset button that returns all three filters (search text, free/paid select, special-only checkbox) to their defaults in one click, and is disabled when the filters are already at their defaults. He then moves the logic inline into the button's attributes.",topics:[{title:"A resetFilters function",detail:"One function controls several states at once and returns them to their defaults: setSearch sets the search back to an empty value, setTypeFilter sets the free/paid filter back to 'all', and setSpecialOnly sets the special checkbox back to false."},{title:"The Reset button",detail:'A button labeled Reset is added after the label, with type="button" and onClick set to the function. Clicking it brings everything back to how it was.'},{title:"Disable the button at defaults",detail:'The button gets a disabled attribute that is true only when every state is at its initial value: search === "" && typeFilter === "all" && !specialOnly. Breaking any one of these conditions enables the button again.'},{title:"Doing it inline",detail:"He comments out the separate function and writes the same logic inside an arrow function on the button, so everything about the button lives in one place. The old function stays commented in the code for the platform and is removed later. The disabled condition relies only on the state values."}],instructorExamples:["Typing a search, picking a type and ticking special, then clicking Reset: everything returns to the default view.","With all filters at their defaults, the Reset button is disabled."],projectSteps:["Created a resetFilters function that sets search to empty, type filter to 'all' and special-only to false","Added a Reset button with onClick calling it","Added a disabled condition that checks all three states are at their defaults","Moved the reset logic into an inline arrow function on the button"],note:'Transcript and code checked against the code frames on screen in the video. The reset logic ends up inline on the button: onClick={() => { setSearch(""); setTypeFilter("all"); setSpecialOnly(false) }} and disabled={search === "" && typeFilter === "all" && !specialOnly}.'},{episode:45,title:"Extract Course Filters Component",section:"State",videoId:"ntfYhw2jE38",url:"https://www.youtube.com/watch?v=ntfYhw2jE38",duration:"7:26",summary:"Moves the whole filter block (search, free/paid select, special checkbox, Reset) out of App into its own CoursesFilter component in src/components. State stays in App and is passed down as props. The CSS moves to its own file. A review of components, props and organizing code.",topics:[{title:"Why extract it",detail:"A review lesson: components, props sent from parent to child, and organizing code. The filter block (the div with class courses-search) should not live in App in its current form, so it is cut out and given its own component."},{title:"A new CoursesFilter component",detail:"A new file src/components/CoursesFilter.jsx with function CoursesFilter that returns the cut JSX, exported as default. At first it starts with props as the parameter and a console.log(props), with the parts that need data temporarily commented out so nothing errors."},{title:"Passing the state down as props",detail:"In App he imports CoursesFilter and places it right under Stats where the filter was: <CoursesFilter search={search} setSearch={setSearch} typeFilter={typeFilter} setTypeFilter={setTypeFilter} specialOnly={specialOnly} setSpecialOnly={setSpecialOnly} />. He logs props to see what arrives, then destructures them in the parameters: { search, setSearch, typeFilter, setTypeFilter, specialOnly, setSpecialOnly }."},{title:"Moving the CSS",detail:"The filter rules (courses-search, courses-search-label, courses-search-controls and the rest) are cut from App.css into a new courses-filter.css next to the component, imported in CoursesFilter.jsx. App.css keeps only the rest, such as the .courses grid. He checks in the browser that everything still looks the same."},{title:"useState stays in App",detail:"CoursesFilter does not call useState: the state and its setters stay in App, which sends them to the child. App is much shorter now, and he says the filtering logic could be shortened further by moving it elsewhere, which he leaves for a later lesson."}],instructorExamples:["Typing 'it' with Paid Courses selected: Git and GitHub remain; stats show Free 0, Paid 2, Special 1.","Free, paid, special-only and Reset all still work from the new component, and the page looks the same."],projectSteps:["Created src/components/CoursesFilter.jsx and moved the filter markup into it","Imported it in App under Stats and passed search, typeFilter and specialOnly with their setters as props","Destructured the props in the component parameters","Moved the filter CSS from App.css into courses-filter.css and imported it in the component"],note:"Transcript and code checked against the code frames on screen in the video (file and prop names verified on screen)."},{episode:46,title:"Introduction To Routing And Setup",section:"Routing",videoId:"DgS-WeSxoo0",url:"https://www.youtube.com/watch?v=DgS-WeSxoo0",duration:"6:47",summary:"First lesson of the routing series. Why routing exists (static sites with one folder per page vs dynamic sites vs routes you fully control), then installing React Router, wrapping the app in BrowserRouter in main.jsx, and adding the first two Route elements inside Routes in App.jsx to see that a route simply returns an element.",topics:[{title:"Why routing",detail:"The goal of the series: create separate pages and route to them, so the content built so far (counter, name preview, courses and filters) can later live in its own place and be explored one piece at a time. After this, the course returns to state and more advanced experiments."},{title:"Static site vs dynamic site vs routes",detail:"Static store: a products folder with one page per product (100 products = 100 pages), and a special folder for special products, so editing a shared header or footer means editing every page. Dynamic site (PHP example): one product.php?id=100 fetches the product from the database, changing 100 to 120 changes the content. Routing in React gives that same freedom: you decide the route yourself (/products, /vip and so on) without creating folders."},{title:"Key terms in this lesson",detail:`Routing: showing a different page or content for each URL path. Router (React Router): the library that does routing in React, installed as the react-router package. Route: one rule that connects a path to an element to show. Routes: the container that holds all the Route elements and picks the one that matches the URL. BrowserRouter: the router component that makes the app follow the browser address bar, wrapped around App once, in main.jsx. path: the URL part a Route matches ("/" is the home page, also called the index). element: what the Route returns when its path matches. package.json: the file that lists the project's packages and their versions, where you confirm react-router was installed. StrictMode: the React wrapper already in main.jsx that helps catch mistakes during development; BrowserRouter goes inside it. Static site: ready-made files, one page per file or folder. Dynamic site: one program builds each page on request from data (a database).`},{title:"Installing React Router",detail:"Run npm i react-router and check package.json for the package and its version. The two files used are main.jsx and App.jsx. He tells you to rewatch the early lesson that explains how main and App point to each other."},{title:"BrowserRouter in main.jsx",detail:"In main.jsx: import { BrowserRouter } from 'react-router', then wrap <App /> with <BrowserRouter> inside <StrictMode> so routes can be used anywhere in the app."},{title:"Routes and Route in App.jsx",detail:'In App.jsx: import { Routes, Route } from "react-router". <Routes> is the container for all routes. Each <Route> needs a path. path="/" is the home page (the index); path="/test" is a second route. A route does not move you anywhere: it only returns the element you give it when the URL matches.'},{title:"Testing the idea",detail:"Temporary elements are returned just to prove the paths work. Opening /test shows its element, and going back to / shows the other one. Without any matching Route nothing extra is returned and the page stays as it was. He removes the test and returns the page to how it was; the real pages come in the next lessons."}],instructorExamples:["Static store: isamstore.com/products and /special as folders full of product pages.","Dynamic PHP version: product.php?id=100 then id=120 loads a different product from the database.",'Route path="/" returns <h2>Home Page</h2> and path="/test" returns <h2>Test Page</h2> (temporary, to check the routes work).'],projectSteps:["Ran npm i react-router and checked package.json","In main.jsx imported BrowserRouter from 'react-router' and wrapped <App /> with it inside StrictMode",'In App.jsx imported Routes and Route from "react-router"','Added a <Routes> block under <main> (above Stats and CoursesFilter) with Route path="/" and Route path="/test" returning temporary h2 elements',"Checked / and /test in the browser, then removed the test route and went back to the previous page"],note:"Auto-translated English transcript (original Arabic) checked against the code frames on screen: package name react-router, BrowserRouter, Routes and Route, and the two test routes were read from the editor. The exact placement of the Routes block was seen only while he was typing it, and the ending cleanup is described loosely in the transcript."},{episode:47,title:"Create Pages And Connect Them To Routes",section:"Routing",videoId:"ujslUGKdhYk",url:"https://www.youtube.com/watch?v=ujslUGKdhYk",duration:"8:01",summary:"Turns the test routes into real routing: a pages folder with About, Courses and Register pages, one Route per page in App.jsx, and Link from React Router in the navbar so clicking moves between pages instead of typing the address.",topics:[{title:"How routing will work",detail:"Going to /courses or /about should bring the full page into the app, not just an h2 like the test route did. The page content appears inside <main>, between the header and footer. Things already written in App (Stats, CoursesFilter, the courses list, Counter, NamePreview) stay on screen because you put them there yourself; they do not come from the router. Later they are moved into their own pages."},{title:"Pages vs components",detail:"Create a pages folder inside src, next to components. Pages are not components, so keep them apart. Create About.jsx and Courses.jsx there, and as many more as you want."},{title:"Creating the pages",detail:"Each page is a plain function that returns an element, for now an h2: function About() { return <h2>About Page</h2>; } with export default About. Courses is a copy with its own name and text. A third page, Register, is added later in the lesson the same way."},{title:"Connecting pages to routes in App.jsx",detail:`Import the pages in App.jsx, then inside <Routes> use one Route per page: path="/about" with element={<About />} and path="/courses" with element={<Courses />}. Visiting the path shows that page's content in that spot. The Routes block stays in <main>, above Stats and CoursesFilter. The test route and the Home h2 from the last lesson are gone.`},{title:"Link instead of typing the address",detail:`The navbar (components/layout/Navbar.jsx) had plain anchors, <a href="#courses">Courses</a> and <a href="#about">About</a>, inside <nav className="site-nav">. Import Link from react-router and replace them with <Link to="/courses">Courses</Link> and <Link to="/about">About</Link>. Clicking now loads the matching page and the address bar changes. He advises not reading Link's source for now.`},{title:"Third page: Register",detail:'Create Register.jsx, import it in App.jsx, add a Route for it (path "/register", from the transcript) and a Link in the navbar. The header then shows About, Courses and Register. The Home link still goes back to the main page; a custom home page can come later.'},{title:"Recap",detail:"1) Pages live in src/pages. 2) App defines the routes that say which page to load for which path. 3) The navbar, inside the header, uses Link with the to prop so users click instead of typing. More routing topics follow in later lessons."}],instructorExamples:["About page: function About() { return <h2>About Page</h2>; } export default About;",'App.jsx: <Route path="/about" element={<About />} /> and <Route path="/courses" element={<Courses />} /> inside <Routes>.','Navbar: <Link to="/courses">Courses</Link> and <Link to="/about">About</Link> replacing the anchor tags; a Register page and link added the same way.'],projectSteps:["Created src/pages with About.jsx and Courses.jsx (each returns an h2 for now)",'Imported the pages in App.jsx and replaced the test routes with Route path="/about" and path="/courses" inside Routes',"Checked the pages by typing the path in the address bar",'In components/layout/Navbar.jsx imported Link from react-router and replaced the anchors with <Link to="/courses"> and <Link to="/about">',"Added a third page, Register: file, import in App.jsx, Route and navbar Link","The Stats, filters and courses list still render in App; moving them into the pages comes in a later lesson"],note:"Auto-translated English transcript (original Arabic) checked against frames from the video and the instructor's published lesson code. The code confirms the Link edit in Navbar.jsx, the Register route (path /register) and the Courses default export."},{episode:48,title:"Move Courses To Courses Page",section:"Routing",videoId:"UvZI8V4CYQU",url:"https://www.youtube.com/watch?v=UvZI8V4CYQU",duration:"9:05",summary:"Moves the courses list, stats and filters out of App.jsx into the Courses page. App keeps only the layout (Header, Footer), main and the Routes; the page imports get new ../ paths, and the / route shows a temporary Home Page.",topics:[{title:"The idea",detail:"Today the courses app sits in App, so it shows on every page. The goal is to move it into the Courses page: opening /courses shows all courses with their filters, and the home page shows something else. It is mostly cutting and pasting, but it needs focus because one slip breaks it."},{title:"What stays in App, what moves",detail:"Stays in App: the Routes and the page imports, plus Header and Footer (they show on every page) and the main element that holds the routes. Moves to the Courses page: the course cards, the course data, the Stats, Counter, NamePreview and CoursesFilter components, the useState hooks for the filters, and the filter logic. The App.css styles are for the courses only, so they move too (the styling file is cleaned up in the next lesson)."},{title:"Turning the Courses page into the old App",detail:"Take the whole function App, paste it into pages/Courses.jsx in place of the test h2, and rename it Courses with export default Courses. Remove the parts that do not belong there: the Header, the Footer, the main element and the Routes. The rest (stats, filters, the course list) is what the page returns."},{title:"Cleaning App.jsx",detail:"In App.jsx remove what moved: the useState code, the filter code, the data and the extra imports. App keeps Header, main with Routes, and Footer, and imports Layout and the pages."},{title:"Import paths: ./ and ../",detail:"A path starting with ./ means the folder of the current file, and ../ means one folder up. App.jsx is directly in src, so ./components/... works there. Courses.jsx is in src/pages, so the same imports must start with ../ (for example ../components/CourseCard and ../data/courses). With the wrong path the import fails and the page shows nothing; the instructor leaves one wrong on purpose to show the error."},{title:"The Home route",detail:'Opening / with no matching route gives a console warning (No routes matched location). Add a route for it: <Route path="/" element={<h1>Home Page</h1>} />. The real Home page comes later. Then check Home, About, Register and Courses, and the console for errors.'},{title:"Exercise and why components exist",detail:"Some components are only used on the Courses page, for example Stats. Try moving that component's code straight into the page and see how the code looks and whether it gets harder to work with. His point: you do not make a component only to reuse it in many places. It can also be for organization, because a page with all the code inside is hard to read and maintain, while a separate component can be opened and fixed on its own."}],instructorExamples:["Courses.jsx: the old App body, renamed function Courses() with export default Courses, rendering Stats, CoursesFilter, the courses list, Counter and NamePreview.","App.jsx: <Header /> <main><Routes> with routes for /, /about, /courses and /register </Routes></main> <Footer />.","Paths: ./components/CourseCard from src/App.jsx becomes ../components/CourseCard from src/pages/Courses.jsx."],projectSteps:["Moved the Stats, CoursesFilter, course list, Counter and NamePreview, the filter state and the data import from App.jsx into pages/Courses.jsx","Renamed the function to Courses and removed Header, Footer, main and Routes from it","Left App.jsx with Header, main with Routes, Footer and the page imports (react-router Routes and Route)","Fixed the import paths in Courses.jsx with ../ and checked the console for errors","Added a route for / that shows an h1 Home Page, then tested every page"],note:"Original Arabic transcript read in full and checked against the instructor's published lesson code."},{episode:49,title:"Organize Page And Component Styles",section:"Routing",videoId:"3abM1h0LgsA",url:"https://www.youtube.com/watch?v=3abM1h0LgsA",duration:"10:15",summary:"An organization lesson with no new React feature: moves the CSS of the Courses page components into one pages/courses.css, imported once in Courses.jsx, and explains when one shared file or one file per component fits better.",topics:[{title:"The question",detail:"So far each component has its CSS file next to it, so the styles are easy to find when the component changes. If the components are used on only one page and nowhere else, should their CSS go into one file for that page, or stay next to each component? He says there is no right or wrong without knowing the scenario."},{title:"One file for the page",detail:"Pros: fewer files, and the page is easy to read when the CSS follows the same order as the HTML. It does not hurt to keep one file per component either, since more files is not a problem. It depends on the project."},{title:"Keep CSS in the same order as the HTML",detail:"A common mistake: when you add an element in the middle of the structure, you also put its CSS at the very end of the file, or add a new rule at the end every time. Then the HTML and the CSS no longer follow each other and the file gets hard to maintain. Put each style where its element is, in the same order."},{title:"Doing it",detail:`In src/pages create courses.css and import it in Courses.jsx with import "./courses.css". Go through the components in the order they appear on the page (stats, the search and filter bar, the course cards, then the counter and the name preview): cut each component's CSS from its own file and paste it into courses.css in that order, then remove that component's CSS import. Check after each step that nothing broke.`},{title:"Cleaning up",detail:"The App.css styles for the courses were moved earlier, so App.css can be emptied. He also moves the Counter and NamePreview styles into courses.css and cancels their CSS imports, so the per-component CSS files can go. The two components stay on the page for now; their code stays available on the platform, and he removes them from the courses page in the next lesson."},{title:"Naming",detail:"Practice: give the components consistent names and the same pattern so the folder looks clean (for example name them like the filter component). Check that the imports still match the names. This is only organization: no new logic or information in this lesson, and the next lessons use this structure."}],instructorExamples:["pages/courses.css holds the rules for .course-stats, .courses-search (and its input, select and special filter), .course-card, .counter and .name-preview, in the same order as the page.",'Courses.jsx imports it once: import "./courses.css".'],projectSteps:["Created src/pages/courses.css and imported it in Courses.jsx","Cut the CSS of the stats, filter bar, course card, counter and name preview from their own files into courses.css, in the order they appear on the page, and removed their CSS imports","Checked the page after each move","Emptied the leftover CSS files and renamed the components to one consistent pattern"],note:"Original Arabic transcript read in full and checked against the instructor's published lesson code."},{episode:50,title:"Highlight Active Navigation Link",section:"Routing",videoId:"RmGCcUrJ8rg",url:"https://www.youtube.com/watch?v=RmGCcUrJ8rg",duration:"5:09",summary:"Adds a real Home page and highlights the current page in the navbar with NavLink, which adds an active class, styled in the CSS. Also moves the shared header and footer styles to index.css and keeps the course components in a courses folder.",topics:[{title:"Home page",detail:'Create pages/Home.jsx the same way as About: function Home() returning an h2 Home Page, with export default Home. In App.jsx import it and replace the temporary h1 in the / route with <Route path="/" element={<Home />} />.'},{title:"Structure",detail:"He moved the course components into a components/courses folder, since they belong to the courses (Stats, CoursesFilter and CourseCard now live there), and removed the NamePreview and Counter components. The page CSS stays in pages/courses.css; the course components have no CSS file of their own now."},{title:"NavLink instead of Link",detail:'In Navbar.jsx import NavLink from react-router and use it in place of Link: <NavLink to="/">Home</NavLink>, and the same for /about, /courses and /register. NavLink manages the active state: it adds the class active to the link of the page you are on, so you can style it.'},{title:"Styling the active link",detail:"In the CSS add a rule for the active class on the nav links: .site-nav a.active { background-color: #2563eb; color: white; }. The link of the current page now shows with a blue background. He says the description in the docs mentions screen readers and client-side routing too."},{title:"Where shared CSS lives",detail:"The header and footer appear on every page, so their styles go in index.css, the global file, together with the body and main rules. Keep the rules in the same order as the structure: body, main, header, then footer. If some page had no header or footer, the only issue would be to avoid calling those selectors there; there is no real performance concern."},{title:"Result",detail:"Home, About, Courses and Register all work, and the navbar highlights whichever page is open."}],instructorExamples:['Navbar.jsx: <NavLink to="/courses">Courses</NavLink> in place of <Link to="/courses">Courses</Link>.',".site-nav a.active { background-color: #2563eb; color: white; } styles the current page link.",'Home.jsx: function Home() { return <h2>Home Page</h2>; } and <Route path="/" element={<Home />} /> in App.jsx.'],projectSteps:["Created pages/Home.jsx and used it in the / route of App.jsx","Moved the course components into components/courses and removed NamePreview and Counter","Switched the navbar links from Link to NavLink for /, /about, /courses and /register","Added the .site-nav a.active rule so the current link is blue with white text","Moved the header, footer, body and main styles into index.css and checked all four pages"],note:"Original Arabic transcript read in full and checked against the instructor's published lesson code."},{episode:51,title:"Create Not Found Page",section:"Routing",videoId:"hcuNhzI3w7E",url:"https://www.youtube.com/watch?v=hcuNhzI3w7E",duration:"3:08",summary:'Adds a 404 page for URLs that match no route. A NotFound page is created and connected with a wildcard route (path="*") placed last in the Routes, with a link back to the home page.',topics:[{title:"The problem",detail:"If someone types a path that does not exist, for example /zero, nothing useful shows. The expected behaviour is a Not Found page that tells the visitor the page does not exist."},{title:"The NotFound page",detail:"A new page, pages/NotFound.jsx, written like any other function component with export default. It returns a div with the class not-found, an h1 with 404, an h2 with Page Not Found, a short paragraph, and a Link from React Router that goes back to the home page (it could also go to Courses)."},{title:"Importing it in the same order",detail:"In App.jsx the page is imported after the others and follows the same order as the site: Home, About, Courses, Register, then NotFound."},{title:"The wildcard route",detail:'The route path is a wildcard, path="*". It means any link other than the ones already defined goes to the NotFound page. Because of that it is written last, after the real routes.'},{title:"Testing",detail:"All real links still work. Changing the register link to /zero opens the 404 page, and its link takes the visitor to the home page. The 404 styles were already prepared in the CSS so the page is visible."}],instructorExamples:['pages/NotFound.jsx: <div className="not-found"><h1>404</h1><h2>Page Not Found</h2> ... <Link to="/">Go To Home Page</Link></div>.','App.jsx: <Route path="*" element={<NotFound />} /> after the Register route.'],projectSteps:["Created pages/NotFound.jsx with the 404 heading, a message and a Link to the home page","Imported NotFound in App.jsx after Register and kept the same page order",'Added <Route path="*" element={<NotFound />} /> as the last route',"Tested a wrong URL such as /zero and the link back to Home"],note:"Original Arabic transcript read in full and checked against the instructor's published lesson code."},{episode:52,title:"Create Multiple Layouts With Outlet",section:"Routing",videoId:"oegzMtaMz8w",url:"https://www.youtube.com/watch?v=oegzMtaMz8w",duration:"8:12",summary:"Introduces layout routes with Outlet. A MasterLayout component (Header, main, Footer) wraps the pages that need the full layout, and a SimpleLayout (Header and main, no Footer) wraps the Register page and the 404 page. App.jsx no longer repeats the Header and Footer.",topics:[{title:"What a layout is",detail:"The layout is the structure of the site: header, footer, sidebar, navigation and content. It can change from page to page. A 404 page or a login page may not need the header and footer, and a login page may be just a form in the middle of the screen. That is a second layout, different from the main one."},{title:"MasterLayout component",detail:"A normal component file, components/layout/MasterLayout.jsx. It returns Header on top, a main element, and Footer at the bottom. Inside main it renders Outlet, imported from react-router."},{title:"Outlet",detail:"Outlet works like a slot: the content of the matched page is rendered where the Outlet is. The layout supplies the header, main and footer, and the page content appears inside it."},{title:"Using the layout in the Routes",detail:"A Route with element={<MasterLayout />} and no path wraps the other routes inside it. The routes are no longer rendered directly under main in App, so Header, main and Footer are removed from App.jsx. If they stayed, the page would show two headers."},{title:"A second layout",detail:"SimpleLayout has the same idea with Header and main only. It wraps /register and the wildcard route. MasterLayout wraps Home, About and Courses. The instructor briefly removes the header to show the difference, then puts it back so the visitor can still navigate."},{title:"Layouts are components",detail:"Moving the shared parts out of App into layout components keeps App.jsx short and organized. It is the same component idea as before: the more you learn, the cleaner the project gets."}],instructorExamples:["MasterLayout.jsx: <><Header /><main><Outlet /></main><Footer /></>.","SimpleLayout.jsx: <><Header /><main><Outlet /></main></>.",'App.jsx: <Route element={<MasterLayout />}> with /, /about, /courses, and <Route element={<SimpleLayout />}> with /register and path="*".'],projectSteps:["Created components/layout/MasterLayout.jsx with Header, main with Outlet, and Footer","Removed the Header, main and Footer from App.jsx and the Header and Footer imports","Wrapped Home, About and Courses in a Route with element={<MasterLayout />}","Created SimpleLayout.jsx with Header and main with Outlet (no Footer)","Wrapped Register and the NotFound wildcard route in a Route with element={<SimpleLayout />}","Checked that Register and the 404 page have no footer and every page has one header"],note:"Original Arabic transcript read in full and checked against the instructor's published lesson code."},{episode:53,title:"Dynamic Routes And URL Params",section:"Routing",videoId:"-ftWdzsY4C4",url:"https://www.youtube.com/watch?v=-ftWdzsY4C4",duration:"7:42",summary:"Explains dynamic routes. A route path with :id (/courses/:id) matches every course, and useParams from React Router returns an object with the id from the URL. Each course card gets a View Course link to its own URL, and a new CourseDetails page prints the id.",topics:[{title:"Static and dynamic routes",detail:"The routes so far are static: /courses always shows the Courses page and /about the About page. A dynamic route changes with a value in the link. The same idea exists in PHP: product.php?id=100 shows product 100, and changing 100 to 120 shows product 120. The page is one, the data changes with the URL."},{title:"The View Course link",detail:"In the course card the description button, its useState and the description paragraph are removed. A Link from React Router is added with the text View Course and the target /courses/ followed by the course id, written with a template string. The card id was already in the card for this purpose."},{title:"The dynamic route",detail:"In App.jsx a copy of the courses route is written as /courses/:id. The part after the colon is a parameter name, and it changes from course to course."},{title:"The CourseDetails page",detail:"A new page pages/CourseDetails.jsx, imported in App.jsx and connected to /courses/:id inside the MasterLayout routes. At first it prints a test text."},{title:"useParams",detail:"useParams returns an object with the dynamic parameters of the current URL. The key is the name written in the route, id, and the value comes from the link, for example 6. The instructor logs it to the console to prove it is an object."},{title:"Using the id",detail:"Since it is an object, it is destructured: const { id } = useParams(). The page now shows This Course Id Is: 6. With this id the next lesson finds the course and shows its details, the same flow as the PHP example."}],instructorExamples:['App.jsx: <Route path="/courses/:id" element={<CourseDetails />} /> inside the MasterLayout route.',"Card.jsx: <Link to={`/courses/${id}`}>View Course</Link>.","CourseDetails.jsx: const { id } = useParams(); return <h1>This Course Id Is: {id}</h1>."],projectSteps:["Removed the description button, paragraph and useState from the course card","Added a Link with the text View Course to /courses/ plus the card id","Added the route /courses/:id in App.jsx inside the MasterLayout routes","Created pages/CourseDetails.jsx and imported it in App.jsx","Called useParams, logged it to confirm it is an object, and printed the id","Clicked a card and checked that the URL and the printed id match (for example /courses/6)"],note:"Original Arabic transcript read in full and checked against the instructor's published lesson code."},{episode:54,title:"Display Course Details By ID",section:"Routing",videoId:"G9DVQsgqXmc",url:"https://www.youtube.com/watch?v=G9DVQsgqXmc",duration:"5:45",summary:"Finds the course that matches the id in the URL and shows its data. The courses array is imported into CourseDetails, find returns the course whose id equals Number(id), and the title and description are destructured and printed. The rest of the page is left as practice.",topics:[{title:"The goal",detail:"Import all the courses, find the one whose id equals the id of the page that was opened, and display its data. There are practice ideas for the learner at the end."},{title:"The id is a string",detail:"The id from useParams is a string, so its type matters when comparing. Course ids in the data are numbers."},{title:"Importing the data",detail:"import courses from the data file. The path starts from the pages folder, so one step up is needed (../data/courses). A console.log of the first item shows the HTML course object."},{title:"Finding the course",detail:"courses.find walks over the courses and returns the course whose course.id equals Number(id). Number converts the string id to a number. It tries the HTML course, then the next ones, until it reaches the match, for example the GitHub course with id 6."},{title:"Showing the data",detail:"The course object is logged to check it is the right one, then destructured: const { title, description } = course. The page returns a div with the class course-details, an h1 with the title and a paragraph with the description."},{title:"Practice",detail:"The instructor stops the lesson here because the rest has no new concept. It is practice for destructuring: print more properties, add more data (more fields or more courses) and build the page structure. His own version, with CSS and extra data fields, is published with the lesson code."}],instructorExamples:["CourseDetails.jsx: const course = courses.find((course) => course.id === Number(id)); const { title, description } = course;",'Return: <div className="course-details"><h1>{title}</h1><p>{description}</p></div>.',"Updated version after the lesson: course-details.css and extra fields in data/courses.js (level, requirements, description)."],projectSteps:["Imported the courses array into CourseDetails.jsx with ../data/courses","Read the id with useParams and checked its type is a string","Used courses.find with Number(id) to get the matching course","Logged the course, destructured title and description, and rendered them in a course-details div","Opened several course cards and checked each page shows its own course"],note:"Original Arabic transcript read in full and checked against the instructor's published lesson code."},{episode:55,title:"Handling Course Not Found",section:"Routing",videoId:"03kkJjvB1dM",url:"https://www.youtube.com/watch?v=03kkJjvB1dM",duration:"5:58",summary:"A practice lesson on the missing course case. He adds more courses to the data file and finishes the details page, then separates two different failures: /courses/sd has no route at all and falls through to Page Not Found, while /courses/105 matches the dynamic route and opens a page with no data. The fix is a guard that returns a Course Not Found block before the course is destructured.",topics:[{title:"Practice before the new idea",detail:"He adds courses to src/data/courses.js, up to 20, with the full data shape, and builds the details page structure with its CSS. The CSS is not the point: what matters is reading the data correctly and knowing what to do when it is not there."},{title:"Two different not-found cases",detail:"/courses/sd matches no route, so the star route shows Page Not Found. /courses/105 does match /courses/:id, so the page opens normally, but courses.find returns undefined and the title comes out empty. One case is a page that does not exist, the other is data that does not exist inside a page that does."},{title:"The star route does not cover this",detail:"The * route only catches URLs that no route matched. A dynamic route that matched with a bad id is not a missing page, so it has to handle its own empty case."},{title:"A console message is not a fix",detail:"If the component returns nothing after failing to find the course, React renders nothing and the visitor sees a broken page. That branch has to return real content."},{title:"Guard before destructuring",detail:"The check goes before the destructuring, because destructuring undefined throws. if (!course) returns the not-found block, and the rest of the component runs only when a course was found."},{title:"The not-found block",detail:"A div with the class course-details-empty, an h1 reading Course Not Found, a paragraph explaining it, and a Link to /courses labelled Back To Courses so the visitor has a way out."}],instructorExamples:['CourseDetails.jsx: if (!course) { return (<div className="course-details-empty"><h1>Course Not Found</h1><p>...</p><Link to="/courses">Back To Courses</Link></div>); }',"The guard sits above const { title, description, ... } = course;","Tested /courses/105 and /courses/sd side by side to show the two outcomes."],projectSteps:["Added courses to src/data/courses.js up to 20 with the full data shape","Built the details page structure and its CSS","Opened /courses/105 and saw the page render with no title","Wrote the if (!course) guard before the destructuring","Returned the Course Not Found block with a Back To Courses link","Checked that /courses/sd still falls through to Page Not Found"],note:"The instructor added courses up to 20 in src/data/courses.js in this lesson. Original Arabic transcript and the instructor's published lesson code checked."},{episode:56,title:"Navigate Between Courses",section:"Routing",videoId:"tWWqMHnJb50",url:"https://www.youtube.com/watch?v=tWWqMHnJb50",duration:"7:02",summary:"Adds previous and next navigation under the course details. findIndex gives the position of the current course inside the full courses array, and the neighbours are index - 1 and index + 1. A missing neighbour shows a disabled label instead of a link. The second half rebuilds the nav with its own CSS: a small label over the course title on each side.",topics:[{title:"findIndex",detail:"courses.findIndex returns the position of the matching course, using the same comparison as find: course.id === Number(id). The position, not the object, is what makes previous and next possible."},{title:"Neighbours by index",detail:"const prevCourse = courses[courseIndex - 1] and const nextCourse = courses[courseIndex + 1]. On the first course the previous is undefined, on the last the next is undefined, so both ends need handling."},{title:"Link or disabled text",detail:"A ternary per side: prevCourse ? a Link to /courses/<prevCourse.id> : a span reading No Previous Course, and the same for the next side with No Next Course."},{title:"Order comes from the data, not from the list you came from",detail:"The index is taken from the full courses array, so opening a course from the free courses page or from a filtered list still gives the neighbours of the original order."},{title:"The final styled version",detail:"nav.course-navigation with two links, course-navigation-prev and course-navigation-next. Each link holds a span with the label (Previous Course, Next Course) and a strong with the neighbour title, and the missing side uses course-navigation-disabled with the same layout."},{title:"Clicking through",detail:"Following Next changes the URL and the page together: /courses/<next id>, new title, new description, new neighbours, and the same state for the previous link."}],instructorExamples:["const courseIndex = courses.findIndex((course) => course.id === Number(id));","const prevCourse = courses[courseIndex - 1]; const nextCourse = courses[courseIndex + 1];",'<Link className="course-navigation-link course-navigation-prev" to={`/courses/${prevCourse.id}`}><span>Previous Course</span><strong>{prevCourse.title}</strong></Link>'],projectSteps:["Found the position of the current course with findIndex","Read the neighbours with courseIndex - 1 and courseIndex + 1","Rendered a link per side and a span when the neighbour does not exist","Moved the nav into nav.course-navigation with its CSS","Added the disabled classes for the first and last course","Clicked Previous and Next on a middle course and checked the page and the URL"],note:"The instructor's published lesson code checked."},{episode:57,title:"Understanding useEffect And Dependencies",section:"useEffect",videoId:"rfhL2HGlUaQ",url:"https://www.youtube.com/watch?v=rfhL2HGlUaQ",duration:"4:32",summary:"useEffect runs code after React renders, and its dependency array decides when that code runs again. He uses it to keep the browser tab title in step with the search field: the title becomes Courses when the search is empty and Searching For <word> otherwise, with [search] as the dependency.",topics:[{title:"What the hook is for",detail:"Some work lives outside React's tree: the document title, a timer, a request. useEffect gives that work a place that runs after the render instead of during it."},{title:"The dependency array decides the timing",detail:"useEffect(callback, [search]) runs after the first render and again only when search changes. An empty array runs once. No second argument runs after every render. That array is the whole control."},{title:"The title effect",detail:'In Courses.jsx: document.title = search === "" ? "Courses" : `Searching For ${search}`, with [search] as the dependency. Typing changes the title on each keystroke, and clearing the field brings back Courses.'},{title:"The import",detail:"useEffect comes from react next to useState. Without the import the page fails on the first render."},{title:"Where the course components live",detail:"The page imports Stats and Filter from src/components/courses/ after the lesson 49 reorganisation. If your files are still CoursesStats.jsx and CoursesFilter.jsx, move them into src/components/courses/ as Stats.jsx and Filter.jsx so the import paths match."}],instructorExamples:['Courses.jsx: useEffect(() => { document.title = search === "" ? "Courses" : `Searching For ${search}`; }, [search]);','import { useEffect, useState } from "react";','import Stats from "../components/courses/Stats"; import Filter from "../components/courses/Filter";'],projectSteps:["Imported useEffect from react","Added the effect that writes document.title from the search value","Passed [search] as the dependency array","Typed in the search field and watched the tab title change","Checked the import paths of Stats and Filter after the folder reorganisation"],note:"The instructor's published lesson code checked."},{episode:58,title:"useEffect Hook Training",section:"useEffect",videoId:"3zyupS5nGMk",url:"https://www.youtube.com/watch?v=3zyupS5nGMk",duration:"2:43",summary:"A second effect, this time inside Stats.jsx: the tab title shows how many courses are currently displayed, with totalCourses as the dependency. The search effect in Courses.jsx has to be deleted first, otherwise both write the title and the last one wins.",topics:[{title:"One effect, one owner",detail:"Two effects writing document.title fight over it. He removes the search effect from Courses.jsx, including useEffect from its import, and keeps a single effect in Stats.jsx."},{title:"The training effect",detail:"In Stats.jsx: useEffect(() => { document.title = `Total (${totalCourses})`; }, [totalCourses]). totalCourses is courses.length, so the effect runs when the displayed list changes size."},{title:"The test",detail:"With no filters the title shows the full count. Searching GitHub and then React, each returning one course, leaves the title at Total (1), because the count did not change."},{title:"Dependencies are values, not events",detail:"The effect reacts to the value of totalCourses, not to the act of searching. Two different searches that end with the same count are the same dependency value, so nothing re-runs."}],instructorExamples:["Stats.jsx: useEffect(() => { document.title = `Total (${totalCourses})`; }, [totalCourses]);","const totalCourses = courses.length;","Courses.jsx: the old useEffect with document.title removed, and useEffect dropped from the react import."],projectSteps:["Removed the search effect from Courses.jsx and from its import","Added an effect inside Stats.jsx writing Total (count) to the title","Passed [totalCourses] as the dependency","Searched for two different words that each return one course","Confirmed the title stayed at Total (1)"],note:"The instructor's published lesson code checked."},{episode:59,title:"Display Users From Local Data",section:"Fetching Data",videoId:"f2EgDm6sCKY",url:"https://www.youtube.com/watch?v=f2EgDm6sCKY",duration:"3:59",summary:"Starts the users part of the project with a local data file: five users with id, firstName, email and age, a Users page that maps them into a block each, the /users route inside the master layout, and a link in the navbar.",topics:[{title:"The data file",detail:"src/data/users.js exports an array of five users, each with id, firstName, email and age. Same shape as the courses file: plain JavaScript, imported where needed."},{title:"The Users page",detail:"Users.jsx imports the array and maps it: one div per user with key={user.id}, an h2 with firstName and a paragraph with the age."},{title:"The route",detail:"A new /users route inside the MasterLayout route in App.jsx, so the page keeps the header, navbar and footer."},{title:"The navbar link",detail:"A Users link is added between Courses and Register, using the same NavLink as the other entries."},{title:"What is not shown yet",detail:"The email is in the data but not printed. The page is a plain list on purpose: the next lessons replace this file with a request and then style the list."}],instructorExamples:['src/data/users.js: { id: 1, firstName: "Osama", email: "...", age: 42 }','<Route path="/users" element={<Users />} /> inside the MasterLayout route.',"Users.jsx: users.map((user) => (<div key={user.id}><h2>{user.firstName}</h2><p>Age: {user.age}</p></div>))"],projectSteps:["Created src/data/users.js with five users","Created pages/Users.jsx that imports the array and maps it","Added the /users route inside the master layout","Added the Users link to the navbar","Opened /users and checked the five names and ages"],note:"The instructor's published lesson code checked."},{episode:60,title:"Fetch Users From Fake API",section:"Fetching Data",videoId:"LG_o3hMJqPY",url:"https://www.youtube.com/watch?v=LG_o3hMJqPY",duration:"7:58",summary:"The local array is replaced by a request. users becomes state, an effect with an empty dependency array fetches https://fooapi.com/api/users once, and the answer is read with res.json() and then data.data, because the list arrives wrapped in a data property. The API fields are not the same as the local file: name and lastname instead of firstName, plus gender.",topics:[{title:"State instead of an import",detail:"const [users, setUsers] = useState([]) replaces the import. The page renders before the data exists, so the starting value is an empty list and the map runs on nothing."},{title:"The effect that runs once",detail:"useEffect(() => { fetch(...).then(...).then(...) }, []) with an empty dependency array: the request goes out after the first render and not again."},{title:"Reading the response",detail:"fetch returns a Response, not data. res.json() parses the body and returns a promise, and the next then receives the parsed object."},{title:"The data property",detail:"The API answers with an object holding the list under data, so the call is setUsers(data.data). Passing the whole object would put an object where map expects an array."},{title:"New field names",detail:"The API user has name, lastname, age and gender. The card prints user.name and user.age and adds gender, because the fields differ from the local file."}],instructorExamples:["const [users, setUsers] = useState([]);","useEffect(() => { fetch('https://fooapi.com/api/users').then(res => res.json()).then(data => setUsers(data.data)); }, []);","The local import of ../data/users is commented out."],projectSteps:["Replaced the local import with users state","Added an effect with an empty dependency array","Fetched the users endpoint and parsed the JSON","Set the state from data.data","Updated the printed fields to name, age and gender","Opened /users and checked the list comes from the network"],note:"The instructor's published lesson code checked."},{episode:61,title:"Show Loading State While Fetching",section:"Fetching Data",videoId:"e7U7HrG_6QU",url:"https://www.youtube.com/watch?v=e7U7HrG_6QU",duration:"5:00",summary:"A loading state so the page does not look empty while the request is in flight: isLoading starts true, the page shows Users Is Loading ... while it is true, and the request sets it to false once the data is in state.",topics:[{title:"The third piece of state",detail:"const [isLoading, setIsLoading] = useState(true). It starts true because the request starts on the first render."},{title:"What the visitor sees",detail:"A paragraph reading Users Is Loading ... rendered only while isLoading is true, above the list."},{title:"Turning it off",detail:"Inside the second then, after setUsers(data.data), the call setIsLoading(false) runs. Both updates happen in the same tick, so the list appears already filled."},{title:"Why the starting value matters",detail:"Starting at false would show the empty state for a moment before the data arrives. Starting at true tells the truth about the first render."}],instructorExamples:["const [isLoading, setIsLoading] = useState(true);","{isLoading && <p>Users Is Loading ...</p>}",".then(data => { setUsers(data.data); setIsLoading(false); })"],projectSteps:["Added the isLoading state with a true starting value","Rendered the loading paragraph behind the state","Set the state to false after the users were stored","Reloaded /users and watched the loading line before the cards"],note:"The instructor's published lesson code checked."},{episode:62,title:"Handle Errors While Fetching",section:"Fetching Data",videoId:"FjGvKcqEwfo",url:"https://www.youtube.com/watch?v=FjGvKcqEwfo",duration:"8:05",summary:"Error handling around the request. fetch does not reject on an HTTP error status, so the code checks res.ok and throws an Error inside the first then. catch receives it and stores problem.message in an error state, and finally ends the loading state whatever happened.",topics:[{title:"fetch does not fail on 404",detail:"A response with status 404 or 500 still resolves the promise. Without a check, the code goes on and tries to parse an error body as if it were the users."},{title:"res.ok",detail:'res.ok is true for 2xx statuses. When it is false the code throws new Error("Failed To Load Users") inside the then, which turns a bad response into a rejected promise.'},{title:"The error state",detail:'const [error, setError] = useState(""). The catch stores problem.message, and a paragraph with Error: {error} renders only when the string is not empty.'},{title:"Inspecting the error",detail:"He logs problem, typeof problem and problem.message in the catch: an Error object, not a string, which is why the message is read from .message."},{title:"finally",detail:"finally(() => setIsLoading(false)) runs on success and on failure, so the loading line can never stay on screen after a failed request."}],instructorExamples:['if (!res.ok) { throw new Error("Failed To Load Users"); }',".catch((problem) => { console.log(problem); console.log(typeof problem); console.log(problem.message); setError(problem.message); })",".finally(() => setIsLoading(false))"],projectSteps:["Checked res.ok inside the first then","Threw an Error with a readable message","Added the error state and the catch that fills it","Rendered the error paragraph","Moved setIsLoading(false) into finally","Broke the endpoint on purpose and read the three console lines"],note:"The instructor's published lesson code checked."},{episode:63,title:"Handle Empty Users List",section:"Fetching Data",videoId:"_HOhJJyaj4E",url:"https://www.youtube.com/watch?v=_HOhJJyaj4E",duration:"4:19",summary:"The third state of the page: a successful request that returns nobody. The condition !isLoading && !error && users.length === 0 shows No Users To Show, and the list gets its card styling: a grid, an article per user, and a description list for age and gender.",topics:[{title:"Three states, one page",detail:"Loading, error and empty are three different outcomes and each needs its own message. A page that only handles success shows a blank area for the other two."},{title:"The empty condition",detail:"{!isLoading && !error && users.length === 0 && <p>No Users To Show</p>}. All three checks together, so the message cannot appear while the request is still running or after an error."},{title:"The card markup",detail:"Each user becomes an article.user-card with a header holding the name and lastname, then a dl with two rows: Age and Gender."},{title:"The styling",detail:"users.css adds the grid: repeat(auto-fit, minmax(min(100%, 280px), 1fr)) so the cards fill the row on desktop and stack on a phone, with a top border and a hover shadow."},{title:"Name and lastname",detail:"The API sends the two parts separately, so the card prints {user.name} {user.lastname} inside one h2."}],instructorExamples:["{!isLoading && !error && users.length === 0 && <p>No Users To Show</p>}",'<article className="user-card" key={user.id}> ... <dl className="user-card-details"> ... </dl></article>',"grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));"],projectSteps:["Added the empty condition with all three checks","Rebuilt the card as an article with a header and a dl","Printed name and lastname together","Added users.css and imported it in the page","Tested the grid on a wide and a narrow window"],note:"The instructor's published lesson code checked."},{episode:64,title:"Create Login Form",section:"Login & Session",videoId:"2mqOtmP2vYA",url:"https://www.youtube.com/watch?v=2mqOtmP2vYA",duration:"5:31",summary:"A login page: the /login route inside the master layout, a navbar link, and a form with two controlled inputs. onSubmit calls preventDefault so the browser does not reload the page. The second half adds the card layout from login.css.",topics:[{title:"Route and link",detail:"pages/Login.jsx is imported in App.jsx and placed on /login inside the MasterLayout route, and the navbar gets a Login link next to Users."},{title:"Controlled inputs",detail:"username and password are state. Each input has value={...} and onChange={(event) => setUsername(event.target.value)}, so React holds the value and the field cannot drift from the state."},{title:"preventDefault",detail:"The form's onSubmit calls event.preventDefault() first. Without it the browser submits the form the classic way and reloads the page."},{title:"Labels and ids",detail:"Each input has an id and the label points at it with htmlFor, so clicking the label focuses the field and a screen reader reads the pair together."},{title:"autoComplete",detail:"username and current-password let the browser fill the fields correctly. The password field uses current-password here because this is a login, not a signup."},{title:"The styled version",detail:"login.css adds login-page, login-form, login-heading, login-field and login-button: a centered card with a heading, a placeholder per field, a focus ring and a full-width button, plus a small-screen rule."}],instructorExamples:['<form className="login-form" onSubmit={(event) => event.preventDefault()}>','<input type="text" id="username" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} />','<input type="password" id="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />'],projectSteps:["Created pages/Login.jsx with two controlled inputs","Added the /login route inside the master layout","Added the Login link to the navbar","Stopped the default submit with preventDefault","Added login.css and rebuilt the form as a card","Typed in both fields and checked the state follows the text"],note:"The instructor's published lesson code checked."},{episode:65,title:"Validate Login Form",section:"Login & Session",videoId:"e-Vftd4R9Rs",url:"https://www.youtube.com/watch?v=e-Vftd4R9Rs",duration:"5:22",summary:"Validation before anything is sent: handleSubmit moves out of the JSX, clears the previous error, and stops with Username & Password Cant Be Empty when either field is empty after trim. The message renders in a paragraph with the class login-error.",topics:[{title:"A named handler",detail:"handleSubmit(e) is defined inside the component and passed as onSubmit={handleSubmit}. The form gets easier to read and the logic has a name."},{title:"Clear the old error first",detail:'setError("") at the top of the handler. Without it a stale message stays on screen after the visitor fixes the field.'},{title:"trim",detail:'username.trim() === "" treats spaces as empty, so a field holding a single space cannot pass.'},{title:"Early return",detail:"When the check fails the handler sets the message and returns, so nothing after it runs. That return is what makes it validation and not a warning."},{title:"The error element",detail:'{error && <p className="login-error">{error}</p>} placed above the button, so the message appears in the same place every time.'}],instructorExamples:['function handleSubmit(e) { e.preventDefault(); setError(""); if (username.trim() === "" || password.trim() === "") { setError("Username & Password Cant Be Empty"); return; } }','<form className="login-form" onSubmit={handleSubmit}>','{error && <p className="login-error">{error}</p>}'],projectSteps:["Moved the submit logic into a handleSubmit function","Cleared the error at the start of the handler","Checked both fields with trim","Returned early when a field was empty","Rendered the message above the button","Submitted an empty form and then a form with spaces only"],note:"The instructor's published lesson code checked."},{episode:66,title:"Send Login Data With POST",section:"Login & Session",videoId:"sVEzsWaDf6k",url:"https://www.youtube.com/watch?v=sVEzsWaDf6k",duration:"5:41",summary:"The form now posts. After the validation passes, fetch sends the credentials to https://dummyjson.com/auth/login with method POST, a JSON content-type header and JSON.stringify({ username, password }) as the body, and the answer is parsed and logged.",topics:[{title:"The three parts of a POST",detail:"A method, headers with Content-Type: application/json, and a body. A GET sends nothing, so without all three the server cannot read the credentials."},{title:"JSON.stringify",detail:"The body has to be text, not an object. JSON.stringify({ username, password }) turns the two state values into the JSON the API expects."},{title:"Reading the answer",detail:"res.json() parses the response, and the next then logs it. The log comes first: seeing the shape is what makes the next step possible."},{title:"The endpoint",detail:"dummyjson.com/auth/login is a public test API that accepts a username and password and answers with a user object, so the lesson can run without a backend."},{title:"Where it sits",detail:"The fetch call goes after the validation block, so an empty form never reaches the network."}],instructorExamples:["fetch('https://dummyjson.com/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) })",".then(res => res.json()).then(console.log);","The call sits below the trim check and its return."],projectSteps:["Added the fetch call after the validation block","Set method to POST and the JSON content type","Sent username and password through JSON.stringify","Parsed the answer with res.json()","Logged the answer and read its fields in the console"],note:"The instructor's published lesson code checked."},{episode:67,title:"Handle Login Loading State",section:"Login & Session",videoId:"BalH_JG-ARY",url:"https://www.youtube.com/watch?v=BalH_JG-ARY",duration:"4:48",summary:"The button tells the truth while the request runs: isLoading goes true before the fetch, the button is disabled and its label becomes Trying To Login ..., the response is checked with res.ok, and finally puts the state back.",topics:[{title:"Loading around a request",detail:"setIsLoading(true) right before fetch and finally(() => setIsLoading(false)) at the end. The window between them is exactly the time the visitor is waiting."},{title:"A disabled button",detail:"disabled={isLoading} blocks a second submit while the first is still in flight, which would otherwise send the credentials twice."},{title:"The label swap",detail:'{isLoading ? "Trying To Login ..." : "Login"} tells the visitor what is happening without adding another element.'},{title:"A failed login is an HTTP error",detail:'if (!res.ok) throw new Error("Failed To Login"), the same pattern as the users request, so a wrong password lands in catch and shows the message in the error paragraph.'},{title:"catch and finally together",detail:"catch stores the message, finally clears the loading state, and the form comes back usable either way."}],instructorExamples:['setIsLoading(true); fetch(...).then(res => { if (!res.ok) throw new Error("Failed To Login"); return res.json(); }).then(console.log).catch((problem) => setError(problem.message)).finally(() => setIsLoading(false))','<button className="login-button" type="submit" disabled={isLoading}>{isLoading ? "Trying To Login ..." : "Login"}</button>',"const [isLoading, setIsLoading] = useState(false);"],projectSteps:["Added the isLoading state starting at false","Set it to true before the request","Disabled the button and swapped its label","Threw on a failed response","Cleared the loading state in finally","Tried a wrong password and read the message"],note:"The instructor's published lesson code checked."},{episode:68,title:"Display Logged In User",section:"Login & Session",videoId:"hN_iyNLQg-o",url:"https://www.youtube.com/watch?v=hN_iyNLQg-o",duration:"4:06",summary:"The answer becomes state: loggedUser starts null, receives the response object, and while it is set the component returns a welcome card instead of the form.",topics:[{title:"The user state",detail:"const [loggedUser, setLoggedUser] = useState(null). Null means nobody is logged in, which is a different thing from an empty object."},{title:"From the response",detail:".then((data) => setLoggedUser(data)) replaces the console.log: the same object, now held by the component."},{title:"Early return",detail:"if (loggedUser) returns the welcome card before the form is reached, so the form and the logged-in view are two branches of one component."},{title:"Reading the name",detail:"The card prints Welcome Back {loggedUser.firstName}. The first name comes from the API answer, not from the username field the visitor typed."},{title:"What is missing",detail:"There is no way back to the form yet: no logout. That is the next step, and it needs the stored user first."}],instructorExamples:["const [loggedUser, setLoggedUser] = useState(null);",".then((data) => setLoggedUser(data))",'if (loggedUser) { return (<div className="login-page"><div className="login-form"><div className="login-heading"><h1>Welcome Back {loggedUser.firstName}</h1><p>You Have Been Logged In</p></div></div></div>); }'],projectSteps:["Added the loggedUser state starting at null","Stored the answer in it instead of logging it","Returned the welcome card when a user is set","Printed the first name from the answer","Logged in with the test credentials and checked the card"],note:"The instructor's published lesson code checked."},{episode:69,title:"Persist Login After Refresh",section:"Login & Session",videoId:"H_RE2oIgL-M",url:"https://www.youtube.com/watch?v=H_RE2oIgL-M",duration:"7:47",summary:"Keeps the login across a refresh. The state is initialised lazily from localStorage, and the login handler saves a small user object there: id and firstName, not the whole answer.",topics:[{title:"Why the login disappears",detail:"State lives in memory. A refresh throws the component away and starts again with the initial value, so the user is logged out."},{title:"A lazy initial state",detail:'useState(() => { const savedUser = localStorage.getItem("userData"); return savedUser ? JSON.parse(savedUser) : null; }). The function runs once, on the first render, so the read happens before the first paint.'},{title:"The null guard",detail:"getItem returns null when nothing is saved, and the ternary skips JSON.parse in that case. It also logs the raw string and the parsed value to show the difference."},{title:"Saving on login",detail:'localStorage.setItem("userData", JSON.stringify(user)) where user is { id: data.id, firstName: data.firstName }: only what the interface needs, not the whole response.'},{title:"Storage is text",detail:"localStorage only stores strings, so objects go through JSON.stringify on the way in and JSON.parse on the way out."}],instructorExamples:['const [loggedUser, setLoggedUser] = useState(() => { const savedUser = localStorage.getItem("userData"); return savedUser ? JSON.parse(savedUser) : null; });','const user = { id: data.id, firstName: data.firstName }; localStorage.setItem("userData", JSON.stringify(user)); setLoggedUser(user);',"console.log(savedUser); console.log(JSON.parse(savedUser));"],projectSteps:["Replaced the plain initial value with a function that reads localStorage","Guarded the parse against a missing value","Saved { id, firstName } after a successful login","Refreshed the page and stayed logged in","Cleared the storage in the browser tools and refreshed again"],note:"The instructor's published lesson code checked."},{episode:70,title:"Handle Logout and Empty State Data",section:"Login & Session",videoId:"lrYC0kTVWxo",url:"https://www.youtube.com/watch?v=lrYC0kTVWxo",duration:"4:15",summary:"Logout closes the loop: logOut removes the saved user, empties the form fields and the error, and sets loggedUser back to null. The welcome card gets a Logout button.",topics:[{title:"Remove the saved user",detail:'localStorage.removeItem("userData") is the part that survives the refresh. Without it the next reload logs the user back in.'},{title:"Reset the form state",detail:'setUsername(""), setPassword("") and setError(""). The next visitor does not inherit the previous name or a stale error message.'},{title:"Back to null",detail:"setLoggedUser(null) flips the early return off, so the component renders the form again."},{title:"The button",detail:"A plain button inside the logged-in card calls logOut. It is not a form submit, so no preventDefault is needed."},{title:"Everything the login wrote, the logout undoes",detail:"State, storage and the form are cleared in one function. Missing any of the three leaves the page in a state that does not match reality."}],instructorExamples:['function logOut() { localStorage.removeItem("userData"); setUsername(""); setPassword(""); setError(""); setLoggedUser(null); }',"<button onClick={logOut}>Logout</button> inside the welcome card.","The form fields come back empty after a logout."],projectSteps:["Added the logOut function","Removed the saved user from localStorage","Emptied the two fields and the error","Set loggedUser back to null","Added the Logout button to the welcome card","Logged out, refreshed and confirmed the form came back empty"],note:"The instructor's published lesson code checked."},{episode:71,title:"Lift User State To App",section:"Login & Session",videoId:"FyLS7qEWX58",url:"https://www.youtube.com/watch?v=FyLS7qEWX58",duration:"6:19",summary:"The user state moves from Login up to App so other pages can read it. App holds the state with the localStorage initialiser, passes loggedUser and setLoggedUser to Login, and loggedUser to About; Login keeps only the form fields.",topics:[{title:"Why lift it",detail:"Login is one page, but the header and other pages also need to know who is logged in. State that several components read belongs in their closest common parent, here App."},{title:"The state moves, the initialiser follows",detail:"App gets the same useState with the function that reads localStorage, so a refresh still restores the user before the first render."},{title:"Props down, callback up",detail:"<Login loggedUser={loggedUser} setLoggedUser={setLoggedUser} /> gives the page the value and the way to change it. Login no longer owns the user, it reports it."},{title:"Login becomes a form",detail:"Inside Login the user state is gone; it keeps username, password, error and isLoading, and calls setLoggedUser after a successful login and in logOut."},{title:"About reads it",detail:"<About loggedUser={loggedUser} /> and About prints loggedUser.firstName. As written there is no guard, so visiting /about while logged out throws: that missing check is the thing to fix next."}],instructorExamples:['App.jsx: const [loggedUser, setLoggedUser] = useState(() => { const savedUser = localStorage.getItem("userData"); return savedUser ? JSON.parse(savedUser) : null; });','<Route path="/login" element={<Login loggedUser={loggedUser} setLoggedUser={setLoggedUser} />} />',"About.jsx: function About({ loggedUser }) { return <h2>About Page Hello, {loggedUser.firstName}</h2>; }"],projectSteps:["Moved loggedUser and its localStorage initialiser into App","Passed loggedUser and setLoggedUser to the Login route","Removed the user state from Login","Passed loggedUser to About and printed the first name","Logged in, opened /about, and checked the name follows the session","Opened /about logged out and saw the error the missing guard causes"],note:"The instructor's published lesson code checked. The unguarded loggedUser.firstName in About is in that code."},{episode:72,title:"Update Navbar Based On Login Status",section:"Login & Session",videoId:"qwSf7FsOU0g",url:"https://www.youtube.com/watch?v=qwSf7FsOU0g",duration:"7:18",summary:"The navbar follows the session: with the user state lifted to App in lesson 71, the navbar can read it and show Login only while nobody is logged in, with the logged-in state replacing it.",topics:[{title:"The navbar as a consumer",detail:"The navbar is rendered inside MasterLayout, so the lifted state reaches it as a prop: App to the layout, the layout to the navbar."},{title:"One condition, two states",detail:"A logged-out visitor sees Login; a logged-in one sees the session state instead. The condition is the same loggedUser that the login page writes."},{title:"No new state",detail:"The lesson adds no state of its own. Everything it shows comes from the state lifted in lesson 71, which is the point of lifting it."},{title:"Keeping the logout in reach",detail:"Logout already exists on the login page. Once the navbar knows the user, the same logOut can live where the session is visible on every page."}],instructorExamples:["Navbar receives the user through MasterLayout: App -> MasterLayout -> Navbar.","The Login link is rendered only when loggedUser is null.","The same setLoggedUser / logOut is reused for the navbar state."],projectSteps:["Passed the user state from App through MasterLayout to Navbar","Read it in the navbar and rendered Login only when it is null","Checked the navbar after a login and after a logout","Refreshed the page and confirmed the navbar matched the restored session"],note:"The instructor's lesson code for this episode was not published on elzero.org when this entry was written (the course page stops at lesson 71). The points above are read from the lesson title and from the state lifted in lesson 71; check the video before relying on exact names."}],hp={sections:Vm,episodes:Jm},Ka="M95 50C95 50.974 94.849 51.971 94.564 52.921C94.278 53.871 93.837 54.818 93.287 55.699C92.737 56.58 92.038 57.432 91.263 58.208C90.488 58.983 89.582 59.707 88.637 60.353C87.692 60.999 86.644 61.575 85.593 62.082C84.543 62.589 83.423 63.018 82.336 63.394C81.248 63.769 80.128 64.068 79.069 64.335C78.01 64.603 76.955 64.803 75.981 65C75.006 65.197 74.069 65.344 73.222 65.516C72.375 65.689 71.592 65.836 70.897 66.035C70.202 66.233 69.589 66.434 69.052 66.708C68.516 66.982 68.068 67.287 67.678 67.678C67.287 68.068 66.982 68.516 66.708 69.052C66.434 69.589 66.233 70.202 66.035 70.897C65.836 71.592 65.689 72.375 65.516 73.222C65.344 74.069 65.197 75.006 65 75.981C64.803 76.955 64.603 78.01 64.335 79.069C64.068 80.128 63.769 81.248 63.394 82.336C63.018 83.423 62.589 84.543 62.082 85.593C61.575 86.644 60.999 87.692 60.353 88.637C59.707 89.582 58.983 90.488 58.208 91.263C57.432 92.038 56.58 92.737 55.699 93.287C54.818 93.837 53.871 94.278 52.921 94.564C51.971 94.849 50.974 95 50 95C49.026 95 48.029 94.849 47.079 94.564C46.129 94.278 45.182 93.837 44.301 93.287C43.42 92.737 42.568 92.038 41.792 91.263C41.017 90.488 40.293 89.582 39.647 88.637C39.001 87.692 38.425 86.644 37.918 85.593C37.411 84.543 36.982 83.423 36.606 82.336C36.231 81.248 35.932 80.128 35.665 79.069C35.397 78.01 35.197 76.955 35 75.981C34.803 75.006 34.656 74.069 34.484 73.222C34.311 72.375 34.164 71.592 33.965 70.897C33.767 70.202 33.566 69.589 33.292 69.052C33.018 68.516 32.713 68.068 32.322 67.678C31.932 67.287 31.484 66.982 30.948 66.708C30.411 66.434 29.798 66.233 29.103 66.035C28.408 65.836 27.625 65.689 26.778 65.516C25.931 65.344 24.994 65.197 24.019 65C23.045 64.803 21.99 64.603 20.931 64.335C19.872 64.068 18.752 63.769 17.664 63.394C16.577 63.018 15.457 62.589 14.407 62.082C13.356 61.575 12.308 60.999 11.363 60.353C10.418 59.707 8.737 58.208 8.737 58.208C7.962 57.432 7.263 56.58 6.713 55.699C6.163 54.818 5.722 53.871 5.436 52.921C5.151 51.971 5 50.974 5 50C5 49.026 5.151 48.029 5.436 47.079C5.722 46.129 6.163 45.182 6.713 44.301C7.263 43.42 7.962 42.568 8.737 41.792C9.512 41.017 10.418 40.293 11.363 39.647C12.308 39.001 13.356 38.425 14.407 37.918C15.457 37.411 16.577 36.982 17.664 36.606C18.752 36.231 19.872 35.932 20.931 35.665C21.99 35.397 23.045 35.197 24.019 35C24.994 34.803 25.931 34.656 26.778 34.484C27.625 34.311 28.408 34.164 29.103 33.965C29.798 33.767 30.411 33.566 30.948 33.292C31.484 33.018 31.932 32.713 32.322 32.322C32.713 31.932 33.018 31.484 33.292 30.948C33.566 30.411 33.767 29.798 33.965 29.103C34.164 28.408 34.311 27.625 34.484 26.778C34.656 25.931 34.803 24.994 35 24.019C35.197 23.045 35.397 21.99 35.665 20.931C35.932 19.872 36.231 18.752 36.606 17.664C36.982 16.577 37.411 15.457 37.918 14.407C38.425 13.356 39.001 12.308 39.647 11.363C40.293 10.418 41.017 9.512 41.792 8.737C42.568 7.962 43.42 7.263 44.301 6.713C45.182 6.163 46.129 5.722 47.079 5.436C48.029 5.151 49.026 5 50 5C50.974 5 51.971 5.151 52.921 5.436C53.871 5.722 54.818 6.163 55.699 6.713C56.58 7.263 57.432 7.962 58.208 8.737C58.983 9.512 59.707 10.418 60.353 11.363C60.999 12.308 61.575 13.356 62.082 14.407C62.589 15.457 63.018 16.577 63.394 17.664C63.769 18.752 64.068 19.872 64.335 20.931C64.603 21.99 64.803 23.045 65 24.019C65.197 24.994 65.344 25.931 65.516 26.778C65.689 27.625 65.836 28.408 66.035 29.103C66.233 29.798 66.434 30.411 66.708 30.948C66.982 31.484 67.287 31.932 67.678 32.322C68.068 32.713 68.516 33.018 69.052 33.292C69.589 33.566 70.202 33.767 70.897 33.965C71.592 34.164 72.375 34.311 73.222 34.484C74.069 34.656 75.006 34.803 75.981 35C76.955 35.197 78.01 35.397 79.069 35.665C80.128 35.932 81.248 36.231 82.336 36.606C83.423 36.982 84.543 37.411 85.593 37.918C86.644 38.425 87.692 39.001 88.637 39.647C89.582 40.293 90.488 41.017 91.263 41.792C92.038 42.568 92.737 43.42 93.287 44.301C93.837 45.182 94.278 46.129 94.564 47.079C94.849 48.029 95 49.026 95 50Z",Be=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Ie=(e,t)=>`<span class="${e}">${Be(t)}</span>`,Ym=new Set("import export default from const let var function return if else for while new class extends async await true false null undefined typeof in of switch case break continue this try catch throw".split(" "));function Gm(e){const t=new RegExp(["(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/|\\{\\/\\*[\\s\\S]*?\\*\\/\\})","(\"(?:[^\"\\\\\\n]|\\\\.)*\"|'(?:[^'\\\\\\n]|\\\\.)*'|`(?:[^`\\\\]|\\\\.)*`)","(<\\/?)([A-Za-z][\\w.]*)?","(\\/?>)","(\\b\\d+(?:\\.\\d+)?\\b)","([A-Za-z_$][\\w$]*)"].join("|"),"g");let n="",s=0,r=!1,o;for(;o=t.exec(e);)if(n+=Be(e.slice(s,o.index)),s=t.lastIndex,o[1])n+=Ie("tk-c",o[1]);else if(o[2])n+=Ie("tk-s",o[2]);else if(o[3]!==void 0)o[4]||o[3]==="</"||e[s]===">"?(n+=Ie("tk-p",o[3])+(o[4]?Ie("tk-t",o[4]):""),r=!0):n+=Be(o[0]);else if(o[5])n+=Ie("tk-p",o[5]),r=!1;else if(o[6])n+=Be(o[6]);else if(o[7]){const a=o[7],i=e[s];Ym.has(a)?n+=Ie("tk-k",a):r&&(i==="="||i===" "||i===`
`)&&/^[a-z]/.test(a)?n+=Ie("tk-n",a):/^[A-Z]/.test(a)||i==="("?n+=Ie("tk-t",a):n+=Be(a)}return n+Be(e.slice(s))}function Km(e){const t=/(\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|([^{}:;]+)(?=\{)|([\w-]+)(?=\s*:)/g;let n="",s=0,r;for(;r=t.exec(e);)if(n+=Be(e.slice(s,r.index)),s=t.lastIndex,r[1])n+=Ie("tk-c",r[1]);else if(r[2])n+=Ie("tk-s",r[2]);else if(r[3]){const o=r[3].match(/^\s*/)[0];n+=Be(o)+Ie("tk-t",r[3].slice(o.length))}else r[4]&&(n+=Ie("tk-n",r[4]));return n+Be(e.slice(s))}function qm(e){return e.split(`
`).map(t=>{if(/^\s*#/.test(t))return Ie("tk-c",t);const n=t.match(/^(\s*)(\S+)(.*)$/);return n?Be(n[1])+Ie("tk-k",n[2])+Be(n[3]):Be(t)}).join(`
`)}function Qm(e){return Be(e).replace(/(&quot;|")([^"\n]*?)\1(?=\s*:)/g,'<span class="tk-n">"$2"</span>').replace(/: ("(?:[^"\\\n]|\\.)*")/g,': <span class="tk-s">$1</span>')}function Xm(e,t){return t==="css"?Km(e):t==="bash"||t==="sh"?qm(e):t==="json"?Qm(e):Gm(e)}function Zm(e){const t=[];let n=[];for(const s of e.split(`
`)){let r=n.join("")+s;const o=s.match(/<span class="[^"]*">|<\/span>/g)||[];for(const a of o)a==="</span>"?n.pop():n.push(a);r+="</span>".repeat(n.length),t.push(r)}return t}const eg={4:[{file:"Terminal",lang:"bash",code:`# Install React With Build Tool Vite
npm create vite@latest

# Start Development Server
npm run dev`,note:"Commands from the lesson"}],5:[{file:"Terminal",lang:"bash",code:`npm install dayjs
npm uninstall dayjs
npm i dayjs`,note:"Commands from the lesson"},{file:"settings.json",lang:"json",code:`"terminal.integrated.automationProfile.windows": {
  "path": "C:\\\\Windows\\\\System32\\\\cmd.exe"
},`,note:"VS Code setting: open Run in CMD instead of PowerShell"}],7:[{file:"src/App.jsx",lang:"jsx",code:`import './App.css'

function App() {
  return (
    <>
      <h1>Learn React</h1>
      <p className="description">Elzero Web School</p>
    </>
  );
}

export default App;`}],8:[{file:"src/App.jsx",lang:"jsx",code:`import './App.css'

function App() {

  const courseName = "Reactjs";
  const instructor = "Elzero";

  const course = {
    title: "Reactjs",
    lessons: 60,
    duration: 10, // Minute
  };

  return (
    <div>
      <h1>Learn {courseName}</h1>
      <p className="description">Elzero Web School By {instructor}</p>
      <p>{50 * 50}</p>
      <p>{"reactjs".toUpperCase()}</p>
      <p>Course Name Is: {course.title}</p>
      <p>Course Lesssons Number Is: {course.lessons}</p>
      <p>Course Total Duration In Minutes Is: {course.lessons * course.duration}</p>
    </div>
  );
}

export default App;`}],9:[{file:"src/App.jsx",lang:"jsx",code:`import './App.css'

function CourseCard() {

  const course = {
    title: "Reactjs",
    lessons: 60,
    duration: 10, // Minute
    price: 100,
  };

  return (
    <div>
      <p>Course Name Is: {course.title}</p>
      <p>Course Lesssons Number Is: {course.lessons}</p>
      <p>Course Total Duration In Minutes Is: {course.lessons * course.duration}</p>
      <p>Price Is: {course.price}</p>
    </div>
  );

}

function App() {
  return (
    <>
      <CourseCard />
      <CourseCard />
      <CourseCard />
    </>
  );
}

export default App;`}],10:[{file:"src/App.jsx",lang:"jsx",code:`import './App.css'
import CourseCard from './components/CourseCard';

function App() {
  return (
    <>
      <CourseCard />
      <CourseCard />
      <CourseCard />
    </>
  );
}

export default App;`},{file:"src/components/CourseCard.jsx",lang:"jsx",code:`function CourseCard() {
  const course = {
    title: "Reactjs",
    lessons: 60,
    duration: 10, // Minute
    price: 100,
  };
  return (
    <div>
      <p>Course Name Is: {course.title}</p>
      <p>Course Lesssons Number Is: {course.lessons}</p>
      <p>Course Total Duration In Minutes Is: {course.lessons * course.duration}</p>
      <p>Price Is: {course.price}</p>
    </div>
  );
}

export default CourseCard;`}],11:[{file:"src/App.jsx",lang:"jsx",code:`import './App.css'
import CourseCard from './components/CourseCard';

function App() {
  return (
    <>
      <CourseCard 
        title="HTML" 
        lessons={30}
        price={15}
      />
      <CourseCard 
        title="CSS" 
        lessons={60}
        price={35}
      />
      <CourseCard 
        title="JS" 
        lessons={80}
        price={50}
      />
      <CourseCard 
        title="Reactjs" 
        lessons={70}
        price={40}
      />
    </>
  );
}

export default App;`},{file:"src/components/CourseCard.jsx",lang:"jsx",code:`function CourseCard(courseDetails) {

  // console.log(courseDetails);
  // console.log(typeof courseDetails.title);
  // console.log(typeof courseDetails.lessons);

  return (
    <div>
      <p>Course Name Is: {courseDetails.title}</p>
      <p>Course Lesssons Number Is: {courseDetails.lessons}</p>
      <p>Price Is: {courseDetails.price}</p>
    </div>
  );
}

export default CourseCard;`}],12:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <Header />

      <CourseCard title="HTML" lessons={30} price={15} />
      <CourseCard title="CSS" lessons={60} price={35} />
      <CourseCard title="JS" lessons={80} price={50} />
      <CourseCard title="Reactjs" lessons={70} price={40} />
      
      <Footer />
    </>
  );
}

export default App;`},{file:"src/components/layout/Header.jsx",lang:"jsx",code:`import "./header.css";
import Navbar from "./Navbar";

function Header() {
  return (
    <header className="site-header">
      <div>
        <a className="site-logo" href="/">
          Elzero Web School
        </a>
      </div>

	  <Navbar />
    </header>
  );
}
export default Header;`},{file:"src/components/layout/header.css",lang:"css",code:`.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  background-color: #282c34;
}
.site-header a {
  color: white;
  text-decoration: none;
}
.site-logo {
  font-size: 24px;
  font-weight: bold;
}
.site-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}`},{file:"jsx",lang:"jsx",code:`function CourseCard(courseDetails) {
  return (
    <div>
      <p>Course Name Is: {courseDetails.title}</p>
      <p>Course Lesssons Number Is: {courseDetails.lessons}</p>
      <p>Price Is: {courseDetails.price}</p>
    </div>
  );
}

export default CourseCard;`}],13:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <Header />

      <main>
        <div className="courses" id="courses">
          <CourseCard title="HTML" lessons={30} price={15} />
          <CourseCard title="CSS" lessons={60} price={35} />
          <CourseCard title="JS" lessons={80} price={50} />
          <CourseCard title="Reactjs" lessons={70} price={40} />
          <CourseCard title="Git" lessons={20} price={15} />
          <CourseCard title="Github" lessons={25} price={20} />
          <CourseCard title="TypeScript" lessons={40} price={30} />
          <CourseCard title="Gulpjs" lessons={20} price={15} />
        </div>
      </main>
      
      <Footer />
    </>
  );
}

export default App;`},{file:"src/app.css",lang:"css",code:`.courses {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 24px;
}`},{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard(courseDetails) {
  return (
    <div className="course-card">
      <p>Course Name Is: {courseDetails.title}</p>
      <p>Course Lesssons Number Is: {courseDetails.lessons}</p>
      <p>Price Is: {courseDetails.price}</p>
    </div>
  );
}

export default CourseCard;`},{file:"src/components/course-card.css",lang:"css",code:`.course-card {
  min-width: 0;
  padding: 28px;
  background-color: white;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
  transition: box-shadow 0.2s;
}
.course-card:hover {
  box-shadow: 0 12px 32px rgb(15 23 42 / 12%);
}
.course-card p {
  margin: 0;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.course-card p:first-child {
  margin-bottom: 20px;
  color: #0f172a;
  font-size: 22px;
  font-weight: bold;
}
.course-card p:nth-child(2) {
  padding-bottom: 20px;
  color: #64748b;
  border-bottom: 1px solid #e2e8f0;
}
.course-card p:last-child {
  padding-top: 20px;
  color: #1d4ed8;
  font-size: 20px;
  font-weight: bold;
}`},{file:"src/index.css",lang:"css",code:`body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
}
main {
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  padding: 40px 24px;
  flex: 1;
}`},{file:"src/components/layout/header.css",lang:"css",code:`.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 24px;
  padding: 24px max(24px, calc((100% - 1152px) / 2));
  background-color: #0f172a;
  border-bottom: 3px solid #2563eb;
}
.site-logo {
  color: #f8fafc;
  font-size: 24px;
  font-weight: bold;
  letter-spacing: -1px;
  text-decoration: none;
}
.site-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.site-nav a {
  padding: 10px 16px;
  color: #cbd5e1;
  border-radius: 8px;
  transition: background-color 0.2s, color 0.2s;
  text-decoration: none;
}
.site-nav a:hover {
  color: white;
  background-color: #1e3a5f;
}
@media (max-width: 600px) {
  .site-header {
    flex-direction: column;
    text-align: center;
  }
  .site-nav {
    justify-content: center;
  }
}`}],14:[{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ title: courseInfo, lessons, price }) {

  // const { title, lessons, price } = courseDetails;
  console.log(courseInfo);
  console.log(lessons);
  console.log(price);

  return (
    <div className="course-card">
      <p>Course Name Is: {courseInfo}</p>
      <p>Course Lesssons Number Is: {lessons}</p>
      <p>Price Is: {price}</p>
    </div>
  );
}

export default CourseCard;`}],15:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <Header />

      <main>
        <div className="courses" id="courses">
          <CourseCard title="HTML" lessons={30} price={15} />
          <CourseCard title="CSS" lessons={60} price={35} />
          <CourseCard title="JS" lessons={80} price={50} />
          <CourseCard title="Reactjs" lessons={70} price={40} />
          <CourseCard title="Git" lessons={20} price={15} />
          <CourseCard title="Github" lessons={25} price={20} />
          <CourseCard title="TypeScript" lessons={40} price={30} />
          <CourseCard title="Gulpjs" lessons={20} price={15} />
          <CourseCard title="Gruntjs" lessons={20} price="" />
          <CourseCard title="Unit Test" lessons={10} />
        </div>
      </main>
      
      <Footer />
    </>
  );
}

export default App;`},{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ 
  title: courseInfo = "Unknown", 
  lessons = 0, 
  price = 0 
}) {

  console.log(courseInfo);
  console.log(lessons);
  console.log(price);

  return (
    <div className="course-card">
      <p>Course Name Is: {courseInfo}</p>
      <p>Course Lesssons Number Is: {lessons}</p>
      <p>Price Is: {price}</p>
    </div>
  );
}

export default CourseCard;`}],16:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

function App() {

  const htmlCourse = {
    title: "HTML",
    lessons: 30,
    price: 15,
  }

  const cssCourse = {
    title: "CSS",
    lessons: 40,
    price: 25,
  }

  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          <CourseCard course={htmlCourse} />
          <CourseCard course={cssCourse} />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({course}) {

  // console.log(details);
  // console.log(typeof details);

  // console.log(course);

  const { title, lessons, price } = course;

  return (
    <div className="course-card">
      <p>Course Name Is: {title}</p>
      <p>Course Lesssons Number Is: {lessons}</p>
      <p>Price Is: {price}</p>
    </div>
  );
}

export default CourseCard;`}],17:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

function App() {

  const htmlCourse = {
    title: "HTML",
    lessons: 30,
    price: 15,
  }

  const cssCourse = {
    title: "CSS",
    lessons: 40,
    price: 25,
  }

  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          <CourseCard course={htmlCourse} />
          <CourseCard course={cssCourse} />
          <CourseCard course={{title: "JS", lessons: 60, price: 50}} />
          <CourseCard course={{title: "Reactjs", lessons: 50}} />
          <CourseCard course={{title: "TypeScript"}} />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ course }) {

  // const { course } = props;

  const { title = "Unknown", lessons = 0, price = 0 } = course;

  return (
    <div className="course-card">
      <p>Course Name Is: {title}</p>
      <p>Course Lesssons Number Is: {lessons}</p>
      <p>Price Is: {price}</p>
    </div>
  );
}

export default CourseCard;`}],18:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

function App() {

  const htmlCourse = {
    title: "HTML",
    lessons: 30,
    price: 15,
  }

  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          <CourseCard duration={50} {...htmlCourse} />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ title, lessons, price, duration }) {

  return (
    <div className="course-card">
      <p>Course Name Is: {title}</p>
      <p>Course Lesssons Number Is: {lessons}</p>
      <p>Price Is: {price}</p>
      <p>Duration Is: {duration}</p>
    </div>
  );
}

export default CourseCard;`}],19:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

function App() {

  const htmlCourse = {
    title: "HTML",
    lessons: 30,
    price: 15,
  }

  const cssCourse = {
    title: "CSS",
    lessons: 50,
    price: 25,
  }

  const jsCourse = {
    title: "JS",
    lessons: 60,
    price: 28,
  }

  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          <CourseCard {...htmlCourse}>
            <a href="https://elzero.org">Elzero Course</a>
          </CourseCard>
          <CourseCard {...cssCourse}>
            <p>This Course Has Challanges</p>
          </CourseCard>
          <CourseCard {...jsCourse} />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ title, lessons, price, children }) {

  console.log(children);
  return (
    <div className="course-card">
      <p>Course Name Is: {title}</p>
      <p>Course Lesssons Number Is: {lessons}</p>
      <p>Price Is: {price}</p>
      
      {children}
    </div>
  );
}

export default CourseCard;`}],20:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          <CourseCard title="HTML" lessons={30} price={15}>
            <p>This Course Has No Challanges</p>
          </CourseCard>
          <CourseCard title="CSS" lessons={50} price={25}>
            <p>This Course Has Challanges</p>
          </CourseCard>
          <CourseCard title="JS" lessons={60}>
            <p>This Course Has Challanges</p>
          </CourseCard>
          <CourseCard title="Reactjs">
            <p>This Course Has Challanges</p>
          </CourseCard>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ title, lessons, price = 0, children }) {

  // console.log(lessons);

  // let priceText;

  // if (price === 0) {

  //   priceText = "Free";

  // } else {

  //   priceText = \`\${price} EGP\`;

  // }

  // let lessonsText;

  // if (lessons === undefined) {

  //   lessonsText = "This Course Has No Lessons";

  // } else {

  //   lessonsText = \`Course Lesssons Number Is \${lessons}\`;

  // }

  // Condition ? ValueIfTrue : ValueIfFalse;
  // price === 0 ? "Free" : \`\${price} EGP\`;
  // lessons === undefined ? "This Course Has No Lessons" : \`Course Lesssons Number Is \${lessons}\`;

  return (
    <div className="course-card">
      <p>Course Name Is: {title}</p>
      <p>{lessons === undefined ? "Course Has No Lessons" : \`Lesssons Number Is \${lessons}\`}</p>
      <p>Price Is: {price === 0 ? "Free" : \`\${price} EGP\`}</p>
      
      {children}
    </div>
  );
}

export default CourseCard;`}],21:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          <CourseCard title="HTML" lessons={30} price={15} isSpecial={true} />
          <CourseCard title="CSS" lessons={50} price={25} challenges="Yes" isSpecial={true} />
          <CourseCard title="JS" lessons={60} challenges="Yes" />
          <CourseCard title="Reactjs" challenges="Yes" />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ title, lessons, price = 0, challenges, isSpecial = false, children }) {
  console.log(challenges);
  return (
    <div className="course-card">
      <p>Course Name Is: {title}</p>
      <p>{lessons === undefined ? "No Lessons" : \`Lesssons Count: \${lessons}\`}</p>
      <p>Price Is: {price === 0 ? "Free" : \`\${price} EGP\`}</p>
      <p>{challenges === "Yes" ? "Has Challenges" : "No Challenges"}</p>
      {/* {isSpecial ? <span>Special Course</span> : null} */}
      {isSpecial && <span>Special Course</span>}
      {children}
    </div>
  );
}

export default CourseCard;`},{file:"src/components/course-card.css",lang:"css",code:`.course-card {
  min-width: 0;
  padding: 28px;
  background-color: white;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
  transition: box-shadow 0.2s;
  position: relative;
}
.course-card:hover {
  box-shadow: 0 12px 32px rgb(15 23 42 / 12%);
}
.course-card p {
  margin: 0;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.course-card p:first-child {
  margin-bottom: 20px;
  color: #0f172a;
  font-size: 22px;
  font-weight: bold;
}
.course-card p:nth-child(2) {
  padding-bottom: 20px;
  color: #64748b;
  border-bottom: 1px solid #e2e8f0;
}
.course-card p:last-child {
  padding-top: 20px;
  color: #1d4ed8;
  font-size: 20px;
  font-weight: bold;
}
.course-card .special {
  position: absolute;
  right: 10px;
  top: 10px;
  background-color: #F44336;
  color: wheat;
  font-weight: bold;
  padding: 4px 5px 5px;
  border-radius: 6px;
  font-size: 12px;
}`}],22:[{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ title, lessons, price = 0, challenges, isSpecial = false, children }) {
  return (
    <div className="course-card">
      <h3>{title}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : \`Lesssons Count: \${lessons}\`}
      </p>
      <div className="info">
        {price === 0 ? <span className="free">Free</span> : <span>{price} EGP</span>}
        <span>{challenges === "Yes" ? "Has Challenges" : "No Challenges"}</span>
      </div>
      {isSpecial && <span className="special">Special</span>}
      {children}
    </div>
  );
}

export default CourseCard;`},{file:"src/components/course-card.css",lang:"css",code:`.course-card {
  min-width: 0;
  padding: 20px;
  background-color: white;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
  transition: box-shadow 0.2s;
  position: relative;
}
.course-card:hover {
  box-shadow: 0 12px 32px rgb(15 23 42 / 12%);
}
.course-card h3 {
  margin-top: 0;
}
.course-card .lessons-count {
  color: #888;
}
.course-card .info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #ccc;
  padding-top: 15px;
}
.course-card .info .free {
  background-color: #F44336;
  color: white;
  padding: 3px 10px 4px;
  font-weight: bold;
  font-size: 12px;
  border-radius: 6px;
}
.course-card .special {
  position: absolute;
  top: 15px;
  right: 15px;
  background-color: #009688;
  color: white;
  padding: 3px 10px 4px;
  font-weight: bold;
  font-size: 12px;
  border-radius: 6px;
}`}],23:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";

function App() {

  // const htmlCourse = {
  //   title: "HTML",
  //   lessons: 30,
  //   price: 15,
  //   isSpecial: true,
  //   challenges: "No",
  // }
  // const cssCourse = {
  //   title: "CSS",
  //   lessons: 50,
  //   price: 25,
  //   isSpecial: false,
  //   challenges: "Yes",
  // }

  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          <CourseCard {...courses[0]} />
          <CourseCard {...courses[1]} />
          <CourseCard {...courses[2]} />
          <CourseCard {...courses[3]} />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/data/courses.js",lang:"javascript",code:`const courses = [
  {
    title: "HTML",
    lessons: 30,
    price: 15,
    isSpecial: true,
    challenges: "No",
  },
  {
    title: "CSS",
    lessons: 50,
    price: 25,
    isSpecial: false,
    challenges: "Yes",
  },
  {
    title: "JS",
    lessons: 70,
    price: 28,
    isSpecial: false,
    challenges: "Yes",
  },
  {
    title: "React",
    lessons: 80,
    price: 0,
    isSpecial: true,
    challenges: "Yes",
  },
];

export default courses;`}],24:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";

function App() {
  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          {courses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ title, lessons, price = 0, challenges, isSpecial = false, children }) {

  const numbers = [1, 2, 3, 4];

  // const result = numbers.map((num) => {
  //   return num * 2;
  // });

  const result = numbers.map((num) => num);

  console.log(result);

  return (
    <div className="course-card">
      <h3>{title}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : \`Lesssons Count: \${lessons}\`}
      </p>
      <div className="info">
        {price === 0 ? <span className="free">Free</span> : <span>{price} EGP</span>}
        <span>{challenges === "Yes" ? "Has Challenges" : "No Challenges"}</span>
      </div>
      {isSpecial && <span className="special">Special</span>}
      {children}
    </div>
  );
}

export default CourseCard;`},{file:"src/data/courses.js",lang:"javascript",code:`const courses = [
  {
    id: 1,
    title: "HTML",
    lessons: 30,
    price: 15,
    isSpecial: true,
    challenges: "No",
  },
  {
    id: 2,
    title: "CSS",
    lessons: 50,
    price: 25,
    isSpecial: false,
    challenges: "Yes",
  },
  {
    id: 3,
    title: "JS",
    lessons: 70,
    price: 28,
    isSpecial: false,
    challenges: "Yes",
  },
  {
    id: 4,
    title: "React",
    lessons: 80,
    price: 0,
    isSpecial: true,
    challenges: "Yes",
  },
  {
    id: 5,
    title: "Git",
    lessons: 20,
    price: 20,
    isSpecial: false,
    challenges: "No",
  },
  {
    id: 6,
    title: "GitHub",
    lessons: 25,
    price: 25,
    isSpecial: true,
    challenges: "No",
  }
];

export default courses;`}],25:[{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ id, title, lessons, price = 0, challenges, isSpecial = false, children }) {
  return (
    <div className="course-card" id={\`card-\${id}\`}>
      <h3>{title}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : \`Lesssons Count: \${lessons}\`}
      </p>
      <div className="info">
        {price === 0 ? <span className="free">Free</span> : <span>{price} EGP</span>}
        <span>{challenges === "Yes" ? "Has Challenges" : "No Challenges"}</span>
      </div>
      {isSpecial && <span className="special">Special</span>}
      {children}
    </div>
  );
}

export default CourseCard;`}],26:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";

function App() {

  // const specialCourses = courses.filter((course) => course.isSpecial === true);
  // console.log(specialCourses);

  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          {courses.filter((course) => course.isSpecial === true).map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;`}],27:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";

function App() {

  const bigCourses = courses.filter((course) => {
    return course.lessons > 50;
  });

  console.log(bigCourses);
  console.log(bigCourses.length);

  // {Condition ? (

  //   <div>If True</div> 

  // ) : (

  //   <div>If False</div> 

  // )}

  return (
    <>
      <Header />
      <main>

        {bigCourses.length > 0 ? (

          <div className="courses" id="courses">
            {bigCourses.map((course) => {
              return <CourseCard key={course.id} {...course} />;
            })}
          </div>

        ) : (

          <div>No Big Courses</div> 

        )}

      </main>
      <Footer />
    </>
  );
}

export default App;`}],28:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";

function App() {
  return (
    <>
      <Header />
      <main>
        <Stats courses={courses} />
        <div className="courses" id="courses">
          {courses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/components/CoursesStats.jsx",lang:"jsx",code:`import "./course-stats.css";

function Stats({ courses }) {
  // console.log(courses);

  const totalCourses = courses.length;

  const freeCourses = courses.filter((course) => {
    return (course.price ?? 0) === 0;
  }).length;

  const specialCourses = courses.filter((course) => {
    return course.isSpecial === true;
  }).length;

  return (
    <div className="course-stats">
      <div className="course-stats-item">
        <span>{totalCourses}</span>
        <p>Total Courses</p>
      </div>
      <div className="course-stats-item">
        <span>{freeCourses}</span>
        <p>Free Courses</p>
      </div>
      <div className="course-stats-item">
        <span>{specialCourses}</span>
        <p>Special Courses</p>
      </div>
    </div>
  );
}

export default Stats;`},{file:"src/components/course-stats.css",lang:"css",code:`.course-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}
.course-stats-item {
  padding: 24px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background-color: #fff;
  text-align: center;
}
.course-stats-item span {
  display: block;
  margin-bottom: 8px;
  color: #2563eb;
  font-size: 36px;
  font-weight: bold;
}
.course-stats-item p {
  margin: 0;
  color: #475569;
  font-size: 16px;
}`}],29:[{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ id, title, lessons, price = 0, challenges, isSpecial = false, children }) {

  function showCourseName() {
    console.log(\`Course Name Is: \${title}\`);
  }

  return (
    <div className="course-card" id={\`card-\${id}\`}>
      <h3>{title}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : \`Lesssons Count: \${lessons}\`}
      </p>
      <div className="info">
        {price === 0 ? <span className="free">Free</span> : <span>{price} EGP</span>}
        <span>{challenges === "Yes" ? "Has Challenges" : "No Challenges"}</span>
      </div>
      {isSpecial && <span className="special">Special</span>}
      <button type="button" onClick={showCourseName}>
        Click To Show Course Name
      </button>
      {children}
    </div>
  );
}

export default CourseCard;`}],30:[{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ id, title, lessons, price = 0, challenges, isSpecial = false, children }) {

  function showMsg(msg) {
    console.log(msg);
  }

  return (
    <div className="course-card" id={\`card-\${id}\`}>
      <h3>{title}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : \`Lesssons Count: \${lessons}\`}
      </p>
      <div className="info">
        {price === 0 ? <span className="free">Free</span> : <span>{price} EGP</span>}
        <span>{challenges === "Yes" ? "Has Challenges" : "No Challenges"}</span>
      </div>
      {isSpecial && <span className="special">Special</span>}
      <button type="button" onClick={() => showMsg("Save Course")}>
        Save Course
      </button>
      <button type="button" onClick={() => showMsg("Share Course")}>
        Share Course
      </button>
      {children}
    </div>
  );
}

export default CourseCard;`}],31:[{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ id, title, lessons, price = 0, challenges, isSpecial = false, children }) {

  function showEventInfo(event) {
    console.log(event);
    console.log(typeof event);
    console.log(event.type);
    console.log(event.currentTarget);
    console.log(event.currentTarget.textContent);
    console.log(event.currentTarget.className);
  }

  return (
    <div className="course-card" id={\`card-\${id}\`}>
      <h3>{title}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : \`Lesssons Count: \${lessons}\`}
      </p>
      <div className="info">
        {price === 0 ? <span className="free">Free</span> : <span>{price} EGP</span>}
        <span>{challenges === "Yes" ? "Has Challenges" : "No Challenges"}</span>
      </div>
      {isSpecial && <span className="special">Special</span>}
      <button type="button" onClick={showEventInfo} className="show">
        Show Event Info
      </button>
      {children}
    </div>
  );
}

export default CourseCard;`}],32:[{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({ id, title, lessons, price = 0, challenges, isSpecial = false, children }) {

  function cardClicked() {
    console.log("Card Clicked");
  }

  function btnClicked(event) {
    event.stopPropagation();
    console.log("Button Clicked");
  }

  return (
    <div className="course-card" id={\`card-\${id}\`} onClick={cardClicked}>
      <h3>{title}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : \`Lesssons Count: \${lessons}\`}
      </p>
      <div className="info">
        {price === 0 ? <span className="free">Free</span> : <span>{price} EGP</span>}
        <span>{challenges === "Yes" ? "Has Challenges" : "No Challenges"}</span>
      </div>
      {isSpecial && <span className="special">Special</span>}
      <button type="button" className="show" onClick={btnClicked}>
        Click
      </button>
      {children}
    </div>
  );
}

export default CourseCard;`}],34:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";

function App() {
  return (
    <>
      <Header />
      <main>
        <Stats courses={courses} />
        <div className="courses" id="courses">
          {courses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
        <Counter />
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/components/Counter.jsx",lang:"jsx",code:`import { useState } from "react";

function Counter() {

  // console.log(useState(0));

  // Destructuring Array
  const [count, setCount] = useState(0);

  // console.log(count);
  // console.log(setCount);

  // function increaseCount() {
  //   setCount(count + 1);
  // }

  return (
    <div>
      <p>Count: {count}</p>
      <button type="button" onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  )
}

export default Counter;`}],35:[{file:"src/components/Counter.jsx",lang:"jsx",code:`import { useState } from "react";

function Counter() {
  // Destructuring Array
  const [count, setCount] = useState(0);
  const [isVisible, setVisible] = useState(true);
  return (
    <div>
      {/* { isVisible ? <p>Count: {count}</p> : null } */}
      { isVisible && <p>Count: {count}</p> }
      <button type="button" onClick={() => setCount(count + 1)}>Increase</button>
      <button type="button" onClick={() => setCount(count - 1)}>Decrease</button>

      {/* <button type="button" onClick={() => setVisible(true)}>Show</button>
      <button type="button" onClick={() => setVisible(false)}>Hide</button> */}

      <button type="button" onClick={() => setVisible(!isVisible)}>
        { isVisible ? "Hide" : "Show" }
      </button>
    </div>
  )
}

export default Counter;`}],36:[{file:"src/components/Counter.jsx",lang:"jsx",code:`import { useState } from "react";
import "./counter.css";

function Counter() {
  const [count, setCount] = useState(0);
  const [isVisible, setVisible] = useState(true);

  return (
    <div className="counter">
      {isVisible && <p className="counter-value">Count: {count}</p>}
      <div className="counter-actions">
        <button
          className="counter-increase"
          type="button"
          onClick={() => setCount(count + 1)}>
          Increase
        </button>

        <button
          className="counter-decrease"
          type="button"
          onClick={() => setCount(count - 1)}>
          Decrease
        </button>

        <button
          className="counter-toggle"
          type="button"
          onClick={() => setVisible(!isVisible)}
          aria-expanded={isVisible}>
          {isVisible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

export default Counter;`},{file:"src/components/counter.css",lang:"css",code:`.counter {
  width: 100%;
  max-width: 440px;
  box-sizing: border-box;
  margin: 30px auto;
  padding: 28px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
  text-align: center;
}

.counter .counter-value {
  margin: 0 0 24px;
  padding: 24px 12px;
  background-color: #eff6ff;
  color: #2563eb;
  border: 1px solid #dbeafe;
  border-radius: 12px;
  font-size: 36px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.counter .counter-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.counter .counter-actions button {
  flex: 1 1 100px;
  padding: 12px 16px;
  border: 1px solid transparent;
  border-radius: 10px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s,
    border-color 0.2s;
}

.counter .counter-actions button:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 3px;
}

/* Increase */
.counter .counter-increase {
  background-color: #2563eb;
  color: #fff;
}

.counter .counter-increase:hover {
  background-color: #1d4ed8;
}

/* Decrease */
.counter .counter-decrease {
  background-color: #fff1f2;
  color: #be123c;
  border-color: #fecdd3;
}

.counter .counter-decrease:hover {
  background-color: #ffe4e6;
}

/* Show And Hide */
.counter .counter-toggle {
  background-color: #f1f5f9;
  color: #475569;
  border-color: #e2e8f0;
}

.counter .counter-toggle:hover {
  background-color: #e2e8f0;
}`},{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import { useState } from "react";
import "./course-card.css";

function CourseCard({
  id,
  title,
  lessons,
  price = 0,
  challenges,
  description,
  isSpecial = false,
  children,
}) {
  const [isVisible, setVisible] = useState(false);

  return (
    <div className="course-card" id={\`card-\${id}\`}>
      <h3>{title}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : \`Lesssons Count: \${lessons}\`}
      </p>
      <div className="info">
        {price === 0 ? (
          <span className="free">Free</span>
        ) : (
          <span>{price} EGP</span>
        )}
        <span>{challenges === "Yes" ? "Has Challenges" : "No Challenges"}</span>
      </div>
      {isSpecial && <span className="special">Special</span>}

      {description && (
        <button
          className="description-toggle"
          type="button"
          onClick={() => setVisible(!isVisible)}
          aria-expanded={isVisible}>
          {isVisible ? "Hide Description" : "Show Description"}
        </button>
      )}

      {isVisible && <p className="course-description">{description}</p>}

      {children}
    </div>
  );
}

export default CourseCard;`},{file:"src/components/course-card.css",lang:"css",code:`.course-card {
  position: relative;
  min-width: 0;
  padding: 24px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.course-card:hover {
  border-color: #93c5fd;
  box-shadow: 0 12px 32px rgb(15 23 42 / 10%);
}

.course-card h3 {
  margin: 0 0 12px;
  padding-right: 85px;
  color: #0f172a;
  font-size: 24px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.course-card .lessons-count {
  margin: 0 0 20px;
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
}

/* Price And Challenges */
.course-card .info {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-top: 18px;
  border-top: 1px solid #e2e8f0;
}

.course-card .info > span:first-child {
  color: #2563eb;
  font-size: 18px;
  font-weight: 700;
}

.course-card .info > span:last-child {
  color: #64748b;
  font-size: 13px;
}

.course-card .info > .free {
  padding: 5px 12px;
  background-color: #dcfce7;
  color: #15803d;
  border-radius: 8px;
  font-size: 13px;
}

/* Special Badge */
.course-card .special {
  position: absolute;
  top: 24px;
  right: 20px;
  padding: 5px 10px;
  background-color: #fef3c7;
  color: #92400e;
  border: 1px solid #fde68a;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
}

/* Description Button */
.course-card .description-toggle {
  display: block;
  width: 100%;
  margin-top: 22px;
  padding: 12px 16px;
  background-color: #eff6ff;
  color: #2563eb;
  border: 1px solid #bfdbfe;
  border-radius: 10px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s,
    border-color 0.2s;
}

.course-card .description-toggle:hover {
  background-color: #2563eb;
  color: #fff;
  border-color: #2563eb;
}

.course-card .description-toggle:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 3px;
}

.course-card .description-toggle[aria-expanded="true"] {
  background-color: #2563eb;
  color: #fff;
  border-color: #2563eb;
}

/* Description */
.course-card .course-description {
  margin: 16px 0 0;
  padding: 16px;
  background-color: #f8fafc;
  color: #475569;
  border-left: 3px solid #2563eb;
  border-radius: 0 10px 10px 0;
  font-size: 14px;
  line-height: 1.8;
  overflow-wrap: anywhere;
}`},{file:"src/data/courses.js",lang:"javascript",code:`const courses = [
  {
    id: 1,
    title: "HTML",
    lessons: 30,
    price: 15,
    isSpecial: true,
    challenges: "No",
    description: "HTML Course Description",
  },
  {
    id: 2,
    title: "CSS",
    lessons: 50,
    price: 25,
    isSpecial: false,
    challenges: "Yes",
    description: "CSS Course Description",
  },
  {
    id: 3,
    title: "JS",
    lessons: 70,
    price: 28,
    isSpecial: false,
    challenges: "Yes",
    description: "JS Course Description",
  },
  {
    id: 4,
    title: "React",
    lessons: 80,
    price: 0,
    isSpecial: true,
    challenges: "Yes",
    description: "Reactjs Course Description",
  },
  {
    id: 5,
    title: "Git",
    lessons: 20,
    price: 20,
    isSpecial: false,
    challenges: "No",
  },
  {
    id: 6,
    title: "GitHub",
    lessons: 25,
    price: 25,
    isSpecial: true,
    challenges: "No",
  }
];

export default courses;`}],37:[{file:"src/components/Counter.jsx",lang:"jsx",code:`import { useState } from "react";
import "./counter.css";

function Counter() {
  const [count, setCount] = useState(0);
  const [isVisible, setVisible] = useState(true);

  let countClass = 'zero';

  if (count > 0) {
    countClass = 'positive';
  } else if (count < 0) {
    countClass = 'negative';
  }

  return (
    <div className="counter">
      {isVisible && <p className={\`counter-value \${countClass}\`}>Count: {count}</p>}
      <div className="counter-actions">
        <button
          className="counter-increase"
          type="button"
          onClick={() => setCount(count + 1)}>
          Increase
        </button>

        <button
          className="counter-decrease"
          type="button"
          onClick={() => setCount(count - 1)}>
          Decrease
        </button>

        <button
          className="counter-toggle"
          type="button"
          onClick={() => setVisible(!isVisible)}
          aria-expanded={isVisible}>
          {isVisible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

export default Counter;`},{file:"src/components/counter.css",lang:"css",code:`.counter .counter-value.zero {
  background-color: #eff6ff;
  color: #2563eb;
  border-color: #dbeafe;
}

.counter .counter-value.positive {
  background-color: #f0fdf4;
  color: #15803d;
  border-color: #bbf7d0;
}

.counter .counter-value.negative {
  background-color: #fff1f2;
  color: #be123c;
  border-color: #fecdd3;
}`}],38:[{file:"src/components/Counter.jsx",lang:"jsx",code:`import { useState } from "react";
import "./counter.css";

function Counter() {
  const [count, setCount] = useState(0);
  const [isVisible, setVisible] = useState(true);

  let countClass = 'zero';

  if (count > 0) {
    countClass = 'positive';
  } else if (count < 0) {
    countClass = 'negative';
  }

  return (
    <div className="counter">
      {isVisible && <p className={\`counter-value \${countClass}\`}>Count: {count}</p>}
      <div className="counter-actions">
        <button
          className="counter-increase"
          type="button"
          onClick={() => setCount(count + 1)}
          disabled={count >= 10}>
          Increase
        </button>

        <button
          className="counter-decrease"
          type="button"
          onClick={() => setCount(count - 1)}
          disabled={count === 0}>
          Decrease
        </button>

        <button
          className="counter-decrease"
          type="button"
          onClick={() => setCount(0)}
          disabled={count === 0}>
          Reset
        </button>
        
        <button
          className="counter-toggle"
          type="button"
          onClick={() => setVisible(!isVisible)}
          aria-expanded={isVisible}>
          {isVisible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

export default Counter;`}],39:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";
import NamePreview from "./components/NamePreview";

function App() {
  return (
    <>
      <Header />
      <main>
        <Stats courses={courses} />
        <div className="courses" id="courses">
          {courses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
        <Counter />
        <NamePreview />
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/components/NamePreview.jsx",lang:"jsx",code:`import { useState } from "react";
import "./name-preview.css";

function NamePreview() {
  const [name, setName] = useState("");

  return (
    <div className="name-preview">
      <h3>Name Preview</h3>

      <label htmlFor="user-name">Username</label>

      <input
        type="text"
        id="user-name"
        placeholder="Enter Your Name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <p className="name-preview-message">Hello, {name}</p>

      <button type="button" onClick={() => setName("")}>
        Clear
      </button>
    </div>
  );
}

export default NamePreview;`},{file:"src/components/name-preview.css",lang:"css",code:`.name-preview {
  box-sizing: border-box;
  width: 100%;
  max-width: 440px;
  margin: 30px auto;
  padding: 28px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
}

.name-preview h3 {
  margin: 0 0 24px;
  color: #0f172a;
  font-size: 22px;
}

.name-preview label {
  display: block;
  margin-bottom: 10px;
  color: #475569;
  font-size: 14px;
  font-weight: 600;
}

.name-preview input {
  box-sizing: border-box;
  width: 100%;
  padding: 13px 16px;
  background-color: #f8fafc;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font: inherit;
  transition:
    border-color 0.2s,
    box-shadow 0.2s,
    background-color 0.2s;
}

.name-preview input::placeholder {
  color: #64748b;
}

.name-preview input:focus {
  outline: none;
  background-color: #fff;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgb(37 99 235 / 15%);
}

.name-preview .name-preview-message {
  margin: 20px 0;
  padding: 20px 16px;
  background-color: #eff6ff;
  color: #2563eb;
  border: 1px solid #dbeafe;
  border-radius: 12px;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.6;
  text-align: center;
  overflow-wrap: anywhere;
}

.name-preview button {
  width: 100%;
  padding: 12px 16px;
  background-color: #2563eb;
  color: #fff;
  border: 1px solid #2563eb;
  border-radius: 10px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.name-preview button:hover {
  background-color: #1d4ed8;
}

.name-preview button:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 3px;
}`}],40:[{file:"src/App.jsx",lang:"jsx",code:`import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";
import NamePreview from "./components/NamePreview";

function App() {

  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()) // css Include ht ? No 
  );

  return (
    <>
      <Header />
      <main>
        <Stats courses={filteredCourses} />

        <div className="courses-search">
          <label className="courses-search-label" htmlFor="search">
            Search Courses
          </label>

          <input
            className="courses-search-input"
            type="text"
            id="search"
            placeholder="Enter Course Title"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="courses" id="courses">
          {filteredCourses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
        <Counter />
        <NamePreview />
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"css",lang:"css",code:`.courses-search {
  padding: 24px;
  margin-bottom: 24px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
}

.courses-search-label {
  display: block;
  margin-bottom: 12px;
  color: #0f172a;
  font-size: 18px;
  font-weight: 700;
}

.courses-search-input {
  box-sizing: border-box;
  width: 100%;
  padding: 14px 16px;
  background-color: #f8fafc;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font: inherit;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}

.courses-search-input::placeholder {
  color: #64748b;
}

.courses-search-input:hover {
  border-color: #94a3b8;
}

.courses-search-input:focus {
  outline: none;
  background-color: #fff;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgb(37 99 235 / 15%);
}
.courses {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 24px;
}`}],41:[{file:"src/App.jsx",lang:"jsx",code:`import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";
import NamePreview from "./components/NamePreview";

function App() {

  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()),
  );

  const typeFilterdCourses = filteredCourses.filter((course) => {

    if (typeFilter === "free") {

      return course.price === 0; // True || False And Function End

    }

    if (typeFilter === "paid") {

      return course.price > 0; // True || False And Function End

    }

    return true;

  });

  return (
    <>
      <Header />
      <main>
        <Stats courses={typeFilterdCourses} />

        <div className="courses-search">
          <label className="courses-search-label" htmlFor="search">
            Search Courses
          </label>

          <div className="courses-search-controls">
            <input
              className="courses-search-input"
              type="text"
              id="search"
              placeholder="Enter Course Title"
              value={search}
              onChange={(event) => setSearch(event.target.value)} />

            <select
              className="courses-search-select"
              aria-label="Filter Courses By Price"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}>
              <option value="all">All Courses</option>
              <option value="free">Free Courses</option>
              <option value="paid">Paid Courses</option>
            </select>
          </div>
        </div>

        <div className="courses" id="courses">
          {typeFilterdCourses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
        <Counter />
        <NamePreview />
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"css",lang:"css",code:`.courses-search {
  padding: 24px;
  margin-bottom: 24px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
}
.courses-search-label {
  display: block;
  margin-bottom: 12px;
  color: #0f172a;
  font-size: 18px;
  font-weight: 700;
}
.courses-search-controls {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 200px;
  gap: 12px;
}
.courses-search-input,
.courses-search-select {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 50px;
  padding: 12px 16px;
  background-color: #f8fafc;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font: inherit;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}
.courses-search-select {
  cursor: pointer;
}
.courses-search-input::placeholder {
  color: #64748b;
}
.courses-search-input:hover,
.courses-search-select:hover {
  border-color: #94a3b8;
}
.courses-search-input:focus,
.courses-search-select:focus {
  outline: none;
  background-color: #fff;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgb(37 99 235 / 15%);
}
@media (max-width: 600px) {
  .courses-search-controls {
    grid-template-columns: 1fr;
  }
}
.courses {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 24px;
}`}],42:[{file:"src/App.jsx",lang:"jsx",code:`import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";
import NamePreview from "./components/NamePreview";

function App() {

  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [specialOnly, setSpecialOnly] = useState(false);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()),
  );

  const typeFilterdCourses = filteredCourses.filter((course) => {
    if (typeFilter === "free") {
      return course.price === 0; // True || False And Function End
    }

    if (typeFilter === "paid") {
      return course.price > 0; // True || False And Function End
    }

    return true;
  });

  const displayedCourses = typeFilterdCourses.filter((course) => {
    if (specialOnly) {
      return course.isSpecial;
    }

    return true;
  });

  return (
    <>
      <Header />
      <main>
        <Stats courses={displayedCourses} />

        <div className="courses-search">
          <label className="courses-search-label" htmlFor="search">
            Search Courses
          </label>

          <div className="courses-search-controls">
            <input
              className="courses-search-input"
              type="text"
              id="search"
              placeholder="Enter Course Title"
              value={search}
              onChange={(event) => setSearch(event.target.value)}/>

            <select
              className="courses-search-select"
              aria-label="Filter Courses By Price"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}>
              <option value="all">All Courses</option>
              <option value="free">Free Courses</option>
              <option value="paid">Paid Courses</option>
            </select>

            <label className="courses-special-filter">
              <input
                type="checkbox"
                checked={specialOnly}
                onChange={(event) => setSpecialOnly(event.target.checked)} />
              Special Courses Only
            </label>

          </div>
        </div>

        <div className="courses" id="courses">
          {displayedCourses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
        <Counter />
        <NamePreview />
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/App.css",lang:"css",code:`.courses-search {
  padding: 24px;
  margin-bottom: 24px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
}

.courses-search-label {
  display: block;
  margin-bottom: 12px;
  color: #0f172a;
  font-size: 18px;
  font-weight: 700;
}

.courses-search-controls {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 200px auto;
  align-items: stretch;
  gap: 12px;
}

.courses-search-input,
.courses-search-select,
.courses-special-filter {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 50px;
  padding: 12px 16px;
  background-color: #f8fafc;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font: inherit;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}

.courses-search-select,
.courses-special-filter {
  cursor: pointer;
}

.courses-search-input::placeholder {
  color: #64748b;
}

.courses-search-input:hover,
.courses-search-select:hover,
.courses-special-filter:hover {
  border-color: #94a3b8;
}

.courses-search-input:focus,
.courses-search-select:focus {
  outline: none;
  background-color: #fff;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgb(37 99 235 / 15%);
}

.courses-special-filter {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: #475569;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
}

.courses-special-filter input {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: #2563eb;
  cursor: pointer;
}

.courses-special-filter input:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 3px;
}

@media (max-width: 900px) {
  .courses-search-controls {
    grid-template-columns: minmax(0, 1fr) 200px;
  }

  .courses-special-filter {
    grid-column: 1 / -1;
  }
}

@media (max-width: 600px) {
  .courses-search-controls {
    grid-template-columns: minmax(0, 1fr);
  }

  .courses-special-filter {
    white-space: normal;
  }
}

.courses {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 24px;
}`},{file:"src/components/CoursesStats.jsx",lang:"jsx",code:`import "./course-stats.css";

function Stats({ courses }) {

  const totalCourses = courses.length;

  const freeCourses = courses.filter((course) => {
    return (course.price ?? 0) === 0;
  }).length;

  const paidCourses = courses.filter((course) => {
    return course.price > 0;
  }).length;

  const specialCourses = courses.filter((course) => {
    return course.isSpecial === true;
  }).length;

  return (
    <div className="course-stats">
      <div className="course-stats-item">
        <span>{totalCourses}</span>
        <p>Total Courses</p>
      </div>
      <div className="course-stats-item">
        <span>{paidCourses}</span>
        <p>Paid Courses</p>
      </div>
      <div className="course-stats-item">
        <span>{freeCourses}</span>
        <p>Free Courses</p>
      </div>
      <div className="course-stats-item">
        <span>{specialCourses}</span>
        <p>Special Courses</p>
      </div>
    </div>
  );
}

export default Stats;`}],43:[{file:"src/App.jsx",lang:"jsx",code:`import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";
import NamePreview from "./components/NamePreview";

function App() {

  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [specialOnly, setSpecialOnly] = useState(false);

  const allFilteredCourses = courses.filter((course) => {

    if (!course.title.toLowerCase().includes(search.toLowerCase())) return false;

    if (typeFilter === "free" && course.price !== 0) return false;

    if (typeFilter === "paid" && course.price === 0) return false;

    if (specialOnly && !course.isSpecial) return false;

    return true;

  });

  return (
    <>
      <Header />
      <main>
        <Stats courses={allFilteredCourses} />

        <div className="courses-search">
          <label className="courses-search-label" htmlFor="search">
            Search Courses
          </label>

          <div className="courses-search-controls">
            <input
              className="courses-search-input"
              type="text"
              id="search"
              placeholder="Enter Course Title"
              value={search}
              onChange={(event) => setSearch(event.target.value)}/>

            <select
              className="courses-search-select"
              aria-label="Filter Courses By Price"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}>
              <option value="all">All Courses</option>
              <option value="free">Free Courses</option>
              <option value="paid">Paid Courses</option>
            </select>

            <label className="courses-special-filter">
              <input
                type="checkbox"
                checked={specialOnly}
                onChange={(event) => setSpecialOnly(event.target.checked)} />
              Special Courses Only
            </label>

          </div>
        </div>

        <div className="courses" id="courses">
          {allFilteredCourses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
        <Counter />
        <NamePreview />
      </main>
      <Footer />
    </>
  );
}

export default App;`}],44:[{file:"src/App.jsx",lang:"jsx",code:`import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";
import NamePreview from "./components/NamePreview";

function App() {
  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [specialOnly, setSpecialOnly] = useState(false);

  const allFilteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase()))
      return false;

    if (typeFilter === "free" && course.price !== 0) return false;

    if (typeFilter === "paid" && course.price === 0) return false;

    if (specialOnly && !course.isSpecial) return false;

    return true;
  });

  // function resetFilters() {
  //   setSearch("");
  //   setTypeFilter("all");
  //   setSpecialOnly(false);
  // }

  return (
    <>
      <Header />
      <main>
        <Stats courses={allFilteredCourses} />

        <div className="courses-search">
          <label className="courses-search-label" htmlFor="search">
            Search Courses
          </label>

          <div className="courses-search-controls">
            <input
              className="courses-search-input"
              type="text"
              id="search"
              placeholder="Enter Course Title"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              id="type-filter"
              className="courses-search-select"
              aria-label="Filter Courses By Price"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}>
              <option value="all">All Courses</option>
              <option value="free">Free Courses</option>
              <option value="paid">Paid Courses</option>
            </select>

            <label className="courses-special-filter">
              <input
                type="checkbox"
                checked={specialOnly}
                onChange={(event) => setSpecialOnly(event.target.checked)}
              />
              Special Courses Only
            </label>

            <button
              className="courses-reset"
              type="button"
              onClick={() => {
                setSearch("");
                setTypeFilter("all");
                setSpecialOnly(false);
              }}
              disabled={search === "" && typeFilter === "all" && !specialOnly}>
              Reset
            </button>
          </div>
        </div>

        <div className="courses" id="courses">
          {allFilteredCourses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
        <Counter />
        <NamePreview />
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"css",lang:"css",code:`.courses-search {
  padding: 24px;
  margin-bottom: 24px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
}
.courses-search-label {
  display: block;
  margin-bottom: 12px;
  color: #0f172a;
  font-size: 18px;
  font-weight: 700;
}
.courses-search-controls {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 180px auto auto;
  align-items: stretch;
  gap: 12px;
}
.courses-search-input,
.courses-search-select,
.courses-special-filter {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 50px;
  padding: 12px 16px;
  background-color: #f8fafc;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font: inherit;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}
.courses-search-select,
.courses-special-filter {
  cursor: pointer;
}
.courses-search-input::placeholder {
  color: #64748b;
}
.courses-search-input:hover,
.courses-search-select:hover,
.courses-special-filter:hover {
  border-color: #94a3b8;
}
.courses-search-input:focus,
.courses-search-select:focus {
  outline: none;
  background-color: #fff;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgb(37 99 235 / 15%);
}
.courses-special-filter {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: #475569;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
}
.courses-special-filter input {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: #2563eb;
  cursor: pointer;
}
.courses-special-filter input:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 3px;
}
@media (max-width: 900px) {
  .courses-search-controls {
    grid-template-columns: minmax(0, 1fr) 200px;
  }
  .courses-special-filter {
    grid-column: 1 / -1;
  }
}
@media (max-width: 600px) {
  .courses-search-controls {
    grid-template-columns: minmax(0, 1fr);
  }
  .courses-special-filter {
    white-space: normal;
  }
}
.courses-reset {
  padding: 10px 18px;
  background-color: #2563eb;
  color: #fff;
  border: 1px solid #2563eb;
  border-radius: 10px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
.courses-reset:hover:not(:disabled) {
  background-color: #1d4ed8;
}
.courses-reset:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 3px;
}
.courses-reset:disabled {
  background-color: #f1f5f9;
  color: #94a3b8;
  border-color: #e2e8f0;
  cursor: not-allowed;
}
.courses {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 24px;
}`}],45:[{file:"src/App.jsx",lang:"jsx",code:`import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";
import NamePreview from "./components/NamePreview";
import CoursesFilter from "./components/CoursesFilter";

function App() {
  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [specialOnly, setSpecialOnly] = useState(false);

  const allFilteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase()))
      return false;

    if (typeFilter === "free" && course.price !== 0) return false;

    if (typeFilter === "paid" && course.price === 0) return false;

    if (specialOnly && !course.isSpecial) return false;

    return true;
  });

  return (
    <>
      <Header />
      <main>
        <Stats courses={allFilteredCourses} />
        <CoursesFilter
          search={search}
          setSearch={setSearch}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          specialOnly={specialOnly}
          setSpecialOnly={setSpecialOnly}
        />
        <div className="courses" id="courses">
          {allFilteredCourses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
        <Counter />
        <NamePreview />
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/App.css",lang:"css",code:`.courses {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 24px;
}`},{file:"src/components/CoursesFilter.jsx",lang:"jsx",code:`import "./courses-filter.css";

function CoursesFilter({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  specialOnly,
  setSpecialOnly
}) {
  // console.log(props);
  return (
    <div className="courses-search">
      <label className="courses-search-label" htmlFor="search">
        Search Courses
      </label>

      <div className="courses-search-controls">
        <input
          className="courses-search-input"
          type="text"
          id="search"
          placeholder="Enter Course Title"
          value={search}
          onChange={(event) => setSearch(event.target.value)}/>

        <select
          id="type-filter"
          className="courses-search-select"
          aria-label="Filter Courses By Price"
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}>
          <option value="all">All Courses</option>
          <option value="free">Free Courses</option>
          <option value="paid">Paid Courses</option>
        </select>

        <label className="courses-special-filter">
          <input
            type="checkbox"
            checked={specialOnly}
            onChange={(event) => setSpecialOnly(event.target.checked)}/>
          Special Courses Only
        </label>

        <button
          className="courses-reset"
          type="button"
          onClick={() => {
            setSearch("");
            setTypeFilter("all");
            setSpecialOnly(false);
          }}
          disabled={search === "" && typeFilter === "all" && !specialOnly}>
          Reset
        </button>
      </div>
    </div>
  )
}

export default CoursesFilter;`},{file:"src/components/courses-filter.css",lang:"css",code:`.courses-search {
  padding: 24px;
  margin-bottom: 24px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
}
.courses-search-label {
  display: block;
  margin-bottom: 12px;
  color: #0f172a;
  font-size: 18px;
  font-weight: 700;
}
.courses-search-controls {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 180px auto auto;
  align-items: stretch;
  gap: 12px;
}
.courses-search-input,
.courses-search-select,
.courses-special-filter {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 50px;
  padding: 12px 16px;
  background-color: #f8fafc;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font: inherit;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}
.courses-search-select,
.courses-special-filter {
  cursor: pointer;
}
.courses-search-input::placeholder {
  color: #64748b;
}
.courses-search-input:hover,
.courses-search-select:hover,
.courses-special-filter:hover {
  border-color: #94a3b8;
}
.courses-search-input:focus,
.courses-search-select:focus {
  outline: none;
  background-color: #fff;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgb(37 99 235 / 15%);
}
.courses-special-filter {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: #475569;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
}
.courses-special-filter input {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: #2563eb;
  cursor: pointer;
}
.courses-special-filter input:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 3px;
}
@media (max-width: 1000px) {
  .courses-search-controls {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .courses-special-filter {
    grid-column: auto;
    white-space: normal;
  }
}
@media (max-width: 600px) {
  .courses-search-controls {
    grid-template-columns: minmax(0, 1fr);
  }
}
.courses-reset {
  padding: 10px 18px;
  background-color: #2563eb;
  color: #fff;
  border: 1px solid #2563eb;
  border-radius: 10px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
.courses-reset:hover:not(:disabled) {
  background-color: #1d4ed8;
}
.courses-reset:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 3px;
}
.courses-reset:disabled {
  background-color: #f1f5f9;
  color: #94a3b8;
  border-color: #e2e8f0;
  cursor: not-allowed;
}`}],46:[{file:"src/App.jsx",lang:"jsx",code:`import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";
import NamePreview from "./components/NamePreview";
import CoursesFilter from "./components/CoursesFilter";
import { Routes, Route } from "react-router";

function App() {
  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [specialOnly, setSpecialOnly] = useState(false);

  const allFilteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase()))
      return false;

    if (typeFilter === "free" && course.price !== 0) return false;

    if (typeFilter === "paid" && course.price === 0) return false;

    if (specialOnly && !course.isSpecial) return false;

    return true;
  });

  return (
    <>
      <Header />
      <main>

        <Routes>
          <Route path="/" element={<h2>Home Page</h2>} />
          <Route path="/test" element={<h2>Test Page</h2>} />
        </Routes>

        <Stats courses={allFilteredCourses} />
        <CoursesFilter
          search={search}
          setSearch={setSearch}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          specialOnly={specialOnly}
          setSpecialOnly={setSpecialOnly}
        />
        <div className="courses" id="courses">
          {allFilteredCourses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
        <Counter />
        <NamePreview />
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/main.jsx",lang:"jsx",code:`import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)`}],47:[{file:"src/App.jsx",lang:"jsx",code:`import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";
import NamePreview from "./components/NamePreview";
import CoursesFilter from "./components/CoursesFilter";
import { Routes, Route } from "react-router";

// Import Pages
import Courses from "./pages/Courses";
import About from "./pages/About";
import Register from "./pages/Register";

function App() {
  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [specialOnly, setSpecialOnly] = useState(false);

  const allFilteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase()))
      return false;

    if (typeFilter === "free" && course.price !== 0) return false;

    if (typeFilter === "paid" && course.price === 0) return false;

    if (specialOnly && !course.isSpecial) return false;

    return true;
  });

  return (
    <>
      <Header />
      <main>

        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/register" element={<Register />} />
        </Routes>

        <Stats courses={allFilteredCourses} />
        <CoursesFilter
          search={search}
          setSearch={setSearch}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          specialOnly={specialOnly}
          setSpecialOnly={setSpecialOnly}
        />
        <div className="courses" id="courses">
          {allFilteredCourses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
        <Counter />
        <NamePreview />
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/pages/About.jsx",lang:"jsx",code:`function About() {
  return <h2>About Page</h2>;
}

export default About;`},{file:"src/pages/Register.jsx",lang:"jsx",code:`function Register() {
  return <h2>Register Page</h2>;
}

export default Register;`},{file:"src/pages/Courses.jsx",lang:"jsx",code:`function Courses() {
  return <h2>Courses Page</h2>;
}

export default Courses;`},{file:"src/components/layout/Navbar.jsx",lang:"jsx",code:`import { Link } from "react-router";
function Navbar() {
  return (
    <nav className="site-nav">
      <Link to="/about">About</Link>
      <Link to="/courses">Courses</Link>
      <Link to="/register">Register</Link>
    </nav>
  );
}
export default Navbar;`}],48:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";

// Import Layout
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

// Import Pages
import { Routes, Route } from "react-router";
import Courses from "./pages/Courses";
import About from "./pages/About";
import Register from "./pages/Register";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<h1>Home Page</h1>} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/pages/Courses.jsx",lang:"jsx",code:`import { useState } from "react";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses"
import Stats from "../components/CoursesStats";
import Counter from "../components/Counter";
import NamePreview from "../components/NamePreview";
import CoursesFilter from "../components/CoursesFilter";

function Courses() {
  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [specialOnly, setSpecialOnly] = useState(false);

  const allFilteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase()))
      return false;

    if (typeFilter === "free" && course.price !== 0) return false;

    if (typeFilter === "paid" && course.price === 0) return false;

    if (specialOnly && !course.isSpecial) return false;

    return true;
  });

  return (
    <>
      <Stats courses={allFilteredCourses} />
      <CoursesFilter
        search={search}
        setSearch={setSearch}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        specialOnly={specialOnly}
        setSpecialOnly={setSpecialOnly}
      />
      <div className="courses" id="courses">
        {allFilteredCourses.map((course) => {
          return <CourseCard key={course.id} {...course} />;
        })}
      </div>
      <Counter />
      <NamePreview />
    </>
  );
}
export default Courses;`}],49:[{file:"src/pages/Courses.jsx",lang:"jsx",code:`import { useState } from "react";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses"
import Stats from "../components/CoursesStats";
import Counter from "../components/Counter";
import NamePreview from "../components/NamePreview";
import CoursesFilter from "../components/CoursesFilter";
import "./courses.css";

function Courses() {
  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [specialOnly, setSpecialOnly] = useState(false);

  const allFilteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase()))
      return false;

    if (typeFilter === "free" && course.price !== 0) return false;

    if (typeFilter === "paid" && course.price === 0) return false;

    if (specialOnly && !course.isSpecial) return false;

    return true;
  });

  return (
    <>
      <Stats courses={allFilteredCourses} />
      <CoursesFilter
        search={search}
        setSearch={setSearch}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        specialOnly={specialOnly}
        setSpecialOnly={setSpecialOnly}
      />
      <div className="courses" id="courses">
        {allFilteredCourses.map((course) => {
          return <CourseCard key={course.id} {...course} />;
        })}
      </div>
      <Counter />
      <NamePreview />
    </>
  );
}
export default Courses;`},{file:"src/pages/courses.css",lang:"css",code:`.course-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.course-stats-item {
  padding: 24px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background-color: #fff;
  text-align: center;
}

.course-stats-item span {
  display: block;
  margin-bottom: 8px;
  color: #2563eb;
  font-size: 36px;
  font-weight: bold;
}

.course-stats-item p {
  margin: 0;
  color: #475569;
  font-size: 16px;
}

.courses-search {
  padding: 24px;
  margin-bottom: 24px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
}

.courses-search-label {
  display: block;
  margin-bottom: 12px;
  color: #0f172a;
  font-size: 18px;
  font-weight: 700;
}

.courses-search-controls {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 180px auto auto;
  align-items: stretch;
  gap: 12px;
}

.courses-search-input,
.courses-search-select,
.courses-special-filter {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 50px;
  padding: 12px 16px;
  background-color: #f8fafc;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font: inherit;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}

.courses-search-select,
.courses-special-filter {
  cursor: pointer;
}

.courses-search-input::placeholder {
  color: #64748b;
}

.courses-search-input:hover,
.courses-search-select:hover,
.courses-special-filter:hover {
  border-color: #94a3b8;
}

.courses-search-input:focus,
.courses-search-select:focus {
  outline: none;
  background-color: #fff;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgb(37 99 235 / 15%);
}

.courses-special-filter {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: #475569;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
}

.courses-special-filter input {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: #2563eb;
  cursor: pointer;
}

.courses-special-filter input:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 3px;
}

@media (max-width: 1000px) {
  .courses-search-controls {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .courses-special-filter {
    grid-column: auto;
    white-space: normal;
  }
}

@media (max-width: 600px) {
  .courses-search-controls {
    grid-template-columns: minmax(0, 1fr);
  }
}
.courses-reset {
  padding: 10px 18px;
  background-color: #2563eb;
  color: #fff;
  border: 1px solid #2563eb;
  border-radius: 10px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.courses-reset:hover:not(:disabled) {
  background-color: #1d4ed8;
}

.courses-reset:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 3px;
}

.courses-reset:disabled {
  background-color: #f1f5f9;
  color: #94a3b8;
  border-color: #e2e8f0;
  cursor: not-allowed;
}
.courses {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 24px;
}
.course-card {
  position: relative;
  min-width: 0;
  padding: 24px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.course-card:hover {
  border-color: #93c5fd;
  box-shadow: 0 12px 32px rgb(15 23 42 / 10%);
}

.course-card h3 {
  margin: 0 0 12px;
  padding-right: 85px;
  color: #0f172a;
  font-size: 24px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.course-card .lessons-count {
  margin: 0 0 20px;
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
}

/* Price And Challenges */
.course-card .info {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-top: 18px;
  border-top: 1px solid #e2e8f0;
}

.course-card .info > span:first-child {
  color: #2563eb;
  font-size: 18px;
  font-weight: 700;
}

.course-card .info > span:last-child {
  color: #64748b;
  font-size: 13px;
}

.course-card .info > .free {
  padding: 5px 12px;
  background-color: #dcfce7;
  color: #15803d;
  border-radius: 8px;
  font-size: 13px;
}

/* Special Badge */
.course-card .special {
  position: absolute;
  top: 24px;
  right: 20px;
  padding: 5px 10px;
  background-color: #fef3c7;
  color: #92400e;
  border: 1px solid #fde68a;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
}

/* Description Button */
.course-card .description-toggle {
  display: block;
  width: 100%;
  margin-top: 22px;
  padding: 12px 16px;
  background-color: #eff6ff;
  color: #2563eb;
  border: 1px solid #bfdbfe;
  border-radius: 10px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s,
    border-color 0.2s;
}

.course-card .description-toggle:hover {
  background-color: #2563eb;
  color: #fff;
  border-color: #2563eb;
}

.course-card .description-toggle:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 3px;
}

.course-card .description-toggle[aria-expanded="true"] {
  background-color: #2563eb;
  color: #fff;
  border-color: #2563eb;
}

/* Description */
.course-card .course-description {
  margin: 16px 0 0;
  padding: 16px;
  background-color: #f8fafc;
  color: #475569;
  border-left: 3px solid #2563eb;
  border-radius: 0 10px 10px 0;
  font-size: 14px;
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.counter {
  width: 100%;
  max-width: 440px;
  box-sizing: border-box;
  margin: 30px auto;
  padding: 28px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
  text-align: center;
}

.counter .counter-value {
  margin: 0 0 24px;
  padding: 24px 12px;
  background-color: #eff6ff;
  color: #2563eb;
  border: 1px solid #dbeafe;
  border-radius: 12px;
  font-size: 36px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.counter .counter-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.counter .counter-actions button {
  flex: 1 1 100px;
  padding: 12px 16px;
  border: 1px solid transparent;
  border-radius: 10px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s,
    border-color 0.2s;
}

.counter .counter-actions button:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 3px;
}

/* Increase */
.counter .counter-increase {
  background-color: #2563eb;
  color: #fff;
}

.counter .counter-increase:hover {
  background-color: #1d4ed8;
}

/* Decrease */
.counter .counter-decrease {
  background-color: #fff1f2;
  color: #be123c;
  border-color: #fecdd3;
}

.counter .counter-decrease:hover {
  background-color: #ffe4e6;
}

/* Show And Hide */
.counter .counter-toggle {
  background-color: #f1f5f9;
  color: #475569;
  border-color: #e2e8f0;
}

.counter .counter-toggle:hover {
  background-color: #e2e8f0;
}

.counter .counter-value.positive {
  background-color: #f0fdf4;
  color: #15803d;
  border-color: #bbf7d0;
}

.counter .counter-value.negative {
  background-color: #fff1f2;
  color: #be123c;
  border-color: #fecdd3;
}

.counter .counter-value.zero {
  background-color: #eff6ff;
  color: #2563eb;
  border-color: #dbeafe;
}

.counter .counter-reset {
  background-color: #ede9fe;
  color: #6d28d9;
  border-color: #ddd6fe;
}

.counter .counter-reset:hover {
  background-color: #ddd6fe;
}

.counter .counter-actions button:disabled {
  background-color: #f1f5f9;
  color: #94a3b8;
  border-color: #e2e8f0;
  cursor: not-allowed;
}
.name-preview {
  box-sizing: border-box;
  width: 100%;
  max-width: 440px;
  margin: 30px auto;
  padding: 28px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
}

.name-preview h3 {
  margin: 0 0 24px;
  color: #0f172a;
  font-size: 22px;
}

.name-preview label {
  display: block;
  margin-bottom: 10px;
  color: #475569;
  font-size: 14px;
  font-weight: 600;
}

.name-preview input {
  box-sizing: border-box;
  width: 100%;
  padding: 13px 16px;
  background-color: #f8fafc;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font: inherit;
  transition:
    border-color 0.2s,
    box-shadow 0.2s,
    background-color 0.2s;
}

.name-preview input::placeholder {
  color: #64748b;
}

.name-preview input:focus {
  outline: none;
  background-color: #fff;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgb(37 99 235 / 15%);
}

.name-preview .name-preview-message {
  margin: 20px 0;
  padding: 20px 16px;
  background-color: #eff6ff;
  color: #2563eb;
  border: 1px solid #dbeafe;
  border-radius: 12px;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.6;
  text-align: center;
  overflow-wrap: anywhere;
}

.name-preview button {
  width: 100%;
  padding: 12px 16px;
  background-color: #2563eb;
  color: #fff;
  border: 1px solid #2563eb;
  border-radius: 10px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.name-preview button:hover {
  background-color: #1d4ed8;
}

.name-preview button:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 3px;
}`}],50:[{file:"src/App.jsx",lang:"jsx",code:`// Import Layout
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

// Import Pages
import { Routes, Route } from "react-router";
import Courses from "./pages/Courses";
import About from "./pages/About";
import Register from "./pages/Register";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/pages/Home.jsx",lang:"jsx",code:`function Home() {
  return <h2>Home Page</h2>;
}

export default Home;`},{file:"src/components/layout/Navbar.jsx",lang:"jsx",code:`import { NavLink } from "react-router";
function Navbar() {
  return (
    <nav className="site-nav">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/courses">Courses</NavLink>
      <NavLink to="/register">Register</NavLink>
    </nav>
  );
}
export default Navbar;`},{file:"src/index.css",lang:"css",code:`*,
*::before,
*::after {
  box-sizing: border-box;
}
body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
}
main {
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  padding: 40px 24px;
  flex: 1;
}
.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 24px;
  padding: 24px max(24px, calc((100% - 1152px) / 2));
  background-color: #0f172a;
  border-bottom: 3px solid #2563eb;
}
.site-logo {
  color: #f8fafc;
  font-size: 24px;
  font-weight: bold;
  letter-spacing: -1px;
  text-decoration: none;
}
.site-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.site-nav a {
  padding: 10px 16px;
  color: #cbd5e1;
  border-radius: 8px;
  transition:
    background-color 0.2s,
    color 0.2s;
  text-decoration: none;
}
.site-nav a:hover {
  color: white;
  background-color: #1e3a5f;
}
.site-nav a.active {
  background-color: #2563eb;
  color: white;
}
@media (max-width: 600px) {
  .site-header {
    flex-direction: column;
    text-align: center;
  }
  .site-nav {
    justify-content: center;
  }
}
.site-footer {
  padding: 32px 24px;
  color: #cbd5e1;
  background-color: #0f172a;
  text-align: center;
}
.site-footer strong {
  color: #f8fafc;
  font-size: 20px;
}
.site-footer p {
  margin: 12px 0 20px;
  color: #94a3b8;
  font-size: 14px;
  letter-spacing: 1px;
}
.site-footer small {
  color: #94a3b8;
}`}],51:[{file:"src/App.jsx",lang:"jsx",code:`import "./App.css";

// Import Layout
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

// Import Pages
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/register" element={<Register />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;`},{file:"src/pages/NotFound.jsx",lang:"jsx",code:`import { Link } from "react-router";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The Page You Are Looing For Is Not Here</p>
      <Link to="/">Go To Home Page</Link>
    </div>
  )
}

export default NotFound;`}],52:[{file:"src/App.jsx",lang:"jsx",code:`import MasterLayout from "./components/layout/MasterLayout";
import SimpleLayout from "./components/layout/SimpleLayout";

// Import Pages
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Routes>
        <Route element={<MasterLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
        </Route>

        <Route element={<SimpleLayout />}>
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;`},{file:"src/components/layout/MasterLayout.jsx",lang:"jsx",code:`import { Outlet } from "react-router";

import Header from "./Header";
import Footer from "./Footer";

function MasterLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default MasterLayout;`},{file:"src/components/layout/SimpleLayout.jsx",lang:"jsx",code:`import { Outlet } from "react-router";

import Header from "./Header";

function SimpleLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default SimpleLayout;`}],53:[{file:"src/App.jsx",lang:"jsx",code:`import MasterLayout from "./components/layout/MasterLayout";
import SimpleLayout from "./components/layout/SimpleLayout";

// Import Pages
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import CourseDetails from "./pages/CourseDetails";

function App() {
  return (
    <>
      <Routes>
        <Route element={<MasterLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
        </Route>

        <Route element={<SimpleLayout />}>
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;`},{file:"src/pages/CourseDetails.jsx",lang:"jsx",code:`import { useParams } from "react-router";

function CourseDetails() {
  const { id } = useParams();
  return <h1>This Course Id Is: {id}</h1>
}

export default CourseDetails;`},{file:"src/components/courses/Card.jsx",lang:"jsx",code:`import { Link } from "react-router";
function Card({
  id,
  title,
  lessons,
  price = 0,
  challenges,
  isSpecial = false,
}) {
  return (
    <div className="course-card" id={\`card-\${id}\`}>
      <h3>#{id} - {title}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : \`Lesssons Count: \${lessons}\`}
      </p>
      <div className="info">
        {price === 0 ? (
          <span className="free">Free</span>
        ) : (
          <span>{price} EGP</span>
        )}
        <span>{challenges === "Yes" ? "Has Challenges" : "No Challenges"}</span>
      </div>
      {isSpecial && <span className="special">Special</span>}
      <Link to={\`/courses/\${id}\`} className="description-toggle">View Course</Link>
    </div>
  );
}
export default Card;`}],54:[{file:"src/pages/CourseDetails.jsx (in the lesson)",lang:"jsx",code:`import { useParams } from "react-router";
import courses from "../data/courses";

function CourseDetails() {

  const { id } = useParams();

  console.log(typeof id); // String

  console.log(courses[0]);

  const course = courses.find((course) => course.id === Number(id)); // 6 === 6 = True

  console.log(course);

  const {title, description} = course;

  return (
    <div className="course-details">
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  )
}

export default CourseDetails;`},{file:"src/pages/CourseDetails.jsx (final version)",lang:"jsx",code:`import { useParams } from "react-router";
import courses from "../data/courses";
import "./course-details.css";

function CourseDetails() {
  const { id } = useParams();

  const course = courses.find((course) => course.id === Number(id));
  const {
    title,
    description,
    lessons,
    price,
    level,
    requirements,
    challenges,
    isSpecial,
  } = course;

  return (
    <article className="course-details">
      <div className="course-details-header">
        <div className="course-details-badges">
          <span className="course-details-level">{level}</span>
          {isSpecial && (
            <span className="course-details-special">Special Course</span>
          )}
        </div>

        <h1>{title}</h1>
        <p className="course-details-description">{description}</p>
      </div>

      <div className="course-details-body">
        <div className="course-details-stats">
          <div className="course-details-stat">
            <span>Lessons</span>
            <strong>{lessons === undefined ? "Not Available" : lessons}</strong>
          </div>

          <div className="course-details-stat">
            <span>Price</span>
            <strong>{price === 0 ? "Free" : \`\${price} EGP\`}</strong>
          </div>

          <div className="course-details-stat">
            <span>Challenges</span>
            <strong>{challenges === "Yes" ? "Included" : "Not Included"}</strong>
          </div>
        </div>

        <section className="course-details-requirements">
          <h2>Before You Start</h2>
          <p>{requirements}</p>
        </section>
      </div>
    </article>
  );
}

export default CourseDetails;`},{file:"src/pages/course-details.css",lang:"css",code:`.course-details {
  overflow: hidden;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  box-shadow: 0 12px 36px rgb(15 23 42 / 6%);
}

.course-details-header {
  padding: 40px;
  background: #1e3a8a;
  color: #fff;
}

.course-details-back {
  display: inline-block;
  margin-bottom: 32px;
  color: #bfdbfe;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.2s;
}

.course-details-back:hover {
  color: #fff;
}

.course-details-back:focus-visible,
.course-details-empty a:focus-visible {
  outline: 3px solid #60a5fa;
  outline-offset: 5px;
  border-radius: 4px;
}

.course-details-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}

.course-details-level,
.course-details-special {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 700;
}

.course-details-level {
  background-color: #dbeafe;
  color: #1e40af;
}

.course-details-special {
  background-color: #fef3c7;
  color: #92400e;
}

.course-details-header h1 {
  margin: 0 0 16px;
  font-size: clamp(32px, 5vw, 48px);
  line-height: 1.2;
  overflow-wrap: anywhere;
}

.course-details-description {
  max-width: 700px;
  margin: 0;
  color: #dbeafe;
  font-size: 17px;
  line-height: 1.8;
}

.course-details-body {
  padding: 32px 40px 40px;
}

.course-details-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 32px;
}

.course-details-stat {
  padding: 24px 16px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  text-align: center;
}

.course-details-stat span {
  display: block;
  margin-bottom: 10px;
  color: #64748b;
  font-size: 14px;
}

.course-details-stat strong {
  color: #2563eb;
  font-size: 22px;
  overflow-wrap: anywhere;
}

.course-details-requirements {
  padding: 24px;
  background-color: #eff6ff;
  border-left: 4px solid #2563eb;
  border-radius: 8px;
}

.course-details-requirements h2 {
  margin: 0 0 12px;
  color: #0f172a;
  font-size: 20px;
}

.course-details-requirements p {
  margin: 0;
  color: #475569;
  line-height: 1.8;
}

.course-details-empty {
  padding: 48px 24px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  text-align: center;
}

.course-details-empty h1 {
  margin: 0 0 16px;
  color: #0f172a;
}

.course-details-empty p {
  margin: 0 0 24px;
  color: #64748b;
  line-height: 1.7;
}

.course-details-empty a {
  display: inline-block;
  padding: 12px 20px;
  background-color: #2563eb;
  color: #fff;
  border-radius: 8px;
  text-decoration: none;
}

.course-details-empty a:hover {
  background-color: #1d4ed8;
}

@media (max-width: 600px) {
  .course-details-header,
  .course-details-body {
    padding: 24px;
  }

  .course-details-stats {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .course-details-stat {
    padding: 20px;
  }
}`},{file:"src/data/courses.js",lang:"js",code:`const courses = [
  {
    id: 1,
    title: "HTML",
    lessons: 30,
    price: 15,
    isSpecial: true,
    challenges: "No",
    description: "Learn How To Structure Web Pages Using HTML Elements And Semantic Tags.",
    level: "Beginner",
    requirements: "Basic Computer Skills.",
  },
  {
    id: 2,
    title: "CSS",
    lessons: 50,
    price: 25,
    isSpecial: false,
    challenges: "Yes",
    description: "Learn How To Style Web Pages And Create Responsive Layouts Using CSS.",
    level: "Beginner",
    requirements: "Basic Knowledge Of HTML.",
  },
  {
    id: 3,
    title: "JS",
    lessons: 70,
    price: 28,
    isSpecial: false,
    challenges: "Yes",
    description: "Learn JavaScript Fundamentals And Build Interactive Web Applications.",
    level: "Beginner",
    requirements: "Basic Knowledge Of HTML And CSS.",
  },
  {
    id: 4,
    title: "React",
    lessons: 80,
    price: 0,
    isSpecial: true,
    challenges: "Yes",
    description: "Build Interactive User Interfaces Using React Components, Props, And State.",
    level: "Intermediate",
    requirements: "Good Knowledge Of HTML, CSS, And JavaScript.",
  },
  {
    id: 5,
    title: "Git",
    lessons: 20,
    price: 20,
    isSpecial: false,
    challenges: "No",
    description: "Learn How To Track Code Changes And Manage Project Versions Using Git.",
    level: "Beginner",
    requirements: "Basic Computer Skills And Familiarity With The Terminal.",
  },
  {
    id: 6,
    title: "GitHub",
    lessons: 25,
    price: 25,
    isSpecial: true,
    challenges: "No",
    description: "Learn How To Host Repositories And Collaborate With Other Developers On GitHub.",
    level: "Beginner",
    requirements: "Basic Knowledge Of Git.",
  },
  {
    id: 7,
    title: "TypeScript",
    lessons: 40,
    price: 30,
    isSpecial: false,
    challenges: "Yes",
    description: "Learn How To Add Types To JavaScript And Catch Errors During Development.",
    level: "Intermediate",
    requirements: "Good Knowledge Of JavaScript.",
  },
  {
    id: 8,
    title: "Sass",
    lessons: 25,
    price: 15,
    isSpecial: false,
    challenges: "Yes",
    description: "Write Organized Styles Using Sass Variables, Nesting, Mixins, And Functions.",
    level: "Intermediate",
    requirements: "Good Knowledge Of CSS.",
  },
  {
    id: 9,
    title: "Python",
    lessons: 100,
    price: 50,
    isSpecial: true,
    challenges: "Yes",
    description: "Learn Python Fundamentals And Practice Problem Solving Through Practical Exercises.",
    level: "Beginner",
    requirements: "Basic Computer Skills.",
  },
  {
    id: 10,
    title: "PHP",
    lessons: 90,
    price: 40,
    isSpecial: false,
    challenges: "Yes",
    description: "Build Dynamic Websites And Handle Server Side Logic Using PHP.",
    level: "Beginner",
    requirements: "Basic Knowledge Of HTML.",
  },
  {
    id: 11,
    title: "MySQL",
    lessons: 45,
    price: 0,
    isSpecial: false,
    challenges: "Yes",
    description: "Learn How To Create Databases And Manage Data Using SQL Queries.",
    level: "Beginner",
    requirements: "Basic Computer Skills.",
  },
  {
    id: 12,
    title: "Command Line",
    lessons: 27,
    price: 0,
    isSpecial: true,
    challenges: "No",
    description: "Learn Essential Terminal Commands To Manage Files And Navigate Your System.",
    level: "Beginner",
    requirements: "Basic Computer Skills.",
  },
  {
    id: 13,
    title: "Node.js",
    lessons: 65,
    price: 45,
    isSpecial: true,
    challenges: "Yes",
    description: "Learn How To Run JavaScript On The Server And Build Backend Applications.",
    level: "Intermediate",
    requirements: "Good Knowledge Of JavaScript And Asynchronous Programming.",
  },
  {
    id: 14,
    title: "Express",
    lessons: 35,
    price: 25,
    isSpecial: false,
    challenges: "Yes",
    description: "Build Web Servers And REST APIs Using Express Routes And Middleware.",
    level: "Intermediate",
    requirements: "Basic Knowledge Of Node.js And HTTP.",
  },
  {
    id: 15,
    title: "MongoDB",
    lessons: 40,
    price: 30,
    isSpecial: false,
    challenges: "Yes",
    description: "Learn How To Store, Query, And Update Data Using MongoDB Documents.",
    level: "Beginner",
    requirements: "Basic Knowledge Of JavaScript Objects.",
  },
  {
    id: 16,
    title: "Next.js",
    lessons: 75,
    price: 55,
    isSpecial: true,
    challenges: "Yes",
    description: "Build React Applications With Routing, Server Rendering, And Data Fetching.",
    level: "Intermediate",
    requirements: "Good Knowledge Of React And JavaScript.",
  },
  {
    id: 17,
    title: "Tailwind CSS",
    lessons: 30,
    price: 0,
    isSpecial: false,
    challenges: "Yes",
    description: "Build Responsive User Interfaces Using Tailwind CSS Utility Classes.",
    level: "Intermediate",
    requirements: "Good Knowledge Of HTML And CSS.",
  },
  {
    id: 18,
    title: "Bootstrap",
    lessons: 25,
    price: 0,
    isSpecial: false,
    challenges: "No",
    description: "Create Responsive Websites Using Bootstrap Components And The Grid System.",
    level: "Beginner",
    requirements: "Basic Knowledge Of HTML And CSS.",
  },
  {
    id: 19,
    title: "Laravel",
    lessons: 85,
    price: 60,
    isSpecial: true,
    challenges: "Yes",
    description: "Build Web Applications Using Laravel Routing, Controllers, And Database Tools.",
    level: "Intermediate",
    requirements: "Good Knowledge Of PHP, Object Oriented Programming, And SQL.",
  },
  {
    id: 20,
    title: "Unit Testing",
    lessons: 45,
    price: 35,
    isSpecial: false,
    challenges: "Yes",
    description: "Learn How To Write Automated Tests And Check JavaScript Application Behavior.",
    level: "Intermediate",
    requirements: "Good Knowledge Of JavaScript Functions, Modules, And Asynchronous Code.",
  },
];

export default courses;`}],55:[{file:"src/pages/CourseDetails.jsx (in the lesson)",lang:"jsx",code:`import { Link, useParams } from "react-router";
import courses from "../data/courses";
import "./course-details.css";

function CourseDetails() {
  const { id } = useParams();
  const course = courses.find((course) => course.id === Number(id));
  if (!course) {
    return (
      <div className="course-details-empty">
        <h1>Course Not Found</h1>
        <p>The Course You Are Looking For Is Not Found</p>
        <Link to="/courses">Back To Courses</Link>
      </div>
    );
  }
  const {
    title,
    description,
    lessons,
    price,
    level,
    requirements,
    challenges,
    isSpecial,
  } = course;

  return (
    <article className="course-details">
      <div className="course-details-header">
        <div className="course-details-badges">
          <span className="course-details-level">{level}</span>
          {isSpecial && (
            <span className="course-details-special">Special Course</span>
          )}
        </div>

        <h1>{title}</h1>
        <p className="course-details-description">{description}</p>
      </div>

      <div className="course-details-body">
        <div className="course-details-stats">
          <div className="course-details-stat">
            <span>Lessons</span>
            <strong>{lessons === undefined ? "Not Available" : lessons}</strong>
          </div>

          <div className="course-details-stat">
            <span>Price</span>
            <strong>{price === 0 ? "Free" : \`\${price} EGP\`}</strong>
          </div>

          <div className="course-details-stat">
            <span>Challenges</span>
            <strong>{challenges === "Yes" ? "Included" : "Not Included"}</strong>
          </div>
        </div>

        <section className="course-details-requirements">
          <h2>Before You Start</h2>
          <p>{requirements}</p>
        </section>
      </div>
    </article>
  );
}

export default CourseDetails;`}],56:[{file:"src/pages/CourseDetails.jsx (in the lesson)",lang:"jsx",code:`import { Link, useParams } from "react-router";
import courses from "../data/courses";
import "./course-details.css";

function CourseDetails() {
  const { id } = useParams();
  const course = courses.find((course) => course.id === Number(id));
  if (!course) {
    return (
      <div className="course-details-empty">
        <h1>Course Not Found</h1>
        <p>The Course You Are Looking For Is Not Found</p>
        <Link to="/courses">Back To Courses</Link>
      </div>
    );
  }

  // Find Course Index
  const courseIndex = courses.findIndex((course) => course.id === Number(id));
  // console.log(courseIndex);

  const prevCourse = courses[courseIndex - 1 ]; // JS Index Is 2 - 1 = 1 -> Index Of CSS Course
  const nextCourse = courses[courseIndex + 1 ]; // JS Index Is 2 + 1 = 3 -> Index Of Reactjs Course

  // console.log(prevCourse);
  // console.log(nextCourse);

  const {
    title,
    description,
    lessons,
    price,
    level,
    requirements,
    challenges,
    isSpecial,
  } = course;

  return (
    <article className="course-details">
      <div className="course-details-header">
        <div className="course-details-badges">
          <span className="course-details-level">{level}</span>
          {isSpecial && (
            <span className="course-details-special">Special Course</span>
          )}
        </div>

        <h1>{title}</h1>
        <p className="course-details-description">{description}</p>
      </div>

      <div className="course-details-body">
        <div className="course-details-stats">
          <div className="course-details-stat">
            <span>Lessons</span>
            <strong>{lessons === undefined ? "Not Available" : lessons}</strong>
          </div>

          <div className="course-details-stat">
            <span>Price</span>
            <strong>{price === 0 ? "Free" : \`\${price} EGP\`}</strong>
          </div>

          <div className="course-details-stat">
            <span>Challenges</span>
            <strong>{challenges === "Yes" ? "Included" : "Not Included"}</strong>
          </div>
        </div>

        <section className="course-details-requirements">
          <h2>Before You Start</h2>
          <p>{requirements}</p>
        </section>
      </div>

      <nav>
        {prevCourse ? (
          <Link to={\`/courses/\${prevCourse.id}\`}>
            Previous Course: {prevCourse.title}
          </Link>
        ) : (
          <span>No Previous Course</span>
        )}
        {nextCourse ? (
          <Link to={\`/courses/\${nextCourse.id}\`}>
            Next Course: {nextCourse.title}
          </Link>
        ) : (
          <span>No Next Course</span>
        )}
      </nav>

    </article>
  );
}

export default CourseDetails;`},{file:"src/pages/CourseDetails.jsx (final version)",lang:"jsx",code:`import { Link, useParams } from "react-router";
import courses from "../data/courses";
import "./course-details.css";

function CourseDetails() {
  const { id } = useParams();
  const course = courses.find((course) => course.id === Number(id));
  if (!course) {
    return (
      <div className="course-details-empty">
        <h1>Course Not Found</h1>
        <p>The Course You Are Looking For Is Not Found</p>
        <Link to="/courses">Back To Courses</Link>
      </div>
    );
  }

  const courseIndex = courses.findIndex((course) => course.id === Number(id));
  const prevCourse = courses[courseIndex - 1 ];
  const nextCourse = courses[courseIndex + 1 ];

  const {
    title,
    description,
    lessons,
    price,
    level,
    requirements,
    challenges,
    isSpecial,
  } = course;

  return (
    <article className="course-details">
      <div className="course-details-header">
        <div className="course-details-badges">
          <span className="course-details-level">{level}</span>
          {isSpecial && (
            <span className="course-details-special">Special Course</span>
          )}
        </div>

        <h1>{title}</h1>
        <p className="course-details-description">{description}</p>
      </div>

      <div className="course-details-body">
        <div className="course-details-stats">
          <div className="course-details-stat">
            <span>Lessons</span>
            <strong>{lessons === undefined ? "Not Available" : lessons}</strong>
          </div>

          <div className="course-details-stat">
            <span>Price</span>
            <strong>{price === 0 ? "Free" : \`\${price} EGP\`}</strong>
          </div>

          <div className="course-details-stat">
            <span>Challenges</span>
            <strong>{challenges === "Yes" ? "Included" : "Not Included"}</strong>
          </div>
        </div>

        <section className="course-details-requirements">
          <h2>Before You Start</h2>
          <p>{requirements}</p>
        </section>
      </div>

      <nav className="course-navigation" aria-label="Course Navigation">
        {prevCourse ? (
          <Link
            className="course-navigation-link course-navigation-prev"
            to={\`/courses/\${prevCourse.id}\`}>
            <span>Previous Course</span>
            <strong>{prevCourse.title}</strong>
          </Link>
        ) : (
          <span className="course-navigation-disabled course-navigation-prev">
            No Previous Course
          </span>
        )}

        {nextCourse ? (
          <Link
            className="course-navigation-link course-navigation-next"
            to={\`/courses/\${nextCourse.id}\`}>
            <span>Next Course</span>
            <strong>{nextCourse.title}</strong>
          </Link>
        ) : (
          <span className="course-navigation-disabled course-navigation-next">
            No Next Course
          </span>
        )}
      </nav>

    </article>
  );
}

export default CourseDetails;`},{file:"src/pages/course-details.css (final version)",lang:"css",code:`.course-details {
  border: 1px solid #e2e8f0;
}

.course-details-header {
  padding: 40px;
  background: #1e3a8a;
  color: #fff;
}

.course-details-back {
  display: inline-block;
  margin-bottom: 32px;
  color: #bfdbfe;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.2s;
}

.course-details-back:hover {
  color: #fff;
}

.course-details-back:focus-visible,
.course-details-empty a:focus-visible {
  outline: 3px solid #60a5fa;
  outline-offset: 5px;
  border-radius: 4px;
}

.course-details-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}

.course-details-level,
.course-details-special {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 700;
}

.course-details-level {
  background-color: #dbeafe;
  color: #1e40af;
}

.course-details-special {
  background-color: #fef3c7;
  color: #92400e;
}

.course-details-header h1 {
  margin: 0 0 16px;
  font-size: clamp(32px, 5vw, 48px);
  line-height: 1.2;
  overflow-wrap: anywhere;
}

.course-details-description {
  max-width: 700px;
  margin: 0;
  color: #dbeafe;
  font-size: 17px;
  line-height: 1.8;
}

.course-details-body {
  padding: 32px 40px 40px;
}

.course-details-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 32px;
}

.course-details-stat {
  padding: 24px 16px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  text-align: center;
}

.course-details-stat span {
  display: block;
  margin-bottom: 10px;
  color: #64748b;
  font-size: 14px;
}

.course-details-stat strong {
  color: #2563eb;
  font-size: 22px;
  overflow-wrap: anywhere;
}

.course-details-requirements {
  padding: 24px;
  background-color: #eff6ff;
  border-left: 4px solid #2563eb;
  border-radius: 8px;
}

.course-details-requirements h2 {
  margin: 0 0 12px;
  color: #0f172a;
  font-size: 20px;
}

.course-details-requirements p {
  margin: 0;
  color: #475569;
  line-height: 1.8;
}

.course-details-empty {
  padding: 48px 24px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  text-align: center;
}

.course-details-empty h1 {
  margin: 0 0 16px;
  color: #0f172a;
}

.course-details-empty p {
  margin: 0 0 24px;
  color: #64748b;
  line-height: 1.7;
}

.course-details-empty a {
  display: inline-block;
  padding: 12px 20px;
  background-color: #2563eb;
  color: #fff;
  border-radius: 8px;
  text-decoration: none;
}

.course-details-empty a:hover {
  background-color: #1d4ed8;
}

@media (max-width: 600px) {
  .course-details-header,
  .course-details-body {
    padding: 24px;
  }

  .course-details-stats {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .course-details-stat {
    padding: 20px;
  }
}
.course-navigation {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 32px;
  padding: 25px;
  border-top: 1px solid #e2e8f0;
}

.course-navigation-link,
.course-navigation-disabled {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
  min-width: 0;
  min-height: 90px;
  padding: 18px 20px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow-wrap: anywhere;
}

.course-navigation-link {
  background-color: #eff6ff;
  text-decoration: none;
  transition:
    background-color 0.2s,
    border-color 0.2s;
}

.course-navigation-link:hover {
  background-color: #dbeafe;
  border-color: #2563eb;
}

.course-navigation-link:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}

.course-navigation-link span {
  color: #475569;
  font-size: 13px;
}

.course-navigation-link strong {
  color: #2563eb;
  font-size: 18px;
}

.course-navigation-disabled {
  background-color: #f8fafc;
  color: #64748b;
  border-style: dashed;
  font-size: 13px;
}

.course-navigation-prev {
  text-align: left;
}

.course-navigation-next {
  text-align: right;
}

@media (max-width: 600px) {
  .course-navigation {
    gap: 10px;
  }

  .course-navigation-link,
  .course-navigation-disabled {
    padding: 14px 12px;
  }

  .course-navigation-link strong {
    font-size: 16px;
  }
}`}],57:[{file:"src/pages/Courses.jsx (in the lesson)",lang:"jsx",code:`import { useEffect, useState } from "react";
import Stats from "../components/courses/Stats";
import Filter from "../components/courses/Filter";
import Card from "../components/courses/Card";
import courses from "../data/courses"
import "./courses.css";

function Courses() {

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [specialOnly, setSpecialOnly] = useState(false);

  useEffect(() => {
    document.title = search === "" ? "Courses" : \`Searching For \${search}\`;
  }, [search]);

  const allFilteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase()))
      return false;

    if (typeFilter === "free" && course.price !== 0) return false;

    if (typeFilter === "paid" && course.price === 0) return false;

    if (specialOnly && !course.isSpecial) return false;

    return true;
  });

  return (
    <>
      <Stats courses={allFilteredCourses} />
      <Filter
        search={search}
        setSearch={setSearch}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        specialOnly={specialOnly}
        setSpecialOnly={setSpecialOnly}
      />
      <div className="courses" id="courses">
        {allFilteredCourses.map((course) => {
          return <Card key={course.id} {...course} />;
        })}
      </div>
    </>
  );
}
export default Courses;`}],58:[{file:"src/components/courses/Stats.jsx (in the lesson)",lang:"jsx",code:`import { useEffect } from "react";

function Stats({ courses }) {

  const totalCourses = courses.length;

  useEffect(() => {
    document.title = \`Total (\${totalCourses})\`;
  }, [totalCourses])

  const freeCourses = courses.filter((course) => {
    return (course.price ?? 0) === 0;
  }).length;

  const paidCourses = courses.filter((course) => {
    return course.price > 0;
  }).length;

  const specialCourses = courses.filter((course) => {
    return course.isSpecial === true;
  }).length;

  return (
    <div className="course-stats">
      <div className="course-stats-item">
        <span>{totalCourses}</span>
        <p>Total Courses</p>
      </div>
      <div className="course-stats-item">
        <span>{paidCourses}</span>
        <p>Paid Courses</p>
      </div>
      <div className="course-stats-item">
        <span>{freeCourses}</span>
        <p>Free Courses</p>
      </div>
      <div className="course-stats-item">
        <span>{specialCourses}</span>
        <p>Special Courses</p>
      </div>
    </div>
  );
}

export default Stats;
`}],59:[{file:"src/App.jsx (in the lesson)",lang:"jsx",code:`import MasterLayout from "./components/layout/MasterLayout";
import SimpleLayout from "./components/layout/SimpleLayout";

// Import Pages
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import CourseDetails from "./pages/CourseDetails";
import Users from "./pages/Users";

function App() {
  return (
    <>
      <Routes>
        <Route element={<MasterLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/users" element={<Users />} />
        </Route>

        <Route element={<SimpleLayout />}>
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
`},{file:"src/components/layout/Navbar.jsx (in the lesson)",lang:"jsx",code:`
import { NavLink } from "react-router";
function Navbar() {
  return (
    <nav className="site-nav">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/courses">Courses</NavLink>
      <NavLink to="/users">Users</NavLink>
      <NavLink to="/register">Register</NavLink>
    </nav>
  );
}
export default Navbar;
`},{file:"src/pages/Users.jsx (in the lesson)",lang:"jsx",code:`import users from "../data/users";

function Users() {
  return (
    <>
      <h1>Users</h1>
      <div>
        {users.map((user) => (
          <div key={user.id}>
            <h2>{user.firstName}</h2>
            <p>Age: {user.age}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Users;`},{file:"src/data/users.js (in the lesson)",lang:"javascript",code:`const users = [
  {
    id: 1,
    firstName: "Osama",
    email: "[email protected]",
    age: 42,
  },
  {
    id: 2,
    firstName: "Ahmed",
    email: "[email protected]",
    age: 25,
  },
  {
    id: 3,
    firstName: "Sara",
    email: "[email protected]",
    age: 28,
  },
  {
    id: 4,
    firstName: "Omar",
    email: "[email protected]",
    age: 22,
  },
  {
    id: 5,
    firstName: "Mona",
    email: "[email protected]",
    age: 30,
  },
];

export default users;`}],60:[{file:"src/pages/Users.jsx (in the lesson)",lang:"jsx",code:`// import users from "../data/users";

import { useEffect, useState } from "react";

function Users() {

  const [ users, setUsers ] = useState([]);

  useEffect(() => {

    fetch('https://fooapi.com/api/users')

      .then(res => res.json())

      .then(data => setUsers(data.data))

  }, []);

  return (
    <>
      <h1>Users</h1>
      <div>
        {users.map((user) => (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <p>Age: {user.age}</p>
            <p>Gender: {user.gender}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Users;`}],61:[{file:"src/pages/Users.jsx (in the lesson)",lang:"jsx",code:`import { useEffect, useState } from "react";

function Users() {

  const [ users, setUsers ] = useState([]);

  const [ isLoading, setIsLoading ] = useState(true);

  useEffect(() => {

    fetch('https://fooapi.com/api/users')

      .then(res => res.json())

      .then(data => {

        setUsers(data.data);

        // Hide Loading
        setIsLoading(false);

      })

  }, []);

  return (
    <>
      <h1>Users</h1>

      {isLoading && <p>Users Is Loading ...</p>}

      <div>
        {users.map((user) => (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <p>Age: {user.age}</p>
            <p>Gender: {user.gender}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Users;`}],62:[{file:"src/pages/Users.jsx (in the lesson)",lang:"jsx",code:`import { useEffect, useState } from "react";

function Users() {

  const [ users, setUsers ] = useState([]);

  const [ isLoading, setIsLoading ] = useState(true);

  const [ error, setError ] = useState("");

  useEffect(() => {

    fetch('https://fooapi.com/api/users')

      .then(res => {

        // console.log(res);

        // If Response Is Not Ok
        // eslint-disable-next-line no-constant-condition
        if (!res.ok) {
          // Create Error Object
          throw new Error("Failed To Load Users");
        }

        return res.json();

      })

      .then(data => setUsers(data.data))

      .catch((problem) => {

        console.log(problem);
        console.log(typeof problem);
        console.log(problem.message);

        setError(problem.message);

      })

      .finally(() => setIsLoading(false))

  }, []);

  return (
    <>
      <h1>Users</h1>

      {isLoading && <p>Users Is Loading ...</p>}

      {error && <p>Error: {error}</p>}

      <div>
        {users.map((user) => (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <p>Age: {user.age}</p>
            <p>Gender: {user.gender}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Users;`}],63:[{file:"src/pages/Users.jsx (in the lesson)",lang:"jsx",code:`import { useEffect, useState } from "react";
import "./users.css";

function Users() {

  const [ users, setUsers ] = useState([]);
  const [ isLoading, setIsLoading ] = useState(true);
  const [ error, setError ] = useState("");

  useEffect(() => {

    fetch('https://fooapi.com/api/users')

      .then(res => {
        if (!res.ok) throw new Error("Failed To Load Users");
        return res.json();
      })

      .then(data => setUsers(data.data))
      .catch((problem) => setError(problem.message))
      .finally(() => setIsLoading(false))

  }, []);

  return (
    <>
      <h1>Users</h1>

      {isLoading && <p>Users Is Loading ...</p>}

      {error && <p>Error: {error}</p>}

      {!isLoading && !error && users.length === 0 && <p>No Users To Show</p>}

      <div className="users-grid">
        {users.map((user) => (
          <article className="user-card" key={user.id}>
            <div className="user-card-header">
              <h2 className="user-card-name">
                {user.name} {user.lastname}
              </h2>
            </div>
            <dl className="user-card-details">
              <div className="user-card-detail">
                <dt>Age</dt>
                <dd>{user.age}</dd>
              </div>
              <div className="user-card-detail">
                <dt>Gender</dt>
                <dd>{user.gender}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </>
  );
}

export default Users;`},{file:"src/pages/users.css (in the lesson)",lang:"css",code:`.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 24px;
}

.user-card {
  min-width: 0;
  overflow: hidden;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.user-card:hover {
  border-color: #93c5fd;
  box-shadow: 0 12px 32px rgb(15 23 42 / 10%);
}

.user-card-header {
  padding: 24px;
  background-color: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.user-card-name {
  margin: 0;
  color: #0f172a;
  font-size: 22px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.user-card-details {
  margin: 0;
  padding: 8px 24px;
}

.user-card-detail {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  padding: 16px 0;
}

.user-card-detail + .user-card-detail {
  border-top: 1px solid #f1f5f9;
}

.user-card-detail dt {
  color: #64748b;
  font-size: 14px;
}

.user-card-detail dd {
  margin: 0;
  color: #0f172a;
  font-size: 15px;
  font-weight: 600;
  text-align: right;
  text-transform: capitalize;
  overflow-wrap: anywhere;
}`}],64:[{file:"src/App.jsx (in the lesson)",lang:"jsx",code:`import MasterLayout from "./components/layout/MasterLayout";
import SimpleLayout from "./components/layout/SimpleLayout";

// Import Pages
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import CourseDetails from "./pages/CourseDetails";
import Users from "./pages/Users";
import Login from "./pages/Login";

function App() {
  return (
    <>
      <Routes>
        <Route element={<MasterLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/users" element={<Users />} />
          <Route path="/login" element={<Login />} />
        </Route>

        <Route element={<SimpleLayout />}>
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
`},{file:"src/components/layout/Navbar.jsx (in the lesson)",lang:"jsx",code:`
import { NavLink } from "react-router";
function Navbar() {
  return (
    <nav className="site-nav">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/courses">Courses</NavLink>
      <NavLink to="/users">Users</NavLink>
      <NavLink to="/login">Login</NavLink>
      <NavLink to="/register">Register</NavLink>
    </nav>
  );
}
export default Navbar;
`},{file:"src/pages/Login.jsx (in the lesson)",lang:"jsx",code:`import { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div>
      <form onSubmit={(event) => event.preventDefault()}>
        <div>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
`},{file:"src/pages/Login.jsx (final version)",lang:"jsx",code:`import { useState } from "react";
import "./login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={(event) => event.preventDefault()}>
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Enter Your Details To Log In To Your Account.</p>
        </div>
        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            placeholder="Enter Your Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            placeholder="Enter Your Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        <button className="login-button" type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
`},{file:"src/pages/login.css (final version)",lang:"css",code:`.login-page {
  display: flex;
  justify-content: center;
  padding: 48px 0;
}

.login-form {
  width: 100%;
  max-width: 440px;
  padding: 40px;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #2563eb;
  border-radius: 20px;
  box-shadow: 0 16px 48px rgb(15 23 42 / 8%);
}

.login-heading {
  margin-bottom: 32px;
}

.login-heading h1 {
  margin: 0 0 12px;
  color: #0f172a;
  font-size: 30px;
  letter-spacing: -1px;
}

.login-heading p {
  margin: 0;
  color: #64748b;
  font-size: 15px;
  line-height: 1.6;
}

.login-field {
  margin-bottom: 24px;
}

.login-field label {
  display: block;
  margin-bottom: 10px;
  color: #334155;
  font-size: 14px;
  font-weight: 700;
}

.login-field input {
  width: 100%;
  min-width: 0;
  padding: 14px 16px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  background-color: #f8fafc;
  color: #0f172a;
  font: inherit;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.login-field input::placeholder {
  color: #64748b;
}

.login-field input:focus {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
  border-color: #2563eb;
  background-color: #fff;
  box-shadow: 0 0 0 4px rgb(37 99 235 / 10%);
}

.login-button {
  width: 100%;
  padding: 15px;
  border: 0;
  border-radius: 10px;
  background-color: #2563eb;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s;
}

.login-button:hover {
  background-color: #1d4ed8;
}

.login-button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 4px;
}

@media (max-width: 480px) {
  .login-page {
    padding: 16px 0;
  }

  .login-form {
    padding: 28px 20px;
  }
}
`}],65:[{file:"src/pages/Login.jsx (in the lesson)",lang:"jsx",code:`import { useState } from "react";
import "./login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    // Delete Old Errors
    setError("");
    if (username.trim() === "" || password.trim() === "") {
      setError("Username & Password Cant Be Empty");
      return;
    }
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Enter Your Details To Log In To Your Account.</p>
        </div>
        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            placeholder="Enter Your Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            placeholder="Enter Your Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error && <p className="login-error">{error}</p>}
        <button className="login-button" type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
`}],66:[{file:"src/pages/Login.jsx (in the lesson)",lang:"jsx",code:`import { useState } from "react";
import "./login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    // Delete Old Errors
    setError("");
    if (username.trim() === "" || password.trim() === "") {
      setError("Username & Password Cant Be Empty");
      return;
    }
    fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    .then(res => res.json())
    .then(console.log);
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Enter Your Details To Log In To Your Account.</p>
        </div>
        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            placeholder="Enter Your Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            placeholder="Enter Your Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error && <p className="login-error">{error}</p>}
        <button className="login-button" type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
`}],67:[{file:"src/pages/Login.jsx (in the lesson)",lang:"jsx",code:`import { useState } from "react";
import "./login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [ isLoading, setIsLoading ] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // Delete Old Errors
    setError("");
    if (username.trim() === "" || password.trim() === "") {
      setError("Username & Password Cant Be Empty");
      return;
    }
    setIsLoading(true);
    fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    .then(res => {
      if (!res.ok) throw new Error("Failed To Login");
      return res.json();
    })
    .then(console.log)
    .catch((problem) => setError(problem.message))
    .finally(() => setIsLoading(false))
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Enter Your Details To Log In To Your Account.</p>
        </div>
        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            placeholder="Enter Your Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            placeholder="Enter Your Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error && <p className="login-error">{error}</p>}
        <button className="login-button" type="submit" disabled={isLoading}>
          {isLoading ? "Trying To Login ..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
`}],68:[{file:"src/pages/Login.jsx (in the lesson)",lang:"jsx",code:`import { useState } from "react";
import "./login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [ isLoading, setIsLoading ] = useState(false);
  const [loggedUser, setLoggedUser] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    // Delete Old Errors
    setError("");
    if (username.trim() === "" || password.trim() === "") {
      setError("Username & Password Cant Be Empty");
      return;
    }
    setIsLoading(true);
    fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    .then(res => {
      if (!res.ok) throw new Error("Failed To Login");
      return res.json();
    })
    .then((data) => setLoggedUser(data))
    .catch((problem) => setError(problem.message))
    .finally(() => setIsLoading(false))
  }

  if (loggedUser) {
    return (
      <div className="login-page">
        <div className="login-form">
          <div className="login-heading">
            <h1>Welcome Back {loggedUser.firstName}</h1>
            <p>You Have Been Logged In</p>
          </div>
        </div>
      </div>
    );  
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Enter Your Details To Log In To Your Account.</p>
        </div>
        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            placeholder="Enter Your Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            placeholder="Enter Your Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error && <p className="login-error">{error}</p>}
        <button className="login-button" type="submit" disabled={isLoading}>
          {isLoading ? "Trying To Login ..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
`}],69:[{file:"src/pages/Login.jsx (in the lesson)",lang:"jsx",code:`import { useState } from "react";
import "./login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loggedUser, setLoggedUser] = useState(() => {
    const savedUser = localStorage.getItem("userData");
    console.log(savedUser);
    console.log(JSON.parse(savedUser));
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function handleSubmit(e) {
    e.preventDefault();
    // Delete Old Errors
    setError("");
    if (username.trim() === "" || password.trim() === "") {
      setError("Username & Password Cant Be Empty");
      return;
    }
    setIsLoading(true);
    fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    .then(res => {
      if (!res.ok) throw new Error("Failed To Login");
      return res.json();
    })
    .then((data) => {
      const user = {
        id: data.id,
        firstName: data.firstName,
      }
      // Save Data To Local Storage
      localStorage.setItem("userData", JSON.stringify(user));
      setLoggedUser(user);
    })
    .catch((problem) => setError(problem.message))
    .finally(() => setIsLoading(false))
  }

  if (loggedUser) {
    return (
      <div className="login-page">
        <div className="login-form">
          <div className="login-heading">
            <h1>Welcome Back {loggedUser.firstName}</h1>
            <p>You Have Been Logged In</p>
          </div>
        </div>
      </div>
    );  
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Enter Your Details To Log In To Your Account.</p>
        </div>
        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            placeholder="Enter Your Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            placeholder="Enter Your Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error && <p className="login-error">{error}</p>}
        <button className="login-button" type="submit" disabled={isLoading}>
          {isLoading ? "Trying To Login ..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
`}],70:[{file:"src/pages/Login.jsx (in the lesson)",lang:"jsx",code:`import { useState } from "react";
import "./login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loggedUser, setLoggedUser] = useState(() => {
    const savedUser = localStorage.getItem("userData");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function handleSubmit(e) {
    e.preventDefault();
    // Delete Old Errors
    setError("");
    if (username.trim() === "" || password.trim() === "") {
      setError("Username & Password Cant Be Empty");
      return;
    }
    setIsLoading(true);
    fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    .then(res => {
      if (!res.ok) throw new Error("Failed To Login");
      return res.json();
    })
    .then((data) => {
      const user = {
        id: data.id,
        firstName: data.firstName,
      }
      // Save Data To Local Storage
      localStorage.setItem("userData", JSON.stringify(user));
      setLoggedUser(user);
    })
    .catch((problem) => setError(problem.message))
    .finally(() => setIsLoading(false))
  }

  function logOut() {
    localStorage.removeItem("userData");

    // Empty State Values
    setUsername("");
    setPassword("");
    setError("");
    setLoggedUser(null);
  }

  if (loggedUser) {
    return (
      <div className="login-page">
        <div className="login-form">
          <div className="login-heading">
            <h1>Welcome Back {loggedUser.firstName}</h1>
            <p>You Have Been Logged In</p>
            <button onClick={logOut}>Logout</button>
          </div>
        </div>
      </div>
    );  
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Enter Your Details To Log In To Your Account.</p>
        </div>
        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            placeholder="Enter Your Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            placeholder="Enter Your Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error && <p className="login-error">{error}</p>}
        <button className="login-button" type="submit" disabled={isLoading}>
          {isLoading ? "Trying To Login ..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
`}],71:[{file:"src/App.jsx (in the lesson)",lang:"jsx",code:`// Import Layout
import MasterLayout from "./components/layout/MasterLayout";
import SimpleLayout from "./components/layout/SimpleLayout";

// Imports From React
import { Routes, Route } from "react-router";
import { useState } from "react";

// Import Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import CourseDetails from "./pages/CourseDetails";
import Users from "./pages/Users";
import Login from "./pages/Login";

function App() {
  const [loggedUser, setLoggedUser] = useState(() => {
    const savedUser = localStorage.getItem("userData");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
    <>
      <Routes>
        <Route element={<MasterLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About loggedUser={loggedUser} />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/users" element={<Users />} />
          <Route
            path="/login"
            element={
              <Login loggedUser={loggedUser} setLoggedUser={setLoggedUser} />
            }
          />
        </Route>

        <Route element={<SimpleLayout />}>
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
`},{file:"src/pages/Login.jsx (in the lesson)",lang:"jsx",code:`import { useState } from "react";
import "./login.css";

function Login({loggedUser, setLoggedUser}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // Delete Old Errors
    setError("");
    if (username.trim() === "" || password.trim() === "") {
      setError("Username & Password Cant Be Empty");
      return;
    }
    setIsLoading(true);
    fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    .then(res => {
      if (!res.ok) throw new Error("Failed To Login");
      return res.json();
    })
    .then((data) => {
      const user = {
        id: data.id,
        firstName: data.firstName,
      }
      // Save Data To Local Storage
      localStorage.setItem("userData", JSON.stringify(user));
      setLoggedUser(user);
    })
    .catch((problem) => setError(problem.message))
    .finally(() => setIsLoading(false))
  }

  function logOut() {
    localStorage.removeItem("userData");

    // Empty State Values
    setUsername("");
    setPassword("");
    setError("");
    setLoggedUser(null);
  }

  if (loggedUser) {
    return (
      <div className="login-page">
        <div className="login-form">
          <div className="login-heading">
            <h1>Welcome Back {loggedUser.firstName}</h1>
            <p>You Have Been Logged In</p>
            <button onClick={logOut}>Logout</button>
          </div>
        </div>
      </div>
    );  
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Enter Your Details To Log In To Your Account.</p>
        </div>
        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            placeholder="Enter Your Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            placeholder="Enter Your Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error && <p className="login-error">{error}</p>}
        <button className="login-button" type="submit" disabled={isLoading}>
          {isLoading ? "Trying To Login ..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
`},{file:"src/pages/About.jsx (in the lesson)",lang:"jsx",code:`function About({ loggedUser }) {
  return <h2>About Page Hello, {loggedUser.firstName}</h2>;
}

export default About;`}]},tg=[{slug:"introduction-and-setup",from:1,to:6,section:0,tasks:[{ar:["جهز VS Code ومتصفح حديث و Node.js على جهازك","افتح Git Bash داخل VS Code","اكتب أمر يعرض إصدار Node.js وأمر تاني يعرض إصدار npm","اتأكد إن كل أمر بيعرض رقم إصدار من غير رسالة خطأ مش مطلوب رقم إصدار معين"],en:["Set up VS Code, a modern browser and Node.js on your machine","Open Git Bash inside VS Code","Write one command that shows the Node.js version and another that shows the npm version","Make sure each command prints a version number with no error; no specific version is required"],code:[]},{ar:["أنشئ مشروع جديد باستخدام Vite باسم react-setup-practice في مكان مفيهوش مجلد بنفس الاسم","اختار React وبعدها JavaScript","ادخل مجلد المشروع وثبت الحزم المطلوبة","شغل خادم التطوير وافتح الرابط اللي ظهر في الـ Terminal","المطلوب ظهور صفحة React و Vite الافتراضية في المتصفح من غير تعديل الكود"],en:["Create a new project with Vite named react-setup-practice, in a place that has no folder with that name","Choose React, then JavaScript","Enter the project folder and install the packages","Start the dev server and open the link shown in the Terminal","Expected: the default React and Vite page appears in the browser, with no code changes"],code:[]},{ar:["كمل في نفس المشروع اللي أنشأته في التكليف السابق","افتح Terminal جديدة داخل مجلد المشروع وسيب الـ Terminal الأولى شغالة بأمر npm run dev","ثبت حزمة lodash باستخدام npm","افتح ملف package.json واتأكد إن lodash ظهرت داخل dependencies","احذف الحزمة باستخدام npm واتأكد إن اسمها اتشال من dependencies","نفذ التثبيت والحذف بالأوامر من غير تعديل package.json بإيدك"],en:["Continue in the project from the previous assignment","Open a new Terminal inside the project folder and leave the first Terminal running npm run dev","Install the lodash package with npm","Open package.json and check that lodash appears inside dependencies","Remove the package with npm and check that its name is gone from dependencies","Do the install and removal with commands only, without editing package.json by hand"],code:[]},{ar:["افتح ملفات المشروع اللي أنشأته من غير تعديل محتواها","حدد الملف اللي فيه العنصر صاحب id بقيمة root","حدد الملف اللي بيربط React بالعنصر root وبيعرض App","حدد الملف اللي فيه المكون App","حدد الملف اللي فيه أسماء الحزم وأوامر تشغيل المشروع","اكتب إجاباتك بنفس ترتيب المطلوب"],en:["Open the project files you created without changing their content","Find the file that contains the element with id root","Find the file that connects React to the root element and renders App","Find the file that contains the App component","Find the file that has the package names and the project run commands","Write your answers in the same order as the questions"],code:[]}]},{slug:"jsx-and-components",from:7,to:10,section:1,tasks:[{ar:["اكتب الكود التالي داخل src/App.jsx وصحح أخطاء JSX الموجودة فيه","اكتب الأخطاء اللي لقيتها ووضح إزاي صححت كل خطأ","المطلوب ظهور العنوان والوصف وحقل الكتابة من غير أخطاء"],en:["Write the code below inside src/App.jsx and fix the JSX errors in it","Write down the errors you found and explain how you fixed each one","Expected: the heading, the description and the input field show with no errors"],code:[{file:"",lang:"jsx",code:`function App() {
  return
    <h1 class="title">My First Page</h1>
    <p>Learning React</p>
    <input type="text">
}

export App;`}]},{ar:["استبدل محتوى src/App.jsx بحل التكليف الحالي","عرف المتغيرات productName بقيمة Keyboard و price بقيمة 100 و quantity بقيمة 3 داخل App قبل return","اعرض اسم المنتج والسعر والكمية داخل JSX باستخدام المتغيرات","اعرض الإجمالي باستخدام عملية ضرب داخل الأقواس {} والنتيجة المطلوبة 300","متكتبش الإجمالي 300 بشكل مباشر داخل JSX"],en:["Replace the content of src/App.jsx with the solution for this assignment","Define the variables productName = Keyboard, price = 100 and quantity = 3 inside App, before return","Show the product name, price and quantity in JSX using the variables","Show the total using a multiplication inside the {} braces; the expected result is 300","Do not write the total 300 directly inside JSX"],code:[]},{ar:["استبدل محتوى src/App.jsx بحل التكليف الحالي","أنشئ ثلاث Components في نفس الملف بأسماء Header و Content و Footer","خلي Header يعرض عنوان My Website داخل header","خلي Content يعرض فقرة Welcome To My Website داخل main","خلي Footer يعرض فقرة All Rights Reserved داخل footer","استخدم الثلاث Components داخل App بنفس الترتيب واجمعهم داخل div واحد"],en:["Replace the content of src/App.jsx with the solution for this assignment","Create three Components in the same file named Header, Content and Footer","Header shows the title My Website inside a header element","Content shows the paragraph Welcome To My Website inside main","Footer shows the paragraph All Rights Reserved inside footer","Use the three Components inside App in the same order, wrapped in one div"],code:[]},{ar:["كمل على حل التكليف السابق من غير تغيير النصوص اللي بتظهر في الصفحة","أنشئ مجلد components داخل src","انقل Header و Content و Footer لثلاث ملفات منفصلة بنفس أسمائهم وامتداد jsx","خلي App يعرض نفس الصفحة بعد فصل الملفات"],en:["Continue from the previous solution without changing the text shown on the page","Create a components folder inside src","Move Header, Content and Footer into three separate files with the same names and the jsx extension","Make App show the same page after splitting the files"],code:[]}]},{slug:"props-and-page-structure",from:11,to:13,section:2,tasks:[{ar:["أنشئ Component باسم ProductCard في ملف مستقل","اعرض كارتين داخل App الأول لمنتج Keyboard بسعر 100 والتاني لمنتج Mouse بسعر 50","كل كارت يعرض اسم المنتج وسعره من خلال Props","اكتب تركيب الكارت مرة واحدة ومتثبتش بيانات المنتجات داخل ProductCard"],en:["Create a Component named ProductCard in its own file","Show two cards inside App: the first for a Keyboard priced 100, the second for a Mouse priced 50","Each card shows the product name and price through Props","Write the card markup once and do not hard-code the product data inside ProductCard"],code:[]},{ar:["أنشئ صفحة فيها Header و CourseCard و Footer وكل Component في ملف مستقل","ال Header يعرض عنوان My Academy وال Footer يعرض Learning Every Day من خلال Props","بينهم اعرض كارت لكورس React بوصف Build User Interfaces وكارت لكورس JavaScript بوصف Learn The Fundamentals","خلي App مسؤول عن تجميع أجزاء الصفحة وتمرير بياناتها"],en:["Create a page with a Header, a CourseCard and a Footer, each Component in its own file","Header shows the title My Academy and Footer shows Learning Every Day, both through Props","Between them, show a card for the React course with the description Build User Interfaces and a card for the JavaScript course with the description Learn The Fundamentals","Make App responsible for assembling the page parts and passing their data"],code:[]},{ar:["صحح الكود التالي علشان يعرض اسم Keyboard والسعر 100 والسعر بعد إضافة 20 يكون 120","خلي بيانات المنتج جاية من App ومتكتبش النتيجة 120 مباشرة","اكتب تحت الكود عندك إيه الأخطاء اللي كانت موجودة وسبب كل تعديل"],en:["Fix the code below so it shows the name Keyboard, the price 100, and the price after adding 20 as 120","Make the product data come from App and do not write the result 120 directly","Under the code, write what the errors were and why you made each change"],code:[{file:"",lang:"jsx",code:`function ProductCard(props) {
  return (
    <article>
      <h2>{props.productName}</h2>
      <p>Price: props.price</p>
      <p>Total: {props.price + 20}</p>
    </article>
  );
}

export default function App() {
  return <ProductCard name="Keyboard" price="100" />;
}`}]},{ar:["أنشئ Component باسم ServiceCard في ملف مستقل يعرض عنوان الخدمة ووصفها من Props","اعرض خدمتين Web Design بوصف Responsive Pages و Web Development بوصف Interactive Websites","خلي كل كارت بخلفية بيضاء وحدود رمادية خفيفة ومسافة داخلية 20px وزوايا دائرية 12px","خلي الكارتين جنب بعض في الشاشات الكبيرة وتحت بعض لما عرض الشاشة يقل عن 600px","اكتب CSS في src/App.css وخلي شكل الكارت موحد من غير تكرار تركيبه"],en:["Create a Component named ServiceCard in its own file that shows the service title and description from Props","Show two services: Web Design with the description Responsive Pages, and Web Development with the description Interactive Websites","Give each card a white background, a light gray border, 20px inner spacing and 12px rounded corners","Place the two cards side by side on large screens and stacked when the screen is narrower than 600px","Write the CSS in src/App.css and keep one shared card style without repeating the markup"],code:[]}]},{slug:"working-with-props",from:14,to:19,section:2,tasks:[{ar:["أنشئ Component باسم ProfileCard يستقبل name و job و country","اعرض بيانات Osama و Developer و Egypt داخل الكارت","استخدم Destructuring علشان تقرأ Props من غير تكرار props قبل كل قيمة"],en:["Create a Component named ProfileCard that receives name, job and country","Show Osama, Developer and Egypt inside the card","Use Destructuring to read the Props without repeating props before each value"],code:[]},{ar:["أنشئ Component باسم CourseCard يستقبل name و level و price","القيمة الافتراضية لل level تكون Beginner ولل price تكون 100","اعرض React من غير level أو price واعرض JavaScript بمستوى Advanced وسعر 200 واعرض HTML بسعر 0","لازم HTML يفضل سعره 0 والقيم الافتراضية تظهر بس لما القيمة مش مبعوتة أو undefined","نفذ المطلوب بالقيم الافتراضية لل Props من غير شروط عرض"],en:["Create a Component named CourseCard that receives name, level and price","The default level is Beginner and the default price is 100","Show React without level or price, show JavaScript with level Advanced and price 200, and show HTML with price 0","HTML must keep its price 0; defaults appear only when the value is not sent or is undefined","Do it with default Prop values, without display conditions"],code:[]},{ar:["عرف Object باسم product داخل App فيه name بقيمة Keyboard و price بقيمة 100 و quantity بقيمة 3","مرر ال Object كامل ل Component باسم ProductDetails داخل Prop واحدة اسمها product","اعرض اسم المنتج وسعره وكميته والإجمالي 300","احسب الإجمالي من البيانات ومتكتبوش كرقم ثابت ومتغيرش قيم ال Object داخل ProductDetails"],en:["Define an Object named product inside App with name Keyboard, price 100 and quantity 3","Pass the whole Object to a Component named ProductDetails in one Prop named product","Show the product name, price, quantity and the total 300","Calculate the total from the data, do not write it as a fixed number, and do not change the Object values inside ProductDetails"],code:[]},{ar:["أنشئ Object لكل طالب من الطالبين دول داخل App","الطالب الأول name بقيمة Ahmed و course بقيمة React و progress بقيمة 40","الطالب التاني name بقيمة Sara و course بقيمة JavaScript و progress بقيمة 75","اعرض الطالبين بنفس StudentCard وكل واحد يستقبل بيانات الطالب ك Object في Prop اسمها student","الكارت يعرض الاسم والكورس ونسبة التقدم وبعدها علامة % من غير تغيير البيانات الأصلية"],en:["Create an Object for each of these two students inside App","The first student: name Ahmed, course React, progress 40","The second student: name Sara, course JavaScript, progress 75","Show both with the same StudentCard, each receiving the student data as an Object in a Prop named student","The card shows the name, the course and the progress followed by a % sign, without changing the original data"],code:[]},{ar:["عرف Object باسم product فيه name بقيمة Mouse و price بقيمة 50 و category بقيمة Accessories","أنشئ ProductCard يستقبل name و price و category ك Props منفصلة","اعرض كارتين من نفس ال Object باستخدام Spread Props","الكارت الأول سعره 50 والتاني سعره 40 من غير ما تغير قيمة السعر في ال Object الأصلي","باقي البيانات في الكارتين تفضل زي ما هي"],en:["Define an Object named product with name Mouse, price 50 and category Accessories","Create a ProductCard that receives name, price and category as separate Props","Show two cards from the same Object using Spread Props","The first card's price is 50 and the second's is 40, without changing the price in the original Object","The rest of the data in both cards stays the same"],code:[]},{ar:["أنشئ Component باسم Panel يستقبل title ويعرض تحته المحتوى الموجود بين وسم البداية والنهاية بتوعه","لو title مش مبعوت تكون قيمته Information","استخدم Panel مرتين داخل App الأول بعنوان About React وتحته فقرة Build User Interfaces","التاني من غير title وتحته قائمة فيها Components و Props","خلي محتوى الفقرة والقائمة في App ومتثبتهمش داخل Panel","استخدم Children علشان نفس Panel يقبل المحتويين المختلفين"],en:["Create a Component named Panel that receives title and shows below it the content placed between its opening and closing tags","If title is not sent, its value is Information","Use Panel twice inside App: the first with the title About React and a paragraph Build User Interfaces below it","The second without a title, with a list below it containing Components and Props","Keep the paragraph and list content in App and do not hard-code them inside Panel","Use Children so the same Panel accepts both different contents"],code:[]}]},{slug:"conditional-rendering",from:20,to:22,section:3,tasks:[{ar:["أنشئ Component باسم CoursePrice يستقبل title و price","اعرض اسم الكورس وتحته Free لو السعر صفر أو السعر وبعده EGP لو الكورس مدفوع","لو السعر مش مبعوت اعتبره صفر","جرب HTML بسعر صفر و CSS بسعر 150 و React من غير سعر"],en:["Create a Component named CoursePrice that receives title and price","Show the course name and below it Free if the price is zero, or the price followed by EGP if the course is paid","If the price is not sent, treat it as zero","Try HTML with price zero, CSS with price 150 and React with no price"],code:[]},{ar:["أنشئ Component باسم CourseCard يستقبل title و isSpecial و description","اعرض اسم الكورس دائما واعرض Special لو isSpecial قيمتها true فقط","اعرض الوصف لو ليه قيمة ولو مش مبعوت أو فاضي متضيفش عنصر الوصف للصفحة","جرب React بوصف Learn Components و isSpecial قيمتها true وجرب HTML من غير وصف أو تمييز"],en:["Create a Component named CourseCard that receives title, isSpecial and description","Always show the course name, and show Special only when isSpecial is true","Show the description if it has a value; if it is missing or empty, do not add the description element to the page","Try React with the description Learn Components and isSpecial true, and try HTML with no description and no special mark"],code:[]},{ar:["صحح الكود التالي علشان عدد الدروس يظهر بالشكل المطلوب","لو عدد الدروس صفر أو مش مبعوت اعرض No Lessons","لو العدد أكبر من صفر اعرض Lessons: وبعدها العدد","المطلوب ميظهرش رقم صفر لوحده في الصفحة ومتغيرش القيم المرسلة"],en:["Fix the code below so the lessons count shows in the required way","If the lessons count is zero or not sent, show No Lessons","If the count is greater than zero, show Lessons: followed by the count","The number zero must not show alone on the page, and do not change the values being sent"],code:[{file:"",lang:"jsx",code:`function CourseLessons({ lessons }) {
  return (
    <section>
      {lessons && <p>Lessons: {lessons}</p>}
    </section>
  );
}

export default function App() {
  return (
    <main>
      <CourseLessons lessons={0} />
      <CourseLessons lessons={12} />
      <CourseLessons />
    </main>
  );
}`}]},{ar:["أنشئ CourseCard في ملف مستقل يستقبل title و price و isSpecial و children","اعرض السعر المدفوع وبعده EGP والكورس المجاني اعرض له Free بلون أخضر","لو الكورس مميز اعرض Special وخلي حدود الكارت بلون مختلف عن الكارت العادي","اعرض children تحت بيانات الكورس","جرب React مجاني ومميز وتحته Learn Components وجرب CSS بسعر 120 من غير تمييز","نسق الكود والتصميم بطريقتك والمطلوب يتحقق في الحالتين"],en:["Create a CourseCard in its own file that receives title, price, isSpecial and children","Show the paid price followed by EGP, and for a free course show Free in green","If the course is special, show Special and give the card a different border color from a normal card","Show children below the course data","Try React as free and special with Learn Components below it, and try CSS at price 120 with no special mark","Format the code and design your own way; the requirement must hold in both cases"],code:[]}]},{slug:"rendering-lists-and-filtering",from:23,to:28,section:3,tasks:[{ar:["انقل بيانات الكورسات التالية لملف src/data/courses.js","اعرض الكورسات في App من خلال Component مستقل باسم CourseCard يعرض الاسم وعدد الدروس","كل بيانات الكورسات تكون في ملف البيانات فقط","في التكليف ده اعرض الكورسات الأربعة بشكل مباشر من المصفوفة من غير map"],en:["Move the course data below into src/data/courses.js","Show the courses in App through a separate Component named CourseCard that shows the name and the lessons count","All course data lives only in the data file","In this assignment, show the four courses directly from the array without map"],code:[{file:"src/data/courses.js",lang:"jsx",code:`const courses = [
  {
    id: 1,
    title: "HTML",
    lessons: 30,
    price: 0,
    isSpecial: false,
  },
  {
    id: 2,
    title: "CSS",
    lessons: 50,
    price: 120,
    isSpecial: true,
  },
  {
    id: 3,
    title: "JavaScript",
    lessons: 80,
    price: 200,
    isSpecial: false,
  },
  {
    id: 4,
    title: "React",
    lessons: 28,
    price: 0,
    isSpecial: true,
  },
];

export default courses;`}]},{ar:["استخدم نفس بيانات التكليف السابق ونفس CourseCard","اعرض كل الكورسات من المصفوفة من غير تكرار استدعاء CourseCard لكل كورس","كل كارت يكون ليه key ثابت مأخوذ من بياناته ومتستخدمش ترتيب العنصر أو رقم عشوائي","إضافة كورس جديد لملف البيانات لازم تخليه يظهر من غير تعديل JSX في App"],en:["Use the same data from the previous assignment and the same CourseCard","Show every course in the array without calling CourseCard once per course by hand","Each card has a stable key taken from its data; do not use the item's position or a random number","Adding a new course to the data file must make it appear without editing the JSX in App"],code:[]},{ar:["صحح الكود التالي علشان يعرض رقم كل كورس داخل الكارت","المطلوب HTML ومعاه Course ID: 1 و CSS ومعاه Course ID: 2","حافظ على وجود key ثابت لكل عنصر ومتكتبش الرقم يدويا داخل CourseCard"],en:["Fix the code below so it shows each course's number inside the card","Expected: HTML with Course ID: 1 and CSS with Course ID: 2","Keep a stable key for each item and do not type the number by hand inside CourseCard"],code:[{file:"src/App.jsx",lang:"jsx",code:`const courses = [
  { id: 1, title: "HTML" },
  { id: 2, title: "CSS" },
];

function CourseCard({ key, title }) {
  return (
    <article>
      <h2>{title}</h2>
      <p>Course ID: {key}</p>
    </article>
  );
}

export default function App() {
  return (
    <main>
      {courses.map((course) => (
        <CourseCard key={course.id} title={course.title} />
      ))}
    </main>
  );
}`}]},{ar:["استخدم بيانات التكليف الأول واعرض الكورسات المجانية والمميزة في نفس الوقت فقط","اعرض النتيجة من خلال CourseCard ومتغيرش المصفوفة الأصلية","المطلوب يظهر React فقط مع البيانات الحالية","غير قيمة السعر أو التمييز في ملف البيانات وجرب إن النتيجة بتتغير حسب الشرط"],en:["Use the data from the first assignment and show only the courses that are both free and special","Show the result through CourseCard and do not change the original array","With the current data, only React should appear","Change a price or special value in the data file and check that the result changes with the condition"],code:[]},{ar:["استخدم بيانات التكليف الأول واعرض الكورسات اللي عدد دروسها أكبر من minimumLessons","ابدأ بقيمة 100 في minimumLessons والمطلوب تظهر No Courses Found من غير كروت","جرب قيمة 40 والمطلوب يظهر CSS و JavaScript فقط وتختفي الرسالة","لو مصفوفة الكورسات نفسها فاضية لازم تظهر نفس الرسالة","متكتبش أسماء الكورسات في شرط العرض"],en:["Use the data from the first assignment and show the courses whose lessons count is greater than minimumLessons","Start with minimumLessons at 100; the expected result is No Courses Found with no cards","Try 40; the expected result is CSS and JavaScript only, and the message disappears","If the courses array itself is empty, the same message must show","Do not write course names in the display condition"],code:[]},{ar:["استخدم بيانات التكليف الأول وأنشئ Component مستقل باسم CoursesStats يستقبل مصفوفة courses","اعرض إجمالي الكورسات وعدد الكورسات المجانية وعدد الكورسات المميزة فوق قائمة الكورسات","مع البيانات الحالية المطلوب Total Courses: 4 و Free Courses: 2 و Special Courses: 2","احسب الأعداد من البيانات ومتكتبهاش بشكل ثابت","لو المصفوفة فاضية خلي الإحصاءات كلها صفر واعرض No Courses Found بدل الكروت","اعرض كل الكورسات تحت الإحصاءات باستخدام CourseCard"],en:["Use the data from the first assignment and create a separate Component named CoursesStats that receives the courses array","Above the course list, show the total courses, the number of free courses and the number of special courses","With the current data the expected result is Total Courses: 4, Free Courses: 2 and Special Courses: 2","Calculate the numbers from the data and do not write them as fixed values","If the array is empty, make all stats zero and show No Courses Found instead of the cards","Show all the courses below the stats using CourseCard"],code:[]},{ar:["استخدم نفس بيانات الكورسات ونفس CourseCard الموجودين في التطبيق","اعرض الكورسات بترتيب عكسي بحيث آخر كورس في البيانات يظهر الأول","متغيرش ترتيب المصفوفة الأصلية ومتكتبش ترتيب الكورسات يدويا","حافظ على key ثابت لكل كورس","مع بيانات التكليف الأول الترتيب المطلوب React ثم JavaScript ثم CSS ثم HTML","لو مصفوفة الكورسات فاضية اعرض No Courses Found"],en:["Use the same course data and the same CourseCard already in the app","Show the courses in reverse order so the last course in the data appears first","Do not change the order of the original array and do not write the course order by hand","Keep a stable key for each course","With the data from the first assignment, the required order is React, then JavaScript, then CSS, then HTML","If the courses array is empty, show No Courses Found"],code:[]},{ar:["استخدم نفس بيانات الكورسات ونفس CourseCard الموجودين في التطبيق","اعرض أعلى 3 كورسات من ناحية عدد الدروس بترتيب تنازلي","لو البيانات فيها أقل من 3 كورسات اعرض المتاح ولو فاضية اعرض No Courses Found","متغيرش ترتيب المصفوفة الأصلية ومتكتبش أسماء الكورسات المختارة يدويا","حافظ على key ثابت لكل كورس","مع بيانات التكليف الأول المطلوب JavaScript بعدد 80 ثم CSS بعدد 50 ثم HTML بعدد 30"],en:["Use the same course data and the same CourseCard already in the app","Show the top 3 courses by lessons count, in descending order","If the data has fewer than 3 courses, show what is available; if it is empty, show No Courses Found","Do not change the order of the original array and do not write the chosen course names by hand","Keep a stable key for each course","With the data from the first assignment, the required result is JavaScript with 80, then CSS with 50, then HTML with 30"],code:[]}]},{slug:"events-and-event-propagation",from:29,to:32,section:4,tasks:[{ar:["كمل على تطبيق الكورسات الحالي وعدل ملف CourseCard.jsx من غير ما تغير بيانات الكورسات أو باقي الكارت","الكود التالي فيه مشكلة في توقيت تشغيل الدالة صححها","المطلوب اسم الكورس وعدد دروسه يظهروا في ال Console عند الضغط على Show Course Info فقط","لو عدد الدروس مش موجود اعرض صفر وجرب الزرار في أكتر من كارت"],en:["Continue on the current courses app and edit CourseCard.jsx without changing the course data or the rest of the card","The code below has a problem with when the function runs; fix it","Expected: the course name and its lessons count show in the Console only when you click Show Course Info","If the lessons count is missing, show zero, and try the button on more than one card"],code:[{file:"src/components/CourseCard.jsx",lang:"jsx",code:`import "./course-card.css";

function CourseCard({
  id,
  title,
  lessons,
  price = 0,
  challenges,
  isSpecial = false,
  children,
}) {
  function showCourseInfo() {
    console.log(\`Course: \${title}\`);
    console.log(\`Lessons: \${lessons ?? 0}\`);
  }

  return (
    <div className="course-card" id={\`card-\${id}\`}>
      <h3>{title}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : \`Lessons Count: \${lessons}\`}
      </p>
      <div className="info">
        {price === 0 ? (
          <span className="free">Free</span>
        ) : (
          <span>{price} EGP</span>
        )}
        <span>
          {challenges === "Yes" ? "Has Challenges" : "No Challenges"}
        </span>
      </div>
      {isSpecial && <span className="special">Special</span>}
      <button type="button" onClick={showCourseInfo()}>
        Show Course Info
      </button>
      {children}
    </div>
  );
}

export default CourseCard;`}]},{ar:["في نفس كارت الكورس اعمل زرار Save Course و زرار Share Course","الزرار الأول يطبع Save وبعدها اسم الكورس والتاني يطبع Share وبعدها اسم الكورس في ال Console","خلي الزرارين يستخدموا دالة واحدة تستقبل نوع العملية واسم الكورس","مفيش رسالة تظهر قبل الضغط ومش مطلوب حفظ فعلي أو مشاركة فعلية"],en:["In the same course card, add a Save Course button and a Share Course button","The first button prints Save followed by the course name, and the second prints Share followed by the course name, in the Console","Make both buttons use one function that receives the type of action and the course name","No message shows before clicking, and no real saving or sharing is needed"],code:[]},{ar:["ضيف زرار Course Details داخل الكارت وخلي نصه جوة span واسم ال Class بتاع الزرار course-details","عند الضغط اطبع نوع الحدث واسم ال Class ونص الزرار ثم اسم العنصر اللي ضغطت عليه","اسم ال Class ونص الزرار لازم يفضلوا خاصين بالزرار حتى لو ضغطت على ال span","جرب الضغط على النص ثم على مساحة فاضية داخل الزرار ولاحظ الفرق من غير كتابة القيم المطبوعة بشكل ثابت في الدالة"],en:["Add a Course Details button inside the card, put its text inside a span, and give the button the class name course-details","On click, print the event type, the class name and the button text, then the name of the element you clicked","The class name and the button text must stay the button's own even when you click the span","Try clicking the text, then an empty area inside the button, and notice the difference, without writing the printed values as fixed text in the function"],code:[]},{ar:["خلي الضغط على عنوان الكورس أو مساحة الكارت يطبع Card وبعدها اسم الكورس","زرار Save Course يطبع Save واسم الكورس فقط وزرار Share Course يطبع Share واسم الكورس فقط","الضغط على أي زرار ميشغلش رسالة الكارت معاه","خلي الزرارين يستخدموا نفس الدالة وجرب النتيجة على أكتر من كورس من غير تغيير بيانات التطبيق"],en:["Make clicking the course title or the card area print Card followed by the course name","The Save Course button prints only Save and the course name, and the Share Course button prints only Share and the course name","Clicking any button must not also trigger the card message","Make both buttons use the same function and try the result on more than one course without changing the app data"],code:[]}]},{slug:"state-course-interactions-and-inputs",to:39,section:5,tasks:[{ar:["كمل على تطبيق الكورسات وعلى CourseCard.jsx من آخر قسم تكليفات مع الحفاظ على بيانات الكارت وزرار المشاركة","حول زرار Save Course من طباعة رسالة فقط إلى زرار بيغير حالة حفظ الكورس باستخدام useState","الحالة تبدأ غير محفوظة وبعد الضغط النص يبقى Unsave Course وتظهر رسالة Course Saved والضغط التاني يرجع الحالة الأولى","جرب تحفظ كورس واحد واتأكد إن باقي الكروت متغيرتش وإن الضغط على الزرار مش بيشغل حدث الكارت الأب","الحفظ هنا داخل ذاكرة التطبيق فقط وبعد تحديث الصفحة الحالة ترجع من البداية مش مطلوب Backend أو Local Storage"],en:["Continue on the courses app and on CourseCard.jsx from the last assignments section, keeping the card data and the share button","Turn the Save Course button from only printing a message into a button that toggles the saved state of the course with useState","The state starts unsaved; after a click the text becomes Unsave Course and a Course Saved message shows; a second click returns to the first state","Save one course and check that the other cards did not change and that clicking the button does not trigger the parent card's event","Saving lives in app memory only; after a refresh the state starts over. No backend or Local Storage is needed"],code:[]},{ar:["كمل على الحل السابق واستقبل description ضمن ال Props الموجودة في بيانات الكورسات الحالية","الوصف يكون مخفي في البداية وزرار Show Description يظهره ويتحول إلى Hide Description","الكورس اللي مفيهوش وصف ميظهرلوش زرار الوصف ولا مساحة فاضية مكانه","استخدم State منفصلة للوصف علشان إظهاره أو إخفاءه ميغيرش حفظ الكورس","جرب حفظ الكورس ثم إظهار الوصف وإخفاءه واتأكد إن رسالة الحفظ لسه ظاهرة"],en:["Continue on the previous solution and receive description as one of the props already in the course data","The description is hidden at first; a Show Description button shows it and changes to Hide Description","A course with no description shows neither the button nor an empty space in its place","Use a separate state for the description so showing or hiding it does not change the saved state","Try saving the course, then showing and hiding the description, and check that the save message is still visible"],code:[]},{ar:["خلي الكارت المحفوظ مميز بإطار أخضر ورسالة الحفظ بنفس اللون","ضيف Class باسم is-saved وقت الحفظ فقط وحافظ على Class course-card","استخدم نفس State الموجودة من غير State جديدة للون ومن غير تعديل مباشر للعنصر في ال DOM","ضيف التنسيقات إلى ملف course-card.css الموجود من غير مسح التنسيقات القديمة","لما تلغي الحفظ الكارت يرجع لشكله الأصلي والوصف يحتفظ بحالته"],en:["Give the saved card a green border and the save message the same color","Add a class named is-saved only while the course is saved, and keep the course-card class","Use the existing state, with no new state for the color and no direct editing of the element in the DOM","Add the styles to the existing course-card.css without deleting the old styles","When you unsave, the card returns to its original look and the description keeps its state"],code:[]},{ar:["ضيف زرار Reset Card يرجع الكارت غير محفوظ ويخفي وصفه","الزرار يبقى Disabled لما الكارت يكون أصلا غير محفوظ ووصفه مخفي","خلي إعادة الحالة للكارت اللي ضغطت عليه بس من غير تأثير على باقي الكروت","جرب تحفظ كارتين وتظهر الوصف في واحد وبعدها اعمل Reset لكارت واحد واتأكد إن التاني زي ما هو","متعملش تحديث للصفحة ومتغيرش بيانات الكورس الأصلية"],en:["Add a Reset Card button that makes the card unsaved and hides its description","The button is Disabled when the card is already unsaved and its description is hidden","Reset only the card you clicked, with no effect on the other cards","Try saving two cards and showing the description on one, then Reset one card and check that the other stays as it is","Do not refresh the page and do not change the original course data"],code:[]},{ar:["ضيف Component باسم CourseWelcome تحت إحصائيات الكورسات وفوق الكروت مع الحفاظ على باقي التطبيق","جواه حقل Your Name مربوط ب State عن طريق value و onChange","أثناء الكتابة اعرض Welcome, Osama حسب الاسم المكتوب","لو الحقل فاضي أو فيه مسافات بس اعرض Choose Your Next Course ومتغيرش النص الأصلي داخل الحقل أثناء الكتابة","زرار Clear Name يمسح الاسم ويرجع الرسالة الافتراضية ويكون Disabled لما الحقل فاضي تماما","تغيير الاسم أو مسحه ميغيرش حفظ الكروت ولا وصفها ومش مطلوب بحث أو فلترة في التكليف ده"],en:["Add a component named CourseWelcome under the course stats and above the cards, keeping the rest of the app","Inside it, a Your Name field tied to state with value and onChange","While typing, show Welcome, Osama based on the name typed","If the field is empty or has only spaces, show Choose Your Next Course, and do not change the text inside the field while typing","A Clear Name button clears the name and restores the default message, and it is Disabled when the field is completely empty","Changing or clearing the name must not change the saved cards or their descriptions; no search or filtering is needed in this assignment"],code:[]}],from:33},{slug:"search-course-filters-and-reset",to:45,section:5,tasks:[{ar:["كمل على تطبيق الكورسات من القسم السابق من غير عداد ومن غير تغيير بيانات الكورسات","بدل فلاتر الشرح اعمل اختيار يساعد الطالب يلاقي كورسات طويلة حسب عدد الدروس","الاختيارات تكون Any Length و 20 Or More و 50 Or More و 100 Or More","الكورس اللي عدد دروسه مساوي للحد المطلوب لازم يظهر واللي أقل منه يختفي","اعتبر الكورس اللي مفيهوش عدد دروس كأنه صفر","اختبر الاختيار بحد أكبر من كل الأعداد الموجودة ثم ارجع للاختيار الأول وتأكد إن الكورسات رجعت"],en:["Continue on the courses app from the previous section, without the counter and without changing the course data","Instead of the lesson filters, add a select that helps a student find long courses by lesson count","The options are Any Length, 20 Or More, 50 Or More and 100 Or More","A course whose lesson count equals the limit must show, and one below it hides","Treat a course with no lesson count as zero","Test the select with a limit above every existing count, then go back to the first option and check that the courses return"],code:[]},{ar:["ضيف وسيلة يختار بيها الطالب الكورسات اللي فيها تكليفات أو اللي مفيهاش أو الكل","استخدم خاصية challenges الموجودة فعلا في البيانات ومتضفش خاصية جديدة لكل كورس","القيم الموجودة هي النصوص Yes و No وخد بالك إن الاتنين نصوص غير فارغة","الاختيار الجديد يشتغل مع حد الدروس السابق وميلغهوش","جرب حالة فيها نتائج لكل شرط لوحده لكن مفيش كورس بيحقق الشرطين معا واعرض No Courses Found"],en:["Add a way for the student to pick courses that have challenges, courses that do not, or all","Use the challenges property already in the data and do not add a new property to each course","The values are the strings Yes and No; note that both are non-empty strings","The new choice works together with the lesson limit and does not cancel it","Try a case where each condition has results on its own but no course meets both, and show No Courses Found"],code:[]},{ar:["ضيف حقل ميزانية يخلي الطالب يشوف الكورسات اللي سعرها أقل من أو يساوي المبلغ اللي كتبه","الحقل الفاضي معناه إن مفيش حد أقصى للسعر لكن كتابة صفر معناها الكورسات المجانية فقط","لو كتب رقم سالب تعامل مع الحد كأنه صفر ومتسمحش إن ده يعرض كورسات مدفوعة","فلتر الميزانية يشتغل مع حد الدروس ووجود التكليفات","اختبر كورس سعره مساوي للميزانية ثم ميزانية أقل من سعره وبعدها امسح الحقل","حافظ على Array الأصلية وخلي الإحصائيات مرتبطة بالنتائج"],en:["Add a budget field so the student sees courses priced at or below the amount they typed","An empty field means no price limit, but typing zero means free courses only","If a negative number is typed, treat the limit as zero and do not let it show paid courses","The budget filter works with the lesson limit and the challenges choice","Test a course priced equal to the budget, then a budget below its price, then clear the field","Keep the original array and keep the stats tied to the results"],code:[]},{ar:["اعمل حقل Exclude From Title يخفي الكورسات اللي عنوانها يحتوي على الكلمة المكتوبة","ده استبعاد مش بحث عادي فلو كتبت script الكورسات اللي فيها الكلمة دي هي اللي تختفي","المقارنة متفرقش بين الحروف الكبيرة والصغيرة وتجاهل مسافات بداية ونهاية الكلمة","لو الحقل فاضي أو مسافات بس متخفيش أي كورس بسببه","جرب الاستبعاد مع الفلاتر الثلاثة السابقة واتأكد إن كل الشروط بتشتغل معا"],en:["Add an Exclude From Title field that hides courses whose title contains the typed word","This is exclusion, not normal search: if you type script, the courses that contain that word are the ones that disappear","The comparison ignores upper and lower case and ignores spaces at the start and end of the word","If the field is empty or only spaces, do not hide any course because of it","Try the exclusion together with the three previous filters and check that all conditions work at the same time"],code:[]},{ar:["حول الفلاتر الأربعة للوحة اختيار واحدة تعرض فوق النتائج Showing X Of Y Courses","اعرض كمان Active Filters: N بعدد الفلاتر اللي ليها تأثير فعلي مش عدد الحقول الموجودة","الميزانية صفر تتحسب فلتر فعال والاستبعاد اللي فيه مسافات بس ميتحسبش","ضيف زرار يرجع الفلاتر الأربعة لحالتها الأولى من غير Reload ومن غير مسح اسم المستخدم في CourseWelcome","بعد إعادة الفلاتر المفروض يظهر كل الكورسات وعدد الفلاتر يبقى صفر","متخزنش عدد النتائج أو عدد الفلاتر في State مستقلة ومتغيرش بيانات الكورسات الأصلية"],en:["Turn the four filters into one panel shown above the results with Showing X Of Y Courses","Also show Active Filters: N, counting the filters that actually have an effect, not the number of fields","A budget of zero counts as an active filter, and an exclusion that has only spaces does not","Add a button that returns the four filters to their initial state without a reload and without clearing the name in CourseWelcome","After the reset, all courses should show and the filter count should be zero","Do not store the result count or the filter count in separate state, and do not change the original course data"],code:[]},{ar:["ضيف زرار Practice Plan كاختيار سريع لطالب عاوز كورس فيه 20 درس على الأقل وفيه تكليفات وسعره بحد أقصى 50 وعنوانه مفيهوش intro","لما تضغط عليه القيم الأربع تتغير جوة الحقول نفسها والنتائج والملخص يتحدثوا معا","متعملش Array نتائج مخصوصة للزرار ومتكتبش شروط فلترة ثانية مختلفة عنه","بعد اختيار الخطة الطالب يقدر يغير أي حقل يدويا وباقي القيم تفضل زي ما هي","جرب تضغط الخطة بعد قيم مختلفة ثم Reset ثم اختار الخطة تاني واتأكد إن النتيجة ثابتة","لو بياناتك الحالية مفيهاش كورس مطابق اعرض رسالة عدم وجود نتائج عادي من غير تعديل البيانات لإجبار نتيجة تظهر"],en:["Add a Practice Plan button as a quick choice for a student who wants a course with at least 20 lessons, with challenges, priced at most 50, and whose title does not contain intro","When pressed, the four values change inside the fields themselves, and the results and the summary update together","Do not build a special results array for the button and do not write a second set of filter conditions","After choosing the plan, the student can change any field by hand and the other values stay as they are","Try pressing the plan after different values, then Reset, then choose the plan again, and check that the result is stable","If your current data has no matching course, show the normal no-results message and do not edit the data to force a result"],code:[]}],from:40},{slug:"routing-pages-and-layouts",from:46,to:52,section:6,tasks:[{ar:["كمل على تطبيق الكورسات من آخر تكليف في قسم الفلاتر ونفذ تكليفات القسم ده بالترتيب","استخدم نفس src/data/courses.js من غير تغيير البيانات وكل صفحة تحتاجها تستورد من الملف نفسه","خلي الصفحة الرئيسية تعرض اختيارين Explore Courses و Open Study Plan بدل ما تعرض قائمة الكورسات","انقل الفلاتر الأربعة والنتائج والإحصائيات و CourseWelcome لصفحة /courses وخلي كل الوظائف السابقة شغالة بما فيها Practice Plan و Reset Filters","اعمل صفحة /study-plan فيها ثلاث خطوات للمذاكرة ورابط يرجع لصفحة الكورسات من غير إضافة عداد","خلي التنقل من الروابط وشعار الموقع من غير إعادة تحميل الصفحة ومتكررش Header أو Footer داخل الصفحات","جرب التنقل وزر الرجوع في المتصفح واتأكد إن الكروت والفلاتر مش ظاهرين في الرئيسية أو خطة المذاكرة"],en:["Continue on the courses app from the last assignment in the filters section, and do this section's assignments in order","Use the same src/data/courses.js without changing the data, and every page that needs it imports from the same file","Make the home page show two choices, Explore Courses and Open Study Plan, instead of the courses list","Move the four filters, the results, the stats and CourseWelcome to the /courses page, and keep all earlier features working, including Practice Plan and Reset Filters","Create a /study-plan page with three study steps and a link back to the courses page, without adding a counter","Make navigation work from the links and the site logo without reloading the page, and do not repeat Header or Footer inside the pages","Test navigation and the browser back button, and make sure the cards and filters do not show on the home page or the study plan page"],code:[]},{ar:["اعمل صفحة /courses/free تعرض الكورسات المجانية فقط وصفحة /courses/practice تعرض الكورسات اللي قيمة challenges عندها Yes","خلي منطق عرض العنوان والإحصائيات والكروت ورسالة عدم وجود نتائج في CourseCollection واحد تستخدمه الصفحتين","استورد البيانات من نفس الملف في الصفحتين ومتعملش نسخة جديدة من البيانات ومتغيرش فلاتر صفحة /courses","ضيف رابط للصفحتين في القائمة وخلي إحصائيات كل صفحة محسوبة من الكورسات اللي بتعرضها فقط","مع البيانات الحالية صفحة المجاني تعرض HTML و React وصفحة التكليفات تعرض CSS و JavaScript و React","الحل لازم يتعامل مع نتيجة فاضية ويعرض No Courses Found بدل مكان الكروت من غير خطأ"],en:["Create a /courses/free page that shows only the free courses, and a /courses/practice page that shows the courses whose challenges value is Yes","Keep the logic that shows the title, the stats, the cards and the no results message in one CourseCollection that both pages use","Import the data from the same file in both pages, do not make a new copy of the data, and do not change the filters of the /courses page","Add a link to both pages in the menu, and make each page's stats calculated only from the courses it shows","With the current data the free page shows HTML and React, and the practice page shows CSS, JavaScript and React","The solution must handle an empty result and show No Courses Found instead of the cards, without an error"],code:[]},{ar:["خلي المستخدم يعرف الصفحة اللي واقف فيها من لون رابطها في القائمة من غير استخدام State لحفظ اسم الصفحة","في /courses/free الرابط النشط يكون Free Courses فقط و All Courses ميبقاش نشط معاه","في /courses/practice الرابط النشط يكون Practice Courses فقط وفي الرئيسية يكون Home","جرب التنقل بالماوس وبزر الرجوع وأوصل للروابط بزرار Tab واتأكد إن العنصر اللي واقف عليه واضح","ضيف تنسيق الرابط النشط والفوكس في ملف header.css الحالي من غير مسح باقي تنسيقاته"],en:["Let the user know which page they are on from the color of its link in the menu, without using State to save the page name","On /courses/free only the Free Courses link is active, and All Courses is not active with it","On /courses/practice only Practice Courses is active, and on the home page it is Home","Navigate with the mouse and the back button, and reach the links with the Tab key, and make sure the focused element is clear","Add the active link and focus styles in the existing header.css without deleting its other styles"],code:[]},{ar:["ميز شكل صفحتي المجاني والتكليفات ببوكس له بوردر وعنوان أزرق من غير ما يتغير شكل صفحة كل الكورسات أو خطة المذاكرة","خلي كروت الصفحتين اتنين في الصف وعلى الشاشات بعرض 600px أو أقل خليهم كارت واحد","حط التنسيقات في ملف مستقل يستورده CourseCollection وخلي كل Selector خاص بالبوكس ده","متستخدمش تنسيق عام زي h1 أو section لوحده ومتستخدمش Inline Styles","تنقل للصفحتين وبعدها ارجع لباقي الصفحات واتأكد إن تنسيقاتها الأصلية متغيرتش"],en:["Give the free and practice pages a different look with a box that has a border and a blue title, without changing the look of the all courses page or the study plan page","Show the cards of the two pages two per row, and one card per row on screens 600px wide or less","Put the styles in a separate file imported by CourseCollection, and make every selector specific to this box","Do not use a general style such as h1 or section alone, and do not use inline styles","Navigate to the two pages, then go back to the other pages and check that their original styles did not change"],code:[]},{ar:["لو المستخدم فتح مسار مش موجود اعرض صفحة Page Not Found بدل صفحة فاضية","حط فيها اختيارين يرجعوا للرئيسية أو لكل الكورسات من غير إعادة تحميل الصفحة","جرب /missing و /courses/unknown واتأكد إن الاتنين بيعرضوا نفس صفحة الخطأ","المسارات الصحيحة لازم تفضل تعرض محتواها ومتستخدمش window.location أو if على المسار علشان تختار الصفحة"],en:["If the user opens a path that does not exist, show a Page Not Found page instead of an empty page","Put two options in it that go back to the home page or to all courses without reloading the page","Try /missing and /courses/unknown and check that both show the same error page","Valid paths must keep showing their content, and do not use window.location or an if on the path to choose the page"],code:[]},{ar:["خلي الرئيسية وصفحات الكورسات تستخدم نفس Layout فيه الهيدر الكامل والفوتر","خلي صفحة خطة المذاكرة وصفحة الخطأ تستخدم Layout تاني بسيط فيه شعار ورابط Browse Courses فقط من غير القائمة الرئيسية ومن غير فوتر","استخدم Outlet لعرض محتوى الصفحة داخل كل Layout ومتكررش الهيدر والفوتر جوة ملفات الصفحات","خلي App مسؤول عن تعريف المسارات وتوزيعها على ال Layouts ومتضيفش BrowserRouter جديد جواه","خلي تنسيقات الشكل البسيط في ملف خاص بيه ومتأثرش على شكل صفحات الكورسات","جرب كل المسارات وزر الرجوع واتأكد إن كل صفحة ليها هيدر واحد فقط وإن الفوتر بيظهر في الصفحات المطلوبة فقط","ارجع لصفحة كل الكورسات وجرب Practice Plan و Reset Filters ظهور الفلاتر بحالتها الأولى بعد مغادرة الصفحة والرجوع لها مقبول هنا لأن مش مطلوب حفظ الحالة بين الصفحات"],en:["Make the home page and the courses pages use the same Layout with the full header and the footer","Make the study plan page and the error page use a second, simple Layout with only a logo and a Browse Courses link, without the main menu and without a footer","Use Outlet to show the page content inside each Layout, and do not repeat the header and footer inside the page files","Keep App responsible for defining the routes and distributing them to the Layouts, and do not add a new BrowserRouter inside it","Put the styles of the simple look in its own file, and do not affect the look of the courses pages","Try every path and the back button, and check that each page has only one header and that the footer shows only on the required pages","Go back to the all courses page and try Practice Plan and Reset Filters. The filters showing in their initial state after leaving the page and coming back is acceptable here, because saving the state between pages is not required"],code:[]}]},{slug:"dynamic-routes-and-course-details",from:53,to:56,section:6,tasks:[{ar:["كمل على تطبيق الكورسات من آخر تكليف في قسم Routing, Pages And Layouts ونفذ التكليفات بالترتيب","ضيف رابط View Details في CourseCard يفتح تفاصيل الكورس باستخدام الـ id بتاعه من غير إعادة تحميل الصفحة","خلي الضغط على الرابط يفتح التفاصيل من غير طباعة رسالة الكارت في الـ Console","اعمل مسار واحد /courses/:id جوة LearningLayout واعرض رقم الكورس في صفحة CourseDetails مع رابط Back To Courses","جرب Practice Plan وافتح الكورس الوحيد في النتيجة ولاحظ إن الرابط هو /courses/4 رغم إن الكارت ظاهر في أول القائمة","جرب الرابط من صفحات All Courses و Free Courses و Practice Courses"],en:["Continue on the courses app from the last assignment in Routing, Pages And Layouts, and do this section's assignments in order","Add a View Details link in CourseCard that opens the course details using its id, without reloading the page","Make the link open the details without printing the card message in the Console","Add one route /courses/:id inside LearningLayout and show the course id on the CourseDetails page with a Back To Courses link","Try Practice Plan, open the single course in the result and notice the URL is /courses/4 even though the card is first in the list","Try the link from the All Courses, Free Courses and Practice Courses pages"],code:[]},{ar:["بدل رقم الكورس اعرض بياناته من ملف src/data/courses.js باستخدام الـ id الموجود في الرابط","اعرض اسم الكورس والوصف وعدد الدروس وهل فيه تكليفات ولا لأ وخلي عبارة Special Course تظهر للكورس المميز فقط","اعرض السعر بالجنيه زي 120 EGP ولو الكورس مجاني اعرض Free","جرب /courses/2 وتأكد إنك شايف بيانات كورس CSS وسعره وعدد دروسه","افتح /courses/4 واعرض No Description Available مكان الوصف الناقص من غير تعديل البيانات","خلي تنسيقات التفاصيل في ملف خاص بالصفحة"],en:["Instead of the course id, show its data from src/data/courses.js using the id in the URL","Show the course name, description, lesson count and whether it has assignments, and show Special Course only for the special course","Show the price in pounds like 120 EGP, and Free when the course is free","Try /courses/2 and confirm you see the CSS course data, its price and its lesson count","Open /courses/4 and show No Description Available in place of the missing description, without editing the data","Keep the details styles in a file of their own for the page"],code:[]},{ar:["لو المستخدم فتح /courses/999 أو /courses/abc اعرض عنوان Course Not Found ورسالة تساعده يرجع للقائمة ورابط Back To Courses","خلي الهيدر والفوتر ظاهرين في حالة الكورس غير الموجود","جرب /courses/free و /courses/practice واتأكد إن كل رابط لسه بيفتح القائمة الخاصة بيه","جرب مسار مش موجود زي /unknown واتأكد إنك شايف Page Not Found بنفس التصميم البسيط من القسم السابق"],en:["If the visitor opens /courses/999 or /courses/abc, show a Course Not Found heading, a message that helps them back to the list, and a Back To Courses link","Keep the header and footer visible on the not-found course page","Try /courses/free and /courses/practice and confirm each link still opens its own list","Try a route that does not exist such as /unknown and confirm you see Page Not Found in the same simple layout as the previous section"],code:[]},{ar:["ضيف تحت بيانات الكورس رابط للكورس السابق ورابط للكورس التالي واكتب اسم الكورس مع اتجاه التنقل","اعتمد على ترتيب الكورسات في الملف الأصلي حتى لو المستخدم فتح التفاصيل من قائمة مفلترة","جرب كورس CSS ولاحظ إن السابق هو HTML والتالي هو JavaScript","خلي رابط السابق يختفي في أول كورس ورابط التالي يختفي في آخر كورس","افتح React من صفحة الكورسات المجانية واضغط Previous واتأكد إنك وصلت لكورس JavaScript وإن بيانات الصفحة والرابط اتغيروا مع بعض","جرب زر الرجوع في المتصفح وبعدها رابط Back To Courses"],en:["Under the course data, add a link to the previous course and a link to the next one, with the course name and the direction of travel","Use the order of the courses in the original file even when the visitor opened the details from a filtered list","Try the CSS course and notice the previous is HTML and the next is JavaScript","Hide the previous link on the first course and the next link on the last course","Open React from the free courses page, press Previous and confirm you reach the JavaScript course and that the page and the URL changed together","Try the browser back button and then the Back To Courses link"],code:[]}]}],ng=["introduction-to-the-course","what-you-need-to-know-before-you-start","setting-up-the-development-environment","creating-your-first-react-app","understanding-and-managing-packages","understanding-the-project-structure","introduction-to-jsx","javascript-inside-jsx","start-using-components","separating-components-into-files","props-basics","build-a-page-and-organize-components","create-design-and-discussion","destructuring-props","default-values-for-props","passing-objects-as-props","passing-objects-training","spreading-props","the-children-prop","conditional-rendering","show-and-hide-content","refining-course-cards","separating-course-data","rendering-courses-with-map","understanding-list-keys","filtering-courses","handling-empty-lists","create-stats-component","events-introduction","passing-arguments-to-event-handlers","understanding-the-event-object","event-propagation","what-is-state","create-a-counter-with-usestate","use-state-to-show-and-hide-counter","toggle-course-description-with-state","change-styles-based-on-state","reset-and-limit-counter-with-state","update-text-with-state","search-and-filter-courses-with-state","filter-courses-by-type-and-price","filter-special-courses-with-checkbox","combine-course-filters","reset-all-course-filters","extract-course-filters-component","introduction-to-routing-and-setup","create-pages-and-connect-them-to-routes","move-courses-to-courses-page","organize-page-and-component-styles","highlight-active-navigation-link","create-not-found-page","create-multiple-layouts-with-outlet","dynamic-routes-and-url-params","display-course-details-by-id","handling-course-not-found","navigate-between-courses","understanding-useeffect-and-dependencies","useeffect-hook-training","display-users-from-local-data","fetch-users-from-fake-api","show-loading-state-while-fetching","handle-errors-while-fetching","handle-empty-users-list","create-login-form","validate-login-form","send-login-data-with-post","handle-login-loading-state","display-logged-in-user","persist-login-after-refresh","handle-logout-and-empty-state-data","lift-user-state-to-app","update-navbar-based-on-login-status"],Fc=`[A-Za-z0-9_<>{}()\\[\\]@#$.\\/='"+*&|\\\\-]`,sg=new RegExp(`${Fc}+(?:(?: |: )${Fc}+)*`,"g"),fr={")":"(","]":"[","}":"{",">":"<"},mr={"(":")","[":"]","{":"}","<":">"},gt=(e,t)=>e.split(t).length-1;function rg(e,t){let n=e,s=t;for(;n;){const r=n[n.length-1],o=n[0];if(/[.\-=+*&|\\\s]/.test(r)||mr[r]!==void 0&&gt(n,r)>gt(n,mr[r])||fr[r]!==void 0&&gt(n,r)>gt(n,fr[r])||/['"]/.test(r)&&gt(n,r)%2===1){n=n.slice(0,-1);continue}if(/[.\-=+*&|\\\s]/.test(o)||fr[o]!==void 0&&gt(n,o)>gt(n,fr[o])||mr[o]!==void 0&&gt(n,o)>gt(n,mr[o])||/['"]/.test(o)&&gt(n,o)%2===1){n=n.slice(1),s++;continue}break}return[n,s]}function og(e){const t=new Set,n=[],s={")":"(","]":"[","}":"{"};for(let a=0;a<e.length;a++){const i=e[a];"([{".includes(i)?n.push(a):s[i]&&(n.length&&e[n[n.length-1]]===s[i]?n.pop():t.add(a))}n.forEach(a=>t.add(a));const r=[];let o=0;for(let a=0;a<=e.length;a++)(a===e.length||t.has(a))&&(a>o&&r.push([e.slice(o,a),o]),o=a+1);return r}const ag=String.raw`!?[A-Za-z_][\w.]*(?:\([^()]*\))?`,ig=String.raw`"[^"]*"|'\w*'|\d+|\(\)`,fp=String.raw`===|!==|&&|\|\||=>|>=|<=`,no=`(?:${ag}|${ig})`,lg=new RegExp([String.raw`<\/?[A-Z][\w.]*(?:\s+\w+(?:=\{[^{}]*\})?)*\s*\/?>`,String.raw`(?:[\w./-]+\/)?[\w-]+\.(?:jsx|js|tsx|ts|css|json|html|md)\b`,`${no}(?:\\s*(?:${fp})\\s*${no})+`,String.raw`\buse[A-Z]\w*\b`,String.raw`\b(?:[A-Z][a-z0-9]+){2,}\b`].join("|"),"g"),Ic=e=>new RegExp(`^(?:${no})(?:\\s*(?:${fp})\\s*${no})+$`).test(e)||/^['"]/.test(e)||/^(?:true|false|null|undefined)$/.test(e);function Oc(e,t,n,s){if(!e.includes("و"))return[e];let r=null;return t&&n&&/^\s*\u0648\s*$/.test(e)?r=e.match(/^(\s*)(\u0648)(\s*)$/):t&&(r=e.match(/^(\s*)(\u0648)(\s.*)$/s))||n&&(r=e.match(/^(.*\s)(\u0648)(\s*)$/s)),r?[r[1],c.jsx("span",{className:"waw",children:r[2]},s),r[3]]:[e]}function Hc(e,t,n){if(!n)return[e];const s=[];let r=0,o=0;for(const a of e.matchAll(sg))if(/[A-Za-z]/.test(a[0]))for(const[i,l]of og(a[0])){const[u,d]=rg(i,a.index+l);if(!/[A-Za-z]/.test(u))continue;const h=d;h>r&&s.push(...Oc(e.slice(r,h),o>0,!0,t+"w"+o)),h>0&&/[\u0621-\u064A]/.test(e[h-1])&&s.push(" "),s.push(c.jsx("bdi",{dir:"ltr",className:"lt",children:u},t+o++)),r=h+u.length}return s.push(...Oc(e.slice(r),o>0,!1,t+"wl")),s}function vt({text:e}){const{i18n:t}=Wi(),n=t.language==="ar",s=[],r=[];for(const u of e.matchAll(lg)){const d=u[0].replace(/[.]+$/,"");if(!/[A-Za-z]/.test(d)||d.length<2)continue;const h=r[r.length-1];if(h&&/^\s*$/.test(e.slice(h.i+h.c.length,u.index))){h.c=e.slice(h.i,u.index+d.length);continue}r.push({i:u.index,c:d})}let o=0,a=0;const i=new Set;let l=!1;for(const{i:u,c:d}of r){if(d.length<=16&&!/\s/.test(d)&&!Ic(d)&&!/^</.test(d)&&!/=\{/.test(d)&&i.has(d))continue;i.add(d),u>o&&s.push(...Hc(l?e.slice(o,u).replace(/^[.,;]\s*/,""):e.slice(o,u),a*1e3,n)),l=!1;const f=d.length<=16&&!/\s/.test(d)&&!Ic(d)&&!/^</.test(d)&&!/=\{/.test(d);s.push(c.jsx("code",{dir:"ltr",className:f?"chip":d.length>40?"cx blk":"cx",children:d},"c"+a)),l=!f&&d.length>40,a++,o=u+d.length}return s.push(...Hc(l?e.slice(o).replace(/^[.,;]\s*/,""):e.slice(o),a*1e3+500,n)),c.jsx(c.Fragment,{children:s})}function Dc({open:e,children:t}){return c.jsx("div",{className:"reveal"+(e?" open":""),children:c.jsx("div",{className:"reveal-in",children:t})})}const _e=hp.episodes,fe=hp.sections,Mc=["How React works, what to know first, and how to set up your environment, create your first app and read its structure.","How JSX works, what you can put inside it, and how components fit together.","Passing data into components: props, destructuring, defaults, objects, spreading and children.","Showing the right thing at the right time: conditions, lists with map, keys, filtering and stats.","Handling clicks and other events, passing arguments, the event object and propagation.","Making components remember: useState, counters, toggles, styles from state and live filters.","Moving between pages: why routing, installing React Router, and your first routes, creating pages and linking them with Link, moving the courses into their own page, organizing CSS, highlighting the active link with NavLink, a Not Found page, multiple layouts with Outlet, dynamic routes with the course details page, handling a course that does not exist, and previous/next navigation.","After the render: useEffect, the dependency array, when an effect runs again, and keeping the tab title in step with the page state.","Data from the network: users from a local file, then a fetch request, with the loading, error and empty states and the card layout.","The user session: a login form and its validation, sending the data with POST, the login loading state, showing the logged-in user, keeping the session in localStorage, logging out, and lifting the state to App so the navbar follows it."],Uc=eg,cg=tg,zc="https://elzero.org/courses/reactjs/",ug="https://react.dev/learn",dg={jsx:"JSX",js:"JS",css:"CSS",bash:"SH",json:"JSON"},_c=new Map,$c=e=>{const t=e.lang+"\0"+e.code;let n=_c.get(t);return n===void 0&&(n=Xm(e.code,e.lang),_c.set(t,n)),n},pg=e=>e.split(":").reduce((t,n)=>t*60+Number(n),0),hg=e=>{const t=Math.floor(e/3600),n=Math.floor(e%3600/60),s=e%60;return t?`${t}:${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`:`${n}:${String(s).padStart(2,"0")}`},fg=e=>{const t=e.split(/\.\s/)[0].replace(/\.$/,"");if(t.length<=110)return t;const n=t.slice(0,110);return n.slice(0,n.lastIndexOf(" ")).replace(/[,:;\s]+$/,"")+"…"},mp="react-roadmap:v1",mg=()=>{try{const e=JSON.parse(localStorage.getItem(mp)||"");return{done:Array.isArray(e.done)?e.done:[],section:Number(e.section)||0,mini:!!e.mini}}catch{return{done:[],section:0,mini:!1}}},gr=({cls:e,children:t})=>c.jsxs("svg",{viewBox:"0 0 100 100",className:e,fill:e==="glyph"?"currentColor":void 0,children:[c.jsx("path",{d:Ka}),t]}),gg=()=>c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",children:[c.jsx("circle",{cx:"12",cy:"12",r:"4"}),c.jsx("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})]}),vg=()=>c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinejoin:"round",children:c.jsx("path",{d:"M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"})}),yg=()=>c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[c.jsx("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),c.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]}),wg=()=>c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:c.jsx("path",{d:"M20 6 9 17l-5-5"})}),xg=()=>c.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:c.jsx("path",{d:"M12 2c.7 4.8 2.6 6.9 7.5 7.6-4.9.9-6.8 2.9-7.5 7.7-.7-4.8-2.6-6.8-7.5-7.7C9.4 8.9 11.3 6.8 12 2z"})}),Bc=({d:e,m:t})=>c.jsxs("span",{className:"dur-pill"+(t?" m":""),children:[c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[c.jsx("circle",{cx:"12",cy:"12",r:"9"}),c.jsx("path",{d:"M12 7v5l3 2"})]}),c.jsx("b",{className:"ltr",children:e})]}),gp=()=>c.jsx("svg",{className:"sw-ic",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:c.jsx("path",{d:"M7 4 3.5 7.5 7 11M3.5 7.5H17M17 13l3.5 3.5L17 20M20.5 16.5H7"})});function Wc({lang:e,onChange:t,label:n,cls:s=""}){const r=e==="en"?"English":"العربية",o=e==="en"?"ar":"en";return c.jsxs("button",{type:"button",className:"sw sw-lang "+s,onClick:()=>t(o),"aria-label":`${n}: ${r}`,title:`${n}: ${r}`,children:[c.jsx("span",{className:"sw-badge",children:e==="en"?"EN":"ع"},e),c.jsxs("svg",{className:"sw-globe",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("circle",{cx:"12",cy:"12",r:"9"}),c.jsx("path",{d:"M3 12h18M12 3c2.6 2.7 2.6 15.3 0 18M12 3c-2.6 2.7-2.6 15.3 0 18"})]}),c.jsx("span",{className:"sw-txt",children:r}),c.jsx(gp,{})]})}function Vc({dark:e,onToggle:t,label:n,text:s,cls:r=""}){return c.jsxs("button",{type:"button",className:"sw sw-theme "+r,onClick:t,"aria-label":n,title:n,children:[c.jsx("span",{className:"sw-badge",children:e?c.jsx(vg,{}):c.jsx(gg,{})},String(e)),c.jsx("span",{className:"sw-txt",children:s}),c.jsx(gp,{})]})}function Jc({text:e,cls:t}){const{t:n}=Wi(),[s,r]=H.useState(!1),o=n("copy");return c.jsx("button",{className:t+(s?" ok":""),"aria-label":s?n("copied"):o,title:s?n("copied"):o,onClick:()=>{var a;(a=navigator.clipboard)==null||a.writeText(e).catch(()=>{}),r(!0),setTimeout(()=>r(!1),1400)},children:s?c.jsx(wg,{}):c.jsx(yg,{})})}function Cg(){var Xi;const{t:e,i18n:t}=Wi(),n=t.language==="ar"?"ar":"en",s=n==="ar",r=g=>{g!==n&&(t.changeLanguage(g),pp(g))},[o,a]=H.useState(null);H.useEffect(()=>{s&&!o&&Pc(()=>import("./arContent-BjqMRmAS.js"),[],import.meta.url).then(a)},[s,o]);const[i,l]=H.useState(null),[u,d]=H.useState({}),[h,f]=H.useState(!1);H.useEffect(()=>{Pc(()=>import("./docsData-3__AsiYO.js"),[],import.meta.url).then(g=>l(g.default))},[]);const w=(o==null?void 0:o.arEpisodes)??{},y=(o==null?void 0:o.arMeta)??{sections:[],intros:[]},b=g=>s&&w[g.episode]?{...g,...w[g.episode]}:g,F=g=>s&&y.sections[g]||fe[g].name,v=g=>s?y.intros[g]||Mc[g]||"":Mc[g]||"",p=H.useMemo(mg,[]),[m,x]=H.useState(new Set(p.done)),[C,j]=H.useState(Math.min(Math.max(p.section,0),fe.length-1)),[k,T]=H.useState(p.mini),[I,P]=H.useState(document.documentElement.dataset.theme==="dark"),[ne,ee]=H.useState(!1),[U,ce]=H.useState(null),[Y,ae]=H.useState(null),G=H.useRef(null),N=H.useRef(null),A=H.useRef(null),D=H.useRef(""),_=H.useRef(()=>{}),$=H.useRef(null),[xe,Fe]=H.useState(localStorage.getItem("react-roadmap:autonext")!=="0"),[st,q]=H.useState(null),[he,pt]=H.useState({});H.useEffect(()=>{localStorage.setItem(mp,JSON.stringify({done:[...m],section:C,mini:k}))},[m,C,k]),H.useEffect(()=>{document.documentElement.dataset.theme=I?"dark":"light",localStorage.setItem("react-roadmap:theme",I?"dark":"light")},[I]),H.useEffect(()=>{document.body.classList.toggle("nav-mini",k)},[k]),H.useEffect(()=>{const g=()=>{const L=document.querySelector(".mob-top"),B=window.matchMedia("(max-width:720px)").matches&&L?L.offsetHeight:0;document.documentElement.style.setProperty("--bar",B+"px");const ie=document.documentElement,ue=Math.min(Math.max(window.scrollY/Math.max(ie.scrollHeight-window.innerHeight,1),0),1);L==null||L.style.setProperty("--rp",ue.toFixed(4)),L==null||L.classList.toggle("scrolled",window.scrollY>4)};g(),window.addEventListener("scroll",g,{passive:!0}),window.addEventListener("resize",g);const E=window.setInterval(g,400);return()=>{window.removeEventListener("scroll",g),window.removeEventListener("resize",g),window.clearInterval(E)}},[]),H.useEffect(()=>{var E;const g=new URLSearchParams(location.search);if(g.get("section")&&j(Math.min(Math.max(Number(g.get("section"))-1,0),fe.length-1)),g.get("open")&&q(Number(g.get("open"))),g.get("menu")==="open"&&ee(!0),g.get("watch")&&ae(Number(g.get("watch"))),g.get("codefs")==="open"){const L=(E=Uc[8])==null?void 0:E[0];L&&ce({file:L.file,lang:L.lang,html:$c(L),raw:L.code,ep:8})}g.get("nav")==="mini"&&T(!0),g.get("theme")&&P(g.get("theme")==="dark")},[]),H.useEffect(()=>{const g=E=>{E.key==="Escape"&&(ce(null),ee(!1),ae(null))};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[]);const ht=g=>_e.filter(E=>E.episode>=fe[g].episodeRange[0]&&E.episode<=fe[g].episodeRange[1]),Kn=g=>ht(g).filter(E=>m.has(E.episode)).length,ft=ht(C).map(b),Ji=Kn(C),qn=_e.length,Js=m.size,Ys=Math.round(Js/qn*100),Yi=((Xi=ft.find(g=>!m.has(g.episode)))==null?void 0:Xi.episode)??null,vp=st===-1?null:st!==null&&ft.some(g=>g.episode===st)?st:Yi,yp=ft.reduce((g,E)=>g+pg(E.duration),0),Co=(i==null?void 0:i.extra)??[],wp=Co.reduce((g,E)=>{var L;return g+(((L=i==null?void 0:i.pages[E])==null?void 0:L.challenges.length)||0)},0),bo=g=>x(E=>{const L=new Set(E);return L.has(g)?L.delete(g):L.add(g),L}),So=g=>{j(g),q(null),ee(!1),window.scrollTo({top:0})},Gi=g=>c.jsx("nav",{className:"rail",children:fe.map((E,L)=>{const M=Kn(L),B=ht(L).length,ie=L===C?"on":M===B&&B>0?"done":"";return c.jsxs("a",{href:"#",className:ie,title:F(L),"aria-current":L===C?"page":void 0,onClick:ue=>{ue.preventDefault(),So(L)},children:[c.jsx(gr,{cls:"glyph"}),g==="side"?c.jsxs(c.Fragment,{children:[c.jsx("span",{className:"nm",children:F(L)}),c.jsxs("span",{className:"pr",children:[c.jsx("span",{className:"pc",children:c.jsxs("bdi",{className:"ltr",children:[M,"/",B]})}),c.jsx("span",{className:"pt",children:c.jsx("i",{style:{width:`${M/B*100}%`}})})]})]}):c.jsxs(c.Fragment,{children:[F(L),c.jsx("span",{className:"ct",children:c.jsxs("bdi",{className:"ltr",children:[M,"/",B]})})]})]},E.name)})}),rt=U,Ki=rt?Zm(rt.html):[],Gs=(g,E,L)=>{const M=$c(g);return c.jsxs("div",{className:"code",children:[c.jsxs("div",{className:"code-h",children:[c.jsx("span",{children:g.file}),c.jsxs("span",{className:"code-acts",children:[c.jsx("button",{className:"fs-open","aria-label":e("fullscreen"),title:e("fullscreen"),onClick:()=>ce({file:g.file,lang:g.lang,html:M,raw:g.code,ep:E}),children:c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:c.jsx("path",{d:"M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"})})}),c.jsx(Jc,{cls:"copy",text:g.code})]})]}),c.jsx("pre",{dangerouslySetInnerHTML:{__html:M}})]},L)},xp=(g,E)=>{const L=E+"#"+g.n,M=!!u[L],B=!!u[L+":q"];return c.jsxs("div",{className:"task ch-task",children:[c.jsxs("div",{className:"task-h",children:[c.jsx("span",{className:"tn",children:String(g.n).padStart(2,"0")}),c.jsx("span",{className:"tt ch-t",dir:"ltr",children:g.title})]}),c.jsx("div",{className:"chq",dir:"ltr",dangerouslySetInnerHTML:{__html:g.prompt}}),c.jsxs("div",{className:"ch-acts",children:[g.files.length>0&&c.jsx("button",{type:"button",className:"ans-btn"+(B?" on":""),"aria-expanded":B,onClick:()=>d({...u,[L+":q"]:!B}),children:B?e("hideCode"):e("startCode")+" · "+g.files.length}),c.jsx("button",{type:"button",className:"ans-btn"+(M?" on":""),"aria-expanded":M,onClick:()=>d({...u,[L]:!M}),children:e(M?"hideAnswer":"showAnswer")})]}),c.jsx(Dc,{open:B,children:c.jsx("div",{className:"ans-body qcode",children:g.files.map((ie,ue)=>Gs(ie,null,L+":q"+ue))})}),g.hint?c.jsxs("div",{className:"chint",children:[c.jsxs("span",{className:"chl",children:[c.jsxs("svg",{className:"chmark chbulb",viewBox:"0 0 17 23","aria-hidden":"true",children:[c.jsx("circle",{cx:"8.5",cy:"8",r:"6.2"}),c.jsx("path",{d:"M6.35 13.9v2.3M10.65 13.9v2.3"}),c.jsx("path",{d:"M6.1 17.6h4.8M6.45 20h4.1"}),c.jsx("path",{d:"M6.5 9.7a2 2 0 0 1 4 0"})]}),e("hintLabel")]}),c.jsx("div",{className:"chh",dir:"ltr",dangerouslySetInnerHTML:{__html:g.hint}})]}):null,c.jsx(Dc,{open:M,children:c.jsxs("div",{className:"ans-body",children:[c.jsx("div",{className:"dpage",style:{marginBottom:2},children:e("answerLabel")}),g.answer.trim()?c.jsx("div",{className:"chq",dir:"ltr",dangerouslySetInnerHTML:{__html:g.answer}}):null,g.answerFiles.map((ie,ue)=>Gs(ie,null,L+":a"+ue))]})})]},L)},qi=g=>{const E=g.map(L=>i==null?void 0:i.pages[L]).filter(L=>!!L&&L.challenges.length>0);return c.jsx("div",{className:"assign",children:E.map(L=>c.jsxs("div",{className:"chgroup",children:[c.jsxs("div",{children:[c.jsx("div",{className:"dpage",dir:"ltr",children:L.title}),c.jsx("div",{className:"chlist",children:L.challenges.map(M=>xp(M,L.url))})]}),c.jsx("a",{className:"src-link",href:L.url,target:"_blank",rel:"noopener noreferrer",children:e("docsCredit")})]},L.url))})},bt=Y!==null?b(_e.find(g=>g.episode===Y)):null;H.useEffect(()=>{if(Y===null)return;const g=document.activeElement,E=requestAnimationFrame(()=>{var L;return(L=G.current)==null?void 0:L.focus()});return document.documentElement.style.overflow="hidden",()=>{var L;cancelAnimationFrame(E),document.documentElement.style.overflow="",(L=g==null?void 0:g.focus)==null||L.call(g)}},[Y]);const vn=Y!==null?_e.findIndex(g=>g.episode===Y):-1,ko=vn>0?_e[vn-1]:null,Qn=vn>=0&&vn<_e.length-1?_e[vn+1]:null;_.current=()=>{Y!==null&&x(g=>g.has(Y)?g:new Set(g).add(Y)),xe&&Qn&&ae(Qn.episode)},H.useEffect(()=>{localStorage.setItem("react-roadmap:autonext",xe?"1":"0")},[xe]);const Qi=Y!==null;return H.useEffect(()=>{var ue;if(!Qi||!N.current)return;const g=N.current,E=((ue=_e.find(K=>K.episode===Y))==null?void 0:ue.videoId)||"";D.current=E;let L=!1;const M=window,B=()=>{g.innerHTML="";const K=document.createElement("iframe");K.src=`https://www.youtube-nocookie.com/embed/${D.current}?autoplay=1&rel=0&modestbranding=1&playsinline=1`,K.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",K.allowFullscreen=!0,K.title="Video",g.appendChild(K)},ie=()=>{if(L)return;const K=document.createElement("div");g.innerHTML="",g.appendChild(K),A.current=new M.YT.Player(K,{host:"https://www.youtube-nocookie.com",videoId:E,playerVars:{autoplay:1,rel:0,modestbranding:1,playsinline:1},events:{onStateChange:Ke=>{Ke.data===0&&_.current()}}})};if(M.YT&&M.YT.Player)ie();else{const K=M.onYouTubeIframeAPIReady;if(M.onYouTubeIframeAPIReady=()=>{K==null||K(),ie()},!document.getElementById("yt-api")){const Ke=document.createElement("script");Ke.id="yt-api",Ke.src="https://www.youtube.com/iframe_api",Ke.onerror=B,document.head.appendChild(Ke)}}return()=>{var K,Ke;L=!0;try{(Ke=(K=A.current)==null?void 0:K.destroy)==null||Ke.call(K)}catch{}A.current=null,g.innerHTML=""}},[Qi]),H.useEffect(()=>{var L,M,B,ie;if(Y===null)return;const g=((L=_e.find(ue=>ue.episode===Y))==null?void 0:L.videoId)||"";if(g&&g!==D.current)if(D.current=g,(M=A.current)!=null&&M.loadVideoById)A.current.loadVideoById(g);else{const ue=(B=N.current)==null?void 0:B.querySelector("iframe");ue&&(ue.src=`https://www.youtube-nocookie.com/embed/${g}?autoplay=1&rel=0&modestbranding=1&playsinline=1`)}const E=(ie=$.current)==null?void 0:ie.querySelector(".pl-item.now");if(E&&$.current){const ue=$.current;ue.scrollTo({top:E.offsetTop-ue.clientHeight/2+E.offsetHeight/2,behavior:"smooth"})}},[Y]),c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"app",children:[c.jsxs("aside",{className:"side",children:[c.jsxs("div",{className:"brand",children:[c.jsx("span",{className:"mark",children:"<R>"}),c.jsxs("span",{className:"bt",children:["React Roadmap",c.jsx("small",{children:e("tagline",{n:qn})})]})]}),c.jsxs("div",{className:"micro",children:[c.jsx("span",{children:e("sections",{n:fe.length})}),c.jsx("button",{className:"nav-toggle","aria-label":e(k?"expand":"collapse"),onClick:()=>T(!k),children:c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[c.jsx("rect",{className:"tg-fill",x:"3",y:"4",width:"7",height:"16",rx:"2",fill:"currentColor",fillOpacity:".16",stroke:"none"}),c.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"3.5"}),c.jsx("path",{d:"M10 4v16"}),c.jsx("path",{className:"tg-arrow",d:"m17.5 8.5-3.5 3.5 3.5 3.5"})]})})]}),Gi("side"),c.jsxs("div",{className:"side-sw",children:[c.jsx(Wc,{lang:n,onChange:r,label:e("langLabel")}),c.jsx(Vc,{dark:I,onToggle:()=>P(!I),label:e("toggleTheme"),text:e(I?"dark":"light")})]}),c.jsxs("div",{className:"side-card",children:[c.jsxs("div",{className:"sc-top",children:[c.jsx("span",{children:e("courseProgress")}),c.jsxs("b",{className:"ltr",children:[Ys,"%"]})]}),c.jsxs("div",{className:"sc-num ltr",children:[c.jsx("em",{children:Js}),c.jsxs("i",{children:["/ ",qn]})]}),c.jsx("div",{className:"tally ltr","aria-hidden":"true",children:fe.map((g,E)=>c.jsx("span",{className:"tg",style:{flex:g.episodeRange[1]-g.episodeRange[0]+1},children:_e.filter(L=>L.episode>=g.episodeRange[0]&&L.episode<=g.episodeRange[1]).map(L=>c.jsx("u",{className:m.has(L.episode)?"on":""},L.episode))},E))}),c.jsx("small",{children:e("lessonsOf",{done:Js,total:qn})})]})]}),c.jsxs("div",{className:"mob-top",children:[c.jsxs("header",{className:"mob-nav",children:[c.jsx("button",{className:"icon-btn","aria-label":e("openMenu"),onClick:()=>ee(!0),children:c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",children:c.jsx("path",{d:"M4 7h16M4 12h16M4 17h10"})})}),c.jsxs("div",{className:"brand",children:[c.jsx("span",{className:"mark",style:{width:22,height:22,fontSize:11},children:"<R>"})," ","React Roadmap"]}),c.jsxs("div",{className:"mob-r",children:[c.jsx(Wc,{lang:n,onChange:r,label:e("langLabel"),cls:"m"}),c.jsx(Vc,{dark:I,onToggle:()=>P(!I),label:e("toggleTheme"),text:e(I?"dark":"light"),cls:"m"})]})]}),c.jsx("div",{className:"mob-progress",children:c.jsx("i",{style:{width:`${Ys}%`}})})]}),c.jsxs("main",{className:"main",children:[c.jsx("div",{className:"top",children:c.jsx("div",{className:"crumb",children:e("roadmapSec",{n:C+1})})}),c.jsx("div",{className:"counter",children:e("counter",{n:C+1,d:Ji,t:ft.length})}),c.jsxs("div",{className:"sec-head",children:[c.jsxs("div",{className:"txt",children:[c.jsxs("h1",{children:[c.jsx("span",{className:"sq"}),c.jsx(vt,{text:F(C)})]}),c.jsxs("p",{className:"sub",children:[fe[C].episodeRange[0]===fe[C].episodeRange[1]?e("lessonOneRange",{a:fe[C].episodeRange[0]}):e("lessonsRange",{a:fe[C].episodeRange[0],b:fe[C].episodeRange[1]})," ",c.jsx(vt,{text:v(C)})]}),c.jsxs("div",{className:"meta-line",children:[c.jsxs("span",{children:[c.jsx("b",{children:ft.length})," ",ft.length===1?e("lessonOne"):e("lessons")]}),c.jsxs("span",{children:[c.jsx("b",{className:"ltr",children:hg(yp)})," ",e("total")]}),c.jsxs("span",{children:[c.jsx("b",{children:Ji})," ",e("completed")]})]})]}),c.jsxs("svg",{className:"illus",viewBox:"0 0 120 96","aria-hidden":"true",children:[c.jsx("path",{className:"ln",d:"M60 22v14M60 36c0 10-26 8-26 20M60 36v24M60 36c0 10 26 8 26 20"}),c.jsx("rect",{className:"nd",x:"46",y:"6",width:"28",height:"16",rx:"5"}),c.jsx("rect",{className:"nd ol",x:"12",y:"56",width:"26",height:"15",rx:"5"}),c.jsx("rect",{className:"nd",x:"47",y:"60",width:"26",height:"15",rx:"5"}),c.jsx("rect",{className:"nd",x:"82",y:"56",width:"26",height:"15",rx:"5"}),c.jsx("circle",{className:"ndp pulse",cx:"60",cy:"14",r:"3"}),c.jsx("circle",{className:"ndp pulse",cx:"25",cy:"63.5",r:"2.4",style:{animationDelay:".6s"}}),c.jsx("circle",{className:"ndp pulse",cx:"95",cy:"63.5",r:"2.4",style:{animationDelay:"1.2s"}})]})]}),c.jsxs("div",{className:"path",id:"path",children:[ft.map(g=>{var Ke,Zi;const E=m.has(g.episode),L=g.episode===Yi,M=vp===g.episode,B=Uc[String(g.episode)],ie=cg.find(W=>W.to===g.episode),ue=E?c.jsxs("span",{className:"status done",children:[c.jsx("i",{}),e("statusDone")]}):L?c.jsxs("span",{className:"status cur",children:[c.jsx("i",{}),e("statusCur")]}):null,K=[{id:"topics",label:e("topics"),body:c.jsx("ul",{children:g.topics.map(W=>c.jsxs("li",{children:[c.jsxs("b",{children:[c.jsx(vt,{text:W.title}),"."]})," ",c.jsx(vt,{text:W.detail})]},W.title))})}];if(i){const W=i.episodes[String(g.episode)]||[],ze=W.map(ve=>i.pages[ve]).filter(Boolean),qe=ze.reduce((ve,Cp)=>ve+Cp.challenges.length,0);K.push({id:"docs",label:e("docsTab"),body:c.jsxs("div",{className:"docs",children:[ze.map(ve=>c.jsxs("a",{className:"dlink",href:ve.url,target:"_blank",rel:"noopener noreferrer",children:[c.jsx("span",{className:"dt",dir:"ltr",children:ve.title}),c.jsxs("span",{className:"dm",children:[c.jsx("span",{dir:"ltr",children:ve.chapter})," · ",ve.challenges.length===1?e("docsChOne"):e("docsCh",{n:ve.challenges.length})]})]},ve.url)),!ze.length&&c.jsx("p",{className:"dnote",children:e("docsNone")}),c.jsx("a",{className:"src-link",href:ug,target:"_blank",rel:"noopener noreferrer",children:e("docsCredit")})]})}),qe>0&&K.push({id:"practice",label:e("practiceTab")+" · "+qe,body:qi(W)})}return B!=null&&B.length&&K.push({id:"code",label:e("lessonCode"),body:c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"code-list",children:B.map((W,ze)=>Gs(W,g.episode,g.episode+":"+ze))}),c.jsx("a",{className:"src-link",href:zc+ng[g.episode-1],target:"_blank",rel:"noopener noreferrer",children:e("source")})]})}),(Ke=g.instructorExamples)!=null&&Ke.length&&K.push({id:"ex",label:e("examples"),body:c.jsx("ul",{children:g.instructorExamples.map(W=>c.jsx("li",{children:c.jsx(vt,{text:W})},W))})}),(Zi=g.projectSteps)!=null&&Zi.length&&K.push({id:"steps",label:e("steps"),body:c.jsx("ol",{children:g.projectSteps.map(W=>c.jsx("li",{children:c.jsx(vt,{text:W})},W))})}),ie&&K.push({id:"assign",label:e("assignments",{a:ie.from,b:ie.to}),body:c.jsxs("div",{className:"assign",children:[ie.tasks.map((W,ze)=>c.jsxs("div",{className:"task",children:[c.jsxs("div",{className:"task-h",children:[c.jsx("span",{className:"tn",children:String(ze+1).padStart(2,"0")}),c.jsx("span",{className:"tt",children:e("assignmentLabel")})]}),c.jsx("ul",{children:(s?W.ar:W.en).map((qe,ve)=>c.jsx("li",{children:c.jsx(vt,{text:qe})},ve))}),W.code.map((qe,ve)=>Gs(qe,g.episode,g.episode+":a"+ze+":"+ve))]},ze)),c.jsx("a",{className:"src-link",href:zc+"assignments/"+ie.slug,target:"_blank",rel:"noopener noreferrer",children:e("source")})]})}),c.jsxs("div",{style:{display:"contents"},children:[c.jsxs("div",{className:"step"+(M?" sel":"")+(E?" isdone":""),children:[c.jsx("span",{className:"node",children:c.jsx("span",{className:"mask",children:E?c.jsx(gr,{cls:"clv-done",children:c.jsx("path",{className:"clv-tick",d:"M36 51 l10 10 l19 -21"})}):L?c.jsx(gr,{cls:"clv-cur",children:c.jsx("circle",{className:"clv-cut",cx:"50",cy:"50",r:"11"})}):c.jsx(gr,{cls:"clv-next"})})}),c.jsxs("div",{className:"lrow","aria-current":M?"true":void 0,onClick:()=>q(M?-1:g.episode),role:"button",tabIndex:0,"aria-expanded":M,onKeyDown:W=>{(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),q(M?-1:g.episode))},children:[c.jsx("button",{className:"chk"+(E?" on":""),"aria-label":E?e("unmarkAria",{n:g.episode}):e("markAria",{n:g.episode}),"aria-pressed":E,onClick:W=>{W.stopPropagation(),bo(g.episode)},children:c.jsx(xg,{})}),c.jsxs("div",{className:"lmain",children:[c.jsxs("div",{className:"ltitle",children:[c.jsx("span",{className:"num",children:String(g.episode).padStart(2,"0")}),c.jsx(vt,{text:g.title}),M&&c.jsx("span",{className:"selmark",children:e("statusSel")})]}),c.jsx("div",{className:"lsum",children:c.jsx(vt,{text:fg(g.summary)})}),c.jsxs("div",{className:"mmeta",children:[c.jsx(Bc,{d:g.duration,m:!0}),ue]})]}),c.jsxs("div",{className:"lright",children:[c.jsx(Bc,{d:g.duration}),ue]})]})]}),M&&c.jsx("div",{className:"open",children:c.jsxs("div",{className:"open-clip",children:[c.jsx("div",{className:"open-grid",children:c.jsxs("div",{children:[c.jsx("p",{className:"lsum",style:{whiteSpace:"normal",margin:"0 0 12px"},children:c.jsx(vt,{text:g.summary})}),K.map(W=>{const ze=g.episode+W.id,qe=he[ze]??(W.id==="topics"||W.id==="code");return c.jsxs("div",{className:"acc",children:[c.jsxs("div",{className:"acc-h",role:"button",tabIndex:0,"aria-expanded":qe,onClick:()=>pt({...he,[ze]:!qe}),onKeyDown:ve=>{(ve.key==="Enter"||ve.key===" ")&&(ve.preventDefault(),pt({...he,[ze]:!qe}))},children:[c.jsx("span",{children:W.label}),c.jsx("span",{className:"pm",children:qe?"−":"+"})]}),qe&&c.jsx("div",{className:"acc-b",children:W.body})]},W.id)})]})}),c.jsxs("div",{className:"actions",children:[c.jsxs("button",{type:"button",className:"watch","aria-haspopup":"dialog",onClick:()=>ae(g.episode),children:[c.jsxs("svg",{className:"ytlogo",viewBox:"0 0 28 20","aria-hidden":"true",children:[c.jsx("rect",{width:"28",height:"20",rx:"5.5",fill:"#f00"}),c.jsx("path",{d:"M11 5.8v8.4L18.4 10z",fill:"#fff"})]}),c.jsx("span",{className:"wtxt",children:e("watch")}),c.jsx("span",{className:"wdur",children:g.duration})]}),c.jsxs("button",{className:"check"+(E?" on":""),"aria-pressed":E,onClick:()=>bo(g.episode),children:[c.jsx("span",{className:"cnode",children:c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round",children:c.jsx("path",{d:"m5 12.5 4.5 4.5L19 7.5"})})}),c.jsx("span",{className:"ctxt",children:e(E?"markUndone":"markDone")})]})]})]})})]},g.episode)}),C===fe.length-1&&Co.length>0&&c.jsxs("div",{className:"xp",children:[c.jsxs("div",{className:"xp-h",role:"button",tabIndex:0,"aria-expanded":h,onClick:()=>f(!h),onKeyDown:g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),f(!h))},children:[c.jsx("span",{className:"xp-t",children:e("extraTitle")}),c.jsx("span",{className:"xp-c",children:e("extraCount",{n:wp})}),c.jsx("span",{className:"pm",children:h?"−":"+"})]}),c.jsx("p",{className:"xp-sub",children:e("extraSub")}),h&&c.jsx("div",{className:"xp-b",children:Co.map(g=>{const E=i==null?void 0:i.pages[g];if(!E)return null;const L="x:"+g,M=he[L]??!1;return c.jsxs("div",{className:"acc",children:[c.jsxs("div",{className:"acc-h",role:"button",tabIndex:0,"aria-expanded":M,onClick:()=>pt({...he,[L]:!M}),onKeyDown:B=>{(B.key==="Enter"||B.key===" ")&&(B.preventDefault(),pt({...he,[L]:!M}))},children:[c.jsxs("span",{children:[c.jsx("span",{dir:"ltr",children:E.title})," ",c.jsx("i",{className:"xp-n",children:E.challenges.length})]}),c.jsx("span",{className:"pm",children:M?"−":"+"})]}),M&&c.jsx("div",{className:"acc-b",children:qi([g])})]},g)})})]})]}),c.jsxs("div",{className:"next",children:[C>0?c.jsxs("a",{className:"nl",href:"#",onClick:g=>{g.preventDefault(),So(C-1)},children:[c.jsx("svg",{className:"flip",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",children:c.jsx("path",{d:"m15 18-6-6 6-6"})}),c.jsxs("span",{children:[F(C-1),c.jsx("small",{children:e("prev")})]})]}):c.jsx("span",{}),C<fe.length-1?c.jsxs("a",{className:"nl",href:"#",onClick:g=>{g.preventDefault(),So(C+1)},children:[c.jsxs("span",{className:"nx",children:[F(C+1),c.jsx("small",{children:e("next")})]}),c.jsx("svg",{className:"flip",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",children:c.jsx("path",{d:"m9 18 6-6-6-6"})})]}):c.jsx("span",{})]})]})]}),c.jsx("div",{className:"sheet-backdrop"+(ne?" open":""),onClick:()=>ee(!1),style:ne?{display:"block"}:void 0}),c.jsxs("div",{className:"sheet"+(ne?" open":""),role:"dialog","aria-label":"Sections",children:[c.jsx("div",{className:"handle"}),c.jsxs("div",{className:"s-head",children:[c.jsxs("div",{className:"brand",children:[c.jsx("span",{className:"mark",style:{width:22,height:22,fontSize:11},children:"<R>"})," ","React Roadmap"]}),c.jsx("div",{className:"micro",style:{padding:0},children:e("sections",{n:fe.length})})]}),Gi("sheet"),c.jsxs("div",{className:"foot",children:[c.jsx("small",{children:e("courseProgress")}),c.jsx("div",{className:"pbar",children:c.jsx("i",{style:{width:`${Ys}%`}})}),c.jsx("small",{children:e("lessonsOfPct",{done:Js,total:qn,pct:Ys})})]})]}),c.jsxs("div",{className:"code-fs"+(rt?" open":""),role:"dialog","aria-label":"Code full screen",children:[c.jsxs("div",{className:"cf-h",children:[c.jsxs("span",{className:"cf-file",children:[c.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),c.jsx("path",{d:"M14 2v6h6"}),c.jsx("path",{d:"m10 13-2 2 2 2"}),c.jsx("path",{d:"m14 17 2-2-2-2"})]}),c.jsx("span",{className:"cf-name",children:rt==null?void 0:rt.file}),c.jsx("span",{className:"cf-badge",children:dg[(rt==null?void 0:rt.lang)??""]??"JSX"})]}),c.jsxs("span",{className:"cf-acts",children:[rt&&c.jsx(Jc,{cls:"cf-copy",text:rt.raw}),c.jsx("button",{className:"cf-close","aria-label":e("closeFs"),title:e("closeFs"),onClick:()=>ce(null),children:c.jsxs("svg",{viewBox:"0 0 100 100",children:[c.jsx("path",{className:"clv-bg",d:Ka}),c.jsx("path",{className:"clv-x",d:"M35 35 L65 65 M65 35 L35 65"})]})})]})]}),c.jsx("div",{className:"cf-body",children:c.jsx("pre",{children:Ki.map((g,E)=>c.jsx("span",{className:"l",dangerouslySetInnerHTML:{__html:g||" "}},E))})}),c.jsxs("div",{className:"cf-f",children:[c.jsxs("span",{className:"cf-crumb",children:[c.jsx("svg",{viewBox:"0 0 100 100",children:c.jsx("path",{d:Ka})}),U?U.ep?e("lessonLine",{n:String(U.ep).padStart(2,"0"),title:b(_e[U.ep-1]).title}):e("docsTab"):""]}),c.jsx("span",{children:e("linesN",{n:Ki.length})})]})]}),bt&&c.jsx("div",{className:"player",role:"dialog","aria-modal":"true","aria-label":bt.title,onClick:()=>ae(null),onKeyDown:g=>{if(g.key!=="Tab")return;const E=g.currentTarget.querySelectorAll("button, iframe");if(!E.length)return;const L=E[0],M=E[E.length-1],B=document.activeElement;g.shiftKey&&(B===L||!g.currentTarget.contains(B))?(M.focus(),g.preventDefault()):!g.shiftKey&&B===M&&(L.focus(),g.preventDefault())},children:c.jsxs("div",{className:"player-box",onClick:g=>g.stopPropagation(),children:[c.jsx("button",{ref:G,type:"button",className:"player-x","aria-label":e("closePlayer"),title:e("closePlayer"),onClick:()=>ae(null),children:c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round","aria-hidden":"true",children:c.jsx("path",{d:"M6 6l12 12M18 6 6 18"})})}),c.jsxs("div",{className:"pl-main",children:[c.jsx("div",{className:"player-frame",ref:N}),c.jsxs("div",{className:"pl-now",children:[c.jsxs("div",{className:"pl-now-t",children:[c.jsx("span",{className:"pl-now-n",children:String(bt.episode).padStart(2,"0")}),c.jsx("span",{className:"pl-now-title",children:bt.title})]}),c.jsxs("div",{className:"pl-ctrl",children:[c.jsx("button",{type:"button",className:"pl-btn",disabled:!ko,"aria-label":e("prevLesson"),title:e("prevLesson"),onClick:()=>ko&&ae(ko.episode),children:c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:c.jsx("path",{d:"M7 5v14M19 6v12l-9-6z"})})}),c.jsx("button",{type:"button",className:"pl-btn",disabled:!Qn,"aria-label":e("nextLesson"),title:e("nextLesson"),onClick:()=>Qn&&ae(Qn.episode),children:c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:c.jsx("path",{d:"M17 5v14M5 6v12l9-6z"})})}),c.jsxs("button",{type:"button",className:"pl-auto"+(xe?" on":""),role:"switch","aria-checked":xe,onClick:()=>Fe(!xe),children:[c.jsx("span",{className:"pl-sw","aria-hidden":"true"}),c.jsx("span",{className:"l-full",children:e("autoNext")}),c.jsx("span",{className:"l-short",children:e("autoShort")})]}),c.jsxs("button",{type:"button",className:"pl-done"+(m.has(bt.episode)?" on":""),"aria-pressed":m.has(bt.episode),onClick:()=>bo(bt.episode),children:[c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:c.jsx("path",{d:"m5 12.5 4.5 4.5L19 7.5"})}),c.jsx("span",{className:"l-full",children:m.has(bt.episode)?e("markUndone"):e("markDone")}),c.jsx("span",{className:"l-short",children:m.has(bt.episode)?e("doneShort"):e("completeShort")})]})]})]})]}),c.jsxs("aside",{className:"pl-side","aria-label":e("playlist"),children:[c.jsxs("div",{className:"pl-head",children:[c.jsx("span",{className:"pl-head-t",children:e("playlist")}),c.jsxs("span",{className:"pl-head-c",children:[vn+1," / ",_e.length]})]}),c.jsx("div",{className:"pl-list",ref:$,children:_e.map((g,E)=>{const L=b(g),M=fe.findIndex(ie=>g.episode>=ie.episodeRange[0]&&g.episode<=ie.episodeRange[1]),B=M>=0&&fe[M].episodeRange[0]===g.episode;return c.jsxs("div",{children:[B&&c.jsx("div",{className:"pl-sec",children:F(M)}),c.jsxs("button",{type:"button",className:"pl-item"+(g.episode===Y?" now":"")+(m.has(g.episode)?" done":""),"aria-current":g.episode===Y?"true":void 0,onClick:()=>ae(g.episode),children:[c.jsx("span",{className:"pl-i-n",children:g.episode===Y?c.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:c.jsx("path",{d:"M8 5.5v13l11-6.5z"})}):m.has(g.episode)?c.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:c.jsx("path",{d:"m5 12.5 4.5 4.5L19 7.5"})}):String(E+1).padStart(2,"0")}),c.jsx("span",{className:"pl-i-t",children:L.title}),c.jsx("span",{className:"pl-i-d",children:g.duration})]})]},g.episode)})})]})]})})]})}op(document.getElementById("root")).render(c.jsx(Mp.StrictMode,{children:c.jsx(Cg,{})}));
