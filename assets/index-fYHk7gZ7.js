(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(s){if(s.ep)return;s.ep=!0;const o=n(s);fetch(s.href,o)}})();function lp(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Mc={exports:{}},qs={},Dc={exports:{}},H={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hr=Symbol.for("react.element"),cp=Symbol.for("react.portal"),up=Symbol.for("react.fragment"),dp=Symbol.for("react.strict_mode"),pp=Symbol.for("react.profiler"),hp=Symbol.for("react.provider"),fp=Symbol.for("react.context"),mp=Symbol.for("react.forward_ref"),gp=Symbol.for("react.suspense"),yp=Symbol.for("react.memo"),vp=Symbol.for("react.lazy"),Ka=Symbol.iterator;function wp(e){return e===null||typeof e!="object"?null:(e=Ka&&e[Ka]||e["@@iterator"],typeof e=="function"?e:null)}var Hc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_c=Object.assign,$c={};function Bn(e,t,n){this.props=e,this.context=t,this.refs=$c,this.updater=n||Hc}Bn.prototype.isReactComponent={};Bn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Bn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Vc(){}Vc.prototype=Bn.prototype;function Bi(e,t,n){this.props=e,this.context=t,this.refs=$c,this.updater=n||Hc}var Ji=Bi.prototype=new Vc;Ji.constructor=Bi;_c(Ji,Bn.prototype);Ji.isPureReactComponent=!0;var Ga=Array.isArray,Uc=Object.prototype.hasOwnProperty,Ki={current:null},Wc={key:!0,ref:!0,__self:!0,__source:!0};function Bc(e,t,n){var r,s={},o=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(o=""+t.key),t)Uc.call(t,r)&&!Wc.hasOwnProperty(r)&&(s[r]=t[r]);var a=arguments.length-2;if(a===1)s.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];s.children=l}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)s[r]===void 0&&(s[r]=a[r]);return{$$typeof:Hr,type:e,key:o,ref:i,props:s,_owner:Ki.current}}function Cp(e,t){return{$$typeof:Hr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Gi(e){return typeof e=="object"&&e!==null&&e.$$typeof===Hr}function xp(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Xa=/\/+/g;function Co(e,t){return typeof e=="object"&&e!==null&&e.key!=null?xp(""+e.key):t.toString(36)}function hs(e,t,n,r,s){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Hr:case cp:i=!0}}if(i)return i=e,s=s(i),e=r===""?"."+Co(i,0):r,Ga(s)?(n="",e!=null&&(n=e.replace(Xa,"$&/")+"/"),hs(s,t,n,"",function(c){return c})):s!=null&&(Gi(s)&&(s=Cp(s,n+(!s.key||i&&i.key===s.key?"":(""+s.key).replace(Xa,"$&/")+"/")+e)),t.push(s)),1;if(i=0,r=r===""?".":r+":",Ga(e))for(var a=0;a<e.length;a++){o=e[a];var l=r+Co(o,a);i+=hs(o,t,n,l,s)}else if(l=wp(e),typeof l=="function")for(e=l.call(e),a=0;!(o=e.next()).done;)o=o.value,l=r+Co(o,a++),i+=hs(o,t,n,l,s);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function Br(e,t,n){if(e==null)return e;var r=[],s=0;return hs(e,r,"","",function(o){return t.call(n,o,s++)}),r}function Sp(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ee={current:null},fs={transition:null},kp={ReactCurrentDispatcher:Ee,ReactCurrentBatchConfig:fs,ReactCurrentOwner:Ki};function Jc(){throw Error("act(...) is not supported in production builds of React.")}H.Children={map:Br,forEach:function(e,t,n){Br(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Br(e,function(){t++}),t},toArray:function(e){return Br(e,function(t){return t})||[]},only:function(e){if(!Gi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};H.Component=Bn;H.Fragment=up;H.Profiler=pp;H.PureComponent=Bi;H.StrictMode=dp;H.Suspense=gp;H.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=kp;H.act=Jc;H.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=_c({},e.props),s=e.key,o=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,i=Ki.current),t.key!==void 0&&(s=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(l in t)Uc.call(t,l)&&!Wc.hasOwnProperty(l)&&(r[l]=t[l]===void 0&&a!==void 0?a[l]:t[l])}var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];r.children=a}return{$$typeof:Hr,type:e.type,key:s,ref:o,props:r,_owner:i}};H.createContext=function(e){return e={$$typeof:fp,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:hp,_context:e},e.Consumer=e};H.createElement=Bc;H.createFactory=function(e){var t=Bc.bind(null,e);return t.type=e,t};H.createRef=function(){return{current:null}};H.forwardRef=function(e){return{$$typeof:mp,render:e}};H.isValidElement=Gi;H.lazy=function(e){return{$$typeof:vp,_payload:{_status:-1,_result:e},_init:Sp}};H.memo=function(e,t){return{$$typeof:yp,type:e,compare:t===void 0?null:t}};H.startTransition=function(e){var t=fs.transition;fs.transition={};try{e()}finally{fs.transition=t}};H.unstable_act=Jc;H.useCallback=function(e,t){return Ee.current.useCallback(e,t)};H.useContext=function(e){return Ee.current.useContext(e)};H.useDebugValue=function(){};H.useDeferredValue=function(e){return Ee.current.useDeferredValue(e)};H.useEffect=function(e,t){return Ee.current.useEffect(e,t)};H.useId=function(){return Ee.current.useId()};H.useImperativeHandle=function(e,t,n){return Ee.current.useImperativeHandle(e,t,n)};H.useInsertionEffect=function(e,t){return Ee.current.useInsertionEffect(e,t)};H.useLayoutEffect=function(e,t){return Ee.current.useLayoutEffect(e,t)};H.useMemo=function(e,t){return Ee.current.useMemo(e,t)};H.useReducer=function(e,t,n){return Ee.current.useReducer(e,t,n)};H.useRef=function(e){return Ee.current.useRef(e)};H.useState=function(e){return Ee.current.useState(e)};H.useSyncExternalStore=function(e,t,n){return Ee.current.useSyncExternalStore(e,t,n)};H.useTransition=function(){return Ee.current.useTransition()};H.version="18.3.1";Dc.exports=H;var M=Dc.exports;const bp=lp(M);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp=M,Np=Symbol.for("react.element"),Lp=Symbol.for("react.fragment"),Ep=Object.prototype.hasOwnProperty,Rp=jp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Pp={key:!0,ref:!0,__self:!0,__source:!0};function Kc(e,t,n){var r,s={},o=null,i=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)Ep.call(t,r)&&!Pp.hasOwnProperty(r)&&(s[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)s[r]===void 0&&(s[r]=t[r]);return{$$typeof:Np,type:e,key:o,ref:i,props:s,_owner:Rp.current}}qs.Fragment=Lp;qs.jsx=Kc;qs.jsxs=Kc;Mc.exports=qs;var u=Mc.exports,Gc={exports:{}},We={},Xc={exports:{}},Qc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(j,P){var O=j.length;j.push(P);e:for(;0<O;){var _=O-1>>>1,V=j[_];if(0<s(V,P))j[_]=P,j[O]=V,O=_;else break e}}function n(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var P=j[0],O=j.pop();if(O!==P){j[0]=O;e:for(var _=0,V=j.length,Te=V>>>1;_<Te;){var je=2*(_+1)-1,Ae=j[je],Y=je+1,me=j[Y];if(0>s(Ae,O))Y<V&&0>s(me,Ae)?(j[_]=me,j[Y]=O,_=Y):(j[_]=Ae,j[je]=O,_=je);else if(Y<V&&0>s(me,O))j[_]=me,j[Y]=O,_=Y;else break e}}return P}function s(j,P){var O=j.sortIndex-P.sortIndex;return O!==0?O:j.id-P.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var i=Date,a=i.now();e.unstable_now=function(){return i.now()-a}}var l=[],c=[],d=1,h=null,f=3,y=!1,v=!1,x=!1,F=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m(j){for(var P=n(c);P!==null;){if(P.callback===null)r(c);else if(P.startTime<=j)r(c),P.sortIndex=P.expirationTime,t(l,P);else break;P=n(c)}}function C(j){if(x=!1,m(j),!v)if(n(l)!==null)v=!0,fe(S);else{var P=n(c);P!==null&&W(C,P.startTime-j)}}function S(j,P){v=!1,x&&(x=!1,g(L),L=-1),y=!0;var O=f;try{for(m(P),h=n(l);h!==null&&(!(h.expirationTime>P)||j&&!se());){var _=h.callback;if(typeof _=="function"){h.callback=null,f=h.priorityLevel;var V=_(h.expirationTime<=P);P=e.unstable_now(),typeof V=="function"?h.callback=V:h===n(l)&&r(l),m(P)}else r(l);h=n(l)}if(h!==null)var Te=!0;else{var je=n(c);je!==null&&W(C,je.startTime-P),Te=!1}return Te}finally{h=null,f=O,y=!1}}var N=!1,b=null,L=-1,T=5,R=-1;function se(){return!(e.unstable_now()-R<T)}function q(){if(b!==null){var j=e.unstable_now();R=j;var P=!0;try{P=b(!0,j)}finally{P?D():(N=!1,b=null)}}else N=!1}var D;if(typeof p=="function")D=function(){p(q)};else if(typeof MessageChannel<"u"){var ie=new MessageChannel,Je=ie.port2;ie.port1.onmessage=q,D=function(){Je.postMessage(null)}}else D=function(){F(q,0)};function fe(j){b=j,N||(N=!0,D())}function W(j,P){L=F(function(){j(e.unstable_now())},P)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(j){j.callback=null},e.unstable_continueExecution=function(){v||y||(v=!0,fe(S))},e.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<j?Math.floor(1e3/j):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return n(l)},e.unstable_next=function(j){switch(f){case 1:case 2:case 3:var P=3;break;default:P=f}var O=f;f=P;try{return j()}finally{f=O}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(j,P){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var O=f;f=j;try{return P()}finally{f=O}},e.unstable_scheduleCallback=function(j,P,O){var _=e.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?_+O:_):O=_,j){case 1:var V=-1;break;case 2:V=250;break;case 5:V=1073741823;break;case 4:V=1e4;break;default:V=5e3}return V=O+V,j={id:d++,callback:P,priorityLevel:j,startTime:O,expirationTime:V,sortIndex:-1},O>_?(j.sortIndex=O,t(c,j),n(l)===null&&j===n(c)&&(x?(g(L),L=-1):x=!0,W(C,O-_))):(j.sortIndex=V,t(l,j),v||y||(v=!0,fe(S))),j},e.unstable_shouldYield=se,e.unstable_wrapCallback=function(j){var P=f;return function(){var O=f;f=P;try{return j.apply(this,arguments)}finally{f=O}}}})(Qc);Xc.exports=Qc;var Tp=Xc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ap=M,Ue=Tp;function k(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Yc=new Set,xr={};function hn(e,t){zn(e,t),zn(e+"Capture",t)}function zn(e,t){for(xr[e]=t,e=0;e<t.length;e++)Yc.add(t[e])}var Nt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Go=Object.prototype.hasOwnProperty,Fp=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Qa={},Ya={};function Ip(e){return Go.call(Ya,e)?!0:Go.call(Qa,e)?!1:Fp.test(e)?Ya[e]=!0:(Qa[e]=!0,!1)}function Op(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function zp(e,t,n,r){if(t===null||typeof t>"u"||Op(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Re(e,t,n,r,s,o,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=i}var Ce={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ce[e]=new Re(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Ce[t]=new Re(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ce[e]=new Re(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ce[e]=new Re(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ce[e]=new Re(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ce[e]=new Re(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ce[e]=new Re(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ce[e]=new Re(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ce[e]=new Re(e,5,!1,e.toLowerCase(),null,!1,!1)});var Xi=/[\-:]([a-z])/g;function Qi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Xi,Qi);Ce[t]=new Re(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Xi,Qi);Ce[t]=new Re(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Xi,Qi);Ce[t]=new Re(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ce[e]=new Re(e,1,!1,e.toLowerCase(),null,!1,!1)});Ce.xlinkHref=new Re("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ce[e]=new Re(e,1,!1,e.toLowerCase(),null,!0,!0)});function Yi(e,t,n,r){var s=Ce.hasOwnProperty(t)?Ce[t]:null;(s!==null?s.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(zp(t,n,s,r)&&(n=null),r||s===null?Ip(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):s.mustUseProperty?e[s.propertyName]=n===null?s.type===3?!1:"":n:(t=s.attributeName,r=s.attributeNamespace,n===null?e.removeAttribute(t):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Pt=Ap.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Jr=Symbol.for("react.element"),vn=Symbol.for("react.portal"),wn=Symbol.for("react.fragment"),Zi=Symbol.for("react.strict_mode"),Xo=Symbol.for("react.profiler"),Zc=Symbol.for("react.provider"),qc=Symbol.for("react.context"),qi=Symbol.for("react.forward_ref"),Qo=Symbol.for("react.suspense"),Yo=Symbol.for("react.suspense_list"),ea=Symbol.for("react.memo"),Ft=Symbol.for("react.lazy"),eu=Symbol.for("react.offscreen"),Za=Symbol.iterator;function Qn(e){return e===null||typeof e!="object"?null:(e=Za&&e[Za]||e["@@iterator"],typeof e=="function"?e:null)}var re=Object.assign,xo;function or(e){if(xo===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);xo=t&&t[1]||""}return`
`+xo+e}var So=!1;function ko(e,t){if(!e||So)return"";So=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var s=c.stack.split(`
`),o=r.stack.split(`
`),i=s.length-1,a=o.length-1;1<=i&&0<=a&&s[i]!==o[a];)a--;for(;1<=i&&0<=a;i--,a--)if(s[i]!==o[a]){if(i!==1||a!==1)do if(i--,a--,0>a||s[i]!==o[a]){var l=`
`+s[i].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=i&&0<=a);break}}}finally{So=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?or(e):""}function Mp(e){switch(e.tag){case 5:return or(e.type);case 16:return or("Lazy");case 13:return or("Suspense");case 19:return or("SuspenseList");case 0:case 2:case 15:return e=ko(e.type,!1),e;case 11:return e=ko(e.type.render,!1),e;case 1:return e=ko(e.type,!0),e;default:return""}}function Zo(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case wn:return"Fragment";case vn:return"Portal";case Xo:return"Profiler";case Zi:return"StrictMode";case Qo:return"Suspense";case Yo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case qc:return(e.displayName||"Context")+".Consumer";case Zc:return(e._context.displayName||"Context")+".Provider";case qi:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ea:return t=e.displayName||null,t!==null?t:Zo(e.type)||"Memo";case Ft:t=e._payload,e=e._init;try{return Zo(e(t))}catch{}}return null}function Dp(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Zo(t);case 8:return t===Zi?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Kt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function tu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Hp(e){var t=tu(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(i){r=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Kr(e){e._valueTracker||(e._valueTracker=Hp(e))}function nu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=tu(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ns(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function qo(e,t){var n=t.checked;return re({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function qa(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Kt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ru(e,t){t=t.checked,t!=null&&Yi(e,"checked",t,!1)}function ei(e,t){ru(e,t);var n=Kt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ti(e,t.type,n):t.hasOwnProperty("defaultValue")&&ti(e,t.type,Kt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function el(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ti(e,t,n){(t!=="number"||Ns(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var ir=Array.isArray;function Pn(e,t,n,r){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Kt(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,r&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function ni(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(k(91));return re({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function tl(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(k(92));if(ir(n)){if(1<n.length)throw Error(k(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Kt(n)}}function su(e,t){var n=Kt(t.value),r=Kt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function nl(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function ou(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ri(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?ou(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Gr,iu=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,s){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,s)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Gr=Gr||document.createElement("div"),Gr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Gr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Sr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ur={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},_p=["Webkit","ms","Moz","O"];Object.keys(ur).forEach(function(e){_p.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ur[t]=ur[e]})});function au(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||ur.hasOwnProperty(e)&&ur[e]?(""+t).trim():t+"px"}function lu(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=au(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,s):e[n]=s}}var $p=re({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function si(e,t){if(t){if($p[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(k(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(k(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(k(61))}if(t.style!=null&&typeof t.style!="object")throw Error(k(62))}}function oi(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ii=null;function ta(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ai=null,Tn=null,An=null;function rl(e){if(e=Vr(e)){if(typeof ai!="function")throw Error(k(280));var t=e.stateNode;t&&(t=so(t),ai(e.stateNode,e.type,t))}}function cu(e){Tn?An?An.push(e):An=[e]:Tn=e}function uu(){if(Tn){var e=Tn,t=An;if(An=Tn=null,rl(e),t)for(e=0;e<t.length;e++)rl(t[e])}}function du(e,t){return e(t)}function pu(){}var bo=!1;function hu(e,t,n){if(bo)return e(t,n);bo=!0;try{return du(e,t,n)}finally{bo=!1,(Tn!==null||An!==null)&&(pu(),uu())}}function kr(e,t){var n=e.stateNode;if(n===null)return null;var r=so(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(k(231,t,typeof n));return n}var li=!1;if(Nt)try{var Yn={};Object.defineProperty(Yn,"passive",{get:function(){li=!0}}),window.addEventListener("test",Yn,Yn),window.removeEventListener("test",Yn,Yn)}catch{li=!1}function Vp(e,t,n,r,s,o,i,a,l){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(d){this.onError(d)}}var dr=!1,Ls=null,Es=!1,ci=null,Up={onError:function(e){dr=!0,Ls=e}};function Wp(e,t,n,r,s,o,i,a,l){dr=!1,Ls=null,Vp.apply(Up,arguments)}function Bp(e,t,n,r,s,o,i,a,l){if(Wp.apply(this,arguments),dr){if(dr){var c=Ls;dr=!1,Ls=null}else throw Error(k(198));Es||(Es=!0,ci=c)}}function fn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function fu(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function sl(e){if(fn(e)!==e)throw Error(k(188))}function Jp(e){var t=e.alternate;if(!t){if(t=fn(e),t===null)throw Error(k(188));return t!==e?null:e}for(var n=e,r=t;;){var s=n.return;if(s===null)break;var o=s.alternate;if(o===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===o.child){for(o=s.child;o;){if(o===n)return sl(s),e;if(o===r)return sl(s),t;o=o.sibling}throw Error(k(188))}if(n.return!==r.return)n=s,r=o;else{for(var i=!1,a=s.child;a;){if(a===n){i=!0,n=s,r=o;break}if(a===r){i=!0,r=s,n=o;break}a=a.sibling}if(!i){for(a=o.child;a;){if(a===n){i=!0,n=o,r=s;break}if(a===r){i=!0,r=o,n=s;break}a=a.sibling}if(!i)throw Error(k(189))}}if(n.alternate!==r)throw Error(k(190))}if(n.tag!==3)throw Error(k(188));return n.stateNode.current===n?e:t}function mu(e){return e=Jp(e),e!==null?gu(e):null}function gu(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=gu(e);if(t!==null)return t;e=e.sibling}return null}var yu=Ue.unstable_scheduleCallback,ol=Ue.unstable_cancelCallback,Kp=Ue.unstable_shouldYield,Gp=Ue.unstable_requestPaint,ae=Ue.unstable_now,Xp=Ue.unstable_getCurrentPriorityLevel,na=Ue.unstable_ImmediatePriority,vu=Ue.unstable_UserBlockingPriority,Rs=Ue.unstable_NormalPriority,Qp=Ue.unstable_LowPriority,wu=Ue.unstable_IdlePriority,eo=null,mt=null;function Yp(e){if(mt&&typeof mt.onCommitFiberRoot=="function")try{mt.onCommitFiberRoot(eo,e,void 0,(e.current.flags&128)===128)}catch{}}var at=Math.clz32?Math.clz32:eh,Zp=Math.log,qp=Math.LN2;function eh(e){return e>>>=0,e===0?32:31-(Zp(e)/qp|0)|0}var Xr=64,Qr=4194304;function ar(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ps(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,s=e.suspendedLanes,o=e.pingedLanes,i=n&268435455;if(i!==0){var a=i&~s;a!==0?r=ar(a):(o&=i,o!==0&&(r=ar(o)))}else i=n&~s,i!==0?r=ar(i):o!==0&&(r=ar(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&s)&&(s=r&-r,o=t&-t,s>=o||s===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-at(t),s=1<<n,r|=e[n],t&=~s;return r}function th(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nh(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,s=e.expirationTimes,o=e.pendingLanes;0<o;){var i=31-at(o),a=1<<i,l=s[i];l===-1?(!(a&n)||a&r)&&(s[i]=th(a,t)):l<=t&&(e.expiredLanes|=a),o&=~a}}function ui(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Cu(){var e=Xr;return Xr<<=1,!(Xr&4194240)&&(Xr=64),e}function jo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _r(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-at(t),e[t]=n}function rh(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var s=31-at(n),o=1<<s;t[s]=0,r[s]=-1,e[s]=-1,n&=~o}}function ra(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-at(n),s=1<<r;s&t|e[r]&t&&(e[r]|=t),n&=~s}}var J=0;function xu(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Su,sa,ku,bu,ju,di=!1,Yr=[],Ht=null,_t=null,$t=null,br=new Map,jr=new Map,Ot=[],sh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function il(e,t){switch(e){case"focusin":case"focusout":Ht=null;break;case"dragenter":case"dragleave":_t=null;break;case"mouseover":case"mouseout":$t=null;break;case"pointerover":case"pointerout":br.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":jr.delete(t.pointerId)}}function Zn(e,t,n,r,s,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[s]},t!==null&&(t=Vr(t),t!==null&&sa(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function oh(e,t,n,r,s){switch(t){case"focusin":return Ht=Zn(Ht,e,t,n,r,s),!0;case"dragenter":return _t=Zn(_t,e,t,n,r,s),!0;case"mouseover":return $t=Zn($t,e,t,n,r,s),!0;case"pointerover":var o=s.pointerId;return br.set(o,Zn(br.get(o)||null,e,t,n,r,s)),!0;case"gotpointercapture":return o=s.pointerId,jr.set(o,Zn(jr.get(o)||null,e,t,n,r,s)),!0}return!1}function Nu(e){var t=tn(e.target);if(t!==null){var n=fn(t);if(n!==null){if(t=n.tag,t===13){if(t=fu(n),t!==null){e.blockedOn=t,ju(e.priority,function(){ku(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ms(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=pi(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ii=r,n.target.dispatchEvent(r),ii=null}else return t=Vr(n),t!==null&&sa(t),e.blockedOn=n,!1;t.shift()}return!0}function al(e,t,n){ms(e)&&n.delete(t)}function ih(){di=!1,Ht!==null&&ms(Ht)&&(Ht=null),_t!==null&&ms(_t)&&(_t=null),$t!==null&&ms($t)&&($t=null),br.forEach(al),jr.forEach(al)}function qn(e,t){e.blockedOn===t&&(e.blockedOn=null,di||(di=!0,Ue.unstable_scheduleCallback(Ue.unstable_NormalPriority,ih)))}function Nr(e){function t(s){return qn(s,e)}if(0<Yr.length){qn(Yr[0],e);for(var n=1;n<Yr.length;n++){var r=Yr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Ht!==null&&qn(Ht,e),_t!==null&&qn(_t,e),$t!==null&&qn($t,e),br.forEach(t),jr.forEach(t),n=0;n<Ot.length;n++)r=Ot[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Ot.length&&(n=Ot[0],n.blockedOn===null);)Nu(n),n.blockedOn===null&&Ot.shift()}var Fn=Pt.ReactCurrentBatchConfig,Ts=!0;function ah(e,t,n,r){var s=J,o=Fn.transition;Fn.transition=null;try{J=1,oa(e,t,n,r)}finally{J=s,Fn.transition=o}}function lh(e,t,n,r){var s=J,o=Fn.transition;Fn.transition=null;try{J=4,oa(e,t,n,r)}finally{J=s,Fn.transition=o}}function oa(e,t,n,r){if(Ts){var s=pi(e,t,n,r);if(s===null)Oo(e,t,r,As,n),il(e,r);else if(oh(s,e,t,n,r))r.stopPropagation();else if(il(e,r),t&4&&-1<sh.indexOf(e)){for(;s!==null;){var o=Vr(s);if(o!==null&&Su(o),o=pi(e,t,n,r),o===null&&Oo(e,t,r,As,n),o===s)break;s=o}s!==null&&r.stopPropagation()}else Oo(e,t,r,null,n)}}var As=null;function pi(e,t,n,r){if(As=null,e=ta(r),e=tn(e),e!==null)if(t=fn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=fu(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return As=e,null}function Lu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xp()){case na:return 1;case vu:return 4;case Rs:case Qp:return 16;case wu:return 536870912;default:return 16}default:return 16}}var Mt=null,ia=null,gs=null;function Eu(){if(gs)return gs;var e,t=ia,n=t.length,r,s="value"in Mt?Mt.value:Mt.textContent,o=s.length;for(e=0;e<n&&t[e]===s[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===s[o-r];r++);return gs=s.slice(e,1<r?1-r:void 0)}function ys(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Zr(){return!0}function ll(){return!1}function Be(e){function t(n,r,s,o,i){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Zr:ll,this.isPropagationStopped=ll,this}return re(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Zr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Zr)},persist:function(){},isPersistent:Zr}),t}var Jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},aa=Be(Jn),$r=re({},Jn,{view:0,detail:0}),ch=Be($r),No,Lo,er,to=re({},$r,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:la,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==er&&(er&&e.type==="mousemove"?(No=e.screenX-er.screenX,Lo=e.screenY-er.screenY):Lo=No=0,er=e),No)},movementY:function(e){return"movementY"in e?e.movementY:Lo}}),cl=Be(to),uh=re({},to,{dataTransfer:0}),dh=Be(uh),ph=re({},$r,{relatedTarget:0}),Eo=Be(ph),hh=re({},Jn,{animationName:0,elapsedTime:0,pseudoElement:0}),fh=Be(hh),mh=re({},Jn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),gh=Be(mh),yh=re({},Jn,{data:0}),ul=Be(yh),vh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ch={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Ch[e])?!!t[e]:!1}function la(){return xh}var Sh=re({},$r,{key:function(e){if(e.key){var t=vh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ys(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?wh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:la,charCode:function(e){return e.type==="keypress"?ys(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ys(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),kh=Be(Sh),bh=re({},to,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),dl=Be(bh),jh=re({},$r,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:la}),Nh=Be(jh),Lh=re({},Jn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Eh=Be(Lh),Rh=re({},to,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ph=Be(Rh),Th=[9,13,27,32],ca=Nt&&"CompositionEvent"in window,pr=null;Nt&&"documentMode"in document&&(pr=document.documentMode);var Ah=Nt&&"TextEvent"in window&&!pr,Ru=Nt&&(!ca||pr&&8<pr&&11>=pr),pl=" ",hl=!1;function Pu(e,t){switch(e){case"keyup":return Th.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Tu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Cn=!1;function Fh(e,t){switch(e){case"compositionend":return Tu(t);case"keypress":return t.which!==32?null:(hl=!0,pl);case"textInput":return e=t.data,e===pl&&hl?null:e;default:return null}}function Ih(e,t){if(Cn)return e==="compositionend"||!ca&&Pu(e,t)?(e=Eu(),gs=ia=Mt=null,Cn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ru&&t.locale!=="ko"?null:t.data;default:return null}}var Oh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Oh[e.type]:t==="textarea"}function Au(e,t,n,r){cu(r),t=Fs(t,"onChange"),0<t.length&&(n=new aa("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var hr=null,Lr=null;function zh(e){Uu(e,0)}function no(e){var t=kn(e);if(nu(t))return e}function Mh(e,t){if(e==="change")return t}var Fu=!1;if(Nt){var Ro;if(Nt){var Po="oninput"in document;if(!Po){var ml=document.createElement("div");ml.setAttribute("oninput","return;"),Po=typeof ml.oninput=="function"}Ro=Po}else Ro=!1;Fu=Ro&&(!document.documentMode||9<document.documentMode)}function gl(){hr&&(hr.detachEvent("onpropertychange",Iu),Lr=hr=null)}function Iu(e){if(e.propertyName==="value"&&no(Lr)){var t=[];Au(t,Lr,e,ta(e)),hu(zh,t)}}function Dh(e,t,n){e==="focusin"?(gl(),hr=t,Lr=n,hr.attachEvent("onpropertychange",Iu)):e==="focusout"&&gl()}function Hh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return no(Lr)}function _h(e,t){if(e==="click")return no(t)}function $h(e,t){if(e==="input"||e==="change")return no(t)}function Vh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ct=typeof Object.is=="function"?Object.is:Vh;function Er(e,t){if(ct(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!Go.call(t,s)||!ct(e[s],t[s]))return!1}return!0}function yl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vl(e,t){var n=yl(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=yl(n)}}function Ou(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ou(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function zu(){for(var e=window,t=Ns();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ns(e.document)}return t}function ua(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Uh(e){var t=zu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ou(n.ownerDocument.documentElement,n)){if(r!==null&&ua(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var s=n.textContent.length,o=Math.min(r.start,s);r=r.end===void 0?o:Math.min(r.end,s),!e.extend&&o>r&&(s=r,r=o,o=s),s=vl(n,o);var i=vl(n,r);s&&i&&(e.rangeCount!==1||e.anchorNode!==s.node||e.anchorOffset!==s.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(s.node,s.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Wh=Nt&&"documentMode"in document&&11>=document.documentMode,xn=null,hi=null,fr=null,fi=!1;function wl(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;fi||xn==null||xn!==Ns(r)||(r=xn,"selectionStart"in r&&ua(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),fr&&Er(fr,r)||(fr=r,r=Fs(hi,"onSelect"),0<r.length&&(t=new aa("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=xn)))}function qr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Sn={animationend:qr("Animation","AnimationEnd"),animationiteration:qr("Animation","AnimationIteration"),animationstart:qr("Animation","AnimationStart"),transitionend:qr("Transition","TransitionEnd")},To={},Mu={};Nt&&(Mu=document.createElement("div").style,"AnimationEvent"in window||(delete Sn.animationend.animation,delete Sn.animationiteration.animation,delete Sn.animationstart.animation),"TransitionEvent"in window||delete Sn.transitionend.transition);function ro(e){if(To[e])return To[e];if(!Sn[e])return e;var t=Sn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Mu)return To[e]=t[n];return e}var Du=ro("animationend"),Hu=ro("animationiteration"),_u=ro("animationstart"),$u=ro("transitionend"),Vu=new Map,Cl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Xt(e,t){Vu.set(e,t),hn(t,[e])}for(var Ao=0;Ao<Cl.length;Ao++){var Fo=Cl[Ao],Bh=Fo.toLowerCase(),Jh=Fo[0].toUpperCase()+Fo.slice(1);Xt(Bh,"on"+Jh)}Xt(Du,"onAnimationEnd");Xt(Hu,"onAnimationIteration");Xt(_u,"onAnimationStart");Xt("dblclick","onDoubleClick");Xt("focusin","onFocus");Xt("focusout","onBlur");Xt($u,"onTransitionEnd");zn("onMouseEnter",["mouseout","mouseover"]);zn("onMouseLeave",["mouseout","mouseover"]);zn("onPointerEnter",["pointerout","pointerover"]);zn("onPointerLeave",["pointerout","pointerover"]);hn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));hn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));hn("onBeforeInput",["compositionend","keypress","textInput","paste"]);hn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));hn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));hn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var lr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Kh=new Set("cancel close invalid load scroll toggle".split(" ").concat(lr));function xl(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Bp(r,t,void 0,e),e.currentTarget=null}function Uu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],s=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var a=r[i],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==o&&s.isPropagationStopped())break e;xl(s,a,c),o=l}else for(i=0;i<r.length;i++){if(a=r[i],l=a.instance,c=a.currentTarget,a=a.listener,l!==o&&s.isPropagationStopped())break e;xl(s,a,c),o=l}}}if(Es)throw e=ci,Es=!1,ci=null,e}function X(e,t){var n=t[wi];n===void 0&&(n=t[wi]=new Set);var r=e+"__bubble";n.has(r)||(Wu(t,e,2,!1),n.add(r))}function Io(e,t,n){var r=0;t&&(r|=4),Wu(n,e,r,t)}var es="_reactListening"+Math.random().toString(36).slice(2);function Rr(e){if(!e[es]){e[es]=!0,Yc.forEach(function(n){n!=="selectionchange"&&(Kh.has(n)||Io(n,!1,e),Io(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[es]||(t[es]=!0,Io("selectionchange",!1,t))}}function Wu(e,t,n,r){switch(Lu(t)){case 1:var s=ah;break;case 4:s=lh;break;default:s=oa}n=s.bind(null,t,n,e),s=void 0,!li||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),r?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Oo(e,t,n,r,s){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var a=r.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(i===4)for(i=r.return;i!==null;){var l=i.tag;if((l===3||l===4)&&(l=i.stateNode.containerInfo,l===s||l.nodeType===8&&l.parentNode===s))return;i=i.return}for(;a!==null;){if(i=tn(a),i===null)return;if(l=i.tag,l===5||l===6){r=o=i;continue e}a=a.parentNode}}r=r.return}hu(function(){var c=o,d=ta(n),h=[];e:{var f=Vu.get(e);if(f!==void 0){var y=aa,v=e;switch(e){case"keypress":if(ys(n)===0)break e;case"keydown":case"keyup":y=kh;break;case"focusin":v="focus",y=Eo;break;case"focusout":v="blur",y=Eo;break;case"beforeblur":case"afterblur":y=Eo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=cl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=dh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=Nh;break;case Du:case Hu:case _u:y=fh;break;case $u:y=Eh;break;case"scroll":y=ch;break;case"wheel":y=Ph;break;case"copy":case"cut":case"paste":y=gh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=dl}var x=(t&4)!==0,F=!x&&e==="scroll",g=x?f!==null?f+"Capture":null:f;x=[];for(var p=c,m;p!==null;){m=p;var C=m.stateNode;if(m.tag===5&&C!==null&&(m=C,g!==null&&(C=kr(p,g),C!=null&&x.push(Pr(p,C,m)))),F)break;p=p.return}0<x.length&&(f=new y(f,v,null,n,d),h.push({event:f,listeners:x}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",f&&n!==ii&&(v=n.relatedTarget||n.fromElement)&&(tn(v)||v[Lt]))break e;if((y||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,y?(v=n.relatedTarget||n.toElement,y=c,v=v?tn(v):null,v!==null&&(F=fn(v),v!==F||v.tag!==5&&v.tag!==6)&&(v=null)):(y=null,v=c),y!==v)){if(x=cl,C="onMouseLeave",g="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(x=dl,C="onPointerLeave",g="onPointerEnter",p="pointer"),F=y==null?f:kn(y),m=v==null?f:kn(v),f=new x(C,p+"leave",y,n,d),f.target=F,f.relatedTarget=m,C=null,tn(d)===c&&(x=new x(g,p+"enter",v,n,d),x.target=m,x.relatedTarget=F,C=x),F=C,y&&v)t:{for(x=y,g=v,p=0,m=x;m;m=yn(m))p++;for(m=0,C=g;C;C=yn(C))m++;for(;0<p-m;)x=yn(x),p--;for(;0<m-p;)g=yn(g),m--;for(;p--;){if(x===g||g!==null&&x===g.alternate)break t;x=yn(x),g=yn(g)}x=null}else x=null;y!==null&&Sl(h,f,y,x,!1),v!==null&&F!==null&&Sl(h,F,v,x,!0)}}e:{if(f=c?kn(c):window,y=f.nodeName&&f.nodeName.toLowerCase(),y==="select"||y==="input"&&f.type==="file")var S=Mh;else if(fl(f))if(Fu)S=$h;else{S=Hh;var N=Dh}else(y=f.nodeName)&&y.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(S=_h);if(S&&(S=S(e,c))){Au(h,S,n,d);break e}N&&N(e,f,c),e==="focusout"&&(N=f._wrapperState)&&N.controlled&&f.type==="number"&&ti(f,"number",f.value)}switch(N=c?kn(c):window,e){case"focusin":(fl(N)||N.contentEditable==="true")&&(xn=N,hi=c,fr=null);break;case"focusout":fr=hi=xn=null;break;case"mousedown":fi=!0;break;case"contextmenu":case"mouseup":case"dragend":fi=!1,wl(h,n,d);break;case"selectionchange":if(Wh)break;case"keydown":case"keyup":wl(h,n,d)}var b;if(ca)e:{switch(e){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else Cn?Pu(e,n)&&(L="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(L="onCompositionStart");L&&(Ru&&n.locale!=="ko"&&(Cn||L!=="onCompositionStart"?L==="onCompositionEnd"&&Cn&&(b=Eu()):(Mt=d,ia="value"in Mt?Mt.value:Mt.textContent,Cn=!0)),N=Fs(c,L),0<N.length&&(L=new ul(L,e,null,n,d),h.push({event:L,listeners:N}),b?L.data=b:(b=Tu(n),b!==null&&(L.data=b)))),(b=Ah?Fh(e,n):Ih(e,n))&&(c=Fs(c,"onBeforeInput"),0<c.length&&(d=new ul("onBeforeInput","beforeinput",null,n,d),h.push({event:d,listeners:c}),d.data=b))}Uu(h,t)})}function Pr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Fs(e,t){for(var n=t+"Capture",r=[];e!==null;){var s=e,o=s.stateNode;s.tag===5&&o!==null&&(s=o,o=kr(e,n),o!=null&&r.unshift(Pr(e,o,s)),o=kr(e,t),o!=null&&r.push(Pr(e,o,s))),e=e.return}return r}function yn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Sl(e,t,n,r,s){for(var o=t._reactName,i=[];n!==null&&n!==r;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===r)break;a.tag===5&&c!==null&&(a=c,s?(l=kr(n,o),l!=null&&i.unshift(Pr(n,l,a))):s||(l=kr(n,o),l!=null&&i.push(Pr(n,l,a)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Gh=/\r\n?/g,Xh=/\u0000|\uFFFD/g;function kl(e){return(typeof e=="string"?e:""+e).replace(Gh,`
`).replace(Xh,"")}function ts(e,t,n){if(t=kl(t),kl(e)!==t&&n)throw Error(k(425))}function Is(){}var mi=null,gi=null;function yi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var vi=typeof setTimeout=="function"?setTimeout:void 0,Qh=typeof clearTimeout=="function"?clearTimeout:void 0,bl=typeof Promise=="function"?Promise:void 0,Yh=typeof queueMicrotask=="function"?queueMicrotask:typeof bl<"u"?function(e){return bl.resolve(null).then(e).catch(Zh)}:vi;function Zh(e){setTimeout(function(){throw e})}function zo(e,t){var n=t,r=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){e.removeChild(s),Nr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);Nr(t)}function Vt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function jl(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Kn=Math.random().toString(36).slice(2),ft="__reactFiber$"+Kn,Tr="__reactProps$"+Kn,Lt="__reactContainer$"+Kn,wi="__reactEvents$"+Kn,qh="__reactListeners$"+Kn,ef="__reactHandles$"+Kn;function tn(e){var t=e[ft];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Lt]||n[ft]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=jl(e);e!==null;){if(n=e[ft])return n;e=jl(e)}return t}e=n,n=e.parentNode}return null}function Vr(e){return e=e[ft]||e[Lt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function kn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(k(33))}function so(e){return e[Tr]||null}var Ci=[],bn=-1;function Qt(e){return{current:e}}function Q(e){0>bn||(e.current=Ci[bn],Ci[bn]=null,bn--)}function K(e,t){bn++,Ci[bn]=e.current,e.current=t}var Gt={},be=Qt(Gt),ze=Qt(!1),ln=Gt;function Mn(e,t){var n=e.type.contextTypes;if(!n)return Gt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var s={},o;for(o in n)s[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=s),s}function Me(e){return e=e.childContextTypes,e!=null}function Os(){Q(ze),Q(be)}function Nl(e,t,n){if(be.current!==Gt)throw Error(k(168));K(be,t),K(ze,n)}function Bu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in t))throw Error(k(108,Dp(e)||"Unknown",s));return re({},n,r)}function zs(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Gt,ln=be.current,K(be,e),K(ze,ze.current),!0}function Ll(e,t,n){var r=e.stateNode;if(!r)throw Error(k(169));n?(e=Bu(e,t,ln),r.__reactInternalMemoizedMergedChildContext=e,Q(ze),Q(be),K(be,e)):Q(ze),K(ze,n)}var St=null,oo=!1,Mo=!1;function Ju(e){St===null?St=[e]:St.push(e)}function tf(e){oo=!0,Ju(e)}function Yt(){if(!Mo&&St!==null){Mo=!0;var e=0,t=J;try{var n=St;for(J=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}St=null,oo=!1}catch(s){throw St!==null&&(St=St.slice(e+1)),yu(na,Yt),s}finally{J=t,Mo=!1}}return null}var jn=[],Nn=0,Ms=null,Ds=0,Qe=[],Ye=0,cn=null,kt=1,bt="";function qt(e,t){jn[Nn++]=Ds,jn[Nn++]=Ms,Ms=e,Ds=t}function Ku(e,t,n){Qe[Ye++]=kt,Qe[Ye++]=bt,Qe[Ye++]=cn,cn=e;var r=kt;e=bt;var s=32-at(r)-1;r&=~(1<<s),n+=1;var o=32-at(t)+s;if(30<o){var i=s-s%5;o=(r&(1<<i)-1).toString(32),r>>=i,s-=i,kt=1<<32-at(t)+s|n<<s|r,bt=o+e}else kt=1<<o|n<<s|r,bt=e}function da(e){e.return!==null&&(qt(e,1),Ku(e,1,0))}function pa(e){for(;e===Ms;)Ms=jn[--Nn],jn[Nn]=null,Ds=jn[--Nn],jn[Nn]=null;for(;e===cn;)cn=Qe[--Ye],Qe[Ye]=null,bt=Qe[--Ye],Qe[Ye]=null,kt=Qe[--Ye],Qe[Ye]=null}var Ve=null,$e=null,Z=!1,it=null;function Gu(e,t){var n=Ze(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function El(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ve=e,$e=Vt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ve=e,$e=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=cn!==null?{id:kt,overflow:bt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ze(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ve=e,$e=null,!0):!1;default:return!1}}function xi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Si(e){if(Z){var t=$e;if(t){var n=t;if(!El(e,t)){if(xi(e))throw Error(k(418));t=Vt(n.nextSibling);var r=Ve;t&&El(e,t)?Gu(r,n):(e.flags=e.flags&-4097|2,Z=!1,Ve=e)}}else{if(xi(e))throw Error(k(418));e.flags=e.flags&-4097|2,Z=!1,Ve=e}}}function Rl(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ve=e}function ns(e){if(e!==Ve)return!1;if(!Z)return Rl(e),Z=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!yi(e.type,e.memoizedProps)),t&&(t=$e)){if(xi(e))throw Xu(),Error(k(418));for(;t;)Gu(e,t),t=Vt(t.nextSibling)}if(Rl(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){$e=Vt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}$e=null}}else $e=Ve?Vt(e.stateNode.nextSibling):null;return!0}function Xu(){for(var e=$e;e;)e=Vt(e.nextSibling)}function Dn(){$e=Ve=null,Z=!1}function ha(e){it===null?it=[e]:it.push(e)}var nf=Pt.ReactCurrentBatchConfig;function tr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(k(309));var r=n.stateNode}if(!r)throw Error(k(147,e));var s=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(i){var a=s.refs;i===null?delete a[o]:a[o]=i},t._stringRef=o,t)}if(typeof e!="string")throw Error(k(284));if(!n._owner)throw Error(k(290,e))}return e}function rs(e,t){throw e=Object.prototype.toString.call(t),Error(k(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Pl(e){var t=e._init;return t(e._payload)}function Qu(e){function t(g,p){if(e){var m=g.deletions;m===null?(g.deletions=[p],g.flags|=16):m.push(p)}}function n(g,p){if(!e)return null;for(;p!==null;)t(g,p),p=p.sibling;return null}function r(g,p){for(g=new Map;p!==null;)p.key!==null?g.set(p.key,p):g.set(p.index,p),p=p.sibling;return g}function s(g,p){return g=Jt(g,p),g.index=0,g.sibling=null,g}function o(g,p,m){return g.index=m,e?(m=g.alternate,m!==null?(m=m.index,m<p?(g.flags|=2,p):m):(g.flags|=2,p)):(g.flags|=1048576,p)}function i(g){return e&&g.alternate===null&&(g.flags|=2),g}function a(g,p,m,C){return p===null||p.tag!==6?(p=Wo(m,g.mode,C),p.return=g,p):(p=s(p,m),p.return=g,p)}function l(g,p,m,C){var S=m.type;return S===wn?d(g,p,m.props.children,C,m.key):p!==null&&(p.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Ft&&Pl(S)===p.type)?(C=s(p,m.props),C.ref=tr(g,p,m),C.return=g,C):(C=bs(m.type,m.key,m.props,null,g.mode,C),C.ref=tr(g,p,m),C.return=g,C)}function c(g,p,m,C){return p===null||p.tag!==4||p.stateNode.containerInfo!==m.containerInfo||p.stateNode.implementation!==m.implementation?(p=Bo(m,g.mode,C),p.return=g,p):(p=s(p,m.children||[]),p.return=g,p)}function d(g,p,m,C,S){return p===null||p.tag!==7?(p=on(m,g.mode,C,S),p.return=g,p):(p=s(p,m),p.return=g,p)}function h(g,p,m){if(typeof p=="string"&&p!==""||typeof p=="number")return p=Wo(""+p,g.mode,m),p.return=g,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Jr:return m=bs(p.type,p.key,p.props,null,g.mode,m),m.ref=tr(g,null,p),m.return=g,m;case vn:return p=Bo(p,g.mode,m),p.return=g,p;case Ft:var C=p._init;return h(g,C(p._payload),m)}if(ir(p)||Qn(p))return p=on(p,g.mode,m,null),p.return=g,p;rs(g,p)}return null}function f(g,p,m,C){var S=p!==null?p.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return S!==null?null:a(g,p,""+m,C);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Jr:return m.key===S?l(g,p,m,C):null;case vn:return m.key===S?c(g,p,m,C):null;case Ft:return S=m._init,f(g,p,S(m._payload),C)}if(ir(m)||Qn(m))return S!==null?null:d(g,p,m,C,null);rs(g,m)}return null}function y(g,p,m,C,S){if(typeof C=="string"&&C!==""||typeof C=="number")return g=g.get(m)||null,a(p,g,""+C,S);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case Jr:return g=g.get(C.key===null?m:C.key)||null,l(p,g,C,S);case vn:return g=g.get(C.key===null?m:C.key)||null,c(p,g,C,S);case Ft:var N=C._init;return y(g,p,m,N(C._payload),S)}if(ir(C)||Qn(C))return g=g.get(m)||null,d(p,g,C,S,null);rs(p,C)}return null}function v(g,p,m,C){for(var S=null,N=null,b=p,L=p=0,T=null;b!==null&&L<m.length;L++){b.index>L?(T=b,b=null):T=b.sibling;var R=f(g,b,m[L],C);if(R===null){b===null&&(b=T);break}e&&b&&R.alternate===null&&t(g,b),p=o(R,p,L),N===null?S=R:N.sibling=R,N=R,b=T}if(L===m.length)return n(g,b),Z&&qt(g,L),S;if(b===null){for(;L<m.length;L++)b=h(g,m[L],C),b!==null&&(p=o(b,p,L),N===null?S=b:N.sibling=b,N=b);return Z&&qt(g,L),S}for(b=r(g,b);L<m.length;L++)T=y(b,g,L,m[L],C),T!==null&&(e&&T.alternate!==null&&b.delete(T.key===null?L:T.key),p=o(T,p,L),N===null?S=T:N.sibling=T,N=T);return e&&b.forEach(function(se){return t(g,se)}),Z&&qt(g,L),S}function x(g,p,m,C){var S=Qn(m);if(typeof S!="function")throw Error(k(150));if(m=S.call(m),m==null)throw Error(k(151));for(var N=S=null,b=p,L=p=0,T=null,R=m.next();b!==null&&!R.done;L++,R=m.next()){b.index>L?(T=b,b=null):T=b.sibling;var se=f(g,b,R.value,C);if(se===null){b===null&&(b=T);break}e&&b&&se.alternate===null&&t(g,b),p=o(se,p,L),N===null?S=se:N.sibling=se,N=se,b=T}if(R.done)return n(g,b),Z&&qt(g,L),S;if(b===null){for(;!R.done;L++,R=m.next())R=h(g,R.value,C),R!==null&&(p=o(R,p,L),N===null?S=R:N.sibling=R,N=R);return Z&&qt(g,L),S}for(b=r(g,b);!R.done;L++,R=m.next())R=y(b,g,L,R.value,C),R!==null&&(e&&R.alternate!==null&&b.delete(R.key===null?L:R.key),p=o(R,p,L),N===null?S=R:N.sibling=R,N=R);return e&&b.forEach(function(q){return t(g,q)}),Z&&qt(g,L),S}function F(g,p,m,C){if(typeof m=="object"&&m!==null&&m.type===wn&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Jr:e:{for(var S=m.key,N=p;N!==null;){if(N.key===S){if(S=m.type,S===wn){if(N.tag===7){n(g,N.sibling),p=s(N,m.props.children),p.return=g,g=p;break e}}else if(N.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Ft&&Pl(S)===N.type){n(g,N.sibling),p=s(N,m.props),p.ref=tr(g,N,m),p.return=g,g=p;break e}n(g,N);break}else t(g,N);N=N.sibling}m.type===wn?(p=on(m.props.children,g.mode,C,m.key),p.return=g,g=p):(C=bs(m.type,m.key,m.props,null,g.mode,C),C.ref=tr(g,p,m),C.return=g,g=C)}return i(g);case vn:e:{for(N=m.key;p!==null;){if(p.key===N)if(p.tag===4&&p.stateNode.containerInfo===m.containerInfo&&p.stateNode.implementation===m.implementation){n(g,p.sibling),p=s(p,m.children||[]),p.return=g,g=p;break e}else{n(g,p);break}else t(g,p);p=p.sibling}p=Bo(m,g.mode,C),p.return=g,g=p}return i(g);case Ft:return N=m._init,F(g,p,N(m._payload),C)}if(ir(m))return v(g,p,m,C);if(Qn(m))return x(g,p,m,C);rs(g,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,p!==null&&p.tag===6?(n(g,p.sibling),p=s(p,m),p.return=g,g=p):(n(g,p),p=Wo(m,g.mode,C),p.return=g,g=p),i(g)):n(g,p)}return F}var Hn=Qu(!0),Yu=Qu(!1),Hs=Qt(null),_s=null,Ln=null,fa=null;function ma(){fa=Ln=_s=null}function ga(e){var t=Hs.current;Q(Hs),e._currentValue=t}function ki(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function In(e,t){_s=e,fa=Ln=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Oe=!0),e.firstContext=null)}function et(e){var t=e._currentValue;if(fa!==e)if(e={context:e,memoizedValue:t,next:null},Ln===null){if(_s===null)throw Error(k(308));Ln=e,_s.dependencies={lanes:0,firstContext:e}}else Ln=Ln.next=e;return t}var nn=null;function ya(e){nn===null?nn=[e]:nn.push(e)}function Zu(e,t,n,r){var s=t.interleaved;return s===null?(n.next=n,ya(t)):(n.next=s.next,s.next=n),t.interleaved=n,Et(e,r)}function Et(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var It=!1;function va(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function qu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function jt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Ut(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,$&2){var s=r.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),r.pending=t,Et(e,n)}return s=r.interleaved,s===null?(t.next=t,ya(r)):(t.next=s.next,s.next=t),r.interleaved=t,Et(e,n)}function vs(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ra(e,n)}}function Tl(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?s=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?s=o=t:o=o.next=t}else s=o=t;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function $s(e,t,n,r){var s=e.updateQueue;It=!1;var o=s.firstBaseUpdate,i=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var l=a,c=l.next;l.next=null,i===null?o=c:i.next=c,i=l;var d=e.alternate;d!==null&&(d=d.updateQueue,a=d.lastBaseUpdate,a!==i&&(a===null?d.firstBaseUpdate=c:a.next=c,d.lastBaseUpdate=l))}if(o!==null){var h=s.baseState;i=0,d=c=l=null,a=o;do{var f=a.lane,y=a.eventTime;if((r&f)===f){d!==null&&(d=d.next={eventTime:y,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=e,x=a;switch(f=t,y=n,x.tag){case 1:if(v=x.payload,typeof v=="function"){h=v.call(y,h,f);break e}h=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=x.payload,f=typeof v=="function"?v.call(y,h,f):v,f==null)break e;h=re({},h,f);break e;case 2:It=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,f=s.effects,f===null?s.effects=[a]:f.push(a))}else y={eventTime:y,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},d===null?(c=d=y,l=h):d=d.next=y,i|=f;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;f=a,a=f.next,f.next=null,s.lastBaseUpdate=f,s.shared.pending=null}}while(!0);if(d===null&&(l=h),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=d,t=s.shared.interleaved,t!==null){s=t;do i|=s.lane,s=s.next;while(s!==t)}else o===null&&(s.shared.lanes=0);dn|=i,e.lanes=i,e.memoizedState=h}}function Al(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(k(191,s));s.call(r)}}}var Ur={},gt=Qt(Ur),Ar=Qt(Ur),Fr=Qt(Ur);function rn(e){if(e===Ur)throw Error(k(174));return e}function wa(e,t){switch(K(Fr,t),K(Ar,e),K(gt,Ur),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ri(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ri(t,e)}Q(gt),K(gt,t)}function _n(){Q(gt),Q(Ar),Q(Fr)}function ed(e){rn(Fr.current);var t=rn(gt.current),n=ri(t,e.type);t!==n&&(K(Ar,e),K(gt,n))}function Ca(e){Ar.current===e&&(Q(gt),Q(Ar))}var te=Qt(0);function Vs(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Do=[];function xa(){for(var e=0;e<Do.length;e++)Do[e]._workInProgressVersionPrimary=null;Do.length=0}var ws=Pt.ReactCurrentDispatcher,Ho=Pt.ReactCurrentBatchConfig,un=0,ne=null,ce=null,pe=null,Us=!1,mr=!1,Ir=0,rf=0;function xe(){throw Error(k(321))}function Sa(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ct(e[n],t[n]))return!1;return!0}function ka(e,t,n,r,s,o){if(un=o,ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ws.current=e===null||e.memoizedState===null?lf:cf,e=n(r,s),mr){o=0;do{if(mr=!1,Ir=0,25<=o)throw Error(k(301));o+=1,pe=ce=null,t.updateQueue=null,ws.current=uf,e=n(r,s)}while(mr)}if(ws.current=Ws,t=ce!==null&&ce.next!==null,un=0,pe=ce=ne=null,Us=!1,t)throw Error(k(300));return e}function ba(){var e=Ir!==0;return Ir=0,e}function ht(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pe===null?ne.memoizedState=pe=e:pe=pe.next=e,pe}function tt(){if(ce===null){var e=ne.alternate;e=e!==null?e.memoizedState:null}else e=ce.next;var t=pe===null?ne.memoizedState:pe.next;if(t!==null)pe=t,ce=e;else{if(e===null)throw Error(k(310));ce=e,e={memoizedState:ce.memoizedState,baseState:ce.baseState,baseQueue:ce.baseQueue,queue:ce.queue,next:null},pe===null?ne.memoizedState=pe=e:pe=pe.next=e}return pe}function Or(e,t){return typeof t=="function"?t(e):t}function _o(e){var t=tt(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=ce,s=r.baseQueue,o=n.pending;if(o!==null){if(s!==null){var i=s.next;s.next=o.next,o.next=i}r.baseQueue=s=o,n.pending=null}if(s!==null){o=s.next,r=r.baseState;var a=i=null,l=null,c=o;do{var d=c.lane;if((un&d)===d)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var h={lane:d,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,i=r):l=l.next=h,ne.lanes|=d,dn|=d}c=c.next}while(c!==null&&c!==o);l===null?i=r:l.next=a,ct(r,t.memoizedState)||(Oe=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=l,n.lastRenderedState=r}if(e=n.interleaved,e!==null){s=e;do o=s.lane,ne.lanes|=o,dn|=o,s=s.next;while(s!==e)}else s===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function $o(e){var t=tt(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=n.dispatch,s=n.pending,o=t.memoizedState;if(s!==null){n.pending=null;var i=s=s.next;do o=e(o,i.action),i=i.next;while(i!==s);ct(o,t.memoizedState)||(Oe=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function td(){}function nd(e,t){var n=ne,r=tt(),s=t(),o=!ct(r.memoizedState,s);if(o&&(r.memoizedState=s,Oe=!0),r=r.queue,ja(od.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||pe!==null&&pe.memoizedState.tag&1){if(n.flags|=2048,zr(9,sd.bind(null,n,r,s,t),void 0,null),he===null)throw Error(k(349));un&30||rd(n,t,s)}return s}function rd(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ne.updateQueue,t===null?(t={lastEffect:null,stores:null},ne.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function sd(e,t,n,r){t.value=n,t.getSnapshot=r,id(t)&&ad(e)}function od(e,t,n){return n(function(){id(t)&&ad(e)})}function id(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ct(e,n)}catch{return!0}}function ad(e){var t=Et(e,1);t!==null&&lt(t,e,1,-1)}function Fl(e){var t=ht();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Or,lastRenderedState:e},t.queue=e,e=e.dispatch=af.bind(null,ne,e),[t.memoizedState,e]}function zr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ne.updateQueue,t===null?(t={lastEffect:null,stores:null},ne.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function ld(){return tt().memoizedState}function Cs(e,t,n,r){var s=ht();ne.flags|=e,s.memoizedState=zr(1|t,n,void 0,r===void 0?null:r)}function io(e,t,n,r){var s=tt();r=r===void 0?null:r;var o=void 0;if(ce!==null){var i=ce.memoizedState;if(o=i.destroy,r!==null&&Sa(r,i.deps)){s.memoizedState=zr(t,n,o,r);return}}ne.flags|=e,s.memoizedState=zr(1|t,n,o,r)}function Il(e,t){return Cs(8390656,8,e,t)}function ja(e,t){return io(2048,8,e,t)}function cd(e,t){return io(4,2,e,t)}function ud(e,t){return io(4,4,e,t)}function dd(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function pd(e,t,n){return n=n!=null?n.concat([e]):null,io(4,4,dd.bind(null,t,e),n)}function Na(){}function hd(e,t){var n=tt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Sa(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function fd(e,t){var n=tt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Sa(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function md(e,t,n){return un&21?(ct(n,t)||(n=Cu(),ne.lanes|=n,dn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Oe=!0),e.memoizedState=n)}function sf(e,t){var n=J;J=n!==0&&4>n?n:4,e(!0);var r=Ho.transition;Ho.transition={};try{e(!1),t()}finally{J=n,Ho.transition=r}}function gd(){return tt().memoizedState}function of(e,t,n){var r=Bt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},yd(e))vd(t,n);else if(n=Zu(e,t,n,r),n!==null){var s=Le();lt(n,e,r,s),wd(n,t,r)}}function af(e,t,n){var r=Bt(e),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(yd(e))vd(t,s);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,a=o(i,n);if(s.hasEagerState=!0,s.eagerState=a,ct(a,i)){var l=t.interleaved;l===null?(s.next=s,ya(t)):(s.next=l.next,l.next=s),t.interleaved=s;return}}catch{}finally{}n=Zu(e,t,s,r),n!==null&&(s=Le(),lt(n,e,r,s),wd(n,t,r))}}function yd(e){var t=e.alternate;return e===ne||t!==null&&t===ne}function vd(e,t){mr=Us=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function wd(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ra(e,n)}}var Ws={readContext:et,useCallback:xe,useContext:xe,useEffect:xe,useImperativeHandle:xe,useInsertionEffect:xe,useLayoutEffect:xe,useMemo:xe,useReducer:xe,useRef:xe,useState:xe,useDebugValue:xe,useDeferredValue:xe,useTransition:xe,useMutableSource:xe,useSyncExternalStore:xe,useId:xe,unstable_isNewReconciler:!1},lf={readContext:et,useCallback:function(e,t){return ht().memoizedState=[e,t===void 0?null:t],e},useContext:et,useEffect:Il,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Cs(4194308,4,dd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Cs(4194308,4,e,t)},useInsertionEffect:function(e,t){return Cs(4,2,e,t)},useMemo:function(e,t){var n=ht();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=ht();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=of.bind(null,ne,e),[r.memoizedState,e]},useRef:function(e){var t=ht();return e={current:e},t.memoizedState=e},useState:Fl,useDebugValue:Na,useDeferredValue:function(e){return ht().memoizedState=e},useTransition:function(){var e=Fl(!1),t=e[0];return e=sf.bind(null,e[1]),ht().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ne,s=ht();if(Z){if(n===void 0)throw Error(k(407));n=n()}else{if(n=t(),he===null)throw Error(k(349));un&30||rd(r,t,n)}s.memoizedState=n;var o={value:n,getSnapshot:t};return s.queue=o,Il(od.bind(null,r,o,e),[e]),r.flags|=2048,zr(9,sd.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=ht(),t=he.identifierPrefix;if(Z){var n=bt,r=kt;n=(r&~(1<<32-at(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Ir++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=rf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},cf={readContext:et,useCallback:hd,useContext:et,useEffect:ja,useImperativeHandle:pd,useInsertionEffect:cd,useLayoutEffect:ud,useMemo:fd,useReducer:_o,useRef:ld,useState:function(){return _o(Or)},useDebugValue:Na,useDeferredValue:function(e){var t=tt();return md(t,ce.memoizedState,e)},useTransition:function(){var e=_o(Or)[0],t=tt().memoizedState;return[e,t]},useMutableSource:td,useSyncExternalStore:nd,useId:gd,unstable_isNewReconciler:!1},uf={readContext:et,useCallback:hd,useContext:et,useEffect:ja,useImperativeHandle:pd,useInsertionEffect:cd,useLayoutEffect:ud,useMemo:fd,useReducer:$o,useRef:ld,useState:function(){return $o(Or)},useDebugValue:Na,useDeferredValue:function(e){var t=tt();return ce===null?t.memoizedState=e:md(t,ce.memoizedState,e)},useTransition:function(){var e=$o(Or)[0],t=tt().memoizedState;return[e,t]},useMutableSource:td,useSyncExternalStore:nd,useId:gd,unstable_isNewReconciler:!1};function st(e,t){if(e&&e.defaultProps){t=re({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function bi(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:re({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ao={isMounted:function(e){return(e=e._reactInternals)?fn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Le(),s=Bt(e),o=jt(r,s);o.payload=t,n!=null&&(o.callback=n),t=Ut(e,o,s),t!==null&&(lt(t,e,s,r),vs(t,e,s))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Le(),s=Bt(e),o=jt(r,s);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=Ut(e,o,s),t!==null&&(lt(t,e,s,r),vs(t,e,s))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Le(),r=Bt(e),s=jt(n,r);s.tag=2,t!=null&&(s.callback=t),t=Ut(e,s,r),t!==null&&(lt(t,e,r,n),vs(t,e,r))}};function Ol(e,t,n,r,s,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!Er(n,r)||!Er(s,o):!0}function Cd(e,t,n){var r=!1,s=Gt,o=t.contextType;return typeof o=="object"&&o!==null?o=et(o):(s=Me(t)?ln:be.current,r=t.contextTypes,o=(r=r!=null)?Mn(e,s):Gt),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ao,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=s,e.__reactInternalMemoizedMaskedChildContext=o),t}function zl(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ao.enqueueReplaceState(t,t.state,null)}function ji(e,t,n,r){var s=e.stateNode;s.props=n,s.state=e.memoizedState,s.refs={},va(e);var o=t.contextType;typeof o=="object"&&o!==null?s.context=et(o):(o=Me(t)?ln:be.current,s.context=Mn(e,o)),s.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(bi(e,t,o,n),s.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(t=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),t!==s.state&&ao.enqueueReplaceState(s,s.state,null),$s(e,n,s,r),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308)}function $n(e,t){try{var n="",r=t;do n+=Mp(r),r=r.return;while(r);var s=n}catch(o){s=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:s,digest:null}}function Vo(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ni(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var df=typeof WeakMap=="function"?WeakMap:Map;function xd(e,t,n){n=jt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Js||(Js=!0,zi=r),Ni(e,t)},n}function Sd(e,t,n){n=jt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var s=t.value;n.payload=function(){return r(s)},n.callback=function(){Ni(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Ni(e,t),typeof r!="function"&&(Wt===null?Wt=new Set([this]):Wt.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Ml(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new df;var s=new Set;r.set(t,s)}else s=r.get(t),s===void 0&&(s=new Set,r.set(t,s));s.has(n)||(s.add(n),e=jf.bind(null,e,t,n),t.then(e,e))}function Dl(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Hl(e,t,n,r,s){return e.mode&1?(e.flags|=65536,e.lanes=s,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=jt(-1,1),t.tag=2,Ut(n,t,1))),n.lanes|=1),e)}var pf=Pt.ReactCurrentOwner,Oe=!1;function Ne(e,t,n,r){t.child=e===null?Yu(t,null,n,r):Hn(t,e.child,n,r)}function _l(e,t,n,r,s){n=n.render;var o=t.ref;return In(t,s),r=ka(e,t,n,r,o,s),n=ba(),e!==null&&!Oe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,Rt(e,t,s)):(Z&&n&&da(t),t.flags|=1,Ne(e,t,r,s),t.child)}function $l(e,t,n,r,s){if(e===null){var o=n.type;return typeof o=="function"&&!Ia(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,kd(e,t,o,r,s)):(e=bs(n.type,null,r,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&s)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:Er,n(i,r)&&e.ref===t.ref)return Rt(e,t,s)}return t.flags|=1,e=Jt(o,r),e.ref=t.ref,e.return=t,t.child=e}function kd(e,t,n,r,s){if(e!==null){var o=e.memoizedProps;if(Er(o,r)&&e.ref===t.ref)if(Oe=!1,t.pendingProps=r=o,(e.lanes&s)!==0)e.flags&131072&&(Oe=!0);else return t.lanes=e.lanes,Rt(e,t,s)}return Li(e,t,n,r,s)}function bd(e,t,n){var r=t.pendingProps,s=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},K(Rn,He),He|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,K(Rn,He),He|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,K(Rn,He),He|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,K(Rn,He),He|=r;return Ne(e,t,s,n),t.child}function jd(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Li(e,t,n,r,s){var o=Me(n)?ln:be.current;return o=Mn(t,o),In(t,s),n=ka(e,t,n,r,o,s),r=ba(),e!==null&&!Oe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,Rt(e,t,s)):(Z&&r&&da(t),t.flags|=1,Ne(e,t,n,s),t.child)}function Vl(e,t,n,r,s){if(Me(n)){var o=!0;zs(t)}else o=!1;if(In(t,s),t.stateNode===null)xs(e,t),Cd(t,n,r),ji(t,n,r,s),r=!0;else if(e===null){var i=t.stateNode,a=t.memoizedProps;i.props=a;var l=i.context,c=n.contextType;typeof c=="object"&&c!==null?c=et(c):(c=Me(n)?ln:be.current,c=Mn(t,c));var d=n.getDerivedStateFromProps,h=typeof d=="function"||typeof i.getSnapshotBeforeUpdate=="function";h||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(a!==r||l!==c)&&zl(t,i,r,c),It=!1;var f=t.memoizedState;i.state=f,$s(t,r,i,s),l=t.memoizedState,a!==r||f!==l||ze.current||It?(typeof d=="function"&&(bi(t,n,d,r),l=t.memoizedState),(a=It||Ol(t,n,a,r,f,l,c))?(h||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),i.props=r,i.state=l,i.context=c,r=a):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,qu(e,t),a=t.memoizedProps,c=t.type===t.elementType?a:st(t.type,a),i.props=c,h=t.pendingProps,f=i.context,l=n.contextType,typeof l=="object"&&l!==null?l=et(l):(l=Me(n)?ln:be.current,l=Mn(t,l));var y=n.getDerivedStateFromProps;(d=typeof y=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(a!==h||f!==l)&&zl(t,i,r,l),It=!1,f=t.memoizedState,i.state=f,$s(t,r,i,s);var v=t.memoizedState;a!==h||f!==v||ze.current||It?(typeof y=="function"&&(bi(t,n,y,r),v=t.memoizedState),(c=It||Ol(t,n,c,r,f,v,l)||!1)?(d||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,v,l),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,v,l)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=v),i.props=r,i.state=v,i.context=l,r=c):(typeof i.componentDidUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return Ei(e,t,n,r,o,s)}function Ei(e,t,n,r,s,o){jd(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return s&&Ll(t,n,!1),Rt(e,t,o);r=t.stateNode,pf.current=t;var a=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Hn(t,e.child,null,o),t.child=Hn(t,null,a,o)):Ne(e,t,a,o),t.memoizedState=r.state,s&&Ll(t,n,!0),t.child}function Nd(e){var t=e.stateNode;t.pendingContext?Nl(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Nl(e,t.context,!1),wa(e,t.containerInfo)}function Ul(e,t,n,r,s){return Dn(),ha(s),t.flags|=256,Ne(e,t,n,r),t.child}var Ri={dehydrated:null,treeContext:null,retryLane:0};function Pi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ld(e,t,n){var r=t.pendingProps,s=te.current,o=!1,i=(t.flags&128)!==0,a;if((a=i)||(a=e!==null&&e.memoizedState===null?!1:(s&2)!==0),a?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(s|=1),K(te,s&1),e===null)return Si(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(i=r.children,e=r.fallback,o?(r=t.mode,o=t.child,i={mode:"hidden",children:i},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=i):o=uo(i,r,0,null),e=on(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Pi(n),t.memoizedState=Ri,e):La(t,i));if(s=e.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return hf(e,t,i,r,a,s,n);if(o){o=r.fallback,i=t.mode,s=e.child,a=s.sibling;var l={mode:"hidden",children:r.children};return!(i&1)&&t.child!==s?(r=t.child,r.childLanes=0,r.pendingProps=l,t.deletions=null):(r=Jt(s,l),r.subtreeFlags=s.subtreeFlags&14680064),a!==null?o=Jt(a,o):(o=on(o,i,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,i=e.child.memoizedState,i=i===null?Pi(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},o.memoizedState=i,o.childLanes=e.childLanes&~n,t.memoizedState=Ri,r}return o=e.child,e=o.sibling,r=Jt(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function La(e,t){return t=uo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function ss(e,t,n,r){return r!==null&&ha(r),Hn(t,e.child,null,n),e=La(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function hf(e,t,n,r,s,o,i){if(n)return t.flags&256?(t.flags&=-257,r=Vo(Error(k(422))),ss(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,s=t.mode,r=uo({mode:"visible",children:r.children},s,0,null),o=on(o,s,i,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&Hn(t,e.child,null,i),t.child.memoizedState=Pi(i),t.memoizedState=Ri,o);if(!(t.mode&1))return ss(e,t,i,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var a=r.dgst;return r=a,o=Error(k(419)),r=Vo(o,r,void 0),ss(e,t,i,r)}if(a=(i&e.childLanes)!==0,Oe||a){if(r=he,r!==null){switch(i&-i){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|i)?0:s,s!==0&&s!==o.retryLane&&(o.retryLane=s,Et(e,s),lt(r,e,s,-1))}return Fa(),r=Vo(Error(k(421))),ss(e,t,i,r)}return s.data==="$?"?(t.flags|=128,t.child=e.child,t=Nf.bind(null,e),s._reactRetry=t,null):(e=o.treeContext,$e=Vt(s.nextSibling),Ve=t,Z=!0,it=null,e!==null&&(Qe[Ye++]=kt,Qe[Ye++]=bt,Qe[Ye++]=cn,kt=e.id,bt=e.overflow,cn=t),t=La(t,r.children),t.flags|=4096,t)}function Wl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ki(e.return,t,n)}function Uo(e,t,n,r,s){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=s)}function Ed(e,t,n){var r=t.pendingProps,s=r.revealOrder,o=r.tail;if(Ne(e,t,r.children,n),r=te.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Wl(e,n,t);else if(e.tag===19)Wl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(K(te,r),!(t.mode&1))t.memoizedState=null;else switch(s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&Vs(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Uo(t,!1,s,n,o);break;case"backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&Vs(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Uo(t,!0,n,null,o);break;case"together":Uo(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function xs(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Rt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),dn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(k(153));if(t.child!==null){for(e=t.child,n=Jt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Jt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ff(e,t,n){switch(t.tag){case 3:Nd(t),Dn();break;case 5:ed(t);break;case 1:Me(t.type)&&zs(t);break;case 4:wa(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,s=t.memoizedProps.value;K(Hs,r._currentValue),r._currentValue=s;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(K(te,te.current&1),t.flags|=128,null):n&t.child.childLanes?Ld(e,t,n):(K(te,te.current&1),e=Rt(e,t,n),e!==null?e.sibling:null);K(te,te.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Ed(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),K(te,te.current),r)break;return null;case 22:case 23:return t.lanes=0,bd(e,t,n)}return Rt(e,t,n)}var Rd,Ti,Pd,Td;Rd=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ti=function(){};Pd=function(e,t,n,r){var s=e.memoizedProps;if(s!==r){e=t.stateNode,rn(gt.current);var o=null;switch(n){case"input":s=qo(e,s),r=qo(e,r),o=[];break;case"select":s=re({},s,{value:void 0}),r=re({},r,{value:void 0}),o=[];break;case"textarea":s=ni(e,s),r=ni(e,r),o=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Is)}si(n,r);var i;n=null;for(c in s)if(!r.hasOwnProperty(c)&&s.hasOwnProperty(c)&&s[c]!=null)if(c==="style"){var a=s[c];for(i in a)a.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(xr.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in r){var l=r[c];if(a=s!=null?s[c]:void 0,r.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(i in a)!a.hasOwnProperty(i)||l&&l.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in l)l.hasOwnProperty(i)&&a[i]!==l[i]&&(n||(n={}),n[i]=l[i])}else n||(o||(o=[]),o.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(o=o||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(o=o||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(xr.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&X("scroll",e),o||a===l||(o=[])):(o=o||[]).push(c,l))}n&&(o=o||[]).push("style",n);var c=o;(t.updateQueue=c)&&(t.flags|=4)}};Td=function(e,t,n,r){n!==r&&(t.flags|=4)};function nr(e,t){if(!Z)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Se(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function mf(e,t,n){var r=t.pendingProps;switch(pa(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Se(t),null;case 1:return Me(t.type)&&Os(),Se(t),null;case 3:return r=t.stateNode,_n(),Q(ze),Q(be),xa(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(ns(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,it!==null&&(Hi(it),it=null))),Ti(e,t),Se(t),null;case 5:Ca(t);var s=rn(Fr.current);if(n=t.type,e!==null&&t.stateNode!=null)Pd(e,t,n,r,s),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(k(166));return Se(t),null}if(e=rn(gt.current),ns(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[ft]=t,r[Tr]=o,e=(t.mode&1)!==0,n){case"dialog":X("cancel",r),X("close",r);break;case"iframe":case"object":case"embed":X("load",r);break;case"video":case"audio":for(s=0;s<lr.length;s++)X(lr[s],r);break;case"source":X("error",r);break;case"img":case"image":case"link":X("error",r),X("load",r);break;case"details":X("toggle",r);break;case"input":qa(r,o),X("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},X("invalid",r);break;case"textarea":tl(r,o),X("invalid",r)}si(n,o),s=null;for(var i in o)if(o.hasOwnProperty(i)){var a=o[i];i==="children"?typeof a=="string"?r.textContent!==a&&(o.suppressHydrationWarning!==!0&&ts(r.textContent,a,e),s=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&ts(r.textContent,a,e),s=["children",""+a]):xr.hasOwnProperty(i)&&a!=null&&i==="onScroll"&&X("scroll",r)}switch(n){case"input":Kr(r),el(r,o,!0);break;case"textarea":Kr(r),nl(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Is)}r=s,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=s.nodeType===9?s:s.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ou(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[ft]=t,e[Tr]=r,Rd(e,t,!1,!1),t.stateNode=e;e:{switch(i=oi(n,r),n){case"dialog":X("cancel",e),X("close",e),s=r;break;case"iframe":case"object":case"embed":X("load",e),s=r;break;case"video":case"audio":for(s=0;s<lr.length;s++)X(lr[s],e);s=r;break;case"source":X("error",e),s=r;break;case"img":case"image":case"link":X("error",e),X("load",e),s=r;break;case"details":X("toggle",e),s=r;break;case"input":qa(e,r),s=qo(e,r),X("invalid",e);break;case"option":s=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},s=re({},r,{value:void 0}),X("invalid",e);break;case"textarea":tl(e,r),s=ni(e,r),X("invalid",e);break;default:s=r}si(n,s),a=s;for(o in a)if(a.hasOwnProperty(o)){var l=a[o];o==="style"?lu(e,l):o==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&iu(e,l)):o==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Sr(e,l):typeof l=="number"&&Sr(e,""+l):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(xr.hasOwnProperty(o)?l!=null&&o==="onScroll"&&X("scroll",e):l!=null&&Yi(e,o,l,i))}switch(n){case"input":Kr(e),el(e,r,!1);break;case"textarea":Kr(e),nl(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Kt(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?Pn(e,!!r.multiple,o,!1):r.defaultValue!=null&&Pn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(e.onclick=Is)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Se(t),null;case 6:if(e&&t.stateNode!=null)Td(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(k(166));if(n=rn(Fr.current),rn(gt.current),ns(t)){if(r=t.stateNode,n=t.memoizedProps,r[ft]=t,(o=r.nodeValue!==n)&&(e=Ve,e!==null))switch(e.tag){case 3:ts(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ts(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[ft]=t,t.stateNode=r}return Se(t),null;case 13:if(Q(te),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Z&&$e!==null&&t.mode&1&&!(t.flags&128))Xu(),Dn(),t.flags|=98560,o=!1;else if(o=ns(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(k(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(k(317));o[ft]=t}else Dn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Se(t),o=!1}else it!==null&&(Hi(it),it=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||te.current&1?ue===0&&(ue=3):Fa())),t.updateQueue!==null&&(t.flags|=4),Se(t),null);case 4:return _n(),Ti(e,t),e===null&&Rr(t.stateNode.containerInfo),Se(t),null;case 10:return ga(t.type._context),Se(t),null;case 17:return Me(t.type)&&Os(),Se(t),null;case 19:if(Q(te),o=t.memoizedState,o===null)return Se(t),null;if(r=(t.flags&128)!==0,i=o.rendering,i===null)if(r)nr(o,!1);else{if(ue!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=Vs(e),i!==null){for(t.flags|=128,nr(o,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,i=o.alternate,i===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,o.type=i.type,e=i.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return K(te,te.current&1|2),t.child}e=e.sibling}o.tail!==null&&ae()>Vn&&(t.flags|=128,r=!0,nr(o,!1),t.lanes=4194304)}else{if(!r)if(e=Vs(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),nr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!i.alternate&&!Z)return Se(t),null}else 2*ae()-o.renderingStartTime>Vn&&n!==1073741824&&(t.flags|=128,r=!0,nr(o,!1),t.lanes=4194304);o.isBackwards?(i.sibling=t.child,t.child=i):(n=o.last,n!==null?n.sibling=i:t.child=i,o.last=i)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=ae(),t.sibling=null,n=te.current,K(te,r?n&1|2:n&1),t):(Se(t),null);case 22:case 23:return Aa(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?He&1073741824&&(Se(t),t.subtreeFlags&6&&(t.flags|=8192)):Se(t),null;case 24:return null;case 25:return null}throw Error(k(156,t.tag))}function gf(e,t){switch(pa(t),t.tag){case 1:return Me(t.type)&&Os(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return _n(),Q(ze),Q(be),xa(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Ca(t),null;case 13:if(Q(te),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(k(340));Dn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Q(te),null;case 4:return _n(),null;case 10:return ga(t.type._context),null;case 22:case 23:return Aa(),null;case 24:return null;default:return null}}var os=!1,ke=!1,yf=typeof WeakSet=="function"?WeakSet:Set,E=null;function En(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){oe(e,t,r)}else n.current=null}function Ai(e,t,n){try{n()}catch(r){oe(e,t,r)}}var Bl=!1;function vf(e,t){if(mi=Ts,e=zu(),ua(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var i=0,a=-1,l=-1,c=0,d=0,h=e,f=null;t:for(;;){for(var y;h!==n||s!==0&&h.nodeType!==3||(a=i+s),h!==o||r!==0&&h.nodeType!==3||(l=i+r),h.nodeType===3&&(i+=h.nodeValue.length),(y=h.firstChild)!==null;)f=h,h=y;for(;;){if(h===e)break t;if(f===n&&++c===s&&(a=i),f===o&&++d===r&&(l=i),(y=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=y}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(gi={focusedElem:e,selectionRange:n},Ts=!1,E=t;E!==null;)if(t=E,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,E=e;else for(;E!==null;){t=E;try{var v=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var x=v.memoizedProps,F=v.memoizedState,g=t.stateNode,p=g.getSnapshotBeforeUpdate(t.elementType===t.type?x:st(t.type,x),F);g.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(k(163))}}catch(C){oe(t,t.return,C)}if(e=t.sibling,e!==null){e.return=t.return,E=e;break}E=t.return}return v=Bl,Bl=!1,v}function gr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&e)===e){var o=s.destroy;s.destroy=void 0,o!==void 0&&Ai(t,n,o)}s=s.next}while(s!==r)}}function lo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Fi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Ad(e){var t=e.alternate;t!==null&&(e.alternate=null,Ad(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[ft],delete t[Tr],delete t[wi],delete t[qh],delete t[ef])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Fd(e){return e.tag===5||e.tag===3||e.tag===4}function Jl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Fd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ii(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Is));else if(r!==4&&(e=e.child,e!==null))for(Ii(e,t,n),e=e.sibling;e!==null;)Ii(e,t,n),e=e.sibling}function Oi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Oi(e,t,n),e=e.sibling;e!==null;)Oi(e,t,n),e=e.sibling}var ve=null,ot=!1;function Tt(e,t,n){for(n=n.child;n!==null;)Id(e,t,n),n=n.sibling}function Id(e,t,n){if(mt&&typeof mt.onCommitFiberUnmount=="function")try{mt.onCommitFiberUnmount(eo,n)}catch{}switch(n.tag){case 5:ke||En(n,t);case 6:var r=ve,s=ot;ve=null,Tt(e,t,n),ve=r,ot=s,ve!==null&&(ot?(e=ve,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ve.removeChild(n.stateNode));break;case 18:ve!==null&&(ot?(e=ve,n=n.stateNode,e.nodeType===8?zo(e.parentNode,n):e.nodeType===1&&zo(e,n),Nr(e)):zo(ve,n.stateNode));break;case 4:r=ve,s=ot,ve=n.stateNode.containerInfo,ot=!0,Tt(e,t,n),ve=r,ot=s;break;case 0:case 11:case 14:case 15:if(!ke&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var o=s,i=o.destroy;o=o.tag,i!==void 0&&(o&2||o&4)&&Ai(n,t,i),s=s.next}while(s!==r)}Tt(e,t,n);break;case 1:if(!ke&&(En(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){oe(n,t,a)}Tt(e,t,n);break;case 21:Tt(e,t,n);break;case 22:n.mode&1?(ke=(r=ke)||n.memoizedState!==null,Tt(e,t,n),ke=r):Tt(e,t,n);break;default:Tt(e,t,n)}}function Kl(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new yf),t.forEach(function(r){var s=Lf.bind(null,e,r);n.has(r)||(n.add(r),r.then(s,s))})}}function rt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var o=e,i=t,a=i;e:for(;a!==null;){switch(a.tag){case 5:ve=a.stateNode,ot=!1;break e;case 3:ve=a.stateNode.containerInfo,ot=!0;break e;case 4:ve=a.stateNode.containerInfo,ot=!0;break e}a=a.return}if(ve===null)throw Error(k(160));Id(o,i,s),ve=null,ot=!1;var l=s.alternate;l!==null&&(l.return=null),s.return=null}catch(c){oe(s,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Od(t,e),t=t.sibling}function Od(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(rt(t,e),ut(e),r&4){try{gr(3,e,e.return),lo(3,e)}catch(x){oe(e,e.return,x)}try{gr(5,e,e.return)}catch(x){oe(e,e.return,x)}}break;case 1:rt(t,e),ut(e),r&512&&n!==null&&En(n,n.return);break;case 5:if(rt(t,e),ut(e),r&512&&n!==null&&En(n,n.return),e.flags&32){var s=e.stateNode;try{Sr(s,"")}catch(x){oe(e,e.return,x)}}if(r&4&&(s=e.stateNode,s!=null)){var o=e.memoizedProps,i=n!==null?n.memoizedProps:o,a=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&ru(s,o),oi(a,i);var c=oi(a,o);for(i=0;i<l.length;i+=2){var d=l[i],h=l[i+1];d==="style"?lu(s,h):d==="dangerouslySetInnerHTML"?iu(s,h):d==="children"?Sr(s,h):Yi(s,d,h,c)}switch(a){case"input":ei(s,o);break;case"textarea":su(s,o);break;case"select":var f=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!o.multiple;var y=o.value;y!=null?Pn(s,!!o.multiple,y,!1):f!==!!o.multiple&&(o.defaultValue!=null?Pn(s,!!o.multiple,o.defaultValue,!0):Pn(s,!!o.multiple,o.multiple?[]:"",!1))}s[Tr]=o}catch(x){oe(e,e.return,x)}}break;case 6:if(rt(t,e),ut(e),r&4){if(e.stateNode===null)throw Error(k(162));s=e.stateNode,o=e.memoizedProps;try{s.nodeValue=o}catch(x){oe(e,e.return,x)}}break;case 3:if(rt(t,e),ut(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Nr(t.containerInfo)}catch(x){oe(e,e.return,x)}break;case 4:rt(t,e),ut(e);break;case 13:rt(t,e),ut(e),s=e.child,s.flags&8192&&(o=s.memoizedState!==null,s.stateNode.isHidden=o,!o||s.alternate!==null&&s.alternate.memoizedState!==null||(Pa=ae())),r&4&&Kl(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(ke=(c=ke)||d,rt(t,e),ke=c):rt(t,e),ut(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!d&&e.mode&1)for(E=e,d=e.child;d!==null;){for(h=E=d;E!==null;){switch(f=E,y=f.child,f.tag){case 0:case 11:case 14:case 15:gr(4,f,f.return);break;case 1:En(f,f.return);var v=f.stateNode;if(typeof v.componentWillUnmount=="function"){r=f,n=f.return;try{t=r,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()}catch(x){oe(r,n,x)}}break;case 5:En(f,f.return);break;case 22:if(f.memoizedState!==null){Xl(h);continue}}y!==null?(y.return=f,E=y):Xl(h)}d=d.sibling}e:for(d=null,h=e;;){if(h.tag===5){if(d===null){d=h;try{s=h.stateNode,c?(o=s.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=h.stateNode,l=h.memoizedProps.style,i=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=au("display",i))}catch(x){oe(e,e.return,x)}}}else if(h.tag===6){if(d===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(x){oe(e,e.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;d===h&&(d=null),h=h.return}d===h&&(d=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:rt(t,e),ut(e),r&4&&Kl(e);break;case 21:break;default:rt(t,e),ut(e)}}function ut(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Fd(n)){var r=n;break e}n=n.return}throw Error(k(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(Sr(s,""),r.flags&=-33);var o=Jl(e);Oi(e,o,s);break;case 3:case 4:var i=r.stateNode.containerInfo,a=Jl(e);Ii(e,a,i);break;default:throw Error(k(161))}}catch(l){oe(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function wf(e,t,n){E=e,zd(e)}function zd(e,t,n){for(var r=(e.mode&1)!==0;E!==null;){var s=E,o=s.child;if(s.tag===22&&r){var i=s.memoizedState!==null||os;if(!i){var a=s.alternate,l=a!==null&&a.memoizedState!==null||ke;a=os;var c=ke;if(os=i,(ke=l)&&!c)for(E=s;E!==null;)i=E,l=i.child,i.tag===22&&i.memoizedState!==null?Ql(s):l!==null?(l.return=i,E=l):Ql(s);for(;o!==null;)E=o,zd(o),o=o.sibling;E=s,os=a,ke=c}Gl(e)}else s.subtreeFlags&8772&&o!==null?(o.return=s,E=o):Gl(e)}}function Gl(e){for(;E!==null;){var t=E;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ke||lo(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ke)if(n===null)r.componentDidMount();else{var s=t.elementType===t.type?n.memoizedProps:st(t.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Al(t,o,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Al(t,i,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var d=c.memoizedState;if(d!==null){var h=d.dehydrated;h!==null&&Nr(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(k(163))}ke||t.flags&512&&Fi(t)}catch(f){oe(t,t.return,f)}}if(t===e){E=null;break}if(n=t.sibling,n!==null){n.return=t.return,E=n;break}E=t.return}}function Xl(e){for(;E!==null;){var t=E;if(t===e){E=null;break}var n=t.sibling;if(n!==null){n.return=t.return,E=n;break}E=t.return}}function Ql(e){for(;E!==null;){var t=E;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{lo(4,t)}catch(l){oe(t,n,l)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var s=t.return;try{r.componentDidMount()}catch(l){oe(t,s,l)}}var o=t.return;try{Fi(t)}catch(l){oe(t,o,l)}break;case 5:var i=t.return;try{Fi(t)}catch(l){oe(t,i,l)}}}catch(l){oe(t,t.return,l)}if(t===e){E=null;break}var a=t.sibling;if(a!==null){a.return=t.return,E=a;break}E=t.return}}var Cf=Math.ceil,Bs=Pt.ReactCurrentDispatcher,Ea=Pt.ReactCurrentOwner,qe=Pt.ReactCurrentBatchConfig,$=0,he=null,le=null,we=0,He=0,Rn=Qt(0),ue=0,Mr=null,dn=0,co=0,Ra=0,yr=null,Ie=null,Pa=0,Vn=1/0,xt=null,Js=!1,zi=null,Wt=null,is=!1,Dt=null,Ks=0,vr=0,Mi=null,Ss=-1,ks=0;function Le(){return $&6?ae():Ss!==-1?Ss:Ss=ae()}function Bt(e){return e.mode&1?$&2&&we!==0?we&-we:nf.transition!==null?(ks===0&&(ks=Cu()),ks):(e=J,e!==0||(e=window.event,e=e===void 0?16:Lu(e.type)),e):1}function lt(e,t,n,r){if(50<vr)throw vr=0,Mi=null,Error(k(185));_r(e,n,r),(!($&2)||e!==he)&&(e===he&&(!($&2)&&(co|=n),ue===4&&zt(e,we)),De(e,r),n===1&&$===0&&!(t.mode&1)&&(Vn=ae()+500,oo&&Yt()))}function De(e,t){var n=e.callbackNode;nh(e,t);var r=Ps(e,e===he?we:0);if(r===0)n!==null&&ol(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ol(n),t===1)e.tag===0?tf(Yl.bind(null,e)):Ju(Yl.bind(null,e)),Yh(function(){!($&6)&&Yt()}),n=null;else{switch(xu(r)){case 1:n=na;break;case 4:n=vu;break;case 16:n=Rs;break;case 536870912:n=wu;break;default:n=Rs}n=Wd(n,Md.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Md(e,t){if(Ss=-1,ks=0,$&6)throw Error(k(327));var n=e.callbackNode;if(On()&&e.callbackNode!==n)return null;var r=Ps(e,e===he?we:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Gs(e,r);else{t=r;var s=$;$|=2;var o=Hd();(he!==e||we!==t)&&(xt=null,Vn=ae()+500,sn(e,t));do try{kf();break}catch(a){Dd(e,a)}while(!0);ma(),Bs.current=o,$=s,le!==null?t=0:(he=null,we=0,t=ue)}if(t!==0){if(t===2&&(s=ui(e),s!==0&&(r=s,t=Di(e,s))),t===1)throw n=Mr,sn(e,0),zt(e,r),De(e,ae()),n;if(t===6)zt(e,r);else{if(s=e.current.alternate,!(r&30)&&!xf(s)&&(t=Gs(e,r),t===2&&(o=ui(e),o!==0&&(r=o,t=Di(e,o))),t===1))throw n=Mr,sn(e,0),zt(e,r),De(e,ae()),n;switch(e.finishedWork=s,e.finishedLanes=r,t){case 0:case 1:throw Error(k(345));case 2:en(e,Ie,xt);break;case 3:if(zt(e,r),(r&130023424)===r&&(t=Pa+500-ae(),10<t)){if(Ps(e,0)!==0)break;if(s=e.suspendedLanes,(s&r)!==r){Le(),e.pingedLanes|=e.suspendedLanes&s;break}e.timeoutHandle=vi(en.bind(null,e,Ie,xt),t);break}en(e,Ie,xt);break;case 4:if(zt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,s=-1;0<r;){var i=31-at(r);o=1<<i,i=t[i],i>s&&(s=i),r&=~o}if(r=s,r=ae()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Cf(r/1960))-r,10<r){e.timeoutHandle=vi(en.bind(null,e,Ie,xt),r);break}en(e,Ie,xt);break;case 5:en(e,Ie,xt);break;default:throw Error(k(329))}}}return De(e,ae()),e.callbackNode===n?Md.bind(null,e):null}function Di(e,t){var n=yr;return e.current.memoizedState.isDehydrated&&(sn(e,t).flags|=256),e=Gs(e,t),e!==2&&(t=Ie,Ie=n,t!==null&&Hi(t)),e}function Hi(e){Ie===null?Ie=e:Ie.push.apply(Ie,e)}function xf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],o=s.getSnapshot;s=s.value;try{if(!ct(o(),s))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function zt(e,t){for(t&=~Ra,t&=~co,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-at(t),r=1<<n;e[n]=-1,t&=~r}}function Yl(e){if($&6)throw Error(k(327));On();var t=Ps(e,0);if(!(t&1))return De(e,ae()),null;var n=Gs(e,t);if(e.tag!==0&&n===2){var r=ui(e);r!==0&&(t=r,n=Di(e,r))}if(n===1)throw n=Mr,sn(e,0),zt(e,t),De(e,ae()),n;if(n===6)throw Error(k(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,en(e,Ie,xt),De(e,ae()),null}function Ta(e,t){var n=$;$|=1;try{return e(t)}finally{$=n,$===0&&(Vn=ae()+500,oo&&Yt())}}function pn(e){Dt!==null&&Dt.tag===0&&!($&6)&&On();var t=$;$|=1;var n=qe.transition,r=J;try{if(qe.transition=null,J=1,e)return e()}finally{J=r,qe.transition=n,$=t,!($&6)&&Yt()}}function Aa(){He=Rn.current,Q(Rn)}function sn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Qh(n)),le!==null)for(n=le.return;n!==null;){var r=n;switch(pa(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Os();break;case 3:_n(),Q(ze),Q(be),xa();break;case 5:Ca(r);break;case 4:_n();break;case 13:Q(te);break;case 19:Q(te);break;case 10:ga(r.type._context);break;case 22:case 23:Aa()}n=n.return}if(he=e,le=e=Jt(e.current,null),we=He=t,ue=0,Mr=null,Ra=co=dn=0,Ie=yr=null,nn!==null){for(t=0;t<nn.length;t++)if(n=nn[t],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,o=n.pending;if(o!==null){var i=o.next;o.next=s,r.next=i}n.pending=r}nn=null}return e}function Dd(e,t){do{var n=le;try{if(ma(),ws.current=Ws,Us){for(var r=ne.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Us=!1}if(un=0,pe=ce=ne=null,mr=!1,Ir=0,Ea.current=null,n===null||n.return===null){ue=1,Mr=t,le=null;break}e:{var o=e,i=n.return,a=n,l=t;if(t=we,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,d=a,h=d.tag;if(!(d.mode&1)&&(h===0||h===11||h===15)){var f=d.alternate;f?(d.updateQueue=f.updateQueue,d.memoizedState=f.memoizedState,d.lanes=f.lanes):(d.updateQueue=null,d.memoizedState=null)}var y=Dl(i);if(y!==null){y.flags&=-257,Hl(y,i,a,o,t),y.mode&1&&Ml(o,c,t),t=y,l=c;var v=t.updateQueue;if(v===null){var x=new Set;x.add(l),t.updateQueue=x}else v.add(l);break e}else{if(!(t&1)){Ml(o,c,t),Fa();break e}l=Error(k(426))}}else if(Z&&a.mode&1){var F=Dl(i);if(F!==null){!(F.flags&65536)&&(F.flags|=256),Hl(F,i,a,o,t),ha($n(l,a));break e}}o=l=$n(l,a),ue!==4&&(ue=2),yr===null?yr=[o]:yr.push(o),o=i;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var g=xd(o,l,t);Tl(o,g);break e;case 1:a=l;var p=o.type,m=o.stateNode;if(!(o.flags&128)&&(typeof p.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Wt===null||!Wt.has(m)))){o.flags|=65536,t&=-t,o.lanes|=t;var C=Sd(o,a,t);Tl(o,C);break e}}o=o.return}while(o!==null)}$d(n)}catch(S){t=S,le===n&&n!==null&&(le=n=n.return);continue}break}while(!0)}function Hd(){var e=Bs.current;return Bs.current=Ws,e===null?Ws:e}function Fa(){(ue===0||ue===3||ue===2)&&(ue=4),he===null||!(dn&268435455)&&!(co&268435455)||zt(he,we)}function Gs(e,t){var n=$;$|=2;var r=Hd();(he!==e||we!==t)&&(xt=null,sn(e,t));do try{Sf();break}catch(s){Dd(e,s)}while(!0);if(ma(),$=n,Bs.current=r,le!==null)throw Error(k(261));return he=null,we=0,ue}function Sf(){for(;le!==null;)_d(le)}function kf(){for(;le!==null&&!Kp();)_d(le)}function _d(e){var t=Ud(e.alternate,e,He);e.memoizedProps=e.pendingProps,t===null?$d(e):le=t,Ea.current=null}function $d(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=gf(n,t),n!==null){n.flags&=32767,le=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ue=6,le=null;return}}else if(n=mf(n,t,He),n!==null){le=n;return}if(t=t.sibling,t!==null){le=t;return}le=t=e}while(t!==null);ue===0&&(ue=5)}function en(e,t,n){var r=J,s=qe.transition;try{qe.transition=null,J=1,bf(e,t,n,r)}finally{qe.transition=s,J=r}return null}function bf(e,t,n,r){do On();while(Dt!==null);if($&6)throw Error(k(327));n=e.finishedWork;var s=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(k(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(rh(e,o),e===he&&(le=he=null,we=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||is||(is=!0,Wd(Rs,function(){return On(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=qe.transition,qe.transition=null;var i=J;J=1;var a=$;$|=4,Ea.current=null,vf(e,n),Od(n,e),Uh(gi),Ts=!!mi,gi=mi=null,e.current=n,wf(n),Gp(),$=a,J=i,qe.transition=o}else e.current=n;if(is&&(is=!1,Dt=e,Ks=s),o=e.pendingLanes,o===0&&(Wt=null),Yp(n.stateNode),De(e,ae()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)s=t[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(Js)throw Js=!1,e=zi,zi=null,e;return Ks&1&&e.tag!==0&&On(),o=e.pendingLanes,o&1?e===Mi?vr++:(vr=0,Mi=e):vr=0,Yt(),null}function On(){if(Dt!==null){var e=xu(Ks),t=qe.transition,n=J;try{if(qe.transition=null,J=16>e?16:e,Dt===null)var r=!1;else{if(e=Dt,Dt=null,Ks=0,$&6)throw Error(k(331));var s=$;for($|=4,E=e.current;E!==null;){var o=E,i=o.child;if(E.flags&16){var a=o.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(E=c;E!==null;){var d=E;switch(d.tag){case 0:case 11:case 15:gr(8,d,o)}var h=d.child;if(h!==null)h.return=d,E=h;else for(;E!==null;){d=E;var f=d.sibling,y=d.return;if(Ad(d),d===c){E=null;break}if(f!==null){f.return=y,E=f;break}E=y}}}var v=o.alternate;if(v!==null){var x=v.child;if(x!==null){v.child=null;do{var F=x.sibling;x.sibling=null,x=F}while(x!==null)}}E=o}}if(o.subtreeFlags&2064&&i!==null)i.return=o,E=i;else e:for(;E!==null;){if(o=E,o.flags&2048)switch(o.tag){case 0:case 11:case 15:gr(9,o,o.return)}var g=o.sibling;if(g!==null){g.return=o.return,E=g;break e}E=o.return}}var p=e.current;for(E=p;E!==null;){i=E;var m=i.child;if(i.subtreeFlags&2064&&m!==null)m.return=i,E=m;else e:for(i=p;E!==null;){if(a=E,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:lo(9,a)}}catch(S){oe(a,a.return,S)}if(a===i){E=null;break e}var C=a.sibling;if(C!==null){C.return=a.return,E=C;break e}E=a.return}}if($=s,Yt(),mt&&typeof mt.onPostCommitFiberRoot=="function")try{mt.onPostCommitFiberRoot(eo,e)}catch{}r=!0}return r}finally{J=n,qe.transition=t}}return!1}function Zl(e,t,n){t=$n(n,t),t=xd(e,t,1),e=Ut(e,t,1),t=Le(),e!==null&&(_r(e,1,t),De(e,t))}function oe(e,t,n){if(e.tag===3)Zl(e,e,n);else for(;t!==null;){if(t.tag===3){Zl(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Wt===null||!Wt.has(r))){e=$n(n,e),e=Sd(t,e,1),t=Ut(t,e,1),e=Le(),t!==null&&(_r(t,1,e),De(t,e));break}}t=t.return}}function jf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Le(),e.pingedLanes|=e.suspendedLanes&n,he===e&&(we&n)===n&&(ue===4||ue===3&&(we&130023424)===we&&500>ae()-Pa?sn(e,0):Ra|=n),De(e,t)}function Vd(e,t){t===0&&(e.mode&1?(t=Qr,Qr<<=1,!(Qr&130023424)&&(Qr=4194304)):t=1);var n=Le();e=Et(e,t),e!==null&&(_r(e,t,n),De(e,n))}function Nf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Vd(e,n)}function Lf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(k(314))}r!==null&&r.delete(t),Vd(e,n)}var Ud;Ud=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||ze.current)Oe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Oe=!1,ff(e,t,n);Oe=!!(e.flags&131072)}else Oe=!1,Z&&t.flags&1048576&&Ku(t,Ds,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;xs(e,t),e=t.pendingProps;var s=Mn(t,be.current);In(t,n),s=ka(null,t,r,e,s,n);var o=ba();return t.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Me(r)?(o=!0,zs(t)):o=!1,t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,va(t),s.updater=ao,t.stateNode=s,s._reactInternals=t,ji(t,r,e,n),t=Ei(null,t,r,!0,o,n)):(t.tag=0,Z&&o&&da(t),Ne(null,t,s,n),t=t.child),t;case 16:r=t.elementType;e:{switch(xs(e,t),e=t.pendingProps,s=r._init,r=s(r._payload),t.type=r,s=t.tag=Rf(r),e=st(r,e),s){case 0:t=Li(null,t,r,e,n);break e;case 1:t=Vl(null,t,r,e,n);break e;case 11:t=_l(null,t,r,e,n);break e;case 14:t=$l(null,t,r,st(r.type,e),n);break e}throw Error(k(306,r,""))}return t;case 0:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:st(r,s),Li(e,t,r,s,n);case 1:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:st(r,s),Vl(e,t,r,s,n);case 3:e:{if(Nd(t),e===null)throw Error(k(387));r=t.pendingProps,o=t.memoizedState,s=o.element,qu(e,t),$s(t,r,null,n);var i=t.memoizedState;if(r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){s=$n(Error(k(423)),t),t=Ul(e,t,r,n,s);break e}else if(r!==s){s=$n(Error(k(424)),t),t=Ul(e,t,r,n,s);break e}else for($e=Vt(t.stateNode.containerInfo.firstChild),Ve=t,Z=!0,it=null,n=Yu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Dn(),r===s){t=Rt(e,t,n);break e}Ne(e,t,r,n)}t=t.child}return t;case 5:return ed(t),e===null&&Si(t),r=t.type,s=t.pendingProps,o=e!==null?e.memoizedProps:null,i=s.children,yi(r,s)?i=null:o!==null&&yi(r,o)&&(t.flags|=32),jd(e,t),Ne(e,t,i,n),t.child;case 6:return e===null&&Si(t),null;case 13:return Ld(e,t,n);case 4:return wa(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Hn(t,null,r,n):Ne(e,t,r,n),t.child;case 11:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:st(r,s),_l(e,t,r,s,n);case 7:return Ne(e,t,t.pendingProps,n),t.child;case 8:return Ne(e,t,t.pendingProps.children,n),t.child;case 12:return Ne(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,s=t.pendingProps,o=t.memoizedProps,i=s.value,K(Hs,r._currentValue),r._currentValue=i,o!==null)if(ct(o.value,i)){if(o.children===s.children&&!ze.current){t=Rt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var a=o.dependencies;if(a!==null){i=o.child;for(var l=a.firstContext;l!==null;){if(l.context===r){if(o.tag===1){l=jt(-1,n&-n),l.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var d=c.pending;d===null?l.next=l:(l.next=d.next,d.next=l),c.pending=l}}o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),ki(o.return,n,t),a.lanes|=n;break}l=l.next}}else if(o.tag===10)i=o.type===t.type?null:o.child;else if(o.tag===18){if(i=o.return,i===null)throw Error(k(341));i.lanes|=n,a=i.alternate,a!==null&&(a.lanes|=n),ki(i,n,t),i=o.sibling}else i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===t){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}Ne(e,t,s.children,n),t=t.child}return t;case 9:return s=t.type,r=t.pendingProps.children,In(t,n),s=et(s),r=r(s),t.flags|=1,Ne(e,t,r,n),t.child;case 14:return r=t.type,s=st(r,t.pendingProps),s=st(r.type,s),$l(e,t,r,s,n);case 15:return kd(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:st(r,s),xs(e,t),t.tag=1,Me(r)?(e=!0,zs(t)):e=!1,In(t,n),Cd(t,r,s),ji(t,r,s,n),Ei(null,t,r,!0,e,n);case 19:return Ed(e,t,n);case 22:return bd(e,t,n)}throw Error(k(156,t.tag))};function Wd(e,t){return yu(e,t)}function Ef(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ze(e,t,n,r){return new Ef(e,t,n,r)}function Ia(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Rf(e){if(typeof e=="function")return Ia(e)?1:0;if(e!=null){if(e=e.$$typeof,e===qi)return 11;if(e===ea)return 14}return 2}function Jt(e,t){var n=e.alternate;return n===null?(n=Ze(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function bs(e,t,n,r,s,o){var i=2;if(r=e,typeof e=="function")Ia(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case wn:return on(n.children,s,o,t);case Zi:i=8,s|=8;break;case Xo:return e=Ze(12,n,t,s|2),e.elementType=Xo,e.lanes=o,e;case Qo:return e=Ze(13,n,t,s),e.elementType=Qo,e.lanes=o,e;case Yo:return e=Ze(19,n,t,s),e.elementType=Yo,e.lanes=o,e;case eu:return uo(n,s,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Zc:i=10;break e;case qc:i=9;break e;case qi:i=11;break e;case ea:i=14;break e;case Ft:i=16,r=null;break e}throw Error(k(130,e==null?e:typeof e,""))}return t=Ze(i,n,t,s),t.elementType=e,t.type=r,t.lanes=o,t}function on(e,t,n,r){return e=Ze(7,e,r,t),e.lanes=n,e}function uo(e,t,n,r){return e=Ze(22,e,r,t),e.elementType=eu,e.lanes=n,e.stateNode={isHidden:!1},e}function Wo(e,t,n){return e=Ze(6,e,null,t),e.lanes=n,e}function Bo(e,t,n){return t=Ze(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Pf(e,t,n,r,s){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=jo(0),this.expirationTimes=jo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jo(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Oa(e,t,n,r,s,o,i,a,l){return e=new Pf(e,t,n,a,l),t===1?(t=1,o===!0&&(t|=8)):t=0,o=Ze(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},va(o),e}function Tf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:vn,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Bd(e){if(!e)return Gt;e=e._reactInternals;e:{if(fn(e)!==e||e.tag!==1)throw Error(k(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Me(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(k(171))}if(e.tag===1){var n=e.type;if(Me(n))return Bu(e,n,t)}return t}function Jd(e,t,n,r,s,o,i,a,l){return e=Oa(n,r,!0,e,s,o,i,a,l),e.context=Bd(null),n=e.current,r=Le(),s=Bt(n),o=jt(r,s),o.callback=t??null,Ut(n,o,s),e.current.lanes=s,_r(e,s,r),De(e,r),e}function po(e,t,n,r){var s=t.current,o=Le(),i=Bt(s);return n=Bd(n),t.context===null?t.context=n:t.pendingContext=n,t=jt(o,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Ut(s,t,i),e!==null&&(lt(e,s,i,o),vs(e,s,i)),i}function Xs(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function ql(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function za(e,t){ql(e,t),(e=e.alternate)&&ql(e,t)}function Af(){return null}var Kd=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ma(e){this._internalRoot=e}ho.prototype.render=Ma.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(k(409));po(e,t,null,null)};ho.prototype.unmount=Ma.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;pn(function(){po(null,e,null,null)}),t[Lt]=null}};function ho(e){this._internalRoot=e}ho.prototype.unstable_scheduleHydration=function(e){if(e){var t=bu();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ot.length&&t!==0&&t<Ot[n].priority;n++);Ot.splice(n,0,e),n===0&&Nu(e)}};function Da(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function fo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ec(){}function Ff(e,t,n,r,s){if(s){if(typeof r=="function"){var o=r;r=function(){var c=Xs(i);o.call(c)}}var i=Jd(t,r,e,0,null,!1,!1,"",ec);return e._reactRootContainer=i,e[Lt]=i.current,Rr(e.nodeType===8?e.parentNode:e),pn(),i}for(;s=e.lastChild;)e.removeChild(s);if(typeof r=="function"){var a=r;r=function(){var c=Xs(l);a.call(c)}}var l=Oa(e,0,!1,null,null,!1,!1,"",ec);return e._reactRootContainer=l,e[Lt]=l.current,Rr(e.nodeType===8?e.parentNode:e),pn(function(){po(t,l,n,r)}),l}function mo(e,t,n,r,s){var o=n._reactRootContainer;if(o){var i=o;if(typeof s=="function"){var a=s;s=function(){var l=Xs(i);a.call(l)}}po(t,i,e,s)}else i=Ff(n,t,e,s,r);return Xs(i)}Su=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=ar(t.pendingLanes);n!==0&&(ra(t,n|1),De(t,ae()),!($&6)&&(Vn=ae()+500,Yt()))}break;case 13:pn(function(){var r=Et(e,1);if(r!==null){var s=Le();lt(r,e,1,s)}}),za(e,1)}};sa=function(e){if(e.tag===13){var t=Et(e,134217728);if(t!==null){var n=Le();lt(t,e,134217728,n)}za(e,134217728)}};ku=function(e){if(e.tag===13){var t=Bt(e),n=Et(e,t);if(n!==null){var r=Le();lt(n,e,t,r)}za(e,t)}};bu=function(){return J};ju=function(e,t){var n=J;try{return J=e,t()}finally{J=n}};ai=function(e,t,n){switch(t){case"input":if(ei(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var s=so(r);if(!s)throw Error(k(90));nu(r),ei(r,s)}}}break;case"textarea":su(e,n);break;case"select":t=n.value,t!=null&&Pn(e,!!n.multiple,t,!1)}};du=Ta;pu=pn;var If={usingClientEntryPoint:!1,Events:[Vr,kn,so,cu,uu,Ta]},rr={findFiberByHostInstance:tn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Of={bundleType:rr.bundleType,version:rr.version,rendererPackageName:rr.rendererPackageName,rendererConfig:rr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Pt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=mu(e),e===null?null:e.stateNode},findFiberByHostInstance:rr.findFiberByHostInstance||Af,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var as=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!as.isDisabled&&as.supportsFiber)try{eo=as.inject(Of),mt=as}catch{}}We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=If;We.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Da(t))throw Error(k(200));return Tf(e,t,null,n)};We.createRoot=function(e,t){if(!Da(e))throw Error(k(299));var n=!1,r="",s=Kd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=Oa(e,1,!1,null,null,n,!1,r,s),e[Lt]=t.current,Rr(e.nodeType===8?e.parentNode:e),new Ma(t)};We.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(k(188)):(e=Object.keys(e).join(","),Error(k(268,e)));return e=mu(t),e=e===null?null:e.stateNode,e};We.flushSync=function(e){return pn(e)};We.hydrate=function(e,t,n){if(!fo(t))throw Error(k(200));return mo(null,e,t,!0,n)};We.hydrateRoot=function(e,t,n){if(!Da(e))throw Error(k(405));var r=n!=null&&n.hydratedSources||null,s=!1,o="",i=Kd;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Jd(t,null,e,1,n??null,s,!1,o,i),e[Lt]=t.current,Rr(e),r)for(e=0;e<r.length;e++)n=r[e],s=n._getVersion,s=s(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,s]:t.mutableSourceEagerHydrationData.push(n,s);return new ho(t)};We.render=function(e,t,n){if(!fo(t))throw Error(k(200));return mo(null,e,t,!1,n)};We.unmountComponentAtNode=function(e){if(!fo(e))throw Error(k(40));return e._reactRootContainer?(pn(function(){mo(null,null,e,!1,function(){e._reactRootContainer=null,e[Lt]=null})}),!0):!1};We.unstable_batchedUpdates=Ta;We.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!fo(n))throw Error(k(200));if(e==null||e._reactInternals===void 0)throw Error(k(38));return mo(e,t,n,!1,r)};We.version="18.3.1-next-f1338f8080-20240426";function Gd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Gd)}catch(e){console.error(e)}}Gd(),Gc.exports=We;var zf=Gc.exports,Xd,tc=zf;Xd=tc.createRoot,tc.hydrateRoot;const A=e=>typeof e=="string",sr=()=>{let e,t;const n=new Promise((r,s)=>{e=r,t=s});return n.resolve=e,n.reject=t,n},cr=e=>e==null?"":String(e),Mf=e=>A(e)&&/^[A-Za-z0-9_@.-]{1,128}$/.test(e)&&!e.includes("..")&&!["__proto__","constructor","prototype"].includes(e),_i=e=>{var t;return(e==null?void 0:e.callbackApi)??((t=e==null?void 0:e.constructor)==null?void 0:t.callbackApi)},Df=(e,t,n)=>{e.forEach(r=>{t[r]&&(n[r]=t[r])})},Hf=/###/g,nc=e=>e&&e.includes("###")?e.replace(Hf,"."):e,rc=e=>!e||typeof e!="object"&&typeof e!="function",wr=(e,t,n)=>{const r=A(t)?t.split("."):t;let s=0;for(;s<r.length-1;){if(rc(e))return{};const o=nc(r[s]);!e[o]&&n&&(e[o]=new n),Object.prototype.hasOwnProperty.call(e,o)?e=e[o]:e={},++s}return rc(e)?{}:{obj:e,k:nc(r[s])}},sc=(e,t,n)=>{const{obj:r,k:s}=wr(e,t,Object);if(r!==void 0&&!(Array.isArray(r)&&s==="length")||t.length===1){r[s]=n;return}let o=t[t.length-1],i=t.slice(0,t.length-1),a=wr(e,i,Object);for(;a.obj===void 0&&i.length;)o=`${i[i.length-1]}.${o}`,i=i.slice(0,i.length-1),a=wr(e,i,Object),a!=null&&a.obj&&typeof a.obj[`${a.k}.${o}`]<"u"&&(a.obj=void 0);a.obj[`${a.k}.${o}`]=n},_f=(e,t,n,r)=>{const{obj:s,k:o}=wr(e,t,Object);(!Object.prototype.hasOwnProperty.call(s,o)||!s[o])&&(s[o]=[]),s[o].push(n)},Qs=(e,t)=>{const{obj:n,k:r}=wr(e,t);if(n&&Object.prototype.hasOwnProperty.call(n,r))return n[r]},$f=(e,t,n)=>{const r=Qs(e,n);return r!==void 0?r:Qs(t,n)},oc=e=>e===null||typeof e!="object"||e instanceof String,Qd=(e,t,n)=>{for(const r in t)r!=="__proto__"&&r!=="constructor"&&(Object.prototype.hasOwnProperty.call(e,r)?oc(e[r])||oc(t[r])?n&&(e[r]=t[r]):Qd(e[r],t[r],n):e[r]=t[r]);return e},At=e=>e.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,"\\$&"),Vf={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Uf=e=>A(e)?e.replace(/[&<>"']/g,t=>Vf[t]):e;class Wf{constructor(t){this.capacity=t,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(t){const n=this.regExpMap.get(t);if(n!==void 0)return n;const r=new RegExp(t);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(t,r),this.regExpQueue.push(t),r}}const Bf=[" ",",","?","!",";"],Jf=new Wf(20),Kf=(e,t,n)=>{t=t||"",n=n||"";const r=Bf.filter(i=>!t.includes(i)&&!n.includes(i));if(r.length===0)return!0;const s=Jf.getRegExp(`(${r.map(i=>i==="?"?"\\?":i).join("|")})`);let o=!s.test(e);if(!o){const i=e.indexOf(n);i>0&&!s.test(e.substring(0,i))&&(o=!0)}return o},$i=(e,t,n=".")=>{if(!e)return;if(e[t]||!n)return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0;const r=t.split(n);let s=e;for(let o=0;o<r.length;){if(!s||typeof s!="object")return;let i,a="";for(let l=o;l<r.length;++l)if(l!==o&&(a+=n),a+=r[l],i=s[a],(typeof i=="function"||a==="__proto__")&&!Object.prototype.hasOwnProperty.call(s,a)&&(i=void 0),i!==void 0){if(["string","number","boolean"].includes(typeof i)&&l<r.length-1)continue;o+=l-o+1;break}s=i}return s},Un=e=>e==null?void 0:e.replace(/_/g,"-"),Gf={type:"logger",log(e){this.output("log",e)},warn(e){this.output("warn",e)},error(e){this.output("error",e)},output(e,t){var n,r;(r=(n=console==null?void 0:console[e])==null?void 0:n.apply)==null||r.call(n,console,t)}};class Dr{constructor(t,n={}){this.init(t,n)}init(t,n={}){this.prefix=n.prefix||"i18next:",this.logger=t||Gf,this.options=n,this.debug=n.debug,this.seen=new Set}log(...t){return this.forward(t,"log","",!0)}warn(...t){return this.forward(t,"warn","",!0)}error(...t){return this.forward(t,"error","")}deprecate(...t){return this.forward(t,"warn","WARNING DEPRECATED: ",!0)}once(t,n,...r){return!this.debug||this.seen.has(t)||this.seen.size>=1e3?null:(this.seen.add(t),this[n](...r))}forward(t,n,r,s){return s&&!this.debug?null:(t=t.map(o=>A(o)?o.replace(/[\r\n\x00-\x1F\x7F]/g," "):o),A(t[0])&&(t[0]=`${r}${this.prefix} ${t[0]}`),this.logger[n](t))}create(t){return new Dr(this.logger,{prefix:`${this.prefix}:${t}:`,...this.options})}clone(t){return t=t||this.options,t.prefix=t.prefix||this.prefix,new Dr(this.logger,t)}}var mn=new Dr;const ic=new WeakSet;class go{constructor(){this.observers={}}on(t,n){return t.split(" ").forEach(r=>{this.observers[r]||(this.observers[r]=new Map);const s=this.observers[r].get(n)||0;this.observers[r].set(n,s+1)}),this}off(t,n){(typeof t=="string"?t.split(" "):[t]).forEach(r=>{if(this.observers[r]){if(!n){delete this.observers[r];return}this.observers[r].delete(n),ic.has(n)&&this.observers[r].forEach((s,o)=>{o.listener===n&&this.observers[r].delete(o)})}})}once(t,n){const r=(...s)=>{this.off(t,r),n(...s)};return r.listener=n,ic.add(n),this.on(t,r),this}emit(t,...n){this.observers[t]&&Array.from(this.observers[t].entries()).forEach(([s,o])=>{for(let i=0;i<o;i++)s(...n)}),this.observers["*"]&&Array.from(this.observers["*"].entries()).forEach(([s,o])=>{for(let i=0;i<o;i++)s(t,...n)})}}const ac=new WeakSet,Jo=(e,...t)=>{if(t.some(n=>!A(n)))throw new TypeError(`${e}: pass language, namespace${e==="addResource"?" and key":""} as separate strings; the dotted form ('en.translation.key') was removed in i18next v27`)};class lc extends go{constructor(t,n={ns:["translation"],defaultNS:"translation"},r=mn){super(),this.data=t||{},this.options=n,this.logger=r.create("resourceStore"),this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(t){this.options.ns.includes(t)||this.options.ns.push(t)}removeNamespaces(t){const n=this.options.ns.indexOf(t);n>-1&&this.options.ns.splice(n,1)}getResource(t,n,r,s={}){var c,d;const o=s.keySeparator!==void 0?s.keySeparator:this.options.keySeparator,i=s.ignoreJSONStructure!==void 0?s.ignoreJSONStructure:this.options.ignoreJSONStructure,a=[t,n];r&&(Array.isArray(r)?a.push(...r):A(r)&&o?a.push(...r.split(o)):a.push(r));const l=Qs(this.data,a);return l!=null||!i||!A(r)?l:$i((d=(c=this.data)==null?void 0:c[t])==null?void 0:d[n],r,o)}addResource(t,n,r,s,o={silent:!1}){Jo("addResource",t,n,r);const i=o.keySeparator!==void 0?o.keySeparator:this.options.keySeparator;let a=[t,n];r&&(a=a.concat(i?r.split(i):r)),this.addNamespaces(n),sc(this.data,a,s),o.silent||this.emit("added",t,n,r,s)}addResources(t,n,r,s={silent:!1}){Jo("addResources",t,n),Object.keys(r||{}).forEach(o=>{o==="__proto__"||o==="constructor"||this.addResource(t,n,o,r[o],{silent:!0})}),s.silent||this.emit("added",t,n,r)}addResourceBundle(t,n,r,s,o,i={silent:!1,skipCopy:!1}){Jo("addResourceBundle",t,n);const a=[t,n];this.addNamespaces(n);let l=Qs(this.data,a)||{};i.skipCopy||(r=JSON.parse(JSON.stringify(r))),s?Qd(l,r,o):l={...l,...r},sc(this.data,a,l),i.silent||this.emit("added",t,n,r)}removeResourceBundle(t,n){this.hasResourceBundle(t,n)&&delete this.data[t][n],this.removeNamespaces(n),this.emit("removed",t,n)}hasResourceBundle(t,n){return this.getResource(t,n)!==void 0}getResourceBundle(t,n){return n||(n=this.options.defaultNS),this.getResource(t,n)}getDataByLanguage(t){return this.data[t]}hasLanguageSomeTranslations(t){const n=this.getDataByLanguage(t);return!!(n&&Object.keys(n)||[]).find(s=>{const o=n[s];return ac.has(o)?!0:!o||Object.keys(o).length===0?!1:(typeof o=="object"&&ac.add(o),!0)})}toJSON(){return this.data}}const Yd=Symbol("i18next/PATH_KEY");function Xf(){const e=[],t=Object.create(null);let n;return t.get=(r,s)=>{var o;return(o=n==null?void 0:n.revoke)==null||o.call(n),s===Yd?e:(e.push(s),n=Proxy.revocable(r,t),n.proxy)},Proxy.revocable(Object.create(null),t).proxy}function an(e,t){const{[Yd]:n}=e(Xf()),r=(t==null?void 0:t.keySeparator)||".",s=(t==null?void 0:t.nsSeparator)??":",o=(t==null?void 0:t.enableSelector)==="strict";if(n.length>1&&s){const i=t==null?void 0:t.ns,a=o?Array.isArray(i)?i:i?[i]:null:Array.isArray(i)?i:null;if(a&&(o?a:a.length>1?a.slice(1):[]).includes(n[0]))return`${n[0]}${s}${n.slice(1).join(r)}`}return n.join(r)}const cc=e=>e===0||typeof e=="bigint"&&!e,ls=e=>!A(e)&&typeof e!="boolean"&&typeof e!="number";class Ys extends go{constructor(t,n={}){super(),Df(["resourceStore","languageUtils","pluralResolver","interpolator","backendConnector","i18nFormat","utils","postProcessors"],t,this),this.options=n,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.logger=(t.logger||mn).create("translator"),this.checkedLoadedFor={}}changeLanguage(t){t&&(this.language=t)}exists(t,n={interpolation:{}}){const r={...n};if(t==null)return!1;const s=this.resolve(t,r);if((s==null?void 0:s.res)===void 0)return!1;const o=ls(s.res);return!(r.returnObjects===!1&&o)}extractFromKey(t,n){let r=n.nsSeparator!==void 0?n.nsSeparator:this.options.nsSeparator;r===void 0&&(r=":");const s=n.keySeparator!==void 0?n.keySeparator:this.options.keySeparator;let o=n.ns||this.options.defaultNS||[];const i=r&&t.includes(r),a=i&&!this.options.userDefinedKeySeparator&&!n.keySeparator&&!this.options.userDefinedNsSeparator&&!n.nsSeparator&&!Kf(t,r,s);if(i&&!a){const l=t.match(this.interpolator.nestingRegexp);if(l&&l.length>0)return{key:t,namespaces:A(o)?[o]:o};const c=t.split(r);(r!==s||r===s&&this.options.ns.includes(c[0]))&&(o=c.shift()),t=c.join(s===!1?r:s)}return{key:t,namespaces:A(o)?[o]:o}}translate(t,n,r){let s=typeof n=="object"?{...n}:n;if(typeof s!="object"&&this.options.overloadTranslationOptionHandler&&(s=this.options.overloadTranslationOptionHandler(arguments)),typeof s=="object"&&(s={...s}),s||(s={}),t==null)return"";typeof t=="function"&&(t=an(t,{...this.options,...s})),Array.isArray(t)||(t=[String(t)]),t=t.map(j=>typeof j=="function"?an(j,{...this.options,...s}):String(j));const o=s.returnDetails!==void 0?s.returnDetails:this.options.returnDetails,i=s.keySeparator!==void 0?s.keySeparator:this.options.keySeparator,{key:a,namespaces:l}=this.extractFromKey(t[t.length-1],s),c=l[l.length-1];let d=s.nsSeparator!==void 0?s.nsSeparator:this.options.nsSeparator;d===void 0&&(d=":");const h=s.lng||this.language,f=s.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if((h==null?void 0:h.toLowerCase())==="cimode")return f?o?{res:`${c}${d}${a}`,usedKey:a,exactUsedKey:a,usedLng:h,usedNS:c,usedParams:this.getUsedParamsDetails(s)}:`${c}${d}${a}`:o?{res:a,usedKey:a,exactUsedKey:a,usedLng:h,usedNS:c,usedParams:this.getUsedParamsDetails(s)}:a;const y=this.resolve(t,s);let v=y==null?void 0:y.res;const x=(y==null?void 0:y.usedKey)||a,F=(y==null?void 0:y.exactUsedKey)||a,g=["[object Number]","[object Function]","[object RegExp]"],p=s.joinArrays!==void 0?s.joinArrays:this.options.joinArrays,m=!this.i18nFormat||this.i18nFormat.handleAsObject,C=s.count!==void 0&&!A(s.count),S=Ys.hasDefaultValue(s),N=C?this.pluralResolver.getSuffix(h,s.count,s):"",b=s.ordinal&&C?this.pluralResolver.getSuffix(h,s.count,{ordinal:!1}):"",L=C&&!s.ordinal&&cc(s.count),T=this.options.pluralSeparator,R=s.defaultValue??(C?s[`defaultValue${s.ordinal?`${T}ordinal${T}`:T}other`]:void 0),se=s[`defaultValue${N}`]??s[`defaultValue${b}`]??R,q=(L?s[`defaultValue${T}zero`]:void 0)??se;let D=v;m&&!v&&S&&(D=q);const ie=ls(D),Je=Object.prototype.toString.apply(D),fe=m&&D&&ie&&!g.includes(Je)&&!(A(p)&&Array.isArray(D)),W=fe&&!s.returnObjects&&!this.options.returnObjects;if(W&&this.options.returnedObjectHandler){const j=this.options.returnedObjectHandler(x,D,{...s,ns:l});return o?(y.res=j,y.usedParams=this.getUsedParamsDetails(s),y):j}if(W&&this.logger.warn("accessing an object - but returnObjects options is not enabled!"),fe&&!W){if(i){const j=Array.isArray(D),P=j?[]:{},O=j?F:x;for(const _ in D)if(Object.prototype.hasOwnProperty.call(D,_)){const V=`${O}${i}${_}`;S&&!v?P[_]=this.translate(V,{...s,defaultValue:ls(q)?q[_]:void 0,joinArrays:!1,ns:l}):P[_]=this.translate(V,{...s,joinArrays:!1,ns:l}),P[_]===V&&(P[_]=D[_])}v=P}}else if(m&&A(p)&&Array.isArray(v))v=v.join(p),v&&(v=this.extendTranslation(v,t,s,y,r));else{let j=!1,P=!1;W&&(v=void 0),!this.isValidLookup(v)&&S&&!(W&&ls(q))&&(j=!0,v=q),!this.isValidLookup(v)&&!(j&&v==="")&&(P=!0,v=a);const _=(s.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&P?void 0:v,V=S&&q!==v&&this.options.updateMissing;if(!W&&(P||j||V)){if(this.logger.log(V?"updateKey":"missingKey",h,c,C&&!V?`${a}${this.pluralResolver.getSuffix(h,s.count,s)}`:a,V?q:v),i&&this.logger.debug){const Y=this.resolve(a,{...s,keySeparator:!1});Y&&Y.res&&this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")}let Te=[];const je=this.languageUtils.getFallbackCodes(this.options.fallbackLng,s.lng||this.language);if(this.options.saveMissingTo==="fallback"&&je&&je[0])for(let Y=0;Y<je.length;Y++)Te.push(je[Y]);else this.options.saveMissingTo==="all"?Te=this.languageUtils.toResolveHierarchy(s.lng||this.language):Te.push(s.lng||this.language);const Ae=(Y,me,yt)=>{var Gn,Wr;const Ke=S&&yt!==v?yt:_;this.options.missingKeyHandler?this.options.missingKeyHandler(Y,c,me,Ke,V,s):(Gn=this.backendConnector)!=null&&Gn.saveMissing&&this.backendConnector.saveMissing(Y,c,me,Ke,V,s,void 0,(Wr=this.utils)==null?void 0:Wr.hasLoadedNamespace),this.emit("missingKey",Y,c,me,v)};this.options.saveMissing&&(this.options.saveMissingPlurals&&C?Te.forEach(Y=>{const me=this.pluralResolver.getSuffixes(Y,s),yt=s[`defaultValue${T}zero`];L&&yt!==void 0&&yt!==null&&!me.includes(`${T}zero`)&&me.push(`${T}zero`),me.forEach(Ke=>{Ae([Y],a+Ke,s[`defaultValue${Ke}`]??(Ke===N?se:R)??q)})}):Ae(Te,a,q))}v=this.extendTranslation(v,t,s,y,r),P&&v===a&&this.options.appendNamespaceToMissingKey&&(v=`${c}${d}${a}`),(P||j)&&this.options.parseMissingKeyHandler&&(v=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${c}${d}${a}`:a,j?v:void 0,s))}return o?(y.res=v,y.usedParams=this.getUsedParamsDetails(s),y):v}extendTranslation(t,n,r,s,o){var l,c,d;if((l=this.i18nFormat)!=null&&l.parse)t=this.i18nFormat.parse(t,{...this.options.interpolation.defaultVariables,...r},r.lng||this.language||s.usedLng,s.usedNS,s.usedKey,{resolved:s});else if(!r.skipInterpolation){r.interpolation&&this.interpolator.init({...r,interpolation:{...this.options.interpolation,...r.interpolation}});const h=A(t)&&(((c=r==null?void 0:r.interpolation)==null?void 0:c.skipOnVariables)!==void 0?r.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables);let f;if(h){const v=t.includes(this.interpolator.nestingPrefixText)?t.match(this.interpolator.nestingRegexp):null;f=v&&v.length}let y=r.replace&&!A(r.replace)?r.replace:r;if(this.options.interpolation.defaultVariables&&(y={...this.options.interpolation.defaultVariables,...y}),t=this.interpolator.interpolate(t,y,r.lng||this.language||s.usedLng,r),h){const v=t.includes(this.interpolator.nestingPrefixText)?t.match(this.interpolator.nestingRegexp):null,x=v&&v.length;f<x&&(r.nest=!1)}!r.lng&&s&&s.res&&(r.lng=this.language||s.usedLng),r.nest!==!1&&(t=this.interpolator.nest(t,(...v)=>(o==null?void 0:o[0])===v[0]&&!r.context?(this.logger.warn(`It seems you are nesting recursively key: ${v[0]} in key: ${n[0]}`),null):this.translate(...v,n),r)),r.interpolation&&this.interpolator.reset()}const i=r.postProcess||this.options.postProcess,a=A(i)?[i]:i;if(t!=null&&(a!=null&&a.length)&&r.applyPostProcessor!==!1){const h=(d=this.options)!=null&&d.postProcessPassResolved?{i18nResolved:{...s,usedParams:this.getUsedParamsDetails(r)},...r}:r;a.forEach(f=>{var v;const y=(v=this.postProcessors)==null?void 0:v[f];if(!y){this.logger.once(`postProcess:${f}`,"warn",`postProcess: '${f}' is not registered on this i18next instance; call use() with it on this instance`);return}t=y.process(t,n,h,this)??t})}return t}resolve(t,n={}){let r,s,o,i,a;return A(t)&&(t=[t]),Array.isArray(t)&&(t=t.map(l=>typeof l=="function"?an(l,{...this.options,...n}):l)),t.forEach(l=>{if(this.isValidLookup(r))return;const c=this.extractFromKey(l,n),d=c.key;s=d;let h=c.namespaces;this.options.fallbackNS&&(h=h.concat(this.options.fallbackNS));const f=n.count!==void 0&&!A(n.count),y=f&&!n.ordinal&&cc(n.count),v=n.context!==void 0&&(A(n.context)||typeof n.context=="number")&&n.context!=="",x=n.lngs?n.lngs:this.languageUtils.toResolveHierarchy(n.lng||this.language,n.fallbackLng);h.forEach(F=>{var g,p;this.isValidLookup(r)||(a=F,!this.checkedLoadedFor[`${x[0]}-${F}`]&&((g=this.utils)!=null&&g.hasLoadedNamespace)&&!((p=this.utils)!=null&&p.hasLoadedNamespace(a))&&(this.checkedLoadedFor[`${x[0]}-${F}`]=!0,this.logger.warn(`key "${s}" for languages "${x.join(", ")}" won't get resolved as namespace "${a}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),x.forEach(m=>{var N;if(this.isValidLookup(r))return;i=m;const C=[d];if((N=this.i18nFormat)!=null&&N.addLookupKeys)this.i18nFormat.addLookupKeys(C,d,m,F,n);else{let b;f&&(b=this.pluralResolver.getSuffix(m,n.count,n));const L=`${this.options.pluralSeparator}zero`,T=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(f&&(n.ordinal&&b.startsWith(T)&&C.push(d+b.replace(T,this.options.pluralSeparator)),C.push(d+b),y&&C.push(d+L)),v){const R=`${d}${this.options.contextSeparator||"_"}${n.context}`;C.push(R),f&&(n.ordinal&&b.startsWith(T)&&C.push(R+b.replace(T,this.options.pluralSeparator)),C.push(R+b),y&&C.push(R+L))}if(f){const R=`${n.ordinal?T:this.options.pluralSeparator}other`;b!==R&&(v&&C.unshift(`${d}${this.options.contextSeparator||"_"}${n.context}${R}`),C.unshift(d+R))}}let S;for(;S=C.pop();)this.isValidLookup(r)||(o=S,r=this.getResource(m,F,S,n))}))})}),{res:r,usedKey:s,exactUsedKey:o,usedLng:i,usedNS:a}}isValidLookup(t){return t!==void 0&&!(!this.options.returnNull&&t===null)&&!(!this.options.returnEmptyString&&t==="")}getResource(t,n,r,s={}){var o;return(o=this.i18nFormat)!=null&&o.getResource?this.i18nFormat.getResource(t,n,r,s):this.resourceStore.getResource(t,n,r,s)}getUsedParamsDetails(t={}){const n=["defaultValue","ordinal","context","replace","lng","lngs","fallbackLng","ns","keySeparator","nsSeparator","returnObjects","returnDetails","joinArrays","postProcess","interpolation"],r=t.replace&&!A(t.replace);let s=r?t.replace:t;if(r&&typeof t.count<"u"&&(s={...s,count:t.count}),this.options.interpolation.defaultVariables&&(s={...this.options.interpolation.defaultVariables,...s}),!r){s={...s};for(const o of n)delete s[o]}return s}static hasDefaultValue(t){const n="defaultValue";for(const r in t)if(Object.prototype.hasOwnProperty.call(t,r)&&r.startsWith(n)&&t[r]!==void 0)return!0;return!1}}class uc{constructor(t,n=mn){this.options=t,this.supportedLngs=this.options.supportedLngs||!1,this.logger=n.create("languageUtils"),this.resolveHierarchyCache={},this.formattedCodes=new Map}clearCache(){this.resolveHierarchyCache={},this.formattedCodes.clear()}getScriptPartFromCode(t){if(t=Un(t),!t||!t.includes("-"))return null;const n=t.split("-");return n.length===2||(n.pop(),n[n.length-1].toLowerCase()==="x")?null:this.formatLanguageCode(n.join("-"))}getLanguagePartFromCode(t){if(t=Un(t),!t)return t;if(!t.includes("-"))return this.formatLanguageCode(t);const n=t.split("-");return this.formatLanguageCode(n[0])}formatLanguageCode(t){if(!A(t))return t;let n=this.formattedCodes.get(t);return n!==void 0||(n=this.formatUncached(t),this.formattedCodes.size>=1e3&&this.formattedCodes.clear(),this.formattedCodes.set(t,n)),n}formatUncached(t){const n=t.includes("-");if(n||this.options.cleanCode!==!1){let r;try{r=Intl.getCanonicalLocales(t)[0]}catch{}if(r&&(n||r.toLowerCase()===t.toLowerCase()))return this.options.lowerCaseLng?r.toLowerCase():r;if(r)return t.toLowerCase()}return this.options.lowerCaseLng||this.options.cleanCode&&!n?t.toLowerCase():t}isSupportedCode(t){if((this.options.load==="languageOnly"||this.options.nonExplicitSupportedLngs)&&(t=this.getLanguagePartFromCode(t)),!this.supportedLngs||!this.supportedLngs.length)return!0;if(!Array.isArray(this.supportedLngs))return this.supportedLngs.includes(t);const n=this.formatLanguageCode(t);return this.supportedLngs.some(r=>this.formatLanguageCode(r)===n)}getBestMatchFromCodes(t){if(!t)return null;let n;return t.forEach(r=>{if(n)return;const s=this.formatLanguageCode(r);(!this.options.supportedLngs||this.isSupportedCode(s))&&(n=s)}),!n&&this.options.supportedLngs&&t.forEach(r=>{if(n)return;const s=this.getScriptPartFromCode(r);if(this.isSupportedCode(s))return n=s;const o=this.getLanguagePartFromCode(r);if(this.isSupportedCode(o))return n=o;n=this.options.supportedLngs.map(i=>this.formatLanguageCode(i)).find(i=>i===o?!0:!i.includes("-")&&!o.includes("-")?!1:!!(i.includes("-")&&!o.includes("-")&&i.slice(0,i.indexOf("-"))===o))}),n||(n=this.getFallbackCodes(this.options.fallbackLng)[0]),n}getFallbackCodes(t,n){if(!t)return[];if(typeof t=="function"&&(t=t(n)),A(t)&&(t=[t]),Array.isArray(t))return t;const r=o=>Object.prototype.hasOwnProperty.call(t,o)?t[o]:void 0;if(!n)return r("default")||[];let s=r(n);return s||(s=r(this.getScriptPartFromCode(n))),s||(s=r(this.formatLanguageCode(n))),s||(s=r(this.getLanguagePartFromCode(n))),s||(s=r("default")),s||[]}toResolveHierarchy(t,n){const r=this.options.fallbackLng,s=Array.isArray(r)?r.join("|"):r;s!==this._cachedFallbackLng&&(this.resolveHierarchyCache={},this._cachedFallbackLng=s);const o=n===void 0||n===!1||A(n),i=n===void 0&&typeof this.options.fallbackLng=="function",a=A(t)&&o&&!i;let l=null;if(a){let f;n===void 0?f="undefined":n===!1?f="boolean:false":f=`string:${n}`,l=`${t.length}:${t}|${f}`}if(l!==null){const f=this.resolveHierarchyCache[l];if(f!==void 0)return f.slice()}const c=this.getFallbackCodes((n===!1?[]:n)||this.options.fallbackLng||[],t),d=[],h=f=>{f&&(this.isSupportedCode(f)?d.push(f):this.logger.warn(`rejecting language code not found in supportedLngs: ${f}`))};return A(t)&&(t.includes("-")||t.includes("_"))?(this.options.load!=="languageOnly"&&h(this.formatLanguageCode(t)),this.options.load!=="languageOnly"&&this.options.load!=="currentOnly"&&h(this.getScriptPartFromCode(t)),this.options.load!=="currentOnly"&&h(this.getLanguagePartFromCode(t))):A(t)&&h(this.formatLanguageCode(t)),c.forEach(f=>{const y=this.formatLanguageCode(f);d.includes(y)||h(y)}),l!==null?(Object.keys(this.resolveHierarchyCache).length>=1e3&&(this.resolveHierarchyCache={}),this.resolveHierarchyCache[l]=d,d.slice()):d}}const dc={zero:0,one:1,two:2,few:3,many:4,other:5},pc={select:e=>e===1?"one":"other",resolvedOptions:()=>({pluralCategories:["one","other"]})};class Qf{constructor(t,n={},r=mn){this.languageUtils=t,this.options=n,this.logger=r.create("pluralResolver"),this.pluralRulesCache={}}clearCache(){this.pluralRulesCache={}}getRule(t,n={}){const r=Un(t==="dev"?"en":t),s=n.ordinal?"ordinal":"cardinal",o=JSON.stringify({cleanedCode:r,type:s});if(o in this.pluralRulesCache)return this.pluralRulesCache[o];let i;try{i=new Intl.PluralRules(r,{type:s})}catch{if(typeof Intl>"u")return this.logger.error("No Intl support, please use an Intl polyfill!"),pc;if(!t.match(/-|_/))return pc;const l=this.languageUtils.getLanguagePartFromCode(t);i=this.getRule(l,n)}return Object.keys(this.pluralRulesCache).length>=1e3&&(this.pluralRulesCache={}),this.pluralRulesCache[o]=i,i}needsPlural(t,n={}){let r=this.getRule(t,n);return r||(r=this.getRule("dev",n)),(r==null?void 0:r.resolvedOptions().pluralCategories.length)>1}getPluralFormsOfKey(t,n,r={}){return this.getSuffixes(t,r).map(s=>`${n}${s}`)}getSuffixes(t,n={}){let r=this.getRule(t,n);return r||(r=this.getRule("dev",n)),r?r.resolvedOptions().pluralCategories.sort((s,o)=>dc[s]-dc[o]).map(s=>`${this.options.prepend}${n.ordinal?`ordinal${this.options.prepend}`:""}${s}`):[]}getSuffix(t,n,r={}){const s=this.getRule(t,r);if(s){const o=typeof n=="bigint"?Number(n):n;return`${this.options.prepend}${r.ordinal?`ordinal${this.options.prepend}`:""}${s.select(o)}`}return this.logger.warn(`no plural rule found for: ${t}`),this.getSuffix("dev",n,r)}}const hc=(e,t,n,r=".",s=!0)=>{let o=$f(e,t,n);return o==null&&s&&A(n)&&(o=$i(e,n,r),o===void 0&&(o=$i(t,n,r))),o},fc=e=>cr(e).replace(/["'\\&<>\u0000-\u001f]/g,t=>`\\u${t.charCodeAt(0).toString(16).padStart(4,"0")}`);class mc{constructor(t={},n=mn){var r;this.logger=n.create("interpolator"),this.options=t,this.format=((r=t==null?void 0:t.interpolation)==null?void 0:r.format)||(s=>s),this.init(t)}init(t={}){t.interpolation||(t.interpolation={escapeValue:!0});const{escape:n,escapeValue:r,useRawValueToEscape:s,prefix:o,suffix:i,formatSeparator:a,unescapeSuffix:l,unescapePrefix:c,nestingPrefix:d,nestingSuffix:h,nestingOptionsSeparator:f,maxReplaces:y,alwaysFormat:v}=t.interpolation;this.escape=n!==void 0?n:Uf,this.escapeValue=r!==void 0?r:!0,this.useRawValueToEscape=s!==void 0?s:!1,this.prefix=o?At(o):"{{",this.suffix=i?At(i):"}}",this.formatSeparator=a||",",this.unescapePrefix=l?"":c?At(c):"-",this.unescapeSuffix=this.unescapePrefix?"":l?At(l):"",this.prefixText=o||"{{",this.nestingPrefixText=d||"$t(",this.nestingPrefix=At(d||"$t("),this.nestingSuffix=At(h||")"),this.nestingOptionsSeparator=f||",",this.maxReplaces=y||1e3,this.alwaysFormat=v!==void 0?v:!1,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){const t=(n,r)=>(n==null?void 0:n.source)===r?(n.lastIndex=0,n):new RegExp(r,"g");this.regexp=t(this.regexp,`${this.prefix}(.+?)${this.suffix}`),this.regexpUnescape=t(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),this.nestingRegexp=t(this.nestingRegexp,`${this.nestingPrefix}((?:[^()"']|"[^"]*"|'[^']*'|\\((?:[^()"']|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)}interpolate(t,n,r,s,o){var g;let i,a,l;const c=t,d=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},h=p=>{if(!p.includes(this.formatSeparator)){const N=hc(n,d,p,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(N,void 0,r,{...s,...n,interpolationkey:p}):N}const m=p.split(this.formatSeparator),C=m.shift().trim(),S=m.join(this.formatSeparator).trim();return this.format(hc(n,d,C,this.options.keySeparator,this.options.ignoreJSONStructure),S,r,{...s,...n,interpolationkey:C})};this.resetRegExp(),typeof t=="string"&&/\$t\([^)]*\{[^}]*\{\{-/.test(t)&&this.logger.warn("nesting options string contains a variable inserted unescaped with {{- }}: if its value is attacker-controlled it can inject additional nesting options (e.g. redirect lng/ns). Use {{var}} there, which is escaped for the options, or sanitise untrusted input before passing it to t().");const f=(s==null?void 0:s.missingInterpolationHandler)||this.options.missingInterpolationHandler,y=((g=s==null?void 0:s.interpolation)==null?void 0:g.skipOnVariables)!==void 0?s.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables;if(A(t)&&!t.includes(this.prefixText))return t;if(!o&&(o=p=>this.escapeValue?this.escape(p):p,A(t)&&t.includes(this.nestingPrefixText))){const p=new RegExp(this.nestingRegexp),m=new RegExp(`${At(this.nestingOptionsSeparator)}[ ]*{`);let C="",S=0,N;for(;N=p.exec(t);){const b=N.index+this.nestingPrefixText.length,L=m.exec(N[1]),T=L?b+L.index+L[0].length-1:-1,R=b+N[1].lastIndexOf("}")+1;T!==-1&&R>T&&!t.startsWith(this.prefixText,T)&&(C+=this.interpolate(t.slice(S,T),n,r,s,o)+t.slice(T,R),S=R)}if(S)return C+this.interpolate(t.slice(S),n,r,s,o)}const v=[{regex:this.regexpUnescape,safeValue:p=>p},{regex:this.regexp,safeValue:o}],x=[];let F=0;return v.forEach(p=>{for(l=0;i=p.regex.exec(t);){const m=i.index-F,C=x.find(([b,L])=>m>=b&&m<L);if(C){p.regex.lastIndex=C[1]+F;continue}const S=i[1].trim();if(a=h(S),a===void 0)if(typeof f=="function"){const b=f(t,i,s);a=A(b)?b:""}else if(s&&Object.prototype.hasOwnProperty.call(s,S.split(this.formatSeparator)[0].trim()))a="";else if(y){this.logger.debug&&this.logger.once(`${c}\0${i[0]}`,"warn",`missed to pass in variable ${S} for interpolating ${c}`),a=i[0];continue}else this.logger.warn(`missed to pass in variable ${S} for interpolating ${t}`),a="";else!A(a)&&!this.useRawValueToEscape&&(a=cr(a));const N=cr(p.safeValue(a));if(t=t.slice(0,i.index)+N+t.slice(i.index+i[0].length),y?(p.regex===this.regexpUnescape?x.push([i.index,i.index+N.length]):F+=N.length-i[0].length,p.regex.lastIndex+=N.length,p.regex.lastIndex-=i[0].length):p.regex.lastIndex=0,l++,l>=this.maxReplaces)break}}),t}nest(t,n,r={}){let s,o,i;const a=(h,f)=>{const y=this.nestingOptionsSeparator;if(!h.includes(y))return h;const v=h.split(new RegExp(`${At(y)}[ ]*{`)),x=`{${v[1]}`;h=v[0];let F;const g=p=>{F=this.interpolate(x,f,r.lng,r,p);const m=F.match(/'/g),C=F.match(/"/g);return(((m==null?void 0:m.length)??0)%2===0&&!C||((C==null?void 0:C.length)??0)%2!==0)&&(F=F.replace(/'/g,'"')),JSON.parse(F)};try{const p=g(fc),m=this.escapeValue?Object.keys(p).filter(C=>C.startsWith("defaultValue")||C==="joinArrays"):[];if(m.length){const C=g(S=>fc(this.escape(S)));m.forEach(S=>{p[S]=C[S]})}i=f?{...f,...p}:p}catch(p){return this.logger.warn(`failed parsing options string in nesting for key ${h}`,p),`${h}${y}${F}`}return i.defaultValue&&i.defaultValue.includes(this.prefix)&&delete i.defaultValue,h};if(A(t)&&!t.includes(this.nestingPrefixText))return t;const l=new RegExp(this.nestingRegexp);let c="",d=0;for(;s=l.exec(t);){let h=[];i={...r},i=i.replace&&!A(i.replace)?i.replace:i,i.applyPostProcessor=!1,delete i.defaultValue;const f=/{.*}/s.test(s[1])?s[1].lastIndexOf("}")+1:s[1].indexOf(this.formatSeparator);if(f!==-1&&(h=s[1].slice(f).split(this.formatSeparator).map(y=>y.trim()).filter(Boolean),s[1]=s[1].slice(0,f)),o=n(a.call(this,s[1].trim(),i),i),o&&s[0]===t&&!A(o))return o;A(o)||(o=cr(o)),o||(this.logger.warn(`missed to resolve ${s[1]} for nesting ${t}`),o=""),h.length&&(o=h.reduce((y,v)=>this.format(y,v,r.lng,{...r,interpolationkey:s[1].trim()}),o.trim())),c+=t.slice(d,s.index)+cr(o),d=l.lastIndex,this.regexp.lastIndex=0}return d?c+t.slice(d):t}}const Yf=e=>{let t=e.toLowerCase().trim();const n={};if(e.includes("(")){const r=e.split("(");t=r[0].toLowerCase().trim();const s=r[1].slice(0,-1);t==="currency"&&!s.includes(":")?n.currency||(n.currency=s.trim()):t==="relativetime"&&!s.includes(":")?n.range||(n.range=s.trim()):s.split(";").forEach(i=>{if(i){const[a,...l]=i.split(":"),c=l.join(":").trim().replace(/^'+|'+$/g,""),d=a.trim();n[d]||(n[d]=c),c==="false"&&(n[d]=!1),c==="true"&&(n[d]=!0),!isNaN(c)&&c.trim()!==""&&(n[d]=parseInt(c,10))}})}return{formatName:t,formatOptions:n}},Zf=1e3,gc=e=>{const t=new Map;return(n,r,s)=>{let o=s;s&&s.interpolationkey&&s.formatParams&&s.formatParams[s.interpolationkey]&&s[s.interpolationkey]&&(o={...o,[s.interpolationkey]:void 0});let i;try{i=r+JSON.stringify(o)}catch{return e(Un(r),s)(n)}let a=t.get(i);return a||(a=e(Un(r),s),t.size>=Zf&&t.delete(t.keys().next().value),t.set(i,a)),a(n)}},qf=e=>(t,n,r)=>e(Un(n),r)(t);class em{constructor(t={}){this.logger=mn.create("formatter"),this.options=t,this.init(t)}init(t,n={interpolation:{}}){var s;(s=t==null?void 0:t.logger)!=null&&s.create&&(this.logger=t.logger.create("formatter")),this.formatSeparator=n.interpolation.formatSeparator||",";const r=n.cacheInBuiltFormats?gc:qf;this.formats={number:r((o,i)=>{const a=new Intl.NumberFormat(o,{...i});return l=>a.format(l)}),currency:r((o,i)=>{const a=new Intl.NumberFormat(o,{...i,style:"currency"});return l=>a.format(l)}),datetime:r((o,i)=>{const a=new Intl.DateTimeFormat(o,{...i});return l=>a.format(l)}),relativetime:r((o,i)=>{const a=new Intl.RelativeTimeFormat(o,{...i});return l=>a.format(l,i.range||"day")}),list:r((o,i)=>{const a=new Intl.ListFormat(o,{...i});return l=>a.format(l)})}}add(t,n){this.formats[t.toLowerCase().trim()]=n}addCached(t,n){this.formats[t.toLowerCase().trim()]=gc(n)}format(t,n,r,s={}){if(!n||t==null)return t;const o=n.split(this.formatSeparator),i=[];for(let l=0;l<o.length;l++){let c=o[l];for(;c.indexOf("(")>-1&&!c.includes(")")&&l+1<o.length;)c=`${c}${this.formatSeparator}${o[++l]}`;i.push(c)}return i.reduce((l,c)=>{var f;const{formatName:d,formatOptions:h}=Yf(c);if(this.formats[d]){let y=l;try{const v=((f=s==null?void 0:s.formatParams)==null?void 0:f[s.interpolationkey])||{},x=v.locale||v.lng||s.locale||s.lng||r;y=this.formats[d](l,x,{...h,...s,...v})}catch(v){this.logger.warn(v)}return y}else this.logger.warn(`there was no format function for ${d}`);return l},t)}}const tm=1e3,nm=(e,t)=>{e.pending[t]!==void 0&&(delete e.pending[t],e.pendingCount--)};class rm extends go{constructor(t,n,r,s={}){var o,i;super(),this.backend=t,this.store=n,this.services=r,this.languageUtils=r.languageUtils,this.options=s,this.logger=(r.logger||mn).create("backendConnector"),this.waitingReads=[],this.maxParallelReads=s.maxParallelReads||10,this.readingCalls=0,this.maxRetries=s.maxRetries>=0?s.maxRetries:5,this.retryTimeout=s.retryTimeout>=1?s.retryTimeout:350,this.state={},this.failed=new Set,this.queue=[],(i=(o=this.backend)==null?void 0:o.init)==null||i.call(o,r,s.backend,s),this.callbackApi=_i(this.backend),this.backend&&this.callbackApi===void 0&&(this.backend.read||this.backend.create)&&this.logger.deprecate("backend: set callbackApi to declare the calling convention (true: read(language, namespace, callback) and create(languages, namespace, key, fallbackValue, callback, options); false: both return a promise or a value); guessing it from the number of parameters is deprecated")}queueLoad(t,n,r,s){const o={},i={},a={},l={};return t.forEach(c=>{let d=!0;n.forEach(h=>{const f=`${c}|${h}`;!r.reload&&this.store.hasResourceBundle(c,h)?this.state[f]=2:!r.reload&&this.state[f]<0||(this.state[f]===1?i[f]===void 0&&(i[f]=!0):(this.state[f]=1,d=!1,i[f]===void 0&&(i[f]=!0),o[f]===void 0&&(o[f]=!0),l[h]===void 0&&(l[h]=!0)))}),d||(a[c]=!0)}),(Object.keys(o).length||Object.keys(i).length)&&this.queue.push({pending:i,pendingCount:Object.keys(i).length,loaded:{},errors:[],callback:s}),{toLoad:Object.keys(o),pending:Object.keys(i),toLoadLanguages:Object.keys(a),toLoadNamespaces:Object.keys(l)}}loaded(t,n,r){const s=t.split("|"),o=s[0],i=s[1];if(n&&this.emit("failedLoading",o,i,n),!n&&r&&this.store.addResourceBundle(o,i,r,void 0,void 0,{skipCopy:!0}),this.state[t]=n?-1:2,n&&r&&(this.state[t]=0),this.failed.delete(t),n&&(this.failed.add(t),this.failed.size>tm)){const c=this.failed.values().next().value;this.failed.delete(c),this.state[c]<1&&delete this.state[c]}const a={},l=[];if(this.queue.forEach(c=>{if(_f(c.loaded,[o],i),nm(c,t),n&&c.errors.push(n),c.pendingCount===0&&!c.done){Object.keys(c.loaded).forEach(d=>{Object.prototype.hasOwnProperty.call(a,d)||(a[d]={});const h=c.loaded[d];h.length&&h.forEach(f=>{a[d][f]===void 0&&(a[d][f]=!0)})}),c.done=!0;try{c.errors.length?c.callback(c.errors):c.callback()}catch(d){l.push(d)}}}),this.queue=this.queue.filter(c=>!c.done),this.emit("loaded",a),l.length)throw l[0]}read(t,n,r,s=0,o=this.retryTimeout,i){if(!t.length)return i(null,{});if(this.readingCalls>=this.maxParallelReads){this.waitingReads.push({lng:t,ns:n,fcName:r,tried:s,wait:o,callback:i});return}this.readingCalls++;const a=(c,d)=>{if(this.readingCalls--,this.waitingReads.length>0){const h=this.waitingReads.shift();this.read(h.lng,h.ns,h.fcName,h.tried,h.wait,h.callback)}if(c&&d&&s<this.maxRetries){setTimeout(()=>{this.read(t,n,r,s+1,o*2,i)},o);return}i(c,d)},l=this.backend[r].bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&l.length===2){let c;try{c=l(t,n)}catch(d){a(d);return}c&&typeof c.then=="function"?c.then(d=>a(null,d),a):a(null,c);return}return l(t,n,a)}prepareLoading(t,n,r={},s){if(!this.backend)return this.logger.warn("No backend was added via i18next.use. Will not load resources."),s&&s();A(t)&&(t=this.languageUtils.toResolveHierarchy(t)),A(n)&&(n=[n]);const o=this.queueLoad(t,n,r,s);if(!o.toLoad.length)return o.pending.length||s(),null;o.toLoad.forEach(i=>{this.loadOne(i)})}load(t,n,r){this.prepareLoading(t,n,{},r)}reload(t,n,r){this.prepareLoading(t,n,{reload:!0},r)}loadOne(t,n=""){const r=t.split("|"),s=r[0],o=r[1];this.read(s,o,"read",void 0,void 0,(i,a)=>{i&&this.logger.warn(`${n}loading namespace ${o} for language ${s} failed`,i),!i&&a&&this.logger.log(`${n}loaded namespace ${o} for language ${s}`,a),this.loaded(t,i,a)})}saveMissing(t,n,r,s,o,i={},a=()=>{},l=this.newestCloneHasLoadedNamespace||(d=>(d=(c=>(c=this.services)==null?void 0:c.utils)())==null?void 0:d.hasLoadedNamespace)()){var h;if(l&&!l(n)){this.logger.warn(`did not save key "${r}" as the namespace "${n}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");return}if(!(r==null||r==="")){if((h=this.backend)!=null&&h.create){const f={...i,isUpdate:o},y=this.backend.create.bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&y.length<6)try{let v;this.callbackApi===!1||y.length===5?v=y(t,n,r,s,f):v=y(t,n,r,s),v&&typeof v.then=="function"?v.then(x=>a(null,x)).catch(a):a(null,v)}catch(v){a(v)}else y(t,n,r,s,a,f)}!t||!t[0]||this.store.addResource(t[0],n,r,s)}}}const Vi=()=>({debug:!1,initAsync:!0,ns:["translation"],defaultNS:["translation"],fallbackLng:!1,fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:"all",preload:!1,keySeparator:".",nsSeparator:":",pluralSeparator:"_",contextSeparator:"_",enableSelector:!1,partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:"fallback",saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!1,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:e=>{let t={};if(typeof e[1]=="object"&&(t=e[1]),A(e[1])&&(t.defaultValue=e[1]),A(e[2])&&(t.tDescription=e[2]),typeof e[2]=="object"||typeof e[3]=="object"){const n=e[3]||e[2];Object.keys(n).forEach(r=>{t[r]=n[r]})}return t},interpolation:{escapeValue:!0,prefix:"{{",suffix:"}}",formatSeparator:",",unescapePrefix:"-",nestingPrefix:"$t(",nestingSuffix:")",nestingOptionsSeparator:",",maxReplaces:1e3,skipOnVariables:!0},cacheInBuiltFormats:!0}),yc=e=>(A(e.ns)&&(e.ns=[e.ns]),A(e.fallbackLng)&&(e.fallbackLng=[e.fallbackLng]),A(e.fallbackNS)&&(e.fallbackNS=[e.fallbackNS]),e.supportedLngs&&!e.supportedLngs.includes("cimode")&&(e.supportedLngs=e.supportedLngs.concat(["cimode"])),e),cs=()=>{},vc=e=>{const t=Vi(),n={...t,...e};return n.interpolation={...t.interpolation,...e.interpolation},typeof n.overloadTranslationOptionHandler!="function"&&(n.overloadTranslationOptionHandler=t.overloadTranslationOptionHandler),n},wc=e=>{const t=[].concat(e.supportedLngs||[],e.preload||[]);t.push(...Object.keys(e.resources||{}));const n=e.fallbackLng;return A(n)||Array.isArray(n)?t.push(...[].concat(n)):n&&typeof n=="object"&&Object.keys(n).forEach(r=>{r!=="default"&&t.push(r),t.push(...[].concat(n[r]))}),t},Ko=(e,t)=>{var n;return!A(t)||Mf(t)||(n=e.configuredLngs)!=null&&n.has(t)?!1:(e.logger.once(`lng:${t}`,"warn",`refused the language code '${t.slice(0,64)}' from lng, changeLanguage(), the language detector or loadLanguages(): it is not configured and has other characters than letters, digits, '-', '_', '@' and '.' (or '..', or more than 128). List it in supportedLngs to use it`),!0)},sm=e=>{Object.getOwnPropertyNames(Object.getPrototypeOf(e)).forEach(n=>{typeof e[n]=="function"&&(e[n]=e[n].bind(e))})};class Cr extends go{constructor(t={},n){if(super(),this.userOptions=yc(t),this.options=vc(this.userOptions),this.services={postProcessors:Object.create(null)},this.logger=new Dr(null,this.options),this.modules={external:[]},sm(this),n&&!this.isInitialized&&!t.isClone){if(!this.userOptions.initAsync)return this.init(t,n),this;setTimeout(()=>{this.init(t,n)},0)}}init(t={},n){var c;this.isInitializing=!0,typeof t=="function"&&(n=t,t={}),t.defaultNS==null&&t.ns&&(A(t.ns)?t.defaultNS=t.ns:t.ns.includes("translation")||(t.defaultNS=t.ns[0])),yc(t);const r={...this.userOptions,...t};this.options=vc({...this.options,...t}),r.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=r.keySeparator),r.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=r.nsSeparator),this.options.isClone||(this.configuredLngs=new Set([...this.configuredLngs||[],...wc(r)]));const s=d=>d?typeof d=="function"?new d:d:null;if(!this.options.isClone){this.logger.init(s(this.modules.logger),this.options);const{logger:d}=this;(c=this.pendingWarnings)==null||c.forEach(v=>this.logger.warn(v)),this.pendingWarnings=void 0;let h;this.modules.formatter?h=this.modules.formatter:h=em;const f=new uc(this.options,d);this.store=new lc(this.options.resources,this.options,d);const y=this.services;y.logger=d,y.resourceStore=this.store,y.languageUtils=f,y.pluralResolver=new Qf(f,{prepend:this.options.pluralSeparator},d),h&&(y.formatter=s(h),y.formatter.init&&y.formatter.init(y,this.options),this.options.interpolation.format=y.formatter.format.bind(y.formatter)),y.interpolator=new mc(this.options,d),y.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this),reloadResources:this.reloadResources.bind(this)},y.backendConnector=new rm(s(this.modules.backend),y.resourceStore,y,this.options),y.backendConnector.on("*",(v,...x)=>{this.emit(v,...x)}),this.modules.languageDetector&&(y.languageDetector=s(this.modules.languageDetector),y.languageDetector.init&&y.languageDetector.init(y,this.options.detection,this.options),y.languageDetector.async&&_i(y.languageDetector)===void 0&&this.logger.deprecate("languageDetector: set callbackApi to declare how the async detect() answers (true: detect(callback); false: detect() returns a promise); guessing it from the number of parameters is deprecated")),this.modules.i18nFormat&&(y.i18nFormat=s(this.modules.i18nFormat),y.i18nFormat.init&&y.i18nFormat.init(this)),this.translator=new Ys(this.services,this.options),this.translator.on("*",(v,...x)=>{this.emit(v,...x)}),this.modules.external.forEach(v=>{v.init&&v.init(this)})}if(this.format=this.options.interpolation.format,n||(n=cs),this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){const d=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);d.length>0&&d[0]!=="dev"&&(this.options.lng=d[0])}!this.services.languageDetector&&!this.options.lng&&this.logger.warn("init: no languageDetector is used and no lng is defined"),["getResource","hasResourceBundle","getResourceBundle","getDataByLanguage"].forEach(d=>{this[d]=(...h)=>this.store[d](...h)}),["addResource","addResources","addResourceBundle","removeResourceBundle"].forEach(d=>{this[d]=(...h)=>(this.store[d](...h),this)});const a=sr(),l=()=>{const d=(h,f)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn("init: i18next is already initialized. You should call init just once!"),this.isInitialized=!0,this.options.isClone||this.logger.log("initialized",this.options),this.emit("initialized",this.options),a.resolve(f),n(h,f)};if((this.languages||this.isLanguageChangingTo)&&!this.isInitialized)return d(null,this.t.bind(this));this.changeLanguage(this.options.lng,d)};return this.options.resources||!this.options.initAsync?l():setTimeout(l,0),a}loadResources(t,n=cs){var o,i;let r=n;const s=A(t)?t:this.language;if(typeof t=="function"&&(r=t),!this.options.resources||this.options.partialBundledLanguages){if((s==null?void 0:s.toLowerCase())==="cimode"&&(!this.options.preload||this.options.preload.length===0))return r();const a=[],l=c=>{if(!c||c==="cimode")return;this.services.languageUtils.toResolveHierarchy(c).forEach(h=>{h!=="cimode"&&(a.includes(h)||a.push(h))})};s?l(s):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(d=>l(d)),(i=(o=this.options.preload)==null?void 0:o.forEach)==null||i.call(o,c=>l(c)),this.services.backendConnector.load(a,this.options.ns,c=>{!c&&!this.resolvedLanguage&&this.language&&this.setResolvedLanguage(this.language),r(c)})}else r(null)}reloadResources(t,n,r){const s=sr();if(typeof t=="function"&&(r=t,t=void 0),typeof n=="function"&&(r=n,n=void 0),!t){const o=Object.keys(this.services.backendConnector.state).map(i=>i.split("|")[0]);t=[...new Set([...this.languages||[],...o])].filter(i=>i!=="cimode")}return n||(n=this.options.ns),r||(r=cs),this.services.backendConnector.reload(t,n,o=>{s.resolve(),r(o)}),s}use(t){if(!t)throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");if(!t.type)throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");const n=r=>{if(this.modules[r]&&this.modules[r]!==t){const s=`use: this ${r} replaces the ${r} passed to an earlier use() call; only one ${r} is used per instance`;this.isInitializing||this.isInitialized?this.logger.warn(s):(this.pendingWarnings=this.pendingWarnings||[]).push(s)}this.modules[r]=t};return t.type==="backend"&&n("backend"),(t.type==="logger"||t.log&&t.warn&&t.error)&&(this.modules.logger=t),t.type==="languageDetector"&&n("languageDetector"),t.type==="i18nFormat"&&n("i18nFormat"),t.type==="postProcessor"&&(this.services.postProcessors[t.name]=t),t.type==="formatter"&&n("formatter"),t.type==="3rdParty"&&this.modules.external.push(t),this}hydrate(t,n){return this.options.isClone?this:this.services.resourceStore?(t&&!this.initializedStoreOnce&&(this.services.resourceStore.data=t,Object.values(t).forEach(r=>{Object.keys(r).forEach(s=>{this.options.ns.includes(s)||this.options.ns.push(s)})}),this.initializedStoreOnce=!0,this.isInitialized=!0),n&&!this.initializedLanguageOnce&&(this.changeLanguage(n),this.initializedLanguageOnce=!0),this):(this.logger.warn("hydrate: call init() first, the instance has no resource store yet"),this)}setResolvedLanguage(t){if(!(!t||!this.languages)&&!["cimode","dev"].includes(t)){for(let n=0;n<this.languages.length;n++){const r=this.languages[n];if(!["cimode","dev"].includes(r)&&this.store.hasLanguageSomeTranslations(r)){this.resolvedLanguage=r;break}}!this.resolvedLanguage&&!this.languages.includes(t)&&this.store.hasLanguageSomeTranslations(t)&&(this.resolvedLanguage=t,this.languages.unshift(t))}}changeLanguage(t,n){this.isLanguageChangingTo=t;const r=sr();this.emit("languageChanging",t);const s=a=>{this.language=a,this.languages=this.services.languageUtils.toResolveHierarchy(a),this.resolvedLanguage=void 0,this.setResolvedLanguage(a)},o=(a,l)=>{l?this.isLanguageChangingTo===t&&(s(l),this.translator.changeLanguage(l),this.isLanguageChangingTo=void 0,this.emit("languageChanged",l),this.logger.log("languageChanged",l)):this.isLanguageChangingTo=void 0,r.resolve((...c)=>this.t(...c)),n&&n(a,(...c)=>this.t(...c))},i=a=>{var h,f;!t&&!a&&this.services.languageDetector&&(a=[]);const{supportedLngs:l}=this.options;if(a&&!l){const y=[].concat(a).filter(v=>!Ko(this,v));y.length<[].concat(a).length&&(a=y)}const c=A(a)?a:a&&a[0];let d=this.store.hasLanguageSomeTranslations(c)?c:this.services.languageUtils.getBestMatchFromCodes(A(a)?[a]:a);l&&Ko(this,d)&&(d=this.services.languageUtils.getBestMatchFromCodes([])),d&&(this.language||s(d),this.translator.language||this.translator.changeLanguage(d),(f=(h=this.services.languageDetector)==null?void 0:h.cacheUserLanguage)==null||f.call(h,d)),this.loadResources(d,y=>{o(y,d)})};if(!t&&this.services.languageDetector&&!this.services.languageDetector.async)i(this.services.languageDetector.detect());else if(!t&&this.services.languageDetector&&this.services.languageDetector.async){const a=_i(this.services.languageDetector);a===!1||a===void 0&&this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(i):this.services.languageDetector.detect(i)}else i(t);return r}getFixedT(t,n,r,s){const o=s==null?void 0:s.scopeNs,i=(a,l,...c)=>{let d;typeof l!="object"?d=this.options.overloadTranslationOptionHandler([a,l].concat(c)):d={...l},d.lng=d.lng||i.lng,d.lngs=d.lngs||i.lngs;const h=d.ns!==void 0&&d.ns!==null;d.ns=d.ns||i.ns,d.keyPrefix!==""&&(d.keyPrefix=d.keyPrefix||r||i.keyPrefix);const f={...this.options,...d};Array.isArray(o)&&!h&&(f.ns=o),typeof d.keyPrefix=="function"&&(d.keyPrefix=an(d.keyPrefix,f));const y=this.options.keySeparator||".";let v;return d.keyPrefix&&Array.isArray(a)?v=a.map(x=>(typeof x=="function"&&(x=an(x,f)),`${d.keyPrefix}${y}${x}`)):(typeof a=="function"&&(a=an(a,f)),v=d.keyPrefix?`${d.keyPrefix}${y}${a}`:a),this.t(v,d)};return A(t)?i.lng=t:i.lngs=t,i.ns=n,i.keyPrefix=r,i}t(...t){return this.translator?this.translator.translate(...t):(this.logger.warn("t: called before init(); returning an empty string"),"")}exists(...t){var n;return(n=this.translator)==null?void 0:n.exists(...t)}setDefaultNamespace(t){var n;this.options.defaultNS=t,(n=this.translator)!=null&&n.options&&(this.translator.options.defaultNS=t)}hasLoadedNamespace(t,n={}){if(!this.isInitialized)return this.logger.warn("hasLoadedNamespace: i18next was not initialized",this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty",this.languages),!1;const r=n.lng||this.resolvedLanguage||this.languages[0],s=this.options?this.options.fallbackLng:!1,o=this.languages[this.languages.length-1];if(r.toLowerCase()==="cimode")return!0;const i=(c,d)=>{const h=this.services.backendConnector.state[`${c}|${d}`];return h===-1||h===0||h===2};if(n.precheck){const c=n.precheck(this,i);if(c!==void 0)return c}if(this.hasResourceBundle(r,t)||!this.services.backendConnector.backend||this.options.resources&&!this.options.partialBundledLanguages)return!0;const{languageUtils:a}=this.services,l=n.lng?a.isSupportedCode(r)&&a.toResolveHierarchy(r,!1)[0]:r;return!!((!l||i(l,t))&&(!s||i(o,t)))}loadNamespaces(t,n){const r=sr();return!this.options.ns||!this.services.backendConnector?(n&&n(),Promise.resolve()):(A(t)&&(t=[t]),t.forEach(s=>{this.options.ns.includes(s)||this.options.ns.push(s)}),this.loadResources(s=>{r.resolve(),n&&n(s)}),r)}loadLanguages(t,n){const r=sr();A(t)&&(t=[t]);const s=this.options.preload||[],o=t.filter(i=>!s.includes(i)&&!Ko(this,i)&&this.services.languageUtils.isSupportedCode(i));return o.length?(this.options.preload=s.concat(o),this.loadResources(i=>{r.resolve(),n&&n(i)}),r):(n&&n(),Promise.resolve())}dir(t){var s,o,i;if(t||(t=this.resolvedLanguage||(((s=this.languages)==null?void 0:s.length)>0?this.languages[0]:this.language)),!t)return"ltr";try{const a=new Intl.Locale(t);if(a&&a.getTextInfo){const l=a.getTextInfo();if(l&&l.direction)return l.direction}}catch{}const n=["ar","shu","sqr","ssh","xaa","yhd","yud","aao","abh","abv","acm","acq","acw","acx","acy","adf","ads","aeb","aec","afb","ajp","apc","apd","arb","arq","ars","ary","arz","auz","avl","ayh","ayl","ayn","ayp","bbz","pga","he","iw","ps","pbt","pbu","pst","prp","prd","ug","ur","ydd","yds","yih","ji","yi","hbo","men","xmn","fa","jpr","peo","pes","prs","dv","sam","ckb"],r=((o=this.services)==null?void 0:o.languageUtils)||new uc(Vi());return t.toLowerCase().indexOf("-latn")>1?"ltr":n.includes((i=r.getLanguagePartFromCode(t))==null?void 0:i.toLowerCase())||t.toLowerCase().indexOf("-arab")>1?"rtl":"ltr"}static createInstance(t={},n){const r=new Cr(t,n);return r.createInstance=Cr.createInstance,r}cloneInstance(t={},n=cs){const r=t.forkResourceStore;r&&(t={...t},delete t.forkResourceStore);const s={...this.options,preload:!1,...t,isClone:!0},o=new Cr(s);if(o.logger=t.debug!==void 0||t.prefix!==void 0?this.logger.clone(t):this.logger,["store","language"].forEach(a=>{o[a]=this[a]}),o.services={...this.services},o.services.postProcessors=Object.create(this.services.postProcessors),o.services.utils={...o.services.utils,hasLoadedNamespace:o.hasLoadedNamespace.bind(o),reloadResources:o.reloadResources.bind(o)},r){const a=c=>{const d=Array.isArray(c)?[...c]:{...c};return Object.keys(d).forEach(h=>{d[h]&&typeof d[h]=="object"&&(d[h]=a(d[h]))}),d},l=a(this.store.data);o.store=new lc(l,s,this.logger),o.services.resourceStore=o.store}if(t.interpolation){const l={...Vi().interpolation,...this.options.interpolation,...t.interpolation},c={...s,interpolation:l};o.services.interpolator=new mc(c,this.logger)}return o.configuredLngs=new Set([...this.configuredLngs||[],...wc(t)]),o.translator=new Ys(o.services,s),o.translator.on("*",(a,...l)=>{o.emit(a,...l)}),o.init(s,n),o.translator.options=s,o.translator.backendConnector.newestCloneHasLoadedNamespace=o.hasLoadedNamespace.bind(o),o}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}const Pe=Cr.createInstance();Pe.createInstance;Pe.dir;Pe.init;Pe.loadResources;Pe.reloadResources;Pe.use;Pe.changeLanguage;Pe.getFixedT;Pe.t;Pe.exists;Pe.setDefaultNamespace;Pe.hasLoadedNamespace;Pe.loadNamespaces;Pe.loadLanguages;const om=(e,t,n,r)=>{var o,i,a,l;const s=[n,{code:t,...r||{}}];if((i=(o=e==null?void 0:e.services)==null?void 0:o.logger)!=null&&i.forward)return e.services.logger.forward(s,"warn","react-i18next::",!0);Wn(s[0])&&(s[0]=`react-i18next:: ${s[0]}`),(l=(a=e==null?void 0:e.services)==null?void 0:a.logger)!=null&&l.warn?e.services.logger.warn(...s):console!=null&&console.warn&&console.warn(...s)},Cc=new WeakMap,im=new Set,js=(e,t,n,r)=>{var s;if(Wn(n)){let o=im;const i=((s=e==null?void 0:e.services)==null?void 0:s.logger)||e;if(qd(i)&&(o=Cc.get(i),o||Cc.set(i,o=new Set)),o.has(n))return;o.add(n)}om(e,t,n,r)},am=()=>{try{return!1}catch{return!1}},Zd=(e,t)=>()=>{e.isInitialized?t():e.once("initialized",()=>t())},Ui=(e,t,n)=>{e.loadNamespaces(t,Zd(e,n))},xc=(e,t,n,r)=>{if(Wn(n)&&(n=[n]),e.options.preload&&e.options.preload.indexOf(t)>-1)return Ui(e,n,r);n.forEach(s=>{e.options.ns.indexOf(s)<0&&e.options.ns.push(s)}),e.loadLanguages(t,Zd(e,r))},lm=(e,t,n={})=>!t.languages||!t.languages.length?(js(t,"NO_LANGUAGES","i18n.languages were undefined or empty",{languages:t.languages}),!0):t.hasLoadedNamespace(e,{lng:n.lng,precheck:(r,s)=>{if(n.bindI18n&&n.bindI18n.indexOf("languageChanging")>-1&&r.services.backendConnector.backend&&r.isLanguageChangingTo&&!s(r.isLanguageChangingTo,e))return!1}}),Wn=e=>typeof e=="string",qd=e=>typeof e=="object"&&e!==null,cm=/&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,um={"&amp;":"&","&#38;":"&","&lt;":"<","&#60;":"<","&gt;":">","&#62;":">","&apos;":"'","&#39;":"'","&quot;":'"',"&#34;":'"',"&nbsp;":" ","&#160;":" ","&copy;":"©","&#169;":"©","&reg;":"®","&#174;":"®","&hellip;":"…","&#8230;":"…","&#x2F;":"/","&#47;":"/"},dm=e=>um[e],pm=e=>e.replace(cm,dm);let hm={bindI18n:"languageChanged",bindI18nStore:"",transEmptyNodeValue:"",transSupportBasicHtmlNodes:!0,transWrapTextNodes:"",transKeepBasicHtmlNodesFor:["br","strong","i","p"],useSuspense:!0,unescape:pm,transDefaultProps:void 0};const fm=()=>hm;let ep;const mm=e=>{ep=e},gm=()=>ep,ym={type:"3rdParty",init(e){mm(e)}},vm=M.createContext();class wm{constructor(){this.usedNamespaces={}}addUsedNamespaces(t){t.forEach(n=>{this.usedNamespaces[n]||(this.usedNamespaces[n]=!0)})}getUsedNamespaces(){return Object.keys(this.usedNamespaces)}}const Cm=(e,t)=>{if(Wn(t))return t;if(qd(t)&&Wn(t.defaultValue))return t.defaultValue;if(typeof e=="function")return"";if(Array.isArray(e)){const n=e[e.length-1];return typeof n=="function"?"":n}return e},xm=e=>{var t;return`${e.language}|${e.resolvedLanguage}|${(t=e.languages)==null?void 0:t.join(",")}`},Sm=e=>new Proxy(e,{get:(t,n)=>n==="__original"?t:Reflect.get(t,n)}),km={t:Cm,ready:!1},bm=()=>()=>{},jm=(e,{bindI18n:t,bindI18nStore:n},r)=>(t&&e.on(t,r),n&&e.store.on(n,r),()=>{t&&e.off(t,r),n&&e.store.off(n,r)}),Sc=new WeakMap,kc=(e,t)=>{if(!t)return 0;let n=Sc.get(e);n||Sc.set(e,n=new Map);let r=0;return t.split(" ").forEach(s=>{n.has(s)||(n.set(s,0),e.on(s,()=>n.set(s,n.get(s)+1))),r+=n.get(s)}),r},Nm=(e,{bindI18n:t,bindI18nStore:n})=>kc(e,t)+kc(e.store,n),Ha=(e,t={})=>{var R,se,q;const{i18n:n}=t,{i18n:r,defaultNS:s}=M.useContext(vm)||{},o=n||r||gm();o&&!o.reportNamespaces&&(o.reportNamespaces=new wm),o||js(o,"NO_I18NEXT_INSTANCE","useTranslation: You will need to pass in an i18next instance by using initReactI18next or by passing it via props or context. In monorepo setups, make sure there is only one instance of react-i18next.");const i=M.useMemo(()=>{var D;return{...fm(),...(D=o==null?void 0:o.options)==null?void 0:D.react,...t}},[o,t]),{useSuspense:a,keyPrefix:l,bindI18n:c,bindI18nStore:d}=i,h=s||((R=o==null?void 0:o.options)==null?void 0:R.defaultNS),f=Wn(h)?[h]:h||["translation"],y=JSON.stringify(f),v=M.useMemo(()=>f,[y]);(q=(se=o==null?void 0:o.reportNamespaces)==null?void 0:se.addUsedNamespaces)==null||q.call(se,v);const x=M.useCallback(D=>o?jm(o,{bindI18n:c,bindI18nStore:d},D):bm,[o,c,d]),F=M.useRef(),g=M.useCallback(()=>{if(!o)return km;const D=!!(o.isInitialized||o.initializedStoreOnce)&&v.every(O=>lm(O,o,i)),ie=t.lng||o.language,Je=Nm(o,i),fe=typeof l=="function"?an(l,{...o.options,ns:v}):l,W=F.current;if(W&&W.i18n===o&&W.ready===D&&W.lng===ie&&W.namespaces===v&&W.keyPrefix===fe&&W.revision===Je)return W;const P={t:o.getFixedT(ie,i.nsMode==="fallback"?v:v[0],l,{scopeNs:v}),i18n:o,ready:D,lng:ie,namespaces:v,keyPrefix:fe,revision:Je};return F.current=P,P},[o,v,l,i,t.lng]),[p,m]=M.useState(0);let{t:C,ready:S}=M.useSyncExternalStore(x,g,g),N;o&&a&&!S&&(N=new Promise(D=>{const ie=()=>D();t.lng?xc(o,t.lng,v,ie):Ui(o,v,ie)}),{t:C,ready:S}=g()),M.useEffect(()=>{if(o&&!S&&!a){const D=()=>m(ie=>ie+1);t.lng?xc(o,t.lng,v,D):Ui(o,v,D)}},[o,t.lng,v,S,a,p]);const b=o||{},L=M.useRef(null),T=M.useMemo(()=>{var j;const D=b,ie=xm(D);(((j=L.current)==null?void 0:j.original)!==D||L.current.lang!==ie)&&(L.current={original:D,lang:ie,wrapper:Sm(D)});const Je=L.current.wrapper,fe=!S&&!a?(...P)=>(js(o,"USE_T_BEFORE_READY","useTranslation: t was called before ready. When using useSuspense: false, make sure to check the ready flag before using t."),C(...P)):C,W=[fe,Je,S];return W.t=fe,W.i18n=Je,W.ready=S,W},[C,b,S,b.resolvedLanguage,b.language,b.languages]);if(o&&a&&!S)throw am()&&js(o,"SUSPENDED_WHILE_LOADING","useTranslation: suspended while translations are loading (useSuspense is true by default). Add a <Suspense> boundary above this component, or set react.useSuspense: false in the i18next init options. https://react.i18next.com/latest/usetranslation-hook"),N;return T},tp="react-roadmap:lang",Lm={tagline:"Elzero · {{n}} lessons",sections:"Sections · {{n}}",courseProgress:"Course progress",lessonsOf:"{{done}} of {{total}} lessons",lessonsOfPct:"{{done}} of {{total}} lessons · {{pct}}%",openMenu:"Open sections menu",roadmapSec:"Roadmap / Section {{n}}",light:"Light",dark:"Dark",toggleTheme:"Toggle theme",counter:"Section {{n}} · {{d}} of {{t}} done",lessonsRange:"Lessons {{a}}–{{b}} from Elzero's React playlist.",lessons:"lessons",lessonOne:"lesson",lessonOneRange:"Lesson {{a}} from Elzero's React playlist.",total:"total",completed:"completed",statusDone:"Completed",statusCur:"Current",statusSel:"Selected",topics:"Topics covered",examples:"Instructor's examples",steps:"Project steps",lessonCode:"Lesson code",source:"Source: elzero.org",assignments:"Assignments · lessons {{a}} to {{b}}",assignmentN:"Assignment {{n}}",watch:"Watch",closePlayer:"Close player",playlist:"Playlist",autoShort:"Autoplay",doneShort:"Done",completeShort:"Complete",autoNext:"Autoplay next",prevLesson:"Previous lesson",nextLesson:"Next lesson",markDone:"Mark complete",markUndone:"Mark not done",todoHint:"Lights up this step on your path",doneHint:"Step reached on your path",markAria:"Mark lesson {{n}} done",unmarkAria:"Mark lesson {{n}} not done",prev:"Previous section",next:"Next section",expand:"Expand sidebar",collapse:"Collapse sidebar",copy:"Copy code",copied:"Copied",fullscreen:"View code full screen",closeFs:"Close full screen",lessonLine:"Lesson {{n}} · {{title}}",linesN:"{{n}} lines",langLabel:"Language"},Em={tagline:"Elzero · {{n}} درسًا",sections:"الأقسام · {{n}}",courseProgress:"تقدّم الكورس",lessonsOf:"{{done}} من {{total}} درسًا",lessonsOfPct:"{{done}} من {{total}} درسًا · {{pct}}%",openMenu:"افتح قائمة الأقسام",roadmapSec:"الخارطة / القسم {{n}}",light:"فاتح",dark:"داكن",toggleTheme:"تبديل المظهر",counter:"القسم {{n}} · أنجزت {{d}} من {{t}}",lessonsRange:"الدروس {{a}}–{{b}} من قائمة React لدى Elzero.",lessons:"دروس",lessonOne:"درس",lessonOneRange:"الدرس {{a}} من قائمة React لدى Elzero.",total:"إجمالًا",completed:"مكتمل",statusDone:"مكتمل",statusCur:"الحالي",statusSel:"المحدد",topics:"المواضيع المشروحة",examples:"أمثلة المدرّس",steps:"خطوات المشروع",lessonCode:"كود الدرس",source:"المصدر: elzero.org",assignments:"التكليفات · الدروس من {{a}} إلى {{b}}",assignmentN:"التكليف {{n}}",watch:"شاهد",closePlayer:"إغلاق المشغّل",playlist:"قائمة التشغيل",autoShort:"تلقائي",doneShort:"تم",completeShort:"إكمال",autoNext:"تشغيل التالي تلقائيًا",prevLesson:"الدرس السابق",nextLesson:"الدرس التالي",markDone:"تحديد كمكتمل",markUndone:"إلغاء الإكمال",todoHint:"يضيء هذه الخطوة في مسارك",doneHint:"تم بلوغ الخطوة في مسارك",markAria:"تحديد الدرس {{n}} كمكتمل",unmarkAria:"إلغاء إكمال الدرس {{n}}",prev:"القسم السابق",next:"القسم التالي",expand:"توسيع الشريط الجانبي",collapse:"طيّ الشريط الجانبي",copy:"نسخ الكود",copied:"تم النسخ",fullscreen:"عرض الكود بملء الشاشة",closeFs:"إغلاق ملء الشاشة",lessonLine:"الدرس {{n}} · {{title}}",linesN:"{{n}} سطرًا",langLabel:"اللغة"};let _a="en";try{const e=new URLSearchParams(location.search).get("lang"),t=localStorage.getItem(tp);_a=e==="ar"||e==="en"?e:t==="ar"?"ar":"en"}catch{}Pe.use(ym).init({resources:{en:{translation:Lm},ar:{translation:Em}},lng:_a,fallbackLng:"en",interpolation:{escapeValue:!1}});const np=e=>{document.documentElement.lang=e,document.documentElement.dir=e==="ar"?"rtl":"ltr";try{localStorage.setItem(tp,e)}catch{}};np(_a);const Rm="modulepreload",Pm=function(e,t){return new URL(e,t).href},bc={},Tm=function(t,n,r){let s=Promise.resolve();if(n&&n.length>0){const i=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=Promise.allSettled(n.map(c=>{if(c=Pm(c,r),c in bc)return;bc[c]=!0;const d=c.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!r)for(let v=i.length-1;v>=0;v--){const x=i[v];if(x.href===c&&(!d||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${h}`))return;const y=document.createElement("link");if(y.rel=d?"stylesheet":Rm,d||(y.as="script"),y.crossOrigin="",y.href=c,l&&y.setAttribute("nonce",l),document.head.appendChild(y),d)return new Promise((v,x)=>{y.addEventListener("load",v),y.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return s.then(i=>{for(const a of i||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},Am=[{name:"Introduction & Setup",episodeRange:[1,6]},{name:"JSX & Components",episodeRange:[7,10]},{name:"Props",episodeRange:[11,19]},{name:"Rendering & Lists",episodeRange:[20,28]},{name:"Events",episodeRange:[29,32]},{name:"State",episodeRange:[33,45]},{name:"Routing",episodeRange:[46,47]}],Fm=[{episode:1,title:"Introduction To The Course",section:"Introduction & Setup",videoId:"PmZdQ4MiqwQ",url:"https://www.youtube.com/watch?v=PmZdQ4MiqwQ",duration:"12:18",summary:"Course kickoff: why Elzero made a React course now, why React (huge community, job market, moderate learning curve made easier in the AI era), and how to learn in the age of AI. He announces assignments after each group of lessons, section challenges, a final big practical project, and a written version of the course on the Elzero platform with all lesson code linked in each video description.",topics:[{title:"Why React",detail:"Very popular library with great support, a large community and many learning resources; in demand at companies and on freelance platforms (Egypt, Gulf, Europe). Learning curve is moderate (steeper than Vue.js) but manageable with AI tools and a structured course."},{title:"How the course works",detail:"No pure theory: every concept is shown in a practical example. Assignments after each group of lessons, challenges per section, and one major practical project at the end. All code is on the Elzero platform, linked from each video description. A written (text + images) version of the course will also be published."},{title:"Learning in the AI era",detail:"Write the code yourself the first time instead of letting AI generate it; use AI to re-explain anything unclear (once, twice, ten times, with drawings). Solve assignments yourself; if stuck, ask AI for a hint (what to look for), never for the solution. Never use code you do not understand."},{title:"Concepts over memorization",detail:"Learn the concept behind a command (e.g. 'this installs a library') rather than the exact command, so you can adapt when tools change. Skip nothing: any point you miss, take to an AI tool until it is clear."}],instructorExamples:["PHP frameworks era (Yii, Symfony, Laravel): people chose frameworks by availability of learning resources; today React has abundant resources, and AI removes that problem entirely.","A command that installs a library may change over time; if you learned the concept ('download a library') you look up the new command instead of being stuck."],projectSteps:[],note:"Pure orientation video; no code."},{episode:2,title:"What You Need to Know Before You Start",section:"Introduction & Setup",videoId:"vXL-E4JLPj8",url:"https://www.youtube.com/watch?v=vXL-E4JLPj8",duration:"5:40",summary:"What you need to know before starting: the front-end developer role and the exact prerequisite skills. Required: HTML, CSS and solid JavaScript fundamentals. Optional but useful: TypeScript, command line, Git & GitHub. He stresses reviewing specific JavaScript concepts because they are used constantly in React.",topics:[{title:"What a front-end developer does",detail:"Responsible for the front interface you see on any website. React is one of the technologies on the front-end learning path."},{title:"Required: HTML, CSS, JavaScript",detail:"Non-negotiable. Learning React without JavaScript means learning a library and programming logic at the same time, which doubles the difficulty and breaks understanding."},{title:"JavaScript concepts to master first",detail:"Review the JS fundamentals and anything you missed (arrays, functions, objects, destructuring, modules etc.) because they are used heavily in React; use ChatGPT or the Elzero JS course to fill gaps."},{title:"Optional skills",detail:"TypeScript ('JavaScript with types' — watch the first video of the channel's TS course), the command-line course (nice to have; commands used in the course are explained anyway), Git & GitHub (essential life skills; not required before React, but the course is a good chance to practice pushing your work)."},{title:"HTML/CSS depth",detail:"Concepts matter, but no deep dive needed: you will see a different way of writing them in React (JSX)."}],instructorExamples:["Someone who learned the big Elzero front-end course may have missed concepts across its many videos; this is the moment to review them before React."],projectSteps:[],note:"Orientation video; no code. No specific JS concept list is enumerated on screen in the transcript beyond 'the fundamentals'."},{episode:3,title:"Setting Up The Development Environment",section:"Introduction & Setup",videoId:"EWfxlhtcqTE",url:"https://www.youtube.com/watch?v=EWfxlhtcqTE",duration:"7:00",summary:"Setting up the development environment: the code editor, Node.js, Git Bash, browser, editor extensions (code formatter, ESLint, React Developer Tools), and verifying everything with version checks from the terminal.",topics:[{title:"Code editor and browser",detail:"VS Code to open the project folder and edit files (any editor works; learn the concept and find the equivalent) and a modern browser like Chrome to view the result."},{title:"Node.js and npm",detail:"Node.js (choose a recent supported LTS) runs the development tools and everything added while learning React; npm comes bundled with it to install libraries and run project commands. Vite, the build tool used to create the React project, also runs on Node."},{title:"Git Bash (Windows)",detail:"Optional but recommended: the bash terminal where Git commands are written; PowerShell also works."},{title:"Editor extensions",detail:"Prettier (formats messy, inconsistent code), ESLint (flags code that violates the project's coding rules), Error Lens (optional: shows error messages inline next to the line), and the React Developer Tools browser extension (inspect the React app's components in the browser). More extensions come later, introduced exactly when needed."},{title:"Verify the setup",detail:"Open a new terminal in VS Code (Terminal > New Terminal, choose Git Bash from the arrow next to the +) and run node --version and npm --version. If a version prints for each, the tools are ready. If a command is unknown, recheck the Node.js install and open a fresh terminal; if Vite later asks for a newer Node, upgrade to a supported LTS."}],instructorExamples:["Searching the Extensions tab for an extension by name and installing it.","Checking installed tool versions from the terminal before starting."],projectSteps:[],note:"Tool and extension names verified against the official written lesson (elzero.org/text-courses/reactjs/introduction/development-environment): VS Code, Chrome, Node.js LTS, npm, Git For Windows (Git Bash), Prettier, ESLint, Error Lens (optional), React Developer Tools.",examples:["Searching the Extensions tab for an extension by name and installing it.","Running node --version and npm --version in Git Bash inside VS Code to confirm the toolchain."]},{episode:4,title:"Creating Your First React App",section:"Introduction & Setup",videoId:"FaSRY19XOBY",url:"https://www.youtube.com/watch?v=FaSRY19XOBY",duration:"10:39",summary:"Creating the first React app with the Vite build tool: folder organization, npm create vite@latest, picking React + JavaScript + ESLint, running the dev server, the cd/pwd/npm run dev workflow, and why you must always know which folder your terminal is in.",topics:[{title:"Project folder organization",detail:"One main folder (his: Documents/ReactJS) holding all course projects as subfolders. Always know your current directory before running commands so you don't install libraries in the wrong place."},{title:"Build tools and Vite",detail:"A build tool (Vite, French for 'quick') installs React with all its requirements and saves setup time. React can be installed without it, but the tool handles the difficult parts. @latest pulls the current latest version — be aware versions change over time; for a client project on an old version, install that same version."},{title:"npm = Node Package Manager",detail:"Like the Windows program manager, but for packages: install, remove, update."},{title:"Creating the app",detail:"npm create vite@latest, project name 'fundamentals', framework React, language JavaScript for now (TypeScript later), linter ESLint; let it install and start the dev server. Ctrl+C stops the server."},{title:"Daily workflow commands",detail:"cd <folder> (with Tab completion) to enter the project, pwd to print the working directory, npm run dev to start the dev server (localhost:5173), Ctrl+C to stop. The React DevTools extension shows a Components panel (with 'App') in browser Inspect."},{title:"Advanced tip",detail:"The create command accepts flags (e.g. -- --template react) to pass all choices at once."}],instructorExamples:["Running npm create vite@latest first in the Windows command prompt to prove it works everywhere, then switching to Git Bash.","Opening the running app, checking the Components tab in React DevTools.","Practice task: create 2-3 throwaway projects (even a Vue one to compare), edit the App text to your name, then delete them."],projectSteps:["Created the 'fundamentals' project inside the ReactJS folder","Ran the dev server and viewed the default Vite + React page","Edited the App component text (personalized sentence)","Stopped and restarted the server with cd/npm run dev"]},{episode:5,title:"Understanding And Managing Packages",section:"Introduction & Setup",videoId:"oLkthLKyjIs",url:"https://www.youtube.com/watch?v=oLkthLKyjIs",duration:"6:14",summary:"What a package is and how to manage packages in the project: npm install / npm uninstall (npm i), where packages land (node_modules), what npm changes in package.json and the lock file, and where npm scripts like 'dev' actually live.",topics:[{title:"What a package is",detail:"A ready-made software bundle you add to a project to perform a specific task, written by people who already handled the edge cases (e.g. date formatting with time zones). npmjs.com hosts ~4.5 million packages; each package page shows install instructions, GitHub repo, weekly downloads."},{title:"Install / uninstall",detail:"npm install <name> (short: npm i <name>) downloads the package, records it with its version in package.json dependencies, updates the lock file, and puts its files in node_modules. npm uninstall <name> removes it."},{title:"Location matters (applied)",detail:"Running npm install in the wrong folder (the parent ReactJS folder instead of the project) creates stray package.json/lock/node_modules there — demonstrated live, then cleaned up and re-run correctly inside fundamentals after cd fundamentals."},{title:"Where npm run dev comes from",detail:"The 'dev' command is a script defined in package.json's scripts section; it can even be launched from the editor's script runner, but the course sticks to typing it in Git Bash."}],instructorExamples:["date-fns as a throwaway example package: installed in the wrong place on purpose, removed, then installed correctly inside fundamentals and verified in package.json and node_modules.","npm run dev failing outside a project folder, proving scripts run from the project's package.json."],projectSteps:["Installed and removed the date-fns package to practice install/uninstall","Verified the dependency entry in package.json and files in node_modules"]},{episode:6,title:"Understanding The Project Structure",section:"Introduction & Setup",videoId:"z-uPdD3w5h8",url:"https://www.youtube.com/watch?v=z-uPdD3w5h8",duration:"6:53",summary:"Tour of the Vite React project structure: node_modules, public, .gitignore, config files, README, index.html with the #root div, and src/main.jsx rendering App.jsx into #root, with a diagram of the render flow. This is orientation only; real coding starts next.",topics:[{title:"node_modules",detail:"Holds all downloaded packages. Never upload it to GitHub (huge); anyone can rebuild it with npm install from package.json."},{title:"public folder",detail:"Files here are reachable by direct URL (e.g. /image.png). Contrasts with routed app pages, where the URL does not mirror the folder tree (routing preview)."},{title:".gitignore",detail:"Lists what Git must not upload (node_modules, log files) because they are machine-specific or reproducible."},{title:"Config & docs files",detail:"ESLint and Vite config files configure those tools; README.md is the first file a visitor reads — put run instructions and notes there."},{title:"The render chain",detail:`index.html contains <div id="root">. src/main.jsx selects that element with document.getElementById('root') and renders the App component (imported from App.jsx) into it. App.jsx holds the page content; App.css styles App, index.css holds general styles. Saving a style change updates the page instantly.`}],instructorExamples:["Editing a general style in index.css to an ugly color to watch it apply live.","A generated diagram showing: index.html container → main.jsx renders App.jsx → into #root → browser displays the result."],projectSteps:[],note:"Theory tour; he explicitly says all of it will be re-explained while writing real code."},{episode:7,title:"Introduction To JSX",section:"JSX & Components",videoId:"97NdOeGCpfQ",url:"https://www.youtube.com/watch?v=97NdOeGCpfQ",duration:"9:43",summary:"First real JSX: clearing the default files, writing the App component from scratch, exporting/importing it, the single-root-element rule and Fragments, applying CSS via a className from an imported CSS file, and how to read unfamiliar JSX you find online.",topics:[{title:"Editor setup for teaching",detail:"Terminal moved to external Git Bash, mini-map hidden, high zoom for mobile viewers; learners can keep the normal VS Code terminal."},{title:"What JSX is",detail:"JavaScript XML: a syntax extension that lets you write HTML inside JavaScript. Files use the .jsx extension."},{title:"First component",detail:"Cleared App.css/index.css content, then wrote function App() returning an <h1>Learn React</h1>, and export default App. main.jsx imports it and renders it into #root. Alternative: export default function App() inline — he prefers define-then-export for organization."},{title:"One root element rule",detail:"Returning an <h1> plus a <p> errors: JSX must return a single parent. Fix 1: wrap in a <div>. Fix 2: a Fragment (<>...</>) groups elements without adding a real element to the DOM — shown in Inspect that no div is added."},{title:"Styling in JSX",detail:"Styles come from the imported CSS file; the import line is what loads it — remove it and the styles disappear. Class is applied via React's attribute (className) referencing a class defined in App.css."}],instructorExamples:["Building App.jsx live: h1 'Learn React' + a paragraph, first causing the multi-element error, then fixing with a div, then with a Fragment.","Reading a stranger's JSX snippet from Google (div > header, paragraph, span inside a Fragment, inline style object) to get used to real-world code."],projectSteps:["Cleared the default Vite styles","Rewrote App.jsx from scratch with a heading and paragraph","Practiced div wrapper vs Fragment and styling via imported CSS"]},{episode:8,title:"JavaScript Inside JSX",section:"JSX & Components",videoId:"X-uW8sMnBO8",url:"https://www.youtube.com/watch?v=X-uW8sMnBO8",duration:"4:27",summary:"Writing JavaScript inside JSX with curly braces: embedding variables and expressions, calling built-in methods, and a full mini-exercise with a course object whose values are rendered and computed in the markup. He stresses this exact pattern is what you will do all the time in React.",topics:[{title:"JS expressions in JSX",detail:"Any JavaScript can go inside { } in JSX: variables, arithmetic (50 * 50 renders 2500), and built-in methods like converting a string to upper case."},{title:"Editor hints",detail:"An unused-variable hint appears when you declare a variable without using it."},{title:"The course-data mini exercise",detail:"Create an object holding a course name, number of lessons (60) and per-lesson duration (10 minutes); render the values inside paragraphs with { }, including computed expressions like lessons * duration to show the total 600 minutes."},{title:"Why it matters",detail:"This simple render-data-into-markup pattern is the core of everyday React work; master it here."},{title:"Rule for JSX braces",detail:"Only expressions go inside { } in JSX: no variable declarations, no if statements. Prepare variables and calculations before the return; inside JSX place something that produces a value."}],instructorExamples:["50 * 50 inside braces rendering 2500.","A string converted to upper case with a built-in method inside JSX.","course = { name, lessons: 60, lessonDuration: 10 } rendered as: course name, lessons count, and lessons * 10 = 600 total minutes."],projectSteps:["Built the course-info JSX snippet rendering object data and computed totals"],note:"The video's exact variable names are lost in auto-translation; the concept is confirmed by the official written lesson (elzero.org/text-courses/reactjs/introduction/javascript-inside-jsx), which uses const courseName = 'React' and const schoolName = 'Elzero Web School' rendered with { }, plus {2 + 3} -> 5 and a className={descriptionClass} attribute example."},{episode:9,title:"Start Using Components",section:"JSX & Components",videoId:"QOOE1syC-7s",url:"https://www.youtube.com/watch?v=QOOE1syC-7s",duration:"7:02",summary:"What a component is: a unit that gathers its code and logic in one place so it can be used once or many times. He builds the CourseCard component inside App.jsx, renders it once, then three times, revisiting the single-parent rule with div vs Fragment.",topics:[{title:"What a component is",detail:"A unit that isolates all code and logic for one piece of UI in a single place, reusable once or in many places, in the same file or its own file."},{title:"Why reuse matters",detail:"A header/footer/sidebar copied into every page means editing every page for one change. One component file imported everywhere: edit once, updates everywhere. Single-use components are also fine — separation itself has value."},{title:"Components nest",detail:"App itself is a component (the parent), rendered by main.jsx; components can contain other components."},{title:"Naming convention",detail:"Component names use PascalCase: every word starts with a capital letter (CourseCard)."},{title:"Rendering multiple components",detail:"Calling <CourseCard /> three times hits the same single-parent rule; wrap them in a div or a Fragment. Preview of the future: data from an API will be looped to render many cards."}],instructorExamples:["Site pages all importing the same header/footer/sidebar instead of duplicating them.","Rendering three CourseCards inside a div, then swapping to a Fragment and comparing the DOM in Inspect (Fragment adds no element)."],projectSteps:["Created function CourseCard in App.jsx reading from the course object (title, lessons, duration, added price: 100)","Emptied App to return just the CourseCard","Rendered one card, then three cards, practicing div wrapper vs Fragment"]},{episode:10,title:"Separating Components into Files",section:"JSX & Components",videoId:"KMBdcSgQ9og",url:"https://www.youtube.com/watch?v=KMBdcSgQ9og",duration:"5:24",summary:"Moving a component into its own file: why (too many components per file, organization, reuse elsewhere), creating src/components, moving CourseCard into CourseCard.jsx with export/import, understanding relative paths (./), and the fact that a default export can be imported under any name.",topics:[{title:"Why separate files",detail:"1) A page can't hold the code of dozens of components. 2) Organization: jump to any file with Ctrl+P instead of hunting through giant files. 3) Reuse: a component in its own file can be imported anywhere. Always ask 'why' before following any instruction — research or ask AI when nobody can answer."},{title:"The components folder",detail:"Create src/components (a common organizational convention, not enforced) and one .jsx file per component."},{title:"Move + export + import",detail:"Cut the CourseCard function into components/CourseCard.jsx, export default it, then import CourseCard in App.jsx — the editor auto-suggests the path. './' means the current file's location; '../' goes one level up."},{title:"Default exports are name-agnostic",detail:"With export default, the importing file may use any name and the code still works, because exactly one thing is exported. Renaming on import is sometimes used for consistency in big projects, but keep names matching for clarity."}],instructorExamples:["Ctrl+P file search to reach a component instantly.","Pause-and-think quiz: importing the default export under a different name still works — proven live."],projectSteps:["Created src/components/CourseCard.jsx and moved the component into it","Imported it in App.jsx and confirmed the three cards still render","Practice: create 2-3 more components, import them, then delete them"]},{episode:11,title:"Props Basics",section:"Props",videoId:"GUx89takPiA",url:"https://www.youtube.com/watch?v=GUx89takPiA",duration:"6:56",summary:"Props basics: the data a parent component sends to a child. He gives each of the four CourseCards its own data (title, lessons, price), shows the props object arriving in the child, and the string-vs-number distinction (quotes vs curly braces) tested with typeof.",topics:[{title:"What props are",detail:"Props (properties) are the data the parent component sends to the child component, which receives, processes and displays them. Here: App is the parent, CourseCard the child."},{title:"Sending props",detail:'Attributes on the JSX tag (title="HTML") are gathered by React into one object and passed to the component function as its parameter. The parameter can be named anything (props, courseDetails...).'},{title:"Inspecting props",detail:"console.log the parameter to see the gathered object in the browser console."},{title:"Strings vs numbers",detail:`title="HTML" sends a string; lessons={60} (curly braces) sends a number you can multiply later. Verified live with typeof: quoted value is 'string', braced value is 'number'.`}],instructorExamples:["Four course cards: HTML (30 lessons, 15 EGP), CSS (60 lessons, 35 EGP), JS (80 lessons, 50 EGP), React (70 lessons, 40 EGP).",'typeof test proving the difference between lessons="30" and lessons={30}.'],projectSteps:["Replaced the hard-coded course object with props-driven rendering","Gave each of the four CourseCards its own title, lessons and price","Logged the props object to the console to watch it arrive"]},{episode:12,title:"Build A Page And Organize Components",section:"Props",videoId:"Z7sMsqo6pjw",url:"https://www.youtube.com/watch?v=Z7sMsqo6pjw",duration:"9:36",summary:"Building a real page layout while practicing components: a components/layout folder with Header and Footer, a Navbar component nested inside Header, per-component CSS files, and why component-scoped CSS beats dumping everything in global styles.",topics:[{title:"Layout organization",detail:"As the site grows, group layout pieces (header, footer, sidebar) in components/layout/. Header.jsx returns a header element with a logo div ('Elzero Web School') and nav links (Home, Courses, About); Footer.jsx holds a single copyright paragraph."},{title:"Prettier in action",detail:"The formatter extension from lesson 3 re-indents the whole file on save (he prefers 2-space indentation; adjustable in settings)."},{title:"Import and compose in App",detail:"import Header/Footer into App.jsx, place Header above the courses and Footer below, inside the Fragment."},{title:"Component-scoped CSS",detail:"Header gets its own header.css imported by the component itself. Rationale: some pages (e.g. report pages) have no header, so global CSS would load unused selectors there; scoping means the styles load only where the component is used."},{title:"Component inside a component",detail:"The nav block is extracted into Navbar.jsx and rendered inside Header — practicing nested composition. nav/ul/li are plain HTML elements, unrelated to React itself."},{title:"Styling pass",detail:"Off-camera CSS: header background/colors, navbar list styling, body margin reset and font-family in index.css. Purely cosmetic, no React learning value — skippable."}],instructorExamples:["Header with logo 'Elzero Web School' and links Home / Courses / About.","Extracting the nav into Navbar and watching the page stay identical after the refactor."],projectSteps:["Created components/layout/ with Header.jsx and Footer.jsx","Extracted Navbar.jsx and nested it inside Header","Added header.css imported by the Header component","Basic CSS pass: header, navbar, body reset, footer, course cards"]},{episode:13,title:"Create Design And Discussion",section:"Props",videoId:"VqOqcn7c8dQ",url:"https://www.youtube.com/watch?v=VqOqcn7c8dQ",duration:"5:06",summary:"A pure review/design catch-up video: no new React. He shows the styling pass he did off-camera (courses grid with display:grid, 3 per row, more sample courses, navbar anchor scrolling to #courses, footer with dynamic year via JavaScript, card hover box-shadow) and explains which CSS file each style belongs in.",topics:[{title:"Where each style goes",detail:"Styles for something that exists only on the main page (the courses wrapper div) go in App.css; the main element used as a container on every page goes in index.css; body and other global rules also go in index.css. Per-component files (header.css, footer.css, CourseCard styles) stay with their components."},{title:"Page structure added",detail:"A main element wraps the page content below the header; the courses div gets class 'courses' and id 'courses' so navbar links can scroll to it via anchor."},{title:"Footer details",detail:"A JavaScript expression in JSX prints the current year next to 'All rights reserved'. Inline vs block elements: a strong (inline) sits beside text, a p (block) breaks to a new line — shown live when a paragraph removal changes the layout."},{title:"Card styling",detail:"A class on the course card plus CSS including a hover box-shadow. All lesson code is on the Elzero platform."}],instructorExamples:["Clicking the navbar Courses link to scroll to #courses (visible only on long pages).","Removing a paragraph in the footer and watching inline vs block behavior change the layout."],projectSteps:["Four+ sample courses with real data in a CSS grid, 3 per row","Navbar links, footer with dynamic year, card hover shadows","Assignment: reproduce this layout yourself and make it look even better; using AI for the cosmetic CSS is fine"],note:"Review video by design; all code is published on the Elzero platform."},{episode:14,title:"Destructuring Object Props",section:"Props",videoId:"8UftQ10Unmk",url:"https://www.youtube.com/watch?v=8UftQ10Unmk",duration:"4:06",summary:"Destructuring object props: breaking the incoming props object into individual variables, doing it inside the function body or directly in the parameter list, renaming a destructured key, and why order doesn't matter (names do).",topics:[{title:"Destructuring props",detail:"const { title, lessons, price } = props turns the incoming object into standalone variables; then use the bare names in JSX instead of props.title."},{title:"Destructuring in the parameter list",detail:"function CourseCard({ title, lessons, price }) does the same extraction at the function signature; React still sends one object — you are unpacking it, not receiving three separate values."},{title:"Renaming keys",detail:"{ title: courseName } renames during destructuring, useful when the incoming name could confuse or conflict."},{title:"Order is irrelevant",detail:"Destructuring matches by key name, so listing price before title changes nothing."}],instructorExamples:["Commenting out the props.* usage after switching to destructured variables and confirming the page still renders 30, 15, 35.","Renaming title to courseInfo mid-destructure and using the new name in the markup."],projectSteps:["Refactored CourseCard to destructure props, then moved destructuring into the parameter list"]},{episode:15,title:"Default Values For Props",section:"Props",videoId:"AmP65h3quI4",url:"https://www.youtube.com/watch?v=AmP65h3quI4",duration:"5:39",summary:"Default values for props: what happens when a prop is not sent (undefined), setting fallbacks in destructuring, and the crucial difference between a missing prop and an explicitly sent empty value.",topics:[{title:"Missing props are undefined",detail:"Adding a new course card with no attributes sends an empty object; every read prints undefined (shown six times in the console). This is plain JavaScript function behavior, not React magic — one more proof that solid JS pays off in React."},{title:"Default values in destructuring",detail:"{ title = 'Course Name', lessons = 0, price = 0 }: a missing prop falls back to its default; a sent prop always wins, whatever its type."},{title:"Missing vs explicitly empty",detail:"Sending price with an empty value (e.g. an empty string) is NOT the same as omitting it: the empty value is placed as-is (renders nothing), while an omitted key is undefined and triggers the default. Demonstrated with two cards: 'Unit Test' (lessons 10, no price → prints the 0 default) versus a card given an empty price (renders blank)."},{title:"Combining rename + default",detail:"{ title: courseName = '...' } renames and sets a fallback in one step; the equals sign simply follows the new name."}],instructorExamples:["New empty course card printing undefined for every field.","'Unit Test' course (10 lessons, no price) showing the price default 0 while a card with an explicitly empty price shows blank."],projectSteps:["Added default values to the CourseCard destructuring and tested missing vs empty props"]},{episode:16,title:"Passing Objects As Props",section:"Props",videoId:"mPsKlTicXF4",url:"https://www.youtube.com/watch?v=mPsKlTicXF4",duration:"8:33",summary:"Passing whole objects as props: define a course object in App, hand it to CourseCard as a single prop, then peel it open in the child — first reaching props.course.title, then destructuring the nested object, then a second destructure into final variables. Ends by defining two course objects and rendering two cards, previewing the data-driven pattern to come.",topics:[{title:"Passing an object as a prop",detail:"Instead of title=... lessons=... price=..., define const htmlCourse = { title, lessons, price } in the parent and pass course={htmlCourse}. The child receives a props object whose 'course' key holds the whole inner object."},{title:"Reading nested data step by step",detail:"First access props.course.title (object inside object). Then destructure the inner object out of props. Then destructure title/lessons/price out of that course object into usable variables."},{title:"Rename on pass",detail:"The prop name on the tag is your choice (course={htmlCourse}); what matters is what the child destructures."},{title:"Why this is the real pattern",detail:"Real apps hold many data objects; you pass each to its component. He defines two course objects (second one: 40 lessons, 25 price) and renders a card per object — the shape of the API-driven future."}],instructorExamples:["htmlCourse object passed as one prop, then unwrapped layer by layer with console checks at each stage.","Two course objects rendered as two cards through the same CourseCard."],projectSteps:["Refactored App to define course objects and pass them whole","Refactored CourseCard to destructure the nested course prop into variables","Rendered two object-driven cards"],note:"Auto-translation dropped many code identifiers (shown as placeholders); the concepts and access pattern (props → course → fields) are as demonstrated."},{episode:17,title:"Passing Objects Training",section:"Props",videoId:"d_hP8pqUCr0",url:"https://www.youtube.com/watch?v=d_hP8pqUCr0",duration:"4:50",summary:"A consolidation review of passing objects as props: re-deriving the two-stage destructure (pull course out of props, then pull title/lessons/price out of course), writing the course object inline inside the JSX tag, and re-applying default values when fields are missing.",topics:[{title:"Two-stage destructuring recap",detail:"Stage 1: const { course } = props (or { course } in the parameter list) pulls the inner object out. Stage 2: destructure title, lessons, price out of course. Same operation, two levels."},{title:"Inline objects in JSX",detail:"You can skip the named variable and write the object directly in the tag: course={{ title: 'JS', lessons: 60, price: 50 }}. The outer braces are JSX's 'run JavaScript' braces, the inner braces are the object literal — two different pairs."},{title:"Defaults again",detail:"A card with a missing price (React JS, no price) falls back to the destructuring defaults (price = 0); a fully empty object renders all defaults (none, 0, 0); a card with only a title (TypeScript) shows the title plus defaults."}],instructorExamples:["Building a third course (JS, 60 lessons, 50 EGP) inline in the tag with no variable.","An empty object prop rendering the full set of default values."],projectSteps:["Added third and fourth courses inline and verified defaults kick in for missing fields"],note:"Checkpoint lesson: he asks viewers to confirm 100% understanding before the course goes deeper."},{episode:18,title:"Spreading Props",section:"Props",videoId:"G2AGx8zzX88",url:"https://www.youtube.com/watch?v=G2AGx8zzX88",duration:"5:47",summary:"Spreading props: sending selected fields out of an object one by one, spreading the whole object with the spread operator, and what happens when an explicit attribute after the spread overrides a spread value.",topics:[{title:"Passing picked fields",detail:"Instead of the whole object, send only what you need: title={data.title} lessons={data.lessons}. The child destructures exactly those keys — same mechanics as before, drilled again deliberately."},{title:"Spreading a whole object",detail:"{...course} passes every key of the object as an individual prop. The child receives and destructures them exactly as if they were written out one by one."},{title:"Order matters when overriding",detail:"An explicit attribute placed after the spread wins over the spread value (e.g. {...course} duration={50}: the object has no duration, so 50 is added; a later explicit key overrides an earlier spread key of the same name)."},{title:"Lesson framing",detail:"Deliberately repetitive drilling of send → receive → destructure so the mechanics become automatic before real data work begins."}],instructorExamples:["Passing only title and lessons from the data object, commenting the rest.","Adding duration={50} after the spread so the child receives a key the object never had."],projectSteps:["Switched the cards between picked-fields passing and full-object spreading, verifying identical output"]},{episode:19,title:"The Children Prop",section:"Props",videoId:"C5mJgTjA7r4",url:"https://www.youtube.com/watch?v=C5mJgTjA7r4",duration:"7:23",summary:"The children prop: passing arbitrary content between a component's opening and closing tags, why it exists (cards that differ structurally, not just in data), converting self-closing tags to containers, and rendering props.children inside the component wherever you want it.",topics:[{title:"Why children exists",detail:"On the new Elzero platform some course cards differ structurally: one has challenges, another a count of applications, another an external link. Data props alone can't express per-card content differences — you need to pass content itself."},{title:"Self-closing vs container",detail:"<CourseCard /> is self-closing and can take no content. Writing <CourseCard> ... </CourseCard> turns it into a container like any HTML element."},{title:"Receiving children",detail:"React puts everything between the tags into props.children (a name React chose). Render {children} (via destructuring) anywhere in the component; its position in the card follows where you place it."},{title:"Children are optional and arbitrary",detail:"Some cards get content, others get none — both fine. Content can be any JSX: text, links, elements."}],instructorExamples:["The platform's course cards as the motivation: one shows 'This course has challenges', another a link to elzero.org labeled 'Elzero Course'.","Three cards: HTML card gets a link child, CSS course (cssCourse object: CSS, 50 lessons, 25 EGP) gets a text sentence, JS course (60 lessons, 28 EGP) gets nothing — all rendering correctly.","The price CSS accidentally coloring the injected link because it targeted 'the last element' — a styling aside, not a React issue."],projectSteps:["Converted CourseCard tags from self-closing to containers","Rendered {children} inside the card","Gave different children to different cards (link, note, none)"]},{episode:20,title:"Conditional Rendering",section:"Rendering & Lists",videoId:"yq4FctnSglI",url:"https://www.youtube.com/watch?v=yq4FctnSglI",duration:"11:45",summary:"Conditional rendering: building UI from conditions. Using an if/else before the return to prepare values, default values feeding the condition (no price → 0 → 'Free'), checking undefined for unsent props, and the ternary operator for inline conditions inside JSX (a normal if can't go inside JSX).",topics:[{title:"Conditional rendering idea",detail:"Display content based on a condition. He demonstrates with the price: if price equals 0 (its default when unsent), show 'Free'; otherwise show the price with the currency."},{title:"Prepare values with if/else before return",detail:"Declare a variable above the return, then if (price === 0) set it to 'Free', else set it to JSX containing the price and 'EGP'. Render the variable in the card."},{title:"undefined checks for unsent props",detail:"A course with no lessons attribute arrives as undefined; lessons === undefined means the person never wrote it, and the whole message can be swapped for a fallback sentence. console.log of each card's lessons proves the four values: 30, 50, 60, undefined."},{title:"Ternary operator inside JSX",detail:"Inside JSX you can't write a normal if statement; use the ternary: condition ? true-case : false-case. Applied to both price (0 → 'Free', else price + currency) and lessons (undefined → fallback message, else the count), then pasted inline into the markup."},{title:"Boolean props as an exercise",detail:"Rather than passing different paragraph content per course, pass a boolean prop and let the component decide what to render — left as the viewer's exercise (and effectively solved via the same conditional pattern)."}],instructorExamples:["Four courses: HTML (30, 15), CSS (50, 25), JS (60, no price → 'Free'), React JS (no lessons, no price → fallback message).","Console proof that an unsent lessons prop is literally undefined.","Copy-pasting the ternary from a scratch variable straight into the JSX, then shortening the text to keep the line readable."],projectSteps:["Implemented price condition (0 → 'Free') via if/else, then via inline ternary","Implemented lessons fallback via undefined check, then via inline ternary","Removed the scratch variables after inlining both ternaries"]},{episode:21,title:"Show and Hide Content",section:"Rendering & Lists",videoId:"C9XB0IMEX8k",url:"https://www.youtube.com/watch?v=C9XB0IMEX8k",duration:"6:52",summary:"Show/hide content with conditions, plus the solution to the previous exercise: a 'challenges' prop rendered as a yes/no message via ternary, and a featured-course badge rendered only when a boolean prop is set — done with a ternary returning null, then with the shorter && pattern.",topics:[{title:"Exercise solution: boolean-ish prop",detail:`Instead of passing content per card, pass challenges="yes" (or omit it). Inside the card: challenges === 'yes' ? 'Has challenges' : 'No challenges'. Cards without the prop read undefined and show the false case.`},{title:"Conditional element rendering",detail:"For a badge that should appear only on featured courses: pass a boolean prop (default false) and render { isFeatured ? <span>Featured</span> : null }. null renders nothing — no empty space, no placeholder."},{title:"The && shortcut",detail:"{ isFeatured && <span>Featured</span> } does the same job: if the left side is truthy, render the right side; otherwise render nothing. Equivalent to the ternary-with-null version."},{title:"Badge styling",detail:"The featured badge is styled with position absolute (top/right offsets) relative to the card — a simple orange label; exact values were improvised live."}],instructorExamples:[`All courses get challenges="yes" except the first, which omits the prop — console shows 'yes' three times and undefined once.`,"Marking the first two courses as featured and watching only their badges appear."],projectSteps:["Solved the challenges exercise with a ternary message","Added the featured-course badge with ternary/null, then refactored to &&"]},{episode:22,title:"Refining Course Cards",section:"Rendering & Lists",videoId:"7AiSw-hx9ZQ",url:"https://www.youtube.com/watch?v=7AiSw-hx9ZQ",duration:"7:59",summary:"A design pass on the course card: restructuring the markup (h3 title, lessons line, one info div grouping price and challenge message, special badge, styled 'Free' label) and writing the CSS live — a deliberate nostalgia/practice session, with the React logic unchanged.",topics:[{title:"Card markup cleanup",detail:"Drop the robotic labels ('course name is', 'price is'), promote the title to an h3, give the lessons count a class, and group price + challenge into one 'info' div. Multi-cursor editing (hold Alt) changes several lines at once."},{title:"Card CSS live",detail:"h3 margin-top reset, muted color for the lessons count, info div with a 1px top border, padding and centered alignment, and spacing tuned by eye."},{title:"Special badge",detail:".special with position: absolute, top/right offsets, orange background, white bold 12px text, small padding and rounded corners, positioned relative to the card."},{title:"Free label",detail:'The price ternary now renders a <span class="free">Free</span> for free courses versus the plain price + EGP for paid ones; the free styles reuse the badge code minus positioning, recolored green.'}],instructorExamples:["Alt + multi-select to strip repeated label text across lines.","Reusing the special-badge styles as the base for the free label."],projectSteps:["Restructured CourseCard markup (h3, lessons-count, info div)","Styled card, info row, special badge and free label","Verified the layout still adapts on mobile"],note:"CSS-focused episode; React logic untouched. He says styling sessions like this will be rare."},{episode:23,title:"Separating Course Data",section:"Rendering & Lists",videoId:"SdIhu8ZpU0w",url:"https://www.youtube.com/watch?v=SdIhu8ZpU0w",duration:"7:55",summary:"Separating the course data into its own file: building the course objects (now with isPublished and tags fields), exporting a courses array from data.js, importing it into App, and rendering cards by array index — ending with the key realization that manual index wiring is error-prone and needs a loop (next video).",topics:[{title:"Real apps are data-driven",detail:"The real-app pattern: you receive a set of data, process it, display it. This video lays the groundwork for everything after it."},{title:"Richer course objects",detail:"Each course object now holds title, lessons, price, isPublished (drives the badge condition) and tags. He notes you could derive 'has tags' from the data instead of a flag — left as something the viewer can now do."},{title:"data.js module",detail:"Create data.js (plain data, not code) and export const courses = [ ...objects... ]. Named export, imported in App to use the array. In a real project this role is played by a database/API — covered later in the course."},{title:"Rendering by index",detail:"courses[0], courses[1], courses[2] feed individual CourseCards (indexing starts at 0). Adding a third course means editing App again — he 'forgets' on purpose to show the flaw: data additions must display automatically, which a loop (next lesson) solves. In production the dashboard → database flow makes this moot."},{title:"Defaults still guard the data",detail:"A course with no price renders 'Free' via the zero default; writing price: 0 explicitly behaves the same because the condition keys on zero."}],instructorExamples:["console.log of courses[0].title and courses[1].title to verify the imported data.","Alt+Shift+Down to duplicate a course block for the third course (70→28 lessons edit).","Adding a course to data.js but forgetting to wire its index in App — the exact bug that motivates map()."],projectSteps:["Moved course objects into exported courses array in data.js","Imported the array in App and rendered three cards by index","Demonstrated the missing-card bug that loops will fix"]},{episode:24,title:"Rendering Courses With Map",section:"Rendering & Lists",videoId:"Tf-qRGX6bS4",url:"https://www.youtube.com/watch?v=Tf-qRGX6bS4",duration:"7:40",summary:"Rendering courses dynamically with map(): a refresher of the map higher-order function on numbers, then mapping the courses array to CourseCard components inside JSX, adding an id field and using it as the key prop. Adding a course to data.js now appears on the page automatically.",topics:[{title:"map refresher",detail:"map is a higher-order function that runs a function on every element of an array and returns a new array: numbers.map(n => n * 2) turns [1,2,3,4] into [2,4,6,8]. Arrow-function shorthand drops the parentheses and return. Review the JS course's map lesson first if shaky."},{title:"Returning elements unchanged",detail:"map can also return each element as-is — the exact pattern used for components: for every course in courses, return its CourseCard."},{title:"map inside JSX",detail:"Inside the JSX braces: { courses.map(course => <CourseCard key={course.id} course={course} />) }. No intermediate variable needed."},{title:"id and key",detail:"An id property is added to every course object in data.js; key={course.id} on each rendered card — keys will be explained deeply in the next lessons but are required now."},{title:"Dynamic by construction",detail:"Adding course #5 and #6 to data.js makes them appear instantly with zero markup changes — the dashboard → database → page flow of real apps."}],instructorExamples:["numbers.map(n => n * 2) printing 2, 4, 6, 8, then the same array returned unchanged.","Clicking through from courses.map to the data file to show nothing is invented.","Appending two new courses to data.js and watching both cards render."],projectSteps:["Added id to every course object","Replaced per-index cards with a single courses.map render","Passed key={course.id} on each CourseCard"]},{episode:25,title:"Understanding List Keys",section:"Rendering & Lists",videoId:"gSRMzXQBqvI",url:"https://www.youtube.com/watch?v=gSRMzXQBqvI",duration:"2:33",summary:"A short chat about list keys: the key is like a national ID that lets React identify each element regardless of its position in the list, so deletions and reorders render correctly. He also puts the course id into the DOM as card-<id> on each card div, and shows the console warning when the key is removed.",topics:[{title:"What the key is for",detail:"A unique identity per element (like a national ID). When course #5 (Git) is deleted, GitHub takes its visual spot, but React still knows which element is which through the key and re-renders correctly. Deleting, swapping and reordering are all tracked by key, not position."},{title:"Keys are required",detail:"Removing key={course.id} from the mapped CourseCard produces React's warning — the key must be present on list items."},{title:"Using the id in the DOM too",detail:"The object's id is also rendered into the card's HTML id via template literals: id={`card-${id}`}, producing card-1, card-2, ... — handy for inspecting that every element carries its identity."},{title:"Full understanding comes later",detail:"Deeper key experiments (why position-independent identity matters) are promised for later practical lessons."}],instructorExamples:["Deleting the Git course (#5) and watching GitHub (#6) slide into its place while React keeps identities straight.","Inspecting the rendered cards to see card-1 through card-6 in the DOM."],projectSteps:["Added id={`card-${id}`} to the CourseCard wrapper div"]},{episode:26,title:"Filtering Courses",section:"Rendering & Lists",videoId:"f6juP1NV23I",url:"https://www.youtube.com/watch?v=f6juP1NV23I",duration:"4:02",summary:"Filtering lists: the filter() higher-order function refresher, showing only special courses (HTML, React, GitHub), chaining filter().map() directly inside the JSX, and a second example filtering free courses (price === 0). He stresses this is plain JavaScript, not React magic.",topics:[{title:"filter() refresher",detail:"filter runs a condition on every element and returns only those that pass: courses.filter(course => course.isSpecial === true). Logged result: three courses — HTML, React, GitHub. (map, filter and reduce were the higher-order functions to review from the JS course.)"},{title:"Arrow shorthand",detail:"The concise body without braces/return works here exactly as with map."},{title:"Chaining filter + map in JSX",detail:"{ courses.filter(course => course.isSpecial).map(course => <CourseCard ... />) }: each course is checked, passers flow straight into map and render; failures drop out. One chain, or keep the filter in a separate variable above the return — both shown."},{title:"This is JavaScript, not React",detail:"filter and map are JS higher-order functions; React only renders what they return."},{title:"Second condition example",detail:"course.price === 0 filters the free courses — React comes out as the free one."}],instructorExamples:["specialCourses logged to the console: HTML, React, GitHub.","Swapping the isSpecial condition for price === 0 to show only free courses."],projectSteps:["Filtered the rendered list to special courses via filter().map() chain","Re-filtered by price === 0 to show only free courses"],note:"This episode's transcript was only available in the original Arabic; extracted directly from it."},{episode:27,title:"Handling Empty Lists",section:"Rendering & Lists",videoId:"RPUt1jhXrm4",url:"https://www.youtube.com/watch?v=RPUt1jhXrm4",duration:"6:38",summary:"Handling empty lists: when a filter matches nothing it returns an empty array, and the user needs a clear message instead of a blank area. Multi-line ternary formatting with wrapping parentheses, and the length > 0 condition deciding between the list and a 'no courses' message.",topics:[{title:"The empty-result problem",detail:"A user filters for free courses; if none match, filter returns an empty array and the page shows nothing — no way to tell whether it's empty or broken. You must handle this case with a message."},{title:"Multi-line ternary layout",detail:"For big true/false branches: condition on its own line, then ( true content ) and ( false content ) each wrapped in parentheses across lines. Pure formatting, keeps long JSX readable."},{title:"The length condition",detail:"filtered.length > 0 ? ( render the mapped cards ) : ( 'We have no big courses' message ). An empty array has length 0 — a reliable, explicit check."},{title:"Test data",detail:"'Big courses' = courses with lessons > 100 (none — triggers the empty message); changing to > 50 matches JS (70) and React (80) and renders the cards."}],instructorExamples:["Toggling the lessons threshold between 100 (empty message) and 50 (two cards) to prove both branches.","console proof that the filtered array's length is 0 when nothing matches."],projectSteps:["Filtered big courses and rendered them only when the result is non-empty","Added the empty-state message in the false branch"],note:"He points out this combined code would terrify a day-one learner — by this lesson you write it easily, which is the point of the step-by-step buildup."},{episode:28,title:"Create Stats Component",section:"Rendering & Lists",videoId:"pjVTmmIpb_I",url:"https://www.youtube.com/watch?v=pjVTmmIpb_I",duration:"7:33",summary:"Creating a Stats component: passing the courses array down and computing live counts — total courses (length), free courses (filter price, with the ?? fallback for a missing price key), and special courses (filter isSpecial) — more deliberate practice on props, destructuring and higher-order functions.",topics:[{title:"Stats component idea",detail:"A stats box above the courses showing numbers like total courses, free courses, special courses. New component, exported and rendered in App, receiving the courses array as a prop; destructured on receipt and console-verified."},{title:"Total count",detail:"courses.length is the total."},{title:"Free count with a data pitfall",detail:"courses.filter(c => c.price === 0).length undercounts: a course whose price key is missing entirely isn't 0, it's undefined. The default value from lesson 15 lives in CourseCard, not here — don't mix them up. Fix: nullish coalescing, (c.price ?? 0) === 0, so a missing price counts as free."},{title:"Special count",detail:"Same pattern with isSpecial === true: filter then length. Result on the current data: 6 total, 3 special."},{title:"Same defenses apply",detail:"If the incoming stats data itself could be empty/missing, apply the same guards (defaults, empty-state handling) learned for the cards."}],instructorExamples:["The free-count bug live: removing a course's price key makes the count wrong until ?? 0 fixes it.","Ctrl+click on the passed prop to jump to the data source."],projectSteps:["Created the Stats component and passed courses into it","Computed and displayed total, free and special course counts","Handled the missing-price case with ?? 0"],note:"Auto-translation dropped many code identifiers; the computations and the ?? fix are as demonstrated."},{episode:29,title:"Events Introduction",section:"Events",videoId:"AZDtlbnkbFI",url:"https://www.youtube.com/watch?v=AZDtlbnkbFI",duration:"2:22",summary:"Events introduction: the same events known from JavaScript (click, paste, select...) — nothing new. He wires a button's onClick to a function that prints the course name to the console, just to establish the idea before going deeper.",topics:[{title:"Events are the JS events you know",detail:"Click, paste, select-box changes — no new concept, now used inside React components."},{title:"First onClick",detail:"Define a function whose job is one action (here: print the course name to the console), then attach it to a button with onClick={functionName}. 'When I click it, run this function' — the naming says it."},{title:"Reading data from the closure",detail:"The handler prints the course's data from the surrounding scope — a first taste of handlers acting on component data."}],instructorExamples:["A button on the card that prints the course name on every click, right under the new stats box."],projectSteps:["Added a button to the course card and wired onClick to a console-logging function"],note:"Intro-only lesson by design."},{episode:30,title:"Passing Arguments To Event Handlers",section:"Events",videoId:"ehRNEYZSbdk",url:"https://www.youtube.com/watch?v=ehRNEYZSbdk",duration:"3:40",summary:"Passing arguments to event handlers: the terminology (onClick prop, event handler), why onClick={handler('msg')} fires immediately on render, and the arrow-function wrapper (onClick={() => handler('msg')}) that defers the call to click time. Two buttons send different messages to one shared handler.",topics:[{title:"Terminology",detail:"onClick is a prop you pass to React telling it what to execute when the event occurs; the function you trigger is the event handler — it performs an action when the chosen event happens. All covered before in the JS course."},{title:"The immediate-invocation trap",detail:"Writing onClick={handleClick('Hello')} calls the function while the component renders — it runs as soon as the page opens, before any click. Demonstrated live."},{title:"Arrow-function wrapper",detail:"onClick={() => handleClick('Hello')}: the arrow function does nothing at render time; on click it calls the handler with your argument. This is why handlers with arguments are always wrapped."},{title:"One handler, many senders",detail:"A 'Save Course' button sends 'Save Course' and a 'Share Course' button sends 'Share Course' to the same function, which prints whichever message arrived — the argument lets one handler serve many actions."}],instructorExamples:["The console message appearing on page load when the handler is passed with parentheses — the bug the arrow wrapper fixes.","Save and Share buttons both calling the same handler with different messages."],projectSteps:["Refactored the click handler to take a message parameter","Wired two buttons through arrow-function wrappers with different arguments"]},{episode:31,title:"Understanding The Event Object",section:"Events",videoId:"EFwc9fDexLw",url:"https://www.youtube.com/watch?v=EFwc9fDexLw",duration:"3:38",summary:"Understanding the event object: the handler automatically receives an event object on click, and from it you can read the event type (e.type → 'click', a PointerEvent) and the clicked element via e.currentTarget — then use it like any DOM element (textContent, className, add classes).",topics:[{title:"The event object arrives by itself",detail:"With onClick={showInfo} and function showInfo(e), React passes the event object on click — no argument passing needed. console.log(e) shows the full object in the console."},{title:"Reading the event",detail:"e.type is the event name ('click'); the object itself is a PointerEvent. Everything about what happened lives on it."},{title:"currentTarget",detail:"e.currentTarget is the element you clicked. Once you hold it, it's a normal DOM element: read its textContent, its className, or add a class to it — demonstrated by printing the button's text ('show event info') and class ('show')."},{title:"Why it matters",detail:"Knowing what event occurred and where lets you take different actions per event — the basis of games and complex interactions (click vs double-click vs right-click). Explained in depth in the JS course."}],instructorExamples:["Drilling into the logged event object to find type and currentTarget among its properties.","Reading the button's own text and class list from e.currentTarget."],projectSteps:["Replaced the two buttons with one 'Info' button","Logged and inspected the event object, its type and currentTarget"]},{episode:32,title:"Event Propagation",section:"Events",videoId:"DLN7diHRud0",url:"https://www.youtube.com/watch?v=DLN7diHRud0",duration:"3:42",summary:"Event propagation (bubbling): clicking a button inside a card fires both the button's handler and the card's onClick, because the event bubbles up through parents. Stopping it with e.stopPropagation() in the child's handler so only the button's action runs.",topics:[{title:"Bubbling",detail:"An event on a child element propagates upward through its parents. With onClick on the card and onClick on the button inside it, clicking the button triggers the button's function and then the card's function — the event keeps rising until it finds the parent's handler."},{title:"Demo setup",detail:"The card gets an onClick that logs a message; clicking anywhere on the card (including the button area) logs it — proof the click reaches the parent."},{title:"stopPropagation",detail:"In the child's handler, take the event parameter and call e.stopPropagation() — no autocomplete, memorize it. Now the button's click runs only the button's function; clicking elsewhere on the card still runs the card's function."},{title:"Why it's important",detail:"Far more important than it looks in this simple demo; the groundwork is being laid for later lessons where nested interactive elements are everywhere."}],instructorExamples:["Clicking the button and watching both messages log (button's, then card's) before the fix.","After stopPropagation: button click logs only its own message, card body click still logs the card's."],projectSteps:["Added a card-level onClick handler","Stopped the button's event from bubbling with e.stopPropagation()"]},{episode:33,title:"What Is State ?",section:"State",videoId:"ywmqJ5QZ5N4",url:"https://www.youtube.com/watch?v=ywmqJ5QZ5N4",duration:"7:24",summary:"What is state — the theory lesson. State is the current condition of a thing; in React it is the data React reserves for a component so it survives between renders. Shopping-cart and dark/light-mode examples, 'state is the component's memory', each component owns its state, and updating state makes React re-render just the affected part.",topics:[{title:"The word 'state'",detail:"Means the current condition of something (its meaning comes from context: state of California vs state of the application). In React: the state of a specific thing in your UI."},{title:"Shopping cart example",detail:"Add a product, keep browsing, add another; open the cart and everything is there; increase a product from 1 to 2 or remove it. The cart's contents persisting and updating is exactly the state idea."},{title:"Dark/light mode example",detail:"Flip the site from light to dark and it stays dark as you move between pages — the mode is stored in state."},{title:"State = component memory",detail:"Data React reserves for the component that travels with it between renders. Each component has its own state; a component with nothing changing needs no state at all."},{title:"Update → re-render",detail:"Updating state asks React to re-render the component — only the modified part, not the whole page. The likes counter picture: button → update function changes count 0→1 → React re-runs the component function, recalculates, and updates just that paragraph in the DOM to reflect the new data."},{title:"Theory is a warm-up",detail:"If none of this clicked yet, that's fine — it exists so the practical code in the next lessons feels familiar. Behind-the-scenes storage details come later."}],instructorExamples:["E-commerce cart: add products, change quantities, remove — state persists across pages.","Likes counter diagram: increase button, update function, count 0→1, paragraph re-rendered alone."],projectSteps:[],note:"This episode's transcript was only available in the original Arabic; extracted directly from it."},{episode:34,title:"Create A Counter With useState Hook",section:"State",videoId:"TtC0m3eL7GY",url:"https://www.youtube.com/watch?v=TtC0m3eL7GY",duration:"8:35",summary:"Building a counter with the useState hook: what useState returns (a value and its updater function), array destructuring to name them [count, setCount], the initial value, and wiring an Increase button — including why the updater is wrapped in its own function instead of being called directly in onClick.",topics:[{title:"Counter component setup",detail:"New Counter component file, exported and rendered in App below the courses; old demo data removed."},{title:"useState",detail:"import { useState } from 'react'. Calling useState(0) returns an array of two elements: the current value (starts at the initial value 0) and the function that manages that value. Curious learners can jump into React's source to see how it's built — not recommended for beginners."},{title:"Array destructuring",detail:"const [count, setCount] = useState(0) names the two returned elements. Changing the initial value to 20 makes the console show 20 — proof of which element is which."},{title:"The increase flow",detail:"A handleIncrease function calls setCount(count + 1); the button's onClick runs handleIncrease. Clicking increments 1, 2, 3...; a page refresh resets to the initial value (persisting state comes later)."},{title:"Why wrap in a function",detail:"onClick={setCount(count + 1)} would call the updater during render — React literally errors that you can't update during render. Same lesson as the events videos: wrap in a function so it runs on click, not at render. After showing it, he inlines the arrow wrapper and drops the extra function: the whole counter logic is one line."}],instructorExamples:["Logging the two elements useState returns to see value + function.","React's own 'too many re-renders / cannot update during render' error proving the direct-call trap."],projectSteps:["Created the Counter component with useState(0)","Increase button increments via setCount(count + 1)","Verified re-render on each click and reset on refresh"]},{episode:35,title:"Use State To Show And Hide Counter",section:"State",videoId:"Iaip7xVczWY",url:"https://www.youtube.com/watch?v=Iaip7xVczWY",duration:"7:27",summary:"Using state to show and hide the counter: a Decrease button first, then an isVisible state with Show/Hide buttons, the ternary and && render patterns, proving state updates even while hidden, and finally merging both buttons into one toggle button with setIsVisible(!isVisible) whose label is derived, not stored.",topics:[{title:"Decrease button",detail:"Copy the Increase button, change the text to Decrease and the update to count - 1. No negative-number guard yet — noted as missing logic."},{title:"React DevTools state view",detail:"The Components tab shows the Counter's live state values; both states (count and visibility) appear and update there."},{title:"isVisible state",detail:"const [isVisible, setIsVisible] = useState(true) — initial value depends on your idea: he wants the counter visible at first. Show button: setIsVisible(true); Hide button: setIsVisible(false). Paragraph rendered with isVisible ? <p>...</p> : null, then the && equivalent."},{title:"State lives independent of visibility",detail:"Increasing the counter while its paragraph is hidden works fine (count reached 22 while hidden); Show reveals the current value. State is the component's memory, on or off screen."},{title:"One toggle button",detail:"Two buttons is wrong UX; use one: onClick={() => setIsVisible(!isVisible)} — 'not isVisible' flips the current boolean (true→false→true). This toggle technique will be used constantly."},{title:"Derive, don't store",detail:"The button's text is a ternary in the JSX: isVisible ? 'Hide' : 'Show'. The label is derived from state, never stored in state itself."}],instructorExamples:["Counting up to 22 with the paragraph hidden, then showing it to reveal 22.","Button text switching Hide→Show→Hide as the box toggles."],projectSteps:["Added Decrease button","Added isVisible state with Show and Hide buttons","Merged into a single toggle button with a derived label"],note:"This episode's transcript was only available in the original Arabic; extracted directly from it."},{episode:36,title:"Toggle Course Description With State",section:"State",videoId:"3tZ0L758Fl8",url:"https://www.youtube.com/watch?v=3tZ0L758Fl8",duration:"8:57",summary:"Applying show/hide per course card: each card gets a description field and its own toggle button, proving state is independent per component instance — and a bonus exercise, invented live, to hide the button entirely for courses that have no description.",topics:[{title:"Per-card state",detail:"Adding a description to the course data and a Show/Hide Description button to CourseCard gives every card its own independent state: toggling one card never affects the others, because each rendered component instance owns its state."},{title:"Naming states descriptively",detail:"Name the state after what it controls (e.g. showDescription) — not a long name, a clear one."},{title:"Hidden by default",detail:"This time the initial value is false: descriptions start hidden, the button reads 'Show Description'."},{title:"Plumbing the new field",detail:"The description travels data.js → prop → destructured variable → conditional paragraph; the button label flips with the same ternary pattern."},{title:"Exercise: no description, no button",detail:"Courses without a description shouldn't show the button at all. Solution: { description && <button>... } — the button renders only when the field exists. Adding a description to the React course makes its button appear instantly."}],instructorExamples:["Toggling three cards independently to prove state isolation.","The React course gaining a button the moment a description is added to its data — he had the viewer pause and solve it first."],projectSteps:["Added description to course data and piped it through props","Per-card show/hide description toggle","Conditionally rendered the button only when a description exists (the same true/false conditional-render logic from earlier lessons)"],note:"Auto-translation dropped some identifiers; the state/props flow is as demonstrated. The transcript names the toggle condition inconsistently (auto-translation); the topic follows the video title and the description field he adds in this lesson."},{episode:37,title:"Change Styles Based On State",section:"State",videoId:"a0yvIwUbiBY",url:"https://www.youtube.com/watch?v=a0yvIwUbiBY",duration:"5:01",summary:"Changing styles based on state: the counter gets a full visual refresh, and the count badge switches color by value — blue at zero, green above zero, red below zero — by computing a class name from the count state with if/else-if conditions.",topics:[{title:"Prepared classes",detail:"Three CSS classes are ready in the counter's CSS file: 'zero' (default blue), 'positive' (above zero, green), 'negative' (below zero, red). The point is the React logic, not the CSS."},{title:"Compute the class from state",detail:"let countClass = 'zero' as the default; if (count > 0) countClass = 'positive'; else if (count < 0) countClass = 'negative'. The condition runs against the count state on every render."},{title:"Combining classes",detail:"The badge paragraph needs both its base 'badge' class and the state class: className built as a string containing 'badge' plus the computed variable."},{title:"No state for the color",detail:"DevTools shows only two states (count, show/hide) — the color is derived from count, not stored. Derived values never get their own state."},{title:"Suggested exercises",detail:"Set a specific class at a specific number; show a message when the count reaches a target. Same conditional pattern, self-driven practice."}],instructorExamples:["Counting up: badge turns green; back through zero: blue; below zero: red — with DevTools open watching the state drive it."],projectSteps:["Redesigned the counter and page styling","Badge class now switches zero/positive/negative from the count state"]},{episode:38,title:"Reset And Limit Counter With State",section:"State",videoId:"nVdDpa73HA4",url:"https://www.youtube.com/watch?v=nVdDpa73HA4",duration:"5:32",summary:"Reset and limit logic for the counter: a Reset button that sets count straight to zero, disabling buttons with the disabled attribute driven by state conditions (Reset and Decrease off at zero, Increase off at the cap), and why >= 10 beats === 10 when other code paths could change the value.",topics:[{title:"Reset button",detail:"A third button: setCount(0) unconditionally — no adding or subtracting, just set the value to zero."},{title:"disabled driven by state",detail:"At count 0 the Reset button shouldn't be clickable: disabled={count === 0}. Same condition on Decrease so the counter never goes negative — the missing guard from the earlier lesson."},{title:"Capping the Increase",detail:"Ten products max: disabled={count === 10} stops Increase at 10."},{title:"=== vs >= for safety",detail:"If the only way count changes is this button, === 10 is fine. If anything else could push it past (a glitch to 11), the === cap silently fails and counting runs away; >= 10 keeps the button disabled until the value drops back below the cap."},{title:"CSS prep habit",detail:"Styles for planned lessons (including the disabled look) are prepared before recording; mid-video ideas get styled after and shown next lesson."}],instructorExamples:["Increasing to 10 locks Increase; resetting returns to zero and locks Reset and Decrease.","The 'count to a billion' failure mode if the cap only checks equality."],projectSteps:["Added Reset button setting count to 0","Disabled Reset/Decrease at 0 and Increase at the 10 cap","Prepared disabled-button styles"]},{episode:39,title:"Update Text With State",section:"State",videoId:"G6u_ucK9PfQ",url:"https://www.youtube.com/watch?v=G6u_ucK9PfQ",duration:"4:30",summary:"Updating text with state: a Name Preview mini-app — a controlled input whose value lives in state, onChange reading e.target.value into setName on every keystroke, a live preview paragraph, and a Clear button that empties the state.",topics:[{title:"Preview component",detail:"New component file with useState imported from React; const [name, setName] = useState('') — the input's initial value is an empty string."},{title:"Controlled input",detail:"The input's value={name} ties it to state, and onChange={(e) => setName(e.target.value)} feeds every keystroke back into state — the same e.target from the events lessons, now reading .value."},{title:"Live preview",detail:"A paragraph renders {name} below the input, updating on every keystroke."},{title:"Clear button",detail:"A button calling setName('') empties the input and preview at once."},{title:"Trivial app, serious concept",detail:"This exact pattern scales to real projects; big apps are these small ideas composed — don't be intimidated by more code around them."}],instructorExamples:["Typing in the field and watching the preview mirror it live.","Clear button emptying both input and preview."],projectSteps:["Built the Name Preview component with a controlled input","Added live preview paragraph and Clear button","Rendered it in App below the form area"]},{episode:40,title:"Search And Filter Courses With State",section:"State",videoId:"W8Op0sWshWk",url:"https://www.youtube.com/watch?v=W8Op0sWshWk",duration:"7:04",summary:"Searching and filtering courses with state: six more courses added to the data, a search input in App feeding a search state, filter + toLowerCase + includes to match course titles, rendering filteredCourses instead of courses, and piping the filtered list into the Stats component so the numbers follow the search.",topics:[{title:"Setup notes",detail:"Six extra courses added for realistic searching; new HTML classes and CSS are provided on the lesson page of the Elzero platform (link in the video description)."},{title:"The concept is not trivial",detail:"The Name Preview looked trivial, but 'type here, filter there' is the foundation of real search/filter features."},{title:"Search state",detail:"const [search, setSearch] = useState('') — empty string means 'not searching yet', so all courses show initially."},{title:"Case-insensitive matching",detail:"const filteredCourses = courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase())): typing 'HT' keeps HTML (title contains 'ht') and drops CSS. Both sides lowercased to avoid case issues."},{title:"The input",detail:"A label + text input above the list; onChange takes e.target.value into setSearch, exactly like the Name Preview. The rendered list switches from courses to filteredCourses."},{title:"Live stats",detail:"Passing filteredCourses (instead of courses) into the Stats component makes the statistics update as you search — one line, huge effect."}],instructorExamples:["Search 'H' leaves only HTML; search 'IT' leaves Git and GitHub (vs PHP, TypeScript, Command Line for other terms).","Stats recomputing live as the search narrows the list."],projectSteps:["Added search state and input to App","Filtered course titles case-insensitively","Rendered filteredCourses and fed them to Stats"]},{episode:41,title:"Filter Courses By Type And Price",section:"State",videoId:"_pCZM2kwuW0",url:"https://www.youtube.com/watch?v=_pCZM2kwuW0",duration:"12:54",summary:"Filter by course type: a select box (All / Free / Paid) driven by a typeFilter state, the filter logic with early returns and a fall-through 'return true' for 'all', and the crucial insight that the type filter must run on the search-filtered list, not the original courses, so both filters compose.",topics:[{title:"typeFilter state and select box",detail:"const [typeFilter, setTypeFilter] = useState('all'); a select with options all/free/paid, its value bound to the state and onChange writing e.target.value back — same controlled-input pattern as the search field."},{title:"The filter logic",detail:"Filter the list with: if (typeFilter === 'free') return course.price === 0; if (typeFilter === 'paid') return course.price > 0; return true. The final return true is the trick: 'all' never enters either if, so every course passes."},{title:"Walk-through of each branch",detail:"Step-by-step trace: choosing 'free' enters the first if and keeps or drops each course by price; choosing 'paid' skips to the second if; choosing 'all' skips both and returns everything."},{title:"Compose filters in the right order",detail:"The type filter reads from filteredCourses (the search result), not the original courses — otherwise choosing a type silently discards the search. Chained this way, search and type update together live; DevTools shows both states."},{title:"Numbers on screen",detail:"With 12 courses: 3 free, 9 paid. Searching 'IT' leaves Git + GitHub (neither free); 'L' leaves two free + the paid HTML; stats follow whichever list you pass them."},{title:"Naming is a science",detail:"His own names (filteredCourses vs typeCourses) are teaching-shot names, not by-the-book; in real projects pick names that say exactly what each list holds — bad naming misleads even its author."}],instructorExamples:["Typing 'IT' with type=free showing nothing (an empty state worth handling), type=paid showing two.","Letter 'L': two free courses + paid HTML under 'all'; one course under 'paid'."],projectSteps:["Added typeFilter state and the All/Free/Paid select","Filtered by price rules with the return-true fall-through","Chained the type filter onto the search-filtered list and re-pointed Stats"]},{episode:42,title:"Filter Special Courses With Checkbox",section:"State",videoId:"x3yOW8o0f3U",url:"https://www.youtube.com/watch?v=x3yOW8o0f3U",duration:"7:40",summary:"The third filter — a 'special courses' checkbox — and the full integration of all filters working together (search text + type select + special checkbox), plus a new 'paid' counter added to the Stats component. Final filters lesson; the naming caveat and his no-script teaching approach close it out.",topics:[{title:"Special-only checkbox state",detail:"A boolean state (default false = show everything) toggled by a checkbox: checked means 'only special courses'. Same pattern as the type filter: if the flag is on, keep courses with isSpecial === true; if off, return every course."},{title:"Checkbox wiring",detail:"The checkbox is a controlled input like the others: its checked value comes from the boolean state and onChange flips it — no id/name attributes needed for the demo."},{title:"All filters composed",detail:"Search text, type select and special checkbox all chain onto the same list and re-render together; every combination works (e.g. special + free shows only Command Line; special shows Command Line and GitHub)."},{title:"Stats extended to four",detail:"The Stats component gains a paid counter (price > 0) alongside total, free and special; stats receive the fully filtered list, so 'total' means the total after filtering — 12/3 free/9 paid with no filters, shrinking as filters apply."},{title:"Teaching without a script",detail:"Over 90% of the ideas come to him as he records — by design, so viewers see real mistakes, fixes and research. Excuse the naming; in company code it would be review-grade."}],instructorExamples:["Checking 'special' after searching: only the special courses within the current search results remain.","Stats reading total 12, free 3, paid 9, special 5 unfiltered — and dropping to 1/1/0/1 under special+free."],projectSteps:["Added the special-only checkbox and its boolean state","Composed search + type + special filters on one list","Added the paid counter to Stats"],note:"Auto-translation dropped several identifiers; filter semantics are as demonstrated. This ends the filters arc."},{episode:43,title:"Combine Course Filters",section:"State",videoId:"0l34u8su4MY",url:"https://www.youtube.com/watch?v=0l34u8su4MY",duration:"13:55",summary:"Merging the three separate filters (search text, free/paid select, special checkbox) into one allFilteredCourses list. Instead of searching for matches, each condition throws out the courses you do not want with return false, and whatever remains is shown. He also covers whether to keep filters separate or combine them, and a mistake with the search condition fixed by negating it with !.",topics:[{title:"Separate or combined filters",detail:"There is no right or wrong: it depends on your logic. Separate filters are easier to test case by case; with very complex logic, merging everything at once can let a case slip by unnoticed. Here the three filters (search text, free/paid, special only) get merged into one."},{title:"One allFilteredCourses variable",detail:"A new allFilteredCourses variable runs .filter() on the main courses data, and the old separate filtered lists are no longer used. First he logs each course to the console and returns true, so every course stays. Then he passes allFilteredCourses to both the Stats component and the courses list on the page."},{title:"Early return: remove what you do not want",detail:"Instead of looking for the courses that match, the callback reverses the logic: if a course fails a condition, return false and it is removed. Whatever is left at the end is the data you need. The callback ends with return true for every course that survives."},{title:"Search condition and the ! fix",detail:"Checking whether the lowercased title includes the search text and returning false removes the matching courses, the opposite of what is wanted (typing 'tm' removes the HTML course). Negating the condition with ! fixes it: return false when the title does not include the search text. Typing 'it' then leaves only Git and GitHub."},{title:"Free/paid and special conditions",detail:"Each filter removes a course only when two things are true. Free selected and the price is not zero: remove. Paid selected and the price equals zero: remove. Special only checked and the course is not special (isSpecial is false): remove. The free option shows three courses, two of them special."},{title:"All filters together",detail:"He tests the filters combined: free or paid, plus special only, plus a search letter all work on the same list at once. His closing advice: when you are stuck finding what to show, throw out what you do not want first and work with what is left."}],instructorExamples:["Typing 'it' in the search box: only Git and GitHub remain.","Selecting 'free': three courses remain, and two of them (Command Line and React) are special.","Using the first (wrong) condition without !: typing 'tm' removes the HTML course instead of keeping it."],projectSteps:["Created allFilteredCourses with .filter() on the main courses data and passed it to Stats and the course list","Rewrote the search, free/paid and special conditions as early return false checks","Fixed the search condition by negating it with !"],note:"Built from the original Arabic transcript of the video, plus the code on screen in lessons 44 and 45 (variable names such as allFilteredCourses checked there)."},{episode:44,title:"Reset All Course Filters",section:"State",videoId:"rZa8sfNb6gQ",url:"https://www.youtube.com/watch?v=rZa8sfNb6gQ",duration:"4:32",summary:"A Reset button that returns all three filters (search text, free/paid select, special-only checkbox) to their defaults in one click, and is disabled when the filters are already at their defaults. He then moves the logic inline into the button's attributes.",topics:[{title:"A resetFilters function",detail:"One function controls several states at once and returns them to their defaults: setSearch sets the search back to an empty value, setTypeFilter sets the free/paid filter back to 'all', and setSpecialOnly sets the special checkbox back to false."},{title:"The Reset button",detail:'A button labeled Reset is added after the label, with type="button" and onClick set to the function. Clicking it brings everything back to how it was.'},{title:"Disable the button at defaults",detail:'The button gets a disabled attribute that is true only when every state is at its initial value: search === "" && typeFilter === "all" && !specialOnly. Breaking any one of these conditions enables the button again.'},{title:"Doing it inline",detail:"He comments out the separate function and writes the same logic inside an arrow function on the button, so everything about the button lives in one place. The old function stays commented in the code for the platform and is removed later. The disabled condition relies only on the state values."}],instructorExamples:["Typing a search, picking a type and ticking special, then clicking Reset: everything returns to the default view.","With all filters at their defaults, the Reset button is disabled."],projectSteps:["Created a resetFilters function that sets search to empty, type filter to 'all' and special-only to false","Added a Reset button with onClick calling it","Added a disabled condition that checks all three states are at their defaults","Moved the reset logic into an inline arrow function on the button"],note:'Transcript and code checked against the code frames on screen in the video. The reset logic ends up inline on the button: onClick={() => { setSearch(""); setTypeFilter("all"); setSpecialOnly(false) }} and disabled={search === "" && typeFilter === "all" && !specialOnly}.'},{episode:45,title:"Extract Course Filters Component",section:"State",videoId:"ntfYhw2jE38",url:"https://www.youtube.com/watch?v=ntfYhw2jE38",duration:"7:26",summary:"Moves the whole filter block (search, free/paid select, special checkbox, Reset) out of App into its own CoursesFilter component in src/components. State stays in App and is passed down as props. The CSS moves to its own file. A review of components, props and organizing code.",topics:[{title:"Why extract it",detail:"A review lesson: components, props sent from parent to child, and organizing code. The filter block (the div with class courses-search) should not live in App in its current form, so it is cut out and given its own component."},{title:"A new CoursesFilter component",detail:"A new file src/components/CoursesFilter.jsx with function CoursesFilter that returns the cut JSX, exported as default. At first it starts with props as the parameter and a console.log(props), with the parts that need data temporarily commented out so nothing errors."},{title:"Passing the state down as props",detail:"In App he imports CoursesFilter and places it right under Stats where the filter was: <CoursesFilter search={search} setSearch={setSearch} typeFilter={typeFilter} setTypeFilter={setTypeFilter} specialOnly={specialOnly} setSpecialOnly={setSpecialOnly} />. He logs props to see what arrives, then destructures them in the parameters: { search, setSearch, typeFilter, setTypeFilter, specialOnly, setSpecialOnly }."},{title:"Moving the CSS",detail:"The filter rules (courses-search, courses-search-label, courses-search-controls and the rest) are cut from App.css into a new courses-filter.css next to the component, imported in CoursesFilter.jsx. App.css keeps only the rest, such as the .courses grid. He checks in the browser that everything still looks the same."},{title:"useState stays in App",detail:"CoursesFilter does not call useState: the state and its setters stay in App, which sends them to the child. App is much shorter now, and he says the filtering logic could be shortened further by moving it elsewhere, which he leaves for a later lesson."}],instructorExamples:["Typing 'it' with Paid Courses selected: Git and GitHub remain; stats show Free 0, Paid 2, Special 1.","Free, paid, special-only and Reset all still work from the new component, and the page looks the same."],projectSteps:["Created src/components/CoursesFilter.jsx and moved the filter markup into it","Imported it in App under Stats and passed search, typeFilter and specialOnly with their setters as props","Destructured the props in the component parameters","Moved the filter CSS from App.css into courses-filter.css and imported it in the component"],note:"Transcript and code checked against the code frames on screen in the video (file and prop names verified on screen)."},{episode:46,title:"Introduction To Routing And Setup",section:"Routing",videoId:"DgS-WeSxoo0",url:"https://www.youtube.com/watch?v=DgS-WeSxoo0",duration:"6:47",summary:"First lesson of the routing series. Why routing exists (static sites with one folder per page vs dynamic sites vs routes you fully control), then installing React Router, wrapping the app in BrowserRouter in main.jsx, and adding the first two Route elements inside Routes in App.jsx to see that a route simply returns an element.",topics:[{title:"Why routing",detail:"The goal of the series: create separate pages and route to them, so the content built so far (counter, name preview, courses and filters) can later live in its own place and be explored one piece at a time. After this, the course returns to state and more advanced experiments."},{title:"Static site vs dynamic site vs routes",detail:"Static store: a products folder with one page per product (100 products = 100 pages), and a special folder for special products, so editing a shared header or footer means editing every page. Dynamic site (PHP example): one product.php?id=100 fetches the product from the database, changing 100 to 120 changes the content. Routing in React gives that same freedom: you decide the route yourself (/products, /vip and so on) without creating folders."},{title:"Key terms in this lesson",detail:`Routing: showing a different page or content for each URL path. Router (React Router): the library that does routing in React, installed as the react-router package. Route: one rule that connects a path to an element to show. Routes: the container that holds all the Route elements and picks the one that matches the URL. BrowserRouter: the router component that makes the app follow the browser address bar, wrapped around App once, in main.jsx. path: the URL part a Route matches ("/" is the home page, also called the index). element: what the Route returns when its path matches. package.json: the file that lists the project's packages and their versions, where you confirm react-router was installed. StrictMode: the React wrapper already in main.jsx that helps catch mistakes during development; BrowserRouter goes inside it. Static site: ready-made files, one page per file or folder. Dynamic site: one program builds each page on request from data (a database).`},{title:"Installing React Router",detail:"Run npm i react-router and check package.json for the package and its version. The two files used are main.jsx and App.jsx. He tells you to rewatch the early lesson that explains how main and App point to each other."},{title:"BrowserRouter in main.jsx",detail:"In main.jsx: import { BrowserRouter } from 'react-router', then wrap <App /> with <BrowserRouter> inside <StrictMode> so routes can be used anywhere in the app."},{title:"Routes and Route in App.jsx",detail:'In App.jsx: import { Routes, Route } from "react-router". <Routes> is the container for all routes. Each <Route> needs a path. path="/" is the home page (the index); path="/test" is a second route. A route does not move you anywhere: it only returns the element you give it when the URL matches.'},{title:"Testing the idea",detail:"Temporary elements are returned just to prove the paths work. Opening /test shows its element, and going back to / shows the other one. Without any matching Route nothing extra is returned and the page stays as it was. He removes the test and returns the page to how it was; the real pages come in the next lessons."}],instructorExamples:["Static store: isamstore.com/products and /special as folders full of product pages.","Dynamic PHP version: product.php?id=100 then id=120 loads a different product from the database.",'Route path="/" returns <h2>Home Page</h2> and path="/test" returns <h2>Test Page</h2> (temporary, to check the routes work).'],projectSteps:["Ran npm i react-router and checked package.json","In main.jsx imported BrowserRouter from 'react-router' and wrapped <App /> with it inside StrictMode",'In App.jsx imported Routes and Route from "react-router"','Added a <Routes> block under <main> (above Stats and CoursesFilter) with Route path="/" and Route path="/test" returning temporary h2 elements',"Checked / and /test in the browser, then removed the test route and went back to the previous page"],note:"Auto-translated English transcript (original Arabic) checked against the code frames on screen: package name react-router, BrowserRouter, Routes and Route, and the two test routes were read from the editor. The exact placement of the Routes block was seen only while he was typing it, and the ending cleanup is described loosely in the transcript."},{episode:47,title:"Create Pages And Connect Them To Routes",section:"Routing",videoId:"ujslUGKdhYk",url:"https://www.youtube.com/watch?v=ujslUGKdhYk",duration:"8:01",summary:"Turns the test routes into real routing: a pages folder with About, Courses and Register pages, one Route per page in App.jsx, and Link from React Router in the navbar so clicking moves between pages instead of typing the address.",topics:[{title:"How routing will work",detail:"Going to /courses or /about should bring the full page into the app, not just an h2 like the test route did. The page content appears inside <main>, between the header and footer. Things already written in App (Stats, CoursesFilter, the courses list, Counter, NamePreview) stay on screen because you put them there yourself; they do not come from the router. Later they are moved into their own pages."},{title:"Pages vs components",detail:"Create a pages folder inside src, next to components. Pages are not components, so keep them apart. Create About.jsx and Courses.jsx there, and as many more as you want."},{title:"Creating the pages",detail:"Each page is a plain function that returns an element, for now an h2: function About() { return <h2>About Page</h2>; } with export default About. Courses is a copy with its own name and text. A third page, Register, is added later in the lesson the same way."},{title:"Connecting pages to routes in App.jsx",detail:`Import the pages in App.jsx, then inside <Routes> use one Route per page: path="/about" with element={<About />} and path="/courses" with element={<Courses />}. Visiting the path shows that page's content in that spot. The Routes block stays in <main>, above Stats and CoursesFilter. The test route and the Home h2 from the last lesson are gone.`},{title:"Link instead of typing the address",detail:`The navbar (components/layout/Navbar.jsx) had plain anchors, <a href="#courses">Courses</a> and <a href="#about">About</a>, inside <nav className="site-nav">. Import Link from react-router and replace them with <Link to="/courses">Courses</Link> and <Link to="/about">About</Link>. Clicking now loads the matching page and the address bar changes. He advises not reading Link's source for now.`},{title:"Third page: Register",detail:'Create Register.jsx, import it in App.jsx, add a Route for it (path "/register", from the transcript) and a Link in the navbar. The header then shows About, Courses and Register. The Home link still goes back to the main page; a custom home page can come later.'},{title:"Recap",detail:"1) Pages live in src/pages. 2) App defines the routes that say which page to load for which path. 3) The navbar, inside the header, uses Link with the to prop so users click instead of typing. More routing topics follow in later lessons."}],instructorExamples:["About page: function About() { return <h2>About Page</h2>; } export default About;",'App.jsx: <Route path="/about" element={<About />} /> and <Route path="/courses" element={<Courses />} /> inside <Routes>.','Navbar: <Link to="/courses">Courses</Link> and <Link to="/about">About</Link> replacing the anchor tags; a Register page and link added the same way.'],projectSteps:["Created src/pages with About.jsx and Courses.jsx (each returns an h2 for now)",'Imported the pages in App.jsx and replaced the test routes with Route path="/about" and path="/courses" inside Routes',"Checked the pages by typing the path in the address bar",'In components/layout/Navbar.jsx imported Link from react-router and replaced the anchors with <Link to="/courses"> and <Link to="/about">',"Added a third page, Register: file, import in App.jsx, Route and navbar Link","The Stats, filters and courses list still render in App; moving them into the pages comes in a later lesson"],note:"Auto-translated English transcript (original Arabic) checked against frames from the video and the instructor's published lesson code. The code confirms the Link edit in Navbar.jsx, the Register route (path /register) and the Courses default export."}],rp={sections:Am,episodes:Fm},Wi="M95 50C95 50.974 94.849 51.971 94.564 52.921C94.278 53.871 93.837 54.818 93.287 55.699C92.737 56.58 92.038 57.432 91.263 58.208C90.488 58.983 89.582 59.707 88.637 60.353C87.692 60.999 86.644 61.575 85.593 62.082C84.543 62.589 83.423 63.018 82.336 63.394C81.248 63.769 80.128 64.068 79.069 64.335C78.01 64.603 76.955 64.803 75.981 65C75.006 65.197 74.069 65.344 73.222 65.516C72.375 65.689 71.592 65.836 70.897 66.035C70.202 66.233 69.589 66.434 69.052 66.708C68.516 66.982 68.068 67.287 67.678 67.678C67.287 68.068 66.982 68.516 66.708 69.052C66.434 69.589 66.233 70.202 66.035 70.897C65.836 71.592 65.689 72.375 65.516 73.222C65.344 74.069 65.197 75.006 65 75.981C64.803 76.955 64.603 78.01 64.335 79.069C64.068 80.128 63.769 81.248 63.394 82.336C63.018 83.423 62.589 84.543 62.082 85.593C61.575 86.644 60.999 87.692 60.353 88.637C59.707 89.582 58.983 90.488 58.208 91.263C57.432 92.038 56.58 92.737 55.699 93.287C54.818 93.837 53.871 94.278 52.921 94.564C51.971 94.849 50.974 95 50 95C49.026 95 48.029 94.849 47.079 94.564C46.129 94.278 45.182 93.837 44.301 93.287C43.42 92.737 42.568 92.038 41.792 91.263C41.017 90.488 40.293 89.582 39.647 88.637C39.001 87.692 38.425 86.644 37.918 85.593C37.411 84.543 36.982 83.423 36.606 82.336C36.231 81.248 35.932 80.128 35.665 79.069C35.397 78.01 35.197 76.955 35 75.981C34.803 75.006 34.656 74.069 34.484 73.222C34.311 72.375 34.164 71.592 33.965 70.897C33.767 70.202 33.566 69.589 33.292 69.052C33.018 68.516 32.713 68.068 32.322 67.678C31.932 67.287 31.484 66.982 30.948 66.708C30.411 66.434 29.798 66.233 29.103 66.035C28.408 65.836 27.625 65.689 26.778 65.516C25.931 65.344 24.994 65.197 24.019 65C23.045 64.803 21.99 64.603 20.931 64.335C19.872 64.068 18.752 63.769 17.664 63.394C16.577 63.018 15.457 62.589 14.407 62.082C13.356 61.575 12.308 60.999 11.363 60.353C10.418 59.707 8.737 58.208 8.737 58.208C7.962 57.432 7.263 56.58 6.713 55.699C6.163 54.818 5.722 53.871 5.436 52.921C5.151 51.971 5 50.974 5 50C5 49.026 5.151 48.029 5.436 47.079C5.722 46.129 6.163 45.182 6.713 44.301C7.263 43.42 7.962 42.568 8.737 41.792C9.512 41.017 10.418 40.293 11.363 39.647C12.308 39.001 13.356 38.425 14.407 37.918C15.457 37.411 16.577 36.982 17.664 36.606C18.752 36.231 19.872 35.932 20.931 35.665C21.99 35.397 23.045 35.197 24.019 35C24.994 34.803 25.931 34.656 26.778 34.484C27.625 34.311 28.408 34.164 29.103 33.965C29.798 33.767 30.411 33.566 30.948 33.292C31.484 33.018 31.932 32.713 32.322 32.322C32.713 31.932 33.018 31.484 33.292 30.948C33.566 30.411 33.767 29.798 33.965 29.103C34.164 28.408 34.311 27.625 34.484 26.778C34.656 25.931 34.803 24.994 35 24.019C35.197 23.045 35.397 21.99 35.665 20.931C35.932 19.872 36.231 18.752 36.606 17.664C36.982 16.577 37.411 15.457 37.918 14.407C38.425 13.356 39.001 12.308 39.647 11.363C40.293 10.418 41.017 9.512 41.792 8.737C42.568 7.962 43.42 7.263 44.301 6.713C45.182 6.163 46.129 5.722 47.079 5.436C48.029 5.151 49.026 5 50 5C50.974 5 51.971 5.151 52.921 5.436C53.871 5.722 54.818 6.163 55.699 6.713C56.58 7.263 57.432 7.962 58.208 8.737C58.983 9.512 59.707 10.418 60.353 11.363C60.999 12.308 61.575 13.356 62.082 14.407C62.589 15.457 63.018 16.577 63.394 17.664C63.769 18.752 64.068 19.872 64.335 20.931C64.603 21.99 64.803 23.045 65 24.019C65.197 24.994 65.344 25.931 65.516 26.778C65.689 27.625 65.836 28.408 66.035 29.103C66.233 29.798 66.434 30.411 66.708 30.948C66.982 31.484 67.287 31.932 67.678 32.322C68.068 32.713 68.516 33.018 69.052 33.292C69.589 33.566 70.202 33.767 70.897 33.965C71.592 34.164 72.375 34.311 73.222 34.484C74.069 34.656 75.006 34.803 75.981 35C76.955 35.197 78.01 35.397 79.069 35.665C80.128 35.932 81.248 36.231 82.336 36.606C83.423 36.982 84.543 37.411 85.593 37.918C86.644 38.425 87.692 39.001 88.637 39.647C89.582 40.293 90.488 41.017 91.263 41.792C92.038 42.568 92.737 43.42 93.287 44.301C93.837 45.182 94.278 46.129 94.564 47.079C94.849 48.029 95 49.026 95 50Z",_e=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Fe=(e,t)=>`<span class="${e}">${_e(t)}</span>`,Im=new Set("import export default from const let var function return if else for while new class extends async await true false null undefined typeof in of switch case break continue this try catch throw".split(" "));function Om(e){const t=new RegExp(["(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/|\\{\\/\\*[\\s\\S]*?\\*\\/\\})","(\"(?:[^\"\\\\\\n]|\\\\.)*\"|'(?:[^'\\\\\\n]|\\\\.)*'|`(?:[^`\\\\]|\\\\.)*`)","(<\\/?)([A-Za-z][\\w.]*)?","(\\/?>)","(\\b\\d+(?:\\.\\d+)?\\b)","([A-Za-z_$][\\w$]*)"].join("|"),"g");let n="",r=0,s=!1,o;for(;o=t.exec(e);)if(n+=_e(e.slice(r,o.index)),r=t.lastIndex,o[1])n+=Fe("tk-c",o[1]);else if(o[2])n+=Fe("tk-s",o[2]);else if(o[3]!==void 0)o[4]||o[3]==="</"||e[r]===">"?(n+=Fe("tk-p",o[3])+(o[4]?Fe("tk-t",o[4]):""),s=!0):n+=_e(o[0]);else if(o[5])n+=Fe("tk-p",o[5]),s=!1;else if(o[6])n+=_e(o[6]);else if(o[7]){const i=o[7],a=e[r];Im.has(i)?n+=Fe("tk-k",i):s&&(a==="="||a===" "||a===`
`)&&/^[a-z]/.test(i)?n+=Fe("tk-n",i):/^[A-Z]/.test(i)||a==="("?n+=Fe("tk-t",i):n+=_e(i)}return n+_e(e.slice(r))}function zm(e){const t=/(\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|([^{}:;]+)(?=\{)|([\w-]+)(?=\s*:)/g;let n="",r=0,s;for(;s=t.exec(e);)if(n+=_e(e.slice(r,s.index)),r=t.lastIndex,s[1])n+=Fe("tk-c",s[1]);else if(s[2])n+=Fe("tk-s",s[2]);else if(s[3]){const o=s[3].match(/^\s*/)[0];n+=_e(o)+Fe("tk-t",s[3].slice(o.length))}else s[4]&&(n+=Fe("tk-n",s[4]));return n+_e(e.slice(r))}function Mm(e){return e.split(`
`).map(t=>{if(/^\s*#/.test(t))return Fe("tk-c",t);const n=t.match(/^(\s*)(\S+)(.*)$/);return n?_e(n[1])+Fe("tk-k",n[2])+_e(n[3]):_e(t)}).join(`
`)}function Dm(e){return _e(e).replace(/(&quot;|")([^"\n]*?)\1(?=\s*:)/g,'<span class="tk-n">"$2"</span>').replace(/: ("(?:[^"\\\n]|\\.)*")/g,': <span class="tk-s">$1</span>')}function Hm(e,t){return t==="css"?zm(e):t==="bash"||t==="sh"?Mm(e):t==="json"?Dm(e):Om(e)}function _m(e){const t=[];let n=[];for(const r of e.split(`
`)){let s=n.join("")+r;const o=r.match(/<span class="[^"]*">|<\/span>/g)||[];for(const i of o)i==="</span>"?n.pop():n.push(i);s+="</span>".repeat(n.length),t.push(s)}return t}const $m={4:[{file:"Terminal",lang:"bash",code:`# Install React With Build Tool Vite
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
export default Navbar;`}]},Vm=[{slug:"introduction-and-setup",from:1,to:6,section:0,tasks:[{ar:["جهز VS Code ومتصفح حديث و Node.js على جهازك","افتح Git Bash داخل VS Code","اكتب أمر يعرض إصدار Node.js وأمر تاني يعرض إصدار npm","اتأكد إن كل أمر بيعرض رقم إصدار من غير رسالة خطأ مش مطلوب رقم إصدار معين"],en:["Set up VS Code, a modern browser and Node.js on your machine","Open Git Bash inside VS Code","Write one command that shows the Node.js version and another that shows the npm version","Make sure each command prints a version number with no error; no specific version is required"],code:[]},{ar:["أنشئ مشروع جديد باستخدام Vite باسم react-setup-practice في مكان مفيهوش مجلد بنفس الاسم","اختار React وبعدها JavaScript","ادخل مجلد المشروع وثبت الحزم المطلوبة","شغل خادم التطوير وافتح الرابط اللي ظهر في الـ Terminal","المطلوب ظهور صفحة React و Vite الافتراضية في المتصفح من غير تعديل الكود"],en:["Create a new project with Vite named react-setup-practice, in a place that has no folder with that name","Choose React, then JavaScript","Enter the project folder and install the packages","Start the dev server and open the link shown in the Terminal","Expected: the default React and Vite page appears in the browser, with no code changes"],code:[]},{ar:["كمل في نفس المشروع اللي أنشأته في التكليف السابق","افتح Terminal جديدة داخل مجلد المشروع وسيب الـ Terminal الأولى شغالة بأمر npm run dev","ثبت حزمة lodash باستخدام npm","افتح ملف package.json واتأكد إن lodash ظهرت داخل dependencies","احذف الحزمة باستخدام npm واتأكد إن اسمها اتشال من dependencies","نفذ التثبيت والحذف بالأوامر من غير تعديل package.json بإيدك"],en:["Continue in the project from the previous assignment","Open a new Terminal inside the project folder and leave the first Terminal running npm run dev","Install the lodash package with npm","Open package.json and check that lodash appears inside dependencies","Remove the package with npm and check that its name is gone from dependencies","Do the install and removal with commands only, without editing package.json by hand"],code:[]},{ar:["افتح ملفات المشروع اللي أنشأته من غير تعديل محتواها","حدد الملف اللي فيه العنصر صاحب id بقيمة root","حدد الملف اللي بيربط React بالعنصر root وبيعرض App","حدد الملف اللي فيه المكون App","حدد الملف اللي فيه أسماء الحزم وأوامر تشغيل المشروع","اكتب إجاباتك بنفس ترتيب المطلوب"],en:["Open the project files you created without changing their content","Find the file that contains the element with id root","Find the file that connects React to the root element and renders App","Find the file that contains the App component","Find the file that has the package names and the project run commands","Write your answers in the same order as the questions"],code:[]}]},{slug:"jsx-and-components",from:7,to:10,section:1,tasks:[{ar:["اكتب الكود التالي داخل src/App.jsx وصحح أخطاء JSX الموجودة فيه","اكتب الأخطاء اللي لقيتها ووضح إزاي صححت كل خطأ","المطلوب ظهور العنوان والوصف وحقل الكتابة من غير أخطاء"],en:["Write the code below inside src/App.jsx and fix the JSX errors in it","Write down the errors you found and explain how you fixed each one","Expected: the heading, the description and the input field show with no errors"],code:[{file:"",lang:"jsx",code:`function App() {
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

export default CourseCard;`}]},{ar:["في نفس كارت الكورس اعمل زرار Save Course و زرار Share Course","الزرار الأول يطبع Save وبعدها اسم الكورس والتاني يطبع Share وبعدها اسم الكورس في ال Console","خلي الزرارين يستخدموا دالة واحدة تستقبل نوع العملية واسم الكورس","مفيش رسالة تظهر قبل الضغط ومش مطلوب حفظ فعلي أو مشاركة فعلية"],en:["In the same course card, add a Save Course button and a Share Course button","The first button prints Save followed by the course name, and the second prints Share followed by the course name, in the Console","Make both buttons use one function that receives the type of action and the course name","No message shows before clicking, and no real saving or sharing is needed"],code:[]},{ar:["ضيف زرار Course Details داخل الكارت وخلي نصه جوة span واسم ال Class بتاع الزرار course-details","عند الضغط اطبع نوع الحدث واسم ال Class ونص الزرار ثم اسم العنصر اللي ضغطت عليه","اسم ال Class ونص الزرار لازم يفضلوا خاصين بالزرار حتى لو ضغطت على ال span","جرب الضغط على النص ثم على مساحة فاضية داخل الزرار ولاحظ الفرق من غير كتابة القيم المطبوعة بشكل ثابت في الدالة"],en:["Add a Course Details button inside the card, put its text inside a span, and give the button the class name course-details","On click, print the event type, the class name and the button text, then the name of the element you clicked","The class name and the button text must stay the button's own even when you click the span","Try clicking the text, then an empty area inside the button, and notice the difference, without writing the printed values as fixed text in the function"],code:[]},{ar:["خلي الضغط على عنوان الكورس أو مساحة الكارت يطبع Card وبعدها اسم الكورس","زرار Save Course يطبع Save واسم الكورس فقط وزرار Share Course يطبع Share واسم الكورس فقط","الضغط على أي زرار ميشغلش رسالة الكارت معاه","خلي الزرارين يستخدموا نفس الدالة وجرب النتيجة على أكتر من كورس من غير تغيير بيانات التطبيق"],en:["Make clicking the course title or the card area print Card followed by the course name","The Save Course button prints only Save and the course name, and the Share Course button prints only Share and the course name","Clicking any button must not also trigger the card message","Make both buttons use the same function and try the result on more than one course without changing the app data"],code:[]}]}],Um=["introduction-to-the-course","what-you-need-to-know-before-you-start","setting-up-the-development-environment","creating-your-first-react-app","understanding-and-managing-packages","understanding-the-project-structure","introduction-to-jsx","javascript-inside-jsx","start-using-components","separating-components-into-files","props-basics","build-a-page-and-organize-components","create-design-and-discussion","destructuring-props","default-values-for-props","passing-objects-as-props","passing-objects-training","spreading-props","the-children-prop","conditional-rendering","show-and-hide-content","refining-course-cards","separating-course-data","rendering-courses-with-map","understanding-list-keys","filtering-courses","handling-empty-lists","create-stats-component","events-introduction","passing-arguments-to-event-handlers","understanding-the-event-object","event-propagation","what-is-state","create-a-counter-with-usestate","use-state-to-show-and-hide-counter","toggle-course-description-with-state","change-styles-based-on-state","reset-and-limit-counter-with-state","update-text-with-state","search-and-filter-courses-with-state","filter-courses-by-type-and-price","filter-special-courses-with-checkbox","combine-course-filters","reset-all-course-filters","extract-course-filters-component","introduction-to-routing-and-setup","create-pages-and-connect-them-to-routes"],jc=`[A-Za-z0-9_<>{}()\\[\\]@#$.\\/='"+*&|\\\\-]`,Wm=new RegExp(`${jc}+(?: ${jc}+)*`,"g"),us={")":"(","]":"[","}":"{",">":"<"},ds={"(":")","[":"]","{":"}","<":">"},dt=(e,t)=>e.split(t).length-1;function Bm(e,t){let n=e,r=t;for(;n;){const s=n[n.length-1],o=n[0];if(/[.\-=+*&|\\\s]/.test(s)||ds[s]!==void 0&&dt(n,s)>dt(n,ds[s])||us[s]!==void 0&&dt(n,s)>dt(n,us[s])||/['"]/.test(s)&&dt(n,s)%2===1){n=n.slice(0,-1);continue}if(/[.\-=+*&|\\\s]/.test(o)||us[o]!==void 0&&dt(n,o)>dt(n,us[o])||ds[o]!==void 0&&dt(n,o)>dt(n,ds[o])||/['"]/.test(o)&&dt(n,o)%2===1){n=n.slice(1),r++;continue}break}return[n,r]}function Jm(e){const t=new Set,n=[],r={")":"(","]":"[","}":"{"};for(let i=0;i<e.length;i++){const a=e[i];"([{".includes(a)?n.push(i):r[a]&&(n.length&&e[n[n.length-1]]===r[a]?n.pop():t.add(i))}n.forEach(i=>t.add(i));const s=[];let o=0;for(let i=0;i<=e.length;i++)(i===e.length||t.has(i))&&(i>o&&s.push([e.slice(o,i),o]),o=i+1);return s}const Km=String.raw`!?[A-Za-z_][\w.]*(?:\([^()]*\))?`,Gm=String.raw`"[^"]*"|'\w*'|\d+|\(\)`,sp=String.raw`===|!==|&&|\|\||=>|>=|<=`,Zs=`(?:${Km}|${Gm})`,Xm=new RegExp([String.raw`<\/?[A-Z][\w.]*(?:\s+\w+(?:=\{[^{}]*\})?)*\s*\/?>`,String.raw`(?:[\w./-]+\/)?[\w-]+\.(?:jsx|js|tsx|ts|css|json|html|md)\b`,`${Zs}(?:\\s*(?:${sp})\\s*${Zs})+`,String.raw`\buse[A-Z]\w*\b`,String.raw`\b(?:[A-Z][a-z0-9]+){2,}\b`].join("|"),"g"),Nc=e=>new RegExp(`^(?:${Zs})(?:\\s*(?:${sp})\\s*${Zs})+$`).test(e)||/^['"]/.test(e)||/^(?:true|false|null|undefined)$/.test(e);function Lc(e,t,n){if(!n)return[e];const r=[];let s=0,o=0;for(const i of e.matchAll(Wm))if(/[A-Za-z]/.test(i[0]))for(const[a,l]of Jm(i[0])){const[c,d]=Bm(a,i.index+l);if(!/[A-Za-z]/.test(c))continue;const h=d;h>s&&r.push(e.slice(s,h)),h>0&&/[\u0621-\u064A]/.test(e[h-1])&&r.push(" "),r.push(u.jsx("bdi",{dir:"ltr",className:"lt",children:c},t+o++)),s=h+c.length}return r.push(e.slice(s)),r}function pt({text:e}){const{i18n:t}=Ha(),n=t.language==="ar",r=[],s=[];for(const c of e.matchAll(Xm)){const d=c[0].replace(/[.]+$/,"");if(!/[A-Za-z]/.test(d)||d.length<2)continue;const h=s[s.length-1];if(h&&/^\s*$/.test(e.slice(h.i+h.c.length,c.index))){h.c=e.slice(h.i,c.index+d.length);continue}s.push({i:c.index,c:d})}let o=0,i=0;const a=new Set;let l=!1;for(const{i:c,c:d}of s){if(d.length<=16&&!/\s/.test(d)&&!Nc(d)&&!/^</.test(d)&&!/=\{/.test(d)&&a.has(d))continue;a.add(d),c>o&&r.push(...Lc(l?e.slice(o,c).replace(/^[.,;]\s*/,""):e.slice(o,c),i*1e3,n)),l=!1;const f=d.length<=16&&!/\s/.test(d)&&!Nc(d)&&!/^</.test(d)&&!/=\{/.test(d);r.push(u.jsx("code",{dir:"ltr",className:f?"chip":d.length>40?"cx blk":"cx",children:d},"c"+i)),l=!f&&d.length>40,i++,o=c+d.length}return r.push(...Lc(l?e.slice(o).replace(/^[.,;]\s*/,""):e.slice(o),i*1e3+500,n)),u.jsx(u.Fragment,{children:r})}const Xe=rp.episodes,ye=rp.sections,Ec=["How React works, what to know first, and how to set up your environment, create your first app and read its structure.","How JSX works, what you can put inside it, and how components fit together.","Passing data into components: props, destructuring, defaults, objects, spreading and children.","Showing the right thing at the right time: conditions, lists with map, keys, filtering and stats.","Handling clicks and other events, passing arguments, the event object and propagation.","Making components remember: useState, counters, toggles, styles from state and live filters.","Moving between pages: why routing, installing React Router, and your first routes, then creating pages and linking them with Link."],Rc=$m,Qm=Vm,Pc="https://elzero.org/courses/reactjs/",Ym={jsx:"JSX",js:"JS",css:"CSS",bash:"SH",json:"JSON"},Tc=new Map,Ac=e=>{const t=e.lang+"\0"+e.code;let n=Tc.get(t);return n===void 0&&(n=Hm(e.code,e.lang),Tc.set(t,n)),n},Zm=e=>e.split(":").reduce((t,n)=>t*60+Number(n),0),qm=e=>{const t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60;return t?`${t}:${String(n).padStart(2,"0")}:${String(r).padStart(2,"0")}`:`${n}:${String(r).padStart(2,"0")}`},eg=e=>{const t=e.split(/\.\s/)[0].replace(/\.$/,"");if(t.length<=110)return t;const n=t.slice(0,110);return n.slice(0,n.lastIndexOf(" ")).replace(/[,:;\s]+$/,"")+"…"},op="react-roadmap:v1",tg=()=>{try{const e=JSON.parse(localStorage.getItem(op)||"");return{done:Array.isArray(e.done)?e.done:[],section:Number(e.section)||0,mini:!!e.mini}}catch{return{done:[],section:0,mini:!1}}},ps=({cls:e,children:t})=>u.jsxs("svg",{viewBox:"0 0 100 100",className:e,fill:e==="glyph"?"currentColor":void 0,children:[u.jsx("path",{d:Wi}),t]}),ng=()=>u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",children:[u.jsx("circle",{cx:"12",cy:"12",r:"4"}),u.jsx("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})]}),rg=()=>u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinejoin:"round",children:u.jsx("path",{d:"M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"})}),sg=()=>u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[u.jsx("rect",{x:"9",y:"9",width:"12",height:"12",rx:"2"}),u.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]}),og=()=>u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:u.jsx("path",{d:"M20 6 9 17l-5-5"})}),ig=()=>u.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:u.jsx("path",{d:"M12 2c.7 4.8 2.6 6.9 7.5 7.6-4.9.9-6.8 2.9-7.5 7.7-.7-4.8-2.6-6.8-7.5-7.7C9.4 8.9 11.3 6.8 12 2z"})}),Fc=({d:e,m:t})=>u.jsxs("span",{className:"dur-pill"+(t?" m":""),children:[u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[u.jsx("circle",{cx:"12",cy:"12",r:"9"}),u.jsx("path",{d:"M12 7v5l3 2"})]}),u.jsx("b",{className:"ltr",children:e})]}),ip=()=>u.jsx("svg",{className:"sw-ic",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:u.jsx("path",{d:"M7 4 3.5 7.5 7 11M3.5 7.5H17M17 13l3.5 3.5L17 20M20.5 16.5H7"})});function Ic({lang:e,onChange:t,label:n,cls:r=""}){const s=e==="en"?"English":"العربية",o=e==="en"?"ar":"en";return u.jsxs("button",{type:"button",className:"sw sw-lang "+r,onClick:()=>t(o),"aria-label":`${n}: ${s}`,title:`${n}: ${s}`,children:[u.jsx("span",{className:"sw-badge",children:e==="en"?"EN":"ع"},e),u.jsxs("svg",{className:"sw-globe",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[u.jsx("circle",{cx:"12",cy:"12",r:"9"}),u.jsx("path",{d:"M3 12h18M12 3c2.6 2.7 2.6 15.3 0 18M12 3c-2.6 2.7-2.6 15.3 0 18"})]}),u.jsx("span",{className:"sw-txt",children:s}),u.jsx(ip,{})]})}function Oc({dark:e,onToggle:t,label:n,text:r,cls:s=""}){return u.jsxs("button",{type:"button",className:"sw sw-theme "+s,onClick:t,"aria-label":n,title:n,children:[u.jsx("span",{className:"sw-badge",children:e?u.jsx(rg,{}):u.jsx(ng,{})},String(e)),u.jsx("span",{className:"sw-txt",children:r}),u.jsx(ip,{})]})}function zc({text:e,cls:t}){const{t:n}=Ha(),[r,s]=M.useState(!1),o=n("copy");return u.jsx("button",{className:t+(r?" ok":""),"aria-label":r?n("copied"):o,title:r?n("copied"):o,onClick:()=>{var i;(i=navigator.clipboard)==null||i.writeText(e).catch(()=>{}),s(!0),setTimeout(()=>s(!1),1400)},children:r?u.jsx(og,{}):u.jsx(sg,{})})}function ag(){var Ba;const{t:e,i18n:t}=Ha(),n=t.language==="ar"?"ar":"en",r=n==="ar",s=w=>{w!==n&&(t.changeLanguage(w),np(w))},[o,i]=M.useState(null);M.useEffect(()=>{r&&!o&&Tm(()=>import("./arContent-BMtRt_fN.js"),[],import.meta.url).then(i)},[r,o]);const a=(o==null?void 0:o.arEpisodes)??{},l=(o==null?void 0:o.arMeta)??{sections:[],intros:[]},c=w=>r&&a[w.episode]?{...w,...a[w.episode]}:w,d=w=>r&&l.sections[w]||ye[w].name,h=w=>r&&l.intros[w]||Ec[w],f=M.useMemo(tg,[]),[y,v]=M.useState(new Set(f.done)),[x,F]=M.useState(Math.min(Math.max(f.section,0),ye.length-1)),[g,p]=M.useState(f.mini),[m,C]=M.useState(document.documentElement.dataset.theme==="dark"),[S,N]=M.useState(!1),[b,L]=M.useState(null),[T,R]=M.useState(null),se=M.useRef(null),q=M.useRef(null),D=M.useRef(null),ie=M.useRef(""),Je=M.useRef(()=>{}),fe=M.useRef(null),[W,j]=M.useState(localStorage.getItem("react-roadmap:autonext")!=="0"),[P,O]=M.useState(null),[_,V]=M.useState({});M.useEffect(()=>{localStorage.setItem(op,JSON.stringify({done:[...y],section:x,mini:g}))},[y,x,g]),M.useEffect(()=>{document.documentElement.dataset.theme=m?"dark":"light",localStorage.setItem("react-roadmap:theme",m?"dark":"light")},[m]),M.useEffect(()=>{document.body.classList.toggle("nav-mini",g)},[g]),M.useEffect(()=>{const w=()=>{const I=document.querySelector(".mob-top"),ee=window.matchMedia("(max-width:720px)").matches&&I?I.offsetHeight:0;document.documentElement.style.setProperty("--bar",ee+"px");const de=document.documentElement,ge=Math.min(Math.max(window.scrollY/Math.max(de.scrollHeight-window.innerHeight,1),0),1);I==null||I.style.setProperty("--rp",ge.toFixed(4)),I==null||I.classList.toggle("scrolled",window.scrollY>4)};w(),window.addEventListener("scroll",w,{passive:!0}),window.addEventListener("resize",w);const z=window.setInterval(w,400);return()=>{window.removeEventListener("scroll",w),window.removeEventListener("resize",w),window.clearInterval(z)}},[]),M.useEffect(()=>{var z;const w=new URLSearchParams(location.search);if(w.get("section")&&F(Math.min(Math.max(Number(w.get("section"))-1,0),ye.length-1)),w.get("open")&&O(Number(w.get("open"))),w.get("menu")==="open"&&N(!0),w.get("watch")&&R(Number(w.get("watch"))),w.get("codefs")==="open"){const I=(z=Rc[8])==null?void 0:z[0];I&&L({file:I.file,lang:I.lang,html:Ac(I),raw:I.code,ep:8})}w.get("nav")==="mini"&&p(!0),w.get("theme")&&C(w.get("theme")==="dark")},[]),M.useEffect(()=>{const w=z=>{z.key==="Escape"&&(L(null),N(!1),R(null))};return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[]);const Te=w=>Xe.filter(z=>z.episode>=ye[w].episodeRange[0]&&z.episode<=ye[w].episodeRange[1]),je=w=>Te(w).filter(z=>y.has(z.episode)).length,Ae=Te(x).map(c),Y=je(x),me=Xe.length,yt=y.size,Ke=Math.round(yt/me*100),Gn=((Ba=Ae.find(w=>!y.has(w.episode)))==null?void 0:Ba.episode)??null,Wr=P===-1?null:P!==null&&Ae.some(w=>w.episode===P)?P:Gn,ap=Ae.reduce((w,z)=>w+Zm(z.duration),0),yo=w=>v(z=>{const I=new Set(z);return I.has(w)?I.delete(w):I.add(w),I}),vo=w=>{F(w),O(null),N(!1),window.scrollTo({top:0})},$a=w=>u.jsx("nav",{className:"rail",children:ye.map((z,I)=>{const U=je(I),ee=Te(I).length,de=I===x?"on":U===ee&&ee>0?"done":"";return u.jsxs("a",{href:"#",className:de,title:d(I),"aria-current":I===x?"page":void 0,onClick:ge=>{ge.preventDefault(),vo(I)},children:[u.jsx(ps,{cls:"glyph"}),w==="side"?u.jsxs(u.Fragment,{children:[u.jsx("span",{className:"nm",children:d(I)}),u.jsxs("span",{className:"pr",children:[u.jsx("span",{className:"pc",children:u.jsxs("bdi",{className:"ltr",children:[U,"/",ee]})}),u.jsx("span",{className:"pt",children:u.jsx("i",{style:{width:`${U/ee*100}%`}})})]})]}):u.jsxs(u.Fragment,{children:[d(I),u.jsx("span",{className:"ct",children:u.jsxs("bdi",{className:"ltr",children:[U,"/",ee]})})]})]},z.name)})}),nt=b,Va=nt?_m(nt.html):[],Ua=(w,z,I)=>{const U=Ac(w);return u.jsxs("div",{className:"code",children:[u.jsxs("div",{className:"code-h",children:[u.jsx("span",{children:w.file}),u.jsxs("span",{className:"code-acts",children:[u.jsx("button",{className:"fs-open","aria-label":e("fullscreen"),title:e("fullscreen"),onClick:()=>L({file:w.file,lang:w.lang,html:U,raw:w.code,ep:z}),children:u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:u.jsx("path",{d:"M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"})})}),u.jsx(zc,{cls:"copy",text:w.code})]})]}),u.jsx("pre",{dangerouslySetInnerHTML:{__html:U}})]},I)},vt=T!==null?c(Xe.find(w=>w.episode===T)):null;M.useEffect(()=>{if(T===null)return;const w=document.activeElement,z=requestAnimationFrame(()=>{var I;return(I=se.current)==null?void 0:I.focus()});return document.documentElement.style.overflow="hidden",()=>{var I;cancelAnimationFrame(z),document.documentElement.style.overflow="",(I=w==null?void 0:w.focus)==null||I.call(w)}},[T]);const gn=T!==null?Xe.findIndex(w=>w.episode===T):-1,wo=gn>0?Xe[gn-1]:null,Xn=gn>=0&&gn<Xe.length-1?Xe[gn+1]:null;Je.current=()=>{T!==null&&v(w=>w.has(T)?w:new Set(w).add(T)),W&&Xn&&R(Xn.episode)},M.useEffect(()=>{localStorage.setItem("react-roadmap:autonext",W?"1":"0")},[W]);const Wa=T!==null;return M.useEffect(()=>{var ge;if(!Wa||!q.current)return;const w=q.current,z=((ge=Xe.find(G=>G.episode===T))==null?void 0:ge.videoId)||"";ie.current=z;let I=!1;const U=window,ee=()=>{w.innerHTML="";const G=document.createElement("iframe");G.src=`https://www.youtube-nocookie.com/embed/${ie.current}?autoplay=1&rel=0&modestbranding=1&playsinline=1`,G.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",G.allowFullscreen=!0,G.title="Video",w.appendChild(G)},de=()=>{if(I)return;const G=document.createElement("div");w.innerHTML="",w.appendChild(G),D.current=new U.YT.Player(G,{host:"https://www.youtube-nocookie.com",videoId:z,playerVars:{autoplay:1,rel:0,modestbranding:1,playsinline:1},events:{onStateChange:Ge=>{Ge.data===0&&Je.current()}}})};if(U.YT&&U.YT.Player)de();else{const G=U.onYouTubeIframeAPIReady;if(U.onYouTubeIframeAPIReady=()=>{G==null||G(),de()},!document.getElementById("yt-api")){const Ge=document.createElement("script");Ge.id="yt-api",Ge.src="https://www.youtube.com/iframe_api",Ge.onerror=ee,document.head.appendChild(Ge)}}return()=>{var G,Ge;I=!0;try{(Ge=(G=D.current)==null?void 0:G.destroy)==null||Ge.call(G)}catch{}D.current=null,w.innerHTML=""}},[Wa]),M.useEffect(()=>{var I,U,ee,de;if(T===null)return;const w=((I=Xe.find(ge=>ge.episode===T))==null?void 0:I.videoId)||"";if(w&&w!==ie.current)if(ie.current=w,(U=D.current)!=null&&U.loadVideoById)D.current.loadVideoById(w);else{const ge=(ee=q.current)==null?void 0:ee.querySelector("iframe");ge&&(ge.src=`https://www.youtube-nocookie.com/embed/${w}?autoplay=1&rel=0&modestbranding=1&playsinline=1`)}const z=(de=fe.current)==null?void 0:de.querySelector(".pl-item.now");if(z&&fe.current){const ge=fe.current;ge.scrollTo({top:z.offsetTop-ge.clientHeight/2+z.offsetHeight/2,behavior:"smooth"})}},[T]),u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"app",children:[u.jsxs("aside",{className:"side",children:[u.jsxs("div",{className:"brand",children:[u.jsx("span",{className:"mark",children:"<R>"}),u.jsxs("span",{className:"bt",children:["React Roadmap",u.jsx("small",{children:e("tagline",{n:me})})]})]}),u.jsxs("div",{className:"micro",children:[u.jsx("span",{children:e("sections",{n:ye.length})}),u.jsx("button",{className:"nav-toggle","aria-label":e(g?"expand":"collapse"),onClick:()=>p(!g),children:u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[u.jsx("rect",{className:"tg-fill",x:"3",y:"4",width:"7",height:"16",rx:"2",fill:"currentColor",fillOpacity:".16",stroke:"none"}),u.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"3.5"}),u.jsx("path",{d:"M10 4v16"}),u.jsx("path",{className:"tg-arrow",d:"m17.5 8.5-3.5 3.5 3.5 3.5"})]})})]}),$a("side"),u.jsxs("div",{className:"side-sw",children:[u.jsx(Ic,{lang:n,onChange:s,label:e("langLabel")}),u.jsx(Oc,{dark:m,onToggle:()=>C(!m),label:e("toggleTheme"),text:e(m?"dark":"light")})]}),u.jsxs("div",{className:"side-card",children:[u.jsxs("div",{className:"sc-top",children:[u.jsx("span",{children:e("courseProgress")}),u.jsxs("b",{className:"ltr",children:[Ke,"%"]})]}),u.jsx("div",{className:"pbar",children:u.jsx("i",{style:{width:`${Ke}%`}})}),u.jsx("small",{children:e("lessonsOf",{done:yt,total:me})})]})]}),u.jsxs("div",{className:"mob-top",children:[u.jsxs("header",{className:"mob-nav",children:[u.jsx("button",{className:"icon-btn","aria-label":e("openMenu"),onClick:()=>N(!0),children:u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",children:u.jsx("path",{d:"M4 7h16M4 12h16M4 17h10"})})}),u.jsxs("div",{className:"brand",children:[u.jsx("span",{className:"mark",style:{width:22,height:22,fontSize:11},children:"<R>"})," ","React Roadmap"]}),u.jsxs("div",{className:"mob-r",children:[u.jsx(Ic,{lang:n,onChange:s,label:e("langLabel"),cls:"m"}),u.jsx(Oc,{dark:m,onToggle:()=>C(!m),label:e("toggleTheme"),text:e(m?"dark":"light"),cls:"m"})]})]}),u.jsx("div",{className:"mob-progress",children:u.jsx("i",{style:{width:`${Ke}%`}})})]}),u.jsxs("main",{className:"main",children:[u.jsx("div",{className:"top",children:u.jsx("div",{className:"crumb",children:e("roadmapSec",{n:x+1})})}),u.jsx("div",{className:"counter",children:e("counter",{n:x+1,d:Y,t:Ae.length})}),u.jsxs("div",{className:"sec-head",children:[u.jsxs("div",{className:"txt",children:[u.jsxs("h1",{children:[u.jsx("span",{className:"sq"}),u.jsx(pt,{text:d(x)})]}),u.jsxs("p",{className:"sub",children:[ye[x].episodeRange[0]===ye[x].episodeRange[1]?e("lessonOneRange",{a:ye[x].episodeRange[0]}):e("lessonsRange",{a:ye[x].episodeRange[0],b:ye[x].episodeRange[1]})," ",u.jsx(pt,{text:h(x)})]}),u.jsxs("div",{className:"meta-line",children:[u.jsxs("span",{children:[u.jsx("b",{children:Ae.length})," ",Ae.length===1?e("lessonOne"):e("lessons")]}),u.jsxs("span",{children:[u.jsx("b",{className:"ltr",children:qm(ap)})," ",e("total")]}),u.jsxs("span",{children:[u.jsx("b",{children:Y})," ",e("completed")]})]})]}),u.jsxs("svg",{className:"illus",viewBox:"0 0 120 96","aria-hidden":"true",children:[u.jsx("path",{className:"ln",d:"M60 22v14M60 36c0 10-26 8-26 20M60 36v24M60 36c0 10 26 8 26 20"}),u.jsx("rect",{className:"nd",x:"46",y:"6",width:"28",height:"16",rx:"5"}),u.jsx("rect",{className:"nd ol",x:"12",y:"56",width:"26",height:"15",rx:"5"}),u.jsx("rect",{className:"nd",x:"47",y:"60",width:"26",height:"15",rx:"5"}),u.jsx("rect",{className:"nd",x:"82",y:"56",width:"26",height:"15",rx:"5"}),u.jsx("circle",{className:"ndp pulse",cx:"60",cy:"14",r:"3"}),u.jsx("circle",{className:"ndp pulse",cx:"25",cy:"63.5",r:"2.4",style:{animationDelay:".6s"}}),u.jsx("circle",{className:"ndp pulse",cx:"95",cy:"63.5",r:"2.4",style:{animationDelay:"1.2s"}})]})]}),u.jsx("div",{className:"path",id:"path",children:Ae.map(w=>{var Ge,Ja;const z=y.has(w.episode),I=w.episode===Gn,U=Wr===w.episode,ee=Rc[String(w.episode)],de=Qm.find(B=>B.to===w.episode),ge=z?u.jsxs("span",{className:"status done",children:[u.jsx("i",{}),e("statusDone")]}):I?u.jsxs("span",{className:"status cur",children:[u.jsx("i",{}),e("statusCur")]}):null,G=[{id:"topics",label:e("topics"),body:u.jsx("ul",{children:w.topics.map(B=>u.jsxs("li",{children:[u.jsxs("b",{children:[u.jsx(pt,{text:B.title}),"."]})," ",u.jsx(pt,{text:B.detail})]},B.title))})}];return ee!=null&&ee.length&&G.push({id:"code",label:e("lessonCode"),body:u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"code-list",children:ee.map((B,wt)=>Ua(B,w.episode,w.episode+":"+wt))}),u.jsx("a",{className:"src-link",href:Pc+Um[w.episode-1],target:"_blank",rel:"noopener noreferrer",children:e("source")})]})}),(Ge=w.instructorExamples)!=null&&Ge.length&&G.push({id:"ex",label:e("examples"),body:u.jsx("ul",{children:w.instructorExamples.map(B=>u.jsx("li",{children:u.jsx(pt,{text:B})},B))})}),(Ja=w.projectSteps)!=null&&Ja.length&&G.push({id:"steps",label:e("steps"),body:u.jsx("ol",{children:w.projectSteps.map(B=>u.jsx("li",{children:u.jsx(pt,{text:B})},B))})}),de&&G.push({id:"assign",label:e("assignments",{a:de.from,b:de.to}),body:u.jsxs("div",{className:"assign",children:[de.tasks.map((B,wt)=>u.jsxs("div",{className:"task",children:[u.jsx("div",{className:"task-h",children:e("assignmentN",{n:String(wt+1).padStart(2,"0")})}),u.jsx("ul",{children:(r?B.ar:B.en).map((Ct,Zt)=>u.jsx("li",{children:u.jsx(pt,{text:Ct})},Zt))}),B.code.map((Ct,Zt)=>Ua(Ct,w.episode,w.episode+":a"+wt+":"+Zt))]},wt)),u.jsx("a",{className:"src-link",href:Pc+"assignments/"+de.slug,target:"_blank",rel:"noopener noreferrer",children:e("source")})]})}),u.jsxs("div",{style:{display:"contents"},children:[u.jsxs("div",{className:"step"+(U?" sel":"")+(z?" isdone":""),children:[u.jsx("span",{className:"node",children:u.jsx("span",{className:"mask",children:z?u.jsx(ps,{cls:"clv-done",children:u.jsx("path",{className:"clv-tick",d:"M36 51 l10 10 l19 -21"})}):I?u.jsx(ps,{cls:"clv-cur",children:u.jsx("circle",{className:"clv-cut",cx:"50",cy:"50",r:"11"})}):u.jsx(ps,{cls:"clv-next"})})}),u.jsxs("div",{className:"lrow","aria-current":U?"true":void 0,onClick:()=>O(U?-1:w.episode),role:"button",tabIndex:0,"aria-expanded":U,onKeyDown:B=>{(B.key==="Enter"||B.key===" ")&&(B.preventDefault(),O(U?-1:w.episode))},children:[u.jsx("button",{className:"chk"+(z?" on":""),"aria-label":z?e("unmarkAria",{n:w.episode}):e("markAria",{n:w.episode}),"aria-pressed":z,onClick:B=>{B.stopPropagation(),yo(w.episode)},children:u.jsx(ig,{})}),u.jsxs("div",{className:"lmain",children:[u.jsxs("div",{className:"ltitle",children:[u.jsx("span",{className:"num",children:String(w.episode).padStart(2,"0")}),u.jsx(pt,{text:w.title}),U&&u.jsx("span",{className:"selmark",children:e("statusSel")})]}),u.jsx("div",{className:"lsum",children:u.jsx(pt,{text:eg(w.summary)})}),u.jsxs("div",{className:"mmeta",children:[u.jsx(Fc,{d:w.duration,m:!0}),ge]})]}),u.jsxs("div",{className:"lright",children:[u.jsx(Fc,{d:w.duration}),ge]})]})]}),U&&u.jsx("div",{className:"open",children:u.jsxs("div",{className:"open-clip",children:[u.jsx("div",{className:"open-grid",children:u.jsxs("div",{children:[u.jsx("p",{className:"lsum",style:{whiteSpace:"normal",margin:"0 0 12px"},children:u.jsx(pt,{text:w.summary})}),G.map(B=>{const wt=w.episode+B.id,Ct=_[wt]??(B.id==="topics"||B.id==="code");return u.jsxs("div",{className:"acc",children:[u.jsxs("div",{className:"acc-h",role:"button",tabIndex:0,"aria-expanded":Ct,onClick:()=>V({..._,[wt]:!Ct}),onKeyDown:Zt=>{(Zt.key==="Enter"||Zt.key===" ")&&(Zt.preventDefault(),V({..._,[wt]:!Ct}))},children:[u.jsx("span",{children:B.label}),u.jsx("span",{className:"pm",children:Ct?"−":"+"})]}),Ct&&u.jsx("div",{className:"acc-b",children:B.body})]},B.id)})]})}),u.jsxs("div",{className:"actions",children:[u.jsxs("button",{type:"button",className:"watch","aria-haspopup":"dialog",onClick:()=>R(w.episode),children:[u.jsxs("svg",{className:"ytlogo",viewBox:"0 0 28 20","aria-hidden":"true",children:[u.jsx("rect",{width:"28",height:"20",rx:"5.5",fill:"#f00"}),u.jsx("path",{d:"M11 5.8v8.4L18.4 10z",fill:"#fff"})]}),u.jsx("span",{className:"wtxt",children:e("watch")}),u.jsx("span",{className:"wdur",children:w.duration})]}),u.jsxs("button",{className:"check"+(z?" on":""),"aria-pressed":z,onClick:()=>yo(w.episode),children:[u.jsx("span",{className:"cnode",children:u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round",children:u.jsx("path",{d:"m5 12.5 4.5 4.5L19 7.5"})})}),u.jsx("span",{className:"ctxt",children:e(z?"markUndone":"markDone")})]})]})]})})]},w.episode)})}),u.jsxs("div",{className:"next",children:[x>0?u.jsxs("a",{className:"nl",href:"#",onClick:w=>{w.preventDefault(),vo(x-1)},children:[u.jsx("svg",{className:"flip",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",children:u.jsx("path",{d:"m15 18-6-6 6-6"})}),u.jsxs("span",{children:[d(x-1),u.jsx("small",{children:e("prev")})]})]}):u.jsx("span",{}),x<ye.length-1?u.jsxs("a",{className:"nl",href:"#",onClick:w=>{w.preventDefault(),vo(x+1)},children:[u.jsxs("span",{className:"nx",children:[d(x+1),u.jsx("small",{children:e("next")})]}),u.jsx("svg",{className:"flip",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",children:u.jsx("path",{d:"m9 18 6-6-6-6"})})]}):u.jsx("span",{})]})]})]}),u.jsx("div",{className:"sheet-backdrop"+(S?" open":""),onClick:()=>N(!1),style:S?{display:"block"}:void 0}),u.jsxs("div",{className:"sheet"+(S?" open":""),role:"dialog","aria-label":"Sections",children:[u.jsx("div",{className:"handle"}),u.jsxs("div",{className:"s-head",children:[u.jsxs("div",{className:"brand",children:[u.jsx("span",{className:"mark",style:{width:22,height:22,fontSize:11},children:"<R>"})," ","React Roadmap"]}),u.jsx("div",{className:"micro",style:{padding:0},children:e("sections",{n:ye.length})})]}),$a("sheet"),u.jsxs("div",{className:"foot",children:[u.jsx("small",{children:e("courseProgress")}),u.jsx("div",{className:"pbar",children:u.jsx("i",{style:{width:`${Ke}%`}})}),u.jsx("small",{children:e("lessonsOfPct",{done:yt,total:me,pct:Ke})})]})]}),u.jsxs("div",{className:"code-fs"+(nt?" open":""),role:"dialog","aria-label":"Code full screen",children:[u.jsxs("div",{className:"cf-h",children:[u.jsxs("span",{className:"cf-file",children:[u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[u.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),u.jsx("path",{d:"M14 2v6h6"}),u.jsx("path",{d:"m10 13-2 2 2 2"}),u.jsx("path",{d:"m14 17 2-2-2-2"})]}),u.jsx("span",{className:"cf-name",children:nt==null?void 0:nt.file}),u.jsx("span",{className:"cf-badge",children:Ym[(nt==null?void 0:nt.lang)??""]??"JSX"})]}),u.jsxs("span",{className:"cf-acts",children:[nt&&u.jsx(zc,{cls:"cf-copy",text:nt.raw}),u.jsx("button",{className:"cf-close","aria-label":e("closeFs"),title:e("closeFs"),onClick:()=>L(null),children:u.jsxs("svg",{viewBox:"0 0 100 100",children:[u.jsx("path",{className:"clv-bg",d:Wi}),u.jsx("path",{className:"clv-x",d:"M35 35 L65 65 M65 35 L35 65"})]})})]})]}),u.jsx("div",{className:"cf-body",children:u.jsx("pre",{children:Va.map((w,z)=>u.jsx("span",{className:"l",dangerouslySetInnerHTML:{__html:w||" "}},z))})}),u.jsxs("div",{className:"cf-f",children:[u.jsxs("span",{className:"cf-crumb",children:[u.jsx("svg",{viewBox:"0 0 100 100",children:u.jsx("path",{d:Wi})}),b?e("lessonLine",{n:String(b.ep).padStart(2,"0"),title:c(Xe[b.ep-1]).title}):""]}),u.jsx("span",{children:e("linesN",{n:Va.length})})]})]}),vt&&u.jsx("div",{className:"player",role:"dialog","aria-modal":"true","aria-label":vt.title,onClick:()=>R(null),onKeyDown:w=>{if(w.key!=="Tab")return;const z=w.currentTarget.querySelectorAll("button, iframe");if(!z.length)return;const I=z[0],U=z[z.length-1],ee=document.activeElement;w.shiftKey&&(ee===I||!w.currentTarget.contains(ee))?(U.focus(),w.preventDefault()):!w.shiftKey&&ee===U&&(I.focus(),w.preventDefault())},children:u.jsxs("div",{className:"player-box",onClick:w=>w.stopPropagation(),children:[u.jsx("button",{ref:se,type:"button",className:"player-x","aria-label":e("closePlayer"),title:e("closePlayer"),onClick:()=>R(null),children:u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round","aria-hidden":"true",children:u.jsx("path",{d:"M6 6l12 12M18 6 6 18"})})}),u.jsxs("div",{className:"pl-main",children:[u.jsx("div",{className:"player-frame",ref:q}),u.jsxs("div",{className:"pl-now",children:[u.jsxs("div",{className:"pl-now-t",children:[u.jsx("span",{className:"pl-now-n",children:String(vt.episode).padStart(2,"0")}),u.jsx("span",{className:"pl-now-title",children:vt.title})]}),u.jsxs("div",{className:"pl-ctrl",children:[u.jsx("button",{type:"button",className:"pl-btn",disabled:!wo,"aria-label":e("prevLesson"),title:e("prevLesson"),onClick:()=>wo&&R(wo.episode),children:u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:u.jsx("path",{d:"M7 5v14M19 6v12l-9-6z"})})}),u.jsx("button",{type:"button",className:"pl-btn",disabled:!Xn,"aria-label":e("nextLesson"),title:e("nextLesson"),onClick:()=>Xn&&R(Xn.episode),children:u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:u.jsx("path",{d:"M17 5v14M5 6v12l9-6z"})})}),u.jsxs("button",{type:"button",className:"pl-auto"+(W?" on":""),role:"switch","aria-checked":W,onClick:()=>j(!W),children:[u.jsx("span",{className:"pl-sw","aria-hidden":"true"}),u.jsx("span",{className:"l-full",children:e("autoNext")}),u.jsx("span",{className:"l-short",children:e("autoShort")})]}),u.jsxs("button",{type:"button",className:"pl-done"+(y.has(vt.episode)?" on":""),"aria-pressed":y.has(vt.episode),onClick:()=>yo(vt.episode),children:[u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:u.jsx("path",{d:"m5 12.5 4.5 4.5L19 7.5"})}),u.jsx("span",{className:"l-full",children:y.has(vt.episode)?e("markUndone"):e("markDone")}),u.jsx("span",{className:"l-short",children:y.has(vt.episode)?e("doneShort"):e("completeShort")})]})]})]})]}),u.jsxs("aside",{className:"pl-side","aria-label":e("playlist"),children:[u.jsxs("div",{className:"pl-head",children:[u.jsx("span",{className:"pl-head-t",children:e("playlist")}),u.jsxs("span",{className:"pl-head-c",children:[gn+1," / ",Xe.length]})]}),u.jsx("div",{className:"pl-list",ref:fe,children:Xe.map((w,z)=>{const I=c(w),U=ye.findIndex(de=>w.episode>=de.episodeRange[0]&&w.episode<=de.episodeRange[1]),ee=U>=0&&ye[U].episodeRange[0]===w.episode;return u.jsxs("div",{children:[ee&&u.jsx("div",{className:"pl-sec",children:d(U)}),u.jsxs("button",{type:"button",className:"pl-item"+(w.episode===T?" now":"")+(y.has(w.episode)?" done":""),"aria-current":w.episode===T?"true":void 0,onClick:()=>R(w.episode),children:[u.jsx("span",{className:"pl-i-n",children:w.episode===T?u.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:u.jsx("path",{d:"M8 5.5v13l11-6.5z"})}):y.has(w.episode)?u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:u.jsx("path",{d:"m5 12.5 4.5 4.5L19 7.5"})}):String(z+1).padStart(2,"0")}),u.jsx("span",{className:"pl-i-t",children:I.title}),u.jsx("span",{className:"pl-i-d",children:w.duration})]})]},w.episode)})})]})]})})]})}Xd(document.getElementById("root")).render(u.jsx(bp.StrictMode,{children:u.jsx(ag,{})}));
