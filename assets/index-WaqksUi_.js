(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(s){if(s.ep)return;s.ep=!0;const o=n(s);fetch(s.href,o)}})();function Yd(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Ec={exports:{}},Xs={},Lc={exports:{}},M={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ir=Symbol.for("react.element"),Zd=Symbol.for("react.portal"),qd=Symbol.for("react.fragment"),ep=Symbol.for("react.strict_mode"),tp=Symbol.for("react.profiler"),np=Symbol.for("react.provider"),rp=Symbol.for("react.context"),sp=Symbol.for("react.forward_ref"),op=Symbol.for("react.suspense"),ip=Symbol.for("react.memo"),ap=Symbol.for("react.lazy"),Da=Symbol.iterator;function lp(e){return e===null||typeof e!="object"?null:(e=Da&&e[Da]||e["@@iterator"],typeof e=="function"?e:null)}var Rc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Pc=Object.assign,Ac={};function Hn(e,t,n){this.props=e,this.context=t,this.refs=Ac,this.updater=n||Rc}Hn.prototype.isReactComponent={};Hn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Hn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Tc(){}Tc.prototype=Hn.prototype;function Mi(e,t,n){this.props=e,this.context=t,this.refs=Ac,this.updater=n||Rc}var Hi=Mi.prototype=new Tc;Hi.constructor=Mi;Pc(Hi,Hn.prototype);Hi.isPureReactComponent=!0;var Ma=Array.isArray,Fc=Object.prototype.hasOwnProperty,_i={current:null},Ic={key:!0,ref:!0,__self:!0,__source:!0};function Oc(e,t,n){var r,s={},o=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(o=""+t.key),t)Fc.call(t,r)&&!Ic.hasOwnProperty(r)&&(s[r]=t[r]);var a=arguments.length-2;if(a===1)s.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];s.children=l}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)s[r]===void 0&&(s[r]=a[r]);return{$$typeof:Ir,type:e,key:o,ref:i,props:s,_owner:_i.current}}function cp(e,t){return{$$typeof:Ir,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function $i(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ir}function up(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Ha=/\/+/g;function ho(e,t){return typeof e=="object"&&e!==null&&e.key!=null?up(""+e.key):t.toString(36)}function cs(e,t,n,r,s){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Ir:case Zd:i=!0}}if(i)return i=e,s=s(i),e=r===""?"."+ho(i,0):r,Ma(s)?(n="",e!=null&&(n=e.replace(Ha,"$&/")+"/"),cs(s,t,n,"",function(c){return c})):s!=null&&($i(s)&&(s=cp(s,n+(!s.key||i&&i.key===s.key?"":(""+s.key).replace(Ha,"$&/")+"/")+e)),t.push(s)),1;if(i=0,r=r===""?".":r+":",Ma(e))for(var a=0;a<e.length;a++){o=e[a];var l=r+ho(o,a);i+=cs(o,t,n,l,s)}else if(l=lp(e),typeof l=="function")for(e=l.call(e),a=0;!(o=e.next()).done;)o=o.value,l=r+ho(o,a++),i+=cs(o,t,n,l,s);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function _r(e,t,n){if(e==null)return e;var r=[],s=0;return cs(e,r,"","",function(o){return t.call(n,o,s++)}),r}function dp(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var je={current:null},us={transition:null},pp={ReactCurrentDispatcher:je,ReactCurrentBatchConfig:us,ReactCurrentOwner:_i};function zc(){throw Error("act(...) is not supported in production builds of React.")}M.Children={map:_r,forEach:function(e,t,n){_r(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return _r(e,function(){t++}),t},toArray:function(e){return _r(e,function(t){return t})||[]},only:function(e){if(!$i(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};M.Component=Hn;M.Fragment=qd;M.Profiler=tp;M.PureComponent=Mi;M.StrictMode=ep;M.Suspense=op;M.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pp;M.act=zc;M.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Pc({},e.props),s=e.key,o=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,i=_i.current),t.key!==void 0&&(s=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(l in t)Fc.call(t,l)&&!Ic.hasOwnProperty(l)&&(r[l]=t[l]===void 0&&a!==void 0?a[l]:t[l])}var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];r.children=a}return{$$typeof:Ir,type:e.type,key:s,ref:o,props:r,_owner:i}};M.createContext=function(e){return e={$$typeof:rp,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:np,_context:e},e.Consumer=e};M.createElement=Oc;M.createFactory=function(e){var t=Oc.bind(null,e);return t.type=e,t};M.createRef=function(){return{current:null}};M.forwardRef=function(e){return{$$typeof:sp,render:e}};M.isValidElement=$i;M.lazy=function(e){return{$$typeof:ap,_payload:{_status:-1,_result:e},_init:dp}};M.memo=function(e,t){return{$$typeof:ip,type:e,compare:t===void 0?null:t}};M.startTransition=function(e){var t=us.transition;us.transition={};try{e()}finally{us.transition=t}};M.unstable_act=zc;M.useCallback=function(e,t){return je.current.useCallback(e,t)};M.useContext=function(e){return je.current.useContext(e)};M.useDebugValue=function(){};M.useDeferredValue=function(e){return je.current.useDeferredValue(e)};M.useEffect=function(e,t){return je.current.useEffect(e,t)};M.useId=function(){return je.current.useId()};M.useImperativeHandle=function(e,t,n){return je.current.useImperativeHandle(e,t,n)};M.useInsertionEffect=function(e,t){return je.current.useInsertionEffect(e,t)};M.useLayoutEffect=function(e,t){return je.current.useLayoutEffect(e,t)};M.useMemo=function(e,t){return je.current.useMemo(e,t)};M.useReducer=function(e,t,n){return je.current.useReducer(e,t,n)};M.useRef=function(e){return je.current.useRef(e)};M.useState=function(e){return je.current.useState(e)};M.useSyncExternalStore=function(e,t,n){return je.current.useSyncExternalStore(e,t,n)};M.useTransition=function(){return je.current.useTransition()};M.version="18.3.1";Lc.exports=M;var _=Lc.exports;const hp=Yd(_);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fp=_,mp=Symbol.for("react.element"),gp=Symbol.for("react.fragment"),yp=Object.prototype.hasOwnProperty,vp=fp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,wp={key:!0,ref:!0,__self:!0,__source:!0};function Dc(e,t,n){var r,s={},o=null,i=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)yp.call(t,r)&&!wp.hasOwnProperty(r)&&(s[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)s[r]===void 0&&(s[r]=t[r]);return{$$typeof:mp,type:e,key:o,ref:i,props:s,_owner:vp.current}}Xs.Fragment=gp;Xs.jsx=Dc;Xs.jsxs=Dc;Ec.exports=Xs;var d=Ec.exports,Mc={exports:{}},$e={},Hc={exports:{}},_c={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(b,R){var I=b.length;b.push(R);e:for(;0<I;){var H=I-1>>>1,$=b[H];if(0<s($,R))b[H]=R,b[I]=$,I=H;else break e}}function n(b){return b.length===0?null:b[0]}function r(b){if(b.length===0)return null;var R=b[0],I=b.pop();if(I!==R){b[0]=I;e:for(var H=0,$=b.length,Oe=$>>>1;H<Oe;){var Le=2*(H+1)-1,kt=b[Le],X=Le+1,ge=b[X];if(0>s(kt,I))X<$&&0>s(ge,kt)?(b[H]=ge,b[X]=I,H=X):(b[H]=kt,b[Le]=I,H=Le);else if(X<$&&0>s(ge,I))b[H]=ge,b[X]=I,H=X;else break e}}return R}function s(b,R){var I=b.sortIndex-R.sortIndex;return I!==0?I:b.id-R.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var i=Date,a=i.now();e.unstable_now=function(){return i.now()-a}}var l=[],c=[],u=1,h=null,f=3,v=!1,y=!1,C=!1,T=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m(b){for(var R=n(c);R!==null;){if(R.callback===null)r(c);else if(R.startTime<=b)r(c),R.sortIndex=R.expirationTime,t(l,R);else break;R=n(c)}}function w(b){if(C=!1,m(b),!y)if(n(l)!==null)y=!0,me(S);else{var R=n(c);R!==null&&B(w,R.startTime-b)}}function S(b,R){y=!1,C&&(C=!1,g(E),E=-1),v=!0;var I=f;try{for(m(R),h=n(l);h!==null&&(!(h.expirationTime>R)||b&&!te());){var H=h.callback;if(typeof H=="function"){h.callback=null,f=h.priorityLevel;var $=H(h.expirationTime<=R);R=e.unstable_now(),typeof $=="function"?h.callback=$:h===n(l)&&r(l),m(R)}else r(l);h=n(l)}if(h!==null)var Oe=!0;else{var Le=n(c);Le!==null&&B(w,Le.startTime-R),Oe=!1}return Oe}finally{h=null,f=I,v=!1}}var N=!1,j=null,E=-1,F=5,P=-1;function te(){return!(e.unstable_now()-P<F)}function Y(){if(j!==null){var b=e.unstable_now();P=b;var R=!0;try{R=j(!0,b)}finally{R?z():(N=!1,j=null)}}else N=!1}var z;if(typeof p=="function")z=function(){p(Y)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,Ue=se.port2;se.port1.onmessage=Y,z=function(){Ue.postMessage(null)}}else z=function(){T(Y,0)};function me(b){j=b,N||(N=!0,z())}function B(b,R){E=T(function(){b(e.unstable_now())},R)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(b){b.callback=null},e.unstable_continueExecution=function(){y||v||(y=!0,me(S))},e.unstable_forceFrameRate=function(b){0>b||125<b?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<b?Math.floor(1e3/b):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return n(l)},e.unstable_next=function(b){switch(f){case 1:case 2:case 3:var R=3;break;default:R=f}var I=f;f=R;try{return b()}finally{f=I}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(b,R){switch(b){case 1:case 2:case 3:case 4:case 5:break;default:b=3}var I=f;f=b;try{return R()}finally{f=I}},e.unstable_scheduleCallback=function(b,R,I){var H=e.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?H+I:H):I=H,b){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=I+$,b={id:u++,callback:R,priorityLevel:b,startTime:I,expirationTime:$,sortIndex:-1},I>H?(b.sortIndex=I,t(c,b),n(l)===null&&b===n(c)&&(C?(g(E),E=-1):C=!0,B(w,I-H))):(b.sortIndex=$,t(l,b),y||v||(y=!0,me(S))),b},e.unstable_shouldYield=te,e.unstable_wrapCallback=function(b){var R=f;return function(){var I=f;f=R;try{return b.apply(this,arguments)}finally{f=I}}}})(_c);Hc.exports=_c;var Cp=Hc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xp=_,_e=Cp;function k(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var $c=new Set,gr={};function an(e,t){Pn(e,t),Pn(e+"Capture",t)}function Pn(e,t){for(gr[e]=t,e=0;e<t.length;e++)$c.add(t[e])}var vt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$o=Object.prototype.hasOwnProperty,Sp=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_a={},$a={};function kp(e){return $o.call($a,e)?!0:$o.call(_a,e)?!1:Sp.test(e)?$a[e]=!0:(_a[e]=!0,!1)}function bp(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function jp(e,t,n,r){if(t===null||typeof t>"u"||bp(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ne(e,t,n,r,s,o,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=i}var fe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){fe[e]=new Ne(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];fe[t]=new Ne(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){fe[e]=new Ne(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){fe[e]=new Ne(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){fe[e]=new Ne(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){fe[e]=new Ne(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){fe[e]=new Ne(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){fe[e]=new Ne(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){fe[e]=new Ne(e,5,!1,e.toLowerCase(),null,!1,!1)});var Vi=/[\-:]([a-z])/g;function Ui(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Vi,Ui);fe[t]=new Ne(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Vi,Ui);fe[t]=new Ne(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Vi,Ui);fe[t]=new Ne(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){fe[e]=new Ne(e,1,!1,e.toLowerCase(),null,!1,!1)});fe.xlinkHref=new Ne("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){fe[e]=new Ne(e,1,!1,e.toLowerCase(),null,!0,!0)});function Wi(e,t,n,r){var s=fe.hasOwnProperty(t)?fe[t]:null;(s!==null?s.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(jp(t,n,s,r)&&(n=null),r||s===null?kp(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):s.mustUseProperty?e[s.propertyName]=n===null?s.type===3?!1:"":n:(t=s.attributeName,r=s.attributeNamespace,n===null?e.removeAttribute(t):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var St=xp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,$r=Symbol.for("react.element"),pn=Symbol.for("react.portal"),hn=Symbol.for("react.fragment"),Bi=Symbol.for("react.strict_mode"),Vo=Symbol.for("react.profiler"),Vc=Symbol.for("react.provider"),Uc=Symbol.for("react.context"),Ji=Symbol.for("react.forward_ref"),Uo=Symbol.for("react.suspense"),Wo=Symbol.for("react.suspense_list"),Ki=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Wc=Symbol.for("react.offscreen"),Va=Symbol.iterator;function Bn(e){return e===null||typeof e!="object"?null:(e=Va&&e[Va]||e["@@iterator"],typeof e=="function"?e:null)}var ee=Object.assign,fo;function er(e){if(fo===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);fo=t&&t[1]||""}return`
`+fo+e}var mo=!1;function go(e,t){if(!e||mo)return"";mo=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var s=c.stack.split(`
`),o=r.stack.split(`
`),i=s.length-1,a=o.length-1;1<=i&&0<=a&&s[i]!==o[a];)a--;for(;1<=i&&0<=a;i--,a--)if(s[i]!==o[a]){if(i!==1||a!==1)do if(i--,a--,0>a||s[i]!==o[a]){var l=`
`+s[i].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=i&&0<=a);break}}}finally{mo=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?er(e):""}function Np(e){switch(e.tag){case 5:return er(e.type);case 16:return er("Lazy");case 13:return er("Suspense");case 19:return er("SuspenseList");case 0:case 2:case 15:return e=go(e.type,!1),e;case 11:return e=go(e.type.render,!1),e;case 1:return e=go(e.type,!0),e;default:return""}}function Bo(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case hn:return"Fragment";case pn:return"Portal";case Vo:return"Profiler";case Bi:return"StrictMode";case Uo:return"Suspense";case Wo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Uc:return(e.displayName||"Context")+".Consumer";case Vc:return(e._context.displayName||"Context")+".Provider";case Ji:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ki:return t=e.displayName||null,t!==null?t:Bo(e.type)||"Memo";case Et:t=e._payload,e=e._init;try{return Bo(e(t))}catch{}}return null}function Ep(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Bo(t);case 8:return t===Bi?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function $t(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Bc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Lp(e){var t=Bc(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(i){r=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Vr(e){e._valueTracker||(e._valueTracker=Lp(e))}function Jc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Bc(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ss(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Jo(e,t){var n=t.checked;return ee({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Ua(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=$t(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Kc(e,t){t=t.checked,t!=null&&Wi(e,"checked",t,!1)}function Ko(e,t){Kc(e,t);var n=$t(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Go(e,t.type,n):t.hasOwnProperty("defaultValue")&&Go(e,t.type,$t(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Wa(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Go(e,t,n){(t!=="number"||Ss(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var tr=Array.isArray;function bn(e,t,n,r){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&r&&(e[n].defaultSelected=!0)}else{for(n=""+$t(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,r&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function Xo(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(k(91));return ee({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ba(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(k(92));if(tr(n)){if(1<n.length)throw Error(k(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:$t(n)}}function Gc(e,t){var n=$t(t.value),r=$t(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Ja(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Xc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Qo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Xc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ur,Qc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,s){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,s)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ur=Ur||document.createElement("div"),Ur.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ur.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function yr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var or={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Rp=["Webkit","ms","Moz","O"];Object.keys(or).forEach(function(e){Rp.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),or[t]=or[e]})});function Yc(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||or.hasOwnProperty(e)&&or[e]?(""+t).trim():t+"px"}function Zc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=Yc(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,s):e[n]=s}}var Pp=ee({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Yo(e,t){if(t){if(Pp[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(k(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(k(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(k(61))}if(t.style!=null&&typeof t.style!="object")throw Error(k(62))}}function Zo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var qo=null;function Gi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ei=null,jn=null,Nn=null;function Ka(e){if(e=Dr(e)){if(typeof ei!="function")throw Error(k(280));var t=e.stateNode;t&&(t=eo(t),ei(e.stateNode,e.type,t))}}function qc(e){jn?Nn?Nn.push(e):Nn=[e]:jn=e}function eu(){if(jn){var e=jn,t=Nn;if(Nn=jn=null,Ka(e),t)for(e=0;e<t.length;e++)Ka(t[e])}}function tu(e,t){return e(t)}function nu(){}var yo=!1;function ru(e,t,n){if(yo)return e(t,n);yo=!0;try{return tu(e,t,n)}finally{yo=!1,(jn!==null||Nn!==null)&&(nu(),eu())}}function vr(e,t){var n=e.stateNode;if(n===null)return null;var r=eo(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(k(231,t,typeof n));return n}var ti=!1;if(vt)try{var Jn={};Object.defineProperty(Jn,"passive",{get:function(){ti=!0}}),window.addEventListener("test",Jn,Jn),window.removeEventListener("test",Jn,Jn)}catch{ti=!1}function Ap(e,t,n,r,s,o,i,a,l){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(u){this.onError(u)}}var ir=!1,ks=null,bs=!1,ni=null,Tp={onError:function(e){ir=!0,ks=e}};function Fp(e,t,n,r,s,o,i,a,l){ir=!1,ks=null,Ap.apply(Tp,arguments)}function Ip(e,t,n,r,s,o,i,a,l){if(Fp.apply(this,arguments),ir){if(ir){var c=ks;ir=!1,ks=null}else throw Error(k(198));bs||(bs=!0,ni=c)}}function ln(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function su(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ga(e){if(ln(e)!==e)throw Error(k(188))}function Op(e){var t=e.alternate;if(!t){if(t=ln(e),t===null)throw Error(k(188));return t!==e?null:e}for(var n=e,r=t;;){var s=n.return;if(s===null)break;var o=s.alternate;if(o===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===o.child){for(o=s.child;o;){if(o===n)return Ga(s),e;if(o===r)return Ga(s),t;o=o.sibling}throw Error(k(188))}if(n.return!==r.return)n=s,r=o;else{for(var i=!1,a=s.child;a;){if(a===n){i=!0,n=s,r=o;break}if(a===r){i=!0,r=s,n=o;break}a=a.sibling}if(!i){for(a=o.child;a;){if(a===n){i=!0,n=o,r=s;break}if(a===r){i=!0,r=o,n=s;break}a=a.sibling}if(!i)throw Error(k(189))}}if(n.alternate!==r)throw Error(k(190))}if(n.tag!==3)throw Error(k(188));return n.stateNode.current===n?e:t}function ou(e){return e=Op(e),e!==null?iu(e):null}function iu(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=iu(e);if(t!==null)return t;e=e.sibling}return null}var au=_e.unstable_scheduleCallback,Xa=_e.unstable_cancelCallback,zp=_e.unstable_shouldYield,Dp=_e.unstable_requestPaint,re=_e.unstable_now,Mp=_e.unstable_getCurrentPriorityLevel,Xi=_e.unstable_ImmediatePriority,lu=_e.unstable_UserBlockingPriority,js=_e.unstable_NormalPriority,Hp=_e.unstable_LowPriority,cu=_e.unstable_IdlePriority,Qs=null,lt=null;function _p(e){if(lt&&typeof lt.onCommitFiberRoot=="function")try{lt.onCommitFiberRoot(Qs,e,void 0,(e.current.flags&128)===128)}catch{}}var et=Math.clz32?Math.clz32:Up,$p=Math.log,Vp=Math.LN2;function Up(e){return e>>>=0,e===0?32:31-($p(e)/Vp|0)|0}var Wr=64,Br=4194304;function nr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ns(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,s=e.suspendedLanes,o=e.pingedLanes,i=n&268435455;if(i!==0){var a=i&~s;a!==0?r=nr(a):(o&=i,o!==0&&(r=nr(o)))}else i=n&~s,i!==0?r=nr(i):o!==0&&(r=nr(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&s)&&(s=r&-r,o=t&-t,s>=o||s===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-et(t),s=1<<n,r|=e[n],t&=~s;return r}function Wp(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bp(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,s=e.expirationTimes,o=e.pendingLanes;0<o;){var i=31-et(o),a=1<<i,l=s[i];l===-1?(!(a&n)||a&r)&&(s[i]=Wp(a,t)):l<=t&&(e.expiredLanes|=a),o&=~a}}function ri(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function uu(){var e=Wr;return Wr<<=1,!(Wr&4194240)&&(Wr=64),e}function vo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Or(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-et(t),e[t]=n}function Jp(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var s=31-et(n),o=1<<s;t[s]=0,r[s]=-1,e[s]=-1,n&=~o}}function Qi(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-et(n),s=1<<r;s&t|e[r]&t&&(e[r]|=t),n&=~s}}var W=0;function du(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var pu,Yi,hu,fu,mu,si=!1,Jr=[],Ft=null,It=null,Ot=null,wr=new Map,Cr=new Map,Rt=[],Kp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Qa(e,t){switch(e){case"focusin":case"focusout":Ft=null;break;case"dragenter":case"dragleave":It=null;break;case"mouseover":case"mouseout":Ot=null;break;case"pointerover":case"pointerout":wr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Cr.delete(t.pointerId)}}function Kn(e,t,n,r,s,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[s]},t!==null&&(t=Dr(t),t!==null&&Yi(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function Gp(e,t,n,r,s){switch(t){case"focusin":return Ft=Kn(Ft,e,t,n,r,s),!0;case"dragenter":return It=Kn(It,e,t,n,r,s),!0;case"mouseover":return Ot=Kn(Ot,e,t,n,r,s),!0;case"pointerover":var o=s.pointerId;return wr.set(o,Kn(wr.get(o)||null,e,t,n,r,s)),!0;case"gotpointercapture":return o=s.pointerId,Cr.set(o,Kn(Cr.get(o)||null,e,t,n,r,s)),!0}return!1}function gu(e){var t=Xt(e.target);if(t!==null){var n=ln(t);if(n!==null){if(t=n.tag,t===13){if(t=su(n),t!==null){e.blockedOn=t,mu(e.priority,function(){hu(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ds(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=oi(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);qo=r,n.target.dispatchEvent(r),qo=null}else return t=Dr(n),t!==null&&Yi(t),e.blockedOn=n,!1;t.shift()}return!0}function Ya(e,t,n){ds(e)&&n.delete(t)}function Xp(){si=!1,Ft!==null&&ds(Ft)&&(Ft=null),It!==null&&ds(It)&&(It=null),Ot!==null&&ds(Ot)&&(Ot=null),wr.forEach(Ya),Cr.forEach(Ya)}function Gn(e,t){e.blockedOn===t&&(e.blockedOn=null,si||(si=!0,_e.unstable_scheduleCallback(_e.unstable_NormalPriority,Xp)))}function xr(e){function t(s){return Gn(s,e)}if(0<Jr.length){Gn(Jr[0],e);for(var n=1;n<Jr.length;n++){var r=Jr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Ft!==null&&Gn(Ft,e),It!==null&&Gn(It,e),Ot!==null&&Gn(Ot,e),wr.forEach(t),Cr.forEach(t),n=0;n<Rt.length;n++)r=Rt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Rt.length&&(n=Rt[0],n.blockedOn===null);)gu(n),n.blockedOn===null&&Rt.shift()}var En=St.ReactCurrentBatchConfig,Es=!0;function Qp(e,t,n,r){var s=W,o=En.transition;En.transition=null;try{W=1,Zi(e,t,n,r)}finally{W=s,En.transition=o}}function Yp(e,t,n,r){var s=W,o=En.transition;En.transition=null;try{W=4,Zi(e,t,n,r)}finally{W=s,En.transition=o}}function Zi(e,t,n,r){if(Es){var s=oi(e,t,n,r);if(s===null)Lo(e,t,r,Ls,n),Qa(e,r);else if(Gp(s,e,t,n,r))r.stopPropagation();else if(Qa(e,r),t&4&&-1<Kp.indexOf(e)){for(;s!==null;){var o=Dr(s);if(o!==null&&pu(o),o=oi(e,t,n,r),o===null&&Lo(e,t,r,Ls,n),o===s)break;s=o}s!==null&&r.stopPropagation()}else Lo(e,t,r,null,n)}}var Ls=null;function oi(e,t,n,r){if(Ls=null,e=Gi(r),e=Xt(e),e!==null)if(t=ln(e),t===null)e=null;else if(n=t.tag,n===13){if(e=su(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Ls=e,null}function yu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Mp()){case Xi:return 1;case lu:return 4;case js:case Hp:return 16;case cu:return 536870912;default:return 16}default:return 16}}var At=null,qi=null,ps=null;function vu(){if(ps)return ps;var e,t=qi,n=t.length,r,s="value"in At?At.value:At.textContent,o=s.length;for(e=0;e<n&&t[e]===s[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===s[o-r];r++);return ps=s.slice(e,1<r?1-r:void 0)}function hs(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Kr(){return!0}function Za(){return!1}function Ve(e){function t(n,r,s,o,i){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Kr:Za,this.isPropagationStopped=Za,this}return ee(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Kr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Kr)},persist:function(){},isPersistent:Kr}),t}var _n={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ea=Ve(_n),zr=ee({},_n,{view:0,detail:0}),Zp=Ve(zr),wo,Co,Xn,Ys=ee({},zr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ta,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Xn&&(Xn&&e.type==="mousemove"?(wo=e.screenX-Xn.screenX,Co=e.screenY-Xn.screenY):Co=wo=0,Xn=e),wo)},movementY:function(e){return"movementY"in e?e.movementY:Co}}),qa=Ve(Ys),qp=ee({},Ys,{dataTransfer:0}),eh=Ve(qp),th=ee({},zr,{relatedTarget:0}),xo=Ve(th),nh=ee({},_n,{animationName:0,elapsedTime:0,pseudoElement:0}),rh=Ve(nh),sh=ee({},_n,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),oh=Ve(sh),ih=ee({},_n,{data:0}),el=Ve(ih),ah={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ch={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ch[e])?!!t[e]:!1}function ta(){return uh}var dh=ee({},zr,{key:function(e){if(e.key){var t=ah[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=hs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?lh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ta,charCode:function(e){return e.type==="keypress"?hs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?hs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ph=Ve(dh),hh=ee({},Ys,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),tl=Ve(hh),fh=ee({},zr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ta}),mh=Ve(fh),gh=ee({},_n,{propertyName:0,elapsedTime:0,pseudoElement:0}),yh=Ve(gh),vh=ee({},Ys,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),wh=Ve(vh),Ch=[9,13,27,32],na=vt&&"CompositionEvent"in window,ar=null;vt&&"documentMode"in document&&(ar=document.documentMode);var xh=vt&&"TextEvent"in window&&!ar,wu=vt&&(!na||ar&&8<ar&&11>=ar),nl=" ",rl=!1;function Cu(e,t){switch(e){case"keyup":return Ch.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var fn=!1;function Sh(e,t){switch(e){case"compositionend":return xu(t);case"keypress":return t.which!==32?null:(rl=!0,nl);case"textInput":return e=t.data,e===nl&&rl?null:e;default:return null}}function kh(e,t){if(fn)return e==="compositionend"||!na&&Cu(e,t)?(e=vu(),ps=qi=At=null,fn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return wu&&t.locale!=="ko"?null:t.data;default:return null}}var bh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!bh[e.type]:t==="textarea"}function Su(e,t,n,r){qc(r),t=Rs(t,"onChange"),0<t.length&&(n=new ea("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var lr=null,Sr=null;function jh(e){Fu(e,0)}function Zs(e){var t=yn(e);if(Jc(t))return e}function Nh(e,t){if(e==="change")return t}var ku=!1;if(vt){var So;if(vt){var ko="oninput"in document;if(!ko){var ol=document.createElement("div");ol.setAttribute("oninput","return;"),ko=typeof ol.oninput=="function"}So=ko}else So=!1;ku=So&&(!document.documentMode||9<document.documentMode)}function il(){lr&&(lr.detachEvent("onpropertychange",bu),Sr=lr=null)}function bu(e){if(e.propertyName==="value"&&Zs(Sr)){var t=[];Su(t,Sr,e,Gi(e)),ru(jh,t)}}function Eh(e,t,n){e==="focusin"?(il(),lr=t,Sr=n,lr.attachEvent("onpropertychange",bu)):e==="focusout"&&il()}function Lh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zs(Sr)}function Rh(e,t){if(e==="click")return Zs(t)}function Ph(e,t){if(e==="input"||e==="change")return Zs(t)}function Ah(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var nt=typeof Object.is=="function"?Object.is:Ah;function kr(e,t){if(nt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!$o.call(t,s)||!nt(e[s],t[s]))return!1}return!0}function al(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ll(e,t){var n=al(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=al(n)}}function ju(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ju(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Nu(){for(var e=window,t=Ss();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ss(e.document)}return t}function ra(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Th(e){var t=Nu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&ju(n.ownerDocument.documentElement,n)){if(r!==null&&ra(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var s=n.textContent.length,o=Math.min(r.start,s);r=r.end===void 0?o:Math.min(r.end,s),!e.extend&&o>r&&(s=r,r=o,o=s),s=ll(n,o);var i=ll(n,r);s&&i&&(e.rangeCount!==1||e.anchorNode!==s.node||e.anchorOffset!==s.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(s.node,s.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Fh=vt&&"documentMode"in document&&11>=document.documentMode,mn=null,ii=null,cr=null,ai=!1;function cl(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ai||mn==null||mn!==Ss(r)||(r=mn,"selectionStart"in r&&ra(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),cr&&kr(cr,r)||(cr=r,r=Rs(ii,"onSelect"),0<r.length&&(t=new ea("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=mn)))}function Gr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var gn={animationend:Gr("Animation","AnimationEnd"),animationiteration:Gr("Animation","AnimationIteration"),animationstart:Gr("Animation","AnimationStart"),transitionend:Gr("Transition","TransitionEnd")},bo={},Eu={};vt&&(Eu=document.createElement("div").style,"AnimationEvent"in window||(delete gn.animationend.animation,delete gn.animationiteration.animation,delete gn.animationstart.animation),"TransitionEvent"in window||delete gn.transitionend.transition);function qs(e){if(bo[e])return bo[e];if(!gn[e])return e;var t=gn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Eu)return bo[e]=t[n];return e}var Lu=qs("animationend"),Ru=qs("animationiteration"),Pu=qs("animationstart"),Au=qs("transitionend"),Tu=new Map,ul="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ut(e,t){Tu.set(e,t),an(t,[e])}for(var jo=0;jo<ul.length;jo++){var No=ul[jo],Ih=No.toLowerCase(),Oh=No[0].toUpperCase()+No.slice(1);Ut(Ih,"on"+Oh)}Ut(Lu,"onAnimationEnd");Ut(Ru,"onAnimationIteration");Ut(Pu,"onAnimationStart");Ut("dblclick","onDoubleClick");Ut("focusin","onFocus");Ut("focusout","onBlur");Ut(Au,"onTransitionEnd");Pn("onMouseEnter",["mouseout","mouseover"]);Pn("onMouseLeave",["mouseout","mouseover"]);Pn("onPointerEnter",["pointerout","pointerover"]);Pn("onPointerLeave",["pointerout","pointerover"]);an("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));an("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));an("onBeforeInput",["compositionend","keypress","textInput","paste"]);an("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));an("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));an("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zh=new Set("cancel close invalid load scroll toggle".split(" ").concat(rr));function dl(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Ip(r,t,void 0,e),e.currentTarget=null}function Fu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],s=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var a=r[i],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==o&&s.isPropagationStopped())break e;dl(s,a,c),o=l}else for(i=0;i<r.length;i++){if(a=r[i],l=a.instance,c=a.currentTarget,a=a.listener,l!==o&&s.isPropagationStopped())break e;dl(s,a,c),o=l}}}if(bs)throw e=ni,bs=!1,ni=null,e}function K(e,t){var n=t[pi];n===void 0&&(n=t[pi]=new Set);var r=e+"__bubble";n.has(r)||(Iu(t,e,2,!1),n.add(r))}function Eo(e,t,n){var r=0;t&&(r|=4),Iu(n,e,r,t)}var Xr="_reactListening"+Math.random().toString(36).slice(2);function br(e){if(!e[Xr]){e[Xr]=!0,$c.forEach(function(n){n!=="selectionchange"&&(zh.has(n)||Eo(n,!1,e),Eo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Xr]||(t[Xr]=!0,Eo("selectionchange",!1,t))}}function Iu(e,t,n,r){switch(yu(t)){case 1:var s=Qp;break;case 4:s=Yp;break;default:s=Zi}n=s.bind(null,t,n,e),s=void 0,!ti||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),r?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Lo(e,t,n,r,s){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var a=r.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(i===4)for(i=r.return;i!==null;){var l=i.tag;if((l===3||l===4)&&(l=i.stateNode.containerInfo,l===s||l.nodeType===8&&l.parentNode===s))return;i=i.return}for(;a!==null;){if(i=Xt(a),i===null)return;if(l=i.tag,l===5||l===6){r=o=i;continue e}a=a.parentNode}}r=r.return}ru(function(){var c=o,u=Gi(n),h=[];e:{var f=Tu.get(e);if(f!==void 0){var v=ea,y=e;switch(e){case"keypress":if(hs(n)===0)break e;case"keydown":case"keyup":v=ph;break;case"focusin":y="focus",v=xo;break;case"focusout":y="blur",v=xo;break;case"beforeblur":case"afterblur":v=xo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=qa;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=eh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=mh;break;case Lu:case Ru:case Pu:v=rh;break;case Au:v=yh;break;case"scroll":v=Zp;break;case"wheel":v=wh;break;case"copy":case"cut":case"paste":v=oh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=tl}var C=(t&4)!==0,T=!C&&e==="scroll",g=C?f!==null?f+"Capture":null:f;C=[];for(var p=c,m;p!==null;){m=p;var w=m.stateNode;if(m.tag===5&&w!==null&&(m=w,g!==null&&(w=vr(p,g),w!=null&&C.push(jr(p,w,m)))),T)break;p=p.return}0<C.length&&(f=new v(f,y,null,n,u),h.push({event:f,listeners:C}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",f&&n!==qo&&(y=n.relatedTarget||n.fromElement)&&(Xt(y)||y[wt]))break e;if((v||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,v?(y=n.relatedTarget||n.toElement,v=c,y=y?Xt(y):null,y!==null&&(T=ln(y),y!==T||y.tag!==5&&y.tag!==6)&&(y=null)):(v=null,y=c),v!==y)){if(C=qa,w="onMouseLeave",g="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(C=tl,w="onPointerLeave",g="onPointerEnter",p="pointer"),T=v==null?f:yn(v),m=y==null?f:yn(y),f=new C(w,p+"leave",v,n,u),f.target=T,f.relatedTarget=m,w=null,Xt(u)===c&&(C=new C(g,p+"enter",y,n,u),C.target=m,C.relatedTarget=T,w=C),T=w,v&&y)t:{for(C=v,g=y,p=0,m=C;m;m=dn(m))p++;for(m=0,w=g;w;w=dn(w))m++;for(;0<p-m;)C=dn(C),p--;for(;0<m-p;)g=dn(g),m--;for(;p--;){if(C===g||g!==null&&C===g.alternate)break t;C=dn(C),g=dn(g)}C=null}else C=null;v!==null&&pl(h,f,v,C,!1),y!==null&&T!==null&&pl(h,T,y,C,!0)}}e:{if(f=c?yn(c):window,v=f.nodeName&&f.nodeName.toLowerCase(),v==="select"||v==="input"&&f.type==="file")var S=Nh;else if(sl(f))if(ku)S=Ph;else{S=Lh;var N=Eh}else(v=f.nodeName)&&v.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(S=Rh);if(S&&(S=S(e,c))){Su(h,S,n,u);break e}N&&N(e,f,c),e==="focusout"&&(N=f._wrapperState)&&N.controlled&&f.type==="number"&&Go(f,"number",f.value)}switch(N=c?yn(c):window,e){case"focusin":(sl(N)||N.contentEditable==="true")&&(mn=N,ii=c,cr=null);break;case"focusout":cr=ii=mn=null;break;case"mousedown":ai=!0;break;case"contextmenu":case"mouseup":case"dragend":ai=!1,cl(h,n,u);break;case"selectionchange":if(Fh)break;case"keydown":case"keyup":cl(h,n,u)}var j;if(na)e:{switch(e){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else fn?Cu(e,n)&&(E="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(wu&&n.locale!=="ko"&&(fn||E!=="onCompositionStart"?E==="onCompositionEnd"&&fn&&(j=vu()):(At=u,qi="value"in At?At.value:At.textContent,fn=!0)),N=Rs(c,E),0<N.length&&(E=new el(E,e,null,n,u),h.push({event:E,listeners:N}),j?E.data=j:(j=xu(n),j!==null&&(E.data=j)))),(j=xh?Sh(e,n):kh(e,n))&&(c=Rs(c,"onBeforeInput"),0<c.length&&(u=new el("onBeforeInput","beforeinput",null,n,u),h.push({event:u,listeners:c}),u.data=j))}Fu(h,t)})}function jr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Rs(e,t){for(var n=t+"Capture",r=[];e!==null;){var s=e,o=s.stateNode;s.tag===5&&o!==null&&(s=o,o=vr(e,n),o!=null&&r.unshift(jr(e,o,s)),o=vr(e,t),o!=null&&r.push(jr(e,o,s))),e=e.return}return r}function dn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function pl(e,t,n,r,s){for(var o=t._reactName,i=[];n!==null&&n!==r;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===r)break;a.tag===5&&c!==null&&(a=c,s?(l=vr(n,o),l!=null&&i.unshift(jr(n,l,a))):s||(l=vr(n,o),l!=null&&i.push(jr(n,l,a)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Dh=/\r\n?/g,Mh=/\u0000|\uFFFD/g;function hl(e){return(typeof e=="string"?e:""+e).replace(Dh,`
`).replace(Mh,"")}function Qr(e,t,n){if(t=hl(t),hl(e)!==t&&n)throw Error(k(425))}function Ps(){}var li=null,ci=null;function ui(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var di=typeof setTimeout=="function"?setTimeout:void 0,Hh=typeof clearTimeout=="function"?clearTimeout:void 0,fl=typeof Promise=="function"?Promise:void 0,_h=typeof queueMicrotask=="function"?queueMicrotask:typeof fl<"u"?function(e){return fl.resolve(null).then(e).catch($h)}:di;function $h(e){setTimeout(function(){throw e})}function Ro(e,t){var n=t,r=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){e.removeChild(s),xr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);xr(t)}function zt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ml(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var $n=Math.random().toString(36).slice(2),at="__reactFiber$"+$n,Nr="__reactProps$"+$n,wt="__reactContainer$"+$n,pi="__reactEvents$"+$n,Vh="__reactListeners$"+$n,Uh="__reactHandles$"+$n;function Xt(e){var t=e[at];if(t)return t;for(var n=e.parentNode;n;){if(t=n[wt]||n[at]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ml(e);e!==null;){if(n=e[at])return n;e=ml(e)}return t}e=n,n=e.parentNode}return null}function Dr(e){return e=e[at]||e[wt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function yn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(k(33))}function eo(e){return e[Nr]||null}var hi=[],vn=-1;function Wt(e){return{current:e}}function G(e){0>vn||(e.current=hi[vn],hi[vn]=null,vn--)}function J(e,t){vn++,hi[vn]=e.current,e.current=t}var Vt={},xe=Wt(Vt),Te=Wt(!1),tn=Vt;function An(e,t){var n=e.type.contextTypes;if(!n)return Vt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var s={},o;for(o in n)s[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=s),s}function Fe(e){return e=e.childContextTypes,e!=null}function As(){G(Te),G(xe)}function gl(e,t,n){if(xe.current!==Vt)throw Error(k(168));J(xe,t),J(Te,n)}function Ou(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in t))throw Error(k(108,Ep(e)||"Unknown",s));return ee({},n,r)}function Ts(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Vt,tn=xe.current,J(xe,e),J(Te,Te.current),!0}function yl(e,t,n){var r=e.stateNode;if(!r)throw Error(k(169));n?(e=Ou(e,t,tn),r.__reactInternalMemoizedMergedChildContext=e,G(Te),G(xe),J(xe,e)):G(Te),J(Te,n)}var ft=null,to=!1,Po=!1;function zu(e){ft===null?ft=[e]:ft.push(e)}function Wh(e){to=!0,zu(e)}function Bt(){if(!Po&&ft!==null){Po=!0;var e=0,t=W;try{var n=ft;for(W=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}ft=null,to=!1}catch(s){throw ft!==null&&(ft=ft.slice(e+1)),au(Xi,Bt),s}finally{W=t,Po=!1}}return null}var wn=[],Cn=0,Fs=null,Is=0,We=[],Be=0,nn=null,mt=1,gt="";function Kt(e,t){wn[Cn++]=Is,wn[Cn++]=Fs,Fs=e,Is=t}function Du(e,t,n){We[Be++]=mt,We[Be++]=gt,We[Be++]=nn,nn=e;var r=mt;e=gt;var s=32-et(r)-1;r&=~(1<<s),n+=1;var o=32-et(t)+s;if(30<o){var i=s-s%5;o=(r&(1<<i)-1).toString(32),r>>=i,s-=i,mt=1<<32-et(t)+s|n<<s|r,gt=o+e}else mt=1<<o|n<<s|r,gt=e}function sa(e){e.return!==null&&(Kt(e,1),Du(e,1,0))}function oa(e){for(;e===Fs;)Fs=wn[--Cn],wn[Cn]=null,Is=wn[--Cn],wn[Cn]=null;for(;e===nn;)nn=We[--Be],We[Be]=null,gt=We[--Be],We[Be]=null,mt=We[--Be],We[Be]=null}var He=null,Me=null,Q=!1,qe=null;function Mu(e,t){var n=Je(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function vl(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,He=e,Me=zt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,He=e,Me=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=nn!==null?{id:mt,overflow:gt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Je(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,He=e,Me=null,!0):!1;default:return!1}}function fi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function mi(e){if(Q){var t=Me;if(t){var n=t;if(!vl(e,t)){if(fi(e))throw Error(k(418));t=zt(n.nextSibling);var r=He;t&&vl(e,t)?Mu(r,n):(e.flags=e.flags&-4097|2,Q=!1,He=e)}}else{if(fi(e))throw Error(k(418));e.flags=e.flags&-4097|2,Q=!1,He=e}}}function wl(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;He=e}function Yr(e){if(e!==He)return!1;if(!Q)return wl(e),Q=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ui(e.type,e.memoizedProps)),t&&(t=Me)){if(fi(e))throw Hu(),Error(k(418));for(;t;)Mu(e,t),t=zt(t.nextSibling)}if(wl(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Me=zt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Me=null}}else Me=He?zt(e.stateNode.nextSibling):null;return!0}function Hu(){for(var e=Me;e;)e=zt(e.nextSibling)}function Tn(){Me=He=null,Q=!1}function ia(e){qe===null?qe=[e]:qe.push(e)}var Bh=St.ReactCurrentBatchConfig;function Qn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(k(309));var r=n.stateNode}if(!r)throw Error(k(147,e));var s=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(i){var a=s.refs;i===null?delete a[o]:a[o]=i},t._stringRef=o,t)}if(typeof e!="string")throw Error(k(284));if(!n._owner)throw Error(k(290,e))}return e}function Zr(e,t){throw e=Object.prototype.toString.call(t),Error(k(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Cl(e){var t=e._init;return t(e._payload)}function _u(e){function t(g,p){if(e){var m=g.deletions;m===null?(g.deletions=[p],g.flags|=16):m.push(p)}}function n(g,p){if(!e)return null;for(;p!==null;)t(g,p),p=p.sibling;return null}function r(g,p){for(g=new Map;p!==null;)p.key!==null?g.set(p.key,p):g.set(p.index,p),p=p.sibling;return g}function s(g,p){return g=_t(g,p),g.index=0,g.sibling=null,g}function o(g,p,m){return g.index=m,e?(m=g.alternate,m!==null?(m=m.index,m<p?(g.flags|=2,p):m):(g.flags|=2,p)):(g.flags|=1048576,p)}function i(g){return e&&g.alternate===null&&(g.flags|=2),g}function a(g,p,m,w){return p===null||p.tag!==6?(p=Do(m,g.mode,w),p.return=g,p):(p=s(p,m),p.return=g,p)}function l(g,p,m,w){var S=m.type;return S===hn?u(g,p,m.props.children,w,m.key):p!==null&&(p.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Et&&Cl(S)===p.type)?(w=s(p,m.props),w.ref=Qn(g,p,m),w.return=g,w):(w=Cs(m.type,m.key,m.props,null,g.mode,w),w.ref=Qn(g,p,m),w.return=g,w)}function c(g,p,m,w){return p===null||p.tag!==4||p.stateNode.containerInfo!==m.containerInfo||p.stateNode.implementation!==m.implementation?(p=Mo(m,g.mode,w),p.return=g,p):(p=s(p,m.children||[]),p.return=g,p)}function u(g,p,m,w,S){return p===null||p.tag!==7?(p=qt(m,g.mode,w,S),p.return=g,p):(p=s(p,m),p.return=g,p)}function h(g,p,m){if(typeof p=="string"&&p!==""||typeof p=="number")return p=Do(""+p,g.mode,m),p.return=g,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case $r:return m=Cs(p.type,p.key,p.props,null,g.mode,m),m.ref=Qn(g,null,p),m.return=g,m;case pn:return p=Mo(p,g.mode,m),p.return=g,p;case Et:var w=p._init;return h(g,w(p._payload),m)}if(tr(p)||Bn(p))return p=qt(p,g.mode,m,null),p.return=g,p;Zr(g,p)}return null}function f(g,p,m,w){var S=p!==null?p.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return S!==null?null:a(g,p,""+m,w);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case $r:return m.key===S?l(g,p,m,w):null;case pn:return m.key===S?c(g,p,m,w):null;case Et:return S=m._init,f(g,p,S(m._payload),w)}if(tr(m)||Bn(m))return S!==null?null:u(g,p,m,w,null);Zr(g,m)}return null}function v(g,p,m,w,S){if(typeof w=="string"&&w!==""||typeof w=="number")return g=g.get(m)||null,a(p,g,""+w,S);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case $r:return g=g.get(w.key===null?m:w.key)||null,l(p,g,w,S);case pn:return g=g.get(w.key===null?m:w.key)||null,c(p,g,w,S);case Et:var N=w._init;return v(g,p,m,N(w._payload),S)}if(tr(w)||Bn(w))return g=g.get(m)||null,u(p,g,w,S,null);Zr(p,w)}return null}function y(g,p,m,w){for(var S=null,N=null,j=p,E=p=0,F=null;j!==null&&E<m.length;E++){j.index>E?(F=j,j=null):F=j.sibling;var P=f(g,j,m[E],w);if(P===null){j===null&&(j=F);break}e&&j&&P.alternate===null&&t(g,j),p=o(P,p,E),N===null?S=P:N.sibling=P,N=P,j=F}if(E===m.length)return n(g,j),Q&&Kt(g,E),S;if(j===null){for(;E<m.length;E++)j=h(g,m[E],w),j!==null&&(p=o(j,p,E),N===null?S=j:N.sibling=j,N=j);return Q&&Kt(g,E),S}for(j=r(g,j);E<m.length;E++)F=v(j,g,E,m[E],w),F!==null&&(e&&F.alternate!==null&&j.delete(F.key===null?E:F.key),p=o(F,p,E),N===null?S=F:N.sibling=F,N=F);return e&&j.forEach(function(te){return t(g,te)}),Q&&Kt(g,E),S}function C(g,p,m,w){var S=Bn(m);if(typeof S!="function")throw Error(k(150));if(m=S.call(m),m==null)throw Error(k(151));for(var N=S=null,j=p,E=p=0,F=null,P=m.next();j!==null&&!P.done;E++,P=m.next()){j.index>E?(F=j,j=null):F=j.sibling;var te=f(g,j,P.value,w);if(te===null){j===null&&(j=F);break}e&&j&&te.alternate===null&&t(g,j),p=o(te,p,E),N===null?S=te:N.sibling=te,N=te,j=F}if(P.done)return n(g,j),Q&&Kt(g,E),S;if(j===null){for(;!P.done;E++,P=m.next())P=h(g,P.value,w),P!==null&&(p=o(P,p,E),N===null?S=P:N.sibling=P,N=P);return Q&&Kt(g,E),S}for(j=r(g,j);!P.done;E++,P=m.next())P=v(j,g,E,P.value,w),P!==null&&(e&&P.alternate!==null&&j.delete(P.key===null?E:P.key),p=o(P,p,E),N===null?S=P:N.sibling=P,N=P);return e&&j.forEach(function(Y){return t(g,Y)}),Q&&Kt(g,E),S}function T(g,p,m,w){if(typeof m=="object"&&m!==null&&m.type===hn&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case $r:e:{for(var S=m.key,N=p;N!==null;){if(N.key===S){if(S=m.type,S===hn){if(N.tag===7){n(g,N.sibling),p=s(N,m.props.children),p.return=g,g=p;break e}}else if(N.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Et&&Cl(S)===N.type){n(g,N.sibling),p=s(N,m.props),p.ref=Qn(g,N,m),p.return=g,g=p;break e}n(g,N);break}else t(g,N);N=N.sibling}m.type===hn?(p=qt(m.props.children,g.mode,w,m.key),p.return=g,g=p):(w=Cs(m.type,m.key,m.props,null,g.mode,w),w.ref=Qn(g,p,m),w.return=g,g=w)}return i(g);case pn:e:{for(N=m.key;p!==null;){if(p.key===N)if(p.tag===4&&p.stateNode.containerInfo===m.containerInfo&&p.stateNode.implementation===m.implementation){n(g,p.sibling),p=s(p,m.children||[]),p.return=g,g=p;break e}else{n(g,p);break}else t(g,p);p=p.sibling}p=Mo(m,g.mode,w),p.return=g,g=p}return i(g);case Et:return N=m._init,T(g,p,N(m._payload),w)}if(tr(m))return y(g,p,m,w);if(Bn(m))return C(g,p,m,w);Zr(g,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,p!==null&&p.tag===6?(n(g,p.sibling),p=s(p,m),p.return=g,g=p):(n(g,p),p=Do(m,g.mode,w),p.return=g,g=p),i(g)):n(g,p)}return T}var Fn=_u(!0),$u=_u(!1),Os=Wt(null),zs=null,xn=null,aa=null;function la(){aa=xn=zs=null}function ca(e){var t=Os.current;G(Os),e._currentValue=t}function gi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Ln(e,t){zs=e,aa=xn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Ae=!0),e.firstContext=null)}function Ge(e){var t=e._currentValue;if(aa!==e)if(e={context:e,memoizedValue:t,next:null},xn===null){if(zs===null)throw Error(k(308));xn=e,zs.dependencies={lanes:0,firstContext:e}}else xn=xn.next=e;return t}var Qt=null;function ua(e){Qt===null?Qt=[e]:Qt.push(e)}function Vu(e,t,n,r){var s=t.interleaved;return s===null?(n.next=n,ua(t)):(n.next=s.next,s.next=n),t.interleaved=n,Ct(e,r)}function Ct(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Lt=!1;function da(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Uu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function yt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Dt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,V&2){var s=r.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),r.pending=t,Ct(e,n)}return s=r.interleaved,s===null?(t.next=t,ua(r)):(t.next=s.next,s.next=t),r.interleaved=t,Ct(e,n)}function fs(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Qi(e,n)}}function xl(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?s=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?s=o=t:o=o.next=t}else s=o=t;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ds(e,t,n,r){var s=e.updateQueue;Lt=!1;var o=s.firstBaseUpdate,i=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var l=a,c=l.next;l.next=null,i===null?o=c:i.next=c,i=l;var u=e.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==i&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(o!==null){var h=s.baseState;i=0,u=c=l=null,a=o;do{var f=a.lane,v=a.eventTime;if((r&f)===f){u!==null&&(u=u.next={eventTime:v,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var y=e,C=a;switch(f=t,v=n,C.tag){case 1:if(y=C.payload,typeof y=="function"){h=y.call(v,h,f);break e}h=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=C.payload,f=typeof y=="function"?y.call(v,h,f):y,f==null)break e;h=ee({},h,f);break e;case 2:Lt=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,f=s.effects,f===null?s.effects=[a]:f.push(a))}else v={eventTime:v,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=v,l=h):u=u.next=v,i|=f;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;f=a,a=f.next,f.next=null,s.lastBaseUpdate=f,s.shared.pending=null}}while(!0);if(u===null&&(l=h),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=u,t=s.shared.interleaved,t!==null){s=t;do i|=s.lane,s=s.next;while(s!==t)}else o===null&&(s.shared.lanes=0);sn|=i,e.lanes=i,e.memoizedState=h}}function Sl(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(k(191,s));s.call(r)}}}var Mr={},ct=Wt(Mr),Er=Wt(Mr),Lr=Wt(Mr);function Yt(e){if(e===Mr)throw Error(k(174));return e}function pa(e,t){switch(J(Lr,t),J(Er,e),J(ct,Mr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Qo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Qo(t,e)}G(ct),J(ct,t)}function In(){G(ct),G(Er),G(Lr)}function Wu(e){Yt(Lr.current);var t=Yt(ct.current),n=Qo(t,e.type);t!==n&&(J(Er,e),J(ct,n))}function ha(e){Er.current===e&&(G(ct),G(Er))}var Z=Wt(0);function Ms(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ao=[];function fa(){for(var e=0;e<Ao.length;e++)Ao[e]._workInProgressVersionPrimary=null;Ao.length=0}var ms=St.ReactCurrentDispatcher,To=St.ReactCurrentBatchConfig,rn=0,q=null,ae=null,ue=null,Hs=!1,ur=!1,Rr=0,Jh=0;function ve(){throw Error(k(321))}function ma(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!nt(e[n],t[n]))return!1;return!0}function ga(e,t,n,r,s,o){if(rn=o,q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ms.current=e===null||e.memoizedState===null?Qh:Yh,e=n(r,s),ur){o=0;do{if(ur=!1,Rr=0,25<=o)throw Error(k(301));o+=1,ue=ae=null,t.updateQueue=null,ms.current=Zh,e=n(r,s)}while(ur)}if(ms.current=_s,t=ae!==null&&ae.next!==null,rn=0,ue=ae=q=null,Hs=!1,t)throw Error(k(300));return e}function ya(){var e=Rr!==0;return Rr=0,e}function it(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ue===null?q.memoizedState=ue=e:ue=ue.next=e,ue}function Xe(){if(ae===null){var e=q.alternate;e=e!==null?e.memoizedState:null}else e=ae.next;var t=ue===null?q.memoizedState:ue.next;if(t!==null)ue=t,ae=e;else{if(e===null)throw Error(k(310));ae=e,e={memoizedState:ae.memoizedState,baseState:ae.baseState,baseQueue:ae.baseQueue,queue:ae.queue,next:null},ue===null?q.memoizedState=ue=e:ue=ue.next=e}return ue}function Pr(e,t){return typeof t=="function"?t(e):t}function Fo(e){var t=Xe(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=ae,s=r.baseQueue,o=n.pending;if(o!==null){if(s!==null){var i=s.next;s.next=o.next,o.next=i}r.baseQueue=s=o,n.pending=null}if(s!==null){o=s.next,r=r.baseState;var a=i=null,l=null,c=o;do{var u=c.lane;if((rn&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,i=r):l=l.next=h,q.lanes|=u,sn|=u}c=c.next}while(c!==null&&c!==o);l===null?i=r:l.next=a,nt(r,t.memoizedState)||(Ae=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=l,n.lastRenderedState=r}if(e=n.interleaved,e!==null){s=e;do o=s.lane,q.lanes|=o,sn|=o,s=s.next;while(s!==e)}else s===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Io(e){var t=Xe(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=n.dispatch,s=n.pending,o=t.memoizedState;if(s!==null){n.pending=null;var i=s=s.next;do o=e(o,i.action),i=i.next;while(i!==s);nt(o,t.memoizedState)||(Ae=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Bu(){}function Ju(e,t){var n=q,r=Xe(),s=t(),o=!nt(r.memoizedState,s);if(o&&(r.memoizedState=s,Ae=!0),r=r.queue,va(Xu.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||ue!==null&&ue.memoizedState.tag&1){if(n.flags|=2048,Ar(9,Gu.bind(null,n,r,s,t),void 0,null),de===null)throw Error(k(349));rn&30||Ku(n,t,s)}return s}function Ku(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=q.updateQueue,t===null?(t={lastEffect:null,stores:null},q.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Gu(e,t,n,r){t.value=n,t.getSnapshot=r,Qu(t)&&Yu(e)}function Xu(e,t,n){return n(function(){Qu(t)&&Yu(e)})}function Qu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!nt(e,n)}catch{return!0}}function Yu(e){var t=Ct(e,1);t!==null&&tt(t,e,1,-1)}function kl(e){var t=it();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Pr,lastRenderedState:e},t.queue=e,e=e.dispatch=Xh.bind(null,q,e),[t.memoizedState,e]}function Ar(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=q.updateQueue,t===null?(t={lastEffect:null,stores:null},q.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Zu(){return Xe().memoizedState}function gs(e,t,n,r){var s=it();q.flags|=e,s.memoizedState=Ar(1|t,n,void 0,r===void 0?null:r)}function no(e,t,n,r){var s=Xe();r=r===void 0?null:r;var o=void 0;if(ae!==null){var i=ae.memoizedState;if(o=i.destroy,r!==null&&ma(r,i.deps)){s.memoizedState=Ar(t,n,o,r);return}}q.flags|=e,s.memoizedState=Ar(1|t,n,o,r)}function bl(e,t){return gs(8390656,8,e,t)}function va(e,t){return no(2048,8,e,t)}function qu(e,t){return no(4,2,e,t)}function ed(e,t){return no(4,4,e,t)}function td(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function nd(e,t,n){return n=n!=null?n.concat([e]):null,no(4,4,td.bind(null,t,e),n)}function wa(){}function rd(e,t){var n=Xe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ma(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function sd(e,t){var n=Xe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ma(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function od(e,t,n){return rn&21?(nt(n,t)||(n=uu(),q.lanes|=n,sn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Ae=!0),e.memoizedState=n)}function Kh(e,t){var n=W;W=n!==0&&4>n?n:4,e(!0);var r=To.transition;To.transition={};try{e(!1),t()}finally{W=n,To.transition=r}}function id(){return Xe().memoizedState}function Gh(e,t,n){var r=Ht(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},ad(e))ld(t,n);else if(n=Vu(e,t,n,r),n!==null){var s=be();tt(n,e,r,s),cd(n,t,r)}}function Xh(e,t,n){var r=Ht(e),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(ad(e))ld(t,s);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,a=o(i,n);if(s.hasEagerState=!0,s.eagerState=a,nt(a,i)){var l=t.interleaved;l===null?(s.next=s,ua(t)):(s.next=l.next,l.next=s),t.interleaved=s;return}}catch{}finally{}n=Vu(e,t,s,r),n!==null&&(s=be(),tt(n,e,r,s),cd(n,t,r))}}function ad(e){var t=e.alternate;return e===q||t!==null&&t===q}function ld(e,t){ur=Hs=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function cd(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Qi(e,n)}}var _s={readContext:Ge,useCallback:ve,useContext:ve,useEffect:ve,useImperativeHandle:ve,useInsertionEffect:ve,useLayoutEffect:ve,useMemo:ve,useReducer:ve,useRef:ve,useState:ve,useDebugValue:ve,useDeferredValue:ve,useTransition:ve,useMutableSource:ve,useSyncExternalStore:ve,useId:ve,unstable_isNewReconciler:!1},Qh={readContext:Ge,useCallback:function(e,t){return it().memoizedState=[e,t===void 0?null:t],e},useContext:Ge,useEffect:bl,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,gs(4194308,4,td.bind(null,t,e),n)},useLayoutEffect:function(e,t){return gs(4194308,4,e,t)},useInsertionEffect:function(e,t){return gs(4,2,e,t)},useMemo:function(e,t){var n=it();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=it();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Gh.bind(null,q,e),[r.memoizedState,e]},useRef:function(e){var t=it();return e={current:e},t.memoizedState=e},useState:kl,useDebugValue:wa,useDeferredValue:function(e){return it().memoizedState=e},useTransition:function(){var e=kl(!1),t=e[0];return e=Kh.bind(null,e[1]),it().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=q,s=it();if(Q){if(n===void 0)throw Error(k(407));n=n()}else{if(n=t(),de===null)throw Error(k(349));rn&30||Ku(r,t,n)}s.memoizedState=n;var o={value:n,getSnapshot:t};return s.queue=o,bl(Xu.bind(null,r,o,e),[e]),r.flags|=2048,Ar(9,Gu.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=it(),t=de.identifierPrefix;if(Q){var n=gt,r=mt;n=(r&~(1<<32-et(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Rr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Jh++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Yh={readContext:Ge,useCallback:rd,useContext:Ge,useEffect:va,useImperativeHandle:nd,useInsertionEffect:qu,useLayoutEffect:ed,useMemo:sd,useReducer:Fo,useRef:Zu,useState:function(){return Fo(Pr)},useDebugValue:wa,useDeferredValue:function(e){var t=Xe();return od(t,ae.memoizedState,e)},useTransition:function(){var e=Fo(Pr)[0],t=Xe().memoizedState;return[e,t]},useMutableSource:Bu,useSyncExternalStore:Ju,useId:id,unstable_isNewReconciler:!1},Zh={readContext:Ge,useCallback:rd,useContext:Ge,useEffect:va,useImperativeHandle:nd,useInsertionEffect:qu,useLayoutEffect:ed,useMemo:sd,useReducer:Io,useRef:Zu,useState:function(){return Io(Pr)},useDebugValue:wa,useDeferredValue:function(e){var t=Xe();return ae===null?t.memoizedState=e:od(t,ae.memoizedState,e)},useTransition:function(){var e=Io(Pr)[0],t=Xe().memoizedState;return[e,t]},useMutableSource:Bu,useSyncExternalStore:Ju,useId:id,unstable_isNewReconciler:!1};function Ye(e,t){if(e&&e.defaultProps){t=ee({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function yi(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:ee({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ro={isMounted:function(e){return(e=e._reactInternals)?ln(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=be(),s=Ht(e),o=yt(r,s);o.payload=t,n!=null&&(o.callback=n),t=Dt(e,o,s),t!==null&&(tt(t,e,s,r),fs(t,e,s))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=be(),s=Ht(e),o=yt(r,s);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=Dt(e,o,s),t!==null&&(tt(t,e,s,r),fs(t,e,s))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=be(),r=Ht(e),s=yt(n,r);s.tag=2,t!=null&&(s.callback=t),t=Dt(e,s,r),t!==null&&(tt(t,e,r,n),fs(t,e,r))}};function jl(e,t,n,r,s,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!kr(n,r)||!kr(s,o):!0}function ud(e,t,n){var r=!1,s=Vt,o=t.contextType;return typeof o=="object"&&o!==null?o=Ge(o):(s=Fe(t)?tn:xe.current,r=t.contextTypes,o=(r=r!=null)?An(e,s):Vt),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ro,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=s,e.__reactInternalMemoizedMaskedChildContext=o),t}function Nl(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ro.enqueueReplaceState(t,t.state,null)}function vi(e,t,n,r){var s=e.stateNode;s.props=n,s.state=e.memoizedState,s.refs={},da(e);var o=t.contextType;typeof o=="object"&&o!==null?s.context=Ge(o):(o=Fe(t)?tn:xe.current,s.context=An(e,o)),s.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(yi(e,t,o,n),s.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(t=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),t!==s.state&&ro.enqueueReplaceState(s,s.state,null),Ds(e,n,s,r),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308)}function On(e,t){try{var n="",r=t;do n+=Np(r),r=r.return;while(r);var s=n}catch(o){s=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:s,digest:null}}function Oo(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function wi(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var qh=typeof WeakMap=="function"?WeakMap:Map;function dd(e,t,n){n=yt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Vs||(Vs=!0,Ri=r),wi(e,t)},n}function pd(e,t,n){n=yt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var s=t.value;n.payload=function(){return r(s)},n.callback=function(){wi(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){wi(e,t),typeof r!="function"&&(Mt===null?Mt=new Set([this]):Mt.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function El(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new qh;var s=new Set;r.set(t,s)}else s=r.get(t),s===void 0&&(s=new Set,r.set(t,s));s.has(n)||(s.add(n),e=ff.bind(null,e,t,n),t.then(e,e))}function Ll(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Rl(e,t,n,r,s){return e.mode&1?(e.flags|=65536,e.lanes=s,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=yt(-1,1),t.tag=2,Dt(n,t,1))),n.lanes|=1),e)}var ef=St.ReactCurrentOwner,Ae=!1;function ke(e,t,n,r){t.child=e===null?$u(t,null,n,r):Fn(t,e.child,n,r)}function Pl(e,t,n,r,s){n=n.render;var o=t.ref;return Ln(t,s),r=ga(e,t,n,r,o,s),n=ya(),e!==null&&!Ae?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,xt(e,t,s)):(Q&&n&&sa(t),t.flags|=1,ke(e,t,r,s),t.child)}function Al(e,t,n,r,s){if(e===null){var o=n.type;return typeof o=="function"&&!Ea(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,hd(e,t,o,r,s)):(e=Cs(n.type,null,r,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&s)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:kr,n(i,r)&&e.ref===t.ref)return xt(e,t,s)}return t.flags|=1,e=_t(o,r),e.ref=t.ref,e.return=t,t.child=e}function hd(e,t,n,r,s){if(e!==null){var o=e.memoizedProps;if(kr(o,r)&&e.ref===t.ref)if(Ae=!1,t.pendingProps=r=o,(e.lanes&s)!==0)e.flags&131072&&(Ae=!0);else return t.lanes=e.lanes,xt(e,t,s)}return Ci(e,t,n,r,s)}function fd(e,t,n){var r=t.pendingProps,s=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},J(kn,ze),ze|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,J(kn,ze),ze|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,J(kn,ze),ze|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,J(kn,ze),ze|=r;return ke(e,t,s,n),t.child}function md(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ci(e,t,n,r,s){var o=Fe(n)?tn:xe.current;return o=An(t,o),Ln(t,s),n=ga(e,t,n,r,o,s),r=ya(),e!==null&&!Ae?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,xt(e,t,s)):(Q&&r&&sa(t),t.flags|=1,ke(e,t,n,s),t.child)}function Tl(e,t,n,r,s){if(Fe(n)){var o=!0;Ts(t)}else o=!1;if(Ln(t,s),t.stateNode===null)ys(e,t),ud(t,n,r),vi(t,n,r,s),r=!0;else if(e===null){var i=t.stateNode,a=t.memoizedProps;i.props=a;var l=i.context,c=n.contextType;typeof c=="object"&&c!==null?c=Ge(c):(c=Fe(n)?tn:xe.current,c=An(t,c));var u=n.getDerivedStateFromProps,h=typeof u=="function"||typeof i.getSnapshotBeforeUpdate=="function";h||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(a!==r||l!==c)&&Nl(t,i,r,c),Lt=!1;var f=t.memoizedState;i.state=f,Ds(t,r,i,s),l=t.memoizedState,a!==r||f!==l||Te.current||Lt?(typeof u=="function"&&(yi(t,n,u,r),l=t.memoizedState),(a=Lt||jl(t,n,a,r,f,l,c))?(h||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),i.props=r,i.state=l,i.context=c,r=a):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,Uu(e,t),a=t.memoizedProps,c=t.type===t.elementType?a:Ye(t.type,a),i.props=c,h=t.pendingProps,f=i.context,l=n.contextType,typeof l=="object"&&l!==null?l=Ge(l):(l=Fe(n)?tn:xe.current,l=An(t,l));var v=n.getDerivedStateFromProps;(u=typeof v=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(a!==h||f!==l)&&Nl(t,i,r,l),Lt=!1,f=t.memoizedState,i.state=f,Ds(t,r,i,s);var y=t.memoizedState;a!==h||f!==y||Te.current||Lt?(typeof v=="function"&&(yi(t,n,v,r),y=t.memoizedState),(c=Lt||jl(t,n,c,r,f,y,l)||!1)?(u||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,y,l),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,y,l)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=y),i.props=r,i.state=y,i.context=l,r=c):(typeof i.componentDidUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return xi(e,t,n,r,o,s)}function xi(e,t,n,r,s,o){md(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return s&&yl(t,n,!1),xt(e,t,o);r=t.stateNode,ef.current=t;var a=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Fn(t,e.child,null,o),t.child=Fn(t,null,a,o)):ke(e,t,a,o),t.memoizedState=r.state,s&&yl(t,n,!0),t.child}function gd(e){var t=e.stateNode;t.pendingContext?gl(e,t.pendingContext,t.pendingContext!==t.context):t.context&&gl(e,t.context,!1),pa(e,t.containerInfo)}function Fl(e,t,n,r,s){return Tn(),ia(s),t.flags|=256,ke(e,t,n,r),t.child}var Si={dehydrated:null,treeContext:null,retryLane:0};function ki(e){return{baseLanes:e,cachePool:null,transitions:null}}function yd(e,t,n){var r=t.pendingProps,s=Z.current,o=!1,i=(t.flags&128)!==0,a;if((a=i)||(a=e!==null&&e.memoizedState===null?!1:(s&2)!==0),a?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(s|=1),J(Z,s&1),e===null)return mi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(i=r.children,e=r.fallback,o?(r=t.mode,o=t.child,i={mode:"hidden",children:i},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=i):o=io(i,r,0,null),e=qt(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=ki(n),t.memoizedState=Si,e):Ca(t,i));if(s=e.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return tf(e,t,i,r,a,s,n);if(o){o=r.fallback,i=t.mode,s=e.child,a=s.sibling;var l={mode:"hidden",children:r.children};return!(i&1)&&t.child!==s?(r=t.child,r.childLanes=0,r.pendingProps=l,t.deletions=null):(r=_t(s,l),r.subtreeFlags=s.subtreeFlags&14680064),a!==null?o=_t(a,o):(o=qt(o,i,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,i=e.child.memoizedState,i=i===null?ki(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},o.memoizedState=i,o.childLanes=e.childLanes&~n,t.memoizedState=Si,r}return o=e.child,e=o.sibling,r=_t(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Ca(e,t){return t=io({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function qr(e,t,n,r){return r!==null&&ia(r),Fn(t,e.child,null,n),e=Ca(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function tf(e,t,n,r,s,o,i){if(n)return t.flags&256?(t.flags&=-257,r=Oo(Error(k(422))),qr(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,s=t.mode,r=io({mode:"visible",children:r.children},s,0,null),o=qt(o,s,i,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&Fn(t,e.child,null,i),t.child.memoizedState=ki(i),t.memoizedState=Si,o);if(!(t.mode&1))return qr(e,t,i,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var a=r.dgst;return r=a,o=Error(k(419)),r=Oo(o,r,void 0),qr(e,t,i,r)}if(a=(i&e.childLanes)!==0,Ae||a){if(r=de,r!==null){switch(i&-i){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|i)?0:s,s!==0&&s!==o.retryLane&&(o.retryLane=s,Ct(e,s),tt(r,e,s,-1))}return Na(),r=Oo(Error(k(421))),qr(e,t,i,r)}return s.data==="$?"?(t.flags|=128,t.child=e.child,t=mf.bind(null,e),s._reactRetry=t,null):(e=o.treeContext,Me=zt(s.nextSibling),He=t,Q=!0,qe=null,e!==null&&(We[Be++]=mt,We[Be++]=gt,We[Be++]=nn,mt=e.id,gt=e.overflow,nn=t),t=Ca(t,r.children),t.flags|=4096,t)}function Il(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),gi(e.return,t,n)}function zo(e,t,n,r,s){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=s)}function vd(e,t,n){var r=t.pendingProps,s=r.revealOrder,o=r.tail;if(ke(e,t,r.children,n),r=Z.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Il(e,n,t);else if(e.tag===19)Il(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(J(Z,r),!(t.mode&1))t.memoizedState=null;else switch(s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&Ms(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),zo(t,!1,s,n,o);break;case"backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&Ms(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}zo(t,!0,n,null,o);break;case"together":zo(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ys(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function xt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(k(153));if(t.child!==null){for(e=t.child,n=_t(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=_t(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function nf(e,t,n){switch(t.tag){case 3:gd(t),Tn();break;case 5:Wu(t);break;case 1:Fe(t.type)&&Ts(t);break;case 4:pa(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,s=t.memoizedProps.value;J(Os,r._currentValue),r._currentValue=s;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(J(Z,Z.current&1),t.flags|=128,null):n&t.child.childLanes?yd(e,t,n):(J(Z,Z.current&1),e=xt(e,t,n),e!==null?e.sibling:null);J(Z,Z.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return vd(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),J(Z,Z.current),r)break;return null;case 22:case 23:return t.lanes=0,fd(e,t,n)}return xt(e,t,n)}var wd,bi,Cd,xd;wd=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};bi=function(){};Cd=function(e,t,n,r){var s=e.memoizedProps;if(s!==r){e=t.stateNode,Yt(ct.current);var o=null;switch(n){case"input":s=Jo(e,s),r=Jo(e,r),o=[];break;case"select":s=ee({},s,{value:void 0}),r=ee({},r,{value:void 0}),o=[];break;case"textarea":s=Xo(e,s),r=Xo(e,r),o=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Ps)}Yo(n,r);var i;n=null;for(c in s)if(!r.hasOwnProperty(c)&&s.hasOwnProperty(c)&&s[c]!=null)if(c==="style"){var a=s[c];for(i in a)a.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(gr.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in r){var l=r[c];if(a=s!=null?s[c]:void 0,r.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(i in a)!a.hasOwnProperty(i)||l&&l.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in l)l.hasOwnProperty(i)&&a[i]!==l[i]&&(n||(n={}),n[i]=l[i])}else n||(o||(o=[]),o.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(o=o||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(o=o||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(gr.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&K("scroll",e),o||a===l||(o=[])):(o=o||[]).push(c,l))}n&&(o=o||[]).push("style",n);var c=o;(t.updateQueue=c)&&(t.flags|=4)}};xd=function(e,t,n,r){n!==r&&(t.flags|=4)};function Yn(e,t){if(!Q)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function we(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function rf(e,t,n){var r=t.pendingProps;switch(oa(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return we(t),null;case 1:return Fe(t.type)&&As(),we(t),null;case 3:return r=t.stateNode,In(),G(Te),G(xe),fa(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Yr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,qe!==null&&(Ti(qe),qe=null))),bi(e,t),we(t),null;case 5:ha(t);var s=Yt(Lr.current);if(n=t.type,e!==null&&t.stateNode!=null)Cd(e,t,n,r,s),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(k(166));return we(t),null}if(e=Yt(ct.current),Yr(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[at]=t,r[Nr]=o,e=(t.mode&1)!==0,n){case"dialog":K("cancel",r),K("close",r);break;case"iframe":case"object":case"embed":K("load",r);break;case"video":case"audio":for(s=0;s<rr.length;s++)K(rr[s],r);break;case"source":K("error",r);break;case"img":case"image":case"link":K("error",r),K("load",r);break;case"details":K("toggle",r);break;case"input":Ua(r,o),K("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},K("invalid",r);break;case"textarea":Ba(r,o),K("invalid",r)}Yo(n,o),s=null;for(var i in o)if(o.hasOwnProperty(i)){var a=o[i];i==="children"?typeof a=="string"?r.textContent!==a&&(o.suppressHydrationWarning!==!0&&Qr(r.textContent,a,e),s=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&Qr(r.textContent,a,e),s=["children",""+a]):gr.hasOwnProperty(i)&&a!=null&&i==="onScroll"&&K("scroll",r)}switch(n){case"input":Vr(r),Wa(r,o,!0);break;case"textarea":Vr(r),Ja(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Ps)}r=s,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=s.nodeType===9?s:s.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Xc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[at]=t,e[Nr]=r,wd(e,t,!1,!1),t.stateNode=e;e:{switch(i=Zo(n,r),n){case"dialog":K("cancel",e),K("close",e),s=r;break;case"iframe":case"object":case"embed":K("load",e),s=r;break;case"video":case"audio":for(s=0;s<rr.length;s++)K(rr[s],e);s=r;break;case"source":K("error",e),s=r;break;case"img":case"image":case"link":K("error",e),K("load",e),s=r;break;case"details":K("toggle",e),s=r;break;case"input":Ua(e,r),s=Jo(e,r),K("invalid",e);break;case"option":s=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},s=ee({},r,{value:void 0}),K("invalid",e);break;case"textarea":Ba(e,r),s=Xo(e,r),K("invalid",e);break;default:s=r}Yo(n,s),a=s;for(o in a)if(a.hasOwnProperty(o)){var l=a[o];o==="style"?Zc(e,l):o==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Qc(e,l)):o==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&yr(e,l):typeof l=="number"&&yr(e,""+l):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(gr.hasOwnProperty(o)?l!=null&&o==="onScroll"&&K("scroll",e):l!=null&&Wi(e,o,l,i))}switch(n){case"input":Vr(e),Wa(e,r,!1);break;case"textarea":Vr(e),Ja(e);break;case"option":r.value!=null&&e.setAttribute("value",""+$t(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?bn(e,!!r.multiple,o,!1):r.defaultValue!=null&&bn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(e.onclick=Ps)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return we(t),null;case 6:if(e&&t.stateNode!=null)xd(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(k(166));if(n=Yt(Lr.current),Yt(ct.current),Yr(t)){if(r=t.stateNode,n=t.memoizedProps,r[at]=t,(o=r.nodeValue!==n)&&(e=He,e!==null))switch(e.tag){case 3:Qr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Qr(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[at]=t,t.stateNode=r}return we(t),null;case 13:if(G(Z),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Q&&Me!==null&&t.mode&1&&!(t.flags&128))Hu(),Tn(),t.flags|=98560,o=!1;else if(o=Yr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(k(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(k(317));o[at]=t}else Tn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;we(t),o=!1}else qe!==null&&(Ti(qe),qe=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||Z.current&1?le===0&&(le=3):Na())),t.updateQueue!==null&&(t.flags|=4),we(t),null);case 4:return In(),bi(e,t),e===null&&br(t.stateNode.containerInfo),we(t),null;case 10:return ca(t.type._context),we(t),null;case 17:return Fe(t.type)&&As(),we(t),null;case 19:if(G(Z),o=t.memoizedState,o===null)return we(t),null;if(r=(t.flags&128)!==0,i=o.rendering,i===null)if(r)Yn(o,!1);else{if(le!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=Ms(e),i!==null){for(t.flags|=128,Yn(o,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,i=o.alternate,i===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,o.type=i.type,e=i.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return J(Z,Z.current&1|2),t.child}e=e.sibling}o.tail!==null&&re()>zn&&(t.flags|=128,r=!0,Yn(o,!1),t.lanes=4194304)}else{if(!r)if(e=Ms(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Yn(o,!0),o.tail===null&&o.tailMode==="hidden"&&!i.alternate&&!Q)return we(t),null}else 2*re()-o.renderingStartTime>zn&&n!==1073741824&&(t.flags|=128,r=!0,Yn(o,!1),t.lanes=4194304);o.isBackwards?(i.sibling=t.child,t.child=i):(n=o.last,n!==null?n.sibling=i:t.child=i,o.last=i)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=re(),t.sibling=null,n=Z.current,J(Z,r?n&1|2:n&1),t):(we(t),null);case 22:case 23:return ja(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ze&1073741824&&(we(t),t.subtreeFlags&6&&(t.flags|=8192)):we(t),null;case 24:return null;case 25:return null}throw Error(k(156,t.tag))}function sf(e,t){switch(oa(t),t.tag){case 1:return Fe(t.type)&&As(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return In(),G(Te),G(xe),fa(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return ha(t),null;case 13:if(G(Z),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(k(340));Tn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return G(Z),null;case 4:return In(),null;case 10:return ca(t.type._context),null;case 22:case 23:return ja(),null;case 24:return null;default:return null}}var es=!1,Ce=!1,of=typeof WeakSet=="function"?WeakSet:Set,L=null;function Sn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ne(e,t,r)}else n.current=null}function ji(e,t,n){try{n()}catch(r){ne(e,t,r)}}var Ol=!1;function af(e,t){if(li=Es,e=Nu(),ra(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var i=0,a=-1,l=-1,c=0,u=0,h=e,f=null;t:for(;;){for(var v;h!==n||s!==0&&h.nodeType!==3||(a=i+s),h!==o||r!==0&&h.nodeType!==3||(l=i+r),h.nodeType===3&&(i+=h.nodeValue.length),(v=h.firstChild)!==null;)f=h,h=v;for(;;){if(h===e)break t;if(f===n&&++c===s&&(a=i),f===o&&++u===r&&(l=i),(v=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=v}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(ci={focusedElem:e,selectionRange:n},Es=!1,L=t;L!==null;)if(t=L,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,L=e;else for(;L!==null;){t=L;try{var y=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var C=y.memoizedProps,T=y.memoizedState,g=t.stateNode,p=g.getSnapshotBeforeUpdate(t.elementType===t.type?C:Ye(t.type,C),T);g.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(k(163))}}catch(w){ne(t,t.return,w)}if(e=t.sibling,e!==null){e.return=t.return,L=e;break}L=t.return}return y=Ol,Ol=!1,y}function dr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&e)===e){var o=s.destroy;s.destroy=void 0,o!==void 0&&ji(t,n,o)}s=s.next}while(s!==r)}}function so(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Ni(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Sd(e){var t=e.alternate;t!==null&&(e.alternate=null,Sd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[at],delete t[Nr],delete t[pi],delete t[Vh],delete t[Uh])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function kd(e){return e.tag===5||e.tag===3||e.tag===4}function zl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||kd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ei(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ps));else if(r!==4&&(e=e.child,e!==null))for(Ei(e,t,n),e=e.sibling;e!==null;)Ei(e,t,n),e=e.sibling}function Li(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Li(e,t,n),e=e.sibling;e!==null;)Li(e,t,n),e=e.sibling}var pe=null,Ze=!1;function jt(e,t,n){for(n=n.child;n!==null;)bd(e,t,n),n=n.sibling}function bd(e,t,n){if(lt&&typeof lt.onCommitFiberUnmount=="function")try{lt.onCommitFiberUnmount(Qs,n)}catch{}switch(n.tag){case 5:Ce||Sn(n,t);case 6:var r=pe,s=Ze;pe=null,jt(e,t,n),pe=r,Ze=s,pe!==null&&(Ze?(e=pe,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):pe.removeChild(n.stateNode));break;case 18:pe!==null&&(Ze?(e=pe,n=n.stateNode,e.nodeType===8?Ro(e.parentNode,n):e.nodeType===1&&Ro(e,n),xr(e)):Ro(pe,n.stateNode));break;case 4:r=pe,s=Ze,pe=n.stateNode.containerInfo,Ze=!0,jt(e,t,n),pe=r,Ze=s;break;case 0:case 11:case 14:case 15:if(!Ce&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var o=s,i=o.destroy;o=o.tag,i!==void 0&&(o&2||o&4)&&ji(n,t,i),s=s.next}while(s!==r)}jt(e,t,n);break;case 1:if(!Ce&&(Sn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){ne(n,t,a)}jt(e,t,n);break;case 21:jt(e,t,n);break;case 22:n.mode&1?(Ce=(r=Ce)||n.memoizedState!==null,jt(e,t,n),Ce=r):jt(e,t,n);break;default:jt(e,t,n)}}function Dl(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new of),t.forEach(function(r){var s=gf.bind(null,e,r);n.has(r)||(n.add(r),r.then(s,s))})}}function Qe(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var o=e,i=t,a=i;e:for(;a!==null;){switch(a.tag){case 5:pe=a.stateNode,Ze=!1;break e;case 3:pe=a.stateNode.containerInfo,Ze=!0;break e;case 4:pe=a.stateNode.containerInfo,Ze=!0;break e}a=a.return}if(pe===null)throw Error(k(160));bd(o,i,s),pe=null,Ze=!1;var l=s.alternate;l!==null&&(l.return=null),s.return=null}catch(c){ne(s,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)jd(t,e),t=t.sibling}function jd(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Qe(t,e),rt(e),r&4){try{dr(3,e,e.return),so(3,e)}catch(C){ne(e,e.return,C)}try{dr(5,e,e.return)}catch(C){ne(e,e.return,C)}}break;case 1:Qe(t,e),rt(e),r&512&&n!==null&&Sn(n,n.return);break;case 5:if(Qe(t,e),rt(e),r&512&&n!==null&&Sn(n,n.return),e.flags&32){var s=e.stateNode;try{yr(s,"")}catch(C){ne(e,e.return,C)}}if(r&4&&(s=e.stateNode,s!=null)){var o=e.memoizedProps,i=n!==null?n.memoizedProps:o,a=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&Kc(s,o),Zo(a,i);var c=Zo(a,o);for(i=0;i<l.length;i+=2){var u=l[i],h=l[i+1];u==="style"?Zc(s,h):u==="dangerouslySetInnerHTML"?Qc(s,h):u==="children"?yr(s,h):Wi(s,u,h,c)}switch(a){case"input":Ko(s,o);break;case"textarea":Gc(s,o);break;case"select":var f=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!o.multiple;var v=o.value;v!=null?bn(s,!!o.multiple,v,!1):f!==!!o.multiple&&(o.defaultValue!=null?bn(s,!!o.multiple,o.defaultValue,!0):bn(s,!!o.multiple,o.multiple?[]:"",!1))}s[Nr]=o}catch(C){ne(e,e.return,C)}}break;case 6:if(Qe(t,e),rt(e),r&4){if(e.stateNode===null)throw Error(k(162));s=e.stateNode,o=e.memoizedProps;try{s.nodeValue=o}catch(C){ne(e,e.return,C)}}break;case 3:if(Qe(t,e),rt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{xr(t.containerInfo)}catch(C){ne(e,e.return,C)}break;case 4:Qe(t,e),rt(e);break;case 13:Qe(t,e),rt(e),s=e.child,s.flags&8192&&(o=s.memoizedState!==null,s.stateNode.isHidden=o,!o||s.alternate!==null&&s.alternate.memoizedState!==null||(ka=re())),r&4&&Dl(e);break;case 22:if(u=n!==null&&n.memoizedState!==null,e.mode&1?(Ce=(c=Ce)||u,Qe(t,e),Ce=c):Qe(t,e),rt(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!u&&e.mode&1)for(L=e,u=e.child;u!==null;){for(h=L=u;L!==null;){switch(f=L,v=f.child,f.tag){case 0:case 11:case 14:case 15:dr(4,f,f.return);break;case 1:Sn(f,f.return);var y=f.stateNode;if(typeof y.componentWillUnmount=="function"){r=f,n=f.return;try{t=r,y.props=t.memoizedProps,y.state=t.memoizedState,y.componentWillUnmount()}catch(C){ne(r,n,C)}}break;case 5:Sn(f,f.return);break;case 22:if(f.memoizedState!==null){Hl(h);continue}}v!==null?(v.return=f,L=v):Hl(h)}u=u.sibling}e:for(u=null,h=e;;){if(h.tag===5){if(u===null){u=h;try{s=h.stateNode,c?(o=s.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=h.stateNode,l=h.memoizedProps.style,i=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Yc("display",i))}catch(C){ne(e,e.return,C)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(C){ne(e,e.return,C)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Qe(t,e),rt(e),r&4&&Dl(e);break;case 21:break;default:Qe(t,e),rt(e)}}function rt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(kd(n)){var r=n;break e}n=n.return}throw Error(k(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(yr(s,""),r.flags&=-33);var o=zl(e);Li(e,o,s);break;case 3:case 4:var i=r.stateNode.containerInfo,a=zl(e);Ei(e,a,i);break;default:throw Error(k(161))}}catch(l){ne(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function lf(e,t,n){L=e,Nd(e)}function Nd(e,t,n){for(var r=(e.mode&1)!==0;L!==null;){var s=L,o=s.child;if(s.tag===22&&r){var i=s.memoizedState!==null||es;if(!i){var a=s.alternate,l=a!==null&&a.memoizedState!==null||Ce;a=es;var c=Ce;if(es=i,(Ce=l)&&!c)for(L=s;L!==null;)i=L,l=i.child,i.tag===22&&i.memoizedState!==null?_l(s):l!==null?(l.return=i,L=l):_l(s);for(;o!==null;)L=o,Nd(o),o=o.sibling;L=s,es=a,Ce=c}Ml(e)}else s.subtreeFlags&8772&&o!==null?(o.return=s,L=o):Ml(e)}}function Ml(e){for(;L!==null;){var t=L;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Ce||so(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Ce)if(n===null)r.componentDidMount();else{var s=t.elementType===t.type?n.memoizedProps:Ye(t.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Sl(t,o,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Sl(t,i,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&xr(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(k(163))}Ce||t.flags&512&&Ni(t)}catch(f){ne(t,t.return,f)}}if(t===e){L=null;break}if(n=t.sibling,n!==null){n.return=t.return,L=n;break}L=t.return}}function Hl(e){for(;L!==null;){var t=L;if(t===e){L=null;break}var n=t.sibling;if(n!==null){n.return=t.return,L=n;break}L=t.return}}function _l(e){for(;L!==null;){var t=L;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{so(4,t)}catch(l){ne(t,n,l)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var s=t.return;try{r.componentDidMount()}catch(l){ne(t,s,l)}}var o=t.return;try{Ni(t)}catch(l){ne(t,o,l)}break;case 5:var i=t.return;try{Ni(t)}catch(l){ne(t,i,l)}}}catch(l){ne(t,t.return,l)}if(t===e){L=null;break}var a=t.sibling;if(a!==null){a.return=t.return,L=a;break}L=t.return}}var cf=Math.ceil,$s=St.ReactCurrentDispatcher,xa=St.ReactCurrentOwner,Ke=St.ReactCurrentBatchConfig,V=0,de=null,oe=null,he=0,ze=0,kn=Wt(0),le=0,Tr=null,sn=0,oo=0,Sa=0,pr=null,Pe=null,ka=0,zn=1/0,ht=null,Vs=!1,Ri=null,Mt=null,ts=!1,Tt=null,Us=0,hr=0,Pi=null,vs=-1,ws=0;function be(){return V&6?re():vs!==-1?vs:vs=re()}function Ht(e){return e.mode&1?V&2&&he!==0?he&-he:Bh.transition!==null?(ws===0&&(ws=uu()),ws):(e=W,e!==0||(e=window.event,e=e===void 0?16:yu(e.type)),e):1}function tt(e,t,n,r){if(50<hr)throw hr=0,Pi=null,Error(k(185));Or(e,n,r),(!(V&2)||e!==de)&&(e===de&&(!(V&2)&&(oo|=n),le===4&&Pt(e,he)),Ie(e,r),n===1&&V===0&&!(t.mode&1)&&(zn=re()+500,to&&Bt()))}function Ie(e,t){var n=e.callbackNode;Bp(e,t);var r=Ns(e,e===de?he:0);if(r===0)n!==null&&Xa(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Xa(n),t===1)e.tag===0?Wh($l.bind(null,e)):zu($l.bind(null,e)),_h(function(){!(V&6)&&Bt()}),n=null;else{switch(du(r)){case 1:n=Xi;break;case 4:n=lu;break;case 16:n=js;break;case 536870912:n=cu;break;default:n=js}n=Id(n,Ed.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Ed(e,t){if(vs=-1,ws=0,V&6)throw Error(k(327));var n=e.callbackNode;if(Rn()&&e.callbackNode!==n)return null;var r=Ns(e,e===de?he:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Ws(e,r);else{t=r;var s=V;V|=2;var o=Rd();(de!==e||he!==t)&&(ht=null,zn=re()+500,Zt(e,t));do try{pf();break}catch(a){Ld(e,a)}while(!0);la(),$s.current=o,V=s,oe!==null?t=0:(de=null,he=0,t=le)}if(t!==0){if(t===2&&(s=ri(e),s!==0&&(r=s,t=Ai(e,s))),t===1)throw n=Tr,Zt(e,0),Pt(e,r),Ie(e,re()),n;if(t===6)Pt(e,r);else{if(s=e.current.alternate,!(r&30)&&!uf(s)&&(t=Ws(e,r),t===2&&(o=ri(e),o!==0&&(r=o,t=Ai(e,o))),t===1))throw n=Tr,Zt(e,0),Pt(e,r),Ie(e,re()),n;switch(e.finishedWork=s,e.finishedLanes=r,t){case 0:case 1:throw Error(k(345));case 2:Gt(e,Pe,ht);break;case 3:if(Pt(e,r),(r&130023424)===r&&(t=ka+500-re(),10<t)){if(Ns(e,0)!==0)break;if(s=e.suspendedLanes,(s&r)!==r){be(),e.pingedLanes|=e.suspendedLanes&s;break}e.timeoutHandle=di(Gt.bind(null,e,Pe,ht),t);break}Gt(e,Pe,ht);break;case 4:if(Pt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,s=-1;0<r;){var i=31-et(r);o=1<<i,i=t[i],i>s&&(s=i),r&=~o}if(r=s,r=re()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*cf(r/1960))-r,10<r){e.timeoutHandle=di(Gt.bind(null,e,Pe,ht),r);break}Gt(e,Pe,ht);break;case 5:Gt(e,Pe,ht);break;default:throw Error(k(329))}}}return Ie(e,re()),e.callbackNode===n?Ed.bind(null,e):null}function Ai(e,t){var n=pr;return e.current.memoizedState.isDehydrated&&(Zt(e,t).flags|=256),e=Ws(e,t),e!==2&&(t=Pe,Pe=n,t!==null&&Ti(t)),e}function Ti(e){Pe===null?Pe=e:Pe.push.apply(Pe,e)}function uf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],o=s.getSnapshot;s=s.value;try{if(!nt(o(),s))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Pt(e,t){for(t&=~Sa,t&=~oo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-et(t),r=1<<n;e[n]=-1,t&=~r}}function $l(e){if(V&6)throw Error(k(327));Rn();var t=Ns(e,0);if(!(t&1))return Ie(e,re()),null;var n=Ws(e,t);if(e.tag!==0&&n===2){var r=ri(e);r!==0&&(t=r,n=Ai(e,r))}if(n===1)throw n=Tr,Zt(e,0),Pt(e,t),Ie(e,re()),n;if(n===6)throw Error(k(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Gt(e,Pe,ht),Ie(e,re()),null}function ba(e,t){var n=V;V|=1;try{return e(t)}finally{V=n,V===0&&(zn=re()+500,to&&Bt())}}function on(e){Tt!==null&&Tt.tag===0&&!(V&6)&&Rn();var t=V;V|=1;var n=Ke.transition,r=W;try{if(Ke.transition=null,W=1,e)return e()}finally{W=r,Ke.transition=n,V=t,!(V&6)&&Bt()}}function ja(){ze=kn.current,G(kn)}function Zt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Hh(n)),oe!==null)for(n=oe.return;n!==null;){var r=n;switch(oa(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&As();break;case 3:In(),G(Te),G(xe),fa();break;case 5:ha(r);break;case 4:In();break;case 13:G(Z);break;case 19:G(Z);break;case 10:ca(r.type._context);break;case 22:case 23:ja()}n=n.return}if(de=e,oe=e=_t(e.current,null),he=ze=t,le=0,Tr=null,Sa=oo=sn=0,Pe=pr=null,Qt!==null){for(t=0;t<Qt.length;t++)if(n=Qt[t],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,o=n.pending;if(o!==null){var i=o.next;o.next=s,r.next=i}n.pending=r}Qt=null}return e}function Ld(e,t){do{var n=oe;try{if(la(),ms.current=_s,Hs){for(var r=q.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Hs=!1}if(rn=0,ue=ae=q=null,ur=!1,Rr=0,xa.current=null,n===null||n.return===null){le=1,Tr=t,oe=null;break}e:{var o=e,i=n.return,a=n,l=t;if(t=he,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var v=Ll(i);if(v!==null){v.flags&=-257,Rl(v,i,a,o,t),v.mode&1&&El(o,c,t),t=v,l=c;var y=t.updateQueue;if(y===null){var C=new Set;C.add(l),t.updateQueue=C}else y.add(l);break e}else{if(!(t&1)){El(o,c,t),Na();break e}l=Error(k(426))}}else if(Q&&a.mode&1){var T=Ll(i);if(T!==null){!(T.flags&65536)&&(T.flags|=256),Rl(T,i,a,o,t),ia(On(l,a));break e}}o=l=On(l,a),le!==4&&(le=2),pr===null?pr=[o]:pr.push(o),o=i;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var g=dd(o,l,t);xl(o,g);break e;case 1:a=l;var p=o.type,m=o.stateNode;if(!(o.flags&128)&&(typeof p.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Mt===null||!Mt.has(m)))){o.flags|=65536,t&=-t,o.lanes|=t;var w=pd(o,a,t);xl(o,w);break e}}o=o.return}while(o!==null)}Ad(n)}catch(S){t=S,oe===n&&n!==null&&(oe=n=n.return);continue}break}while(!0)}function Rd(){var e=$s.current;return $s.current=_s,e===null?_s:e}function Na(){(le===0||le===3||le===2)&&(le=4),de===null||!(sn&268435455)&&!(oo&268435455)||Pt(de,he)}function Ws(e,t){var n=V;V|=2;var r=Rd();(de!==e||he!==t)&&(ht=null,Zt(e,t));do try{df();break}catch(s){Ld(e,s)}while(!0);if(la(),V=n,$s.current=r,oe!==null)throw Error(k(261));return de=null,he=0,le}function df(){for(;oe!==null;)Pd(oe)}function pf(){for(;oe!==null&&!zp();)Pd(oe)}function Pd(e){var t=Fd(e.alternate,e,ze);e.memoizedProps=e.pendingProps,t===null?Ad(e):oe=t,xa.current=null}function Ad(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=sf(n,t),n!==null){n.flags&=32767,oe=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{le=6,oe=null;return}}else if(n=rf(n,t,ze),n!==null){oe=n;return}if(t=t.sibling,t!==null){oe=t;return}oe=t=e}while(t!==null);le===0&&(le=5)}function Gt(e,t,n){var r=W,s=Ke.transition;try{Ke.transition=null,W=1,hf(e,t,n,r)}finally{Ke.transition=s,W=r}return null}function hf(e,t,n,r){do Rn();while(Tt!==null);if(V&6)throw Error(k(327));n=e.finishedWork;var s=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(k(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Jp(e,o),e===de&&(oe=de=null,he=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ts||(ts=!0,Id(js,function(){return Rn(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=Ke.transition,Ke.transition=null;var i=W;W=1;var a=V;V|=4,xa.current=null,af(e,n),jd(n,e),Th(ci),Es=!!li,ci=li=null,e.current=n,lf(n),Dp(),V=a,W=i,Ke.transition=o}else e.current=n;if(ts&&(ts=!1,Tt=e,Us=s),o=e.pendingLanes,o===0&&(Mt=null),_p(n.stateNode),Ie(e,re()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)s=t[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(Vs)throw Vs=!1,e=Ri,Ri=null,e;return Us&1&&e.tag!==0&&Rn(),o=e.pendingLanes,o&1?e===Pi?hr++:(hr=0,Pi=e):hr=0,Bt(),null}function Rn(){if(Tt!==null){var e=du(Us),t=Ke.transition,n=W;try{if(Ke.transition=null,W=16>e?16:e,Tt===null)var r=!1;else{if(e=Tt,Tt=null,Us=0,V&6)throw Error(k(331));var s=V;for(V|=4,L=e.current;L!==null;){var o=L,i=o.child;if(L.flags&16){var a=o.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(L=c;L!==null;){var u=L;switch(u.tag){case 0:case 11:case 15:dr(8,u,o)}var h=u.child;if(h!==null)h.return=u,L=h;else for(;L!==null;){u=L;var f=u.sibling,v=u.return;if(Sd(u),u===c){L=null;break}if(f!==null){f.return=v,L=f;break}L=v}}}var y=o.alternate;if(y!==null){var C=y.child;if(C!==null){y.child=null;do{var T=C.sibling;C.sibling=null,C=T}while(C!==null)}}L=o}}if(o.subtreeFlags&2064&&i!==null)i.return=o,L=i;else e:for(;L!==null;){if(o=L,o.flags&2048)switch(o.tag){case 0:case 11:case 15:dr(9,o,o.return)}var g=o.sibling;if(g!==null){g.return=o.return,L=g;break e}L=o.return}}var p=e.current;for(L=p;L!==null;){i=L;var m=i.child;if(i.subtreeFlags&2064&&m!==null)m.return=i,L=m;else e:for(i=p;L!==null;){if(a=L,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:so(9,a)}}catch(S){ne(a,a.return,S)}if(a===i){L=null;break e}var w=a.sibling;if(w!==null){w.return=a.return,L=w;break e}L=a.return}}if(V=s,Bt(),lt&&typeof lt.onPostCommitFiberRoot=="function")try{lt.onPostCommitFiberRoot(Qs,e)}catch{}r=!0}return r}finally{W=n,Ke.transition=t}}return!1}function Vl(e,t,n){t=On(n,t),t=dd(e,t,1),e=Dt(e,t,1),t=be(),e!==null&&(Or(e,1,t),Ie(e,t))}function ne(e,t,n){if(e.tag===3)Vl(e,e,n);else for(;t!==null;){if(t.tag===3){Vl(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Mt===null||!Mt.has(r))){e=On(n,e),e=pd(t,e,1),t=Dt(t,e,1),e=be(),t!==null&&(Or(t,1,e),Ie(t,e));break}}t=t.return}}function ff(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=be(),e.pingedLanes|=e.suspendedLanes&n,de===e&&(he&n)===n&&(le===4||le===3&&(he&130023424)===he&&500>re()-ka?Zt(e,0):Sa|=n),Ie(e,t)}function Td(e,t){t===0&&(e.mode&1?(t=Br,Br<<=1,!(Br&130023424)&&(Br=4194304)):t=1);var n=be();e=Ct(e,t),e!==null&&(Or(e,t,n),Ie(e,n))}function mf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Td(e,n)}function gf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(k(314))}r!==null&&r.delete(t),Td(e,n)}var Fd;Fd=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Te.current)Ae=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Ae=!1,nf(e,t,n);Ae=!!(e.flags&131072)}else Ae=!1,Q&&t.flags&1048576&&Du(t,Is,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;ys(e,t),e=t.pendingProps;var s=An(t,xe.current);Ln(t,n),s=ga(null,t,r,e,s,n);var o=ya();return t.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Fe(r)?(o=!0,Ts(t)):o=!1,t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,da(t),s.updater=ro,t.stateNode=s,s._reactInternals=t,vi(t,r,e,n),t=xi(null,t,r,!0,o,n)):(t.tag=0,Q&&o&&sa(t),ke(null,t,s,n),t=t.child),t;case 16:r=t.elementType;e:{switch(ys(e,t),e=t.pendingProps,s=r._init,r=s(r._payload),t.type=r,s=t.tag=vf(r),e=Ye(r,e),s){case 0:t=Ci(null,t,r,e,n);break e;case 1:t=Tl(null,t,r,e,n);break e;case 11:t=Pl(null,t,r,e,n);break e;case 14:t=Al(null,t,r,Ye(r.type,e),n);break e}throw Error(k(306,r,""))}return t;case 0:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:Ye(r,s),Ci(e,t,r,s,n);case 1:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:Ye(r,s),Tl(e,t,r,s,n);case 3:e:{if(gd(t),e===null)throw Error(k(387));r=t.pendingProps,o=t.memoizedState,s=o.element,Uu(e,t),Ds(t,r,null,n);var i=t.memoizedState;if(r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){s=On(Error(k(423)),t),t=Fl(e,t,r,n,s);break e}else if(r!==s){s=On(Error(k(424)),t),t=Fl(e,t,r,n,s);break e}else for(Me=zt(t.stateNode.containerInfo.firstChild),He=t,Q=!0,qe=null,n=$u(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Tn(),r===s){t=xt(e,t,n);break e}ke(e,t,r,n)}t=t.child}return t;case 5:return Wu(t),e===null&&mi(t),r=t.type,s=t.pendingProps,o=e!==null?e.memoizedProps:null,i=s.children,ui(r,s)?i=null:o!==null&&ui(r,o)&&(t.flags|=32),md(e,t),ke(e,t,i,n),t.child;case 6:return e===null&&mi(t),null;case 13:return yd(e,t,n);case 4:return pa(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Fn(t,null,r,n):ke(e,t,r,n),t.child;case 11:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:Ye(r,s),Pl(e,t,r,s,n);case 7:return ke(e,t,t.pendingProps,n),t.child;case 8:return ke(e,t,t.pendingProps.children,n),t.child;case 12:return ke(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,s=t.pendingProps,o=t.memoizedProps,i=s.value,J(Os,r._currentValue),r._currentValue=i,o!==null)if(nt(o.value,i)){if(o.children===s.children&&!Te.current){t=xt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var a=o.dependencies;if(a!==null){i=o.child;for(var l=a.firstContext;l!==null;){if(l.context===r){if(o.tag===1){l=yt(-1,n&-n),l.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),gi(o.return,n,t),a.lanes|=n;break}l=l.next}}else if(o.tag===10)i=o.type===t.type?null:o.child;else if(o.tag===18){if(i=o.return,i===null)throw Error(k(341));i.lanes|=n,a=i.alternate,a!==null&&(a.lanes|=n),gi(i,n,t),i=o.sibling}else i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===t){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}ke(e,t,s.children,n),t=t.child}return t;case 9:return s=t.type,r=t.pendingProps.children,Ln(t,n),s=Ge(s),r=r(s),t.flags|=1,ke(e,t,r,n),t.child;case 14:return r=t.type,s=Ye(r,t.pendingProps),s=Ye(r.type,s),Al(e,t,r,s,n);case 15:return hd(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:Ye(r,s),ys(e,t),t.tag=1,Fe(r)?(e=!0,Ts(t)):e=!1,Ln(t,n),ud(t,r,s),vi(t,r,s,n),xi(null,t,r,!0,e,n);case 19:return vd(e,t,n);case 22:return fd(e,t,n)}throw Error(k(156,t.tag))};function Id(e,t){return au(e,t)}function yf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Je(e,t,n,r){return new yf(e,t,n,r)}function Ea(e){return e=e.prototype,!(!e||!e.isReactComponent)}function vf(e){if(typeof e=="function")return Ea(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ji)return 11;if(e===Ki)return 14}return 2}function _t(e,t){var n=e.alternate;return n===null?(n=Je(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Cs(e,t,n,r,s,o){var i=2;if(r=e,typeof e=="function")Ea(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case hn:return qt(n.children,s,o,t);case Bi:i=8,s|=8;break;case Vo:return e=Je(12,n,t,s|2),e.elementType=Vo,e.lanes=o,e;case Uo:return e=Je(13,n,t,s),e.elementType=Uo,e.lanes=o,e;case Wo:return e=Je(19,n,t,s),e.elementType=Wo,e.lanes=o,e;case Wc:return io(n,s,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Vc:i=10;break e;case Uc:i=9;break e;case Ji:i=11;break e;case Ki:i=14;break e;case Et:i=16,r=null;break e}throw Error(k(130,e==null?e:typeof e,""))}return t=Je(i,n,t,s),t.elementType=e,t.type=r,t.lanes=o,t}function qt(e,t,n,r){return e=Je(7,e,r,t),e.lanes=n,e}function io(e,t,n,r){return e=Je(22,e,r,t),e.elementType=Wc,e.lanes=n,e.stateNode={isHidden:!1},e}function Do(e,t,n){return e=Je(6,e,null,t),e.lanes=n,e}function Mo(e,t,n){return t=Je(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function wf(e,t,n,r,s){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=vo(0),this.expirationTimes=vo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vo(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function La(e,t,n,r,s,o,i,a,l){return e=new wf(e,t,n,a,l),t===1?(t=1,o===!0&&(t|=8)):t=0,o=Je(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},da(o),e}function Cf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:pn,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Od(e){if(!e)return Vt;e=e._reactInternals;e:{if(ln(e)!==e||e.tag!==1)throw Error(k(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Fe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(k(171))}if(e.tag===1){var n=e.type;if(Fe(n))return Ou(e,n,t)}return t}function zd(e,t,n,r,s,o,i,a,l){return e=La(n,r,!0,e,s,o,i,a,l),e.context=Od(null),n=e.current,r=be(),s=Ht(n),o=yt(r,s),o.callback=t??null,Dt(n,o,s),e.current.lanes=s,Or(e,s,r),Ie(e,r),e}function ao(e,t,n,r){var s=t.current,o=be(),i=Ht(s);return n=Od(n),t.context===null?t.context=n:t.pendingContext=n,t=yt(o,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Dt(s,t,i),e!==null&&(tt(e,s,i,o),fs(e,s,i)),i}function Bs(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Ul(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ra(e,t){Ul(e,t),(e=e.alternate)&&Ul(e,t)}function xf(){return null}var Dd=typeof reportError=="function"?reportError:function(e){console.error(e)};function Pa(e){this._internalRoot=e}lo.prototype.render=Pa.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(k(409));ao(e,t,null,null)};lo.prototype.unmount=Pa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;on(function(){ao(null,e,null,null)}),t[wt]=null}};function lo(e){this._internalRoot=e}lo.prototype.unstable_scheduleHydration=function(e){if(e){var t=fu();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Rt.length&&t!==0&&t<Rt[n].priority;n++);Rt.splice(n,0,e),n===0&&gu(e)}};function Aa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function co(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Wl(){}function Sf(e,t,n,r,s){if(s){if(typeof r=="function"){var o=r;r=function(){var c=Bs(i);o.call(c)}}var i=zd(t,r,e,0,null,!1,!1,"",Wl);return e._reactRootContainer=i,e[wt]=i.current,br(e.nodeType===8?e.parentNode:e),on(),i}for(;s=e.lastChild;)e.removeChild(s);if(typeof r=="function"){var a=r;r=function(){var c=Bs(l);a.call(c)}}var l=La(e,0,!1,null,null,!1,!1,"",Wl);return e._reactRootContainer=l,e[wt]=l.current,br(e.nodeType===8?e.parentNode:e),on(function(){ao(t,l,n,r)}),l}function uo(e,t,n,r,s){var o=n._reactRootContainer;if(o){var i=o;if(typeof s=="function"){var a=s;s=function(){var l=Bs(i);a.call(l)}}ao(t,i,e,s)}else i=Sf(n,t,e,s,r);return Bs(i)}pu=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=nr(t.pendingLanes);n!==0&&(Qi(t,n|1),Ie(t,re()),!(V&6)&&(zn=re()+500,Bt()))}break;case 13:on(function(){var r=Ct(e,1);if(r!==null){var s=be();tt(r,e,1,s)}}),Ra(e,1)}};Yi=function(e){if(e.tag===13){var t=Ct(e,134217728);if(t!==null){var n=be();tt(t,e,134217728,n)}Ra(e,134217728)}};hu=function(e){if(e.tag===13){var t=Ht(e),n=Ct(e,t);if(n!==null){var r=be();tt(n,e,t,r)}Ra(e,t)}};fu=function(){return W};mu=function(e,t){var n=W;try{return W=e,t()}finally{W=n}};ei=function(e,t,n){switch(t){case"input":if(Ko(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var s=eo(r);if(!s)throw Error(k(90));Jc(r),Ko(r,s)}}}break;case"textarea":Gc(e,n);break;case"select":t=n.value,t!=null&&bn(e,!!n.multiple,t,!1)}};tu=ba;nu=on;var kf={usingClientEntryPoint:!1,Events:[Dr,yn,eo,qc,eu,ba]},Zn={findFiberByHostInstance:Xt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},bf={bundleType:Zn.bundleType,version:Zn.version,rendererPackageName:Zn.rendererPackageName,rendererConfig:Zn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:St.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ou(e),e===null?null:e.stateNode},findFiberByHostInstance:Zn.findFiberByHostInstance||xf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ns=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ns.isDisabled&&ns.supportsFiber)try{Qs=ns.inject(bf),lt=ns}catch{}}$e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=kf;$e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Aa(t))throw Error(k(200));return Cf(e,t,null,n)};$e.createRoot=function(e,t){if(!Aa(e))throw Error(k(299));var n=!1,r="",s=Dd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=La(e,1,!1,null,null,n,!1,r,s),e[wt]=t.current,br(e.nodeType===8?e.parentNode:e),new Pa(t)};$e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(k(188)):(e=Object.keys(e).join(","),Error(k(268,e)));return e=ou(t),e=e===null?null:e.stateNode,e};$e.flushSync=function(e){return on(e)};$e.hydrate=function(e,t,n){if(!co(t))throw Error(k(200));return uo(null,e,t,!0,n)};$e.hydrateRoot=function(e,t,n){if(!Aa(e))throw Error(k(405));var r=n!=null&&n.hydratedSources||null,s=!1,o="",i=Dd;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=zd(t,null,e,1,n??null,s,!1,o,i),e[wt]=t.current,br(e),r)for(e=0;e<r.length;e++)n=r[e],s=n._getVersion,s=s(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,s]:t.mutableSourceEagerHydrationData.push(n,s);return new lo(t)};$e.render=function(e,t,n){if(!co(t))throw Error(k(200));return uo(null,e,t,!1,n)};$e.unmountComponentAtNode=function(e){if(!co(e))throw Error(k(40));return e._reactRootContainer?(on(function(){uo(null,null,e,!1,function(){e._reactRootContainer=null,e[wt]=null})}),!0):!1};$e.unstable_batchedUpdates=ba;$e.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!co(n))throw Error(k(200));if(e==null||e._reactInternals===void 0)throw Error(k(38));return uo(e,t,n,!1,r)};$e.version="18.3.1-next-f1338f8080-20240426";function Md(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Md)}catch(e){console.error(e)}}Md(),Mc.exports=$e;var jf=Mc.exports,Hd,Bl=jf;Hd=Bl.createRoot,Bl.hydrateRoot;const A=e=>typeof e=="string",qn=()=>{let e,t;const n=new Promise((r,s)=>{e=r,t=s});return n.resolve=e,n.reject=t,n},sr=e=>e==null?"":String(e),Nf=e=>A(e)&&/^[A-Za-z0-9_@.-]{1,128}$/.test(e)&&!e.includes("..")&&!["__proto__","constructor","prototype"].includes(e),Fi=e=>{var t;return(e==null?void 0:e.callbackApi)??((t=e==null?void 0:e.constructor)==null?void 0:t.callbackApi)},Ef=(e,t,n)=>{e.forEach(r=>{t[r]&&(n[r]=t[r])})},Lf=/###/g,Jl=e=>e&&e.includes("###")?e.replace(Lf,"."):e,Kl=e=>!e||typeof e!="object"&&typeof e!="function",fr=(e,t,n)=>{const r=A(t)?t.split("."):t;let s=0;for(;s<r.length-1;){if(Kl(e))return{};const o=Jl(r[s]);!e[o]&&n&&(e[o]=new n),Object.prototype.hasOwnProperty.call(e,o)?e=e[o]:e={},++s}return Kl(e)?{}:{obj:e,k:Jl(r[s])}},Gl=(e,t,n)=>{const{obj:r,k:s}=fr(e,t,Object);if(r!==void 0&&!(Array.isArray(r)&&s==="length")||t.length===1){r[s]=n;return}let o=t[t.length-1],i=t.slice(0,t.length-1),a=fr(e,i,Object);for(;a.obj===void 0&&i.length;)o=`${i[i.length-1]}.${o}`,i=i.slice(0,i.length-1),a=fr(e,i,Object),a!=null&&a.obj&&typeof a.obj[`${a.k}.${o}`]<"u"&&(a.obj=void 0);a.obj[`${a.k}.${o}`]=n},Rf=(e,t,n,r)=>{const{obj:s,k:o}=fr(e,t,Object);(!Object.prototype.hasOwnProperty.call(s,o)||!s[o])&&(s[o]=[]),s[o].push(n)},Js=(e,t)=>{const{obj:n,k:r}=fr(e,t);if(n&&Object.prototype.hasOwnProperty.call(n,r))return n[r]},Pf=(e,t,n)=>{const r=Js(e,n);return r!==void 0?r:Js(t,n)},Xl=e=>e===null||typeof e!="object"||e instanceof String,_d=(e,t,n)=>{for(const r in t)r!=="__proto__"&&r!=="constructor"&&(Object.prototype.hasOwnProperty.call(e,r)?Xl(e[r])||Xl(t[r])?n&&(e[r]=t[r]):_d(e[r],t[r],n):e[r]=t[r]);return e},Nt=e=>e.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,"\\$&"),Af={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Tf=e=>A(e)?e.replace(/[&<>"']/g,t=>Af[t]):e;class Ff{constructor(t){this.capacity=t,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(t){const n=this.regExpMap.get(t);if(n!==void 0)return n;const r=new RegExp(t);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(t,r),this.regExpQueue.push(t),r}}const If=[" ",",","?","!",";"],Of=new Ff(20),zf=(e,t,n)=>{t=t||"",n=n||"";const r=If.filter(i=>!t.includes(i)&&!n.includes(i));if(r.length===0)return!0;const s=Of.getRegExp(`(${r.map(i=>i==="?"?"\\?":i).join("|")})`);let o=!s.test(e);if(!o){const i=e.indexOf(n);i>0&&!s.test(e.substring(0,i))&&(o=!0)}return o},Ii=(e,t,n=".")=>{if(!e)return;if(e[t]||!n)return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0;const r=t.split(n);let s=e;for(let o=0;o<r.length;){if(!s||typeof s!="object")return;let i,a="";for(let l=o;l<r.length;++l)if(l!==o&&(a+=n),a+=r[l],i=s[a],(typeof i=="function"||a==="__proto__")&&!Object.prototype.hasOwnProperty.call(s,a)&&(i=void 0),i!==void 0){if(["string","number","boolean"].includes(typeof i)&&l<r.length-1)continue;o+=l-o+1;break}s=i}return s},Dn=e=>e==null?void 0:e.replace(/_/g,"-"),Df={type:"logger",log(e){this.output("log",e)},warn(e){this.output("warn",e)},error(e){this.output("error",e)},output(e,t){var n,r;(r=(n=console==null?void 0:console[e])==null?void 0:n.apply)==null||r.call(n,console,t)}};class Fr{constructor(t,n={}){this.init(t,n)}init(t,n={}){this.prefix=n.prefix||"i18next:",this.logger=t||Df,this.options=n,this.debug=n.debug,this.seen=new Set}log(...t){return this.forward(t,"log","",!0)}warn(...t){return this.forward(t,"warn","",!0)}error(...t){return this.forward(t,"error","")}deprecate(...t){return this.forward(t,"warn","WARNING DEPRECATED: ",!0)}once(t,n,...r){return!this.debug||this.seen.has(t)||this.seen.size>=1e3?null:(this.seen.add(t),this[n](...r))}forward(t,n,r,s){return s&&!this.debug?null:(t=t.map(o=>A(o)?o.replace(/[\r\n\x00-\x1F\x7F]/g," "):o),A(t[0])&&(t[0]=`${r}${this.prefix} ${t[0]}`),this.logger[n](t))}create(t){return new Fr(this.logger,{prefix:`${this.prefix}:${t}:`,...this.options})}clone(t){return t=t||this.options,t.prefix=t.prefix||this.prefix,new Fr(this.logger,t)}}var cn=new Fr;const Ql=new WeakSet;class po{constructor(){this.observers={}}on(t,n){return t.split(" ").forEach(r=>{this.observers[r]||(this.observers[r]=new Map);const s=this.observers[r].get(n)||0;this.observers[r].set(n,s+1)}),this}off(t,n){(typeof t=="string"?t.split(" "):[t]).forEach(r=>{if(this.observers[r]){if(!n){delete this.observers[r];return}this.observers[r].delete(n),Ql.has(n)&&this.observers[r].forEach((s,o)=>{o.listener===n&&this.observers[r].delete(o)})}})}once(t,n){const r=(...s)=>{this.off(t,r),n(...s)};return r.listener=n,Ql.add(n),this.on(t,r),this}emit(t,...n){this.observers[t]&&Array.from(this.observers[t].entries()).forEach(([s,o])=>{for(let i=0;i<o;i++)s(...n)}),this.observers["*"]&&Array.from(this.observers["*"].entries()).forEach(([s,o])=>{for(let i=0;i<o;i++)s(t,...n)})}}const Yl=new WeakSet,Ho=(e,...t)=>{if(t.some(n=>!A(n)))throw new TypeError(`${e}: pass language, namespace${e==="addResource"?" and key":""} as separate strings; the dotted form ('en.translation.key') was removed in i18next v27`)};class Zl extends po{constructor(t,n={ns:["translation"],defaultNS:"translation"},r=cn){super(),this.data=t||{},this.options=n,this.logger=r.create("resourceStore"),this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(t){this.options.ns.includes(t)||this.options.ns.push(t)}removeNamespaces(t){const n=this.options.ns.indexOf(t);n>-1&&this.options.ns.splice(n,1)}getResource(t,n,r,s={}){var c,u;const o=s.keySeparator!==void 0?s.keySeparator:this.options.keySeparator,i=s.ignoreJSONStructure!==void 0?s.ignoreJSONStructure:this.options.ignoreJSONStructure,a=[t,n];r&&(Array.isArray(r)?a.push(...r):A(r)&&o?a.push(...r.split(o)):a.push(r));const l=Js(this.data,a);return l!=null||!i||!A(r)?l:Ii((u=(c=this.data)==null?void 0:c[t])==null?void 0:u[n],r,o)}addResource(t,n,r,s,o={silent:!1}){Ho("addResource",t,n,r);const i=o.keySeparator!==void 0?o.keySeparator:this.options.keySeparator;let a=[t,n];r&&(a=a.concat(i?r.split(i):r)),this.addNamespaces(n),Gl(this.data,a,s),o.silent||this.emit("added",t,n,r,s)}addResources(t,n,r,s={silent:!1}){Ho("addResources",t,n),Object.keys(r||{}).forEach(o=>{o==="__proto__"||o==="constructor"||this.addResource(t,n,o,r[o],{silent:!0})}),s.silent||this.emit("added",t,n,r)}addResourceBundle(t,n,r,s,o,i={silent:!1,skipCopy:!1}){Ho("addResourceBundle",t,n);const a=[t,n];this.addNamespaces(n);let l=Js(this.data,a)||{};i.skipCopy||(r=JSON.parse(JSON.stringify(r))),s?_d(l,r,o):l={...l,...r},Gl(this.data,a,l),i.silent||this.emit("added",t,n,r)}removeResourceBundle(t,n){this.hasResourceBundle(t,n)&&delete this.data[t][n],this.removeNamespaces(n),this.emit("removed",t,n)}hasResourceBundle(t,n){return this.getResource(t,n)!==void 0}getResourceBundle(t,n){return n||(n=this.options.defaultNS),this.getResource(t,n)}getDataByLanguage(t){return this.data[t]}hasLanguageSomeTranslations(t){const n=this.getDataByLanguage(t);return!!(n&&Object.keys(n)||[]).find(s=>{const o=n[s];return Yl.has(o)?!0:!o||Object.keys(o).length===0?!1:(typeof o=="object"&&Yl.add(o),!0)})}toJSON(){return this.data}}const $d=Symbol("i18next/PATH_KEY");function Mf(){const e=[],t=Object.create(null);let n;return t.get=(r,s)=>{var o;return(o=n==null?void 0:n.revoke)==null||o.call(n),s===$d?e:(e.push(s),n=Proxy.revocable(r,t),n.proxy)},Proxy.revocable(Object.create(null),t).proxy}function en(e,t){const{[$d]:n}=e(Mf()),r=(t==null?void 0:t.keySeparator)||".",s=(t==null?void 0:t.nsSeparator)??":",o=(t==null?void 0:t.enableSelector)==="strict";if(n.length>1&&s){const i=t==null?void 0:t.ns,a=o?Array.isArray(i)?i:i?[i]:null:Array.isArray(i)?i:null;if(a&&(o?a:a.length>1?a.slice(1):[]).includes(n[0]))return`${n[0]}${s}${n.slice(1).join(r)}`}return n.join(r)}const ql=e=>e===0||typeof e=="bigint"&&!e,rs=e=>!A(e)&&typeof e!="boolean"&&typeof e!="number";class Ks extends po{constructor(t,n={}){super(),Ef(["resourceStore","languageUtils","pluralResolver","interpolator","backendConnector","i18nFormat","utils","postProcessors"],t,this),this.options=n,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.logger=(t.logger||cn).create("translator"),this.checkedLoadedFor={}}changeLanguage(t){t&&(this.language=t)}exists(t,n={interpolation:{}}){const r={...n};if(t==null)return!1;const s=this.resolve(t,r);if((s==null?void 0:s.res)===void 0)return!1;const o=rs(s.res);return!(r.returnObjects===!1&&o)}extractFromKey(t,n){let r=n.nsSeparator!==void 0?n.nsSeparator:this.options.nsSeparator;r===void 0&&(r=":");const s=n.keySeparator!==void 0?n.keySeparator:this.options.keySeparator;let o=n.ns||this.options.defaultNS||[];const i=r&&t.includes(r),a=i&&!this.options.userDefinedKeySeparator&&!n.keySeparator&&!this.options.userDefinedNsSeparator&&!n.nsSeparator&&!zf(t,r,s);if(i&&!a){const l=t.match(this.interpolator.nestingRegexp);if(l&&l.length>0)return{key:t,namespaces:A(o)?[o]:o};const c=t.split(r);(r!==s||r===s&&this.options.ns.includes(c[0]))&&(o=c.shift()),t=c.join(s===!1?r:s)}return{key:t,namespaces:A(o)?[o]:o}}translate(t,n,r){let s=typeof n=="object"?{...n}:n;if(typeof s!="object"&&this.options.overloadTranslationOptionHandler&&(s=this.options.overloadTranslationOptionHandler(arguments)),typeof s=="object"&&(s={...s}),s||(s={}),t==null)return"";typeof t=="function"&&(t=en(t,{...this.options,...s})),Array.isArray(t)||(t=[String(t)]),t=t.map(b=>typeof b=="function"?en(b,{...this.options,...s}):String(b));const o=s.returnDetails!==void 0?s.returnDetails:this.options.returnDetails,i=s.keySeparator!==void 0?s.keySeparator:this.options.keySeparator,{key:a,namespaces:l}=this.extractFromKey(t[t.length-1],s),c=l[l.length-1];let u=s.nsSeparator!==void 0?s.nsSeparator:this.options.nsSeparator;u===void 0&&(u=":");const h=s.lng||this.language,f=s.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if((h==null?void 0:h.toLowerCase())==="cimode")return f?o?{res:`${c}${u}${a}`,usedKey:a,exactUsedKey:a,usedLng:h,usedNS:c,usedParams:this.getUsedParamsDetails(s)}:`${c}${u}${a}`:o?{res:a,usedKey:a,exactUsedKey:a,usedLng:h,usedNS:c,usedParams:this.getUsedParamsDetails(s)}:a;const v=this.resolve(t,s);let y=v==null?void 0:v.res;const C=(v==null?void 0:v.usedKey)||a,T=(v==null?void 0:v.exactUsedKey)||a,g=["[object Number]","[object Function]","[object RegExp]"],p=s.joinArrays!==void 0?s.joinArrays:this.options.joinArrays,m=!this.i18nFormat||this.i18nFormat.handleAsObject,w=s.count!==void 0&&!A(s.count),S=Ks.hasDefaultValue(s),N=w?this.pluralResolver.getSuffix(h,s.count,s):"",j=s.ordinal&&w?this.pluralResolver.getSuffix(h,s.count,{ordinal:!1}):"",E=w&&!s.ordinal&&ql(s.count),F=this.options.pluralSeparator,P=s.defaultValue??(w?s[`defaultValue${s.ordinal?`${F}ordinal${F}`:F}other`]:void 0),te=s[`defaultValue${N}`]??s[`defaultValue${j}`]??P,Y=(E?s[`defaultValue${F}zero`]:void 0)??te;let z=y;m&&!y&&S&&(z=Y);const se=rs(z),Ue=Object.prototype.toString.apply(z),me=m&&z&&se&&!g.includes(Ue)&&!(A(p)&&Array.isArray(z)),B=me&&!s.returnObjects&&!this.options.returnObjects;if(B&&this.options.returnedObjectHandler){const b=this.options.returnedObjectHandler(C,z,{...s,ns:l});return o?(v.res=b,v.usedParams=this.getUsedParamsDetails(s),v):b}if(B&&this.logger.warn("accessing an object - but returnObjects options is not enabled!"),me&&!B){if(i){const b=Array.isArray(z),R=b?[]:{},I=b?T:C;for(const H in z)if(Object.prototype.hasOwnProperty.call(z,H)){const $=`${I}${i}${H}`;S&&!y?R[H]=this.translate($,{...s,defaultValue:rs(Y)?Y[H]:void 0,joinArrays:!1,ns:l}):R[H]=this.translate($,{...s,joinArrays:!1,ns:l}),R[H]===$&&(R[H]=z[H])}y=R}}else if(m&&A(p)&&Array.isArray(y))y=y.join(p),y&&(y=this.extendTranslation(y,t,s,v,r));else{let b=!1,R=!1;B&&(y=void 0),!this.isValidLookup(y)&&S&&!(B&&rs(Y))&&(b=!0,y=Y),!this.isValidLookup(y)&&!(b&&y==="")&&(R=!0,y=a);const H=(s.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&R?void 0:y,$=S&&Y!==y&&this.options.updateMissing;if(!B&&(R||b||$)){if(this.logger.log($?"updateKey":"missingKey",h,c,w&&!$?`${a}${this.pluralResolver.getSuffix(h,s.count,s)}`:a,$?Y:y),i&&this.logger.debug){const X=this.resolve(a,{...s,keySeparator:!1});X&&X.res&&this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")}let Oe=[];const Le=this.languageUtils.getFallbackCodes(this.options.fallbackLng,s.lng||this.language);if(this.options.saveMissingTo==="fallback"&&Le&&Le[0])for(let X=0;X<Le.length;X++)Oe.push(Le[X]);else this.options.saveMissingTo==="all"?Oe=this.languageUtils.toResolveHierarchy(s.lng||this.language):Oe.push(s.lng||this.language);const kt=(X,ge,bt)=>{var Vn,Un;const ce=S&&bt!==y?bt:H;this.options.missingKeyHandler?this.options.missingKeyHandler(X,c,ge,ce,$,s):(Vn=this.backendConnector)!=null&&Vn.saveMissing&&this.backendConnector.saveMissing(X,c,ge,ce,$,s,void 0,(Un=this.utils)==null?void 0:Un.hasLoadedNamespace),this.emit("missingKey",X,c,ge,y)};this.options.saveMissing&&(this.options.saveMissingPlurals&&w?Oe.forEach(X=>{const ge=this.pluralResolver.getSuffixes(X,s),bt=s[`defaultValue${F}zero`];E&&bt!==void 0&&bt!==null&&!ge.includes(`${F}zero`)&&ge.push(`${F}zero`),ge.forEach(ce=>{kt([X],a+ce,s[`defaultValue${ce}`]??(ce===N?te:P)??Y)})}):kt(Oe,a,Y))}y=this.extendTranslation(y,t,s,v,r),R&&y===a&&this.options.appendNamespaceToMissingKey&&(y=`${c}${u}${a}`),(R||b)&&this.options.parseMissingKeyHandler&&(y=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${c}${u}${a}`:a,b?y:void 0,s))}return o?(v.res=y,v.usedParams=this.getUsedParamsDetails(s),v):y}extendTranslation(t,n,r,s,o){var l,c,u;if((l=this.i18nFormat)!=null&&l.parse)t=this.i18nFormat.parse(t,{...this.options.interpolation.defaultVariables,...r},r.lng||this.language||s.usedLng,s.usedNS,s.usedKey,{resolved:s});else if(!r.skipInterpolation){r.interpolation&&this.interpolator.init({...r,interpolation:{...this.options.interpolation,...r.interpolation}});const h=A(t)&&(((c=r==null?void 0:r.interpolation)==null?void 0:c.skipOnVariables)!==void 0?r.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables);let f;if(h){const y=t.includes(this.interpolator.nestingPrefixText)?t.match(this.interpolator.nestingRegexp):null;f=y&&y.length}let v=r.replace&&!A(r.replace)?r.replace:r;if(this.options.interpolation.defaultVariables&&(v={...this.options.interpolation.defaultVariables,...v}),t=this.interpolator.interpolate(t,v,r.lng||this.language||s.usedLng,r),h){const y=t.includes(this.interpolator.nestingPrefixText)?t.match(this.interpolator.nestingRegexp):null,C=y&&y.length;f<C&&(r.nest=!1)}!r.lng&&s&&s.res&&(r.lng=this.language||s.usedLng),r.nest!==!1&&(t=this.interpolator.nest(t,(...y)=>(o==null?void 0:o[0])===y[0]&&!r.context?(this.logger.warn(`It seems you are nesting recursively key: ${y[0]} in key: ${n[0]}`),null):this.translate(...y,n),r)),r.interpolation&&this.interpolator.reset()}const i=r.postProcess||this.options.postProcess,a=A(i)?[i]:i;if(t!=null&&(a!=null&&a.length)&&r.applyPostProcessor!==!1){const h=(u=this.options)!=null&&u.postProcessPassResolved?{i18nResolved:{...s,usedParams:this.getUsedParamsDetails(r)},...r}:r;a.forEach(f=>{var y;const v=(y=this.postProcessors)==null?void 0:y[f];if(!v){this.logger.once(`postProcess:${f}`,"warn",`postProcess: '${f}' is not registered on this i18next instance; call use() with it on this instance`);return}t=v.process(t,n,h,this)??t})}return t}resolve(t,n={}){let r,s,o,i,a;return A(t)&&(t=[t]),Array.isArray(t)&&(t=t.map(l=>typeof l=="function"?en(l,{...this.options,...n}):l)),t.forEach(l=>{if(this.isValidLookup(r))return;const c=this.extractFromKey(l,n),u=c.key;s=u;let h=c.namespaces;this.options.fallbackNS&&(h=h.concat(this.options.fallbackNS));const f=n.count!==void 0&&!A(n.count),v=f&&!n.ordinal&&ql(n.count),y=n.context!==void 0&&(A(n.context)||typeof n.context=="number")&&n.context!=="",C=n.lngs?n.lngs:this.languageUtils.toResolveHierarchy(n.lng||this.language,n.fallbackLng);h.forEach(T=>{var g,p;this.isValidLookup(r)||(a=T,!this.checkedLoadedFor[`${C[0]}-${T}`]&&((g=this.utils)!=null&&g.hasLoadedNamespace)&&!((p=this.utils)!=null&&p.hasLoadedNamespace(a))&&(this.checkedLoadedFor[`${C[0]}-${T}`]=!0,this.logger.warn(`key "${s}" for languages "${C.join(", ")}" won't get resolved as namespace "${a}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),C.forEach(m=>{var N;if(this.isValidLookup(r))return;i=m;const w=[u];if((N=this.i18nFormat)!=null&&N.addLookupKeys)this.i18nFormat.addLookupKeys(w,u,m,T,n);else{let j;f&&(j=this.pluralResolver.getSuffix(m,n.count,n));const E=`${this.options.pluralSeparator}zero`,F=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(f&&(n.ordinal&&j.startsWith(F)&&w.push(u+j.replace(F,this.options.pluralSeparator)),w.push(u+j),v&&w.push(u+E)),y){const P=`${u}${this.options.contextSeparator||"_"}${n.context}`;w.push(P),f&&(n.ordinal&&j.startsWith(F)&&w.push(P+j.replace(F,this.options.pluralSeparator)),w.push(P+j),v&&w.push(P+E))}if(f){const P=`${n.ordinal?F:this.options.pluralSeparator}other`;j!==P&&(y&&w.unshift(`${u}${this.options.contextSeparator||"_"}${n.context}${P}`),w.unshift(u+P))}}let S;for(;S=w.pop();)this.isValidLookup(r)||(o=S,r=this.getResource(m,T,S,n))}))})}),{res:r,usedKey:s,exactUsedKey:o,usedLng:i,usedNS:a}}isValidLookup(t){return t!==void 0&&!(!this.options.returnNull&&t===null)&&!(!this.options.returnEmptyString&&t==="")}getResource(t,n,r,s={}){var o;return(o=this.i18nFormat)!=null&&o.getResource?this.i18nFormat.getResource(t,n,r,s):this.resourceStore.getResource(t,n,r,s)}getUsedParamsDetails(t={}){const n=["defaultValue","ordinal","context","replace","lng","lngs","fallbackLng","ns","keySeparator","nsSeparator","returnObjects","returnDetails","joinArrays","postProcess","interpolation"],r=t.replace&&!A(t.replace);let s=r?t.replace:t;if(r&&typeof t.count<"u"&&(s={...s,count:t.count}),this.options.interpolation.defaultVariables&&(s={...this.options.interpolation.defaultVariables,...s}),!r){s={...s};for(const o of n)delete s[o]}return s}static hasDefaultValue(t){const n="defaultValue";for(const r in t)if(Object.prototype.hasOwnProperty.call(t,r)&&r.startsWith(n)&&t[r]!==void 0)return!0;return!1}}class ec{constructor(t,n=cn){this.options=t,this.supportedLngs=this.options.supportedLngs||!1,this.logger=n.create("languageUtils"),this.resolveHierarchyCache={},this.formattedCodes=new Map}clearCache(){this.resolveHierarchyCache={},this.formattedCodes.clear()}getScriptPartFromCode(t){if(t=Dn(t),!t||!t.includes("-"))return null;const n=t.split("-");return n.length===2||(n.pop(),n[n.length-1].toLowerCase()==="x")?null:this.formatLanguageCode(n.join("-"))}getLanguagePartFromCode(t){if(t=Dn(t),!t)return t;if(!t.includes("-"))return this.formatLanguageCode(t);const n=t.split("-");return this.formatLanguageCode(n[0])}formatLanguageCode(t){if(!A(t))return t;let n=this.formattedCodes.get(t);return n!==void 0||(n=this.formatUncached(t),this.formattedCodes.size>=1e3&&this.formattedCodes.clear(),this.formattedCodes.set(t,n)),n}formatUncached(t){const n=t.includes("-");if(n||this.options.cleanCode!==!1){let r;try{r=Intl.getCanonicalLocales(t)[0]}catch{}if(r&&(n||r.toLowerCase()===t.toLowerCase()))return this.options.lowerCaseLng?r.toLowerCase():r;if(r)return t.toLowerCase()}return this.options.lowerCaseLng||this.options.cleanCode&&!n?t.toLowerCase():t}isSupportedCode(t){if((this.options.load==="languageOnly"||this.options.nonExplicitSupportedLngs)&&(t=this.getLanguagePartFromCode(t)),!this.supportedLngs||!this.supportedLngs.length)return!0;if(!Array.isArray(this.supportedLngs))return this.supportedLngs.includes(t);const n=this.formatLanguageCode(t);return this.supportedLngs.some(r=>this.formatLanguageCode(r)===n)}getBestMatchFromCodes(t){if(!t)return null;let n;return t.forEach(r=>{if(n)return;const s=this.formatLanguageCode(r);(!this.options.supportedLngs||this.isSupportedCode(s))&&(n=s)}),!n&&this.options.supportedLngs&&t.forEach(r=>{if(n)return;const s=this.getScriptPartFromCode(r);if(this.isSupportedCode(s))return n=s;const o=this.getLanguagePartFromCode(r);if(this.isSupportedCode(o))return n=o;n=this.options.supportedLngs.map(i=>this.formatLanguageCode(i)).find(i=>i===o?!0:!i.includes("-")&&!o.includes("-")?!1:!!(i.includes("-")&&!o.includes("-")&&i.slice(0,i.indexOf("-"))===o))}),n||(n=this.getFallbackCodes(this.options.fallbackLng)[0]),n}getFallbackCodes(t,n){if(!t)return[];if(typeof t=="function"&&(t=t(n)),A(t)&&(t=[t]),Array.isArray(t))return t;const r=o=>Object.prototype.hasOwnProperty.call(t,o)?t[o]:void 0;if(!n)return r("default")||[];let s=r(n);return s||(s=r(this.getScriptPartFromCode(n))),s||(s=r(this.formatLanguageCode(n))),s||(s=r(this.getLanguagePartFromCode(n))),s||(s=r("default")),s||[]}toResolveHierarchy(t,n){const r=this.options.fallbackLng,s=Array.isArray(r)?r.join("|"):r;s!==this._cachedFallbackLng&&(this.resolveHierarchyCache={},this._cachedFallbackLng=s);const o=n===void 0||n===!1||A(n),i=n===void 0&&typeof this.options.fallbackLng=="function",a=A(t)&&o&&!i;let l=null;if(a){let f;n===void 0?f="undefined":n===!1?f="boolean:false":f=`string:${n}`,l=`${t.length}:${t}|${f}`}if(l!==null){const f=this.resolveHierarchyCache[l];if(f!==void 0)return f.slice()}const c=this.getFallbackCodes((n===!1?[]:n)||this.options.fallbackLng||[],t),u=[],h=f=>{f&&(this.isSupportedCode(f)?u.push(f):this.logger.warn(`rejecting language code not found in supportedLngs: ${f}`))};return A(t)&&(t.includes("-")||t.includes("_"))?(this.options.load!=="languageOnly"&&h(this.formatLanguageCode(t)),this.options.load!=="languageOnly"&&this.options.load!=="currentOnly"&&h(this.getScriptPartFromCode(t)),this.options.load!=="currentOnly"&&h(this.getLanguagePartFromCode(t))):A(t)&&h(this.formatLanguageCode(t)),c.forEach(f=>{const v=this.formatLanguageCode(f);u.includes(v)||h(v)}),l!==null?(Object.keys(this.resolveHierarchyCache).length>=1e3&&(this.resolveHierarchyCache={}),this.resolveHierarchyCache[l]=u,u.slice()):u}}const tc={zero:0,one:1,two:2,few:3,many:4,other:5},nc={select:e=>e===1?"one":"other",resolvedOptions:()=>({pluralCategories:["one","other"]})};class Hf{constructor(t,n={},r=cn){this.languageUtils=t,this.options=n,this.logger=r.create("pluralResolver"),this.pluralRulesCache={}}clearCache(){this.pluralRulesCache={}}getRule(t,n={}){const r=Dn(t==="dev"?"en":t),s=n.ordinal?"ordinal":"cardinal",o=JSON.stringify({cleanedCode:r,type:s});if(o in this.pluralRulesCache)return this.pluralRulesCache[o];let i;try{i=new Intl.PluralRules(r,{type:s})}catch{if(typeof Intl>"u")return this.logger.error("No Intl support, please use an Intl polyfill!"),nc;if(!t.match(/-|_/))return nc;const l=this.languageUtils.getLanguagePartFromCode(t);i=this.getRule(l,n)}return Object.keys(this.pluralRulesCache).length>=1e3&&(this.pluralRulesCache={}),this.pluralRulesCache[o]=i,i}needsPlural(t,n={}){let r=this.getRule(t,n);return r||(r=this.getRule("dev",n)),(r==null?void 0:r.resolvedOptions().pluralCategories.length)>1}getPluralFormsOfKey(t,n,r={}){return this.getSuffixes(t,r).map(s=>`${n}${s}`)}getSuffixes(t,n={}){let r=this.getRule(t,n);return r||(r=this.getRule("dev",n)),r?r.resolvedOptions().pluralCategories.sort((s,o)=>tc[s]-tc[o]).map(s=>`${this.options.prepend}${n.ordinal?`ordinal${this.options.prepend}`:""}${s}`):[]}getSuffix(t,n,r={}){const s=this.getRule(t,r);if(s){const o=typeof n=="bigint"?Number(n):n;return`${this.options.prepend}${r.ordinal?`ordinal${this.options.prepend}`:""}${s.select(o)}`}return this.logger.warn(`no plural rule found for: ${t}`),this.getSuffix("dev",n,r)}}const rc=(e,t,n,r=".",s=!0)=>{let o=Pf(e,t,n);return o==null&&s&&A(n)&&(o=Ii(e,n,r),o===void 0&&(o=Ii(t,n,r))),o},sc=e=>sr(e).replace(/["'\\&<>\u0000-\u001f]/g,t=>`\\u${t.charCodeAt(0).toString(16).padStart(4,"0")}`);class oc{constructor(t={},n=cn){var r;this.logger=n.create("interpolator"),this.options=t,this.format=((r=t==null?void 0:t.interpolation)==null?void 0:r.format)||(s=>s),this.init(t)}init(t={}){t.interpolation||(t.interpolation={escapeValue:!0});const{escape:n,escapeValue:r,useRawValueToEscape:s,prefix:o,suffix:i,formatSeparator:a,unescapeSuffix:l,unescapePrefix:c,nestingPrefix:u,nestingSuffix:h,nestingOptionsSeparator:f,maxReplaces:v,alwaysFormat:y}=t.interpolation;this.escape=n!==void 0?n:Tf,this.escapeValue=r!==void 0?r:!0,this.useRawValueToEscape=s!==void 0?s:!1,this.prefix=o?Nt(o):"{{",this.suffix=i?Nt(i):"}}",this.formatSeparator=a||",",this.unescapePrefix=l?"":c?Nt(c):"-",this.unescapeSuffix=this.unescapePrefix?"":l?Nt(l):"",this.prefixText=o||"{{",this.nestingPrefixText=u||"$t(",this.nestingPrefix=Nt(u||"$t("),this.nestingSuffix=Nt(h||")"),this.nestingOptionsSeparator=f||",",this.maxReplaces=v||1e3,this.alwaysFormat=y!==void 0?y:!1,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){const t=(n,r)=>(n==null?void 0:n.source)===r?(n.lastIndex=0,n):new RegExp(r,"g");this.regexp=t(this.regexp,`${this.prefix}(.+?)${this.suffix}`),this.regexpUnescape=t(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),this.nestingRegexp=t(this.nestingRegexp,`${this.nestingPrefix}((?:[^()"']|"[^"]*"|'[^']*'|\\((?:[^()"']|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)}interpolate(t,n,r,s,o){var g;let i,a,l;const c=t,u=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},h=p=>{if(!p.includes(this.formatSeparator)){const N=rc(n,u,p,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(N,void 0,r,{...s,...n,interpolationkey:p}):N}const m=p.split(this.formatSeparator),w=m.shift().trim(),S=m.join(this.formatSeparator).trim();return this.format(rc(n,u,w,this.options.keySeparator,this.options.ignoreJSONStructure),S,r,{...s,...n,interpolationkey:w})};this.resetRegExp(),typeof t=="string"&&/\$t\([^)]*\{[^}]*\{\{-/.test(t)&&this.logger.warn("nesting options string contains a variable inserted unescaped with {{- }}: if its value is attacker-controlled it can inject additional nesting options (e.g. redirect lng/ns). Use {{var}} there, which is escaped for the options, or sanitise untrusted input before passing it to t().");const f=(s==null?void 0:s.missingInterpolationHandler)||this.options.missingInterpolationHandler,v=((g=s==null?void 0:s.interpolation)==null?void 0:g.skipOnVariables)!==void 0?s.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables;if(A(t)&&!t.includes(this.prefixText))return t;if(!o&&(o=p=>this.escapeValue?this.escape(p):p,A(t)&&t.includes(this.nestingPrefixText))){const p=new RegExp(this.nestingRegexp),m=new RegExp(`${Nt(this.nestingOptionsSeparator)}[ ]*{`);let w="",S=0,N;for(;N=p.exec(t);){const j=N.index+this.nestingPrefixText.length,E=m.exec(N[1]),F=E?j+E.index+E[0].length-1:-1,P=j+N[1].lastIndexOf("}")+1;F!==-1&&P>F&&!t.startsWith(this.prefixText,F)&&(w+=this.interpolate(t.slice(S,F),n,r,s,o)+t.slice(F,P),S=P)}if(S)return w+this.interpolate(t.slice(S),n,r,s,o)}const y=[{regex:this.regexpUnescape,safeValue:p=>p},{regex:this.regexp,safeValue:o}],C=[];let T=0;return y.forEach(p=>{for(l=0;i=p.regex.exec(t);){const m=i.index-T,w=C.find(([j,E])=>m>=j&&m<E);if(w){p.regex.lastIndex=w[1]+T;continue}const S=i[1].trim();if(a=h(S),a===void 0)if(typeof f=="function"){const j=f(t,i,s);a=A(j)?j:""}else if(s&&Object.prototype.hasOwnProperty.call(s,S.split(this.formatSeparator)[0].trim()))a="";else if(v){this.logger.debug&&this.logger.once(`${c}\0${i[0]}`,"warn",`missed to pass in variable ${S} for interpolating ${c}`),a=i[0];continue}else this.logger.warn(`missed to pass in variable ${S} for interpolating ${t}`),a="";else!A(a)&&!this.useRawValueToEscape&&(a=sr(a));const N=sr(p.safeValue(a));if(t=t.slice(0,i.index)+N+t.slice(i.index+i[0].length),v?(p.regex===this.regexpUnescape?C.push([i.index,i.index+N.length]):T+=N.length-i[0].length,p.regex.lastIndex+=N.length,p.regex.lastIndex-=i[0].length):p.regex.lastIndex=0,l++,l>=this.maxReplaces)break}}),t}nest(t,n,r={}){let s,o,i;const a=(h,f)=>{const v=this.nestingOptionsSeparator;if(!h.includes(v))return h;const y=h.split(new RegExp(`${Nt(v)}[ ]*{`)),C=`{${y[1]}`;h=y[0];let T;const g=p=>{T=this.interpolate(C,f,r.lng,r,p);const m=T.match(/'/g),w=T.match(/"/g);return(((m==null?void 0:m.length)??0)%2===0&&!w||((w==null?void 0:w.length)??0)%2!==0)&&(T=T.replace(/'/g,'"')),JSON.parse(T)};try{const p=g(sc),m=this.escapeValue?Object.keys(p).filter(w=>w.startsWith("defaultValue")||w==="joinArrays"):[];if(m.length){const w=g(S=>sc(this.escape(S)));m.forEach(S=>{p[S]=w[S]})}i=f?{...f,...p}:p}catch(p){return this.logger.warn(`failed parsing options string in nesting for key ${h}`,p),`${h}${v}${T}`}return i.defaultValue&&i.defaultValue.includes(this.prefix)&&delete i.defaultValue,h};if(A(t)&&!t.includes(this.nestingPrefixText))return t;const l=new RegExp(this.nestingRegexp);let c="",u=0;for(;s=l.exec(t);){let h=[];i={...r},i=i.replace&&!A(i.replace)?i.replace:i,i.applyPostProcessor=!1,delete i.defaultValue;const f=/{.*}/s.test(s[1])?s[1].lastIndexOf("}")+1:s[1].indexOf(this.formatSeparator);if(f!==-1&&(h=s[1].slice(f).split(this.formatSeparator).map(v=>v.trim()).filter(Boolean),s[1]=s[1].slice(0,f)),o=n(a.call(this,s[1].trim(),i),i),o&&s[0]===t&&!A(o))return o;A(o)||(o=sr(o)),o||(this.logger.warn(`missed to resolve ${s[1]} for nesting ${t}`),o=""),h.length&&(o=h.reduce((v,y)=>this.format(v,y,r.lng,{...r,interpolationkey:s[1].trim()}),o.trim())),c+=t.slice(u,s.index)+sr(o),u=l.lastIndex,this.regexp.lastIndex=0}return u?c+t.slice(u):t}}const _f=e=>{let t=e.toLowerCase().trim();const n={};if(e.includes("(")){const r=e.split("(");t=r[0].toLowerCase().trim();const s=r[1].slice(0,-1);t==="currency"&&!s.includes(":")?n.currency||(n.currency=s.trim()):t==="relativetime"&&!s.includes(":")?n.range||(n.range=s.trim()):s.split(";").forEach(i=>{if(i){const[a,...l]=i.split(":"),c=l.join(":").trim().replace(/^'+|'+$/g,""),u=a.trim();n[u]||(n[u]=c),c==="false"&&(n[u]=!1),c==="true"&&(n[u]=!0),!isNaN(c)&&c.trim()!==""&&(n[u]=parseInt(c,10))}})}return{formatName:t,formatOptions:n}},$f=1e3,ic=e=>{const t=new Map;return(n,r,s)=>{let o=s;s&&s.interpolationkey&&s.formatParams&&s.formatParams[s.interpolationkey]&&s[s.interpolationkey]&&(o={...o,[s.interpolationkey]:void 0});let i;try{i=r+JSON.stringify(o)}catch{return e(Dn(r),s)(n)}let a=t.get(i);return a||(a=e(Dn(r),s),t.size>=$f&&t.delete(t.keys().next().value),t.set(i,a)),a(n)}},Vf=e=>(t,n,r)=>e(Dn(n),r)(t);class Uf{constructor(t={}){this.logger=cn.create("formatter"),this.options=t,this.init(t)}init(t,n={interpolation:{}}){var s;(s=t==null?void 0:t.logger)!=null&&s.create&&(this.logger=t.logger.create("formatter")),this.formatSeparator=n.interpolation.formatSeparator||",";const r=n.cacheInBuiltFormats?ic:Vf;this.formats={number:r((o,i)=>{const a=new Intl.NumberFormat(o,{...i});return l=>a.format(l)}),currency:r((o,i)=>{const a=new Intl.NumberFormat(o,{...i,style:"currency"});return l=>a.format(l)}),datetime:r((o,i)=>{const a=new Intl.DateTimeFormat(o,{...i});return l=>a.format(l)}),relativetime:r((o,i)=>{const a=new Intl.RelativeTimeFormat(o,{...i});return l=>a.format(l,i.range||"day")}),list:r((o,i)=>{const a=new Intl.ListFormat(o,{...i});return l=>a.format(l)})}}add(t,n){this.formats[t.toLowerCase().trim()]=n}addCached(t,n){this.formats[t.toLowerCase().trim()]=ic(n)}format(t,n,r,s={}){if(!n||t==null)return t;const o=n.split(this.formatSeparator),i=[];for(let l=0;l<o.length;l++){let c=o[l];for(;c.indexOf("(")>-1&&!c.includes(")")&&l+1<o.length;)c=`${c}${this.formatSeparator}${o[++l]}`;i.push(c)}return i.reduce((l,c)=>{var f;const{formatName:u,formatOptions:h}=_f(c);if(this.formats[u]){let v=l;try{const y=((f=s==null?void 0:s.formatParams)==null?void 0:f[s.interpolationkey])||{},C=y.locale||y.lng||s.locale||s.lng||r;v=this.formats[u](l,C,{...h,...s,...y})}catch(y){this.logger.warn(y)}return v}else this.logger.warn(`there was no format function for ${u}`);return l},t)}}const Wf=1e3,Bf=(e,t)=>{e.pending[t]!==void 0&&(delete e.pending[t],e.pendingCount--)};class Jf extends po{constructor(t,n,r,s={}){var o,i;super(),this.backend=t,this.store=n,this.services=r,this.languageUtils=r.languageUtils,this.options=s,this.logger=(r.logger||cn).create("backendConnector"),this.waitingReads=[],this.maxParallelReads=s.maxParallelReads||10,this.readingCalls=0,this.maxRetries=s.maxRetries>=0?s.maxRetries:5,this.retryTimeout=s.retryTimeout>=1?s.retryTimeout:350,this.state={},this.failed=new Set,this.queue=[],(i=(o=this.backend)==null?void 0:o.init)==null||i.call(o,r,s.backend,s),this.callbackApi=Fi(this.backend),this.backend&&this.callbackApi===void 0&&(this.backend.read||this.backend.create)&&this.logger.deprecate("backend: set callbackApi to declare the calling convention (true: read(language, namespace, callback) and create(languages, namespace, key, fallbackValue, callback, options); false: both return a promise or a value); guessing it from the number of parameters is deprecated")}queueLoad(t,n,r,s){const o={},i={},a={},l={};return t.forEach(c=>{let u=!0;n.forEach(h=>{const f=`${c}|${h}`;!r.reload&&this.store.hasResourceBundle(c,h)?this.state[f]=2:!r.reload&&this.state[f]<0||(this.state[f]===1?i[f]===void 0&&(i[f]=!0):(this.state[f]=1,u=!1,i[f]===void 0&&(i[f]=!0),o[f]===void 0&&(o[f]=!0),l[h]===void 0&&(l[h]=!0)))}),u||(a[c]=!0)}),(Object.keys(o).length||Object.keys(i).length)&&this.queue.push({pending:i,pendingCount:Object.keys(i).length,loaded:{},errors:[],callback:s}),{toLoad:Object.keys(o),pending:Object.keys(i),toLoadLanguages:Object.keys(a),toLoadNamespaces:Object.keys(l)}}loaded(t,n,r){const s=t.split("|"),o=s[0],i=s[1];if(n&&this.emit("failedLoading",o,i,n),!n&&r&&this.store.addResourceBundle(o,i,r,void 0,void 0,{skipCopy:!0}),this.state[t]=n?-1:2,n&&r&&(this.state[t]=0),this.failed.delete(t),n&&(this.failed.add(t),this.failed.size>Wf)){const c=this.failed.values().next().value;this.failed.delete(c),this.state[c]<1&&delete this.state[c]}const a={},l=[];if(this.queue.forEach(c=>{if(Rf(c.loaded,[o],i),Bf(c,t),n&&c.errors.push(n),c.pendingCount===0&&!c.done){Object.keys(c.loaded).forEach(u=>{Object.prototype.hasOwnProperty.call(a,u)||(a[u]={});const h=c.loaded[u];h.length&&h.forEach(f=>{a[u][f]===void 0&&(a[u][f]=!0)})}),c.done=!0;try{c.errors.length?c.callback(c.errors):c.callback()}catch(u){l.push(u)}}}),this.queue=this.queue.filter(c=>!c.done),this.emit("loaded",a),l.length)throw l[0]}read(t,n,r,s=0,o=this.retryTimeout,i){if(!t.length)return i(null,{});if(this.readingCalls>=this.maxParallelReads){this.waitingReads.push({lng:t,ns:n,fcName:r,tried:s,wait:o,callback:i});return}this.readingCalls++;const a=(c,u)=>{if(this.readingCalls--,this.waitingReads.length>0){const h=this.waitingReads.shift();this.read(h.lng,h.ns,h.fcName,h.tried,h.wait,h.callback)}if(c&&u&&s<this.maxRetries){setTimeout(()=>{this.read(t,n,r,s+1,o*2,i)},o);return}i(c,u)},l=this.backend[r].bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&l.length===2){let c;try{c=l(t,n)}catch(u){a(u);return}c&&typeof c.then=="function"?c.then(u=>a(null,u),a):a(null,c);return}return l(t,n,a)}prepareLoading(t,n,r={},s){if(!this.backend)return this.logger.warn("No backend was added via i18next.use. Will not load resources."),s&&s();A(t)&&(t=this.languageUtils.toResolveHierarchy(t)),A(n)&&(n=[n]);const o=this.queueLoad(t,n,r,s);if(!o.toLoad.length)return o.pending.length||s(),null;o.toLoad.forEach(i=>{this.loadOne(i)})}load(t,n,r){this.prepareLoading(t,n,{},r)}reload(t,n,r){this.prepareLoading(t,n,{reload:!0},r)}loadOne(t,n=""){const r=t.split("|"),s=r[0],o=r[1];this.read(s,o,"read",void 0,void 0,(i,a)=>{i&&this.logger.warn(`${n}loading namespace ${o} for language ${s} failed`,i),!i&&a&&this.logger.log(`${n}loaded namespace ${o} for language ${s}`,a),this.loaded(t,i,a)})}saveMissing(t,n,r,s,o,i={},a=()=>{},l=this.newestCloneHasLoadedNamespace||(u=>(u=(c=>(c=this.services)==null?void 0:c.utils)())==null?void 0:u.hasLoadedNamespace)()){var h;if(l&&!l(n)){this.logger.warn(`did not save key "${r}" as the namespace "${n}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");return}if(!(r==null||r==="")){if((h=this.backend)!=null&&h.create){const f={...i,isUpdate:o},v=this.backend.create.bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&v.length<6)try{let y;this.callbackApi===!1||v.length===5?y=v(t,n,r,s,f):y=v(t,n,r,s),y&&typeof y.then=="function"?y.then(C=>a(null,C)).catch(a):a(null,y)}catch(y){a(y)}else v(t,n,r,s,a,f)}!t||!t[0]||this.store.addResource(t[0],n,r,s)}}}const Oi=()=>({debug:!1,initAsync:!0,ns:["translation"],defaultNS:["translation"],fallbackLng:!1,fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:"all",preload:!1,keySeparator:".",nsSeparator:":",pluralSeparator:"_",contextSeparator:"_",enableSelector:!1,partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:"fallback",saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!1,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:e=>{let t={};if(typeof e[1]=="object"&&(t=e[1]),A(e[1])&&(t.defaultValue=e[1]),A(e[2])&&(t.tDescription=e[2]),typeof e[2]=="object"||typeof e[3]=="object"){const n=e[3]||e[2];Object.keys(n).forEach(r=>{t[r]=n[r]})}return t},interpolation:{escapeValue:!0,prefix:"{{",suffix:"}}",formatSeparator:",",unescapePrefix:"-",nestingPrefix:"$t(",nestingSuffix:")",nestingOptionsSeparator:",",maxReplaces:1e3,skipOnVariables:!0},cacheInBuiltFormats:!0}),ac=e=>(A(e.ns)&&(e.ns=[e.ns]),A(e.fallbackLng)&&(e.fallbackLng=[e.fallbackLng]),A(e.fallbackNS)&&(e.fallbackNS=[e.fallbackNS]),e.supportedLngs&&!e.supportedLngs.includes("cimode")&&(e.supportedLngs=e.supportedLngs.concat(["cimode"])),e),ss=()=>{},lc=e=>{const t=Oi(),n={...t,...e};return n.interpolation={...t.interpolation,...e.interpolation},typeof n.overloadTranslationOptionHandler!="function"&&(n.overloadTranslationOptionHandler=t.overloadTranslationOptionHandler),n},cc=e=>{const t=[].concat(e.supportedLngs||[],e.preload||[]);t.push(...Object.keys(e.resources||{}));const n=e.fallbackLng;return A(n)||Array.isArray(n)?t.push(...[].concat(n)):n&&typeof n=="object"&&Object.keys(n).forEach(r=>{r!=="default"&&t.push(r),t.push(...[].concat(n[r]))}),t},_o=(e,t)=>{var n;return!A(t)||Nf(t)||(n=e.configuredLngs)!=null&&n.has(t)?!1:(e.logger.once(`lng:${t}`,"warn",`refused the language code '${t.slice(0,64)}' from lng, changeLanguage(), the language detector or loadLanguages(): it is not configured and has other characters than letters, digits, '-', '_', '@' and '.' (or '..', or more than 128). List it in supportedLngs to use it`),!0)},Kf=e=>{Object.getOwnPropertyNames(Object.getPrototypeOf(e)).forEach(n=>{typeof e[n]=="function"&&(e[n]=e[n].bind(e))})};class mr extends po{constructor(t={},n){if(super(),this.userOptions=ac(t),this.options=lc(this.userOptions),this.services={postProcessors:Object.create(null)},this.logger=new Fr(null,this.options),this.modules={external:[]},Kf(this),n&&!this.isInitialized&&!t.isClone){if(!this.userOptions.initAsync)return this.init(t,n),this;setTimeout(()=>{this.init(t,n)},0)}}init(t={},n){var c;this.isInitializing=!0,typeof t=="function"&&(n=t,t={}),t.defaultNS==null&&t.ns&&(A(t.ns)?t.defaultNS=t.ns:t.ns.includes("translation")||(t.defaultNS=t.ns[0])),ac(t);const r={...this.userOptions,...t};this.options=lc({...this.options,...t}),r.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=r.keySeparator),r.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=r.nsSeparator),this.options.isClone||(this.configuredLngs=new Set([...this.configuredLngs||[],...cc(r)]));const s=u=>u?typeof u=="function"?new u:u:null;if(!this.options.isClone){this.logger.init(s(this.modules.logger),this.options);const{logger:u}=this;(c=this.pendingWarnings)==null||c.forEach(y=>this.logger.warn(y)),this.pendingWarnings=void 0;let h;this.modules.formatter?h=this.modules.formatter:h=Uf;const f=new ec(this.options,u);this.store=new Zl(this.options.resources,this.options,u);const v=this.services;v.logger=u,v.resourceStore=this.store,v.languageUtils=f,v.pluralResolver=new Hf(f,{prepend:this.options.pluralSeparator},u),h&&(v.formatter=s(h),v.formatter.init&&v.formatter.init(v,this.options),this.options.interpolation.format=v.formatter.format.bind(v.formatter)),v.interpolator=new oc(this.options,u),v.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this),reloadResources:this.reloadResources.bind(this)},v.backendConnector=new Jf(s(this.modules.backend),v.resourceStore,v,this.options),v.backendConnector.on("*",(y,...C)=>{this.emit(y,...C)}),this.modules.languageDetector&&(v.languageDetector=s(this.modules.languageDetector),v.languageDetector.init&&v.languageDetector.init(v,this.options.detection,this.options),v.languageDetector.async&&Fi(v.languageDetector)===void 0&&this.logger.deprecate("languageDetector: set callbackApi to declare how the async detect() answers (true: detect(callback); false: detect() returns a promise); guessing it from the number of parameters is deprecated")),this.modules.i18nFormat&&(v.i18nFormat=s(this.modules.i18nFormat),v.i18nFormat.init&&v.i18nFormat.init(this)),this.translator=new Ks(this.services,this.options),this.translator.on("*",(y,...C)=>{this.emit(y,...C)}),this.modules.external.forEach(y=>{y.init&&y.init(this)})}if(this.format=this.options.interpolation.format,n||(n=ss),this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){const u=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);u.length>0&&u[0]!=="dev"&&(this.options.lng=u[0])}!this.services.languageDetector&&!this.options.lng&&this.logger.warn("init: no languageDetector is used and no lng is defined"),["getResource","hasResourceBundle","getResourceBundle","getDataByLanguage"].forEach(u=>{this[u]=(...h)=>this.store[u](...h)}),["addResource","addResources","addResourceBundle","removeResourceBundle"].forEach(u=>{this[u]=(...h)=>(this.store[u](...h),this)});const a=qn(),l=()=>{const u=(h,f)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn("init: i18next is already initialized. You should call init just once!"),this.isInitialized=!0,this.options.isClone||this.logger.log("initialized",this.options),this.emit("initialized",this.options),a.resolve(f),n(h,f)};if((this.languages||this.isLanguageChangingTo)&&!this.isInitialized)return u(null,this.t.bind(this));this.changeLanguage(this.options.lng,u)};return this.options.resources||!this.options.initAsync?l():setTimeout(l,0),a}loadResources(t,n=ss){var o,i;let r=n;const s=A(t)?t:this.language;if(typeof t=="function"&&(r=t),!this.options.resources||this.options.partialBundledLanguages){if((s==null?void 0:s.toLowerCase())==="cimode"&&(!this.options.preload||this.options.preload.length===0))return r();const a=[],l=c=>{if(!c||c==="cimode")return;this.services.languageUtils.toResolveHierarchy(c).forEach(h=>{h!=="cimode"&&(a.includes(h)||a.push(h))})};s?l(s):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(u=>l(u)),(i=(o=this.options.preload)==null?void 0:o.forEach)==null||i.call(o,c=>l(c)),this.services.backendConnector.load(a,this.options.ns,c=>{!c&&!this.resolvedLanguage&&this.language&&this.setResolvedLanguage(this.language),r(c)})}else r(null)}reloadResources(t,n,r){const s=qn();if(typeof t=="function"&&(r=t,t=void 0),typeof n=="function"&&(r=n,n=void 0),!t){const o=Object.keys(this.services.backendConnector.state).map(i=>i.split("|")[0]);t=[...new Set([...this.languages||[],...o])].filter(i=>i!=="cimode")}return n||(n=this.options.ns),r||(r=ss),this.services.backendConnector.reload(t,n,o=>{s.resolve(),r(o)}),s}use(t){if(!t)throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");if(!t.type)throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");const n=r=>{if(this.modules[r]&&this.modules[r]!==t){const s=`use: this ${r} replaces the ${r} passed to an earlier use() call; only one ${r} is used per instance`;this.isInitializing||this.isInitialized?this.logger.warn(s):(this.pendingWarnings=this.pendingWarnings||[]).push(s)}this.modules[r]=t};return t.type==="backend"&&n("backend"),(t.type==="logger"||t.log&&t.warn&&t.error)&&(this.modules.logger=t),t.type==="languageDetector"&&n("languageDetector"),t.type==="i18nFormat"&&n("i18nFormat"),t.type==="postProcessor"&&(this.services.postProcessors[t.name]=t),t.type==="formatter"&&n("formatter"),t.type==="3rdParty"&&this.modules.external.push(t),this}hydrate(t,n){return this.options.isClone?this:this.services.resourceStore?(t&&!this.initializedStoreOnce&&(this.services.resourceStore.data=t,Object.values(t).forEach(r=>{Object.keys(r).forEach(s=>{this.options.ns.includes(s)||this.options.ns.push(s)})}),this.initializedStoreOnce=!0,this.isInitialized=!0),n&&!this.initializedLanguageOnce&&(this.changeLanguage(n),this.initializedLanguageOnce=!0),this):(this.logger.warn("hydrate: call init() first, the instance has no resource store yet"),this)}setResolvedLanguage(t){if(!(!t||!this.languages)&&!["cimode","dev"].includes(t)){for(let n=0;n<this.languages.length;n++){const r=this.languages[n];if(!["cimode","dev"].includes(r)&&this.store.hasLanguageSomeTranslations(r)){this.resolvedLanguage=r;break}}!this.resolvedLanguage&&!this.languages.includes(t)&&this.store.hasLanguageSomeTranslations(t)&&(this.resolvedLanguage=t,this.languages.unshift(t))}}changeLanguage(t,n){this.isLanguageChangingTo=t;const r=qn();this.emit("languageChanging",t);const s=a=>{this.language=a,this.languages=this.services.languageUtils.toResolveHierarchy(a),this.resolvedLanguage=void 0,this.setResolvedLanguage(a)},o=(a,l)=>{l?this.isLanguageChangingTo===t&&(s(l),this.translator.changeLanguage(l),this.isLanguageChangingTo=void 0,this.emit("languageChanged",l),this.logger.log("languageChanged",l)):this.isLanguageChangingTo=void 0,r.resolve((...c)=>this.t(...c)),n&&n(a,(...c)=>this.t(...c))},i=a=>{var h,f;!t&&!a&&this.services.languageDetector&&(a=[]);const{supportedLngs:l}=this.options;if(a&&!l){const v=[].concat(a).filter(y=>!_o(this,y));v.length<[].concat(a).length&&(a=v)}const c=A(a)?a:a&&a[0];let u=this.store.hasLanguageSomeTranslations(c)?c:this.services.languageUtils.getBestMatchFromCodes(A(a)?[a]:a);l&&_o(this,u)&&(u=this.services.languageUtils.getBestMatchFromCodes([])),u&&(this.language||s(u),this.translator.language||this.translator.changeLanguage(u),(f=(h=this.services.languageDetector)==null?void 0:h.cacheUserLanguage)==null||f.call(h,u)),this.loadResources(u,v=>{o(v,u)})};if(!t&&this.services.languageDetector&&!this.services.languageDetector.async)i(this.services.languageDetector.detect());else if(!t&&this.services.languageDetector&&this.services.languageDetector.async){const a=Fi(this.services.languageDetector);a===!1||a===void 0&&this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(i):this.services.languageDetector.detect(i)}else i(t);return r}getFixedT(t,n,r,s){const o=s==null?void 0:s.scopeNs,i=(a,l,...c)=>{let u;typeof l!="object"?u=this.options.overloadTranslationOptionHandler([a,l].concat(c)):u={...l},u.lng=u.lng||i.lng,u.lngs=u.lngs||i.lngs;const h=u.ns!==void 0&&u.ns!==null;u.ns=u.ns||i.ns,u.keyPrefix!==""&&(u.keyPrefix=u.keyPrefix||r||i.keyPrefix);const f={...this.options,...u};Array.isArray(o)&&!h&&(f.ns=o),typeof u.keyPrefix=="function"&&(u.keyPrefix=en(u.keyPrefix,f));const v=this.options.keySeparator||".";let y;return u.keyPrefix&&Array.isArray(a)?y=a.map(C=>(typeof C=="function"&&(C=en(C,f)),`${u.keyPrefix}${v}${C}`)):(typeof a=="function"&&(a=en(a,f)),y=u.keyPrefix?`${u.keyPrefix}${v}${a}`:a),this.t(y,u)};return A(t)?i.lng=t:i.lngs=t,i.ns=n,i.keyPrefix=r,i}t(...t){return this.translator?this.translator.translate(...t):(this.logger.warn("t: called before init(); returning an empty string"),"")}exists(...t){var n;return(n=this.translator)==null?void 0:n.exists(...t)}setDefaultNamespace(t){var n;this.options.defaultNS=t,(n=this.translator)!=null&&n.options&&(this.translator.options.defaultNS=t)}hasLoadedNamespace(t,n={}){if(!this.isInitialized)return this.logger.warn("hasLoadedNamespace: i18next was not initialized",this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty",this.languages),!1;const r=n.lng||this.resolvedLanguage||this.languages[0],s=this.options?this.options.fallbackLng:!1,o=this.languages[this.languages.length-1];if(r.toLowerCase()==="cimode")return!0;const i=(c,u)=>{const h=this.services.backendConnector.state[`${c}|${u}`];return h===-1||h===0||h===2};if(n.precheck){const c=n.precheck(this,i);if(c!==void 0)return c}if(this.hasResourceBundle(r,t)||!this.services.backendConnector.backend||this.options.resources&&!this.options.partialBundledLanguages)return!0;const{languageUtils:a}=this.services,l=n.lng?a.isSupportedCode(r)&&a.toResolveHierarchy(r,!1)[0]:r;return!!((!l||i(l,t))&&(!s||i(o,t)))}loadNamespaces(t,n){const r=qn();return!this.options.ns||!this.services.backendConnector?(n&&n(),Promise.resolve()):(A(t)&&(t=[t]),t.forEach(s=>{this.options.ns.includes(s)||this.options.ns.push(s)}),this.loadResources(s=>{r.resolve(),n&&n(s)}),r)}loadLanguages(t,n){const r=qn();A(t)&&(t=[t]);const s=this.options.preload||[],o=t.filter(i=>!s.includes(i)&&!_o(this,i)&&this.services.languageUtils.isSupportedCode(i));return o.length?(this.options.preload=s.concat(o),this.loadResources(i=>{r.resolve(),n&&n(i)}),r):(n&&n(),Promise.resolve())}dir(t){var s,o,i;if(t||(t=this.resolvedLanguage||(((s=this.languages)==null?void 0:s.length)>0?this.languages[0]:this.language)),!t)return"ltr";try{const a=new Intl.Locale(t);if(a&&a.getTextInfo){const l=a.getTextInfo();if(l&&l.direction)return l.direction}}catch{}const n=["ar","shu","sqr","ssh","xaa","yhd","yud","aao","abh","abv","acm","acq","acw","acx","acy","adf","ads","aeb","aec","afb","ajp","apc","apd","arb","arq","ars","ary","arz","auz","avl","ayh","ayl","ayn","ayp","bbz","pga","he","iw","ps","pbt","pbu","pst","prp","prd","ug","ur","ydd","yds","yih","ji","yi","hbo","men","xmn","fa","jpr","peo","pes","prs","dv","sam","ckb"],r=((o=this.services)==null?void 0:o.languageUtils)||new ec(Oi());return t.toLowerCase().indexOf("-latn")>1?"ltr":n.includes((i=r.getLanguagePartFromCode(t))==null?void 0:i.toLowerCase())||t.toLowerCase().indexOf("-arab")>1?"rtl":"ltr"}static createInstance(t={},n){const r=new mr(t,n);return r.createInstance=mr.createInstance,r}cloneInstance(t={},n=ss){const r=t.forkResourceStore;r&&(t={...t},delete t.forkResourceStore);const s={...this.options,preload:!1,...t,isClone:!0},o=new mr(s);if(o.logger=t.debug!==void 0||t.prefix!==void 0?this.logger.clone(t):this.logger,["store","language"].forEach(a=>{o[a]=this[a]}),o.services={...this.services},o.services.postProcessors=Object.create(this.services.postProcessors),o.services.utils={...o.services.utils,hasLoadedNamespace:o.hasLoadedNamespace.bind(o),reloadResources:o.reloadResources.bind(o)},r){const a=c=>{const u=Array.isArray(c)?[...c]:{...c};return Object.keys(u).forEach(h=>{u[h]&&typeof u[h]=="object"&&(u[h]=a(u[h]))}),u},l=a(this.store.data);o.store=new Zl(l,s,this.logger),o.services.resourceStore=o.store}if(t.interpolation){const l={...Oi().interpolation,...this.options.interpolation,...t.interpolation},c={...s,interpolation:l};o.services.interpolator=new oc(c,this.logger)}return o.configuredLngs=new Set([...this.configuredLngs||[],...cc(t)]),o.translator=new Ks(o.services,s),o.translator.on("*",(a,...l)=>{o.emit(a,...l)}),o.init(s,n),o.translator.options=s,o.translator.backendConnector.newestCloneHasLoadedNamespace=o.hasLoadedNamespace.bind(o),o}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}const Ee=mr.createInstance();Ee.createInstance;Ee.dir;Ee.init;Ee.loadResources;Ee.reloadResources;Ee.use;Ee.changeLanguage;Ee.getFixedT;Ee.t;Ee.exists;Ee.setDefaultNamespace;Ee.hasLoadedNamespace;Ee.loadNamespaces;Ee.loadLanguages;const Gf=(e,t,n,r)=>{var o,i,a,l;const s=[n,{code:t,...r||{}}];if((i=(o=e==null?void 0:e.services)==null?void 0:o.logger)!=null&&i.forward)return e.services.logger.forward(s,"warn","react-i18next::",!0);Mn(s[0])&&(s[0]=`react-i18next:: ${s[0]}`),(l=(a=e==null?void 0:e.services)==null?void 0:a.logger)!=null&&l.warn?e.services.logger.warn(...s):console!=null&&console.warn&&console.warn(...s)},uc=new WeakMap,Xf=new Set,xs=(e,t,n,r)=>{var s;if(Mn(n)){let o=Xf;const i=((s=e==null?void 0:e.services)==null?void 0:s.logger)||e;if(Ud(i)&&(o=uc.get(i),o||uc.set(i,o=new Set)),o.has(n))return;o.add(n)}Gf(e,t,n,r)},Qf=()=>{try{return!1}catch{return!1}},Vd=(e,t)=>()=>{e.isInitialized?t():e.once("initialized",()=>t())},zi=(e,t,n)=>{e.loadNamespaces(t,Vd(e,n))},dc=(e,t,n,r)=>{if(Mn(n)&&(n=[n]),e.options.preload&&e.options.preload.indexOf(t)>-1)return zi(e,n,r);n.forEach(s=>{e.options.ns.indexOf(s)<0&&e.options.ns.push(s)}),e.loadLanguages(t,Vd(e,r))},Yf=(e,t,n={})=>!t.languages||!t.languages.length?(xs(t,"NO_LANGUAGES","i18n.languages were undefined or empty",{languages:t.languages}),!0):t.hasLoadedNamespace(e,{lng:n.lng,precheck:(r,s)=>{if(n.bindI18n&&n.bindI18n.indexOf("languageChanging")>-1&&r.services.backendConnector.backend&&r.isLanguageChangingTo&&!s(r.isLanguageChangingTo,e))return!1}}),Mn=e=>typeof e=="string",Ud=e=>typeof e=="object"&&e!==null,Zf=/&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,qf={"&amp;":"&","&#38;":"&","&lt;":"<","&#60;":"<","&gt;":">","&#62;":">","&apos;":"'","&#39;":"'","&quot;":'"',"&#34;":'"',"&nbsp;":" ","&#160;":" ","&copy;":"©","&#169;":"©","&reg;":"®","&#174;":"®","&hellip;":"…","&#8230;":"…","&#x2F;":"/","&#47;":"/"},em=e=>qf[e],tm=e=>e.replace(Zf,em);let nm={bindI18n:"languageChanged",bindI18nStore:"",transEmptyNodeValue:"",transSupportBasicHtmlNodes:!0,transWrapTextNodes:"",transKeepBasicHtmlNodesFor:["br","strong","i","p"],useSuspense:!0,unescape:tm,transDefaultProps:void 0};const rm=()=>nm;let Wd;const sm=e=>{Wd=e},om=()=>Wd,im={type:"3rdParty",init(e){sm(e)}},am=_.createContext();class lm{constructor(){this.usedNamespaces={}}addUsedNamespaces(t){t.forEach(n=>{this.usedNamespaces[n]||(this.usedNamespaces[n]=!0)})}getUsedNamespaces(){return Object.keys(this.usedNamespaces)}}const cm=(e,t)=>{if(Mn(t))return t;if(Ud(t)&&Mn(t.defaultValue))return t.defaultValue;if(typeof e=="function")return"";if(Array.isArray(e)){const n=e[e.length-1];return typeof n=="function"?"":n}return e},um=e=>{var t;return`${e.language}|${e.resolvedLanguage}|${(t=e.languages)==null?void 0:t.join(",")}`},dm=e=>new Proxy(e,{get:(t,n)=>n==="__original"?t:Reflect.get(t,n)}),pm={t:cm,ready:!1},hm=()=>()=>{},fm=(e,{bindI18n:t,bindI18nStore:n},r)=>(t&&e.on(t,r),n&&e.store.on(n,r),()=>{t&&e.off(t,r),n&&e.store.off(n,r)}),pc=new WeakMap,hc=(e,t)=>{if(!t)return 0;let n=pc.get(e);n||pc.set(e,n=new Map);let r=0;return t.split(" ").forEach(s=>{n.has(s)||(n.set(s,0),e.on(s,()=>n.set(s,n.get(s)+1))),r+=n.get(s)}),r},mm=(e,{bindI18n:t,bindI18nStore:n})=>hc(e,t)+hc(e.store,n),Ta=(e,t={})=>{var P,te,Y;const{i18n:n}=t,{i18n:r,defaultNS:s}=_.useContext(am)||{},o=n||r||om();o&&!o.reportNamespaces&&(o.reportNamespaces=new lm),o||xs(o,"NO_I18NEXT_INSTANCE","useTranslation: You will need to pass in an i18next instance by using initReactI18next or by passing it via props or context. In monorepo setups, make sure there is only one instance of react-i18next.");const i=_.useMemo(()=>{var z;return{...rm(),...(z=o==null?void 0:o.options)==null?void 0:z.react,...t}},[o,t]),{useSuspense:a,keyPrefix:l,bindI18n:c,bindI18nStore:u}=i,h=s||((P=o==null?void 0:o.options)==null?void 0:P.defaultNS),f=Mn(h)?[h]:h||["translation"],v=JSON.stringify(f),y=_.useMemo(()=>f,[v]);(Y=(te=o==null?void 0:o.reportNamespaces)==null?void 0:te.addUsedNamespaces)==null||Y.call(te,y);const C=_.useCallback(z=>o?fm(o,{bindI18n:c,bindI18nStore:u},z):hm,[o,c,u]),T=_.useRef(),g=_.useCallback(()=>{if(!o)return pm;const z=!!(o.isInitialized||o.initializedStoreOnce)&&y.every(I=>Yf(I,o,i)),se=t.lng||o.language,Ue=mm(o,i),me=typeof l=="function"?en(l,{...o.options,ns:y}):l,B=T.current;if(B&&B.i18n===o&&B.ready===z&&B.lng===se&&B.namespaces===y&&B.keyPrefix===me&&B.revision===Ue)return B;const R={t:o.getFixedT(se,i.nsMode==="fallback"?y:y[0],l,{scopeNs:y}),i18n:o,ready:z,lng:se,namespaces:y,keyPrefix:me,revision:Ue};return T.current=R,R},[o,y,l,i,t.lng]),[p,m]=_.useState(0);let{t:w,ready:S}=_.useSyncExternalStore(C,g,g),N;o&&a&&!S&&(N=new Promise(z=>{const se=()=>z();t.lng?dc(o,t.lng,y,se):zi(o,y,se)}),{t:w,ready:S}=g()),_.useEffect(()=>{if(o&&!S&&!a){const z=()=>m(se=>se+1);t.lng?dc(o,t.lng,y,z):zi(o,y,z)}},[o,t.lng,y,S,a,p]);const j=o||{},E=_.useRef(null),F=_.useMemo(()=>{var b;const z=j,se=um(z);(((b=E.current)==null?void 0:b.original)!==z||E.current.lang!==se)&&(E.current={original:z,lang:se,wrapper:dm(z)});const Ue=E.current.wrapper,me=!S&&!a?(...R)=>(xs(o,"USE_T_BEFORE_READY","useTranslation: t was called before ready. When using useSuspense: false, make sure to check the ready flag before using t."),w(...R)):w,B=[me,Ue,S];return B.t=me,B.i18n=Ue,B.ready=S,B},[w,j,S,j.resolvedLanguage,j.language,j.languages]);if(o&&a&&!S)throw Qf()&&xs(o,"SUSPENDED_WHILE_LOADING","useTranslation: suspended while translations are loading (useSuspense is true by default). Add a <Suspense> boundary above this component, or set react.useSuspense: false in the i18next init options. https://react.i18next.com/latest/usetranslation-hook"),N;return F},Bd="react-roadmap:lang",gm={tagline:"Elzero · {{n}} lessons",sections:"Sections · {{n}}",courseProgress:"Course progress",lessonsOf:"{{done}} of {{total}} lessons",lessonsOfPct:"{{done}} of {{total}} lessons · {{pct}}%",openMenu:"Open sections menu",roadmapSec:"Roadmap / Section {{n}}",light:"Light",dark:"Dark",toggleTheme:"Toggle theme",counter:"Section {{n}} · {{d}} of {{t}} done",lessonsRange:"Lessons {{a}}–{{b}} from Elzero's React playlist.",lessons:"lessons",lessonOne:"lesson",lessonOneRange:"Lesson {{a}} from Elzero's React playlist.",total:"total",completed:"completed",statusDone:"Completed",statusCur:"Current",statusSel:"Selected",topics:"Topics covered",examples:"Instructor's examples",steps:"Project steps",lessonCode:"Lesson code",source:"Source: elzero.org",assignments:"Assignments · lessons {{a}} to {{b}}",assignmentN:"Assignment {{n}}",watch:"Watch",closePlayer:"Close player",markDone:"Mark complete",markUndone:"Mark not done",todoHint:"Lights up this step on your path",doneHint:"Step reached on your path",markAria:"Mark lesson {{n}} done",unmarkAria:"Mark lesson {{n}} not done",prev:"Previous section",next:"Next section",expand:"Expand sidebar",collapse:"Collapse sidebar",copy:"Copy code",copied:"Copied",fullscreen:"View code full screen",closeFs:"Close full screen",lessonLine:"Lesson {{n}} · {{title}}",linesN:"{{n}} lines",langLabel:"Language"},ym={tagline:"Elzero · {{n}} درسًا",sections:"الأقسام · {{n}}",courseProgress:"تقدّم الكورس",lessonsOf:"{{done}} من {{total}} درسًا",lessonsOfPct:"{{done}} من {{total}} درسًا · {{pct}}%",openMenu:"افتح قائمة الأقسام",roadmapSec:"الخارطة / القسم {{n}}",light:"فاتح",dark:"داكن",toggleTheme:"تبديل المظهر",counter:"القسم {{n}} · أنجزت {{d}} من {{t}}",lessonsRange:"الدروس {{a}}–{{b}} من قائمة React لدى Elzero.",lessons:"دروس",lessonOne:"درس",lessonOneRange:"الدرس {{a}} من قائمة React لدى Elzero.",total:"إجمالًا",completed:"مكتمل",statusDone:"مكتمل",statusCur:"الحالي",statusSel:"المحدد",topics:"المواضيع المشروحة",examples:"أمثلة المدرّس",steps:"خطوات المشروع",lessonCode:"كود الدرس",source:"المصدر: elzero.org",assignments:"التكليفات · الدروس من {{a}} إلى {{b}}",assignmentN:"التكليف {{n}}",watch:"شاهد",closePlayer:"إغلاق المشغّل",markDone:"تحديد كمكتمل",markUndone:"إلغاء الإكمال",todoHint:"يضيء هذه الخطوة في مسارك",doneHint:"تم بلوغ الخطوة في مسارك",markAria:"تحديد الدرس {{n}} كمكتمل",unmarkAria:"إلغاء إكمال الدرس {{n}}",prev:"القسم السابق",next:"القسم التالي",expand:"توسيع الشريط الجانبي",collapse:"طيّ الشريط الجانبي",copy:"نسخ الكود",copied:"تم النسخ",fullscreen:"عرض الكود بملء الشاشة",closeFs:"إغلاق ملء الشاشة",lessonLine:"الدرس {{n}} · {{title}}",linesN:"{{n}} سطرًا",langLabel:"اللغة"};let Fa="en";try{const e=new URLSearchParams(location.search).get("lang"),t=localStorage.getItem(Bd);Fa=e==="ar"||e==="en"?e:t==="ar"?"ar":"en"}catch{}Ee.use(im).init({resources:{en:{translation:gm},ar:{translation:ym}},lng:Fa,fallbackLng:"en",interpolation:{escapeValue:!1}});const Jd=e=>{document.documentElement.lang=e,document.documentElement.dir=e==="ar"?"rtl":"ltr";try{localStorage.setItem(Bd,e)}catch{}};Jd(Fa);const vm="modulepreload",wm=function(e,t){return new URL(e,t).href},fc={},Cm=function(t,n,r){let s=Promise.resolve();if(n&&n.length>0){const i=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=Promise.allSettled(n.map(c=>{if(c=wm(c,r),c in fc)return;fc[c]=!0;const u=c.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(!!r)for(let y=i.length-1;y>=0;y--){const C=i[y];if(C.href===c&&(!u||C.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${h}`))return;const v=document.createElement("link");if(v.rel=u?"stylesheet":vm,u||(v.as="script"),v.crossOrigin="",v.href=c,l&&v.setAttribute("nonce",l),document.head.appendChild(v),u)return new Promise((y,C)=>{v.addEventListener("load",y),v.addEventListener("error",()=>C(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return s.then(i=>{for(const a of i||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},xm=[{name:"Introduction & Setup",episodeRange:[1,6]},{name:"JSX & Components",episodeRange:[7,10]},{name:"Props",episodeRange:[11,19]},{name:"Rendering & Lists",episodeRange:[20,28]},{name:"Events",episodeRange:[29,32]},{name:"State",episodeRange:[33,45]},{name:"Routing",episodeRange:[46,47]}],Sm=[{episode:1,title:"Introduction To The Course",section:"Introduction & Setup",videoId:"PmZdQ4MiqwQ",url:"https://www.youtube.com/watch?v=PmZdQ4MiqwQ",duration:"12:18",summary:"Course kickoff: why Elzero made a React course now, why React (huge community, job market, moderate learning curve made easier in the AI era), and how to learn in the age of AI. He announces assignments after each group of lessons, section challenges, a final big practical project, and a written version of the course on the Elzero platform with all lesson code linked in each video description.",topics:[{title:"Why React",detail:"Very popular library with great support, a large community and many learning resources; in demand at companies and on freelance platforms (Egypt, Gulf, Europe). Learning curve is moderate (steeper than Vue.js) but manageable with AI tools and a structured course."},{title:"How the course works",detail:"No pure theory: every concept is shown in a practical example. Assignments after each group of lessons, challenges per section, and one major practical project at the end. All code is on the Elzero platform, linked from each video description. A written (text + images) version of the course will also be published."},{title:"Learning in the AI era",detail:"Write the code yourself the first time instead of letting AI generate it; use AI to re-explain anything unclear (once, twice, ten times, with drawings). Solve assignments yourself; if stuck, ask AI for a hint (what to look for), never for the solution. Never use code you do not understand."},{title:"Concepts over memorization",detail:"Learn the concept behind a command (e.g. 'this installs a library') rather than the exact command, so you can adapt when tools change. Skip nothing: any point you miss, take to an AI tool until it is clear."}],instructorExamples:["PHP frameworks era (Yii, Symfony, Laravel): people chose frameworks by availability of learning resources; today React has abundant resources, and AI removes that problem entirely.","A command that installs a library may change over time; if you learned the concept ('download a library') you look up the new command instead of being stuck."],projectSteps:[],note:"Pure orientation video; no code."},{episode:2,title:"What You Need to Know Before You Start",section:"Introduction & Setup",videoId:"vXL-E4JLPj8",url:"https://www.youtube.com/watch?v=vXL-E4JLPj8",duration:"5:40",summary:"What you need to know before starting: the front-end developer role and the exact prerequisite skills. Required: HTML, CSS and solid JavaScript fundamentals. Optional but useful: TypeScript, command line, Git & GitHub. He stresses reviewing specific JavaScript concepts because they are used constantly in React.",topics:[{title:"What a front-end developer does",detail:"Responsible for the front interface you see on any website. React is one of the technologies on the front-end learning path."},{title:"Required: HTML, CSS, JavaScript",detail:"Non-negotiable. Learning React without JavaScript means learning a library and programming logic at the same time, which doubles the difficulty and breaks understanding."},{title:"JavaScript concepts to master first",detail:"Review the JS fundamentals and anything you missed (arrays, functions, objects, destructuring, modules etc.) because they are used heavily in React; use ChatGPT or the Elzero JS course to fill gaps."},{title:"Optional skills",detail:"TypeScript ('JavaScript with types' — watch the first video of the channel's TS course), the command-line course (nice to have; commands used in the course are explained anyway), Git & GitHub (essential life skills; not required before React, but the course is a good chance to practice pushing your work)."},{title:"HTML/CSS depth",detail:"Concepts matter, but no deep dive needed: you will see a different way of writing them in React (JSX)."}],instructorExamples:["Someone who learned the big Elzero front-end course may have missed concepts across its many videos; this is the moment to review them before React."],projectSteps:[],note:"Orientation video; no code. No specific JS concept list is enumerated on screen in the transcript beyond 'the fundamentals'."},{episode:3,title:"Setting Up The Development Environment",section:"Introduction & Setup",videoId:"EWfxlhtcqTE",url:"https://www.youtube.com/watch?v=EWfxlhtcqTE",duration:"7:00",summary:"Setting up the development environment: the code editor, Node.js, Git Bash, browser, editor extensions (code formatter, ESLint, React Developer Tools), and verifying everything with version checks from the terminal.",topics:[{title:"Code editor and browser",detail:"VS Code to open the project folder and edit files (any editor works; learn the concept and find the equivalent) and a modern browser like Chrome to view the result."},{title:"Node.js and npm",detail:"Node.js (choose a recent supported LTS) runs the development tools and everything added while learning React; npm comes bundled with it to install libraries and run project commands. Vite, the build tool used to create the React project, also runs on Node."},{title:"Git Bash (Windows)",detail:"Optional but recommended: the bash terminal where Git commands are written; PowerShell also works."},{title:"Editor extensions",detail:"Prettier (formats messy, inconsistent code), ESLint (flags code that violates the project's coding rules), Error Lens (optional: shows error messages inline next to the line), and the React Developer Tools browser extension (inspect the React app's components in the browser). More extensions come later, introduced exactly when needed."},{title:"Verify the setup",detail:"Open a new terminal in VS Code (Terminal > New Terminal, choose Git Bash from the arrow next to the +) and run node --version and npm --version. If a version prints for each, the tools are ready. If a command is unknown, recheck the Node.js install and open a fresh terminal; if Vite later asks for a newer Node, upgrade to a supported LTS."}],instructorExamples:["Searching the Extensions tab for an extension by name and installing it.","Checking installed tool versions from the terminal before starting."],projectSteps:[],note:"Tool and extension names verified against the official written lesson (elzero.org/text-courses/reactjs/introduction/development-environment): VS Code, Chrome, Node.js LTS, npm, Git For Windows (Git Bash), Prettier, ESLint, Error Lens (optional), React Developer Tools.",examples:["Searching the Extensions tab for an extension by name and installing it.","Running node --version and npm --version in Git Bash inside VS Code to confirm the toolchain."]},{episode:4,title:"Creating Your First React App",section:"Introduction & Setup",videoId:"FaSRY19XOBY",url:"https://www.youtube.com/watch?v=FaSRY19XOBY",duration:"10:39",summary:"Creating the first React app with the Vite build tool: folder organization, npm create vite@latest, picking React + JavaScript + ESLint, running the dev server, the cd/pwd/npm run dev workflow, and why you must always know which folder your terminal is in.",topics:[{title:"Project folder organization",detail:"One main folder (his: Documents/ReactJS) holding all course projects as subfolders. Always know your current directory before running commands so you don't install libraries in the wrong place."},{title:"Build tools and Vite",detail:"A build tool (Vite, French for 'quick') installs React with all its requirements and saves setup time. React can be installed without it, but the tool handles the difficult parts. @latest pulls the current latest version — be aware versions change over time; for a client project on an old version, install that same version."},{title:"npm = Node Package Manager",detail:"Like the Windows program manager, but for packages: install, remove, update."},{title:"Creating the app",detail:"npm create vite@latest, project name 'fundamentals', framework React, language JavaScript for now (TypeScript later), linter ESLint; let it install and start the dev server. Ctrl+C stops the server."},{title:"Daily workflow commands",detail:"cd <folder> (with Tab completion) to enter the project, pwd to print the working directory, npm run dev to start the dev server (localhost:5173), Ctrl+C to stop. The React DevTools extension shows a Components panel (with 'App') in browser Inspect."},{title:"Advanced tip",detail:"The create command accepts flags (e.g. -- --template react) to pass all choices at once."}],instructorExamples:["Running npm create vite@latest first in the Windows command prompt to prove it works everywhere, then switching to Git Bash.","Opening the running app, checking the Components tab in React DevTools.","Practice task: create 2-3 throwaway projects (even a Vue one to compare), edit the App text to your name, then delete them."],projectSteps:["Created the 'fundamentals' project inside the ReactJS folder","Ran the dev server and viewed the default Vite + React page","Edited the App component text (personalized sentence)","Stopped and restarted the server with cd/npm run dev"]},{episode:5,title:"Understanding And Managing Packages",section:"Introduction & Setup",videoId:"oLkthLKyjIs",url:"https://www.youtube.com/watch?v=oLkthLKyjIs",duration:"6:14",summary:"What a package is and how to manage packages in the project: npm install / npm uninstall (npm i), where packages land (node_modules), what npm changes in package.json and the lock file, and where npm scripts like 'dev' actually live.",topics:[{title:"What a package is",detail:"A ready-made software bundle you add to a project to perform a specific task, written by people who already handled the edge cases (e.g. date formatting with time zones). npmjs.com hosts ~4.5 million packages; each package page shows install instructions, GitHub repo, weekly downloads."},{title:"Install / uninstall",detail:"npm install <name> (short: npm i <name>) downloads the package, records it with its version in package.json dependencies, updates the lock file, and puts its files in node_modules. npm uninstall <name> removes it."},{title:"Location matters (applied)",detail:"Running npm install in the wrong folder (the parent ReactJS folder instead of the project) creates stray package.json/lock/node_modules there — demonstrated live, then cleaned up and re-run correctly inside fundamentals after cd fundamentals."},{title:"Where npm run dev comes from",detail:"The 'dev' command is a script defined in package.json's scripts section; it can even be launched from the editor's script runner, but the course sticks to typing it in Git Bash."}],instructorExamples:["date-fns as a throwaway example package: installed in the wrong place on purpose, removed, then installed correctly inside fundamentals and verified in package.json and node_modules.","npm run dev failing outside a project folder, proving scripts run from the project's package.json."],projectSteps:["Installed and removed the date-fns package to practice install/uninstall","Verified the dependency entry in package.json and files in node_modules"]},{episode:6,title:"Understanding The Project Structure",section:"Introduction & Setup",videoId:"z-uPdD3w5h8",url:"https://www.youtube.com/watch?v=z-uPdD3w5h8",duration:"6:53",summary:"Tour of the Vite React project structure: node_modules, public, .gitignore, config files, README, index.html with the #root div, and src/main.jsx rendering App.jsx into #root, with a diagram of the render flow. This is orientation only; real coding starts next.",topics:[{title:"node_modules",detail:"Holds all downloaded packages. Never upload it to GitHub (huge); anyone can rebuild it with npm install from package.json."},{title:"public folder",detail:"Files here are reachable by direct URL (e.g. /image.png). Contrasts with routed app pages, where the URL does not mirror the folder tree (routing preview)."},{title:".gitignore",detail:"Lists what Git must not upload (node_modules, log files) because they are machine-specific or reproducible."},{title:"Config & docs files",detail:"ESLint and Vite config files configure those tools; README.md is the first file a visitor reads — put run instructions and notes there."},{title:"The render chain",detail:`index.html contains <div id="root">. src/main.jsx selects that element with document.getElementById('root') and renders the App component (imported from App.jsx) into it. App.jsx holds the page content; App.css styles App, index.css holds general styles. Saving a style change updates the page instantly.`}],instructorExamples:["Editing a general style in index.css to an ugly color to watch it apply live.","A generated diagram showing: index.html container → main.jsx renders App.jsx → into #root → browser displays the result."],projectSteps:[],note:"Theory tour; he explicitly says all of it will be re-explained while writing real code."},{episode:7,title:"Introduction To JSX",section:"JSX & Components",videoId:"97NdOeGCpfQ",url:"https://www.youtube.com/watch?v=97NdOeGCpfQ",duration:"9:43",summary:"First real JSX: clearing the default files, writing the App component from scratch, exporting/importing it, the single-root-element rule and Fragments, applying CSS via a className from an imported CSS file, and how to read unfamiliar JSX you find online.",topics:[{title:"Editor setup for teaching",detail:"Terminal moved to external Git Bash, mini-map hidden, high zoom for mobile viewers; learners can keep the normal VS Code terminal."},{title:"What JSX is",detail:"JavaScript XML: a syntax extension that lets you write HTML inside JavaScript. Files use the .jsx extension."},{title:"First component",detail:"Cleared App.css/index.css content, then wrote function App() returning an <h1>Learn React</h1>, and export default App. main.jsx imports it and renders it into #root. Alternative: export default function App() inline — he prefers define-then-export for organization."},{title:"One root element rule",detail:"Returning an <h1> plus a <p> errors: JSX must return a single parent. Fix 1: wrap in a <div>. Fix 2: a Fragment (<>...</>) groups elements without adding a real element to the DOM — shown in Inspect that no div is added."},{title:"Styling in JSX",detail:"Styles come from the imported CSS file; the import line is what loads it — remove it and the styles disappear. Class is applied via React's attribute (className) referencing a class defined in App.css."}],instructorExamples:["Building App.jsx live: h1 'Learn React' + a paragraph, first causing the multi-element error, then fixing with a div, then with a Fragment.","Reading a stranger's JSX snippet from Google (div > header, paragraph, span inside a Fragment, inline style object) to get used to real-world code."],projectSteps:["Cleared the default Vite styles","Rewrote App.jsx from scratch with a heading and paragraph","Practiced div wrapper vs Fragment and styling via imported CSS"]},{episode:8,title:"JavaScript Inside JSX",section:"JSX & Components",videoId:"X-uW8sMnBO8",url:"https://www.youtube.com/watch?v=X-uW8sMnBO8",duration:"4:27",summary:"Writing JavaScript inside JSX with curly braces: embedding variables and expressions, calling built-in methods, and a full mini-exercise with a course object whose values are rendered and computed in the markup. He stresses this exact pattern is what you will do all the time in React.",topics:[{title:"JS expressions in JSX",detail:"Any JavaScript can go inside { } in JSX: variables, arithmetic (50 * 50 renders 2500), and built-in methods like converting a string to upper case."},{title:"Editor hints",detail:"An unused-variable hint appears when you declare a variable without using it."},{title:"The course-data mini exercise",detail:"Create an object holding a course name, number of lessons (60) and per-lesson duration (10 minutes); render the values inside paragraphs with { }, including computed expressions like lessons * duration to show the total 600 minutes."},{title:"Why it matters",detail:"This simple render-data-into-markup pattern is the core of everyday React work; master it here."},{title:"Rule for JSX braces",detail:"Only expressions go inside { } in JSX: no variable declarations, no if statements. Prepare variables and calculations before the return; inside JSX place something that produces a value."}],instructorExamples:["50 * 50 inside braces rendering 2500.","A string converted to upper case with a built-in method inside JSX.","course = { name, lessons: 60, lessonDuration: 10 } rendered as: course name, lessons count, and lessons * 10 = 600 total minutes."],projectSteps:["Built the course-info JSX snippet rendering object data and computed totals"],note:"The video's exact variable names are lost in auto-translation; the concept is confirmed by the official written lesson (elzero.org/text-courses/reactjs/introduction/javascript-inside-jsx), which uses const courseName = 'React' and const schoolName = 'Elzero Web School' rendered with { }, plus {2 + 3} -> 5 and a className={descriptionClass} attribute example."},{episode:9,title:"Start Using Components",section:"JSX & Components",videoId:"QOOE1syC-7s",url:"https://www.youtube.com/watch?v=QOOE1syC-7s",duration:"7:02",summary:"What a component is: a unit that gathers its code and logic in one place so it can be used once or many times. He builds the CourseCard component inside App.jsx, renders it once, then three times, revisiting the single-parent rule with div vs Fragment.",topics:[{title:"What a component is",detail:"A unit that isolates all code and logic for one piece of UI in a single place, reusable once or in many places, in the same file or its own file."},{title:"Why reuse matters",detail:"A header/footer/sidebar copied into every page means editing every page for one change. One component file imported everywhere: edit once, updates everywhere. Single-use components are also fine — separation itself has value."},{title:"Components nest",detail:"App itself is a component (the parent), rendered by main.jsx; components can contain other components."},{title:"Naming convention",detail:"Component names use PascalCase: every word starts with a capital letter (CourseCard)."},{title:"Rendering multiple components",detail:"Calling <CourseCard /> three times hits the same single-parent rule; wrap them in a div or a Fragment. Preview of the future: data from an API will be looped to render many cards."}],instructorExamples:["Site pages all importing the same header/footer/sidebar instead of duplicating them.","Rendering three CourseCards inside a div, then swapping to a Fragment and comparing the DOM in Inspect (Fragment adds no element)."],projectSteps:["Created function CourseCard in App.jsx reading from the course object (title, lessons, duration, added price: 100)","Emptied App to return just the CourseCard","Rendered one card, then three cards, practicing div wrapper vs Fragment"]},{episode:10,title:"Separating Components into Files",section:"JSX & Components",videoId:"KMBdcSgQ9og",url:"https://www.youtube.com/watch?v=KMBdcSgQ9og",duration:"5:24",summary:"Moving a component into its own file: why (too many components per file, organization, reuse elsewhere), creating src/components, moving CourseCard into CourseCard.jsx with export/import, understanding relative paths (./), and the fact that a default export can be imported under any name.",topics:[{title:"Why separate files",detail:"1) A page can't hold the code of dozens of components. 2) Organization: jump to any file with Ctrl+P instead of hunting through giant files. 3) Reuse: a component in its own file can be imported anywhere. Always ask 'why' before following any instruction — research or ask AI when nobody can answer."},{title:"The components folder",detail:"Create src/components (a common organizational convention, not enforced) and one .jsx file per component."},{title:"Move + export + import",detail:"Cut the CourseCard function into components/CourseCard.jsx, export default it, then import CourseCard in App.jsx — the editor auto-suggests the path. './' means the current file's location; '../' goes one level up."},{title:"Default exports are name-agnostic",detail:"With export default, the importing file may use any name and the code still works, because exactly one thing is exported. Renaming on import is sometimes used for consistency in big projects, but keep names matching for clarity."}],instructorExamples:["Ctrl+P file search to reach a component instantly.","Pause-and-think quiz: importing the default export under a different name still works — proven live."],projectSteps:["Created src/components/CourseCard.jsx and moved the component into it","Imported it in App.jsx and confirmed the three cards still render","Practice: create 2-3 more components, import them, then delete them"]},{episode:11,title:"Props Basics",section:"Props",videoId:"GUx89takPiA",url:"https://www.youtube.com/watch?v=GUx89takPiA",duration:"6:56",summary:"Props basics: the data a parent component sends to a child. He gives each of the four CourseCards its own data (title, lessons, price), shows the props object arriving in the child, and the string-vs-number distinction (quotes vs curly braces) tested with typeof.",topics:[{title:"What props are",detail:"Props (properties) are the data the parent component sends to the child component, which receives, processes and displays them. Here: App is the parent, CourseCard the child."},{title:"Sending props",detail:'Attributes on the JSX tag (title="HTML") are gathered by React into one object and passed to the component function as its parameter. The parameter can be named anything (props, courseDetails...).'},{title:"Inspecting props",detail:"console.log the parameter to see the gathered object in the browser console."},{title:"Strings vs numbers",detail:`title="HTML" sends a string; lessons={60} (curly braces) sends a number you can multiply later. Verified live with typeof: quoted value is 'string', braced value is 'number'.`}],instructorExamples:["Four course cards: HTML (30 lessons, 15 EGP), CSS (60 lessons, 35 EGP), JS (80 lessons, 50 EGP), React (70 lessons, 40 EGP).",'typeof test proving the difference between lessons="30" and lessons={30}.'],projectSteps:["Replaced the hard-coded course object with props-driven rendering","Gave each of the four CourseCards its own title, lessons and price","Logged the props object to the console to watch it arrive"]},{episode:12,title:"Build A Page And Organize Components",section:"Props",videoId:"Z7sMsqo6pjw",url:"https://www.youtube.com/watch?v=Z7sMsqo6pjw",duration:"9:36",summary:"Building a real page layout while practicing components: a components/layout folder with Header and Footer, a Navbar component nested inside Header, per-component CSS files, and why component-scoped CSS beats dumping everything in global styles.",topics:[{title:"Layout organization",detail:"As the site grows, group layout pieces (header, footer, sidebar) in components/layout/. Header.jsx returns a header element with a logo div ('Elzero Web School') and nav links (Home, Courses, About); Footer.jsx holds a single copyright paragraph."},{title:"Prettier in action",detail:"The formatter extension from lesson 3 re-indents the whole file on save (he prefers 2-space indentation; adjustable in settings)."},{title:"Import and compose in App",detail:"import Header/Footer into App.jsx, place Header above the courses and Footer below, inside the Fragment."},{title:"Component-scoped CSS",detail:"Header gets its own header.css imported by the component itself. Rationale: some pages (e.g. report pages) have no header, so global CSS would load unused selectors there; scoping means the styles load only where the component is used."},{title:"Component inside a component",detail:"The nav block is extracted into Navbar.jsx and rendered inside Header — practicing nested composition. nav/ul/li are plain HTML elements, unrelated to React itself."},{title:"Styling pass",detail:"Off-camera CSS: header background/colors, navbar list styling, body margin reset and font-family in index.css. Purely cosmetic, no React learning value — skippable."}],instructorExamples:["Header with logo 'Elzero Web School' and links Home / Courses / About.","Extracting the nav into Navbar and watching the page stay identical after the refactor."],projectSteps:["Created components/layout/ with Header.jsx and Footer.jsx","Extracted Navbar.jsx and nested it inside Header","Added header.css imported by the Header component","Basic CSS pass: header, navbar, body reset, footer, course cards"]},{episode:13,title:"Create Design And Discussion",section:"Props",videoId:"VqOqcn7c8dQ",url:"https://www.youtube.com/watch?v=VqOqcn7c8dQ",duration:"5:06",summary:"A pure review/design catch-up video: no new React. He shows the styling pass he did off-camera (courses grid with display:grid, 3 per row, more sample courses, navbar anchor scrolling to #courses, footer with dynamic year via JavaScript, card hover box-shadow) and explains which CSS file each style belongs in.",topics:[{title:"Where each style goes",detail:"Styles for something that exists only on the main page (the courses wrapper div) go in App.css; the main element used as a container on every page goes in index.css; body and other global rules also go in index.css. Per-component files (header.css, footer.css, CourseCard styles) stay with their components."},{title:"Page structure added",detail:"A main element wraps the page content below the header; the courses div gets class 'courses' and id 'courses' so navbar links can scroll to it via anchor."},{title:"Footer details",detail:"A JavaScript expression in JSX prints the current year next to 'All rights reserved'. Inline vs block elements: a strong (inline) sits beside text, a p (block) breaks to a new line — shown live when a paragraph removal changes the layout."},{title:"Card styling",detail:"A class on the course card plus CSS including a hover box-shadow. All lesson code is on the Elzero platform."}],instructorExamples:["Clicking the navbar Courses link to scroll to #courses (visible only on long pages).","Removing a paragraph in the footer and watching inline vs block behavior change the layout."],projectSteps:["Four+ sample courses with real data in a CSS grid, 3 per row","Navbar links, footer with dynamic year, card hover shadows","Assignment: reproduce this layout yourself and make it look even better; using AI for the cosmetic CSS is fine"],note:"Review video by design; all code is published on the Elzero platform."},{episode:14,title:"Destructuring Object Props",section:"Props",videoId:"8UftQ10Unmk",url:"https://www.youtube.com/watch?v=8UftQ10Unmk",duration:"4:06",summary:"Destructuring object props: breaking the incoming props object into individual variables, doing it inside the function body or directly in the parameter list, renaming a destructured key, and why order doesn't matter (names do).",topics:[{title:"Destructuring props",detail:"const { title, lessons, price } = props turns the incoming object into standalone variables; then use the bare names in JSX instead of props.title."},{title:"Destructuring in the parameter list",detail:"function CourseCard({ title, lessons, price }) does the same extraction at the function signature; React still sends one object — you are unpacking it, not receiving three separate values."},{title:"Renaming keys",detail:"{ title: courseName } renames during destructuring, useful when the incoming name could confuse or conflict."},{title:"Order is irrelevant",detail:"Destructuring matches by key name, so listing price before title changes nothing."}],instructorExamples:["Commenting out the props.* usage after switching to destructured variables and confirming the page still renders 30, 15, 35.","Renaming title to courseInfo mid-destructure and using the new name in the markup."],projectSteps:["Refactored CourseCard to destructure props, then moved destructuring into the parameter list"]},{episode:15,title:"Default Values For Props",section:"Props",videoId:"AmP65h3quI4",url:"https://www.youtube.com/watch?v=AmP65h3quI4",duration:"5:39",summary:"Default values for props: what happens when a prop is not sent (undefined), setting fallbacks in destructuring, and the crucial difference between a missing prop and an explicitly sent empty value.",topics:[{title:"Missing props are undefined",detail:"Adding a new course card with no attributes sends an empty object; every read prints undefined (shown six times in the console). This is plain JavaScript function behavior, not React magic — one more proof that solid JS pays off in React."},{title:"Default values in destructuring",detail:"{ title = 'Course Name', lessons = 0, price = 0 }: a missing prop falls back to its default; a sent prop always wins, whatever its type."},{title:"Missing vs explicitly empty",detail:"Sending price with an empty value (e.g. an empty string) is NOT the same as omitting it: the empty value is placed as-is (renders nothing), while an omitted key is undefined and triggers the default. Demonstrated with two cards: 'Unit Test' (lessons 10, no price → prints the 0 default) versus a card given an empty price (renders blank)."},{title:"Combining rename + default",detail:"{ title: courseName = '...' } renames and sets a fallback in one step; the equals sign simply follows the new name."}],instructorExamples:["New empty course card printing undefined for every field.","'Unit Test' course (10 lessons, no price) showing the price default 0 while a card with an explicitly empty price shows blank."],projectSteps:["Added default values to the CourseCard destructuring and tested missing vs empty props"]},{episode:16,title:"Passing Objects As Props",section:"Props",videoId:"mPsKlTicXF4",url:"https://www.youtube.com/watch?v=mPsKlTicXF4",duration:"8:33",summary:"Passing whole objects as props: define a course object in App, hand it to CourseCard as a single prop, then peel it open in the child — first reaching props.course.title, then destructuring the nested object, then a second destructure into final variables. Ends by defining two course objects and rendering two cards, previewing the data-driven pattern to come.",topics:[{title:"Passing an object as a prop",detail:"Instead of title=... lessons=... price=..., define const htmlCourse = { title, lessons, price } in the parent and pass course={htmlCourse}. The child receives a props object whose 'course' key holds the whole inner object."},{title:"Reading nested data step by step",detail:"First access props.course.title (object inside object). Then destructure the inner object out of props. Then destructure title/lessons/price out of that course object into usable variables."},{title:"Rename on pass",detail:"The prop name on the tag is your choice (course={htmlCourse}); what matters is what the child destructures."},{title:"Why this is the real pattern",detail:"Real apps hold many data objects; you pass each to its component. He defines two course objects (second one: 40 lessons, 25 price) and renders a card per object — the shape of the API-driven future."}],instructorExamples:["htmlCourse object passed as one prop, then unwrapped layer by layer with console checks at each stage.","Two course objects rendered as two cards through the same CourseCard."],projectSteps:["Refactored App to define course objects and pass them whole","Refactored CourseCard to destructure the nested course prop into variables","Rendered two object-driven cards"],note:"Auto-translation dropped many code identifiers (shown as placeholders); the concepts and access pattern (props → course → fields) are as demonstrated."},{episode:17,title:"Passing Objects Training",section:"Props",videoId:"d_hP8pqUCr0",url:"https://www.youtube.com/watch?v=d_hP8pqUCr0",duration:"4:50",summary:"A consolidation review of passing objects as props: re-deriving the two-stage destructure (pull course out of props, then pull title/lessons/price out of course), writing the course object inline inside the JSX tag, and re-applying default values when fields are missing.",topics:[{title:"Two-stage destructuring recap",detail:"Stage 1: const { course } = props (or { course } in the parameter list) pulls the inner object out. Stage 2: destructure title, lessons, price out of course. Same operation, two levels."},{title:"Inline objects in JSX",detail:"You can skip the named variable and write the object directly in the tag: course={{ title: 'JS', lessons: 60, price: 50 }}. The outer braces are JSX's 'run JavaScript' braces, the inner braces are the object literal — two different pairs."},{title:"Defaults again",detail:"A card with a missing price (React JS, no price) falls back to the destructuring defaults (price = 0); a fully empty object renders all defaults (none, 0, 0); a card with only a title (TypeScript) shows the title plus defaults."}],instructorExamples:["Building a third course (JS, 60 lessons, 50 EGP) inline in the tag with no variable.","An empty object prop rendering the full set of default values."],projectSteps:["Added third and fourth courses inline and verified defaults kick in for missing fields"],note:"Checkpoint lesson: he asks viewers to confirm 100% understanding before the course goes deeper."},{episode:18,title:"Spreading Props",section:"Props",videoId:"G2AGx8zzX88",url:"https://www.youtube.com/watch?v=G2AGx8zzX88",duration:"5:47",summary:"Spreading props: sending selected fields out of an object one by one, spreading the whole object with the spread operator, and what happens when an explicit attribute after the spread overrides a spread value.",topics:[{title:"Passing picked fields",detail:"Instead of the whole object, send only what you need: title={data.title} lessons={data.lessons}. The child destructures exactly those keys — same mechanics as before, drilled again deliberately."},{title:"Spreading a whole object",detail:"{...course} passes every key of the object as an individual prop. The child receives and destructures them exactly as if they were written out one by one."},{title:"Order matters when overriding",detail:"An explicit attribute placed after the spread wins over the spread value (e.g. {...course} duration={50}: the object has no duration, so 50 is added; a later explicit key overrides an earlier spread key of the same name)."},{title:"Lesson framing",detail:"Deliberately repetitive drilling of send → receive → destructure so the mechanics become automatic before real data work begins."}],instructorExamples:["Passing only title and lessons from the data object, commenting the rest.","Adding duration={50} after the spread so the child receives a key the object never had."],projectSteps:["Switched the cards between picked-fields passing and full-object spreading, verifying identical output"]},{episode:19,title:"The Children Prop",section:"Props",videoId:"C5mJgTjA7r4",url:"https://www.youtube.com/watch?v=C5mJgTjA7r4",duration:"7:23",summary:"The children prop: passing arbitrary content between a component's opening and closing tags, why it exists (cards that differ structurally, not just in data), converting self-closing tags to containers, and rendering props.children inside the component wherever you want it.",topics:[{title:"Why children exists",detail:"On the new Elzero platform some course cards differ structurally: one has challenges, another a count of applications, another an external link. Data props alone can't express per-card content differences — you need to pass content itself."},{title:"Self-closing vs container",detail:"<CourseCard /> is self-closing and can take no content. Writing <CourseCard> ... </CourseCard> turns it into a container like any HTML element."},{title:"Receiving children",detail:"React puts everything between the tags into props.children (a name React chose). Render {children} (via destructuring) anywhere in the component; its position in the card follows where you place it."},{title:"Children are optional and arbitrary",detail:"Some cards get content, others get none — both fine. Content can be any JSX: text, links, elements."}],instructorExamples:["The platform's course cards as the motivation: one shows 'This course has challenges', another a link to elzero.org labeled 'Elzero Course'.","Three cards: HTML card gets a link child, CSS course (cssCourse object: CSS, 50 lessons, 25 EGP) gets a text sentence, JS course (60 lessons, 28 EGP) gets nothing — all rendering correctly.","The price CSS accidentally coloring the injected link because it targeted 'the last element' — a styling aside, not a React issue."],projectSteps:["Converted CourseCard tags from self-closing to containers","Rendered {children} inside the card","Gave different children to different cards (link, note, none)"]},{episode:20,title:"Conditional Rendering",section:"Rendering & Lists",videoId:"yq4FctnSglI",url:"https://www.youtube.com/watch?v=yq4FctnSglI",duration:"11:45",summary:"Conditional rendering: building UI from conditions. Using an if/else before the return to prepare values, default values feeding the condition (no price → 0 → 'Free'), checking undefined for unsent props, and the ternary operator for inline conditions inside JSX (a normal if can't go inside JSX).",topics:[{title:"Conditional rendering idea",detail:"Display content based on a condition. He demonstrates with the price: if price equals 0 (its default when unsent), show 'Free'; otherwise show the price with the currency."},{title:"Prepare values with if/else before return",detail:"Declare a variable above the return, then if (price === 0) set it to 'Free', else set it to JSX containing the price and 'EGP'. Render the variable in the card."},{title:"undefined checks for unsent props",detail:"A course with no lessons attribute arrives as undefined; lessons === undefined means the person never wrote it, and the whole message can be swapped for a fallback sentence. console.log of each card's lessons proves the four values: 30, 50, 60, undefined."},{title:"Ternary operator inside JSX",detail:"Inside JSX you can't write a normal if statement; use the ternary: condition ? true-case : false-case. Applied to both price (0 → 'Free', else price + currency) and lessons (undefined → fallback message, else the count), then pasted inline into the markup."},{title:"Boolean props as an exercise",detail:"Rather than passing different paragraph content per course, pass a boolean prop and let the component decide what to render — left as the viewer's exercise (and effectively solved via the same conditional pattern)."}],instructorExamples:["Four courses: HTML (30, 15), CSS (50, 25), JS (60, no price → 'Free'), React JS (no lessons, no price → fallback message).","Console proof that an unsent lessons prop is literally undefined.","Copy-pasting the ternary from a scratch variable straight into the JSX, then shortening the text to keep the line readable."],projectSteps:["Implemented price condition (0 → 'Free') via if/else, then via inline ternary","Implemented lessons fallback via undefined check, then via inline ternary","Removed the scratch variables after inlining both ternaries"]},{episode:21,title:"Show and Hide Content",section:"Rendering & Lists",videoId:"C9XB0IMEX8k",url:"https://www.youtube.com/watch?v=C9XB0IMEX8k",duration:"6:52",summary:"Show/hide content with conditions, plus the solution to the previous exercise: a 'challenges' prop rendered as a yes/no message via ternary, and a featured-course badge rendered only when a boolean prop is set — done with a ternary returning null, then with the shorter && pattern.",topics:[{title:"Exercise solution: boolean-ish prop",detail:`Instead of passing content per card, pass challenges="yes" (or omit it). Inside the card: challenges === 'yes' ? 'Has challenges' : 'No challenges'. Cards without the prop read undefined and show the false case.`},{title:"Conditional element rendering",detail:"For a badge that should appear only on featured courses: pass a boolean prop (default false) and render { isFeatured ? <span>Featured</span> : null }. null renders nothing — no empty space, no placeholder."},{title:"The && shortcut",detail:"{ isFeatured && <span>Featured</span> } does the same job: if the left side is truthy, render the right side; otherwise render nothing. Equivalent to the ternary-with-null version."},{title:"Badge styling",detail:"The featured badge is styled with position absolute (top/right offsets) relative to the card — a simple orange label; exact values were improvised live."}],instructorExamples:[`All courses get challenges="yes" except the first, which omits the prop — console shows 'yes' three times and undefined once.`,"Marking the first two courses as featured and watching only their badges appear."],projectSteps:["Solved the challenges exercise with a ternary message","Added the featured-course badge with ternary/null, then refactored to &&"]},{episode:22,title:"Refining Course Cards",section:"Rendering & Lists",videoId:"7AiSw-hx9ZQ",url:"https://www.youtube.com/watch?v=7AiSw-hx9ZQ",duration:"7:59",summary:"A design pass on the course card: restructuring the markup (h3 title, lessons line, one info div grouping price and challenge message, special badge, styled 'Free' label) and writing the CSS live — a deliberate nostalgia/practice session, with the React logic unchanged.",topics:[{title:"Card markup cleanup",detail:"Drop the robotic labels ('course name is', 'price is'), promote the title to an h3, give the lessons count a class, and group price + challenge into one 'info' div. Multi-cursor editing (hold Alt) changes several lines at once."},{title:"Card CSS live",detail:"h3 margin-top reset, muted color for the lessons count, info div with a 1px top border, padding and centered alignment, and spacing tuned by eye."},{title:"Special badge",detail:".special with position: absolute, top/right offsets, orange background, white bold 12px text, small padding and rounded corners, positioned relative to the card."},{title:"Free label",detail:'The price ternary now renders a <span class="free">Free</span> for free courses versus the plain price + EGP for paid ones; the free styles reuse the badge code minus positioning, recolored green.'}],instructorExamples:["Alt + multi-select to strip repeated label text across lines.","Reusing the special-badge styles as the base for the free label."],projectSteps:["Restructured CourseCard markup (h3, lessons-count, info div)","Styled card, info row, special badge and free label","Verified the layout still adapts on mobile"],note:"CSS-focused episode; React logic untouched. He says styling sessions like this will be rare."},{episode:23,title:"Separating Course Data",section:"Rendering & Lists",videoId:"SdIhu8ZpU0w",url:"https://www.youtube.com/watch?v=SdIhu8ZpU0w",duration:"7:55",summary:"Separating the course data into its own file: building the course objects (now with isPublished and tags fields), exporting a courses array from data.js, importing it into App, and rendering cards by array index — ending with the key realization that manual index wiring is error-prone and needs a loop (next video).",topics:[{title:"Real apps are data-driven",detail:"The real-app pattern: you receive a set of data, process it, display it. This video lays the groundwork for everything after it."},{title:"Richer course objects",detail:"Each course object now holds title, lessons, price, isPublished (drives the badge condition) and tags. He notes you could derive 'has tags' from the data instead of a flag — left as something the viewer can now do."},{title:"data.js module",detail:"Create data.js (plain data, not code) and export const courses = [ ...objects... ]. Named export, imported in App to use the array. In a real project this role is played by a database/API — covered later in the course."},{title:"Rendering by index",detail:"courses[0], courses[1], courses[2] feed individual CourseCards (indexing starts at 0). Adding a third course means editing App again — he 'forgets' on purpose to show the flaw: data additions must display automatically, which a loop (next lesson) solves. In production the dashboard → database flow makes this moot."},{title:"Defaults still guard the data",detail:"A course with no price renders 'Free' via the zero default; writing price: 0 explicitly behaves the same because the condition keys on zero."}],instructorExamples:["console.log of courses[0].title and courses[1].title to verify the imported data.","Alt+Shift+Down to duplicate a course block for the third course (70→28 lessons edit).","Adding a course to data.js but forgetting to wire its index in App — the exact bug that motivates map()."],projectSteps:["Moved course objects into exported courses array in data.js","Imported the array in App and rendered three cards by index","Demonstrated the missing-card bug that loops will fix"]},{episode:24,title:"Rendering Courses With Map",section:"Rendering & Lists",videoId:"Tf-qRGX6bS4",url:"https://www.youtube.com/watch?v=Tf-qRGX6bS4",duration:"7:40",summary:"Rendering courses dynamically with map(): a refresher of the map higher-order function on numbers, then mapping the courses array to CourseCard components inside JSX, adding an id field and using it as the key prop. Adding a course to data.js now appears on the page automatically.",topics:[{title:"map refresher",detail:"map is a higher-order function that runs a function on every element of an array and returns a new array: numbers.map(n => n * 2) turns [1,2,3,4] into [2,4,6,8]. Arrow-function shorthand drops the parentheses and return. Review the JS course's map lesson first if shaky."},{title:"Returning elements unchanged",detail:"map can also return each element as-is — the exact pattern used for components: for every course in courses, return its CourseCard."},{title:"map inside JSX",detail:"Inside the JSX braces: { courses.map(course => <CourseCard key={course.id} course={course} />) }. No intermediate variable needed."},{title:"id and key",detail:"An id property is added to every course object in data.js; key={course.id} on each rendered card — keys will be explained deeply in the next lessons but are required now."},{title:"Dynamic by construction",detail:"Adding course #5 and #6 to data.js makes them appear instantly with zero markup changes — the dashboard → database → page flow of real apps."}],instructorExamples:["numbers.map(n => n * 2) printing 2, 4, 6, 8, then the same array returned unchanged.","Clicking through from courses.map to the data file to show nothing is invented.","Appending two new courses to data.js and watching both cards render."],projectSteps:["Added id to every course object","Replaced per-index cards with a single courses.map render","Passed key={course.id} on each CourseCard"]},{episode:25,title:"Understanding List Keys",section:"Rendering & Lists",videoId:"gSRMzXQBqvI",url:"https://www.youtube.com/watch?v=gSRMzXQBqvI",duration:"2:33",summary:"A short chat about list keys: the key is like a national ID that lets React identify each element regardless of its position in the list, so deletions and reorders render correctly. He also puts the course id into the DOM as card-<id> on each card div, and shows the console warning when the key is removed.",topics:[{title:"What the key is for",detail:"A unique identity per element (like a national ID). When course #5 (Git) is deleted, GitHub takes its visual spot, but React still knows which element is which through the key and re-renders correctly. Deleting, swapping and reordering are all tracked by key, not position."},{title:"Keys are required",detail:"Removing key={course.id} from the mapped CourseCard produces React's warning — the key must be present on list items."},{title:"Using the id in the DOM too",detail:"The object's id is also rendered into the card's HTML id via template literals: id={`card-${id}`}, producing card-1, card-2, ... — handy for inspecting that every element carries its identity."},{title:"Full understanding comes later",detail:"Deeper key experiments (why position-independent identity matters) are promised for later practical lessons."}],instructorExamples:["Deleting the Git course (#5) and watching GitHub (#6) slide into its place while React keeps identities straight.","Inspecting the rendered cards to see card-1 through card-6 in the DOM."],projectSteps:["Added id={`card-${id}`} to the CourseCard wrapper div"]},{episode:26,title:"Filtering Courses",section:"Rendering & Lists",videoId:"f6juP1NV23I",url:"https://www.youtube.com/watch?v=f6juP1NV23I",duration:"4:02",summary:"Filtering lists: the filter() higher-order function refresher, showing only special courses (HTML, React, GitHub), chaining filter().map() directly inside the JSX, and a second example filtering free courses (price === 0). He stresses this is plain JavaScript, not React magic.",topics:[{title:"filter() refresher",detail:"filter runs a condition on every element and returns only those that pass: courses.filter(course => course.isSpecial === true). Logged result: three courses — HTML, React, GitHub. (map, filter and reduce were the higher-order functions to review from the JS course.)"},{title:"Arrow shorthand",detail:"The concise body without braces/return works here exactly as with map."},{title:"Chaining filter + map in JSX",detail:"{ courses.filter(course => course.isSpecial).map(course => <CourseCard ... />) }: each course is checked, passers flow straight into map and render; failures drop out. One chain, or keep the filter in a separate variable above the return — both shown."},{title:"This is JavaScript, not React",detail:"filter and map are JS higher-order functions; React only renders what they return."},{title:"Second condition example",detail:"course.price === 0 filters the free courses — React comes out as the free one."}],instructorExamples:["specialCourses logged to the console: HTML, React, GitHub.","Swapping the isSpecial condition for price === 0 to show only free courses."],projectSteps:["Filtered the rendered list to special courses via filter().map() chain","Re-filtered by price === 0 to show only free courses"],note:"This episode's transcript was only available in the original Arabic; extracted directly from it."},{episode:27,title:"Handling Empty Lists",section:"Rendering & Lists",videoId:"RPUt1jhXrm4",url:"https://www.youtube.com/watch?v=RPUt1jhXrm4",duration:"6:38",summary:"Handling empty lists: when a filter matches nothing it returns an empty array, and the user needs a clear message instead of a blank area. Multi-line ternary formatting with wrapping parentheses, and the length > 0 condition deciding between the list and a 'no courses' message.",topics:[{title:"The empty-result problem",detail:"A user filters for free courses; if none match, filter returns an empty array and the page shows nothing — no way to tell whether it's empty or broken. You must handle this case with a message."},{title:"Multi-line ternary layout",detail:"For big true/false branches: condition on its own line, then ( true content ) and ( false content ) each wrapped in parentheses across lines. Pure formatting, keeps long JSX readable."},{title:"The length condition",detail:"filtered.length > 0 ? ( render the mapped cards ) : ( 'We have no big courses' message ). An empty array has length 0 — a reliable, explicit check."},{title:"Test data",detail:"'Big courses' = courses with lessons > 100 (none — triggers the empty message); changing to > 50 matches JS (70) and React (80) and renders the cards."}],instructorExamples:["Toggling the lessons threshold between 100 (empty message) and 50 (two cards) to prove both branches.","console proof that the filtered array's length is 0 when nothing matches."],projectSteps:["Filtered big courses and rendered them only when the result is non-empty","Added the empty-state message in the false branch"],note:"He points out this combined code would terrify a day-one learner — by this lesson you write it easily, which is the point of the step-by-step buildup."},{episode:28,title:"Create Stats Component",section:"Rendering & Lists",videoId:"pjVTmmIpb_I",url:"https://www.youtube.com/watch?v=pjVTmmIpb_I",duration:"7:33",summary:"Creating a Stats component: passing the courses array down and computing live counts — total courses (length), free courses (filter price, with the ?? fallback for a missing price key), and special courses (filter isSpecial) — more deliberate practice on props, destructuring and higher-order functions.",topics:[{title:"Stats component idea",detail:"A stats box above the courses showing numbers like total courses, free courses, special courses. New component, exported and rendered in App, receiving the courses array as a prop; destructured on receipt and console-verified."},{title:"Total count",detail:"courses.length is the total."},{title:"Free count with a data pitfall",detail:"courses.filter(c => c.price === 0).length undercounts: a course whose price key is missing entirely isn't 0, it's undefined. The default value from lesson 15 lives in CourseCard, not here — don't mix them up. Fix: nullish coalescing, (c.price ?? 0) === 0, so a missing price counts as free."},{title:"Special count",detail:"Same pattern with isSpecial === true: filter then length. Result on the current data: 6 total, 3 special."},{title:"Same defenses apply",detail:"If the incoming stats data itself could be empty/missing, apply the same guards (defaults, empty-state handling) learned for the cards."}],instructorExamples:["The free-count bug live: removing a course's price key makes the count wrong until ?? 0 fixes it.","Ctrl+click on the passed prop to jump to the data source."],projectSteps:["Created the Stats component and passed courses into it","Computed and displayed total, free and special course counts","Handled the missing-price case with ?? 0"],note:"Auto-translation dropped many code identifiers; the computations and the ?? fix are as demonstrated."},{episode:29,title:"Events Introduction",section:"Events",videoId:"AZDtlbnkbFI",url:"https://www.youtube.com/watch?v=AZDtlbnkbFI",duration:"2:22",summary:"Events introduction: the same events known from JavaScript (click, paste, select...) — nothing new. He wires a button's onClick to a function that prints the course name to the console, just to establish the idea before going deeper.",topics:[{title:"Events are the JS events you know",detail:"Click, paste, select-box changes — no new concept, now used inside React components."},{title:"First onClick",detail:"Define a function whose job is one action (here: print the course name to the console), then attach it to a button with onClick={functionName}. 'When I click it, run this function' — the naming says it."},{title:"Reading data from the closure",detail:"The handler prints the course's data from the surrounding scope — a first taste of handlers acting on component data."}],instructorExamples:["A button on the card that prints the course name on every click, right under the new stats box."],projectSteps:["Added a button to the course card and wired onClick to a console-logging function"],note:"Intro-only lesson by design."},{episode:30,title:"Passing Arguments To Event Handlers",section:"Events",videoId:"ehRNEYZSbdk",url:"https://www.youtube.com/watch?v=ehRNEYZSbdk",duration:"3:40",summary:"Passing arguments to event handlers: the terminology (onClick prop, event handler), why onClick={handler('msg')} fires immediately on render, and the arrow-function wrapper (onClick={() => handler('msg')}) that defers the call to click time. Two buttons send different messages to one shared handler.",topics:[{title:"Terminology",detail:"onClick is a prop you pass to React telling it what to execute when the event occurs; the function you trigger is the event handler — it performs an action when the chosen event happens. All covered before in the JS course."},{title:"The immediate-invocation trap",detail:"Writing onClick={handleClick('Hello')} calls the function while the component renders — it runs as soon as the page opens, before any click. Demonstrated live."},{title:"Arrow-function wrapper",detail:"onClick={() => handleClick('Hello')}: the arrow function does nothing at render time; on click it calls the handler with your argument. This is why handlers with arguments are always wrapped."},{title:"One handler, many senders",detail:"A 'Save Course' button sends 'Save Course' and a 'Share Course' button sends 'Share Course' to the same function, which prints whichever message arrived — the argument lets one handler serve many actions."}],instructorExamples:["The console message appearing on page load when the handler is passed with parentheses — the bug the arrow wrapper fixes.","Save and Share buttons both calling the same handler with different messages."],projectSteps:["Refactored the click handler to take a message parameter","Wired two buttons through arrow-function wrappers with different arguments"]},{episode:31,title:"Understanding The Event Object",section:"Events",videoId:"EFwc9fDexLw",url:"https://www.youtube.com/watch?v=EFwc9fDexLw",duration:"3:38",summary:"Understanding the event object: the handler automatically receives an event object on click, and from it you can read the event type (e.type → 'click', a PointerEvent) and the clicked element via e.currentTarget — then use it like any DOM element (textContent, className, add classes).",topics:[{title:"The event object arrives by itself",detail:"With onClick={showInfo} and function showInfo(e), React passes the event object on click — no argument passing needed. console.log(e) shows the full object in the console."},{title:"Reading the event",detail:"e.type is the event name ('click'); the object itself is a PointerEvent. Everything about what happened lives on it."},{title:"currentTarget",detail:"e.currentTarget is the element you clicked. Once you hold it, it's a normal DOM element: read its textContent, its className, or add a class to it — demonstrated by printing the button's text ('show event info') and class ('show')."},{title:"Why it matters",detail:"Knowing what event occurred and where lets you take different actions per event — the basis of games and complex interactions (click vs double-click vs right-click). Explained in depth in the JS course."}],instructorExamples:["Drilling into the logged event object to find type and currentTarget among its properties.","Reading the button's own text and class list from e.currentTarget."],projectSteps:["Replaced the two buttons with one 'Info' button","Logged and inspected the event object, its type and currentTarget"]},{episode:32,title:"Event Propagation",section:"Events",videoId:"DLN7diHRud0",url:"https://www.youtube.com/watch?v=DLN7diHRud0",duration:"3:42",summary:"Event propagation (bubbling): clicking a button inside a card fires both the button's handler and the card's onClick, because the event bubbles up through parents. Stopping it with e.stopPropagation() in the child's handler so only the button's action runs.",topics:[{title:"Bubbling",detail:"An event on a child element propagates upward through its parents. With onClick on the card and onClick on the button inside it, clicking the button triggers the button's function and then the card's function — the event keeps rising until it finds the parent's handler."},{title:"Demo setup",detail:"The card gets an onClick that logs a message; clicking anywhere on the card (including the button area) logs it — proof the click reaches the parent."},{title:"stopPropagation",detail:"In the child's handler, take the event parameter and call e.stopPropagation() — no autocomplete, memorize it. Now the button's click runs only the button's function; clicking elsewhere on the card still runs the card's function."},{title:"Why it's important",detail:"Far more important than it looks in this simple demo; the groundwork is being laid for later lessons where nested interactive elements are everywhere."}],instructorExamples:["Clicking the button and watching both messages log (button's, then card's) before the fix.","After stopPropagation: button click logs only its own message, card body click still logs the card's."],projectSteps:["Added a card-level onClick handler","Stopped the button's event from bubbling with e.stopPropagation()"]},{episode:33,title:"What Is State ?",section:"State",videoId:"ywmqJ5QZ5N4",url:"https://www.youtube.com/watch?v=ywmqJ5QZ5N4",duration:"7:24",summary:"What is state — the theory lesson. State is the current condition of a thing; in React it is the data React reserves for a component so it survives between renders. Shopping-cart and dark/light-mode examples, 'state is the component's memory', each component owns its state, and updating state makes React re-render just the affected part.",topics:[{title:"The word 'state'",detail:"Means the current condition of something (its meaning comes from context: state of California vs state of the application). In React: the state of a specific thing in your UI."},{title:"Shopping cart example",detail:"Add a product, keep browsing, add another; open the cart and everything is there; increase a product from 1 to 2 or remove it. The cart's contents persisting and updating is exactly the state idea."},{title:"Dark/light mode example",detail:"Flip the site from light to dark and it stays dark as you move between pages — the mode is stored in state."},{title:"State = component memory",detail:"Data React reserves for the component that travels with it between renders. Each component has its own state; a component with nothing changing needs no state at all."},{title:"Update → re-render",detail:"Updating state asks React to re-render the component — only the modified part, not the whole page. The likes counter picture: button → update function changes count 0→1 → React re-runs the component function, recalculates, and updates just that paragraph in the DOM to reflect the new data."},{title:"Theory is a warm-up",detail:"If none of this clicked yet, that's fine — it exists so the practical code in the next lessons feels familiar. Behind-the-scenes storage details come later."}],instructorExamples:["E-commerce cart: add products, change quantities, remove — state persists across pages.","Likes counter diagram: increase button, update function, count 0→1, paragraph re-rendered alone."],projectSteps:[],note:"This episode's transcript was only available in the original Arabic; extracted directly from it."},{episode:34,title:"Create A Counter With useState Hook",section:"State",videoId:"TtC0m3eL7GY",url:"https://www.youtube.com/watch?v=TtC0m3eL7GY",duration:"8:35",summary:"Building a counter with the useState hook: what useState returns (a value and its updater function), array destructuring to name them [count, setCount], the initial value, and wiring an Increase button — including why the updater is wrapped in its own function instead of being called directly in onClick.",topics:[{title:"Counter component setup",detail:"New Counter component file, exported and rendered in App below the courses; old demo data removed."},{title:"useState",detail:"import { useState } from 'react'. Calling useState(0) returns an array of two elements: the current value (starts at the initial value 0) and the function that manages that value. Curious learners can jump into React's source to see how it's built — not recommended for beginners."},{title:"Array destructuring",detail:"const [count, setCount] = useState(0) names the two returned elements. Changing the initial value to 20 makes the console show 20 — proof of which element is which."},{title:"The increase flow",detail:"A handleIncrease function calls setCount(count + 1); the button's onClick runs handleIncrease. Clicking increments 1, 2, 3...; a page refresh resets to the initial value (persisting state comes later)."},{title:"Why wrap in a function",detail:"onClick={setCount(count + 1)} would call the updater during render — React literally errors that you can't update during render. Same lesson as the events videos: wrap in a function so it runs on click, not at render. After showing it, he inlines the arrow wrapper and drops the extra function: the whole counter logic is one line."}],instructorExamples:["Logging the two elements useState returns to see value + function.","React's own 'too many re-renders / cannot update during render' error proving the direct-call trap."],projectSteps:["Created the Counter component with useState(0)","Increase button increments via setCount(count + 1)","Verified re-render on each click and reset on refresh"]},{episode:35,title:"Use State To Show And Hide Counter",section:"State",videoId:"Iaip7xVczWY",url:"https://www.youtube.com/watch?v=Iaip7xVczWY",duration:"7:27",summary:"Using state to show and hide the counter: a Decrease button first, then an isVisible state with Show/Hide buttons, the ternary and && render patterns, proving state updates even while hidden, and finally merging both buttons into one toggle button with setIsVisible(!isVisible) whose label is derived, not stored.",topics:[{title:"Decrease button",detail:"Copy the Increase button, change the text to Decrease and the update to count - 1. No negative-number guard yet — noted as missing logic."},{title:"React DevTools state view",detail:"The Components tab shows the Counter's live state values; both states (count and visibility) appear and update there."},{title:"isVisible state",detail:"const [isVisible, setIsVisible] = useState(true) — initial value depends on your idea: he wants the counter visible at first. Show button: setIsVisible(true); Hide button: setIsVisible(false). Paragraph rendered with isVisible ? <p>...</p> : null, then the && equivalent."},{title:"State lives independent of visibility",detail:"Increasing the counter while its paragraph is hidden works fine (count reached 22 while hidden); Show reveals the current value. State is the component's memory, on or off screen."},{title:"One toggle button",detail:"Two buttons is wrong UX; use one: onClick={() => setIsVisible(!isVisible)} — 'not isVisible' flips the current boolean (true→false→true). This toggle technique will be used constantly."},{title:"Derive, don't store",detail:"The button's text is a ternary in the JSX: isVisible ? 'Hide' : 'Show'. The label is derived from state, never stored in state itself."}],instructorExamples:["Counting up to 22 with the paragraph hidden, then showing it to reveal 22.","Button text switching Hide→Show→Hide as the box toggles."],projectSteps:["Added Decrease button","Added isVisible state with Show and Hide buttons","Merged into a single toggle button with a derived label"],note:"This episode's transcript was only available in the original Arabic; extracted directly from it."},{episode:36,title:"Toggle Course Description With State",section:"State",videoId:"3tZ0L758Fl8",url:"https://www.youtube.com/watch?v=3tZ0L758Fl8",duration:"8:57",summary:"Applying show/hide per course card: each card gets a description field and its own toggle button, proving state is independent per component instance — and a bonus exercise, invented live, to hide the button entirely for courses that have no description.",topics:[{title:"Per-card state",detail:"Adding a description to the course data and a Show/Hide Description button to CourseCard gives every card its own independent state: toggling one card never affects the others, because each rendered component instance owns its state."},{title:"Naming states descriptively",detail:"Name the state after what it controls (e.g. showDescription) — not a long name, a clear one."},{title:"Hidden by default",detail:"This time the initial value is false: descriptions start hidden, the button reads 'Show Description'."},{title:"Plumbing the new field",detail:"The description travels data.js → prop → destructured variable → conditional paragraph; the button label flips with the same ternary pattern."},{title:"Exercise: no description, no button",detail:"Courses without a description shouldn't show the button at all. Solution: { description && <button>... } — the button renders only when the field exists. Adding a description to the React course makes its button appear instantly."}],instructorExamples:["Toggling three cards independently to prove state isolation.","The React course gaining a button the moment a description is added to its data — he had the viewer pause and solve it first."],projectSteps:["Added description to course data and piped it through props","Per-card show/hide description toggle","Conditionally rendered the button only when a description exists (the same true/false conditional-render logic from earlier lessons)"],note:"Auto-translation dropped some identifiers; the state/props flow is as demonstrated. The transcript names the toggle condition inconsistently (auto-translation); the topic follows the video title and the description field he adds in this lesson."},{episode:37,title:"Change Styles Based On State",section:"State",videoId:"a0yvIwUbiBY",url:"https://www.youtube.com/watch?v=a0yvIwUbiBY",duration:"5:01",summary:"Changing styles based on state: the counter gets a full visual refresh, and the count badge switches color by value — blue at zero, green above zero, red below zero — by computing a class name from the count state with if/else-if conditions.",topics:[{title:"Prepared classes",detail:"Three CSS classes are ready in the counter's CSS file: 'zero' (default blue), 'positive' (above zero, green), 'negative' (below zero, red). The point is the React logic, not the CSS."},{title:"Compute the class from state",detail:"let countClass = 'zero' as the default; if (count > 0) countClass = 'positive'; else if (count < 0) countClass = 'negative'. The condition runs against the count state on every render."},{title:"Combining classes",detail:"The badge paragraph needs both its base 'badge' class and the state class: className built as a string containing 'badge' plus the computed variable."},{title:"No state for the color",detail:"DevTools shows only two states (count, show/hide) — the color is derived from count, not stored. Derived values never get their own state."},{title:"Suggested exercises",detail:"Set a specific class at a specific number; show a message when the count reaches a target. Same conditional pattern, self-driven practice."}],instructorExamples:["Counting up: badge turns green; back through zero: blue; below zero: red — with DevTools open watching the state drive it."],projectSteps:["Redesigned the counter and page styling","Badge class now switches zero/positive/negative from the count state"]},{episode:38,title:"Reset And Limit Counter With State",section:"State",videoId:"nVdDpa73HA4",url:"https://www.youtube.com/watch?v=nVdDpa73HA4",duration:"5:32",summary:"Reset and limit logic for the counter: a Reset button that sets count straight to zero, disabling buttons with the disabled attribute driven by state conditions (Reset and Decrease off at zero, Increase off at the cap), and why >= 10 beats === 10 when other code paths could change the value.",topics:[{title:"Reset button",detail:"A third button: setCount(0) unconditionally — no adding or subtracting, just set the value to zero."},{title:"disabled driven by state",detail:"At count 0 the Reset button shouldn't be clickable: disabled={count === 0}. Same condition on Decrease so the counter never goes negative — the missing guard from the earlier lesson."},{title:"Capping the Increase",detail:"Ten products max: disabled={count === 10} stops Increase at 10."},{title:"=== vs >= for safety",detail:"If the only way count changes is this button, === 10 is fine. If anything else could push it past (a glitch to 11), the === cap silently fails and counting runs away; >= 10 keeps the button disabled until the value drops back below the cap."},{title:"CSS prep habit",detail:"Styles for planned lessons (including the disabled look) are prepared before recording; mid-video ideas get styled after and shown next lesson."}],instructorExamples:["Increasing to 10 locks Increase; resetting returns to zero and locks Reset and Decrease.","The 'count to a billion' failure mode if the cap only checks equality."],projectSteps:["Added Reset button setting count to 0","Disabled Reset/Decrease at 0 and Increase at the 10 cap","Prepared disabled-button styles"]},{episode:39,title:"Update Text With State",section:"State",videoId:"G6u_ucK9PfQ",url:"https://www.youtube.com/watch?v=G6u_ucK9PfQ",duration:"4:30",summary:"Updating text with state: a Name Preview mini-app — a controlled input whose value lives in state, onChange reading e.target.value into setName on every keystroke, a live preview paragraph, and a Clear button that empties the state.",topics:[{title:"Preview component",detail:"New component file with useState imported from React; const [name, setName] = useState('') — the input's initial value is an empty string."},{title:"Controlled input",detail:"The input's value={name} ties it to state, and onChange={(e) => setName(e.target.value)} feeds every keystroke back into state — the same e.target from the events lessons, now reading .value."},{title:"Live preview",detail:"A paragraph renders {name} below the input, updating on every keystroke."},{title:"Clear button",detail:"A button calling setName('') empties the input and preview at once."},{title:"Trivial app, serious concept",detail:"This exact pattern scales to real projects; big apps are these small ideas composed — don't be intimidated by more code around them."}],instructorExamples:["Typing in the field and watching the preview mirror it live.","Clear button emptying both input and preview."],projectSteps:["Built the Name Preview component with a controlled input","Added live preview paragraph and Clear button","Rendered it in App below the form area"]},{episode:40,title:"Search And Filter Courses With State",section:"State",videoId:"W8Op0sWshWk",url:"https://www.youtube.com/watch?v=W8Op0sWshWk",duration:"7:04",summary:"Searching and filtering courses with state: six more courses added to the data, a search input in App feeding a search state, filter + toLowerCase + includes to match course titles, rendering filteredCourses instead of courses, and piping the filtered list into the Stats component so the numbers follow the search.",topics:[{title:"Setup notes",detail:"Six extra courses added for realistic searching; new HTML classes and CSS are provided on the lesson page of the Elzero platform (link in the video description)."},{title:"The concept is not trivial",detail:"The Name Preview looked trivial, but 'type here, filter there' is the foundation of real search/filter features."},{title:"Search state",detail:"const [search, setSearch] = useState('') — empty string means 'not searching yet', so all courses show initially."},{title:"Case-insensitive matching",detail:"const filteredCourses = courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase())): typing 'HT' keeps HTML (title contains 'ht') and drops CSS. Both sides lowercased to avoid case issues."},{title:"The input",detail:"A label + text input above the list; onChange takes e.target.value into setSearch, exactly like the Name Preview. The rendered list switches from courses to filteredCourses."},{title:"Live stats",detail:"Passing filteredCourses (instead of courses) into the Stats component makes the statistics update as you search — one line, huge effect."}],instructorExamples:["Search 'H' leaves only HTML; search 'IT' leaves Git and GitHub (vs PHP, TypeScript, Command Line for other terms).","Stats recomputing live as the search narrows the list."],projectSteps:["Added search state and input to App","Filtered course titles case-insensitively","Rendered filteredCourses and fed them to Stats"]},{episode:41,title:"Filter Courses By Type And Price",section:"State",videoId:"_pCZM2kwuW0",url:"https://www.youtube.com/watch?v=_pCZM2kwuW0",duration:"12:54",summary:"Filter by course type: a select box (All / Free / Paid) driven by a typeFilter state, the filter logic with early returns and a fall-through 'return true' for 'all', and the crucial insight that the type filter must run on the search-filtered list, not the original courses, so both filters compose.",topics:[{title:"typeFilter state and select box",detail:"const [typeFilter, setTypeFilter] = useState('all'); a select with options all/free/paid, its value bound to the state and onChange writing e.target.value back — same controlled-input pattern as the search field."},{title:"The filter logic",detail:"Filter the list with: if (typeFilter === 'free') return course.price === 0; if (typeFilter === 'paid') return course.price > 0; return true. The final return true is the trick: 'all' never enters either if, so every course passes."},{title:"Walk-through of each branch",detail:"Step-by-step trace: choosing 'free' enters the first if and keeps or drops each course by price; choosing 'paid' skips to the second if; choosing 'all' skips both and returns everything."},{title:"Compose filters in the right order",detail:"The type filter reads from filteredCourses (the search result), not the original courses — otherwise choosing a type silently discards the search. Chained this way, search and type update together live; DevTools shows both states."},{title:"Numbers on screen",detail:"With 12 courses: 3 free, 9 paid. Searching 'IT' leaves Git + GitHub (neither free); 'L' leaves two free + the paid HTML; stats follow whichever list you pass them."},{title:"Naming is a science",detail:"His own names (filteredCourses vs typeCourses) are teaching-shot names, not by-the-book; in real projects pick names that say exactly what each list holds — bad naming misleads even its author."}],instructorExamples:["Typing 'IT' with type=free showing nothing (an empty state worth handling), type=paid showing two.","Letter 'L': two free courses + paid HTML under 'all'; one course under 'paid'."],projectSteps:["Added typeFilter state and the All/Free/Paid select","Filtered by price rules with the return-true fall-through","Chained the type filter onto the search-filtered list and re-pointed Stats"]},{episode:42,title:"Filter Special Courses With Checkbox",section:"State",videoId:"x3yOW8o0f3U",url:"https://www.youtube.com/watch?v=x3yOW8o0f3U",duration:"7:40",summary:"The third filter — a 'special courses' checkbox — and the full integration of all filters working together (search text + type select + special checkbox), plus a new 'paid' counter added to the Stats component. Final filters lesson; the naming caveat and his no-script teaching approach close it out.",topics:[{title:"Special-only checkbox state",detail:"A boolean state (default false = show everything) toggled by a checkbox: checked means 'only special courses'. Same pattern as the type filter: if the flag is on, keep courses with isSpecial === true; if off, return every course."},{title:"Checkbox wiring",detail:"The checkbox is a controlled input like the others: its checked value comes from the boolean state and onChange flips it — no id/name attributes needed for the demo."},{title:"All filters composed",detail:"Search text, type select and special checkbox all chain onto the same list and re-render together; every combination works (e.g. special + free shows only Command Line; special shows Command Line and GitHub)."},{title:"Stats extended to four",detail:"The Stats component gains a paid counter (price > 0) alongside total, free and special; stats receive the fully filtered list, so 'total' means the total after filtering — 12/3 free/9 paid with no filters, shrinking as filters apply."},{title:"Teaching without a script",detail:"Over 90% of the ideas come to him as he records — by design, so viewers see real mistakes, fixes and research. Excuse the naming; in company code it would be review-grade."}],instructorExamples:["Checking 'special' after searching: only the special courses within the current search results remain.","Stats reading total 12, free 3, paid 9, special 5 unfiltered — and dropping to 1/1/0/1 under special+free."],projectSteps:["Added the special-only checkbox and its boolean state","Composed search + type + special filters on one list","Added the paid counter to Stats"],note:"Auto-translation dropped several identifiers; filter semantics are as demonstrated. This ends the filters arc."},{episode:43,title:"Combine Course Filters",section:"State",videoId:"0l34u8su4MY",url:"https://www.youtube.com/watch?v=0l34u8su4MY",duration:"13:55",summary:"Merging the three separate filters (search text, free/paid select, special checkbox) into one allFilteredCourses list. Instead of searching for matches, each condition throws out the courses you do not want with return false, and whatever remains is shown. He also covers whether to keep filters separate or combine them, and a mistake with the search condition fixed by negating it with !.",topics:[{title:"Separate or combined filters",detail:"There is no right or wrong: it depends on your logic. Separate filters are easier to test case by case; with very complex logic, merging everything at once can let a case slip by unnoticed. Here the three filters (search text, free/paid, special only) get merged into one."},{title:"One allFilteredCourses variable",detail:"A new allFilteredCourses variable runs .filter() on the main courses data, and the old separate filtered lists are no longer used. First he logs each course to the console and returns true, so every course stays. Then he passes allFilteredCourses to both the Stats component and the courses list on the page."},{title:"Early return: remove what you do not want",detail:"Instead of looking for the courses that match, the callback reverses the logic: if a course fails a condition, return false and it is removed. Whatever is left at the end is the data you need. The callback ends with return true for every course that survives."},{title:"Search condition and the ! fix",detail:"Checking whether the lowercased title includes the search text and returning false removes the matching courses, the opposite of what is wanted (typing 'tm' removes the HTML course). Negating the condition with ! fixes it: return false when the title does not include the search text. Typing 'it' then leaves only Git and GitHub."},{title:"Free/paid and special conditions",detail:"Each filter removes a course only when two things are true. Free selected and the price is not zero: remove. Paid selected and the price equals zero: remove. Special only checked and the course is not special (isSpecial is false): remove. The free option shows three courses, two of them special."},{title:"All filters together",detail:"He tests the filters combined: free or paid, plus special only, plus a search letter all work on the same list at once. His closing advice: when you are stuck finding what to show, throw out what you do not want first and work with what is left."}],instructorExamples:["Typing 'it' in the search box: only Git and GitHub remain.","Selecting 'free': three courses remain, and two of them (Command Line and React) are special.","Using the first (wrong) condition without !: typing 'tm' removes the HTML course instead of keeping it."],projectSteps:["Created allFilteredCourses with .filter() on the main courses data and passed it to Stats and the course list","Rewrote the search, free/paid and special conditions as early return false checks","Fixed the search condition by negating it with !"],note:"Built from the original Arabic transcript of the video, plus the code on screen in lessons 44 and 45 (variable names such as allFilteredCourses checked there)."},{episode:44,title:"Reset All Course Filters",section:"State",videoId:"rZa8sfNb6gQ",url:"https://www.youtube.com/watch?v=rZa8sfNb6gQ",duration:"4:32",summary:"A Reset button that returns all three filters (search text, free/paid select, special-only checkbox) to their defaults in one click, and is disabled when the filters are already at their defaults. He then moves the logic inline into the button's attributes.",topics:[{title:"A resetFilters function",detail:"One function controls several states at once and returns them to their defaults: setSearch sets the search back to an empty value, setTypeFilter sets the free/paid filter back to 'all', and setSpecialOnly sets the special checkbox back to false."},{title:"The Reset button",detail:'A button labeled Reset is added after the label, with type="button" and onClick set to the function. Clicking it brings everything back to how it was.'},{title:"Disable the button at defaults",detail:'The button gets a disabled attribute that is true only when every state is at its initial value: search === "" && typeFilter === "all" && !specialOnly. Breaking any one of these conditions enables the button again.'},{title:"Doing it inline",detail:"He comments out the separate function and writes the same logic inside an arrow function on the button, so everything about the button lives in one place. The old function stays commented in the code for the platform and is removed later. The disabled condition relies only on the state values."}],instructorExamples:["Typing a search, picking a type and ticking special, then clicking Reset: everything returns to the default view.","With all filters at their defaults, the Reset button is disabled."],projectSteps:["Created a resetFilters function that sets search to empty, type filter to 'all' and special-only to false","Added a Reset button with onClick calling it","Added a disabled condition that checks all three states are at their defaults","Moved the reset logic into an inline arrow function on the button"],note:'Transcript and code checked against the code frames on screen in the video. The reset logic ends up inline on the button: onClick={() => { setSearch(""); setTypeFilter("all"); setSpecialOnly(false) }} and disabled={search === "" && typeFilter === "all" && !specialOnly}.'},{episode:45,title:"Extract Course Filters Component",section:"State",videoId:"ntfYhw2jE38",url:"https://www.youtube.com/watch?v=ntfYhw2jE38",duration:"7:26",summary:"Moves the whole filter block (search, free/paid select, special checkbox, Reset) out of App into its own CoursesFilter component in src/components. State stays in App and is passed down as props. The CSS moves to its own file. A review of components, props and organizing code.",topics:[{title:"Why extract it",detail:"A review lesson: components, props sent from parent to child, and organizing code. The filter block (the div with class courses-search) should not live in App in its current form, so it is cut out and given its own component."},{title:"A new CoursesFilter component",detail:"A new file src/components/CoursesFilter.jsx with function CoursesFilter that returns the cut JSX, exported as default. At first it starts with props as the parameter and a console.log(props), with the parts that need data temporarily commented out so nothing errors."},{title:"Passing the state down as props",detail:"In App he imports CoursesFilter and places it right under Stats where the filter was: <CoursesFilter search={search} setSearch={setSearch} typeFilter={typeFilter} setTypeFilter={setTypeFilter} specialOnly={specialOnly} setSpecialOnly={setSpecialOnly} />. He logs props to see what arrives, then destructures them in the parameters: { search, setSearch, typeFilter, setTypeFilter, specialOnly, setSpecialOnly }."},{title:"Moving the CSS",detail:"The filter rules (courses-search, courses-search-label, courses-search-controls and the rest) are cut from App.css into a new courses-filter.css next to the component, imported in CoursesFilter.jsx. App.css keeps only the rest, such as the .courses grid. He checks in the browser that everything still looks the same."},{title:"useState stays in App",detail:"CoursesFilter does not call useState: the state and its setters stay in App, which sends them to the child. App is much shorter now, and he says the filtering logic could be shortened further by moving it elsewhere, which he leaves for a later lesson."}],instructorExamples:["Typing 'it' with Paid Courses selected: Git and GitHub remain; stats show Free 0, Paid 2, Special 1.","Free, paid, special-only and Reset all still work from the new component, and the page looks the same."],projectSteps:["Created src/components/CoursesFilter.jsx and moved the filter markup into it","Imported it in App under Stats and passed search, typeFilter and specialOnly with their setters as props","Destructured the props in the component parameters","Moved the filter CSS from App.css into courses-filter.css and imported it in the component"],note:"Transcript and code checked against the code frames on screen in the video (file and prop names verified on screen)."},{episode:46,title:"Introduction To Routing And Setup",section:"Routing",videoId:"DgS-WeSxoo0",url:"https://www.youtube.com/watch?v=DgS-WeSxoo0",duration:"6:47",summary:"First lesson of the routing series. Why routing exists (static sites with one folder per page vs dynamic sites vs routes you fully control), then installing React Router, wrapping the app in BrowserRouter in main.jsx, and adding the first two Route elements inside Routes in App.jsx to see that a route simply returns an element.",topics:[{title:"Why routing",detail:"The goal of the series: create separate pages and route to them, so the content built so far (counter, name preview, courses and filters) can later live in its own place and be explored one piece at a time. After this, the course returns to state and more advanced experiments."},{title:"Static site vs dynamic site vs routes",detail:"Static store: a products folder with one page per product (100 products = 100 pages), and a special folder for special products, so editing a shared header or footer means editing every page. Dynamic site (PHP example): one product.php?id=100 fetches the product from the database, changing 100 to 120 changes the content. Routing in React gives that same freedom: you decide the route yourself (/products, /vip and so on) without creating folders."},{title:"Key terms in this lesson",detail:`Routing: showing a different page or content for each URL path. Router (React Router): the library that does routing in React, installed as the react-router package. Route: one rule that connects a path to an element to show. Routes: the container that holds all the Route elements and picks the one that matches the URL. BrowserRouter: the router component that makes the app follow the browser address bar, wrapped around App once, in main.jsx. path: the URL part a Route matches ("/" is the home page, also called the index). element: what the Route returns when its path matches. package.json: the file that lists the project's packages and their versions, where you confirm react-router was installed. StrictMode: the React wrapper already in main.jsx that helps catch mistakes during development; BrowserRouter goes inside it. Static site: ready-made files, one page per file or folder. Dynamic site: one program builds each page on request from data (a database).`},{title:"Installing React Router",detail:"Run npm i react-router and check package.json for the package and its version. The two files used are main.jsx and App.jsx. He tells you to rewatch the early lesson that explains how main and App point to each other."},{title:"BrowserRouter in main.jsx",detail:"In main.jsx: import { BrowserRouter } from 'react-router', then wrap <App /> with <BrowserRouter> inside <StrictMode> so routes can be used anywhere in the app."},{title:"Routes and Route in App.jsx",detail:'In App.jsx: import { Routes, Route } from "react-router". <Routes> is the container for all routes. Each <Route> needs a path. path="/" is the home page (the index); path="/test" is a second route. A route does not move you anywhere: it only returns the element you give it when the URL matches.'},{title:"Testing the idea",detail:"Temporary elements are returned just to prove the paths work. Opening /test shows its element, and going back to / shows the other one. Without any matching Route nothing extra is returned and the page stays as it was. He removes the test and returns the page to how it was; the real pages come in the next lessons."}],instructorExamples:["Static store: isamstore.com/products and /special as folders full of product pages.","Dynamic PHP version: product.php?id=100 then id=120 loads a different product from the database.",'Route path="/" returns <h2>Home Page</h2> and path="/test" returns <h2>Test Page</h2> (temporary, to check the routes work).'],projectSteps:["Ran npm i react-router and checked package.json","In main.jsx imported BrowserRouter from 'react-router' and wrapped <App /> with it inside StrictMode",'In App.jsx imported Routes and Route from "react-router"','Added a <Routes> block under <main> (above Stats and CoursesFilter) with Route path="/" and Route path="/test" returning temporary h2 elements',"Checked / and /test in the browser, then removed the test route and went back to the previous page"],note:"Auto-translated English transcript (original Arabic) checked against the code frames on screen: package name react-router, BrowserRouter, Routes and Route, and the two test routes were read from the editor. The exact placement of the Routes block was seen only while he was typing it, and the ending cleanup is described loosely in the transcript."},{episode:47,title:"Create Pages And Connect Them To Routes",section:"Routing",videoId:"ujslUGKdhYk",url:"https://www.youtube.com/watch?v=ujslUGKdhYk",duration:"8:01",summary:"Turns the test routes into real routing: a pages folder with About, Courses and Register pages, one Route per page in App.jsx, and Link from React Router in the navbar so clicking moves between pages instead of typing the address.",topics:[{title:"How routing will work",detail:"Going to /courses or /about should bring the full page into the app, not just an h2 like the test route did. The page content appears inside <main>, between the header and footer. Things already written in App (Stats, CoursesFilter, the courses list, Counter, NamePreview) stay on screen because you put them there yourself; they do not come from the router. Later they are moved into their own pages."},{title:"Pages vs components",detail:"Create a pages folder inside src, next to components. Pages are not components, so keep them apart. Create About.jsx and Courses.jsx there, and as many more as you want."},{title:"Creating the pages",detail:"Each page is a plain function that returns an element, for now an h2: function About() { return <h2>About Page</h2>; } with export default About. Courses is a copy with its own name and text. A third page, Register, is added later in the lesson the same way."},{title:"Connecting pages to routes in App.jsx",detail:`Import the pages in App.jsx, then inside <Routes> use one Route per page: path="/about" with element={<About />} and path="/courses" with element={<Courses />}. Visiting the path shows that page's content in that spot. The Routes block stays in <main>, above Stats and CoursesFilter. The test route and the Home h2 from the last lesson are gone.`},{title:"Link instead of typing the address",detail:`The navbar (components/layout/Navbar.jsx) had plain anchors, <a href="#courses">Courses</a> and <a href="#about">About</a>, inside <nav className="site-nav">. Import Link from react-router and replace them with <Link to="/courses">Courses</Link> and <Link to="/about">About</Link>. Clicking now loads the matching page and the address bar changes. He advises not reading Link's source for now.`},{title:"Third page: Register",detail:'Create Register.jsx, import it in App.jsx, add a Route for it (path "/register", from the transcript) and a Link in the navbar. The header then shows About, Courses and Register. The Home link still goes back to the main page; a custom home page can come later.'},{title:"Recap",detail:"1) Pages live in src/pages. 2) App defines the routes that say which page to load for which path. 3) The navbar, inside the header, uses Link with the to prop so users click instead of typing. More routing topics follow in later lessons."}],instructorExamples:["About page: function About() { return <h2>About Page</h2>; } export default About;",'App.jsx: <Route path="/about" element={<About />} /> and <Route path="/courses" element={<Courses />} /> inside <Routes>.','Navbar: <Link to="/courses">Courses</Link> and <Link to="/about">About</Link> replacing the anchor tags; a Register page and link added the same way.'],projectSteps:["Created src/pages with About.jsx and Courses.jsx (each returns an h2 for now)",'Imported the pages in App.jsx and replaced the test routes with Route path="/about" and path="/courses" inside Routes',"Checked the pages by typing the path in the address bar",'In components/layout/Navbar.jsx imported Link from react-router and replaced the anchors with <Link to="/courses"> and <Link to="/about">',"Added a third page, Register: file, import in App.jsx, Route and navbar Link","The Stats, filters and courses list still render in App; moving them into the pages comes in a later lesson"],note:"Auto-translated English transcript (original Arabic) checked against frames from the video and the instructor's published lesson code. The code confirms the Link edit in Navbar.jsx, the Register route (path /register) and the Courses default export."}],Kd={sections:xm,episodes:Sm},Di="M95 50C95 50.974 94.849 51.971 94.564 52.921C94.278 53.871 93.837 54.818 93.287 55.699C92.737 56.58 92.038 57.432 91.263 58.208C90.488 58.983 89.582 59.707 88.637 60.353C87.692 60.999 86.644 61.575 85.593 62.082C84.543 62.589 83.423 63.018 82.336 63.394C81.248 63.769 80.128 64.068 79.069 64.335C78.01 64.603 76.955 64.803 75.981 65C75.006 65.197 74.069 65.344 73.222 65.516C72.375 65.689 71.592 65.836 70.897 66.035C70.202 66.233 69.589 66.434 69.052 66.708C68.516 66.982 68.068 67.287 67.678 67.678C67.287 68.068 66.982 68.516 66.708 69.052C66.434 69.589 66.233 70.202 66.035 70.897C65.836 71.592 65.689 72.375 65.516 73.222C65.344 74.069 65.197 75.006 65 75.981C64.803 76.955 64.603 78.01 64.335 79.069C64.068 80.128 63.769 81.248 63.394 82.336C63.018 83.423 62.589 84.543 62.082 85.593C61.575 86.644 60.999 87.692 60.353 88.637C59.707 89.582 58.983 90.488 58.208 91.263C57.432 92.038 56.58 92.737 55.699 93.287C54.818 93.837 53.871 94.278 52.921 94.564C51.971 94.849 50.974 95 50 95C49.026 95 48.029 94.849 47.079 94.564C46.129 94.278 45.182 93.837 44.301 93.287C43.42 92.737 42.568 92.038 41.792 91.263C41.017 90.488 40.293 89.582 39.647 88.637C39.001 87.692 38.425 86.644 37.918 85.593C37.411 84.543 36.982 83.423 36.606 82.336C36.231 81.248 35.932 80.128 35.665 79.069C35.397 78.01 35.197 76.955 35 75.981C34.803 75.006 34.656 74.069 34.484 73.222C34.311 72.375 34.164 71.592 33.965 70.897C33.767 70.202 33.566 69.589 33.292 69.052C33.018 68.516 32.713 68.068 32.322 67.678C31.932 67.287 31.484 66.982 30.948 66.708C30.411 66.434 29.798 66.233 29.103 66.035C28.408 65.836 27.625 65.689 26.778 65.516C25.931 65.344 24.994 65.197 24.019 65C23.045 64.803 21.99 64.603 20.931 64.335C19.872 64.068 18.752 63.769 17.664 63.394C16.577 63.018 15.457 62.589 14.407 62.082C13.356 61.575 12.308 60.999 11.363 60.353C10.418 59.707 8.737 58.208 8.737 58.208C7.962 57.432 7.263 56.58 6.713 55.699C6.163 54.818 5.722 53.871 5.436 52.921C5.151 51.971 5 50.974 5 50C5 49.026 5.151 48.029 5.436 47.079C5.722 46.129 6.163 45.182 6.713 44.301C7.263 43.42 7.962 42.568 8.737 41.792C9.512 41.017 10.418 40.293 11.363 39.647C12.308 39.001 13.356 38.425 14.407 37.918C15.457 37.411 16.577 36.982 17.664 36.606C18.752 36.231 19.872 35.932 20.931 35.665C21.99 35.397 23.045 35.197 24.019 35C24.994 34.803 25.931 34.656 26.778 34.484C27.625 34.311 28.408 34.164 29.103 33.965C29.798 33.767 30.411 33.566 30.948 33.292C31.484 33.018 31.932 32.713 32.322 32.322C32.713 31.932 33.018 31.484 33.292 30.948C33.566 30.411 33.767 29.798 33.965 29.103C34.164 28.408 34.311 27.625 34.484 26.778C34.656 25.931 34.803 24.994 35 24.019C35.197 23.045 35.397 21.99 35.665 20.931C35.932 19.872 36.231 18.752 36.606 17.664C36.982 16.577 37.411 15.457 37.918 14.407C38.425 13.356 39.001 12.308 39.647 11.363C40.293 10.418 41.017 9.512 41.792 8.737C42.568 7.962 43.42 7.263 44.301 6.713C45.182 6.163 46.129 5.722 47.079 5.436C48.029 5.151 49.026 5 50 5C50.974 5 51.971 5.151 52.921 5.436C53.871 5.722 54.818 6.163 55.699 6.713C56.58 7.263 57.432 7.962 58.208 8.737C58.983 9.512 59.707 10.418 60.353 11.363C60.999 12.308 61.575 13.356 62.082 14.407C62.589 15.457 63.018 16.577 63.394 17.664C63.769 18.752 64.068 19.872 64.335 20.931C64.603 21.99 64.803 23.045 65 24.019C65.197 24.994 65.344 25.931 65.516 26.778C65.689 27.625 65.836 28.408 66.035 29.103C66.233 29.798 66.434 30.411 66.708 30.948C66.982 31.484 67.287 31.932 67.678 32.322C68.068 32.713 68.516 33.018 69.052 33.292C69.589 33.566 70.202 33.767 70.897 33.965C71.592 34.164 72.375 34.311 73.222 34.484C74.069 34.656 75.006 34.803 75.981 35C76.955 35.197 78.01 35.397 79.069 35.665C80.128 35.932 81.248 36.231 82.336 36.606C83.423 36.982 84.543 37.411 85.593 37.918C86.644 38.425 87.692 39.001 88.637 39.647C89.582 40.293 90.488 41.017 91.263 41.792C92.038 42.568 92.737 43.42 93.287 44.301C93.837 45.182 94.278 46.129 94.564 47.079C94.849 48.029 95 49.026 95 50Z",De=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Re=(e,t)=>`<span class="${e}">${De(t)}</span>`,km=new Set("import export default from const let var function return if else for while new class extends async await true false null undefined typeof in of switch case break continue this try catch throw".split(" "));function bm(e){const t=new RegExp(["(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/|\\{\\/\\*[\\s\\S]*?\\*\\/\\})","(\"(?:[^\"\\\\\\n]|\\\\.)*\"|'(?:[^'\\\\\\n]|\\\\.)*'|`(?:[^`\\\\]|\\\\.)*`)","(<\\/?)([A-Za-z][\\w.]*)?","(\\/?>)","(\\b\\d+(?:\\.\\d+)?\\b)","([A-Za-z_$][\\w$]*)"].join("|"),"g");let n="",r=0,s=!1,o;for(;o=t.exec(e);)if(n+=De(e.slice(r,o.index)),r=t.lastIndex,o[1])n+=Re("tk-c",o[1]);else if(o[2])n+=Re("tk-s",o[2]);else if(o[3]!==void 0)o[4]||o[3]==="</"||e[r]===">"?(n+=Re("tk-p",o[3])+(o[4]?Re("tk-t",o[4]):""),s=!0):n+=De(o[0]);else if(o[5])n+=Re("tk-p",o[5]),s=!1;else if(o[6])n+=De(o[6]);else if(o[7]){const i=o[7],a=e[r];km.has(i)?n+=Re("tk-k",i):s&&(a==="="||a===" "||a===`
`)&&/^[a-z]/.test(i)?n+=Re("tk-n",i):/^[A-Z]/.test(i)||a==="("?n+=Re("tk-t",i):n+=De(i)}return n+De(e.slice(r))}function jm(e){const t=/(\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|([^{}:;]+)(?=\{)|([\w-]+)(?=\s*:)/g;let n="",r=0,s;for(;s=t.exec(e);)if(n+=De(e.slice(r,s.index)),r=t.lastIndex,s[1])n+=Re("tk-c",s[1]);else if(s[2])n+=Re("tk-s",s[2]);else if(s[3]){const o=s[3].match(/^\s*/)[0];n+=De(o)+Re("tk-t",s[3].slice(o.length))}else s[4]&&(n+=Re("tk-n",s[4]));return n+De(e.slice(r))}function Nm(e){return e.split(`
`).map(t=>{if(/^\s*#/.test(t))return Re("tk-c",t);const n=t.match(/^(\s*)(\S+)(.*)$/);return n?De(n[1])+Re("tk-k",n[2])+De(n[3]):De(t)}).join(`
`)}function Em(e){return De(e).replace(/(&quot;|")([^"\n]*?)\1(?=\s*:)/g,'<span class="tk-n">"$2"</span>').replace(/: ("(?:[^"\\\n]|\\.)*")/g,': <span class="tk-s">$1</span>')}function Lm(e,t){return t==="css"?jm(e):t==="bash"||t==="sh"?Nm(e):t==="json"?Em(e):bm(e)}function Rm(e){const t=[];let n=[];for(const r of e.split(`
`)){let s=n.join("")+r;const o=r.match(/<span class="[^"]*">|<\/span>/g)||[];for(const i of o)i==="</span>"?n.pop():n.push(i);s+="</span>".repeat(n.length),t.push(s)}return t}const Pm={4:[{file:"Terminal",lang:"bash",code:`# Install React With Build Tool Vite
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
export default Navbar;`}]},Am=[{slug:"introduction-and-setup",from:1,to:6,section:0,tasks:[{ar:["جهز VS Code ومتصفح حديث و Node.js على جهازك","افتح Git Bash داخل VS Code","اكتب أمر يعرض إصدار Node.js وأمر تاني يعرض إصدار npm","اتأكد إن كل أمر بيعرض رقم إصدار من غير رسالة خطأ مش مطلوب رقم إصدار معين"],en:["Set up VS Code, a modern browser and Node.js on your machine","Open Git Bash inside VS Code","Write one command that shows the Node.js version and another that shows the npm version","Make sure each command prints a version number with no error; no specific version is required"],code:[]},{ar:["أنشئ مشروع جديد باستخدام Vite باسم react-setup-practice في مكان مفيهوش مجلد بنفس الاسم","اختار React وبعدها JavaScript","ادخل مجلد المشروع وثبت الحزم المطلوبة","شغل خادم التطوير وافتح الرابط اللي ظهر في الـ Terminal","المطلوب ظهور صفحة React و Vite الافتراضية في المتصفح من غير تعديل الكود"],en:["Create a new project with Vite named react-setup-practice, in a place that has no folder with that name","Choose React, then JavaScript","Enter the project folder and install the packages","Start the dev server and open the link shown in the Terminal","Expected: the default React and Vite page appears in the browser, with no code changes"],code:[]},{ar:["كمل في نفس المشروع اللي أنشأته في التكليف السابق","افتح Terminal جديدة داخل مجلد المشروع وسيب الـ Terminal الأولى شغالة بأمر npm run dev","ثبت حزمة lodash باستخدام npm","افتح ملف package.json واتأكد إن lodash ظهرت داخل dependencies","احذف الحزمة باستخدام npm واتأكد إن اسمها اتشال من dependencies","نفذ التثبيت والحذف بالأوامر من غير تعديل package.json بإيدك"],en:["Continue in the project from the previous assignment","Open a new Terminal inside the project folder and leave the first Terminal running npm run dev","Install the lodash package with npm","Open package.json and check that lodash appears inside dependencies","Remove the package with npm and check that its name is gone from dependencies","Do the install and removal with commands only, without editing package.json by hand"],code:[]},{ar:["افتح ملفات المشروع اللي أنشأته من غير تعديل محتواها","حدد الملف اللي فيه العنصر صاحب id بقيمة root","حدد الملف اللي بيربط React بالعنصر root وبيعرض App","حدد الملف اللي فيه المكون App","حدد الملف اللي فيه أسماء الحزم وأوامر تشغيل المشروع","اكتب إجاباتك بنفس ترتيب المطلوب"],en:["Open the project files you created without changing their content","Find the file that contains the element with id root","Find the file that connects React to the root element and renders App","Find the file that contains the App component","Find the file that has the package names and the project run commands","Write your answers in the same order as the questions"],code:[]}]},{slug:"jsx-and-components",from:7,to:10,section:1,tasks:[{ar:["اكتب الكود التالي داخل src/App.jsx وصحح أخطاء JSX الموجودة فيه","اكتب الأخطاء اللي لقيتها ووضح إزاي صححت كل خطأ","المطلوب ظهور العنوان والوصف وحقل الكتابة من غير أخطاء"],en:["Write the code below inside src/App.jsx and fix the JSX errors in it","Write down the errors you found and explain how you fixed each one","Expected: the heading, the description and the input field show with no errors"],code:[{file:"",lang:"jsx",code:`function App() {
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

export default CourseCard;`}]},{ar:["في نفس كارت الكورس اعمل زرار Save Course و زرار Share Course","الزرار الأول يطبع Save وبعدها اسم الكورس والتاني يطبع Share وبعدها اسم الكورس في ال Console","خلي الزرارين يستخدموا دالة واحدة تستقبل نوع العملية واسم الكورس","مفيش رسالة تظهر قبل الضغط ومش مطلوب حفظ فعلي أو مشاركة فعلية"],en:["In the same course card, add a Save Course button and a Share Course button","The first button prints Save followed by the course name, and the second prints Share followed by the course name, in the Console","Make both buttons use one function that receives the type of action and the course name","No message shows before clicking, and no real saving or sharing is needed"],code:[]},{ar:["ضيف زرار Course Details داخل الكارت وخلي نصه جوة span واسم ال Class بتاع الزرار course-details","عند الضغط اطبع نوع الحدث واسم ال Class ونص الزرار ثم اسم العنصر اللي ضغطت عليه","اسم ال Class ونص الزرار لازم يفضلوا خاصين بالزرار حتى لو ضغطت على ال span","جرب الضغط على النص ثم على مساحة فاضية داخل الزرار ولاحظ الفرق من غير كتابة القيم المطبوعة بشكل ثابت في الدالة"],en:["Add a Course Details button inside the card, put its text inside a span, and give the button the class name course-details","On click, print the event type, the class name and the button text, then the name of the element you clicked","The class name and the button text must stay the button's own even when you click the span","Try clicking the text, then an empty area inside the button, and notice the difference, without writing the printed values as fixed text in the function"],code:[]},{ar:["خلي الضغط على عنوان الكورس أو مساحة الكارت يطبع Card وبعدها اسم الكورس","زرار Save Course يطبع Save واسم الكورس فقط وزرار Share Course يطبع Share واسم الكورس فقط","الضغط على أي زرار ميشغلش رسالة الكارت معاه","خلي الزرارين يستخدموا نفس الدالة وجرب النتيجة على أكتر من كورس من غير تغيير بيانات التطبيق"],en:["Make clicking the course title or the card area print Card followed by the course name","The Save Course button prints only Save and the course name, and the Share Course button prints only Share and the course name","Clicking any button must not also trigger the card message","Make both buttons use the same function and try the result on more than one course without changing the app data"],code:[]}]}],Tm=["introduction-to-the-course","what-you-need-to-know-before-you-start","setting-up-the-development-environment","creating-your-first-react-app","understanding-and-managing-packages","understanding-the-project-structure","introduction-to-jsx","javascript-inside-jsx","start-using-components","separating-components-into-files","props-basics","build-a-page-and-organize-components","create-design-and-discussion","destructuring-props","default-values-for-props","passing-objects-as-props","passing-objects-training","spreading-props","the-children-prop","conditional-rendering","show-and-hide-content","refining-course-cards","separating-course-data","rendering-courses-with-map","understanding-list-keys","filtering-courses","handling-empty-lists","create-stats-component","events-introduction","passing-arguments-to-event-handlers","understanding-the-event-object","event-propagation","what-is-state","create-a-counter-with-usestate","use-state-to-show-and-hide-counter","toggle-course-description-with-state","change-styles-based-on-state","reset-and-limit-counter-with-state","update-text-with-state","search-and-filter-courses-with-state","filter-courses-by-type-and-price","filter-special-courses-with-checkbox","combine-course-filters","reset-all-course-filters","extract-course-filters-component","introduction-to-routing-and-setup","create-pages-and-connect-them-to-routes"],mc=`[A-Za-z0-9_<>{}()\\[\\]@#$.\\/='"+*&|\\\\-]`,Fm=new RegExp(`${mc}+(?: ${mc}+)*`,"g"),os={")":"(","]":"[","}":"{",">":"<"},is={"(":")","[":"]","{":"}","<":">"},st=(e,t)=>e.split(t).length-1;function Im(e,t){let n=e,r=t;for(;n;){const s=n[n.length-1],o=n[0];if(/[.\-=+*&|\\\s]/.test(s)||is[s]!==void 0&&st(n,s)>st(n,is[s])||os[s]!==void 0&&st(n,s)>st(n,os[s])||/['"]/.test(s)&&st(n,s)%2===1){n=n.slice(0,-1);continue}if(/[.\-=+*&|\\\s]/.test(o)||os[o]!==void 0&&st(n,o)>st(n,os[o])||is[o]!==void 0&&st(n,o)>st(n,is[o])||/['"]/.test(o)&&st(n,o)%2===1){n=n.slice(1),r++;continue}break}return[n,r]}function Om(e){const t=new Set,n=[],r={")":"(","]":"[","}":"{"};for(let i=0;i<e.length;i++){const a=e[i];"([{".includes(a)?n.push(i):r[a]&&(n.length&&e[n[n.length-1]]===r[a]?n.pop():t.add(i))}n.forEach(i=>t.add(i));const s=[];let o=0;for(let i=0;i<=e.length;i++)(i===e.length||t.has(i))&&(i>o&&s.push([e.slice(o,i),o]),o=i+1);return s}const zm=String.raw`!?[A-Za-z_][\w.]*(?:\([^()]*\))?`,Dm=String.raw`"[^"]*"|'\w*'|\d+|\(\)`,Gd=String.raw`===|!==|&&|\|\||=>|>=|<=`,Gs=`(?:${zm}|${Dm})`,Mm=new RegExp([String.raw`<\/?[A-Z][\w.]*(?:\s+\w+(?:=\{[^{}]*\})?)*\s*\/?>`,String.raw`(?:[\w./-]+\/)?[\w-]+\.(?:jsx|js|tsx|ts|css|json|html|md)\b`,`${Gs}(?:\\s*(?:${Gd})\\s*${Gs})+`,String.raw`\buse[A-Z]\w*\b`,String.raw`\b(?:[A-Z][a-z0-9]+){2,}\b`].join("|"),"g"),gc=e=>new RegExp(`^(?:${Gs})(?:\\s*(?:${Gd})\\s*${Gs})+$`).test(e)||/^['"]/.test(e)||/^(?:true|false|null|undefined)$/.test(e);function yc(e,t,n){if(!n)return[e];const r=[];let s=0,o=0;for(const i of e.matchAll(Fm))if(/[A-Za-z]/.test(i[0]))for(const[a,l]of Om(i[0])){const[c,u]=Im(a,i.index+l);if(!/[A-Za-z]/.test(c))continue;const h=u;h>s&&r.push(e.slice(s,h)),h>0&&/[\u0621-\u064A]/.test(e[h-1])&&r.push(" "),r.push(d.jsx("bdi",{dir:"ltr",className:"lt",children:c},t+o++)),s=h+c.length}return r.push(e.slice(s)),r}function ot({text:e}){const{i18n:t}=Ta(),n=t.language==="ar",r=[],s=[];for(const c of e.matchAll(Mm)){const u=c[0].replace(/[.]+$/,"");if(!/[A-Za-z]/.test(u)||u.length<2)continue;const h=s[s.length-1];if(h&&/^\s*$/.test(e.slice(h.i+h.c.length,c.index))){h.c=e.slice(h.i,c.index+u.length);continue}s.push({i:c.index,c:u})}let o=0,i=0;const a=new Set;let l=!1;for(const{i:c,c:u}of s){if(u.length<=16&&!/\s/.test(u)&&!gc(u)&&!/^</.test(u)&&!/=\{/.test(u)&&a.has(u))continue;a.add(u),c>o&&r.push(...yc(l?e.slice(o,c).replace(/^[.,;]\s*/,""):e.slice(o,c),i*1e3,n)),l=!1;const f=u.length<=16&&!/\s/.test(u)&&!gc(u)&&!/^</.test(u)&&!/=\{/.test(u);r.push(d.jsx("code",{dir:"ltr",className:f?"chip":u.length>40?"cx blk":"cx",children:u},"c"+i)),l=!f&&u.length>40,i++,o=c+u.length}return r.push(...yc(l?e.slice(o).replace(/^[.,;]\s*/,""):e.slice(o),i*1e3+500,n)),d.jsx(d.Fragment,{children:r})}const as=Kd.episodes,Se=Kd.sections,vc=["How React works, what to know first, and how to set up your environment, create your first app and read its structure.","How JSX works, what you can put inside it, and how components fit together.","Passing data into components: props, destructuring, defaults, objects, spreading and children.","Showing the right thing at the right time: conditions, lists with map, keys, filtering and stats.","Handling clicks and other events, passing arguments, the event object and propagation.","Making components remember: useState, counters, toggles, styles from state and live filters.","Moving between pages: why routing, installing React Router, and your first routes, then creating pages and linking them with Link."],wc=Pm,Hm=Am,Cc="https://elzero.org/courses/reactjs/",_m={jsx:"JSX",js:"JS",css:"CSS",bash:"SH",json:"JSON"},xc=new Map,Sc=e=>{const t=e.lang+"\0"+e.code;let n=xc.get(t);return n===void 0&&(n=Lm(e.code,e.lang),xc.set(t,n)),n},$m=e=>e.split(":").reduce((t,n)=>t*60+Number(n),0),Vm=e=>{const t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60;return t?`${t}:${String(n).padStart(2,"0")}:${String(r).padStart(2,"0")}`:`${n}:${String(r).padStart(2,"0")}`},Um=e=>{const t=e.split(/\.\s/)[0].replace(/\.$/,"");if(t.length<=110)return t;const n=t.slice(0,110);return n.slice(0,n.lastIndexOf(" ")).replace(/[,:;\s]+$/,"")+"…"},Xd="react-roadmap:v1",Wm=()=>{try{const e=JSON.parse(localStorage.getItem(Xd)||"");return{done:Array.isArray(e.done)?e.done:[],section:Number(e.section)||0,mini:!!e.mini}}catch{return{done:[],section:0,mini:!1}}},ls=({cls:e,children:t})=>d.jsxs("svg",{viewBox:"0 0 100 100",className:e,fill:e==="glyph"?"currentColor":void 0,children:[d.jsx("path",{d:Di}),t]}),Bm=()=>d.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",children:[d.jsx("circle",{cx:"12",cy:"12",r:"4"}),d.jsx("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})]}),Jm=()=>d.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinejoin:"round",children:d.jsx("path",{d:"M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"})}),Km=()=>d.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[d.jsx("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),d.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]}),Gm=()=>d.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:d.jsx("path",{d:"M20 6 9 17l-5-5"})}),Xm=()=>d.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:d.jsx("path",{d:"M12 2c.7 4.8 2.6 6.9 7.5 7.6-4.9.9-6.8 2.9-7.5 7.7-.7-4.8-2.6-6.8-7.5-7.7C9.4 8.9 11.3 6.8 12 2z"})}),kc=({d:e,m:t})=>d.jsxs("span",{className:"dur-pill"+(t?" m":""),children:[d.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[d.jsx("circle",{cx:"12",cy:"12",r:"9"}),d.jsx("path",{d:"M12 7v5l3 2"})]}),d.jsx("b",{className:"ltr",children:e})]}),Qd=()=>d.jsx("svg",{className:"sw-ic",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:d.jsx("path",{d:"M7 4 3.5 7.5 7 11M3.5 7.5H17M17 13l3.5 3.5L17 20M20.5 16.5H7"})});function bc({lang:e,onChange:t,label:n,cls:r=""}){const s=e==="en"?"English":"العربية",o=e==="en"?"ar":"en";return d.jsxs("button",{type:"button",className:"sw sw-lang "+r,onClick:()=>t(o),"aria-label":`${n}: ${s}`,title:`${n}: ${s}`,children:[d.jsx("span",{className:"sw-badge",children:e==="en"?"EN":"ع"},e),d.jsxs("svg",{className:"sw-globe",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[d.jsx("circle",{cx:"12",cy:"12",r:"9"}),d.jsx("path",{d:"M3 12h18M12 3c2.6 2.7 2.6 15.3 0 18M12 3c-2.6 2.7-2.6 15.3 0 18"})]}),d.jsx("span",{className:"sw-txt",children:s}),d.jsx(Qd,{})]})}function jc({dark:e,onToggle:t,label:n,text:r,cls:s=""}){return d.jsxs("button",{type:"button",className:"sw sw-theme "+s,onClick:t,"aria-label":n,title:n,children:[d.jsx("span",{className:"sw-badge",children:e?d.jsx(Jm,{}):d.jsx(Bm,{})},String(e)),d.jsx("span",{className:"sw-txt",children:r}),d.jsx(Qd,{})]})}function Nc({text:e,cls:t}){const{t:n}=Ta(),[r,s]=_.useState(!1),o=n("copy");return d.jsx("button",{className:t+(r?" ok":""),"aria-label":r?n("copied"):o,title:r?n("copied"):o,onClick:()=>{var i;(i=navigator.clipboard)==null||i.writeText(e).catch(()=>{}),s(!0),setTimeout(()=>s(!1),1400)},children:r?d.jsx(Gm,{}):d.jsx(Km,{})})}function Qm(){var Ia;const{t:e,i18n:t}=Ta(),n=t.language==="ar"?"ar":"en",r=n==="ar",s=x=>{x!==n&&(t.changeLanguage(x),Jd(x))},[o,i]=_.useState(null);_.useEffect(()=>{r&&!o&&Cm(()=>import("./arContent-BMtRt_fN.js"),[],import.meta.url).then(i)},[r,o]);const a=(o==null?void 0:o.arEpisodes)??{},l=(o==null?void 0:o.arMeta)??{sections:[],intros:[]},c=x=>r&&a[x.episode]?{...x,...a[x.episode]}:x,u=x=>r&&l.sections[x]||Se[x].name,h=x=>r&&l.intros[x]||vc[x],f=_.useMemo(Wm,[]),[v,y]=_.useState(new Set(f.done)),[C,T]=_.useState(Math.min(Math.max(f.section,0),Se.length-1)),[g,p]=_.useState(f.mini),[m,w]=_.useState(document.documentElement.dataset.theme==="dark"),[S,N]=_.useState(!1),[j,E]=_.useState(null),[F,P]=_.useState(null),te=_.useRef(null),[Y,z]=_.useState(null),[se,Ue]=_.useState({});_.useEffect(()=>{localStorage.setItem(Xd,JSON.stringify({done:[...v],section:C,mini:g}))},[v,C,g]),_.useEffect(()=>{document.documentElement.dataset.theme=m?"dark":"light",localStorage.setItem("react-roadmap:theme",m?"dark":"light")},[m]),_.useEffect(()=>{document.body.classList.toggle("nav-mini",g)},[g]),_.useEffect(()=>{const x=()=>{const O=document.querySelector(".mob-top"),ye=window.matchMedia("(max-width:720px)").matches&&O?O.offsetHeight:0;document.documentElement.style.setProperty("--bar",ye+"px");const ut=document.documentElement,un=Math.min(Math.max(window.scrollY/Math.max(ut.scrollHeight-window.innerHeight,1),0),1);O==null||O.style.setProperty("--rp",un.toFixed(4)),O==null||O.classList.toggle("scrolled",window.scrollY>4)};x(),window.addEventListener("scroll",x,{passive:!0}),window.addEventListener("resize",x);const D=window.setInterval(x,400);return()=>{window.removeEventListener("scroll",x),window.removeEventListener("resize",x),window.clearInterval(D)}},[]),_.useEffect(()=>{var D;const x=new URLSearchParams(location.search);if(x.get("section")&&T(Math.min(Math.max(Number(x.get("section"))-1,0),Se.length-1)),x.get("open")&&z(Number(x.get("open"))),x.get("menu")==="open"&&N(!0),x.get("codefs")==="open"){const O=(D=wc[8])==null?void 0:D[0];O&&E({file:O.file,lang:O.lang,html:Sc(O),raw:O.code,ep:8})}x.get("nav")==="mini"&&p(!0),x.get("theme")&&w(x.get("theme")==="dark")},[]),_.useEffect(()=>{const x=D=>{D.key==="Escape"&&(E(null),N(!1),P(null))};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[]);const me=x=>as.filter(D=>D.episode>=Se[x].episodeRange[0]&&D.episode<=Se[x].episodeRange[1]),B=x=>me(x).filter(D=>v.has(D.episode)).length,b=me(C).map(c),R=B(C),I=as.length,H=v.size,$=Math.round(H/I*100),Oe=((Ia=b.find(x=>!v.has(x.episode)))==null?void 0:Ia.episode)??null,Le=Y===-1?null:Y!==null&&b.some(x=>x.episode===Y)?Y:Oe,kt=b.reduce((x,D)=>x+$m(D.duration),0),X=x=>y(D=>{const O=new Set(D);return O.has(x)?O.delete(x):O.add(x),O}),ge=x=>{T(x),z(null),N(!1),window.scrollTo({top:0})},bt=x=>d.jsx("nav",{className:"rail",children:Se.map((D,O)=>{const ie=B(O),ye=me(O).length,ut=O===C?"on":ie===ye&&ye>0?"done":"";return d.jsxs("a",{href:"#",className:ut,title:u(O),"aria-current":O===C?"page":void 0,onClick:un=>{un.preventDefault(),ge(O)},children:[d.jsx(ls,{cls:"glyph"}),x==="side"?d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"nm",children:u(O)}),d.jsxs("span",{className:"pr",children:[d.jsx("span",{className:"pc",children:d.jsxs("bdi",{className:"ltr",children:[ie,"/",ye]})}),d.jsx("span",{className:"pt",children:d.jsx("i",{style:{width:`${ie/ye*100}%`}})})]})]}):d.jsxs(d.Fragment,{children:[u(O),d.jsx("span",{className:"ct",children:d.jsxs("bdi",{className:"ltr",children:[ie,"/",ye]})})]})]},D.name)})}),ce=j,Vn=ce?Rm(ce.html):[],Un=(x,D,O)=>{const ie=Sc(x);return d.jsxs("div",{className:"code",children:[d.jsxs("div",{className:"code-h",children:[d.jsx("span",{children:x.file}),d.jsxs("span",{className:"code-acts",children:[d.jsx("button",{className:"fs-open","aria-label":e("fullscreen"),title:e("fullscreen"),onClick:()=>E({file:x.file,lang:x.lang,html:ie,raw:x.code,ep:D}),children:d.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:d.jsx("path",{d:"M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"})})}),d.jsx(Nc,{cls:"copy",text:x.code})]})]}),d.jsx("pre",{dangerouslySetInnerHTML:{__html:ie}})]},O)},Hr=F!==null?c(as.find(x=>x.episode===F)):null;return _.useEffect(()=>{if(F===null)return;const x=document.activeElement,D=requestAnimationFrame(()=>{var O;return(O=te.current)==null?void 0:O.focus()});return document.documentElement.style.overflow="hidden",()=>{var O;cancelAnimationFrame(D),document.documentElement.style.overflow="",(O=x==null?void 0:x.focus)==null||O.call(x)}},[F]),d.jsxs(d.Fragment,{children:[d.jsxs("div",{className:"app",children:[d.jsxs("aside",{className:"side",children:[d.jsxs("div",{className:"brand",children:[d.jsx("span",{className:"mark",children:"<R>"}),d.jsxs("span",{className:"bt",children:["React Roadmap",d.jsx("small",{children:e("tagline",{n:I})})]})]}),d.jsxs("div",{className:"micro",children:[d.jsx("span",{children:e("sections",{n:Se.length})}),d.jsx("button",{className:"nav-toggle","aria-label":e(g?"expand":"collapse"),onClick:()=>p(!g),children:d.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[d.jsx("rect",{className:"tg-fill",x:"3",y:"4",width:"7",height:"16",rx:"2",fill:"currentColor",fillOpacity:".16",stroke:"none"}),d.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"3.5"}),d.jsx("path",{d:"M10 4v16"}),d.jsx("path",{className:"tg-arrow",d:"m17.5 8.5-3.5 3.5 3.5 3.5"})]})})]}),bt("side"),d.jsxs("div",{className:"side-sw",children:[d.jsx(bc,{lang:n,onChange:s,label:e("langLabel")}),d.jsx(jc,{dark:m,onToggle:()=>w(!m),label:e("toggleTheme"),text:e(m?"dark":"light")})]}),d.jsxs("div",{className:"side-card",children:[d.jsxs("div",{className:"sc-top",children:[d.jsx("span",{children:e("courseProgress")}),d.jsxs("b",{className:"ltr",children:[$,"%"]})]}),d.jsx("div",{className:"pbar",children:d.jsx("i",{style:{width:`${$}%`}})}),d.jsx("small",{children:e("lessonsOf",{done:H,total:I})})]})]}),d.jsxs("div",{className:"mob-top",children:[d.jsxs("header",{className:"mob-nav",children:[d.jsx("button",{className:"icon-btn","aria-label":e("openMenu"),onClick:()=>N(!0),children:d.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",children:d.jsx("path",{d:"M4 7h16M4 12h16M4 17h10"})})}),d.jsxs("div",{className:"brand",children:[d.jsx("span",{className:"mark",style:{width:22,height:22,fontSize:11},children:"<R>"})," ","React Roadmap"]}),d.jsxs("div",{className:"mob-r",children:[d.jsx(bc,{lang:n,onChange:s,label:e("langLabel"),cls:"m"}),d.jsx(jc,{dark:m,onToggle:()=>w(!m),label:e("toggleTheme"),text:e(m?"dark":"light"),cls:"m"})]})]}),d.jsx("div",{className:"mob-progress",children:d.jsx("i",{style:{width:`${$}%`}})})]}),d.jsxs("main",{className:"main",children:[d.jsx("div",{className:"top",children:d.jsx("div",{className:"crumb",children:e("roadmapSec",{n:C+1})})}),d.jsx("div",{className:"counter",children:e("counter",{n:C+1,d:R,t:b.length})}),d.jsxs("div",{className:"sec-head",children:[d.jsxs("div",{className:"txt",children:[d.jsxs("h1",{children:[d.jsx("span",{className:"sq"}),d.jsx(ot,{text:u(C)})]}),d.jsxs("p",{className:"sub",children:[Se[C].episodeRange[0]===Se[C].episodeRange[1]?e("lessonOneRange",{a:Se[C].episodeRange[0]}):e("lessonsRange",{a:Se[C].episodeRange[0],b:Se[C].episodeRange[1]})," ",d.jsx(ot,{text:h(C)})]}),d.jsxs("div",{className:"meta-line",children:[d.jsxs("span",{children:[d.jsx("b",{children:b.length})," ",b.length===1?e("lessonOne"):e("lessons")]}),d.jsxs("span",{children:[d.jsx("b",{className:"ltr",children:Vm(kt)})," ",e("total")]}),d.jsxs("span",{children:[d.jsx("b",{children:R})," ",e("completed")]})]})]}),d.jsxs("svg",{className:"illus",viewBox:"0 0 120 96","aria-hidden":"true",children:[d.jsx("path",{className:"ln",d:"M60 22v14M60 36c0 10-26 8-26 20M60 36v24M60 36c0 10 26 8 26 20"}),d.jsx("rect",{className:"nd",x:"46",y:"6",width:"28",height:"16",rx:"5"}),d.jsx("rect",{className:"nd ol",x:"12",y:"56",width:"26",height:"15",rx:"5"}),d.jsx("rect",{className:"nd",x:"47",y:"60",width:"26",height:"15",rx:"5"}),d.jsx("rect",{className:"nd",x:"82",y:"56",width:"26",height:"15",rx:"5"}),d.jsx("circle",{className:"ndp pulse",cx:"60",cy:"14",r:"3"}),d.jsx("circle",{className:"ndp pulse",cx:"25",cy:"63.5",r:"2.4",style:{animationDelay:".6s"}}),d.jsx("circle",{className:"ndp pulse",cx:"95",cy:"63.5",r:"2.4",style:{animationDelay:"1.2s"}})]})]}),d.jsx("div",{className:"path",id:"path",children:b.map(x=>{var Oa,za;const D=v.has(x.episode),O=x.episode===Oe,ie=Le===x.episode,ye=wc[String(x.episode)],ut=Hm.find(U=>U.to===x.episode),un=D?d.jsxs("span",{className:"status done",children:[d.jsx("i",{}),e("statusDone")]}):O?d.jsxs("span",{className:"status cur",children:[d.jsx("i",{}),e("statusCur")]}):null,Wn=[{id:"topics",label:e("topics"),body:d.jsx("ul",{children:x.topics.map(U=>d.jsxs("li",{children:[d.jsxs("b",{children:[d.jsx(ot,{text:U.title}),"."]})," ",d.jsx(ot,{text:U.detail})]},U.title))})}];return ye!=null&&ye.length&&Wn.push({id:"code",label:e("lessonCode"),body:d.jsxs(d.Fragment,{children:[d.jsx("div",{className:"code-list",children:ye.map((U,dt)=>Un(U,x.episode,x.episode+":"+dt))}),d.jsx("a",{className:"src-link",href:Cc+Tm[x.episode-1],target:"_blank",rel:"noopener noreferrer",children:e("source")})]})}),(Oa=x.instructorExamples)!=null&&Oa.length&&Wn.push({id:"ex",label:e("examples"),body:d.jsx("ul",{children:x.instructorExamples.map(U=>d.jsx("li",{children:d.jsx(ot,{text:U})},U))})}),(za=x.projectSteps)!=null&&za.length&&Wn.push({id:"steps",label:e("steps"),body:d.jsx("ol",{children:x.projectSteps.map(U=>d.jsx("li",{children:d.jsx(ot,{text:U})},U))})}),ut&&Wn.push({id:"assign",label:e("assignments",{a:ut.from,b:ut.to}),body:d.jsxs("div",{className:"assign",children:[ut.tasks.map((U,dt)=>d.jsxs("div",{className:"task",children:[d.jsx("div",{className:"task-h",children:e("assignmentN",{n:String(dt+1).padStart(2,"0")})}),d.jsx("ul",{children:(r?U.ar:U.en).map((pt,Jt)=>d.jsx("li",{children:d.jsx(ot,{text:pt})},Jt))}),U.code.map((pt,Jt)=>Un(pt,x.episode,x.episode+":a"+dt+":"+Jt))]},dt)),d.jsx("a",{className:"src-link",href:Cc+"assignments/"+ut.slug,target:"_blank",rel:"noopener noreferrer",children:e("source")})]})}),d.jsxs("div",{style:{display:"contents"},children:[d.jsxs("div",{className:"step"+(ie?" sel":"")+(D?" isdone":""),children:[d.jsx("span",{className:"node",children:d.jsx("span",{className:"mask",children:D?d.jsx(ls,{cls:"clv-done",children:d.jsx("path",{className:"clv-tick",d:"M36 51 l10 10 l19 -21"})}):O?d.jsx(ls,{cls:"clv-cur",children:d.jsx("circle",{className:"clv-cut",cx:"50",cy:"50",r:"11"})}):d.jsx(ls,{cls:"clv-next"})})}),d.jsxs("div",{className:"lrow","aria-current":ie?"true":void 0,onClick:()=>z(ie?-1:x.episode),role:"button",tabIndex:0,"aria-expanded":ie,onKeyDown:U=>{(U.key==="Enter"||U.key===" ")&&(U.preventDefault(),z(ie?-1:x.episode))},children:[d.jsx("button",{className:"chk"+(D?" on":""),"aria-label":D?e("unmarkAria",{n:x.episode}):e("markAria",{n:x.episode}),"aria-pressed":D,onClick:U=>{U.stopPropagation(),X(x.episode)},children:d.jsx(Xm,{})}),d.jsxs("div",{className:"lmain",children:[d.jsxs("div",{className:"ltitle",children:[d.jsx("span",{className:"num",children:String(x.episode).padStart(2,"0")}),d.jsx(ot,{text:x.title}),ie&&d.jsx("span",{className:"selmark",children:e("statusSel")})]}),d.jsx("div",{className:"lsum",children:d.jsx(ot,{text:Um(x.summary)})}),d.jsxs("div",{className:"mmeta",children:[d.jsx(kc,{d:x.duration,m:!0}),un]})]}),d.jsxs("div",{className:"lright",children:[d.jsx(kc,{d:x.duration}),un]})]})]}),ie&&d.jsx("div",{className:"open",children:d.jsxs("div",{className:"open-clip",children:[d.jsx("div",{className:"open-grid",children:d.jsxs("div",{children:[d.jsx("p",{className:"lsum",style:{whiteSpace:"normal",margin:"0 0 12px"},children:d.jsx(ot,{text:x.summary})}),Wn.map(U=>{const dt=x.episode+U.id,pt=se[dt]??(U.id==="topics"||U.id==="code");return d.jsxs("div",{className:"acc",children:[d.jsxs("div",{className:"acc-h",role:"button",tabIndex:0,"aria-expanded":pt,onClick:()=>Ue({...se,[dt]:!pt}),onKeyDown:Jt=>{(Jt.key==="Enter"||Jt.key===" ")&&(Jt.preventDefault(),Ue({...se,[dt]:!pt}))},children:[d.jsx("span",{children:U.label}),d.jsx("span",{className:"pm",children:pt?"−":"+"})]}),pt&&d.jsx("div",{className:"acc-b",children:U.body})]},U.id)})]})}),d.jsxs("div",{className:"actions",children:[d.jsxs("button",{type:"button",className:"watch","aria-haspopup":"dialog",onClick:()=>P(x.episode),children:[d.jsxs("svg",{className:"ytlogo",viewBox:"0 0 28 20","aria-hidden":"true",children:[d.jsx("rect",{width:"28",height:"20",rx:"5.5",fill:"#f00"}),d.jsx("path",{d:"M11 5.8v8.4L18.4 10z",fill:"#fff"})]}),d.jsx("span",{className:"wtxt",children:e("watch")}),d.jsx("span",{className:"wdur",children:x.duration})]}),d.jsxs("button",{className:"check"+(D?" on":""),"aria-pressed":D,onClick:()=>X(x.episode),children:[d.jsx("span",{className:"cnode",children:d.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round",children:d.jsx("path",{d:"m5 12.5 4.5 4.5L19 7.5"})})}),d.jsx("span",{className:"ctxt",children:e(D?"markUndone":"markDone")})]})]})]})})]},x.episode)})}),d.jsxs("div",{className:"next",children:[C>0?d.jsxs("a",{className:"nl",href:"#",onClick:x=>{x.preventDefault(),ge(C-1)},children:[d.jsx("svg",{className:"flip",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",children:d.jsx("path",{d:"m15 18-6-6 6-6"})}),d.jsxs("span",{children:[u(C-1),d.jsx("small",{children:e("prev")})]})]}):d.jsx("span",{}),C<Se.length-1?d.jsxs("a",{className:"nl",href:"#",onClick:x=>{x.preventDefault(),ge(C+1)},children:[d.jsxs("span",{className:"nx",children:[u(C+1),d.jsx("small",{children:e("next")})]}),d.jsx("svg",{className:"flip",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",children:d.jsx("path",{d:"m9 18 6-6-6-6"})})]}):d.jsx("span",{})]})]})]}),d.jsx("div",{className:"sheet-backdrop"+(S?" open":""),onClick:()=>N(!1),style:S?{display:"block"}:void 0}),d.jsxs("div",{className:"sheet"+(S?" open":""),role:"dialog","aria-label":"Sections",children:[d.jsx("div",{className:"handle"}),d.jsxs("div",{className:"s-head",children:[d.jsxs("div",{className:"brand",children:[d.jsx("span",{className:"mark",style:{width:22,height:22,fontSize:11},children:"<R>"})," ","React Roadmap"]}),d.jsx("div",{className:"micro",style:{padding:0},children:e("sections",{n:Se.length})})]}),bt("sheet"),d.jsxs("div",{className:"foot",children:[d.jsx("small",{children:e("courseProgress")}),d.jsx("div",{className:"pbar",children:d.jsx("i",{style:{width:`${$}%`}})}),d.jsx("small",{children:e("lessonsOfPct",{done:H,total:I,pct:$})})]})]}),d.jsxs("div",{className:"code-fs"+(ce?" open":""),role:"dialog","aria-label":"Code full screen",children:[d.jsxs("div",{className:"cf-h",children:[d.jsxs("span",{className:"cf-file",children:[d.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[d.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),d.jsx("path",{d:"M14 2v6h6"}),d.jsx("path",{d:"m10 13-2 2 2 2"}),d.jsx("path",{d:"m14 17 2-2-2-2"})]}),d.jsx("span",{className:"cf-name",children:ce==null?void 0:ce.file}),d.jsx("span",{className:"cf-badge",children:_m[(ce==null?void 0:ce.lang)??""]??"JSX"})]}),d.jsxs("span",{className:"cf-acts",children:[ce&&d.jsx(Nc,{cls:"cf-copy",text:ce.raw}),d.jsx("button",{className:"cf-close","aria-label":e("closeFs"),title:e("closeFs"),onClick:()=>E(null),children:d.jsxs("svg",{viewBox:"0 0 100 100",children:[d.jsx("path",{className:"clv-bg",d:Di}),d.jsx("path",{className:"clv-x",d:"M35 35 L65 65 M65 35 L35 65"})]})})]})]}),d.jsx("div",{className:"cf-body",children:d.jsx("pre",{children:Vn.map((x,D)=>d.jsx("span",{className:"l",dangerouslySetInnerHTML:{__html:x||" "}},D))})}),d.jsxs("div",{className:"cf-f",children:[d.jsxs("span",{className:"cf-crumb",children:[d.jsx("svg",{viewBox:"0 0 100 100",children:d.jsx("path",{d:Di})}),j?e("lessonLine",{n:String(j.ep).padStart(2,"0"),title:c(as[j.ep-1]).title}):""]}),d.jsx("span",{children:e("linesN",{n:Vn.length})})]})]}),Hr&&d.jsxs("div",{className:"player",role:"dialog","aria-modal":"true","aria-label":Hr.title,onClick:()=>P(null),onKeyDown:x=>{if(x.key!=="Tab")return;const D=x.currentTarget.querySelectorAll("button, iframe");if(!D.length)return;const O=D[0],ie=D[D.length-1],ye=document.activeElement;x.shiftKey&&(ye===O||!x.currentTarget.contains(ye))?(ie.focus(),x.preventDefault()):!x.shiftKey&&ye===ie&&(O.focus(),x.preventDefault())},children:[d.jsx("button",{ref:te,type:"button",className:"player-x","aria-label":e("closePlayer"),title:e("closePlayer"),onClick:()=>P(null),children:d.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round","aria-hidden":"true",children:d.jsx("path",{d:"M6 6l12 12M18 6 6 18"})})}),d.jsx("div",{className:"player-box",onClick:x=>x.stopPropagation(),children:d.jsx("iframe",{className:"player-frame",src:`https://www.youtube-nocookie.com/embed/${Hr.videoId}?autoplay=1&rel=0&modestbranding=1`,title:Hr.title,allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",referrerPolicy:"strict-origin-when-cross-origin",allowFullScreen:!0})})]})]})}Hd(document.getElementById("root")).render(d.jsx(hp.StrictMode,{children:d.jsx(Qm,{})}));
