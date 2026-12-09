var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,n)=>{let r={};for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n||t(r,Symbol.toStringTag,{value:`Module`}),r},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function ee(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function te(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var k=/\/+/g;function ne(e,t){return typeof e==`object`&&e&&e.key!=null?te(``+e.key):t.toString(36)}function re(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function A(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,A(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ne(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(k,`$&/`)+`/`),A(o,r,i,``,function(e){return e})):o!=null&&(ee(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(k,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ne(a,u),c+=A(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ne(a,u++),c+=A(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return A(re(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function j(e,t,n){if(e==null)return e;var r=[],i=0;return A(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ie(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var M=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function N(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,M)}catch(e){M(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function ae(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else N(ae.bind(null,e))}var oe={map:j,forEach:function(e,t,n){j(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return j(e,function(){t++}),t},toArray:function(e){return j(e,function(e){return e})||[]},only:function(e){if(!ee(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=oe,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=ae,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ee,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ie}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=N,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.0`})),d=o(((e,t)=>{t.exports=u()})),f=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&k(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&k(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var ee=new MessageChannel,te=ee.port2;ee.port1.onmessage=D,O=function(){te.postMessage(null)}}else O=function(){_(D,0)};function k(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,k(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=o(((e,t)=>{t.exports=f()})),m=o((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.0`})),h=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=o((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function u(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}function m(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&m(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function E(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var D=Object.assign,O=Symbol.for(`react.element`),ee=Symbol.for(`react.transitional.element`),te=Symbol.for(`react.portal`),k=Symbol.for(`react.fragment`),ne=Symbol.for(`react.strict_mode`),re=Symbol.for(`react.profiler`),A=Symbol.for(`react.consumer`),j=Symbol.for(`react.context`),ie=Symbol.for(`react.forward_ref`),M=Symbol.for(`react.suspense`),N=Symbol.for(`react.suspense_list`),ae=Symbol.for(`react.memo`),oe=Symbol.for(`react.lazy`),se=Symbol.for(`react.activity`),ce=Symbol.for(`react.legacy_hidden`),le=Symbol.for(`react.memo_cache_sentinel`),ue=Symbol.for(`react.view_transition`),de=Symbol.for(`react.recoverable`),fe=Symbol.iterator;function pe(e){return typeof e!=`object`||!e?null:(e=fe&&e[fe]||e[`@@iterator`],typeof e==`function`?e:null)}var me=Symbol.for(`react.client.reference`);function he(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===me?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case k:return`Fragment`;case re:return`Profiler`;case ne:return`StrictMode`;case M:return`Suspense`;case N:return`SuspenseList`;case se:return`Activity`;case ue:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case te:return`Portal`;case j:return e.displayName||`Context`;case A:return(e._context.displayName||`Context`)+`.Consumer`;case ie:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ae:return t=e.displayName||null,t===null?he(e.type)||`Memo`:t;case oe:t=e._payload,e=e._init;try{return he(e(t))}catch{}}return null}var ge=Array.isArray,P=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_e={pending:!1,data:null,method:null,action:null},ve=[],ye=-1;function be(e){return{current:e}}function xe(e){0>ye||(e.current=ve[ye],ve[ye]=null,ye--)}function Se(e,t){ye++,ve[ye]=e.current,e.current=t}var Ce=be(null),we=be(null),Te=be(null),Ee=be(null);function De(e,t){switch(Se(Te,t),Se(we,e),Se(Ce,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}xe(Ce),Se(Ce,e)}function Oe(){xe(Ce),xe(we),xe(Te)}function ke(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,Se(Ee,e)),t=Ce.current;var n=dp(t,e.type);t!==n&&(Se(we,e),Se(Ce,n))}function Ae(e){we.current===e&&(xe(Ce),xe(we)),Ee.current===e&&(xe(Ee),sh._currentValue=_e)}var je,Me;function Ne(e){if(je===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);je=t&&t[1]||``,Me=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+je+e+Me}var Pe=!1;function Fe(e,t){if(!e||Pe)return``;Pe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Pe=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ne(n):``}function Ie(e,t){switch(e.tag){case 26:case 27:case 5:return Ne(e.type);case 16:return Ne(`Lazy`);case 13:return e.child!==t&&t!==null?Ne(`Suspense Fallback`):Ne(`Suspense`);case 19:return Ne(`SuspenseList`);case 0:case 15:return Fe(e.type,!1);case 11:return Fe(e.type.render,!1);case 1:return Fe(e.type,!0);case 31:return Ne(`Activity`);case 30:return Ne(`ViewTransition`);default:return``}}function Le(e){try{var t=``,n=null;do t+=Ie(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Re=Object.prototype.hasOwnProperty,ze=t.unstable_scheduleCallback,Be=t.unstable_cancelCallback,Ve=t.unstable_shouldYield,He=t.unstable_requestPaint,Ue=t.unstable_now,We=t.unstable_getCurrentPriorityLevel,Ge=t.unstable_ImmediatePriority,Ke=t.unstable_UserBlockingPriority,qe=t.unstable_NormalPriority,Je=t.unstable_LowPriority,Ye=t.unstable_IdlePriority,Xe=t.log,Ze=t.unstable_setDisableYieldValue,Qe=null,$e=null;function et(e){if(typeof Xe==`function`&&Ze(e),$e&&typeof $e.setStrictMode==`function`)try{$e.setStrictMode(Qe,e)}catch{}}var tt=Math.clz32?Math.clz32:it,nt=Math.log,rt=Math.LN2;function it(e){return e>>>=0,e===0?32:31-(nt(e)/rt|0)|0}var at=256,ot=262144,st=4194304;function ct(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function lt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=ct(n))):i=ct(o):i=ct(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=ct(n))):i=ct(o)):i=ct(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function ut(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function dt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-tt(n),i=1<<r;t|=e[r],n&=~i}return t}function ft(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pt(){var e=st;return st<<=1,!(st&62914560)&&(st=4194304),e}function mt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ht(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function gt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-tt(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&_t(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function _t(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-tt(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function vt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-tt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function yt(e,t){var n=t&-t;return n=n&42?1:bt(n),(n&(e.suspendedLanes|t))===0?n:0}function bt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function xt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function St(){var e=F.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Ct(e,t){var n=F.p;try{return F.p=e,t()}finally{F.p=n}}var wt=Math.random().toString(36).slice(2),Tt=`__reactFiber$`+wt,Et=`__reactProps$`+wt,Dt=`__reactContainer$`+wt,Ot=`__reactEvents$`+wt,kt=`__reactListeners$`+wt,At=`__reactHandles$`+wt,jt=`__reactResources$`+wt,Mt=`__reactMarker$`+wt,Nt=`__reactLoad$`+wt;function Pt(e){delete e[Tt],delete e[Et],delete e[kt],delete e[At]}function Ft(e){var t;if(t=e[Tt])return t;for(var n=e.parentNode;n;){if(t=n[Dt]||n[Tt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Tt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function It(e){if(e=e[Tt]||e[Dt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Lt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Rt(e){var t=e[jt];return t||=e[jt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function zt(e){e[Mt]=!0}function Bt(e){e[Nt]=void 0}var I=new Set,Vt={};function L(e,t){Ht(e,t),Ht(e+`Capture`,t)}function Ht(e,t){for(Vt[e]=t,e=0;e<t.length;e++)I.add(t[e])}var Ut=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Wt={},Gt={};function Kt(e){return Re.call(Gt,e)?!0:Re.call(Wt,e)?!1:Ut.test(e)?Gt[e]=!0:(Wt[e]=!0,!1)}var R=!1;function qt(){var e=R;return R=!1,e}function Jt(e,t,n){if(Kt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Yt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Xt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Zt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Qt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function $t(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function en(e){if(!e._valueTracker){var t=Qt(e)?`checked`:`value`;e._valueTracker=$t(e,t,``+e[t])}}function tn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Qt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var nn=/[\n"\\]/g;function rn(e){return e.replace(nn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function an(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Zt(t)):e.value!==``+Zt(t)&&(e.value=``+Zt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):sn(e,Zt(n)):o===`number`&&e.value==t?sn(e,Zt(e.value)):sn(e,Zt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Zt(s):e.removeAttribute(`name`)}function on(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){en(e);return}n=n==null?``:``+Zt(n),t=t==null?n:``+Zt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),en(e)}function sn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function cn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Zt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ln(e,t,n){if(t!=null&&(t=``+Zt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Zt(n)}function un(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ge(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Zt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),en(e)}function dn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var fn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function pn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||fn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function mn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,R=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(pn(e,a,r),R=!0)}else for(var o in t)t.hasOwnProperty(o)&&pn(e,o,t[o])}function hn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var gn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),_n=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function vn(e){return _n.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function yn(){}var bn=null;function xn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Sn=null,Cn=null;function wn(e){var t=It(e);if(t&&(e=t.stateNode)){var n=e[Et]||null;a:switch(e=t.stateNode,t.type){case`input`:if(an(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+rn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Et]||null;if(!a)throw Error(i(90));an(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&tn(r)}break a;case`textarea`:ln(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&cn(e,!!n.multiple,t,!1)}}}var Tn=!1;function En(e,t,n){if(Tn)return e(t,n);Tn=!0;try{return e(t)}finally{if(Tn=!1,(Sn!==null||Cn!==null)&&(Rd(),Sn&&(t=Sn,e=Cn,Cn=Sn=null,wn(t),e)))for(t=0;t<e.length;t++)wn(e[t])}}function Dn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Et]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var On=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,kn=!1;if(On)try{var An={};Object.defineProperty(An,"passive",{get:function(){kn=!0}}),window.addEventListener(`test`,An,An),window.removeEventListener(`test`,An,An)}catch{kn=!1}var jn=null,Mn=null,Nn=null;function Pn(){if(Nn)return Nn;var e,t=Mn,n=t.length,r,i=`value`in jn?jn.value:jn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Nn=i.slice(e,1<r?1-r:void 0)}function Fn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function In(){return!0}function Ln(){return!1}function Rn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?In:Ln,this.isPropagationStopped=Ln,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=In)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=In)},persist:function(){},isPersistent:In}),t}var zn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bn=Rn(zn),Vn=D({},zn,{view:0,detail:0}),Hn=Rn(Vn),Un,Wn,Gn,Kn=D({},Vn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Gn&&(Gn&&e.type===`mousemove`?(Un=e.screenX-Gn.screenX,Wn=e.screenY-Gn.screenY):Wn=Un=0,Gn=e),Un)},movementY:function(e){return`movementY`in e?e.movementY:Wn}}),qn=Rn(Kn),Jn=Rn(D({},Kn,{dataTransfer:0})),Yn=Rn(D({},Vn,{relatedTarget:0})),Xn=Rn(D({},zn,{animationName:0,elapsedTime:0,pseudoElement:0})),Zn=Rn(D({},zn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Qn=Rn(D({},zn,{data:0})),$n={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},er={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},tr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function nr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=tr[e])?!!t[e]:!1}function rr(){return nr}var ir=Rn(D({},Vn,{key:function(e){if(e.key){var t=$n[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Fn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?er[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rr,charCode:function(e){return e.type===`keypress`?Fn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Fn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ar=Rn(D({},Kn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),or=Rn(D({},zn,{submitter:0})),sr=Rn(D({},Vn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rr})),cr=Rn(D({},zn,{propertyName:0,elapsedTime:0,pseudoElement:0})),lr=Rn(D({},Kn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),ur=Rn(D({},zn,{newState:0,oldState:0,source:0})),dr=[9,13,27,32],fr=On&&`CompositionEvent`in window,pr=null;On&&`documentMode`in document&&(pr=document.documentMode);var mr=On&&`TextEvent`in window&&!pr,hr=On&&(!fr||pr&&8<pr&&11>=pr),gr=` `,_r=!1;function vr(e,t){switch(e){case`keyup`:return dr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function yr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var br=!1;function xr(e,t){switch(e){case`compositionend`:return yr(t);case`keypress`:return t.which===32?(_r=!0,gr):null;case`textInput`:return e=t.data,e===gr&&_r?null:e;default:return null}}function Sr(e,t){if(br)return e===`compositionend`||!fr&&vr(e,t)?(e=Pn(),Nn=Mn=jn=null,br=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return hr&&t.locale!==`ko`?null:t.data;default:return null}}var Cr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Cr[e.type]:t===`textarea`}function Tr(e,t,n,r){Sn?Cn?Cn.push(r):Cn=[r]:Sn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Bn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Er=null,Dr=null;function Or(e){Vf(e,0)}function kr(e){if(tn(Lt(e)))return e}function Ar(e,t){if(e===`change`)return t}var jr=!1;if(On){var Mr;if(On){var Nr=`oninput`in document;if(!Nr){var Pr=document.createElement(`div`);Pr.setAttribute(`oninput`,`return;`),Nr=typeof Pr.oninput==`function`}Mr=Nr}else Mr=!1;jr=Mr&&(!document.documentMode||9<document.documentMode)}function Fr(){Er&&(Er.detachEvent(`onpropertychange`,Ir),Dr=Er=null)}function Ir(e){if(e.propertyName===`value`&&kr(Dr)){var t=[];Tr(t,Dr,e,xn(e)),En(Or,t)}}function Lr(e,t,n){e===`focusin`?(Fr(),Er=t,Dr=n,Er.attachEvent(`onpropertychange`,Ir)):e===`focusout`&&Fr()}function Rr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return kr(Dr)}function zr(e,t){if(e===`click`)return kr(t)}function Br(e,t){if(e===`input`||e===`change`)return kr(t)}function Vr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Hr=typeof Object.is==`function`?Object.is:Vr;function Ur(e,t){if(Hr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Re.call(t,i)||!Hr(e[i],t[i]))return!1}return!0}function Wr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Gr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Kr(e,t){var n=Gr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Gr(n)}}function qr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?qr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Jr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Wr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Wr(e.document)}return t}function Yr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Xr=On&&`documentMode`in document&&11>=document.documentMode,Zr=null,Qr=null,$r=null,ei=!1;function ti(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ei||Zr==null||Zr!==Wr(r)||(r=Zr,`selectionStart`in r&&Yr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),$r&&Ur($r,r)||($r=r,r=Jf(Qr,`onSelect`),0<r.length&&(t=new Bn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Zr)))}function ni(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ri={animationend:ni(`Animation`,`AnimationEnd`),animationiteration:ni(`Animation`,`AnimationIteration`),animationstart:ni(`Animation`,`AnimationStart`),transitionrun:ni(`Transition`,`TransitionRun`),transitionstart:ni(`Transition`,`TransitionStart`),transitioncancel:ni(`Transition`,`TransitionCancel`),transitionend:ni(`Transition`,`TransitionEnd`)},ii={},ai={};On&&(ai=document.createElement(`div`).style,`AnimationEvent`in window||(delete ri.animationend.animation,delete ri.animationiteration.animation,delete ri.animationstart.animation),`TransitionEvent`in window||delete ri.transitionend.transition);function oi(e){if(ii[e])return ii[e];if(!ri[e])return e;var t=ri[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ai)return ii[e]=t[n];return e}var si=oi(`animationend`),ci=oi(`animationiteration`),li=oi(`animationstart`),ui=oi(`transitionrun`),di=oi(`transitionstart`),fi=oi(`transitioncancel`),pi=oi(`transitionend`),mi=new Map,hi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);hi.push(`scrollEnd`);function gi(e,t){mi.set(e,t),L(t,[e])}var _i=0;function vi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=yd.identifierPrefix;var n=_i++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function yi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Dd;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function bi(e,t){return e=yi(e),t=yi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var xi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Si=[],Ci=0,wi=0;function Ti(){for(var e=Ci,t=wi=Ci=0;t<e;){var n=Si[t];Si[t++]=null;var r=Si[t];Si[t++]=null;var i=Si[t];Si[t++]=null;var a=Si[t];if(Si[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ki(n,i,a)}}function Ei(e,t,n,r){Si[Ci++]=e,Si[Ci++]=t,Si[Ci++]=n,Si[Ci++]=r,wi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Di(e,t,n,r){return Ei(e,t,n,r),Ai(e)}function Oi(e,t){return Ei(e,null,null,t),Ai(e)}function ki(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-tt(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Ai(e){if(50<Od)throw Od=0,kd=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ji={};function Mi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ni(e,t,n,r){return new Mi(e,t,n,r)}function Pi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Fi(e,t){var n=e.alternate;return n===null?(n=Ni(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ii(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Li(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Pi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Ce.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case se:return e=Ni(31,n,t,a),e.elementType=se,e.lanes=o,e;case k:return Ri(n.children,a,o,t);case ne:s=8,a|=24;break;case re:return e=Ni(12,n,t,a|2),e.elementType=re,e.lanes=o,e;case M:return e=Ni(13,n,t,a),e.elementType=M,e.lanes=o,e;case N:return e=Ni(19,n,t,a),e.elementType=N,e.lanes=o,e;case ce:case ue:return e=a|32,e=Ni(30,n,t,e),e.elementType=ue,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case j:s=10;break a;case A:s=9;break a;case ie:s=11;break a;case ae:s=14;break a;case oe:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Ni(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Ri(e,t,n,r){return e=Ni(7,e,r,t),e.lanes=n,e}function zi(e,t,n){return e=Ni(6,e,null,t),e.lanes=n,e}function Bi(e){var t=Ni(18,null,null,0);return t.stateNode=e,t}function Vi(e,t,n){return t=Ni(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Hi=new WeakMap;function Ui(e,t){if(typeof e==`object`&&e){var n=Hi.get(e);return n===void 0?(t={value:e,source:t,stack:Le(t)},Hi.set(e,t),t):n}return{value:e,source:t,stack:Le(t)}}var Wi=[],Gi=0,Ki=null,qi=0,Ji=[],Yi=0,Xi=null,Zi=1,Qi=``;function $i(e,t){Wi[Gi++]=qi,Wi[Gi++]=Ki,Ki=e,qi=t}function ea(e,t,n){Ji[Yi++]=Zi,Ji[Yi++]=Qi,Ji[Yi++]=Xi,Xi=e;var r=Zi;e=Qi;var i=32-tt(r)-1;r&=~(1<<i),n+=1;var a=32-tt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Zi=1<<32-tt(t)+i|n<<i|r,Qi=a+e}else Zi=1<<a|n<<i|r,Qi=e}function ta(e){e.return!==null&&($i(e,1),ea(e,1,0))}function na(e){for(;e===Ki;)Ki=Wi[--Gi],Wi[Gi]=null,qi=Wi[--Gi],Wi[Gi]=null;for(;e===Xi;)Xi=Ji[--Yi],Ji[Yi]=null,Qi=Ji[--Yi],Ji[Yi]=null,Zi=Ji[--Yi],Ji[Yi]=null}function ra(e,t){Ji[Yi++]=Zi,Ji[Yi++]=Qi,Ji[Yi++]=Xi,Zi=t.id,Qi=t.overflow,Xi=e}var ia=null,aa=null,z=!1,oa=null,sa=!1,ca=Error(i(519));function la(e){throw ha(Ui(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ca}function ua(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Tt]=e,t[Et]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),on(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),un(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=yn),t=!0):t=!1,t||la(e,!0)}function da(e){for(ia=e.return;ia;)switch(ia.tag){case 5:case 31:case 13:sa=!1;return;case 27:case 3:sa=!0;return;default:ia=ia.return}}function fa(e){if(e!==ia)return!1;if(!z)return da(e),z=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&aa&&la(e),da(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));aa=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));aa=dm(e)}else t===27?(t=aa,Sp(e.type)?(e=um,um=null,aa=e):aa=t):aa=ia?lm(e.stateNode.nextSibling):null;return!0}function pa(){aa=ia=null,z=!1}function ma(){var e=oa;return e!==null&&(X===null?X=e:X.push.apply(X,e),oa=null),e}function ha(e){oa===null?oa=[e]:oa.push(e)}var ga=be(null),_a=null,va=null;function ya(e,t,n){Se(ga,t._currentValue),t._currentValue=n}function ba(e){e._currentValue=ga.current,xe(ga)}function xa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Sa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),xa(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),xa(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),xa(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Ca(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Hr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Ee.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Sa(t,e,n,r),t.flags|=262144,e!==null}function wa(e){for(e=e.firstContext;e!==null;){if(!Hr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ta(e){_a=e,va=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ea(e){return Oa(_a,e)}function Da(e,t){return _a===null&&Ta(e),Oa(e,t)}function Oa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},va===null){if(e===null)throw Error(i(308));va=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else va=va.next=t;return n}var ka=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Aa=t.unstable_scheduleCallback,ja=t.unstable_NormalPriority,Ma={$$typeof:j,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Na(){return{controller:new ka,data:new Map,refCount:0}}function Pa(e){e.refCount--,e.refCount===0&&Aa(ja,function(){e.controller.abort()})}function Fa(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ia=null;function La(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ra=null,za=0,Ba=0,Va=null;function Ha(e,t){if(Ra===null){var n=Ra=[];za=0,Ba=Pf(),Va={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return za++,t.then(Ua,Ua),t}function Ua(){if(--za===0&&(Ia=null,Ra!==null)){Va!==null&&(Va.status=`fulfilled`);var e=Ra;Ra=null,Ba=0,Va=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Wa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ga=P.S;P.S=function(e,t){if(md=Ue(),typeof t==`object`&&t&&typeof t.then==`function`&&Ha(e,t),Ia!==null)for(var n=bf;n!==null;)Fa(n,Ia),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Fa(r,n),r=r.next;if(Ba!==0){r=Ia,r===null&&(r=Ia=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ga!==null&&Ga(e,t)};var Ka=be(null);function qa(){var e=Ka.current;return e===null?nd.pooledCache:e}function Ja(e,t){t===null?Se(Ka,Ka.current):Se(Ka,t.pool)}function Ya(){var e=qa();return e===null?null:{parent:Ma._currentValue,pool:e}}var Xa=Error(i(460)),Za=Error(i(474)),Qa=Error(i(542)),$a={then:function(){}};function eo(e){return e=e.status,e===`fulfilled`||e===`rejected`}function to(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(yn,yn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ao(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(yn,yn);else{if(e=nd,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ao(e),e}throw ro=t,Xa}}function no(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ro=e,Xa):e}}var ro=null;function io(){if(ro===null)throw Error(i(459));var e=ro;return ro=null,e}function ao(e){if(e===Xa||e===Qa)throw Error(i(483))}var oo=null,so=0;function co(e){var t=so;return so+=1,oo===null&&(oo=[]),to(oo,e,t)}function lo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function uo(e,t){throw t.$$typeof===O?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function fo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Fi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=zi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===k?(e=d(e,t,n.props.children,r,n.key),lo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===oe&&no(i)===t.type)?(t=a(t,n.props),lo(t,n),t.return=e,t):(t=Li(n.type,n.key,n.props,null,e.mode,r),lo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Vi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Ri(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=zi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ee:return n=Li(t.type,t.key,t.props,null,e.mode,n),lo(n,t),n.return=e,n;case te:return t=Vi(t,e.mode,n),t.return=e,t;case oe:return t=no(t),f(e,t,n)}if(ge(t)||pe(t))return t=Ri(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,co(t),n);if(t.$$typeof===j)return f(e,Da(e,t),n);uo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ee:return n.key===i?l(e,t,n,r):null;case te:return n.key===i?u(e,t,n,r):null;case oe:return n=no(n),p(e,t,n,r)}if(ge(n)||pe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,co(n),r);if(n.$$typeof===j)return p(e,t,Da(e,n),r);uo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ee:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case te:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case oe:return r=no(r),m(e,t,n,r,i)}if(ge(r)||pe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,co(r),i);if(r.$$typeof===j)return m(e,t,n,Da(t,r),i);uo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),z&&$i(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return z&&$i(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),z&&$i(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),z&&$i(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return z&&$i(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),z&&$i(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===k&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ee:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===k){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),lo(c,o),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===oe&&no(l)===r.type){n(e,r.sibling),c=a(r,o.props),lo(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===k?(c=Ri(o.props.children,e.mode,c,o.key),lo(c,o),c.return=e,e=c):(c=Li(o.type,o.key,o.props,null,e.mode,c),lo(c,o),c.return=e,e=c)}return s(e);case te:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=Vi(o,e.mode,c),c.return=e,e=c}return s(e);case oe:return o=no(o),_(e,r,o,c)}if(ge(o))return h(e,r,o,c);if(pe(o)){if(l=pe(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,co(o),c);if(o.$$typeof===j)return _(e,r,Da(e,o),c);uo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=zi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{so=0;var i=_(e,t,n,r);return oo=null,i}catch(t){if(t===Xa||t===Qa)throw t;var a=Ni(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var po=fo(!0),mo=fo(!1),ho=!1;function go(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _o(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function vo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function yo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Ai(e),ki(e,null,n),t}return Ei(e,r,t,n),Ai(e)}function B(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,vt(e,n)}}function bo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var xo=!1;function So(){if(xo){var e=Va;if(e!==null)throw e}}function Co(e,t,n,r){xo=!1;var i=e.updateQueue;ho=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(K&f)===f:(r&f)===f){f!==0&&f===Ba&&(xo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=D({},d,f);break a;case 2:ho=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Y|=o,e.lanes=o,e.memoizedState=d}}function wo(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function To(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)wo(n[e],t)}var Eo=be(null),Do=be(0);function Oo(e,t){e=od,Se(Do,e),Se(Eo,t),od=e|t.baseLanes}function ko(){Se(Do,od),Se(Eo,Eo.current)}function Ao(){od=Do.current,xe(Eo),xe(Do)}var jo=be(null),Mo=null;function No(e){var t=e.alternate;Se(Ro,Ro.current&1),Se(jo,e),Mo===null&&(t===null||Eo.current!==null||t.memoizedState!==null)&&(Mo=e)}function Po(e){Se(Ro,Ro.current),Se(jo,e),Mo===null&&(Mo=e)}function Fo(e){e.tag===22?(Se(Ro,Ro.current),Se(jo,e),Mo===null&&(Mo=e)):Io()}function Io(){Se(Ro,Ro.current),Se(jo,jo.current)}function Lo(e){xe(jo),Mo===e&&(Mo=null),xe(Ro)}var Ro=be(0);function zo(e,t){Se(jo,jo.current),Se(Ro,t)}function Bo(e){xe(Ro),xe(jo),Mo===e&&(Mo=null)}function Vo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ho=0,V=null,H=null,Uo=null,Wo=!1,Go=!1,Ko=!1,qo=0,Jo=0,Yo=null,Xo=0;function Zo(){throw Error(i(321))}function Qo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Hr(e[n],t[n]))return!1;return!0}function $o(e,t,n,r,i,a){return Ho=a,V=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,P.H=e===null||e.memoizedState===null?gc:_c,Ko=!1,a=n(r,i),Ko=!1,Go&&(a=ts(t,n,r,i)),es(e),a}function es(e){P.H=hc;var t=H!==null&&H.next!==null;if(Ho=0,Uo=H=V=null,Wo=!1,Jo=0,Yo=null,t)throw Error(i(300));e===null||Pc||(e=e.dependencies,e!==null&&wa(e)&&(Pc=!0))}function ts(e,t,n,r){V=e;var a=0;do{if(Go&&(Yo=null),Jo=0,Go=!1,25<=a)throw Error(i(301));if(a+=1,Uo=H=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}P.H=vc,o=t(n,r)}while(Go);return o}function ns(){var e=P.H,t=e.useState()[0];return t=typeof t.then==`function`?ls(t):t,e=e.useState()[0],(H===null?null:H.memoizedState)!==e&&(V.flags|=1024),t}function rs(){var e=qo!==0;return qo=0,e}function is(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function as(e){if(Wo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Wo=!1}Ho=0,Uo=H=V=null,Go=!1,Jo=qo=0,Yo=null}function os(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Uo===null?V.memoizedState=Uo=e:Uo=Uo.next=e,Uo}function ss(){if(H===null){var e=V.alternate;e=e===null?null:e.memoizedState}else e=H.next;var t=Uo===null?V.memoizedState:Uo.next;if(t!==null)Uo=t,H=e;else{if(e===null)throw V.alternate===null?Error(i(467)):Error(i(310));H=e,e={memoizedState:H.memoizedState,baseState:H.baseState,baseQueue:H.baseQueue,queue:H.queue,next:null},Uo===null?V.memoizedState=Uo=e:Uo=Uo.next=e}return Uo}function cs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ls(e){var t=Jo;return Jo+=1,Yo===null&&(Yo=[]),e=to(Yo,e,t),t=V,(Uo===null?t.memoizedState:Uo.next)===null&&(t=t.alternate,P.H=t===null||t.memoizedState===null?gc:_c),e}function us(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ls(e);if(e.$$typeof===de)return;if(e.$$typeof===j)return Ea(e)}throw Error(i(438,String(e)))}function ds(e){var t=null,n=V.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=V.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=cs(),V.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=le;return t.index++,n}function fs(e,t){return typeof t==`function`?t(e):t}function ps(e){return ms(ss(),H,e)}function ms(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Ho&f)===f:(K&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ba&&(d=!0);else if((Ho&p)===p){u=u.next,p===Ba&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,V.lanes|=p,Y|=p;f=u.action,Ko&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,V.lanes|=f,Y|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Hr(o,e.memoizedState)&&(Pc=!0,d&&(n=Va,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function hs(e){var t=ss(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Hr(o,t.memoizedState)||(Pc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function gs(e,t,n){var r=V,a=ss(),o=z;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Hr((H||a).memoizedState,n);if(s&&(a.memoizedState=n,Pc=!0),a=a.queue,Vs(ys.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Uo!==null&&!!(Uo.memoizedState.tag&1),Is(e?9:8,{destroy:void 0},vs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,nd===null)throw Error(i(349));o||Ho&127||_s(r,t,n)}return n}function _s(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=V.updateQueue,t===null?(t=cs(),V.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function vs(e,t,n,r){t.value=n,t.getSnapshot=r,bs(t)&&xs(e)}function ys(e,t,n){return n(function(){bs(t)&&xs(e)})}function bs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Hr(e,n)}catch{return!0}}function xs(e){var t=Oi(e,2);t!==null&&Nd(t,e,2)}function Ss(e){var t=os();if(typeof e==`function`){var n=e;if(e=n(),Ko){et(!0);try{n()}finally{et(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fs,lastRenderedState:e},t}function Cs(e,t,n,r){return e.baseState=n,ms(e,H,typeof r==`function`?r:fs)}function ws(e,t,n,r,a){if(fc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};P.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Ts(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Ts(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=P.T,o={};o.types=a===null?null:a.types,P.T=o;try{var s=n(i,r),c=P.S;c!==null&&c(o,s),Es(e,t,s)}catch(n){Os(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),P.T=a}}else try{a=n(i,r),Es(e,t,a)}catch(n){Os(e,t,n)}}function Es(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ds(e,t,n)},function(n){return Os(e,t,n)}):Ds(e,t,n)}function Ds(e,t,n){t.status=`fulfilled`,t.value=n,ks(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ts(e,n)))}function Os(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,ks(t),t=t.next;while(t!==r)}e.action=null}function ks(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function As(e,t){return t}function js(e,t){if(z){var n=nd.formState;if(n!==null){a:{var r=V;if(z){if(aa){b:{for(var i=aa,a=sa;i.nodeType!==8;){if(!a){i=null;break b}if(i=lm(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){aa=lm(i.nextSibling),r=i.data===`F!`;break a}}la(r)}r=!1}r&&(t=n[0])}}return n=os(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:As,lastRenderedState:t},n.queue=r,n=lc.bind(null,V,r),r.dispatch=n,r=Ss(!1),a=dc.bind(null,V,!1,r.queue),r=os(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=ws.bind(null,V,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ms(e){return Ns(ss(),H,e)}function Ns(e,t,n){if(t=ms(e,t,As)[0],e=ps(fs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ls(t)}catch(e){throw e===Xa?Qa:e}else r=t;t=ss();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(V.flags|=2048,Is(9,{destroy:void 0},Ps.bind(null,i,n),null)),[r,a,e]}function Ps(e,t){e.action=t}function Fs(e){var t=ss(),n=H;if(n!==null)return Ns(t,n,e);ss(),t=t.memoizedState,n=ss();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Is(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=V.updateQueue,t===null&&(t=cs(),V.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Ls(){return ss().memoizedState}function Rs(e,t,n,r){var i=os();V.flags|=e,i.memoizedState=Is(1|t,{destroy:void 0},n,r===void 0?null:r)}function zs(e,t,n,r){var i=ss();r=r===void 0?null:r;var a=i.memoizedState.inst;H!==null&&r!==null&&Qo(r,H.memoizedState.deps)?i.memoizedState=Is(t,a,n,r):(V.flags|=e,i.memoizedState=Is(1|t,a,n,r))}function Bs(e,t){Rs(8390656,8,e,t)}function Vs(e,t){zs(2048,8,e,t)}function Hs(e){V.flags|=4;var t=V.updateQueue;if(t===null)t=cs(),V.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Us(e){var t=ss().memoizedState;return Hs({ref:t,nextImpl:e}),function(){if(W&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Ws(e,t){return zs(4,2,e,t)}function Gs(e,t){return zs(4,4,e,t)}function Ks(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function qs(e,t,n){n=n==null?null:n.concat([e]),zs(4,4,Ks.bind(null,t,e),n)}function Js(){}function Ys(e,t){var n=ss();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Qo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Xs(e,t){var n=ss();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Qo(t,r[1]))return r[0];if(r=e(),Ko){et(!0);try{e()}finally{et(!1)}}return n.memoizedState=[r,t],r}function Zs(e,t,n){return n===void 0||Ho&1073741824&&!(K&261930)?e.memoizedState=t:(e.memoizedState=n,e=jd(),V.lanes|=e,Y|=e,n)}function Qs(e,t,n,r){return Hr(n,t)?n:Eo.current===null?!(Ho&106)||Ho&1073741824&&!(K&261930)?(Pc=!0,e.memoizedState=n):(e=jd(),V.lanes|=e,Y|=e,t):(e=Zs(e,n,r),Hr(e,t)||(Pc=!0),e)}function $s(e,t,n,r,i){var a=F.p;F.p=a!==0&&8>a?a:8;var o=P.T,s={};s.types=o===null?null:o.types,P.T=s,dc(e,!1,t,n);try{var c=i(),l=P.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?uc(e,t,Wa(c,r),Ad(e)):uc(e,t,r,Ad(e))}catch(n){uc(e,t,{then:function(){},status:`rejected`,reason:n},Ad())}finally{F.p=a,o!==null&&s.types!==null&&(o.types=s.types),P.T=o}}function ec(){}function tc(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=nc(e).queue;$s(e,a,t,_e,n===null?ec:function(){return rc(e),n(r)})}function nc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:_e,baseState:_e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fs,lastRenderedState:_e},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function rc(e){var t=nc(e);t.next===null&&(t=e.alternate.memoizedState),uc(e,t.next.queue,{},Ad())}function ic(){return Ea(sh)}function ac(){return ss().memoizedState}function oc(){return ss().memoizedState}function sc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Ad();e=vo(n);var r=yo(t,e,n);r!==null&&(Nd(r,t,n),B(r,t,n)),t={cache:Na()},e.payload=t;return}t=t.return}}function cc(e,t,n){var r=Ad();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},fc(e)?pc(t,n):(n=Di(e,t,n,r),n!==null&&(Nd(n,e,r),mc(n,t,r)))}function lc(e,t,n){uc(e,t,n,Ad())}function uc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(fc(e))pc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Hr(s,o))return Ei(e,t,i,0),nd===null&&Ti(),!1}catch{}if(n=Di(e,t,i,r),n!==null)return Nd(n,e,r),mc(n,t,r),!0}return!1}function dc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},fc(e)){if(t)throw Error(i(479))}else t=Di(e,n,r,2),t!==null&&Nd(t,e,2)}function fc(e){var t=e.alternate;return e===V||t!==null&&t===V}function pc(e,t){Go=Wo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function mc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,vt(e,n)}}var hc={readContext:Ea,use:us,useCallback:Zo,useContext:Zo,useEffect:Zo,useImperativeHandle:Zo,useLayoutEffect:Zo,useInsertionEffect:Zo,useMemo:Zo,useReducer:Zo,useRef:Zo,useState:Zo,useDebugValue:Zo,useDeferredValue:Zo,useTransition:Zo,useSyncExternalStore:Zo,useId:Zo,useHostTransitionStatus:Zo,useFormState:Zo,useActionState:Zo,useOptimistic:Zo,useMemoCache:Zo,useCacheRefresh:Zo,useEffectEvent:Zo},gc={readContext:Ea,use:us,useCallback:function(e,t){return os().memoizedState=[e,t===void 0?null:t],e},useContext:Ea,useEffect:Bs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Rs(4194308,4,Ks.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Rs(4194308,4,e,t)},useInsertionEffect:function(e,t){Rs(4,2,e,t)},useMemo:function(e,t){var n=os();t=t===void 0?null:t;var r=e();if(Ko){et(!0);try{e()}finally{et(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=os();if(n!==void 0){var i=n(t);if(Ko){et(!0);try{n(t)}finally{et(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=cc.bind(null,V,e),[r.memoizedState,e]},useRef:function(e){var t=os();return e={current:e},t.memoizedState=e},useState:function(e){e=Ss(e);var t=e.queue,n=lc.bind(null,V,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Js,useDeferredValue:function(e,t){return Zs(os(),e,t)},useTransition:function(){var e=Ss(!1);return e=$s.bind(null,V,e.queue,!0,!1),os().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=V,a=os();if(z){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),nd===null)throw Error(i(349));K&127||_s(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Bs(ys.bind(null,r,o,e),[e]),r.flags|=2048,Is(9,{destroy:void 0},vs.bind(null,r,o,n,t),null),n},useId:function(){var e=os(),t=nd.identifierPrefix;if(z){var n=Qi,r=Zi;n=(r&~(1<<32-tt(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=qo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Xo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ic,useFormState:js,useActionState:js,useOptimistic:function(e){var t=os();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=dc.bind(null,V,!0,n),n.dispatch=t,[e,t]},useMemoCache:ds,useCacheRefresh:function(){return os().memoizedState=sc.bind(null,V)},useEffectEvent:function(e){var t=os(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},_c={readContext:Ea,use:us,useCallback:Ys,useContext:Ea,useEffect:Vs,useImperativeHandle:qs,useInsertionEffect:Ws,useLayoutEffect:Gs,useMemo:Xs,useReducer:ps,useRef:Ls,useState:function(){return ps(fs)},useDebugValue:Js,useDeferredValue:function(e,t){return Qs(ss(),H.memoizedState,e,t)},useTransition:function(){var e=ps(fs)[0],t=ss().memoizedState;return[typeof e==`boolean`?e:ls(e),t]},useSyncExternalStore:gs,useId:ac,useHostTransitionStatus:ic,useFormState:Ms,useActionState:Ms,useOptimistic:function(e,t){return Cs(ss(),H,e,t)},useMemoCache:ds,useCacheRefresh:oc,useEffectEvent:Us},vc={readContext:Ea,use:us,useCallback:Ys,useContext:Ea,useEffect:Vs,useImperativeHandle:qs,useInsertionEffect:Ws,useLayoutEffect:Gs,useMemo:Xs,useReducer:hs,useRef:Ls,useState:function(){return hs(fs)},useDebugValue:Js,useDeferredValue:function(e,t){var n=ss();return H===null?Zs(n,e,t):Qs(n,H.memoizedState,e,t)},useTransition:function(){var e=hs(fs)[0],t=ss().memoizedState;return[typeof e==`boolean`?e:ls(e),t]},useSyncExternalStore:gs,useId:ac,useHostTransitionStatus:ic,useFormState:Fs,useActionState:Fs,useOptimistic:function(e,t){var n=ss();return H===null?(n.baseState=e,[e,n.queue.dispatch]):Cs(n,H,e,t)},useMemoCache:ds,useCacheRefresh:oc,useEffectEvent:Us};function yc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:D({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var bc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ad(),i=vo(r);i.payload=t,n!=null&&(i.callback=n),t=yo(e,i,r),t!==null&&(Nd(t,e,r),B(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ad(),i=vo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=yo(e,i,r),t!==null&&(Nd(t,e,r),B(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ad(),r=vo(n);r.tag=2,t!=null&&(r.callback=t),t=yo(e,r,n),t!==null&&(Nd(t,e,n),B(t,e,n))}};function xc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Ur(n,r)||!Ur(i,a):!0}function Sc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&bc.enqueueReplaceState(t,t.state,null)}function Cc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=D({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function wc(e){xi(e)}function Tc(e){console.error(e)}function Ec(e){xi(e)}function Dc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Oc(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function kc(e,t,n){return n=vo(n),n.tag=3,n.payload={element:null},n.callback=function(){Dc(e,t)},n}function Ac(e){return e=vo(e),e.tag=3,e}function jc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Oc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Oc(t,n,r),typeof i!=`function`&&(_d===null?_d=new Set([this]):_d.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Mc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Ca(t,n,a,!0),n=jo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Mo===null?Gd():n.alternate===null&&sd===0&&(sd=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===$a?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===$a?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Gd(),!1}if(z)return t=jo.current,t===null?(r!==ca&&(t=Error(i(423),{cause:r}),ha(Ui(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ui(r,n),a=kc(e.stateNode,r,a),bo(e,a),sd!==4&&(sd=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ca&&(e=Error(i(422),{cause:r}),ha(Ui(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ui(o,n),fd===null?fd=[o]:fd.push(o),sd!==4&&(sd=2),t===null)return!0;r=Ui(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=kc(n.stateNode,r,e),bo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(_d===null||!_d.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Ac(a),jc(a,e,n,r),bo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Nc=Error(i(461)),Pc=!1;function Fc(e,t,n,r){t.child=e===null?mo(t,null,n,r):po(t,e.child,n,r)}function Ic(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Ta(t),r=$o(e,t,n,o,a,i),s=rs(),e!==null&&!Pc?(is(e,t,i),ul(e,t,i)):(z&&s&&ta(t),t.flags|=1,Fc(e,t,r,i),t.child)}function Lc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Pi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Rc(e,t,a,r,i)):(e=Li(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!dl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Ur:n,n(o,r)&&e.ref===t.ref)return ul(e,t,i)}return t.flags|=1,e=Fi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Rc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Ur(a,r)&&e.ref===t.ref){if(Pc=!1,t.pendingProps=r=a,dl(e,i))e.flags&131072&&(Pc=!0);else return t.lanes=e.lanes,ul(e,t,i)}}return Kc(e,t,n,r,i)}function zc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Vc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ja(t,a===null?null:a.cachePool),a===null?ko():Oo(t,a),Fo(t);else return r=t.lanes=536870912,Vc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ja(t,null),ko(),Io()):(Ja(t,a.cachePool),Oo(t,a),Io(),t.memoizedState=null);return Fc(e,t,i,n),t.child}function Bc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Vc(e,t,n,r,i){var a=qa();return a=a===null?null:{parent:Ma._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ja(t,null),ko(),Fo(t),e!==null&&Ca(e,t,r,!0),t.childLanes=i,null}function Hc(e,t){return t=tl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Uc(e,t,n){return po(t,e.child,null,n),e=Hc(t,t.pendingProps),e.flags|=2,Lo(t),t.memoizedState=null,e}function Wc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(z){if(r.mode===`hidden`)return e=Hc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Bc(null,e);if(Po(t),(e=aa)?(e=am(e,sa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Xi===null?null:{id:Zi,overflow:Qi},retryLane:536870912,hydrationErrors:null},n=Bi(e),n.return=t,t.child=n,ia=t,aa=null)):e=null,e===null)throw la(t);return t.lanes=536870912,null}return Hc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Po(t),a){if(t.flags&256)t.flags&=-257,t=Uc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Pc||Ca(e,t,n,!1),a=(n&e.childLanes)!==0,Pc||a){if(Eo.current===null){if(r=nd,r!==null&&(s=yt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Oi(e,s),Nd(r,e,s),Nc;Gd()}t=Uc(e,t,n)}else e=o.treeContext,aa=lm(s.nextSibling),ia=t,z=!0,oa=null,sa=!1,e!==null&&ra(t,e),t=Hc(t,r),t.flags|=134221824;return t}return e=Fi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Gc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Kc(e,t,n,r,i){return Ta(t),n=$o(e,t,n,r,void 0,i),r=rs(),e!==null&&!Pc?(is(e,t,i),ul(e,t,i)):(z&&r&&ta(t),t.flags|=1,Fc(e,t,n,i),t.child)}function qc(e,t,n,r,i,a){return Ta(t),t.updateQueue=null,n=ts(t,r,n,i),es(e),r=rs(),e!==null&&!Pc?(is(e,t,a),ul(e,t,a)):(z&&r&&ta(t),t.flags|=1,Fc(e,t,n,a),t.child)}function Jc(e,t,n,r,i){if(Ta(t),t.stateNode===null){var a=ji,o=n.contextType;typeof o==`object`&&o&&(a=Ea(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=bc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},go(t),o=n.contextType,a.context=typeof o==`object`&&o?Ea(o):ji,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(yc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&bc.enqueueReplaceState(a,a.state,null),Co(t,r,a,i),So(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Cc(n,s);a.props=c;var l=a.context,u=n.contextType;o=ji,typeof u==`object`&&u&&(o=Ea(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Sc(t,a,r,o),ho=!1;var f=t.memoizedState;a.state=f,Co(t,r,a,i),So(),l=t.memoizedState,s||f!==l||ho?(typeof d==`function`&&(yc(t,n,d,r),l=t.memoizedState),(c=ho||xc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,_o(e,t),o=t.memoizedProps,u=Cc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ji,typeof l==`object`&&l&&(c=Ea(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Sc(t,a,r,c),ho=!1,f=t.memoizedState,a.state=f,Co(t,r,a,i),So();var p=t.memoizedState;o!==d||f!==p||ho||e!==null&&e.dependencies!==null&&wa(e.dependencies)?(typeof s==`function`&&(yc(t,n,s,r),p=t.memoizedState),(u=ho||xc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&wa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Gc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=po(t,e.child,null,i),t.child=po(t,null,n,i)):Fc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=ul(e,t,i),e}function Yc(e,t,n,r){return pa(),t.flags|=256,Fc(e,t,n,r),t.child}var Xc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zc(e){return{baseLanes:e,cachePool:Ya()}}function Qc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function $c(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Ro.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(z){if(i?No(t):Io(),(e=aa)?(e=am(e,sa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Xi===null?null:{id:Zi,overflow:Qi},retryLane:536870912,hydrationErrors:null},n=Bi(e),n.return=t,t.child=n,ia=t,aa=null)):e=null,e===null)throw la(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Io(),i=t.mode,a=tl({mode:`hidden`,children:a},i),r=Ri(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Zc(n),r.childLanes=Qc(e,o,n),t.memoizedState=Xc,Bc(null,r)):(No(t),el(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return rl(e,t,a,o,r,c,s,n)}return i?(Io(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Fi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=Ri(i,a,n,null),i.flags|=2):i=Fi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Bc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Zc(n):(a=i.cachePool,a===null?a=Ya():(s=Ma._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Qc(e,o,n),t.memoizedState=Xc,Bc(e.child,r)):(No(t),n=e.child,e=n.sibling,n=Fi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function el(e,t){return t=tl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function tl(e,t){return e=Ni(22,e,null,t),e.lanes=0,e}function nl(e,t,n){return po(t,e.child,null,n),e=el(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function rl(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(No(t),t.flags&=-257,nl(e,t,c)):t.memoizedState===null?(Io(),o=a.fallback,s=t.mode,a=tl({mode:`visible`,children:a.children},s),o=Ri(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,po(t,e.child,null,c),a=t.child,a.memoizedState=Zc(c),a.childLanes=Qc(e,r,c),t.memoizedState=Xc,Bc(null,a)):(Io(),t.child=e.child,t.flags|=128,null);if(No(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,ha({value:a,source:null,stack:null})),nl(e,t,c)}if(Pc||Ca(e,t,c,!1),r=(c&e.childLanes)!==0,Pc||r){if(Eo.current!==null)return nl(e,t,c);if(r=nd,r!==null&&(a=yt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Oi(e,a),Nd(r,e,a),Nc;return om(o)||Gd(),nl(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,aa=lm(o.nextSibling),ia=t,z=!0,oa=null,sa=!1,e!==null&&ra(t,e),t=el(t,a.children),t.flags|=134221824,t)}function il(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),xa(e.return,t,n)}function al(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Vo(n)===null&&(t=e),e=e.sibling}return t}function ol(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function sl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function cl(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Ro.current;if(t.flags&128)return zo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,zo(t,o),i===`backwards`&&e!==null?(sl(e),Fc(e,t,r,n),sl(e)):Fc(e,t,r,n),r=z?qi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&il(e,n,t);else if(e.tag===19)il(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=al(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,sl(t)),ol(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Vo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}ol(t,!0,n,null,a,r);break;case`together`:ol(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=al(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),ol(t,!1,i,n,a,r)}return t.child}function ll(e,t,n){var r=t.pendingProps;return ya(t,t.type,r.value),Fc(e,t,r.children,n),t.child}function ul(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Y|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Ca(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Fi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Fi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function dl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&wa(e)))}function fl(e,t,n){switch(t.tag){case 3:De(t,t.stateNode.containerInfo),ya(t,Ma,e.memoizedState.cache),pa();break;case 27:case 5:ke(t);break;case 4:De(t,t.stateNode.containerInfo);break;case 10:ya(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Po(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return No(t),t.flags|=128,null;r=Ca(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?$c(e,t,n):(No(t),e=ul(e,t,n),e===null?null:e.sibling)}No(t);break;case 19:if(t.flags&128)return cl(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Ca(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return cl(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),zo(t,Ro.current),r)break;return null;case 22:return t.lanes=0,zc(e,t,n,t.pendingProps);case 24:ya(t,Ma,e.memoizedState.cache)}return ul(e,t,n)}function pl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Pc=!0;else{if(!dl(e,n)&&!(t.flags&128))return Pc=!1,fl(e,t,n);Pc=!!(e.flags&131072)}}else Pc=!1,z&&t.flags&1048576&&ea(t,qi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=no(t.elementType),t.type=e,typeof e==`function`)Pi(e)?(r=Cc(e,r),t.tag=1,t=Jc(null,t,e,r,n)):(t.tag=0,t=Kc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ie){t.tag=11,t=Ic(null,t,e,r,n);break a}if(a===ae){t.tag=14,t=Lc(null,t,e,r,n);break a}if(a===j){t.tag=10,t.type=e,t=ll(null,t,n);break a}}throw t=he(e)||e,Error(i(306,t,``))}}return t;case 0:return Kc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Cc(r,t.pendingProps),Jc(e,t,r,a,n);case 3:a:{if(De(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,_o(e,t),Co(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ya(t,Ma,r),r!==o.cache&&Sa(t,[Ma],n,!0),So(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Yc(e,t,r,n);break a}if(r!==a){a=Ui(Error(i(424)),t),ha(a),t=Yc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(aa=lm(e.firstChild),ia=t,z=!0,oa=null,sa=!0,n=mo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(pa(),r===a){t=ul(e,t,n);break a}Fc(e,t,r,n)}t=t.child}return t;case 26:return Gc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:z||(t.stateNode=fp(t.type,t.pendingProps,Te.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ke(t),e===null&&z&&(r=t.stateNode=hm(t.type,t.pendingProps,Te.current),ia=t,sa=!0,a=aa,Sp(t.type)?(um=a,aa=lm(r.firstChild)):aa=a),Fc(e,t,t.pendingProps.children,n),Gc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&z&&((a=r=aa)&&(r=rm(r,t.type,t.pendingProps,sa),r===null?a=!1:(t.stateNode=r,ia=t,aa=lm(r.firstChild),sa=!1,a=!0)),a||la(t)),ke(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=$o(e,t,ns,null,null,n),sh._currentValue=a),Gc(e,t),Fc(e,t,r,n),t.child;case 6:return e===null&&z&&((e=n=aa)&&(n=im(n,t.pendingProps,sa),n===null?e=!1:(t.stateNode=n,ia=t,aa=null,e=!0)),e||la(t)),null;case 13:return $c(e,t,n);case 4:return De(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=po(t,null,r,n):Fc(e,t,r,n),t.child;case 11:return Ic(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Gc(e,t),Fc(e,t,r,n),t.child;case 8:return Fc(e,t,t.pendingProps.children,n),t.child;case 12:return Fc(e,t,t.pendingProps.children,n),t.child;case 10:return ll(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Ta(t),a=Ea(a),r=r(a),t.flags|=1,Fc(e,t,r,n),t.child;case 14:return Lc(e,t,t.type,t.pendingProps,n);case 15:return Rc(e,t,t.type,t.pendingProps,n);case 19:return cl(e,t,n);case 31:return Wc(e,t,n);case 22:return zc(e,t,n,t.pendingProps);case 24:return Ta(t),r=Ea(Ma),e===null?(a=qa(),a===null&&(a=nd,o=Na(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},go(t),ya(t,Ma,a)):((e.lanes&n)!==0&&(_o(e,t),Co(t,null,null,n),So()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,ya(t,Ma,r),r!==a.cache&&Sa(t,[Ma],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ya(t,Ma,r))),Fc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:z&&ta(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Gc(e,t),Fc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function ml(e){e.flags|=4}function hl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Hd())e.flags|=8192;else throw ro=$a,Za}}else e.flags&=-16777217}function gl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Hd())e.flags|=8192;else throw ro=$a,Za}}function _l(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:pt(),e.lanes|=t,dd|=t)}function vl(e,t){if(!z)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function yl(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bl(e,t,n){var r=t.pendingProps;switch(na(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yl(t),null;case 1:return yl(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ba(Ma),Oe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(fa(t)?ml(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ma())),yl(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(ml(t),o===null?(yl(t),hl(t,a,null,r,n)):(yl(t),gl(t,o))):o?o===e.memoizedState?(yl(t),t.flags&=-16777217):(ml(t),yl(t),gl(t,o)):(e=e.memoizedProps,e!==r&&ml(t),yl(t),hl(t,a,e,r,n)),null;case 27:if(Ae(t),n=Te.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ml(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return yl(t),t.subtreeFlags&=-33554433,null}e=Ce.current,fa(t)?ua(t,e):(e=hm(a,r,n),t.stateNode=e,ml(t))}return yl(t),t.subtreeFlags&=-33554433,null;case 5:if(Ae(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ml(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return yl(t),t.subtreeFlags&=-33554433,null}if(o=Ce.current,fa(t))ua(t,o);else{var s=lp(Te.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Tt]=t,o[Et]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&ml(t)}}return yl(t),t.subtreeFlags&=-33554433,hl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&ml(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Te.current,fa(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=ia,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Tt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||la(t,!0)}else e=lp(e).createTextNode(r),e[Tt]=t,t.stateNode=e}return yl(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=fa(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Tt]=t}else pa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;yl(t),e=!1}else n=ma(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Lo(t),t):(Lo(t),null);if(t.flags&128)throw Error(i(558))}return yl(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=fa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Tt]=t}else pa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;yl(t),a=!1}else a=ma(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Lo(t),t):(Lo(t),null)}return Lo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),_l(t,t.updateQueue),yl(t),null);case 4:return Oe(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,yl(t),null;case 10:return ba(t.type),yl(t),null;case 19:if(Bo(t),r=t.memoizedState,r===null)return yl(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)vl(r,!1);else{if(sd!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Vo(e),o!==null){for(t.flags|=128,vl(r,!1),e=o.updateQueue,t.updateQueue=e,_l(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ii(n,e),n=n.sibling;return zo(t,Ro.current&1|2),z&&$i(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ue()>hd&&(t.flags|=128,a=!0,vl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Vo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,_l(t,e),vl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!z)return yl(t),null}else 2*Ue()-r.renderingStartTime>hd&&n!==536870912&&(t.flags|=128,a=!0,vl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ue(),e.sibling=null,o=Ro.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||z?zo(t,o):(n=o,Se(jo,t),Se(Ro,n),Mo===null&&(Mo=t)),z&&$i(t,r.treeForkCount),e}return yl(t),null;case 22:case 23:return Lo(t),Ao(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(yl(t),t.subtreeFlags&6&&(t.flags|=8192)):yl(t),n=t.updateQueue,n!==null&&_l(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&xe(Ka),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ba(Ma),yl(t),null;case 25:return null;case 30:return t.flags|=33554432,yl(t),null}throw Error(i(156,t.tag))}function xl(e,t){switch(na(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ba(Ma),Oe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ae(t),null;case 31:if(t.memoizedState!==null){if(Lo(t),t.alternate===null)throw Error(i(340));pa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Lo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));pa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Bo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Oe(),null;case 10:return ba(t.type),null;case 22:case 23:return Lo(t),Ao(),e!==null&&xe(Ka),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ba(Ma),null;case 25:return null;default:return null}}function Sl(e,t){switch(na(t),t.tag){case 3:ba(Ma),Oe();break;case 26:case 27:case 5:Ae(t);break;case 4:Oe();break;case 31:t.memoizedState!==null&&Lo(t);break;case 13:Lo(t);break;case 19:Bo(t);break;case 10:ba(t.type);break;case 22:case 23:Lo(t),Ao(),e!==null&&xe(Ka);break;case 24:ba(Ma)}}function Cl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){pf(t,t.return,e)}}function wl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){pf(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){pf(t,t.return,e)}}function Tl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{To(t,n)}catch(t){pf(e,e.return,t)}}}function El(e,t,n){n.props=Cc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){pf(e,t,n)}}function Dl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=vi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);m(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){pf(e,t,n)}}function Ol(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){pf(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){pf(e,t,n)}else n.current=null}}function kl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Al(e){for(var t=e.return;t!==null&&(Nl(t)&&em(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function jl(e){for(var t=e.return;t!==null&&(Nl(t)&&tm(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function Ml(e){return e.tag===5||e.tag===3||e.tag===27}function Nl(e){return e&&e.tag===7&&e.stateNode!==null}function Pl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){pf(e,e.return,t)}}function Fl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Et]=t}catch(t){pf(e,e.return,t)}}function Il(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Ll(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Il(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Rl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=yn)),kl(e,r),R=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Rl(e,t,n,r),e=e.sibling;e!==null;)Rl(e,t,n,r),e=e.sibling}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),kl(e,r),R=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Tt]=e,t[Et]=n}catch(t){pf(e,e.return,t)}}var Vl=!1,Hl=null;function Ul(e){(e.tag===30||e.subtreeFlags&33554432)&&(Vl=!0)}var Wl=null;function Gl(){var e=Wl;return Wl=null,e}var Kl=0;function ql(e,t,n,r,i){return Kl=0,Jl(e.child,t,n,r,i)}function Jl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Vl=!0,Tp(o,Kl===0?t:t+`_`+Kl,n),Kl++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Jl(e.child,t,n,r,i)&&(a=!0));e=e.sibling}return a}function Yl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Yl(e.child,t)),e=e.sibling}function Xl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Xl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=bi(t.default,t.share),t!==`none`&&(ql(e,n,t,null,!1)||Yl(e.child,!1))}e=e.sibling}}function Zl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=vi(r,n),a=bi(r.default,n.paired?r.share:r.enter);a===`none`?Xl(e):ql(e,i,a,null,!1)?(Xl(e),n.paired||t||Md(e,r.onEnter)):Yl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e,t),e=e.sibling;else Xl(e)}function Ql(e){if(Hl!==null&&Hl.size!==0){var t=Hl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=bi(n.default,n.share);if(a!==`none`&&(ql(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Md(e,n.onShare)):Yl(e.child,!1)),t.delete(r),t.size===0)break}}}Ql(e)}e=e.sibling}}}function $l(e){if(e.tag===30){var t=e.memoizedProps,n=vi(t,e.stateNode),r=Hl===null?void 0:Hl.get(n),i=bi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(ql(e,n,i,null,!1)?r===void 0?Md(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Hl.delete(n),Md(e,t.onShare)):Yl(e.child,!1)),Hl!==null&&Ql(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$l(e),e=e.sibling;else Hl!==null&&Ql(e)}function eu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=vi(t,e.stateNode);t=bi(t.default,t.update),e.flags&=-5,t!==`none`&&ql(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&eu(e);e=e.sibling}}function tu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Yl(e.child,!1))}tu(e)}e=e.sibling}}function nu(e){if(e.tag===30)e.stateNode.paired=null,Yl(e.child,!1),tu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nu(e),e=e.sibling;else tu(e)}function ru(e){for(e=e.child;e!==null;)e.tag===30?Yl(e.child,!1):e.subtreeFlags&33554432&&ru(e),e=e.sibling}function iu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Kl<a.length){var l=a[Kl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Kl===0?n:n+`_`+Kl,i),s&&e.flags&4||(Wl===null&&(Wl=[]),Wl.push(c,Kl===0?r:r+`_`+Kl,t.memoizedProps)),Kl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:iu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function au(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=vi(n,r),a=bi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Kl=0,i=iu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Md(e,n.onUpdate))}else e.subtreeFlags&33554432&&au(e,t);e=e.sibling}}var ou=!1,U=!1,su=!1,cu=!1,lu=typeof WeakSet==`function`?WeakSet:Set,uu=null,du=!1,fu=!1,pu=!1,mu=!1;function hu(e,t,n){if(e=e.containerInfo,sp=gh,e=Jr(e),Yr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,uu=t,t=n?9270:1024;uu!==null;){if(e=uu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&$l(r[a]);if(e.alternate===null&&e.flags&2)n&&Ul(e),gu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&$l(r),gu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Ul(e),gu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,uu=r):(n&&eu(e),gu(n))}}Hl=null}function gu(e){for(;uu!==null;){var t=uu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Cc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){pf(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=vi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=bi(a.default,a.update),a!==`none`&&ql(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,uu=r;break}uu=t.return}}function _u(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&Cl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){pf(n,n.return,e)}else{var i=Cc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){pf(n,n.return,e)}}}r&64&&Tl(n),r&512&&Dl(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{To(e,t)}catch(e){pf(n,n.return,e)}}break;case 27:t===null&&r&4&&Bl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Pl(n),r&512&&Dl(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||ou,!r){var a=t!==null&&t.memoizedState!==null||U;t=ou,i=U,ou=r,(U=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),ou=t,U=i}break;case 30:Lu(e,n),r&512&&Dl(n,n.return);break;case 7:r&512&&Dl(n,n.return);default:Lu(e,n)}}function vu(e,t){for(e=e.child;e!==null;)yu(e,t),e=e.sibling}function yu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){pf(e,e.return,t)}bu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,R=!0}catch(t){pf(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){pf(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&vu(e,t);break;default:vu(e,t)}}function bu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:yu(n,r);break a;case 22:n.memoizedState===null&&bu(n,r);break a;default:bu(n,r)}}e=e.sibling}}function xu(e){var t=e.alternate;t!==null&&(e.alternate=null,xu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Pt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Su=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if($e&&typeof $e.onCommitFiberUnmount==`function`)try{$e.onCommitFiberUnmount(Qe,n)}catch{}switch(n.tag){case 26:U||Ol(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!U&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:U||Ol(n,t),jl(n);var r=Su,i=Cu;Sp(n.type)&&(Su=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),Su=r,Cu=i;break;case 5:U||Ol(n,t),jl(n);case 6:if(n.tag===6&&jl(n),r=Su,i=Cu,Su=null,wu(e,t,n),Su=r,Cu=i,Su!==null){if(Cu)try{(Su.nodeType===9?Su.body:Su.nodeName===`HTML`?Su.ownerDocument.body:Su).removeChild(n.stateNode),R=!0}catch(e){pf(n,t,e)}else try{Su.removeChild(n.stateNode),R=!0}catch(e){pf(n,t,e)}}break;case 18:Su!==null&&(Cu?(e=Su,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(Su,n.stateNode));break;case 4:r=Su,i=Cu,Su=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),Su=r,Cu=i;break;case 0:case 11:case 14:case 15:wl(2,n,t),U||wl(4,n,t),wu(e,t,n);break;case 1:U||(Ol(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&El(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,wu(e,t,n),U=r;break;case 30:Ol(n,t),wu(e,t,n);break;case 7:U||Ol(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){pf(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){pf(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new lu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new lu),t;default:throw Error(i(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){Su=l.stateNode,Cu=!1;break a}break;case 5:Su=l.stateNode,Cu=!1;break a;case 3:case 4:Su=l.stateNode.containerInfo,Cu=!0;break a}l=l.return}if(Su===null)throw Error(i(160));Tu(s,c,o),Su=null,Cu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Au(t,e,n),Nu(e),a&4&&(wl(3,e,e.return),Cl(3,e),wl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),a&512&&(U||r===null||Ol(r,r.return)),a&64&&ou&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ju,Au(t,e,n),Nu(e),a&512&&(U||r===null||Ol(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(ou)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;b:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Mt]||r[Tt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[Tt]=e,zt(r),t=r;break a;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Tt]=e,zt(r),t=r}e.stateNode=t}}else ou||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Fl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||U||t.parentNode.removeChild(t)):a.count--,n===null?ou||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),a&512&&(U||r===null||Ol(r,r.return)),r!==null&&a&4&&Fl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=su,su=!1,Au(t,e,n),su=o,Nu(e),a&512&&(U||r===null||Ol(r,r.return)),e.flags&32){t=e.stateNode;try{dn(t,``),R=!0}catch(t){pf(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Fl(e,t,r===null?t:r.memoizedProps)),a&1024&&(cu=!0);break;case 6:if(Au(t,e,n),Nu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,R=!0}catch(t){pf(e,e.return,t)}}break;case 3:if(R=!1,Wm=null,o=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=o,Nu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){pf(e,e.return,t)}cu&&(cu=!1,Pu(e)),R=!1;break;case 4:a=su,su=ou,r=qt(),o=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=o,R&&fu&&(pu=!0),R=r,su=a;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(pd=Ue()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=ou,l=U,u=su;ou=c||o,su=u||o,U=l||s,Au(t,e,n),U=l,su=u,ou=c,Nu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||ou||U||(t=s||U,n=ou,r=U,ou=o||ou,U=t,Ru(e,2),ou=n,U=r),!o&&su||vu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:a&512&&(U||r===null||Ol(r,r.return)),a=qt(),o=fu,s=(n&335544064)===n,c=e.memoizedProps,fu=s&&bi(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),s&&r!==null&&R&&(e.flags|=4),fu=o,R=a;break;case 21:break;case 7:a&512&&(U||r===null||Ol(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Il(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Nl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Ml(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;zl(e,Ll(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(dn(l,``),n.flags&=-33),zl(e,Ll(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Rl(e,Ll(e),u,s);break;default:throw Error(i(161))}}catch(t){pf(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else au(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Zl(e,!1);else switch(e.tag){case 3:if(mu=du=!1,Gl(),Fu(t,e),!du&&!pu){if(e=Wl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),mu=!0}Wl=null;break;case 5:Fu(t,e);break;case 4:r=du,du=!1,Fu(t,e),du&&(pu=!0),du=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Zl(e,!1));break;case 30:r=du,i=Gl(),du=!1,Fu(t,e),du&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=vi(a,o),o=vi(n.memoizedProps,o);var s=bi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Kl=0,t=iu(e,n,t,o,s,a,!0),Kl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Md(e,e.memoizedProps.onUpdate),Wl=i):i!==null&&(i.push.apply(i,Wl),Wl=i),du=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_u(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:wl(4,n,n.return),Ru(n,r);break;case 1:Ol(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&El(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Ol(n,n.return),n.tag!==5&&n.tag!==27||jl(n),Ru(n,r);break;case 6:jl(n);break;case 26:Ol(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||U||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:Ol(n,n.return),Ru(n,r);break;case 7:Ol(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),Cl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){pf(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)wo(l[i],c)}catch(e){pf(r,r.return,e)}}s&&o&64&&Tl(a),Dl(a,a.return);break;case 27:n&2&&Bl(a);case 5:a.tag!==5&&a.tag!==27||Al(a),zu(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 6:Al(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||ou||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Dl(a,a.return);break;case 30:zu(i,a,n),Dl(a,a.return);break;case 7:Dl(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Pa(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Pa(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&ru(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&nu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&Cl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&mu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Pa(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){pf(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:Hu(e,t,n,r);break;case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&nu(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&nu(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Yl(a.child,!0),Yl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),Cl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Hl===null&&(Hl=new Map),Hl.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&wl(9,e,e.return);break;case 3:Xu(e);break;case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:wl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;uu!==null;){var n=uu;switch(n.tag){case 0:case 11:case 15:wl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Pa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,uu=r;else a:for(n=e;uu!==null;){r=uu;var i=r.sibling,a=r.return;if(xu(r),r===n){uu=null;break a}if(i!==null){i.return=a,uu=i;break a}uu=a}}}var ed={getCacheForType:function(e){var t=Ea(Ma),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ea(Ma).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,nd=null,G=null,K=0,q=0,J=null,rd=!1,id=!1,ad=!1,od=0,sd=0,Y=0,cd=0,ld=0,ud=0,dd=0,fd=null,X=null,Z=!1,pd=0,md=0,hd=1/0,gd=null,_d=null,vd=0,yd=null,bd=null,xd=0,Sd=0,Cd=null,wd=null,Td=null,Ed=null,Dd=null,Od=0,kd=null;function Ad(){return W&2&&K!==0?K&-K:P.T===null?St():Pf()}function jd(){if(ud===0){if(!(K&536870912)||z){var e=ot;ot<<=1,!(ot&3932160)&&(ot=262144),ud=e}else ud=536870912}return e=jo.current,e!==null&&(e.flags|=32),ud}function Md(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(vi(e.memoizedProps,n))),Ed===null&&(Ed=[]),Ed.push(t.bind(null,r))}}function Nd(e,t,n){(e===nd&&(q===2||q===9)||e.cancelPendingCommit!==null)&&(Bd(e,0),Ld(e,K,ud,!1)),ht(e,n),(!(W&2)||e!==nd)&&(e===nd&&(!(W&2)&&(cd|=n),sd===4&&Ld(e,K,ud,!1)),Ef(e))}function Pd(e,t,n){if(W&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||ut(e,t),a=r?Jd(e,t):Kd(e,t,!0),o=r;do{if(a===0){id&&!r&&Ld(e,t,0,!1);break}if(n=e.current.alternate,o&&!Id(n)){a=Kd(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Bd(c,s).flags|=256),s=Kd(c,s,!1),s!==2&&s!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break a}o=X,X=a,o!==null&&(X===null?X=o:X.push.apply(X,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Bd(e,0),Ld(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ld(r,t,ud,!rd);break a;case 2:X=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=pd+300-Ue(),10<a)){if(Ld(r,t,ud,!rd),lt(r,0,!0)!==0)break a;xd=t,r.timeoutHandle=gp(Fd.bind(null,r,n,X,gd,Z,t,ud,cd,dd,rd,o,`Throttled`,-0,0),a);break a}Fd(r,n,X,gd,Z,t,ud,cd,dd,rd,o,null,-0,0)}break}while(1);Ef(e)}function Fd(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;if(d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:yn},Hl=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?pd-Ue():(a&4194048)===a?md-Ue():0,m=eh(d,m),m!==null)){xd=a,e.cancelPendingCommit=m(tf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Ld(e,a,o,!l);return}tf(e,t,a,n,r,i,o,s,c,l,u,d)}function Id(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Hr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ld(e,t,n,r){t=dt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-tt(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&_t(e,n,t)}function Rd(){return W&6?!0:(Df(0,!1),!1)}function zd(){if(G!==null){if(q===0)var e=G.return;else e=G,va=_a=null,as(e),oo=null,so=0,e=G;for(;e!==null;)Sl(e.alternate,e),e=e.return;G=null}}function Bd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),xd=0,zd(),nd=e,G=n=Fi(e.current,null),K=t,q=0,J=null,rd=!1,id=ut(e,t),ad=!1,dd=ud=ld=cd=Y=sd=0,X=fd=null,Z=!1,od=dt(e,t),Ti(),n}function Vd(e,t){V=null,P.H=hc,t===Xa||t===Qa?(t=io(),q=3):t===Za?(t=io(),q=4):q=t===Nc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,J=t,G===null&&(sd=1,Dc(e,Ui(t,e.current)))}function Hd(){var e=jo.current;return e===null?!0:(K&4194048)===K?Mo===null:(K&62914560)===K||K&536870912?e===Mo:!1}function Ud(){var e=P.H;return P.H=hc,e===null?hc:e}function Wd(){var e=P.A;return P.A=ed,e}function Gd(){sd=4,rd||(K&4194048)!==K&&jo.current!==null||(id=!0),!(Y&134217727)&&!(cd&134217727)||nd===null||Ld(nd,K,ud,!1)}function Kd(e,t,n){var r=W;W|=2;var i=Ud(),a=Wd();(nd!==e||K!==t)&&(gd=null,Bd(e,t)),t=!1;var o=sd;a:do try{if(q!==0&&G!==null){var s=G,c=J;switch(q){case 8:zd(),o=6;break a;case 3:case 2:case 9:case 6:jo.current===null&&(t=!0);var l=q;if(q=0,J=null,Qd(e,s,c,l),n&&id){o=0;break a}break;default:l=q,q=0,J=null,Qd(e,s,c,l)}}qd(),o=sd;break}catch(t){Vd(e,t)}while(1);return t&&e.shellSuspendCounter++,va=_a=null,W=r,P.H=i,P.A=a,G===null&&(nd=null,K=0,Ti()),o}function qd(){for(;G!==null;)Xd(G)}function Jd(e,t){var n=W;W|=2;var r=Ud(),a=Wd();nd!==e||K!==t?(gd=null,hd=Ue()+500,Bd(e,t)):id=ut(e,t);a:do try{if(q!==0&&G!==null){t=G;var o=J;b:switch(q){case 1:q=0,J=null,Qd(e,t,o,1);break;case 2:case 9:if(eo(o)){q=0,J=null,Zd(t);break}t=function(){q!==2&&q!==9||nd!==e||(q=7),Ef(e)},o.then(t,t);break a;case 3:q=7;break a;case 4:q=5;break a;case 7:eo(o)?(q=0,J=null,Zd(t)):(q=0,J=null,Qd(e,t,o,7));break;case 5:var s=null;switch(G.tag){case 26:s=G.memoizedState;case 5:case 27:var c=G;if(s?Ym(s):c.stateNode.complete){q=0,J=null;var l=c.sibling;if(l!==null)G=l;else{var u=c.return;u===null?G=null:(G=u,$d(u))}break b}}q=0,J=null,Qd(e,t,o,5);break;case 6:q=0,J=null,Qd(e,t,o,6);break;case 8:zd(),sd=6;break a;default:throw Error(i(462))}}Yd();break}catch(t){Vd(e,t)}while(1);return va=_a=null,P.H=r,P.A=a,W=n,G===null?(nd=null,K=0,Ti(),sd):0}function Yd(){for(;G!==null&&!Ve();)Xd(G)}function Xd(e){var t=pl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?$d(e):G=t}function Zd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=qc(n,t,t.pendingProps,t.type,void 0,K);break;case 11:t=qc(n,t,t.pendingProps,t.type.render,t.ref,K);break;case 5:as(t);var r=t;r===ia&&(z?(da(r),r.tag===5&&r.stateNode!=null&&(aa=r.stateNode)):(da(r),z=!0));default:Sl(n,t),t=G=Ii(t,od),t=pl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?$d(e):G=t}function Qd(e,t,n,r){va=_a=null,as(t),oo=null,so=0;var i=t.return;try{if(Mc(e,i,t,n,K)){sd=1,Dc(e,Ui(n,e.current)),G=null;return}}catch(t){if(i!==null)throw G=i,t;sd=1,Dc(e,Ui(n,e.current)),G=null;return}t.flags&32768?(z||r===1?e=!0:id||K&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=jo.current,r!==null&&r.tag===13&&(r.flags|=16384))),ef(t,e)):$d(t)}function $d(e){var t=e;do{if(t.flags&32768){ef(t,rd);return}e=t.return;var n=bl(t.alternate,t,od);if(n!==null){G=n;return}if(t=t.sibling,t!==null){G=t;return}G=t=e}while(t!==null);sd===0&&(sd=5)}function ef(e,t){do{var n=xl(e.alternate,e);if(n!==null){n.flags&=32767,G=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){G=e;return}G=e=n}while(e!==null);sd=6,G=null}function tf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do uf();while(vd!==0);if(W&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===nd&&(G=nd=null,K=0),bd=t,yd=e,xd=n,Cd=a,wd=r,nf(e,t,n,s,c,l,f)}}function nf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Sd=s,s|=wi,gt(e,n,s,r,i,a),Ed=null,(n&335544064)===n?(Dd=La(e),r=10262):(Dd=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(qe,function(){return df(),null})):(e.callbackNode=null,e.callbackPriority=0),Vl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=P.T,P.T=null,i=F.p,F.p=2,a=W,W|=4;try{hu(e,t,n)}finally{W=a,F.p=i,P.T=r}}vd=1,Vl?Td=Mp(o,e.containerInfo,Dd,of,sf,af,cf,df,rf,null,null):(of(),sf(),cf())}function rf(e){if(vd!==0){var t=yd.onRecoverableError;t(e,{componentStack:null})}}function af(){vd===3&&(vd=0,Iu(bd,yd),vd=4)}function of(){if(vd===1){vd=0;var e=yd,t=bd,n=xd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=P.T,P.T=null;var i=F.p;F.p=2;var a=W;W|=4;try{fu=pu=!1,Mu(t,e,n),n=cp;var o=Jr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&qr(s.ownerDocument.documentElement,s)){if(c!==null&&Yr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Kr(s,h),v=Kr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,F.p=i,P.T=r}}e.current=t,vd=2}}function sf(){if(vd===2){vd=0;var e=yd,t=bd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=P.T,P.T=null;var r=F.p;F.p=2;var i=W;W|=4;try{_u(e,t.alternate,t)}finally{W=i,F.p=r,P.T=n}}vd=3}}function cf(){if(vd===4||vd===3){vd=0;var e=Td;Td=null,He();var t=yd,n=bd,r=xd,i=wd,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?vd=5:(vd=0,bd=yd=null,lf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(_d=null),xt(r),n=n.stateNode,$e&&typeof $e.onCommitFiberRoot==`function`)try{$e.onCommitFiberRoot(Qe,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=P.T,a=F.p,F.p=2,P.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{P.T=n,F.p=a}}if(i=Ed,o=Dd,Dd=null,i!==null&&(Ed=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);xd&3&&uf(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===kd?Od++:(Od=0,kd=t):(Od=0,kd=null),Df(0,!1)}}function lf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Pa(t)))}function uf(){return Td!==null&&(Td.skipTransition(),Td=null),of(),sf(),cf(),df()}function df(){if(vd!==5)return!1;var e=yd,t=Sd;Sd=0;var n=xt(xd),r=P.T,a=F.p;try{F.p=32>n?32:n,P.T=null,n=Cd,Cd=null;var o=yd,s=xd;if(vd=0,bd=yd=null,xd=0,W&6)throw Error(i(331));var c=W;if(W|=4,Zu(o.current),Uu(o,o.current,s,n),W=c,Df(0,!1),$e&&typeof $e.onPostCommitFiberRoot==`function`)try{$e.onPostCommitFiberRoot(Qe,o)}catch{}return!0}finally{F.p=a,P.T=r,lf(e,t)}}function ff(e,t,n){t=Ui(n,t),t=kc(e.stateNode,t,2),e=yo(e,t,2),e!==null&&(ht(e,2),Ef(e))}function pf(e,t,n){if(e.tag===3)ff(e,e,n);else for(;t!==null;){if(t.tag===3){ff(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(_d===null||!_d.has(r))){e=Ui(n,e),n=Ac(2),r=yo(t,n,2),r!==null&&(jc(n,r,t,e),ht(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,nd===e&&(K&n)===n&&(sd===4||sd===3&&(K&62914560)===K&&300>Ue()-pd?W&2?ld|=n:Bd(e,0):ld|=n,dd===K&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=pt()),e=Oi(e,t),e!==null&&(ht(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return ze(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-tt(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=K,a=lt(r,r===nd?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||ut(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ue(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}vd!==0&&vd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-tt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=ft(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=nd,n=K,n=lt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(q===2||q===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Be(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||ut(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Be(r),xt(n)){case 2:case 8:n=Ke;break;case 32:n=qe;break;case 268435456:n=Ye;break;default:n=qe}return r=jf.bind(null,e),n=ze(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Be(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(vd!==0&&vd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(uf()&&e.callbackNode!==n)return null;var r=K;return r=lt(e,e===nd?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Pd(e,r,t),Af(e,Ue()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(uf())return null;Pd(e,t,!0)}function Nf(){bp(function(){W&6?ze(Ge,Of):kf()})}function Pf(){if(Tf===0){var e=Ba;e===0&&(e=at,at<<=1,!(at&261888)&&(at=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:vn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Et]||null).action),o=r.submitter;o&&(t=(t=o[Et]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Bn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);tc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),tc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<hi.length;Lf++){var Rf=hi[Lf];gi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}gi(si,`onAnimationEnd`),gi(ci,`onAnimationIteration`),gi(li,`onAnimationStart`),gi(`dblclick`,`onDoubleClick`),gi(`focusin`,`onFocus`),gi(`focusout`,`onBlur`),gi(ui,`onTransitionRun`),gi(di,`onTransitionStart`),gi(fi,`onTransitionCancel`),gi(pi,`onTransitionEnd`),Ht(`onMouseEnter`,[`mouseout`,`mouseover`]),Ht(`onMouseLeave`,[`mouseout`,`mouseover`]),Ht(`onPointerEnter`,[`pointerout`,`pointerover`]),Ht(`onPointerLeave`,[`pointerout`,`pointerover`]),L(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),L(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),L(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),L(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),L(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),L(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){xi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){xi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Ot];n===void 0&&(n=t[Ot]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,I.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!kn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Ft(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}En(function(){var r=a,i=xn(n),s=[];a:{var c=mi.get(e);if(c!==void 0){var l=Bn,u=e;switch(e){case`keypress`:if(Fn(n)===0)break a;case`keydown`:case`keyup`:l=ir;break;case`focusin`:u=`focus`,l=Yn;break;case`focusout`:u=`blur`,l=Yn;break;case`beforeblur`:case`afterblur`:l=Yn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=qn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Jn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=sr;break;case si:case ci:case li:l=Xn;break;case pi:l=cr;break;case`scroll`:case`scrollend`:l=Hn;break;case`wheel`:l=lr;break;case`copy`:case`cut`:case`paste`:l=Zn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=ar;break;case`submit`:l=or;break;case`toggle`:case`beforetoggle`:l=ur}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Dn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==bn&&(u=n.relatedTarget||n.fromElement)&&(Ft(u)||u[Dt]))break a;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Ft(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=qn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ar,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Lt(c),h=l==null?u:Lt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Ft(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?E(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}a:{if(c=r?Lt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Ar;else if(wr(c)){if(jr)_=Br;else{_=Rr;var v=Lr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&hn(r.elementType)&&(_=Ar):_=zr;if(_&&=_(e,r)){Tr(s,_,n,i);break a}v&&v(e,c,r)}switch(v=r?Lt(r):window,e){case`focusin`:(wr(v)||v.contentEditable===`true`)&&(Zr=v,Qr=r,$r=null);break;case`focusout`:$r=Qr=Zr=null;break;case`mousedown`:ei=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ei=!1,ti(s,n,i);break;case`selectionchange`:if(Xr)break;case`keydown`:case`keyup`:ti(s,n,i)}var y;if(fr)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else br?vr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(hr&&n.locale!==`ko`&&(br||b!==`onCompositionStart`?b===`onCompositionEnd`&&br&&(y=Pn()):(jn=i,Mn=`value`in jn?jn.value:jn.textContent,br=!0)),v=Jf(r,b),0<v.length&&(b=new Qn(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=yr(n),y!==null&&(b.data=y)))),(y=mr?xr(e,n):Sr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new Qn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Dn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Dn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Dn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Dn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||dn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&dn(e,``+r);else return;break;case`className`:Yt(e,`class`,r);break;case`tabIndex`:Yt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Yt(e,n,r);break;case`style`:mn(e,r,o);return;case`data`:if(t!==`object`){Yt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=vn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=vn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=yn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=vn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Jt(e,`popover`,r);break;case`xlinkActuate`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Jt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=gn.get(n)||n,Jt(e,n,r);else return}R=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:mn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)dn(e,r);else if(typeof r==`number`||typeof r==`bigint`)dn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=yn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!Vt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Et]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break a}R=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Jt(e,n,r)}return}R=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}on(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&cn(e,!!r,n,!0):cn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}un(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(hn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(R=!0),o=m;break;case`name`:m!==f&&(R=!0),a=m;break;case`checked`:m!==f&&(R=!0),u=m;break;case`defaultChecked`:m!==f&&(R=!0),d=m;break;case`value`:m!==f&&(R=!0),s=m;break;case`defaultValue`:m!==f&&(R=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}an(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(R=!0),p=o;break;case`defaultValue`:o!==l&&(R=!0),c=o;break;case`multiple`:o!==l&&(R=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?cn(e,!!n,n?[]:``,!1):cn(e,!!n,t,!0)):cn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(R=!0),p=a;break;case`defaultValue`:a!==o&&(R=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}ln(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(R=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(hn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Tt]=r,n[Et]=t,np(n,e,t),zt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Mt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:D({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),m(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),m(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){m(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];m(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&m(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag!==6&&(e=b(e),t.observe(e),!1)}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),m(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag!==6&&(e=b(e),t.unobserve(e),!1)}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];m(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Ft(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=E(n,a,T),t===null?t=!1:(m(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=E(r,a,T),t===null?t=!1:(m(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];m(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Pt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Mt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===yn&&(e.onclick=null),Pt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Pt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=F.d;F.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=Rd();return e||t}function Cm(e){var t=It(e);t!==null&&t.tag===5&&t.type===`form`?rc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=rn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),zt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+rn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+rn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+rn(n.imageSizes)+`"]`)):i+=`[href="`+rn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=D({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Nt]=!0,o.onload=o.onerror=function(){Bt(o)}),zt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+rn(r)+`"][href="`+rn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=D({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),zt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Rt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=D({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);zt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Rt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=D({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),zt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Rt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=D({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),zt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Te.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Rt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Rt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Rt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+rn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return D({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Nt]){r.loading=1;return}}else t=e.createElement(`link`),t[Nt]=!0,t.onload=t.onerror=Bt.bind(null,t),np(t,`link`,n),zt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+rn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+rn(n.href)+`"]`);if(r)return t.instance=r,zt(r),r;var a=D({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),zt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,zt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),zt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,zt(a),a):(r=n,(a=vm.get(o))&&(r=D({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),zt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Mt]||a[Tt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,zt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),zt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:j,Provider:null,Consumer:null,_currentValue:_e,_currentValue2:_e,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=mt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mt(0),this.hiddenUpdates=mt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ni(3,null,null,t),e.current=a,a.stateNode=e,t=Na(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},go(a),e}function uh(e){return e?(e=ji,e):ji}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=vo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=yo(e,r,t),n!==null&&(Nd(n,e,t),B(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Oi(e,67108864);t!==null&&Nd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=Ad();t=bt(t);var n=Oi(e,t);n!==null&&Nd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=P.T;P.T=null;var a=F.p;try{F.p=2,yh(e,t,n,r)}finally{F.p=a,P.T=i}}function vh(e,t,n,r){var i=P.T;P.T=null;var a=F.p;try{F.p=8,yh(e,t,n,r)}finally{F.p=a,P.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=It(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=ct(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-tt(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(hd=Ue()+500,Df(0,!1))}}break;case 31:case 13:s=Oi(a,2),s!==null&&Nd(s,a,2),Rd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=xn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Ft(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(We()){case Ge:return 2;case Ke:return 8;case qe:case Je:return 32;case Ye:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=It(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Ft(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,Ct(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,Ct(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);bn=r,n.target.dispatchEvent(r),bn=null}else return t=It(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=It(n);a!==null&&(e.splice(t,3),t-=3,tc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Et]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Et]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;dh(n,Ad(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),Rd(),t[Dt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=St();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.0`)throw Error(i(527,Kh,`19.3.0`));F.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=u(t),e=e===null?null:f(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.0`,rendererPackageName:`react-dom`,currentDispatcherRef:P,reconcilerVersion:`19.3.0`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{Qe=Jh.inject(qh),$e=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=wc,s=Tc,c=Ec;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Dt]=t.current,Wf(e),new Wh(t)}})),_=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=d(),y=_();function b(e,t){let n=t||{};return(e[e.length-1]===``?[...e,``]:e).join((n.padRight?` `:``)+`,`+(n.padLeft===!1?``:` `)).trim()}var x=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,S=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,C={};function w(e,t){return((t||C).jsx?S:x).test(e)}var T=/[ \t\n\f\r]/g;function E(e){return typeof e==`object`?e.type===`text`&&D(e.value):D(e)}function D(e){return e.replace(T,``)===``}var O=class{constructor(e,t,n){this.normal=t,this.property=e,n&&(this.space=n)}};O.prototype.normal={},O.prototype.property={},O.prototype.space=void 0;function ee(e,t){let n={},r={};for(let t of e)Object.assign(n,t.property),Object.assign(r,t.normal);return new O(n,r,t)}function te(e){return e.toLowerCase()}var k=class{constructor(e,t){this.attribute=t,this.property=e}};k.prototype.attribute=``,k.prototype.booleanish=!1,k.prototype.boolean=!1,k.prototype.commaOrSpaceSeparated=!1,k.prototype.commaSeparated=!1,k.prototype.defined=!1,k.prototype.mustUseProperty=!1,k.prototype.number=!1,k.prototype.overloadedBoolean=!1,k.prototype.property=``,k.prototype.spaceSeparated=!1,k.prototype.space=void 0;var ne=s({boolean:()=>A,booleanish:()=>j,commaOrSpaceSeparated:()=>oe,commaSeparated:()=>ae,number:()=>M,overloadedBoolean:()=>ie,spaceSeparated:()=>N}),re=0,A=se(),j=se(),ie=se(),M=se(),N=se(),ae=se(),oe=se();function se(){return 2**++re}var ce=Object.keys(ne),le=class extends k{constructor(e,t,n,r){let i=-1;if(super(e,t),ue(this,`space`,r),typeof n==`number`)for(;++i<ce.length;){let e=ce[i];ue(this,ce[i],(n&ne[e])===ne[e])}}};le.prototype.defined=!0;function ue(e,t,n){n&&(e[t]=n)}function de(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let a=new le(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(a.mustUseProperty=!0),t[r]=a,n[te(r)]=r,n[te(a.attribute)]=r}return new O(t,n,e.space)}var fe=de({properties:{ariaActiveDescendant:null,ariaAtomic:j,ariaAutoComplete:null,ariaBusy:j,ariaChecked:j,ariaColCount:M,ariaColIndex:M,ariaColSpan:M,ariaControls:N,ariaCurrent:null,ariaDescribedBy:N,ariaDetails:null,ariaDisabled:j,ariaDropEffect:N,ariaErrorMessage:null,ariaExpanded:j,ariaFlowTo:N,ariaGrabbed:j,ariaHasPopup:null,ariaHidden:j,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:N,ariaLevel:M,ariaLive:null,ariaModal:j,ariaMultiLine:j,ariaMultiSelectable:j,ariaOrientation:null,ariaOwns:N,ariaPlaceholder:null,ariaPosInSet:M,ariaPressed:j,ariaReadOnly:j,ariaRelevant:null,ariaRequired:j,ariaRoleDescription:N,ariaRowCount:M,ariaRowIndex:M,ariaRowSpan:M,ariaSelected:j,ariaSetSize:M,ariaSort:null,ariaValueMax:M,ariaValueMin:M,ariaValueNow:M,ariaValueText:null,role:null},transform(e,t){return t===`role`?t:`aria-`+t.slice(4).toLowerCase()}});function pe(e,t){return t in e?e[t]:t}function me(e,t){return pe(e,t.toLowerCase())}var he=de({attributes:{acceptcharset:`accept-charset`,classname:`class`,htmlfor:`for`,httpequiv:`http-equiv`},mustUseProperty:[`checked`,`multiple`,`muted`,`selected`],properties:{abbr:null,accept:ae,acceptCharset:N,accessKey:N,action:null,allow:null,allowFullScreen:A,allowPaymentRequest:A,allowUserMedia:A,alpha:A,alt:null,as:null,async:A,autoCapitalize:null,autoComplete:N,autoFocus:A,autoPlay:A,blocking:N,capture:null,charSet:null,checked:A,cite:null,className:N,closedBy:null,colorSpace:null,cols:M,colSpan:M,command:null,commandFor:null,content:null,contentEditable:j,controls:A,controlsList:N,coords:M|ae,crossOrigin:null,data:null,dateTime:null,decoding:null,default:A,defer:A,dir:null,dirName:null,disabled:A,download:ie,draggable:j,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:A,formTarget:null,headers:N,height:M,hidden:ie,high:M,href:null,hrefLang:null,htmlFor:N,httpEquiv:N,id:null,imageSizes:null,imageSrcSet:null,inert:A,inputMode:null,integrity:null,is:null,isMap:A,itemId:null,itemProp:N,itemRef:N,itemScope:A,itemType:N,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:A,low:M,manifest:null,max:null,maxLength:M,media:null,method:null,min:null,minLength:M,multiple:A,muted:A,name:null,nonce:null,noModule:A,noValidate:A,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:A,optimum:M,pattern:null,ping:N,placeholder:null,playsInline:A,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:A,referrerPolicy:null,rel:N,required:A,reversed:A,rows:M,rowSpan:M,sandbox:N,scope:null,scoped:A,seamless:A,selected:A,shadowRootClonable:A,shadowRootCustomElementRegistry:A,shadowRootDelegatesFocus:A,shadowRootMode:null,shadowRootSerializable:A,shape:null,size:M,sizes:null,slot:null,span:M,spellCheck:j,src:null,srcDoc:null,srcLang:null,srcSet:null,start:M,step:null,style:null,tabIndex:M,target:null,title:null,translate:null,type:null,typeMustMatch:A,useMap:null,value:j,width:M,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:N,axis:null,background:null,bgColor:null,border:M,borderColor:null,bottomMargin:M,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:A,declare:A,event:null,face:null,frame:null,frameBorder:null,hSpace:M,leftMargin:M,link:null,longDesc:null,lowSrc:null,marginHeight:M,marginWidth:M,noResize:A,noHref:A,noShade:A,noWrap:A,object:null,profile:null,prompt:null,rev:null,rightMargin:M,rules:null,scheme:null,scrolling:j,standby:null,summary:null,text:null,topMargin:M,valueType:null,version:null,vAlign:null,vLink:null,vSpace:M,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:A,disablePictureInPicture:A,disableRemotePlayback:A,exportParts:ae,part:N,prefix:null,property:null,results:M,security:null,unselectable:null},space:`html`,transform:me}),ge=de({attributes:{accentHeight:`accent-height`,alignmentBaseline:`alignment-baseline`,arabicForm:`arabic-form`,baselineShift:`baseline-shift`,capHeight:`cap-height`,className:`class`,clipPath:`clip-path`,clipRule:`clip-rule`,colorInterpolation:`color-interpolation`,colorInterpolationFilters:`color-interpolation-filters`,colorProfile:`color-profile`,colorRendering:`color-rendering`,crossOrigin:`crossorigin`,dataType:`datatype`,dominantBaseline:`dominant-baseline`,enableBackground:`enable-background`,fillOpacity:`fill-opacity`,fillRule:`fill-rule`,floodColor:`flood-color`,floodOpacity:`flood-opacity`,fontFamily:`font-family`,fontSize:`font-size`,fontSizeAdjust:`font-size-adjust`,fontStretch:`font-stretch`,fontStyle:`font-style`,fontVariant:`font-variant`,fontWeight:`font-weight`,glyphName:`glyph-name`,glyphOrientationHorizontal:`glyph-orientation-horizontal`,glyphOrientationVertical:`glyph-orientation-vertical`,hrefLang:`hreflang`,horizAdvX:`horiz-adv-x`,horizOriginX:`horiz-origin-x`,horizOriginY:`horiz-origin-y`,imageRendering:`image-rendering`,letterSpacing:`letter-spacing`,lightingColor:`lighting-color`,markerEnd:`marker-end`,markerMid:`marker-mid`,markerStart:`marker-start`,maskType:`mask-type`,navDown:`nav-down`,navDownLeft:`nav-down-left`,navDownRight:`nav-down-right`,navLeft:`nav-left`,navNext:`nav-next`,navPrev:`nav-prev`,navRight:`nav-right`,navUp:`nav-up`,navUpLeft:`nav-up-left`,navUpRight:`nav-up-right`,onAbort:`onabort`,onActivate:`onactivate`,onAfterPrint:`onafterprint`,onBeforePrint:`onbeforeprint`,onBegin:`onbegin`,onCancel:`oncancel`,onCanPlay:`oncanplay`,onCanPlayThrough:`oncanplaythrough`,onChange:`onchange`,onClick:`onclick`,onClose:`onclose`,onCopy:`oncopy`,onCueChange:`oncuechange`,onCut:`oncut`,onDblClick:`ondblclick`,onDrag:`ondrag`,onDragEnd:`ondragend`,onDragEnter:`ondragenter`,onDragExit:`ondragexit`,onDragLeave:`ondragleave`,onDragOver:`ondragover`,onDragStart:`ondragstart`,onDrop:`ondrop`,onDurationChange:`ondurationchange`,onEmptied:`onemptied`,onEnd:`onend`,onEnded:`onended`,onError:`onerror`,onFocus:`onfocus`,onFocusIn:`onfocusin`,onFocusOut:`onfocusout`,onHashChange:`onhashchange`,onInput:`oninput`,onInvalid:`oninvalid`,onKeyDown:`onkeydown`,onKeyPress:`onkeypress`,onKeyUp:`onkeyup`,onLoad:`onload`,onLoadedData:`onloadeddata`,onLoadedMetadata:`onloadedmetadata`,onLoadStart:`onloadstart`,onMessage:`onmessage`,onMouseDown:`onmousedown`,onMouseEnter:`onmouseenter`,onMouseLeave:`onmouseleave`,onMouseMove:`onmousemove`,onMouseOut:`onmouseout`,onMouseOver:`onmouseover`,onMouseUp:`onmouseup`,onMouseWheel:`onmousewheel`,onOffline:`onoffline`,onOnline:`ononline`,onPageHide:`onpagehide`,onPageShow:`onpageshow`,onPaste:`onpaste`,onPause:`onpause`,onPlay:`onplay`,onPlaying:`onplaying`,onPopState:`onpopstate`,onProgress:`onprogress`,onRateChange:`onratechange`,onRepeat:`onrepeat`,onReset:`onreset`,onResize:`onresize`,onScroll:`onscroll`,onSeeked:`onseeked`,onSeeking:`onseeking`,onSelect:`onselect`,onShow:`onshow`,onStalled:`onstalled`,onStorage:`onstorage`,onSubmit:`onsubmit`,onSuspend:`onsuspend`,onTimeUpdate:`ontimeupdate`,onToggle:`ontoggle`,onUnload:`onunload`,onVolumeChange:`onvolumechange`,onWaiting:`onwaiting`,onZoom:`onzoom`,overlinePosition:`overline-position`,overlineThickness:`overline-thickness`,paintOrder:`paint-order`,panose1:`panose-1`,pointerEvents:`pointer-events`,referrerPolicy:`referrerpolicy`,renderingIntent:`rendering-intent`,shapeRendering:`shape-rendering`,stopColor:`stop-color`,stopOpacity:`stop-opacity`,strikethroughPosition:`strikethrough-position`,strikethroughThickness:`strikethrough-thickness`,strokeDashArray:`stroke-dasharray`,strokeDashOffset:`stroke-dashoffset`,strokeLineCap:`stroke-linecap`,strokeLineJoin:`stroke-linejoin`,strokeMiterLimit:`stroke-miterlimit`,strokeOpacity:`stroke-opacity`,strokeWidth:`stroke-width`,tabIndex:`tabindex`,textAnchor:`text-anchor`,textDecoration:`text-decoration`,textRendering:`text-rendering`,transformOrigin:`transform-origin`,typeOf:`typeof`,underlinePosition:`underline-position`,underlineThickness:`underline-thickness`,unicodeBidi:`unicode-bidi`,unicodeRange:`unicode-range`,unitsPerEm:`units-per-em`,vAlphabetic:`v-alphabetic`,vHanging:`v-hanging`,vIdeographic:`v-ideographic`,vMathematical:`v-mathematical`,vectorEffect:`vector-effect`,vertAdvY:`vert-adv-y`,vertOriginX:`vert-origin-x`,vertOriginY:`vert-origin-y`,wordSpacing:`word-spacing`,writingMode:`writing-mode`,xHeight:`x-height`,playbackOrder:`playbackorder`,timelineBegin:`timelinebegin`},properties:{about:oe,accentHeight:M,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:M,amplitude:M,arabicForm:null,ascent:M,attributeName:null,attributeType:null,azimuth:M,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:M,by:null,calcMode:null,capHeight:M,className:N,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:M,diffuseConstant:M,direction:null,display:null,dur:null,divisor:M,dominantBaseline:null,download:A,dx:null,dy:null,edgeMode:null,editable:null,elevation:M,enableBackground:null,end:null,event:null,exponent:M,externalResourcesRequired:null,fill:null,fillOpacity:M,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:ae,g2:ae,glyphName:ae,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:M,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:M,horizOriginX:M,horizOriginY:M,id:null,ideographic:M,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:M,k:M,k1:M,k2:M,k3:M,k4:M,kernelMatrix:oe,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:M,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:M,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:M,overlineThickness:M,paintOrder:null,panose1:null,path:null,pathLength:M,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:N,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:M,pointsAtY:M,pointsAtZ:M,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:oe,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:oe,rev:oe,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:oe,requiredFeatures:oe,requiredFonts:oe,requiredFormats:oe,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:M,specularExponent:M,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:M,strikethroughThickness:M,string:null,stroke:null,strokeDashArray:oe,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:M,strokeOpacity:M,strokeWidth:null,style:null,surfaceScale:M,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:oe,tabIndex:M,tableValues:null,target:null,targetX:M,targetY:M,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:oe,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:M,underlineThickness:M,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:M,values:null,vAlphabetic:M,vMathematical:M,vectorEffect:null,vHanging:M,vIdeographic:M,version:null,vertAdvY:M,vertOriginX:M,vertOriginY:M,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:M,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:`svg`,transform:pe}),P=de({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:`xlink`,transform(e,t){return`xlink:`+t.slice(5).toLowerCase()}}),F=de({attributes:{xmlnsxlink:`xmlns:xlink`},properties:{xmlnsXLink:null,xmlns:null},space:`xmlns`,transform:me}),_e=de({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:`xml`,transform(e,t){return`xml:`+t.slice(3).toLowerCase()}}),ve={classId:`classID`,dataType:`datatype`,itemId:`itemID`,strokeDashArray:`strokeDasharray`,strokeDashOffset:`strokeDashoffset`,strokeLineCap:`strokeLinecap`,strokeLineJoin:`strokeLinejoin`,strokeMiterLimit:`strokeMiterlimit`,typeOf:`typeof`,xLinkActuate:`xlinkActuate`,xLinkArcRole:`xlinkArcrole`,xLinkHref:`xlinkHref`,xLinkRole:`xlinkRole`,xLinkShow:`xlinkShow`,xLinkTitle:`xlinkTitle`,xLinkType:`xlinkType`,xmlnsXLink:`xmlnsXlink`},ye=/[A-Z]/g,be=/-[a-z]/g,xe=/^data[-\w.:]+$/i;function Se(e,t){let n=te(t),r=t,i=k;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)===`data`&&xe.test(t)){if(t.charAt(4)===`-`){let e=t.slice(5).replace(be,we);r=`data`+e.charAt(0).toUpperCase()+e.slice(1)}else{let e=t.slice(4);if(!be.test(e)){let n=e.replace(ye,Ce);n.charAt(0)!==`-`&&(n=`-`+n),t=`data`+n}}i=le}return new i(r,t)}function Ce(e){return`-`+e.toLowerCase()}function we(e){return e.charAt(1).toUpperCase()}var Te=ee([fe,he,P,F,_e],`html`),Ee=ee([fe,ge,P,F,_e],`svg`);function De(e){return e.join(` `).trim()}var Oe=o(((e,t)=>{var n=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,r=/\n/g,i=/^\s*/,a=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,o=/^:\s*/,s=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,c=/^[;\s]*/,l=/^\s+|\s+$/g;function u(e,t){if(typeof e!=`string`)throw TypeError(`First argument must be a string`);if(!e)return[];t||={};var l=1,u=1;function f(e){var t=e.match(r);t&&(l+=t.length);var n=e.lastIndexOf(`
`);u=~n?e.length-n:u+e.length}function p(){var e={line:l,column:u};return function(t){return t.position=new m(e),_(),t}}function m(e){this.start=e,this.end={line:l,column:u},this.source=t.source}m.prototype.content=e;function h(n){var r=Error(t.source+`:`+l+`:`+u+`: `+n);if(r.reason=n,r.filename=t.source,r.line=l,r.column=u,r.source=e,!t.silent)throw r}function g(t){var n=t.exec(e);if(n){var r=n[0];return f(r),e=e.slice(r.length),n}}function _(){g(i)}function v(e){var t;for(e||=[];t=y();)t!==!1&&e.push(t);return e}function y(){var t=p();if(e.charAt(0)==`/`&&e.charAt(1)==`*`){for(var n=2;e.charAt(n)!=``&&(e.charAt(n)!=`*`||e.charAt(n+1)!=`/`);)++n;if(n+=2,e.charAt(n-1)===``)return h(`End of comment missing`);var r=e.slice(2,n-2);return u+=2,f(r),e=e.slice(n),u+=2,t({type:`comment`,comment:r})}}function b(){var e=p(),t=g(a);if(t){if(y(),!g(o))return h(`property missing ':'`);var r=g(s),i=e({type:`declaration`,property:d(t[0].replace(n,``)),value:r?d(r[0].replace(n,``)):``});return g(c),i}}function x(){var e=[];v(e);for(var t;t=b();)t!==!1&&(e.push(t),v(e));return e}return _(),x()}function d(e){return e?e.replace(l,``):``}t.exports=u})),ke=o((e=>{var t=e&&e.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(e,"__esModule",{value:!0}),e.default=r;var n=t(Oe());function r(e,t){let r=null;if(!e||typeof e!=`string`)return r;let i=(0,n.default)(e),a=typeof t==`function`;return i.forEach(e=>{if(e.type!==`declaration`)return;let{property:n,value:i}=e;a?t(n,i,e):i&&(r||={},r[n]=i)}),r}})),Ae=o((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.camelCase=void 0;var t=/^--[a-zA-Z0-9_-]+$/,n=/-([a-z])/g,r=/^[^-]+$/,i=/^-(webkit|moz|ms|o|khtml)-/,a=/^-(ms)-/,o=function(e){return!e||r.test(e)||t.test(e)},s=function(e,t){return t.toUpperCase()},c=function(e,t){return`${t}-`};e.camelCase=function(e,t){return t===void 0&&(t={}),o(e)?e:(e=e.toLowerCase(),e=t.reactCompat?e.replace(a,c):e.replace(i,c),e.replace(n,s))}})),je=o(((e,t)=>{var n=(e&&e.__importDefault||function(e){return e&&e.__esModule?e:{default:e}})(ke()),r=Ae();function i(e,t){var i={};return!e||typeof e!=`string`||(0,n.default)(e,function(e,n){e&&n&&(i[(0,r.camelCase)(e,t)]=n)}),i}i.default=i,t.exports=i})),Me=Pe(`end`),Ne=Pe(`start`);function Pe(e){return t;function t(t){let n=t&&t.position&&t.position[e]||{};if(typeof n.line==`number`&&n.line>0&&typeof n.column==`number`&&n.column>0)return{line:n.line,column:n.column,offset:typeof n.offset==`number`&&n.offset>-1?n.offset:void 0}}}function Fe(e){let t=Ne(e),n=Me(e);if(t&&n)return{start:t,end:n}}function Ie(e){return!e||typeof e!=`object`?``:`position`in e||`type`in e?Re(e.position):`start`in e||`end`in e?Re(e):`line`in e||`column`in e?Le(e):``}function Le(e){return ze(e&&e.line)+`:`+ze(e&&e.column)}function Re(e){return Le(e&&e.start)+`-`+Le(e&&e.end)}function ze(e){return e&&typeof e==`number`?e:1}var Be=class extends Error{constructor(e,t,n){super(),typeof t==`string`&&(n=t,t=void 0);let r=``,i={},a=!1;if(t&&(i=`line`in t&&`column`in t||`start`in t&&`end`in t?{place:t}:`type`in t?{ancestors:[t],place:t.position}:{...t}),typeof e==`string`?r=e:!i.cause&&e&&(a=!0,r=e.message,i.cause=e),!i.ruleId&&!i.source&&typeof n==`string`){let e=n.indexOf(`:`);e===-1?i.ruleId=n:(i.source=n.slice(0,e),i.ruleId=n.slice(e+1))}if(!i.place&&i.ancestors&&i.ancestors){let e=i.ancestors[i.ancestors.length-1];e&&(i.place=e.position)}let o=i.place&&`start`in i.place?i.place.start:i.place;this.ancestors=i.ancestors||void 0,this.cause=i.cause||void 0,this.column=o?o.column:void 0,this.fatal=void 0,this.file=``,this.message=r,this.line=o?o.line:void 0,this.name=Ie(i.place)||`1:1`,this.place=i.place||void 0,this.reason=this.message,this.ruleId=i.ruleId||void 0,this.source=i.source||void 0,this.stack=a&&i.cause&&typeof i.cause.stack==`string`?i.cause.stack:``,this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};Be.prototype.file=``,Be.prototype.name=``,Be.prototype.reason=``,Be.prototype.message=``,Be.prototype.stack=``,Be.prototype.column=void 0,Be.prototype.line=void 0,Be.prototype.ancestors=void 0,Be.prototype.cause=void 0,Be.prototype.fatal=void 0,Be.prototype.place=void 0,Be.prototype.ruleId=void 0,Be.prototype.source=void 0;var Ve=l(je(),1),He={}.hasOwnProperty,Ue=new Map,We=/[A-Z]/g,Ge=new Set([`table`,`tbody`,`thead`,`tfoot`,`tr`]),Ke=new Set([`td`,`th`]),qe=`https://github.com/syntax-tree/hast-util-to-jsx-runtime`;function Je(e,t){if(!t||t.Fragment===void 0)throw TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!=`function`)throw TypeError("Expected `jsxDEV` in options when `development: true`");r=at(n,t.jsxDEV)}else{if(typeof t.jsx!=`function`)throw TypeError("Expected `jsx` in production options");if(typeof t.jsxs!=`function`)throw TypeError("Expected `jsxs` in production options");r=it(n,t.jsx,t.jsxs)}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||`react`,evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||!1,passKeys:t.passKeys!==!1,passNode:t.passNode||!1,schema:t.space===`svg`?Ee:Te,stylePropertyNameCase:t.stylePropertyNameCase||`dom`,tableCellAlignToStyle:t.tableCellAlignToStyle!==!1},a=Ye(i,e,void 0);return a&&typeof a!=`string`?a:i.create(e,i.Fragment,{children:a||void 0},void 0)}function Ye(e,t,n){if(t.type===`element`)return Xe(e,t,n);if(t.type===`mdxFlowExpression`||t.type===`mdxTextExpression`)return Ze(e,t);if(t.type===`mdxJsxFlowElement`||t.type===`mdxJsxTextElement`)return $e(e,t,n);if(t.type===`mdxjsEsm`)return Qe(e,t);if(t.type===`root`)return et(e,t,n);if(t.type===`text`)return tt(e,t)}function Xe(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()===`svg`&&r.space===`html`&&(i=Ee,e.schema=i),e.ancestors.push(t);let a=dt(e,t.tagName,!1),o=ot(e,t),s=ct(e,t);return Ge.has(t.tagName)&&(s=s.filter(function(e){return typeof e!=`string`||!E(e)})),nt(e,o,a,t),rt(o,s),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function Ze(e,t){if(t.data&&t.data.estree&&e.evaluater){let n=t.data.estree.body[0];return n.type,e.evaluater.evaluateExpression(n.expression)}ft(e,t.position)}function Qe(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);ft(e,t.position)}function $e(e,t,n){let r=e.schema,i=r;t.name===`svg`&&r.space===`html`&&(i=Ee,e.schema=i),e.ancestors.push(t);let a=t.name===null?e.Fragment:dt(e,t.name,!0),o=st(e,t),s=ct(e,t);return nt(e,o,a,t),rt(o,s),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function et(e,t,n){let r={};return rt(r,ct(e,t)),e.create(t,e.Fragment,r,n)}function tt(e,t){return t.value}function nt(e,t,n,r){typeof n!=`string`&&n!==e.Fragment&&e.passNode&&(t.node=r)}function rt(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n)}}function it(e,t,n){return r;function r(e,r,i,a){let o=Array.isArray(i.children)?n:t;return a?o(r,i,a):o(r,i)}}function at(e,t){return n;function n(n,r,i,a){let o=Array.isArray(i.children),s=Ne(n);return t(r,i,a,o,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}function ot(e,t){let n={},r,i;for(i in t.properties)if(i!==`children`&&He.call(t.properties,i)){let a=lt(e,i,t.properties[i]);if(a){let[i,o]=a;e.tableCellAlignToStyle&&i===`align`&&typeof o==`string`&&Ke.has(t.tagName)?r=o:n[i]=o}}if(r){let t=n.style||={};t[e.stylePropertyNameCase===`css`?`text-align`:`textAlign`]=r}return n}function st(e,t){let n={};for(let r of t.attributes)if(r.type===`mdxJsxExpressionAttribute`){if(r.data&&r.data.estree&&e.evaluater){let t=r.data.estree.body[0];t.type;let i=t.expression;i.type;let a=i.properties[0];a.type,Object.assign(n,e.evaluater.evaluateExpression(a.argument))}else ft(e,t.position)}else{let i=r.name,a;if(r.value&&typeof r.value==`object`){if(r.value.data&&r.value.data.estree&&e.evaluater){let t=r.value.data.estree.body[0];t.type,a=e.evaluater.evaluateExpression(t.expression)}else ft(e,t.position)}else a=r.value===null||r.value;n[i]=a}return n}function ct(e,t){let n=[],r=-1,i=e.passKeys?new Map:Ue;for(;++r<t.children.length;){let a=t.children[r],o;if(e.passKeys){let e=a.type===`element`?a.tagName:a.type===`mdxJsxFlowElement`||a.type===`mdxJsxTextElement`?a.name:void 0;if(e){let t=i.get(e)||0;o=e+`-`+t,i.set(e,t+1)}}let s=Ye(e,a,o);s!==void 0&&n.push(s)}return n}function lt(e,t,n){let r=Se(e.schema,t);if(!(n==null||typeof n==`number`&&Number.isNaN(n))){if(Array.isArray(n)&&(n=r.commaSeparated?b(n):De(n)),r.property===`style`){let t=typeof n==`object`?n:ut(e,String(n));return e.stylePropertyNameCase===`css`&&(t=pt(t)),[`style`,t]}return[e.elementAttributeNameCase===`react`&&r.space?ve[r.property]||r.property:r.attribute,n]}}function ut(e,t){try{return(0,Ve.default)(t,{reactCompat:!0})}catch(t){if(e.ignoreInvalidStyle)return{};let n=t,r=new Be("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:n,ruleId:`style`,source:`hast-util-to-jsx-runtime`});throw r.file=e.filePath||void 0,r.url=qe+`#cannot-parse-style-attribute`,r}}function dt(e,t,n){let r;if(!n)r={type:`Literal`,value:t};else if(t.includes(`.`)){let e=t.split(`.`),n=-1,i;for(;++n<e.length;){let t=w(e[n])?{type:`Identifier`,name:e[n]}:{type:`Literal`,value:e[n]};i=i?{type:`MemberExpression`,object:i,property:t,computed:!!(n&&t.type===`Literal`),optional:!1}:t}r=i}else r=w(t)&&!/^[a-z]/.test(t)?{type:`Identifier`,name:t}:{type:`Literal`,value:t};if(r.type===`Literal`){let t=r.value;return He.call(e.components,t)?e.components[t]:t}if(e.evaluater)return e.evaluater.evaluateExpression(r);ft(e)}function ft(e,t){let n=new Be("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:`mdx-estree`,source:`hast-util-to-jsx-runtime`});throw n.file=e.filePath||void 0,n.url=qe+`#cannot-handle-mdx-estrees-without-createevaluater`,n}function pt(e){let t={},n;for(n in e)He.call(e,n)&&(t[mt(n)]=e[n]);return t}function mt(e){let t=e.replace(We,ht);return t.slice(0,3)===`ms-`&&(t=`-`+t),t}function ht(e){return`-`+e.toLowerCase()}var gt={action:[`form`],cite:[`blockquote`,`del`,`ins`,`q`],data:[`object`],formAction:[`button`,`input`],href:[`a`,`area`,`base`,`link`],icon:[`menuitem`],itemId:null,manifest:[`html`],ping:[`a`,`area`],poster:[`video`],src:[`audio`,`embed`,`iframe`,`img`,`input`,`script`,`source`,`track`,`video`]},_t=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),vt=o(((e,t)=>{t.exports=_t()})),yt={};function bt(e,t){let n=t||yt;return xt(e,typeof n.includeImageAlt!=`boolean`||n.includeImageAlt,typeof n.includeHtml!=`boolean`||n.includeHtml)}function xt(e,t,n){if(Ct(e)){if(`value`in e)return e.type===`html`&&!n?``:e.value;if(t&&`alt`in e&&e.alt)return e.alt;if(`children`in e)return St(e.children,t,n)}return Array.isArray(e)?St(e,t,n):``}function St(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=xt(e[i],t,n);return r.join(``)}function Ct(e){return!!(e&&typeof e==`object`)}var wt=document.createElement(`i`);function Tt(e){let t=`&`+e+`;`;wt.innerHTML=t;let n=wt.textContent;return n.charCodeAt(n.length-1)===59&&e!==`semi`?!1:n!==t&&n}function Et(e,t,n,r){let i=e.length,a=0,o;if(t=t<0?-t>i?0:i+t:t>i?i:t,n=n>0?n:0,r.length<1e4)o=Array.from(r),o.unshift(t,n),e.splice(...o);else for(n&&e.splice(t,n);a<r.length;)o=r.slice(a,a+1e4),o.unshift(t,0),e.splice(...o),a+=1e4,t+=1e4}function Dt(e,t){return e.length>0?(Et(e,e.length,0,t),e):t}var Ot={}.hasOwnProperty;function kt(e){let t={},n=-1;for(;++n<e.length;)At(t,e[n]);return t}function At(e,t){let n;for(n in t){let r=(Ot.call(e,n)?e[n]:void 0)||(e[n]={}),i=t[n],a;if(i)for(a in i){Ot.call(r,a)||(r[a]=[]);let e=i[a];jt(r[a],Array.isArray(e)?e:e?[e]:[])}}}function jt(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add===`after`?e:r).push(t[n]);Et(e,0,0,r)}function Mt(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)==65535||(n&65535)==65534||n>1114111?`�`:String.fromCodePoint(n)}function Nt(e){return e.replace(/[\t\n\r ]+/g,` `).replace(/^ | $/g,``).toLowerCase().toUpperCase()}var Pt=Wt(/[A-Za-z]/),Ft=Wt(/[\dA-Za-z]/),It=Wt(/[#-'*+\--9=?A-Z^-~]/);function Lt(e){return e!==null&&(e<32||e===127)}var Rt=Wt(/\d/),zt=Wt(/[\dA-Fa-f]/),Bt=Wt(/[!-/:-@[-`{-~]/);function I(e){return e!==null&&e<-2}function Vt(e){return e!==null&&(e<0||e===32)}function L(e){return e===-2||e===-1||e===32}var Ht=Wt(/\p{P}|\p{S}/u),Ut=Wt(/\s/);function Wt(e){return t;function t(t){return t!==null&&t>-1&&e.test(String.fromCharCode(t))}}function Gt(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let a=e.charCodeAt(n),o=``;if(a===37&&Ft(e.charCodeAt(n+1))&&Ft(e.charCodeAt(n+2)))i=2;else if(a<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(a))||(o=String.fromCharCode(a));else if(a>55295&&a<57344){let t=e.charCodeAt(n+1);a<56320&&t>56319&&t<57344?(o=String.fromCharCode(a,t),i=1):o=`�`}else o=String.fromCharCode(a);o&&=(t.push(e.slice(r,n),encodeURIComponent(o)),r=n+i+1,``),i&&=(n+=i,0)}return t.join(``)+e.slice(r)}function Kt(e,t,n,r){let i=r?r-1:1/0,a=0;return o;function o(r){return L(r)?(e.enter(n),s(r)):t(r)}function s(r){return L(r)&&a++<i?(e.consume(r),s):(e.exit(n),t(r))}}function R(e,t,n,r,i,a){let o=0;return s;function s(t){return a>0&&L(t)?(e.enter(r),c(t)):l(t)}function c(t){return L(t)&&o<a?(e.consume(t),o++,c):(e.exit(r),l(t))}function l(e){return o>=i?t(e):n(e)}}var qt={tokenize:Jt};function Jt(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(n){if(n===null){e.consume(n);return}return e.enter(`lineEnding`),e.consume(n),e.exit(`lineEnding`),Kt(e,t,`linePrefix`)}function i(t){return e.enter(`paragraph`),a(t)}function a(t){let r=e.enter(`chunkText`,{contentType:`text`,previous:n});return n&&(n.next=r),n=r,o(t)}function o(t){if(t===null){e.exit(`chunkText`),e.exit(`paragraph`),e.consume(t);return}return I(t)?(e.consume(t),e.exit(`chunkText`),a):(e.consume(t),o)}}var Yt=class{constructor(){this.index=new Map,this.map=[]}add(e,t,n){Xt(this,e,t,n,!1)}addBefore(e,t,n){Xt(this,e,t,n,!0)}consume(e){if(this.map.sort(function(e,t){return e[0]-t[0]}),this.map.length===0)return;let t=this.map.length,n=[];for(;t>0;)--t,n.push(e.slice(this.map[t][0]+this.map[t][1]),this.map[t][2]),e.length=this.map[t][0];n.push(e.slice()),e.length=0;let r=n.pop();for(;r;){for(let t of r)e.push(t);r=n.pop()}this.map.length=0,this.index.clear()}};function Xt(e,t,n,r,i){if(n===0&&r.length===0)return;let a=e.index.get(t);if(a){a[1]+=n,i?(r.push(...a[2]),a[2]=r):a[2].push(...r);return}let o=[t,n,r];e.map.push(o),e.index.set(t,o)}var Zt={tokenize:$t},Qt={tokenize:en};function $t(e){let t=this,n=[],r=0,i,a,o;return s;function s(i){if(r<n.length){let a=n[r];return t.containerState=a[1],e.attempt(a[0].continuation,c,l)(i)}return l(i)}function c(e){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&v();let n=t.events.length,a=n,o;for(;a--;)if(t.events[a][0]===`exit`&&t.events[a][1].type===`chunkFlow`){o=t.events[a][1].end;break}_(r);let s=n;for(;s<t.events.length;)t.events[s][1].end={...o},s++;let c=new Yt;return c.add(a+1,0,t.events.slice(n)),c.add(n,s-n,[]),c.consume(t.events),l(e)}return s(e)}function l(a){if(r===n.length){if(!i)return f(a);if(i.currentConstruct&&i.currentConstruct.concrete)return m(a);t.interrupt=!(!i.currentConstruct||i._gfmTableDynamicInterruptHack)}return t.containerState={},e.check(Qt,u,d)(a)}function u(e){return i&&v(),_(r),f(e)}function d(e){return t.parser.lazy[t.now().line]=r!==n.length,o=t.now().offset,m(e)}function f(n){return t.containerState={},e.attempt(Qt,p,m)(n)}function p(e){return r++,n.push([t.currentConstruct,t.containerState]),f(e)}function m(n){if(n===null){i&&v(),_(0),e.consume(n);return}return i||=t.parser.flow(t.now()),e.enter(`chunkFlow`,{_tokenizer:i,contentType:`flow`,previous:a}),h(n)}function h(n){if(n===null){g(e.exit(`chunkFlow`),!0),_(0),e.consume(n);return}return I(n)?(e.consume(n),g(e.exit(`chunkFlow`)),r=0,t.interrupt=void 0,s):(e.consume(n),h)}function g(e,n){let s=t.sliceStream(e);if(n&&s.push(null),e.previous=a,a&&(a.next=e),a=e,i.defineSkip(e.start),i.write(s),t.parser.lazy[e.start.line]){let e=i.events.length;for(;e--;)if(i.events[e][1].start.offset<o&&(!i.events[e][1].end||i.events[e][1].end.offset>o))return;let n=t.events.length,a=n,s,c;for(;a--;)if(t.events[a][0]===`exit`&&t.events[a][1].type===`chunkFlow`){if(s){c=t.events[a][1].end;break}s=!0}for(_(r),e=n;e<t.events.length;)t.events[e][1].end={...c},e++;let l=new Yt;l.add(a+1,0,t.events.slice(n)),l.add(n,e-n,[]),l.consume(t.events)}}function _(r){let i=n.length;for(;i-->r;){let r=n[i];t.containerState=r[1],r[0].exit.call(t,e)}n.length=r}function v(){i.write([null]),a=void 0,i=void 0,t.containerState._closeFlow=void 0}}function en(e,t,n){return Kt(e,e.attempt(this.parser.constructs.document,t,n),`linePrefix`,this.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)}function tn(e){if(e===null||Vt(e)||Ut(e))return 1;if(Ht(e))return 2}function nn(e,t,n){let r=[],i=-1;for(;++i<e.length;){let a=e[i].resolveAll;a&&!r.includes(a)&&(t=a(t,n),r.push(a))}return t}var rn={name:`attention`,resolveAll:an,tokenize:on};function an(e,t){let n=-1,r;for(;++n<e.length;)if(e[n][0]===`enter`&&e[n][1].type===`attentionSequence`&&e[n][1]._close){let i=n;for(;i--;)if(e[i][0]===`exit`&&e[i][1].type===`attentionSequence`&&e[i][1]._open&&t.sliceSerialize(e[i][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[i][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[i][1].end.offset-e[i][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;let a=e[i][1].end.offset-e[i][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1,o={...e[i][1].end},s={...e[n][1].start};sn(o,-a),sn(s,a);let c={type:a>1?`strongSequence`:`emphasisSequence`,start:o,end:{...e[i][1].end}},l={type:a>1?`strongSequence`:`emphasisSequence`,start:{...e[n][1].start},end:s},u={type:a>1?`strongText`:`emphasisText`,start:{...e[i][1].end},end:{...e[n][1].start}},d={type:a>1?`strong`:`emphasis`,start:{...c.start},end:{...l.end}};e[i][1].end={...c.start},e[n][1].start={...l.end},r=[],e[i][1].end.offset-e[i][1].start.offset&&(r=Dt(r,[[`enter`,e[i][1],t],[`exit`,e[i][1],t]])),r=Dt(r,[[`enter`,d,t],[`enter`,c,t],[`exit`,c,t],[`enter`,u,t]]),r=Dt(r,nn(t.parser.constructs.insideSpan.null,e.slice(i+1,n),t)),r=Dt(r,[[`exit`,u,t],[`enter`,l,t],[`exit`,l,t],[`exit`,d,t]]);let f=0;e[n][1].end.offset-e[n][1].start.offset&&(f=2,r=Dt(r,[[`enter`,e[n][1],t],[`exit`,e[n][1],t]])),Et(e,i-1,n-i+3,r),n=i+r.length-f-2;break}}for(n=-1;++n<e.length;)e[n][1].type===`attentionSequence`&&(e[n][1].type=`data`);return e}function on(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=tn(r),a;return o;function o(t){return a=t,e.enter(`attentionSequence`),s(t)}function s(o){if(o===a)return e.consume(o),s;let c=e.exit(`attentionSequence`),l=tn(o),u=!l||l===2&&i||n.includes(o)&&o!==42&&o!==95,d=!i||i===2&&l||n.includes(r)&&r!==42&&r!==95;return c._open=!!(a===42?u:u&&(i||!d)),c._close=!!(a===42?d:d&&(l||!u)),t(o)}}function sn(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t}var cn={name:`autolink`,tokenize:ln};function ln(e,t,n){let r=0;return i;function i(t){return e.enter(`autolink`),e.enter(`autolinkMarker`),e.consume(t),e.exit(`autolinkMarker`),e.enter(`autolinkProtocol`),a}function a(t){return Pt(t)?(e.consume(t),o):t===64?n(t):l(t)}function o(e){return e===43||e===45||e===46||Ft(e)?(r=1,s(e)):l(e)}function s(t){return t===58?(e.consume(t),r=0,c):(t===43||t===45||t===46||Ft(t))&&r++<32?(e.consume(t),s):(r=0,l(t))}function c(r){return r===62?(e.exit(`autolinkProtocol`),e.enter(`autolinkMarker`),e.consume(r),e.exit(`autolinkMarker`),e.exit(`autolink`),t):r===null||r===32||r===60||Lt(r)?n(r):(e.consume(r),c)}function l(t){return t===64?(e.consume(t),u):It(t)?(e.consume(t),l):n(t)}function u(e){return Ft(e)?d(e):n(e)}function d(n){return n===46?(e.consume(n),r=0,u):n===62?(e.exit(`autolinkProtocol`).type=`autolinkEmail`,e.enter(`autolinkMarker`),e.consume(n),e.exit(`autolinkMarker`),e.exit(`autolink`),t):f(n)}function f(t){if((t===45||Ft(t))&&r++<63){let n=t===45?f:d;return e.consume(t),n}return n(t)}}var un={partial:!0,tokenize:dn};function dn(e,t,n){return r;function r(t){return L(t)?Kt(e,i,`linePrefix`)(t):i(t)}function i(e){return e===null||I(e)?t(e):n(e)}}var fn={continuation:{tokenize:mn},exit:hn,name:`blockQuote`,tokenize:pn};function pn(e,t,n){let r=this;return i;function i(t){if(t===62){let n=r.containerState;return n.open||=(e.enter(`blockQuote`,{_container:!0}),!0),e.enter(`blockQuotePrefix`),e.enter(`blockQuoteMarker`),e.consume(t),e.exit(`blockQuoteMarker`),a}return n(t)}function a(n){return L(n)?(e.enter(`blockQuotePrefixWhitespace`),e.consume(n),e.exit(`blockQuotePrefixWhitespace`),e.exit(`blockQuotePrefix`),t):(e.exit(`blockQuotePrefix`),t(n))}}function mn(e,t,n){let r=this;return i;function i(t){return L(t)?Kt(e,a,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):a(t)}function a(r){return e.attempt(fn,t,n)(r)}}function hn(e){e.exit(`blockQuote`)}var gn={name:`characterEscape`,tokenize:_n};function _n(e,t,n){return r;function r(t){return e.enter(`characterEscape`),e.enter(`escapeMarker`),e.consume(t),e.exit(`escapeMarker`),i}function i(r){return Bt(r)?(e.enter(`characterEscapeValue`),e.consume(r),e.exit(`characterEscapeValue`),e.exit(`characterEscape`),t):n(r)}}var vn={name:`characterReference`,tokenize:yn};function yn(e,t,n){let r=this,i=0,a,o;return s;function s(t){return e.enter(`characterReference`),e.enter(`characterReferenceMarker`),e.consume(t),e.exit(`characterReferenceMarker`),c}function c(t){return t===35?(e.enter(`characterReferenceMarkerNumeric`),e.consume(t),e.exit(`characterReferenceMarkerNumeric`),l):(e.enter(`characterReferenceValue`),a=31,o=Ft,u(t))}function l(t){return t===88||t===120?(e.enter(`characterReferenceMarkerHexadecimal`),e.consume(t),e.exit(`characterReferenceMarkerHexadecimal`),e.enter(`characterReferenceValue`),a=6,o=zt,u):(e.enter(`characterReferenceValue`),a=7,o=Rt,u(t))}function u(s){if(s===59&&i){let i=e.exit(`characterReferenceValue`);return o===Ft&&!Tt(r.sliceSerialize(i))?n(s):(e.enter(`characterReferenceMarker`),e.consume(s),e.exit(`characterReferenceMarker`),e.exit(`characterReference`),t)}return o(s)&&i++<a?(e.consume(s),u):n(s)}}var bn={partial:!0,tokenize:xn};function xn(e,t,n){let r=this;return i;function i(t){return t===null?n(t):(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),a)}function a(e){return r.parser.lazy[r.now().line]?n(e):t(e)}}var Sn={concrete:!0,name:`codeFenced`,tokenize:Cn};function Cn(e,t,n){let r=this,i={partial:!0,tokenize:x},a=0,o=0,s;return c;function c(e){return l(e)}function l(t){let n=r.events[r.events.length-1];return a=n&&n[1].type===`linePrefix`?n[2].sliceSerialize(n[1],!0).length:0,s=t,e.enter(`codeFenced`),e.enter(`codeFencedFence`),e.enter(`codeFencedFenceSequence`),u(t)}function u(t){return t===s?(o++,e.consume(t),u):o<3?n(t):(e.exit(`codeFencedFenceSequence`),L(t)?Kt(e,d,`whitespace`)(t):d(t))}function d(n){return n===null||I(n)?(e.exit(`codeFencedFence`),r.interrupt?t(n):e.check(bn,h,b)(n)):(e.enter(`codeFencedFenceInfo`),e.enter(`chunkString`,{contentType:`string`}),f(n))}function f(t){return t===null||I(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceInfo`),d(t)):L(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceInfo`),Kt(e,p,`whitespace`)(t)):t===96&&t===s?n(t):(e.consume(t),f)}function p(t){return t===null||I(t)?d(t):(e.enter(`codeFencedFenceMeta`),e.enter(`chunkString`,{contentType:`string`}),m(t))}function m(t){return t===null||I(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceMeta`),d(t)):t===96&&t===s?n(t):(e.consume(t),m)}function h(t){return e.attempt(i,b,g)(t)}function g(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),_}function _(t){return a>0&&L(t)?Kt(e,v,`linePrefix`,a+1)(t):v(t)}function v(t){return t===null||I(t)?e.check(bn,h,b)(t):(e.enter(`codeFlowValue`),y(t))}function y(t){return t===null||I(t)?(e.exit(`codeFlowValue`),v(t)):(e.consume(t),y)}function b(n){return e.exit(`codeFenced`),t(n)}function x(e,t,n){let i=0;return a;function a(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),c}function c(t){return e.enter(`codeFencedFence`),L(t)?Kt(e,l,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):l(t)}function l(t){return t===s?(e.enter(`codeFencedFenceSequence`),u(t)):n(t)}function u(t){return t===s?(i++,e.consume(t),u):i>=o?(e.exit(`codeFencedFenceSequence`),L(t)?Kt(e,d,`whitespace`)(t):d(t)):n(t)}function d(r){return r===null||I(r)?(e.exit(`codeFencedFence`),t(r)):n(r)}}}var wn={name:`codeIndented`,tokenize:En},Tn={partial:!0,tokenize:Dn};function En(e,t,n){return r;function r(t){return e.enter(`codeIndented`),R(e,i,n,`linePrefix`,4,4)(t)}function i(t){return t===null?o(t):I(t)?e.attempt(Tn,i,o)(t):(e.enter(`codeFlowValue`),a(t))}function a(t){return t===null||I(t)?(e.exit(`codeFlowValue`),i(t)):(e.consume(t),a)}function o(n){return e.exit(`codeIndented`),t(n)}}function Dn(e,t,n){let r=this;return i;function i(o){return r.parser.lazy[r.now().line]?n(o):I(o)?(e.enter(`lineEnding`),e.consume(o),e.exit(`lineEnding`),i):R(e,t,a,`linePrefix`,4,4)(o)}function a(e){return I(e)?i(e):n(e)}}var On={name:`codeText`,previous:An,resolve:kn,tokenize:jn};function kn(e){let t=e.length-4,n=3,r,i;if((e[n][1].type===`lineEnding`||e[n][1].type===`space`)&&(e[t][1].type===`lineEnding`||e[t][1].type===`space`)){for(r=n;++r<t;)if(e[r][1].type===`codeTextData`){e[n][1].type=`codeTextPadding`,e[t][1].type=`codeTextPadding`,n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!==`lineEnding`&&(i=r):(r===t||e[r][1].type===`lineEnding`)&&(e[i][1].type=`codeTextData`,r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function An(e){return e!==96||this.events[this.events.length-1][1].type===`characterEscape`}function jn(e,t,n){let r=0,i,a;return o;function o(t){return e.enter(`codeText`),e.enter(`codeTextSequence`),s(t)}function s(t){return t===96?(e.consume(t),r++,s):(e.exit(`codeTextSequence`),c(t))}function c(t){return t===null?n(t):t===32?(e.enter(`space`),e.consume(t),e.exit(`space`),c):t===96?(a=e.enter(`codeTextSequence`),i=0,u(t)):I(t)?(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),c):(e.enter(`codeTextData`),l(t))}function l(t){return t===null||t===32||t===96||I(t)?(e.exit(`codeTextData`),c(t)):(e.consume(t),l)}function u(n){return n===96?(e.consume(n),i++,u):i===r?(e.exit(`codeTextSequence`),e.exit(`codeText`),t(n)):(a.type=`codeTextData`,l(n))}}var Mn=class{constructor(e){this.left=e?[...e]:[],this.right=[]}get(e){if(e<0||e>=this.left.length+this.right.length)throw RangeError("Cannot access index `"+e+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return e<this.left.length?this.left[e]:this.right[this.right.length-e+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(e,t){let n=t??1/0;return n<this.left.length?this.left.slice(e,n):e>this.left.length?this.right.slice(this.right.length-n+this.left.length,this.right.length-e+this.left.length).reverse():this.left.slice(e).concat(this.right.slice(this.right.length-n+this.left.length).reverse())}splice(e,t,n){let r=t||0;this.setCursor(Math.trunc(e));let i=this.right.splice(this.right.length-r,1/0);return n&&Nn(this.left,n),i.reverse()}pop(){return this.setCursor(1/0),this.left.pop()}push(e){this.setCursor(1/0),this.left.push(e)}pushMany(e){this.setCursor(1/0),Nn(this.left,e)}unshift(e){this.setCursor(0),this.right.push(e)}unshiftMany(e){this.setCursor(0),Nn(this.right,e.reverse())}setCursor(e){if(!(e===this.left.length||e>this.left.length&&this.right.length===0||e<0&&this.left.length===0)){if(e<this.left.length){let t=this.left.splice(e,1/0);Nn(this.right,t.reverse())}else{let t=this.right.splice(this.left.length+this.right.length-e,1/0);Nn(this.left,t.reverse())}}}};function Nn(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4}function Pn(e){let t={},n=-1,r,i,a,o,s,c,l,u=new Mn(e);for(;++n<u.length;){for(;n in t;)n=t[n];if(r=u.get(n),n&&r[1].type===`chunkFlow`&&u.get(n-1)[1].type===`listItemPrefix`&&(c=r[1]._tokenizer.events,a=0,a<c.length&&c[a][1].type===`lineEndingBlank`&&(a+=2),a<c.length&&c[a][1].type===`content`))for(;++a<c.length&&c[a][1].type!==`content`;)c[a][1].type===`chunkText`&&(c[a][1]._isInFirstContentOfListItem=!0,a++);if(r[0]===`enter`)r[1].contentType&&(Object.assign(t,Fn(u,n)),n=t[n],l=!0);else if(r[1]._container){for(a=n,i=void 0;a--;)if(o=u.get(a),o[1].type===`lineEnding`||o[1].type===`lineEndingBlank`)o[0]===`enter`&&(i&&(u.get(i)[1].type=`lineEndingBlank`),o[1].type=`lineEnding`,i=a);else if(o[1].type!==`linePrefix`&&o[1].type!==`listItemIndent`)break;i&&(r[1].end={...u.get(i)[1].start},s=u.slice(i,n),s.unshift(r),u.splice(i,n-i+1,s))}}return Et(e,0,1/0,u.slice(0)),!l}function Fn(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,a=[],o=n._tokenizer;o||(o=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(o._contentTypeTextTrailing=!0));let s=o.events,c=[],l={},u,d,f=-1,p=n,m=0,h=0,g=[h];for(;p;){for(;e.get(++i)[1]!==p;);a.push(i),p._tokenizer||(u=r.sliceStream(p),p.next||u.push(null),d&&o.defineSkip(p.start),p._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=!0),o.write(u),p._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=void 0)),d=p,p=p.next}for(p=n;++f<s.length;)s[f][0]===`exit`&&s[f-1][0]===`enter`&&s[f][1].type===s[f-1][1].type&&s[f][1].start.line!==s[f][1].end.line&&(h=f+1,g.push(h),p._tokenizer=void 0,p.previous=void 0,p=p.next);for(o.events=[],p?(p._tokenizer=void 0,p.previous=void 0):g.pop(),f=g.length;f--;){let t=s.slice(g[f],g[f+1]),n=a.pop();c.push([n,n+t.length-1]),e.splice(n,2,t)}for(c.reverse(),f=-1;++f<c.length;)l[m+c[f][0]]=m+c[f][1],m+=c[f][1]-c[f][0]-1;return l}var In={resolve:Rn,tokenize:zn},Ln={partial:!0,tokenize:Bn};function Rn(e){return Pn(e),e}function zn(e,t){let n;return r;function r(t){return e.enter(`content`),n=e.enter(`chunkContent`,{contentType:`content`}),i(t)}function i(t){return t===null?a(t):I(t)?e.check(Ln,o,a)(t):(e.consume(t),i)}function a(n){return e.exit(`chunkContent`),e.exit(`content`),t(n)}function o(t){return e.consume(t),e.exit(`chunkContent`),n.next=e.enter(`chunkContent`,{contentType:`content`,previous:n}),n=n.next,i}}function Bn(e,t,n){let r=this;return i;function i(t){return e.exit(`chunkContent`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),Kt(e,a,`linePrefix`)}function a(i){if(i===null||I(i))return n(i);let a=r.events[r.events.length-1];return!r.parser.constructs.disable.null.includes(`codeIndented`)&&a&&a[1].type===`linePrefix`&&a[2].sliceSerialize(a[1],!0).length>=4?t(i):e.interrupt(r.parser.constructs.flow,n,t)(i)}}function Vn(e,t,n,r,i,a,o,s,c){let l=c||1/0,u=0;return d;function d(t){return t===60?(e.enter(r),e.enter(i),e.enter(a),e.consume(t),e.exit(a),f):t===null||t===32||t===41||Lt(t)?n(t):(e.enter(r),e.enter(o),e.enter(s),e.enter(`chunkString`,{contentType:`string`}),h(t))}function f(n){return n===62?(e.enter(a),e.consume(n),e.exit(a),e.exit(i),e.exit(r),t):(e.enter(s),e.enter(`chunkString`,{contentType:`string`}),p(n))}function p(t){return t===62?(e.exit(`chunkString`),e.exit(s),f(t)):t===null||t===60||I(t)?n(t):(e.consume(t),t===92?m:p)}function m(t){return t===60||t===62||t===92?(e.consume(t),p):p(t)}function h(i){return!u&&(i===null||i===41||Vt(i))?(e.exit(`chunkString`),e.exit(s),e.exit(o),e.exit(r),t(i)):u<l&&i===40?(e.consume(i),u++,h):i===41?(e.consume(i),u--,h):i===null||i===32||i===40||Lt(i)?n(i):(e.consume(i),i===92?g:h)}function g(t){return t===40||t===41||t===92?(e.consume(t),h):h(t)}}function Hn(e,t,n,r,i,a){let o=this,s=0,c;return l;function l(t){return e.enter(r),e.enter(i),e.consume(t),e.exit(i),e.enter(a),u}function u(l){return s>999||l===null||l===91||l===93&&!c||l===94&&!s&&`_hiddenFootnoteSupport`in o.parser.constructs?n(l):l===93?(e.exit(a),e.enter(i),e.consume(l),e.exit(i),e.exit(r),t):I(l)?(e.enter(`lineEnding`),e.consume(l),e.exit(`lineEnding`),u):(e.enter(`chunkString`,{contentType:`string`}),d(l))}function d(t){return t===null||t===91||t===93||I(t)||s++>999?(e.exit(`chunkString`),u(t)):(e.consume(t),c||=!L(t),t===92?f:d)}function f(t){return t===91||t===92||t===93?(e.consume(t),s++,d):d(t)}}function Un(e,t,n,r,i,a){let o;return s;function s(t){return t===34||t===39||t===40?(e.enter(r),e.enter(i),e.consume(t),e.exit(i),o=t===40?41:t,c):n(t)}function c(n){return n===o?(e.enter(i),e.consume(n),e.exit(i),e.exit(r),t):(e.enter(a),l(n))}function l(t){return t===o?(e.exit(a),c(o)):t===null?n(t):I(t)?(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),Kt(e,l,`linePrefix`)):(e.enter(`chunkString`,{contentType:`string`}),u(t))}function u(t){return t===o||t===null||I(t)?(e.exit(`chunkString`),l(t)):(e.consume(t),t===92?d:u)}function d(t){return t===o||t===92?(e.consume(t),u):u(t)}}function Wn(e,t){let n;return r;function r(i){return I(i)?(e.enter(`lineEnding`),e.consume(i),e.exit(`lineEnding`),n=!0,r):L(i)?Kt(e,r,n?`linePrefix`:`lineSuffix`)(i):t(i)}}var Gn={name:`definition`,tokenize:qn},Kn={partial:!0,tokenize:Jn};function qn(e,t,n){let r=this,i;return a;function a(t){return e.enter(`definition`),o(t)}function o(t){return Hn.call(r,e,s,n,`definitionLabel`,`definitionLabelMarker`,`definitionLabelString`)(t)}function s(t){return i=Nt(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),t===58?(e.enter(`definitionMarker`),e.consume(t),e.exit(`definitionMarker`),c):n(t)}function c(t){return Vt(t)?Wn(e,l)(t):l(t)}function l(t){return Vn(e,u,n,`definitionDestination`,`definitionDestinationLiteral`,`definitionDestinationLiteralMarker`,`definitionDestinationRaw`,`definitionDestinationString`)(t)}function u(t){return e.attempt(Kn,d,d)(t)}function d(t){return L(t)?Kt(e,f,`whitespace`)(t):f(t)}function f(a){return a===null||I(a)?(e.exit(`definition`),r.parser.defined.push(i),t(a)):n(a)}}function Jn(e,t,n){return r;function r(t){return Vt(t)?Wn(e,i)(t):n(t)}function i(t){return Un(e,a,n,`definitionTitle`,`definitionTitleMarker`,`definitionTitleString`)(t)}function a(t){return L(t)?Kt(e,o,`whitespace`)(t):o(t)}function o(e){return e===null||I(e)?t(e):n(e)}}var Yn={name:`hardBreakEscape`,tokenize:Xn};function Xn(e,t,n){return r;function r(t){return e.enter(`hardBreakEscape`),e.consume(t),i}function i(r){return I(r)?(e.exit(`hardBreakEscape`),t(r)):n(r)}}var Zn={name:`headingAtx`,resolve:Qn,tokenize:$n};function Qn(e,t){let n=e.length-2,r=3;if(e[r][1].type===`whitespace`&&(r+=2),n-2>r&&e[n][1].type===`whitespace`&&(n-=2),e[n][1].type===`atxHeadingSequence`&&(r===n-1||n-4>r&&e[n-2][1].type===`whitespace`)&&(n-=r+1===n?2:4),n>r){let i={type:`atxHeadingText`,start:e[r][1].start,end:e[n][1].end},a={type:`chunkText`,start:e[r][1].start,end:e[n][1].end,contentType:`text`};Et(e,r,n-r+1,[[`enter`,i,t],[`enter`,a,t],[`exit`,a,t],[`exit`,i,t]])}return e}function $n(e,t,n){let r=0;return i;function i(t){return e.enter(`atxHeading`),a(t)}function a(t){return e.enter(`atxHeadingSequence`),o(t)}function o(t){return t===35&&r++<6?(e.consume(t),o):t===null||Vt(t)?(e.exit(`atxHeadingSequence`),s(t)):n(t)}function s(n){return n===35?(e.enter(`atxHeadingSequence`),c(n)):n===null||I(n)?(e.exit(`atxHeading`),t(n)):L(n)?Kt(e,s,`whitespace`)(n):(e.enter(`atxHeadingText`),l(n))}function c(t){return t===35?(e.consume(t),c):(e.exit(`atxHeadingSequence`),s(t))}function l(t){return t===null||t===35||Vt(t)?(e.exit(`atxHeadingText`),s(t)):(e.consume(t),l)}}var er=`address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul`.split(`.`),tr=[`pre`,`script`,`style`,`textarea`],nr={concrete:!0,name:`htmlFlow`,resolveTo:ir,tokenize:ar},rr={partial:!0,tokenize:or};function ir(e){let t=e.length;for(;t--&&(e[t][0]!==`enter`||e[t][1].type!==`htmlFlow`););return t>1&&e[t-2][1].type===`linePrefix`&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function ar(e,t,n){let r=this,i,a,o,s,c;return l;function l(e){return u(e)}function u(t){return e.enter(`htmlFlow`),e.enter(`htmlFlowData`),e.consume(t),d}function d(s){return s===33?(e.consume(s),f):s===47?(e.consume(s),a=!0,h):s===63?(e.consume(s),i=3,r.interrupt?t:ie):Pt(s)?(e.consume(s),o=String.fromCharCode(s),g):n(s)}function f(a){return a===45?(e.consume(a),i=2,p):a===91?(e.consume(a),i=5,s=0,m):Pt(a)?(e.consume(a),i=4,r.interrupt?t:ie):n(a)}function p(i){return i===45?(e.consume(i),r.interrupt?t:ie):n(i)}function m(i){return i===`CDATA[`.charCodeAt(s++)?(e.consume(i),s===6?r.interrupt?t:O:m):n(i)}function h(t){return Pt(t)?(e.consume(t),o=String.fromCharCode(t),g):n(t)}function g(s){if(s===null||s===47||s===62||Vt(s)){let c=s===47,l=o.toLowerCase();return!c&&!a&&tr.includes(l)?(i=1,r.interrupt?t(s):O(s)):er.includes(o.toLowerCase())?(i=6,c?(e.consume(s),_):r.interrupt?t(s):O(s)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(s):a?v(s):y(s))}return s===45||Ft(s)?(e.consume(s),o+=String.fromCharCode(s),g):n(s)}function _(i){return i===62?(e.consume(i),r.interrupt?t:O):n(i)}function v(t){return L(t)?(e.consume(t),v):E(t)}function y(t){return t===47?(e.consume(t),E):t===58||t===95||Pt(t)?(e.consume(t),b):L(t)?(e.consume(t),y):E(t)}function b(t){return t===45||t===46||t===58||t===95||Ft(t)?(e.consume(t),b):x(t)}function x(t){return t===61?(e.consume(t),S):L(t)?(e.consume(t),x):y(t)}function S(t){return t===null||t===60||t===61||t===62||t===96?n(t):t===34||t===39?(e.consume(t),c=t,C):L(t)?(e.consume(t),S):w(t)}function C(t){return t===c?(e.consume(t),c=null,T):t===null||I(t)?n(t):(e.consume(t),C)}function w(t){return t===null||t===34||t===39||t===47||t===60||t===61||t===62||t===96||Vt(t)?x(t):(e.consume(t),w)}function T(e){return e===47||e===62||L(e)?y(e):n(e)}function E(t){return t===62?(e.consume(t),D):n(t)}function D(t){return t===null||I(t)?O(t):L(t)?(e.consume(t),D):n(t)}function O(t){return t===45&&i===2?(e.consume(t),ne):t===60&&i===1?(e.consume(t),re):t===62&&i===4?(e.consume(t),M):t===63&&i===3?(e.consume(t),ie):t===93&&i===5?(e.consume(t),j):I(t)&&(i===6||i===7)?(e.exit(`htmlFlowData`),e.check(rr,N,ee)(t)):t===null||I(t)?(e.exit(`htmlFlowData`),ee(t)):(e.consume(t),O)}function ee(t){return e.check(bn,te,N)(t)}function te(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),k}function k(t){return t===null||I(t)?ee(t):(e.enter(`htmlFlowData`),O(t))}function ne(t){return t===45?(e.consume(t),ie):O(t)}function re(t){return t===47?(e.consume(t),o=``,A):O(t)}function A(t){if(t===62){let n=o.toLowerCase();return tr.includes(n)?(e.consume(t),M):O(t)}return Pt(t)&&o.length<8?(e.consume(t),o+=String.fromCharCode(t),A):O(t)}function j(t){return t===93?(e.consume(t),ie):O(t)}function ie(t){return t===62?(e.consume(t),M):t===45&&i===2?(e.consume(t),ie):O(t)}function M(t){return t===null||I(t)?(e.exit(`htmlFlowData`),N(t)):(e.consume(t),M)}function N(n){return e.exit(`htmlFlow`),t(n)}}function or(e,t,n){return r;function r(r){return e.enter(`lineEnding`),e.consume(r),e.exit(`lineEnding`),e.attempt(un,t,n)}}var sr={name:`htmlText`,tokenize:cr};function cr(e,t,n){let r=this,i,a,o;return s;function s(t){return e.enter(`htmlText`),e.enter(`htmlTextData`),e.consume(t),c}function c(t){return t===33?(e.consume(t),l):t===47?(e.consume(t),x):t===63?(e.consume(t),y):Pt(t)?(e.consume(t),w):n(t)}function l(t){return t===45?(e.consume(t),u):t===91?(e.consume(t),a=0,m):Pt(t)?(e.consume(t),v):n(t)}function u(t){return t===45?(e.consume(t),p):n(t)}function d(t){return t===null?n(t):t===45?(e.consume(t),f):I(t)?(o=d,re(t)):(e.consume(t),d)}function f(t){return t===45?(e.consume(t),p):d(t)}function p(e){return e===62?ne(e):e===45?f(e):d(e)}function m(t){return t===`CDATA[`.charCodeAt(a++)?(e.consume(t),a===6?h:m):n(t)}function h(t){return t===null?n(t):t===93?(e.consume(t),g):I(t)?(o=h,re(t)):(e.consume(t),h)}function g(t){return t===93?(e.consume(t),_):h(t)}function _(t){return t===62?ne(t):t===93?(e.consume(t),_):h(t)}function v(t){return t===null||t===62?ne(t):I(t)?(o=v,re(t)):(e.consume(t),v)}function y(t){return t===null?n(t):t===63?(e.consume(t),b):I(t)?(o=y,re(t)):(e.consume(t),y)}function b(e){return e===62?ne(e):y(e)}function x(t){return Pt(t)?(e.consume(t),S):n(t)}function S(t){return t===45||Ft(t)?(e.consume(t),S):C(t)}function C(t){return I(t)?(o=C,re(t)):L(t)?(e.consume(t),C):ne(t)}function w(t){return t===45||Ft(t)?(e.consume(t),w):t===47||t===62||Vt(t)?T(t):n(t)}function T(t){return t===47?(e.consume(t),ne):t===58||t===95||Pt(t)?(e.consume(t),E):I(t)?(o=T,re(t)):L(t)?(e.consume(t),T):ne(t)}function E(t){return t===45||t===46||t===58||t===95||Ft(t)?(e.consume(t),E):D(t)}function D(t){return t===61?(e.consume(t),O):I(t)?(o=D,re(t)):L(t)?(e.consume(t),D):T(t)}function O(t){return t===null||t===60||t===61||t===62||t===96?n(t):t===34||t===39?(e.consume(t),i=t,ee):I(t)?(o=O,re(t)):L(t)?(e.consume(t),O):(e.consume(t),te)}function ee(t){return t===i?(e.consume(t),i=void 0,k):t===null?n(t):I(t)?(o=ee,re(t)):(e.consume(t),ee)}function te(t){return t===null||t===34||t===39||t===60||t===61||t===96?n(t):t===47||t===62||Vt(t)?T(t):(e.consume(t),te)}function k(e){return e===47||e===62||Vt(e)?T(e):n(e)}function ne(r){return r===62?(e.consume(r),e.exit(`htmlTextData`),e.exit(`htmlText`),t):n(r)}function re(t){return e.exit(`htmlTextData`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),A}function A(t){return L(t)?Kt(e,j,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):j(t)}function j(t){return e.enter(`htmlTextData`),o(t)}}var lr={name:`labelEnd`,resolveAll:pr,resolveTo:mr,tokenize:hr},ur={tokenize:gr},dr={tokenize:_r},fr={tokenize:vr};function pr(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type===`labelImage`||r.type===`labelLink`||r.type===`labelEnd`){let e=r.type===`labelImage`?4:2;r.type=`data`,t+=e}}return e.length!==n.length&&Et(e,0,e.length,n),e}function mr(e,t){let n=e.length,r=0,i,a,o;for(;n--;){let t=e[n][1];if(i){if(t.type===`link`||t.type===`labelLink`&&t._inactive)break;e[n][0]===`enter`&&t.type===`labelLink`&&(t._inactive=!0)}else if(a){if(e[n][0]===`enter`&&(t.type===`labelImage`||t.type===`labelLink`)&&!t._balanced&&(i=n,t.type!==`labelLink`)){r=2;break}}else t.type===`labelEnd`&&(a=n)}let s={type:e[i][1].type===`labelLink`?`link`:`image`,start:{...e[i][1].start},end:{...e[e.length-1][1].end}},c={type:`label`,start:{...e[i][1].start},end:{...e[a][1].end}},l={type:`labelText`,start:{...e[i+r+2][1].end},end:{...e[a-2][1].start}};return o=[[`enter`,s,t],[`enter`,c,t]],o=Dt(o,e.slice(i+1,i+r+3)),o=Dt(o,[[`enter`,l,t]]),o=Dt(o,nn(t.parser.constructs.insideSpan.null,e.slice(i+r+4,a-3),t)),o=Dt(o,[[`exit`,l,t],e[a-2],e[a-1],[`exit`,c,t]]),o=Dt(o,e.slice(a+1)),o=Dt(o,[[`exit`,s,t]]),Et(e,i,e.length,o),e}function hr(e,t,n){let r=this,i=r._labelStarts,a,o;if(i){for(;i.length>0&&i[i.length-1]._balanced;)i.pop();a=i[i.length-1]}return s;function s(t){return a?a._inactive?d(t):(o=r.parser.defined.includes(Nt(r.sliceSerialize({start:a.end,end:r.now()}))),e.enter(`labelEnd`),e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),e.exit(`labelEnd`),c):n(t)}function c(t){return t===40?e.attempt(ur,u,o?u:d)(t):t===91?e.attempt(dr,u,o?l:d)(t):o?u(t):d(t)}function l(t){return e.attempt(fr,u,d)(t)}function u(e){return i.pop(),t(e)}function d(e){return a._balanced=!0,n(e)}}function gr(e,t,n){return r;function r(t){return e.enter(`resource`),e.enter(`resourceMarker`),e.consume(t),e.exit(`resourceMarker`),i}function i(t){return Vt(t)?Wn(e,a)(t):a(t)}function a(t){return t===41?u(t):Vn(e,o,s,`resourceDestination`,`resourceDestinationLiteral`,`resourceDestinationLiteralMarker`,`resourceDestinationRaw`,`resourceDestinationString`,32)(t)}function o(t){return Vt(t)?Wn(e,c)(t):u(t)}function s(e){return n(e)}function c(t){return t===34||t===39||t===40?Un(e,l,n,`resourceTitle`,`resourceTitleMarker`,`resourceTitleString`)(t):u(t)}function l(t){return Vt(t)?Wn(e,u)(t):u(t)}function u(r){return r===41?(e.enter(`resourceMarker`),e.consume(r),e.exit(`resourceMarker`),e.exit(`resource`),t):n(r)}}function _r(e,t,n){let r=this;return i;function i(t){return Hn.call(r,e,a,o,`reference`,`referenceMarker`,`referenceString`)(t)}function a(e){return r.parser.defined.includes(Nt(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(e):n(e)}function o(e){return n(e)}}function vr(e,t,n){return r;function r(t){return e.enter(`reference`),e.enter(`referenceMarker`),e.consume(t),e.exit(`referenceMarker`),i}function i(r){return r===93?(e.enter(`referenceMarker`),e.consume(r),e.exit(`referenceMarker`),e.exit(`reference`),t):n(r)}}var yr={name:`labelStartImage`,resolveAll:lr.resolveAll,tokenize:br};function br(e,t,n){let r=this,i;return a;function a(t){return e.enter(`labelImage`),e.enter(`labelImageMarker`),e.consume(t),e.exit(`labelImageMarker`),o}function o(t){return t===91?(e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),i=e.exit(`labelImage`),s):n(t)}function s(e){return e===94&&`_hiddenFootnoteSupport`in r.parser.constructs?n(e):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(i),t(e))}}var xr={name:`labelStartLink`,resolveAll:lr.resolveAll,tokenize:Sr};function Sr(e,t,n){let r=this,i;return a;function a(t){return e.enter(`labelLink`),e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),i=e.exit(`labelLink`),o}function o(e){return e===94&&`_hiddenFootnoteSupport`in r.parser.constructs?n(e):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(i),t(e))}}var Cr={name:`lineEnding`,tokenize:wr};function wr(e,t){return n;function n(n){return e.enter(`lineEnding`),e.consume(n),e.exit(`lineEnding`),Kt(e,t,`linePrefix`)}}var Tr={name:`thematicBreak`,tokenize:Er};function Er(e,t,n){let r=0,i;return a;function a(t){return e.enter(`thematicBreak`),o(t)}function o(e){return i=e,s(e)}function s(a){return a===i?(e.enter(`thematicBreakSequence`),c(a)):r>=3&&(a===null||I(a))?(e.exit(`thematicBreak`),t(a)):n(a)}function c(t){return t===i?(e.consume(t),r++,c):(e.exit(`thematicBreakSequence`),L(t)?Kt(e,s,`whitespace`)(t):s(t))}}var Dr={continuation:{tokenize:jr},exit:Nr,name:`list`,tokenize:Ar},Or={partial:!0,tokenize:Pr},kr={partial:!0,tokenize:Mr};function Ar(e,t,n){let r=this,i=r.events[r.events.length-1],a=i&&i[1].type===`linePrefix`?i[2].sliceSerialize(i[1],!0).length:0,o=0;return s;function s(t){let i=r.containerState.type||(t===42||t===43||t===45?`listUnordered`:`listOrdered`);if(i===`listUnordered`?!r.containerState.marker||t===r.containerState.marker:Rt(t)){if(r.containerState.type||(r.containerState.type=i,e.enter(i,{_container:!0})),i===`listUnordered`)return e.enter(`listItemPrefix`),t===42||t===45?e.check(Tr,n,l)(t):l(t);if(!r.interrupt||t===49)return e.enter(`listItemPrefix`),e.enter(`listItemValue`),c(t)}return n(t)}function c(t){return Rt(t)&&++o<10?(e.consume(t),c):(!r.interrupt||o<2)&&(r.containerState.marker?t===r.containerState.marker:t===41||t===46)?(e.exit(`listItemValue`),l(t)):n(t)}function l(t){return e.enter(`listItemMarker`),e.consume(t),e.exit(`listItemMarker`),r.containerState.marker=r.containerState.marker||t,e.check(un,r.interrupt?n:u,e.attempt(Or,f,d))}function u(e){return r.containerState.initialBlankLine=!0,a++,f(e)}function d(t){return L(t)?(e.enter(`listItemPrefixWhitespace`),e.consume(t),e.exit(`listItemPrefixWhitespace`),f):n(t)}function f(n){return r.containerState.size=a+r.sliceSerialize(e.exit(`listItemPrefix`),!0).length,t(n)}}function jr(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(un,i,a);function i(n){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,Kt(e,t,`listItemIndent`,r.containerState.size+1)(n)}function a(n){return r.containerState.furtherBlankLines||!L(n)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,o(n)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(kr,t,o)(n))}function o(i){return r.containerState._closeFlow=!0,r.interrupt=void 0,Kt(e,e.attempt(Dr,t,n),`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(i)}}function Mr(e,t,n){let r=this;return Kt(e,i,`listItemIndent`,r.containerState.size+1);function i(e){let i=r.events[r.events.length-1];return i&&i[1].type===`listItemIndent`&&i[2].sliceSerialize(i[1],!0).length===r.containerState.size?t(e):n(e)}}function Nr(e){e.exit(this.containerState.type)}function Pr(e,t,n){let r=this;return Kt(e,i,`listItemPrefixWhitespace`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:5);function i(e){let i=r.events[r.events.length-1];return!L(e)&&i&&i[1].type===`listItemPrefixWhitespace`?t(e):n(e)}}var Fr={name:`setextUnderline`,resolveTo:Ir,tokenize:Lr};function Ir(e,t){let n=new Yt,r=e.length,i,a,o;for(;r--;)if(e[r][0]===`enter`){if(e[r][1].type===`content`){i=r;break}e[r][1].type===`paragraph`&&(a=r)}else e[r][1].type===`content`&&n.add(r,1,[]),!o&&e[r][1].type===`definition`&&(o=r);let s={type:`setextHeading`,start:{...e[i][1].start},end:{...e[e.length-1][1].end}};return e[a][1].type=`setextHeadingText`,o?(n.add(a,0,[[`enter`,s,t]]),n.add(o+1,0,[[`exit`,e[i][1],t]]),e[i][1].end={...e[o][1].end}):e[i][1]=s,n.add(e.length,0,[[`exit`,s,t]]),n.consume(e),e}function Lr(e,t,n){let r=this,i;return a;function a(t){let a=r.events.length,s;for(;a--;)if(r.events[a][1].type!==`lineEnding`&&r.events[a][1].type!==`linePrefix`&&r.events[a][1].type!==`content`){s=r.events[a][1].type===`paragraph`;break}return!r.parser.lazy[r.now().line]&&(r.interrupt||s)?(e.enter(`setextHeadingLine`),i=t,o(t)):n(t)}function o(t){return e.enter(`setextHeadingLineSequence`),s(t)}function s(t){return t===i?(e.consume(t),s):(e.exit(`setextHeadingLineSequence`),L(t)?Kt(e,c,`lineSuffix`)(t):c(t))}function c(r){return r===null||I(r)?(e.exit(`setextHeadingLine`),t(r)):n(r)}}var Rr={tokenize:zr};function zr(e){let t=this,n=e.attempt(un,r,e.attempt(this.parser.constructs.flowInitial,i,Kt(e,e.attempt(this.parser.constructs.flow,i,e.attempt(In,i)),`linePrefix`)));return n;function r(r){if(r===null){e.consume(r);return}return e.enter(`lineEndingBlank`),e.consume(r),e.exit(`lineEndingBlank`),t.currentConstruct=void 0,n}function i(r){if(r===null){e.consume(r);return}return e.enter(`lineEnding`),e.consume(r),e.exit(`lineEnding`),t.currentConstruct=void 0,n}}var Br={resolveAll:Wr()},Vr=Ur(`string`),Hr=Ur(`text`);function Ur(e){return{resolveAll:Wr(e===`text`?Gr:void 0),tokenize:t};function t(t){let n=this,r=this.parser.constructs[e],i=t.attempt(r,a,o);return a;function a(e){return c(e)?i(e):o(e)}function o(e){if(e===null){t.consume(e);return}return t.enter(`data`),t.consume(e),s}function s(e){return c(e)?(t.exit(`data`),i(e)):(t.consume(e),s)}function c(e){if(e===null)return!0;let t=r[e],i=-1;if(t)for(;++i<t.length;){let e=t[i];if(!e.previous||e.previous.call(n,n.previous))return!0}return!1}}}function Wr(e){return t;function t(t,n){let r=-1,i;for(;++r<=t.length;)i===void 0?t[r]&&t[r][1].type===`data`&&(i=r,r++):(!t[r]||t[r][1].type!==`data`)&&(r!==i+2&&(t[i][1].end=t[r-1][1].end,t.splice(i+2,r-i-2),r=i+2),i=void 0);return e?e(t,n):t}}function Gr(e,t){let n=new Yt,r=0;for(;++r<=e.length;)if((r===e.length||e[r][1].type===`lineEnding`)&&e[r-1][1].type===`data`){let i=e[r-1][1],a=t.sliceStream(i),o=a.length,s=-1,c=0,l;for(;o--;){let e=a[o];if(typeof e==`string`){for(s=e.length;e.charCodeAt(s-1)===32;)c++,s--;if(s)break;s=-1}else if(e===-2)l=!0,c++;else if(e!==-1){o++;break}}if(t._contentTypeTextTrailing&&r===e.length&&(c=0),c){let a={type:r===e.length||l||c<2?`lineSuffix`:`hardBreakTrailing`,start:{_bufferIndex:o?s:i.start._bufferIndex+s,_index:i.start._index+o,line:i.end.line,column:i.end.column-c,offset:i.end.offset-c},end:{...i.end}};i.end={...a.start},i.start.offset===i.end.offset?Object.assign(i,a):n.add(r,0,[[`enter`,a,t],[`exit`,a,t]])}r++}return n.consume(e),e}var Kr=s({attentionMarkers:()=>ei,contentInitial:()=>Jr,disable:()=>ti,document:()=>qr,flow:()=>Xr,flowInitial:()=>Yr,insideSpan:()=>$r,string:()=>Zr,text:()=>Qr}),qr={42:Dr,43:Dr,45:Dr,48:Dr,49:Dr,50:Dr,51:Dr,52:Dr,53:Dr,54:Dr,55:Dr,56:Dr,57:Dr,62:fn},Jr={91:Gn},Yr={[-2]:wn,[-1]:wn,32:wn},Xr={35:Zn,42:Tr,45:[Fr,Tr],60:nr,61:Fr,95:Tr,96:Sn,126:Sn},Zr={38:vn,92:gn},Qr={[-5]:Cr,[-4]:Cr,[-3]:Cr,33:yr,38:vn,42:rn,60:[cn,sr],91:xr,92:[Yn,gn],93:lr,95:rn,96:On},$r={null:[rn,Br]},ei={null:[42,95]},ti={null:[]};function ni(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},a=[],o=[],s=[],c={attempt:C(x),check:C(S),consume:v,enter:y,exit:b,interrupt:C(S,{interrupt:!0})},l={code:null,containerState:{},defineSkip:h,events:[],now:m,parser:e,previous:null,sliceSerialize:f,sliceStream:p,write:d},u=t.tokenize.call(l,c);return t.resolveAll&&a.push(t),l;function d(e){return o=Dt(o,e),g(),o[o.length-1]===null?(w(t,0),l.events=nn(a,l.events,l),l.events):[]}function f(e,t){return ii(p(e),t)}function p(e){return ri(o,e)}function m(){let{_bufferIndex:e,_index:t,line:n,column:i,offset:a}=r;return{_bufferIndex:e,_index:t,line:n,column:i,offset:a}}function h(e){i[e.line]=e.column,E()}function g(){for(;r._index<o.length;){let e=o[r._index];if(typeof e==`string`){let t=r._index;for(r._bufferIndex<0&&(r._bufferIndex=0);r._index===t&&r._bufferIndex<e.length;)_(e.charCodeAt(r._bufferIndex))}else _(e)}}function _(e){u=u(e)}function v(e){I(e)?(r.line++,r.column=1,r.offset+=e===-3?2:1,E()):e!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===o[r._index].length&&(r._bufferIndex=-1,r._index++)),l.previous=e}function y(e,t){let n=t||{};return n.type=e,n.start=m(),l.events.push([`enter`,n,l]),s.push(n),n}function b(e){let t=s.pop();return t.end=m(),l.events.push([`exit`,t,l]),t}function x(e,t){w(e,t.from)}function S(e,t){t.restore()}function C(e,t){return n;function n(n,r,i){let a,o,s,u;return Array.isArray(n)?f(n):`tokenize`in n?f([n]):d(n);function d(e){return t;function t(t){let n=t!==null&&e[t],r=t!==null&&e.null;return f([...Array.isArray(n)?n:n?[n]:[],...Array.isArray(r)?r:r?[r]:[]])(t)}}function f(e){return a=e,o=0,e.length===0?i:p(e[o])}function p(e){return n;function n(n){return u=T(),s=e,e.partial||(l.currentConstruct=e),e.name&&l.parser.constructs.disable.null.includes(e.name)?h(n):e.tokenize.call(t?Object.assign(Object.create(l),t):l,c,m,h)(n)}}function m(t){return e(s,u),r}function h(e){return u.restore(),++o<a.length?p(a[o]):i}}}function w(e,t){e.resolveAll&&!a.includes(e)&&a.push(e),e.resolve&&Et(l.events,t,l.events.length-t,e.resolve(l.events.slice(t),l)),e.resolveTo&&(l.events=e.resolveTo(l.events,l))}function T(){let e=m(),t=l.previous,n=l.currentConstruct,i=l.events.length,a=Array.from(s);return{from:i,restore:o};function o(){r=e,l.previous=t,l.currentConstruct=n,l.events.length=i,s=a,E()}}function E(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1)}}function ri(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,a=t.end._bufferIndex,o;if(n===i)o=[e[n].slice(r,a)];else{if(o=e.slice(n,i),r>-1){let e=o[0];typeof e==`string`?o[0]=e.slice(r):o.shift()}a>0&&o.push(e[i].slice(0,a))}return o}function ii(e,t){let n=-1,r=[],i;for(;++n<e.length;){let a=e[n],o;if(typeof a==`string`)o=a;else switch(a){case-5:o=`\r`;break;case-4:o=`
`;break;case-3:o=`\r
`;break;case-2:o=t?` `:`	`;break;case-1:if(!t&&i)continue;o=` `;break;default:o=String.fromCharCode(a)}i=a===-2,r.push(o)}return r.join(``)}function ai(e){let t={constructs:kt([Kr,...(e||{}).extensions||[]]),content:n(qt),defined:[],document:n(Zt),flow:n(Rr),lazy:{},string:n(Vr),text:n(Hr)};return t;function n(e){return n;function n(n){return ni(t,e,n)}}}function oi(e){for(;!Pn(e););return e}var si=/[\0\t\n\r]/g;function ci(){let e=1,t=``,n=!0,r;return i;function i(i,a,o){i=t+(typeof i==`string`?i.toString():new TextDecoder(a||void 0).decode(i));let s=[],c=0;for(t=``,n&&=(i.charCodeAt(0)===65279&&c++,void 0);c<i.length;){si.lastIndex=c;let n=si.exec(i),a=n&&n.index!==void 0?n.index:i.length,o=i.charCodeAt(a);if(!n){t=i.slice(c);break}if(o===10&&c===a&&r)s.push(-3),r=void 0;else switch(r&&=(s.push(-5),void 0),c<a&&(s.push(i.slice(c,a)),e+=a-c),o){case 0:s.push(65533),e++;break;case 9:{let t=Math.ceil(e/4)*4;for(s.push(-2);e++<t;)s.push(-1);break}case 10:s.push(-4),e=1;break;default:r=!0,e=1}c=a+1}return o&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var li=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function ui(e){return e.replace(li,di)}function di(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let e=n.charCodeAt(1),t=e===120||e===88;return Mt(n.slice(t?2:1),t?16:10)}return Tt(n)||e}var fi={}.hasOwnProperty;function pi(e,t,n){return t&&typeof t==`object`&&(n=t,t=void 0),mi(n)(oi(ai(n).document().write(ci()(e,t,!0))))}function mi(e){let t={afterExit:[],beforeEnter:[],transforms:[],canContainEols:[`emphasis`,`fragment`,`heading`,`paragraph`,`strong`],enter:{autolink:o(be),autolinkProtocol:E,autolinkEmail:E,atxHeading:o(F),blockQuote:o(pe),characterEscape:E,characterReference:E,codeFenced:o(me),codeFencedFenceInfo:s,codeFencedFenceMeta:s,codeIndented:o(me,s),codeText:o(he,s),codeTextData:E,data:E,codeFlowValue:E,definition:o(ge),definitionDestinationString:s,definitionLabelString:s,definitionTitleString:s,emphasis:o(P),hardBreakEscape:o(_e),hardBreakTrailing:o(_e),htmlFlow:o(ve,s),htmlFlowData:E,htmlText:o(ve,s),htmlTextData:E,image:o(ye),label:s,link:o(be),listItem:o(Se),listItemValue:p,listOrdered:o(xe,f),listUnordered:o(xe),paragraph:o(Ce),reference:oe,referenceString:s,resourceDestinationString:s,resourceTitleString:s,setextHeading:o(F),strong:o(we),thematicBreak:o(Ee)},exit:{atxHeading:l(),atxHeadingSequence:S,autolink:l(),autolinkEmail:fe,autolinkProtocol:de,blockQuote:l(),characterEscapeValue:D,characterReferenceMarkerHexadecimal:ce,characterReferenceMarkerNumeric:ce,characterReferenceValue:le,characterReference:ue,codeFenced:l(_),codeFencedFence:g,codeFencedFenceInfo:m,codeFencedFenceMeta:h,codeFlowValue:D,codeIndented:l(v),codeText:l(ne),codeTextData:D,data:D,definition:l(),definitionDestinationString:x,definitionLabelString:y,definitionTitleString:b,emphasis:l(),hardBreakEscape:l(ee),hardBreakTrailing:l(ee),htmlFlow:l(te),htmlFlowData:D,htmlText:l(k),htmlTextData:D,image:l(A),label:ie,labelText:j,lineEnding:O,link:l(re),listItem:l(),listOrdered:l(),listUnordered:l(),paragraph:l(),referenceString:se,resourceDestinationString:M,resourceTitleString:N,resource:ae,setextHeading:l(T),setextHeadingLineSequence:w,setextHeadingText:C,strong:l(),thematicBreak:l()}};gi(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(e){let r={type:`root`,children:[],position:void 0},o={stack:[r],tokenStack:[],config:t,enter:c,exit:u,buffer:s,resume:d,data:n},l=[],f=[],p=-1;for(;++p<e.length;)f.push(e[p]),(e[p][1].type===`listOrdered`||e[p][1].type===`listUnordered`)&&(e[p][0]===`enter`?l.push(f.length-1):a(f,l.pop()));for(e=f,p=-1;++p<e.length;){let n=t[e[p][0]];e[p][0]===`enter`&&t.beforeEnter.length>0&&i(t.beforeEnter,{...o,sliceSerialize:e[p][2].sliceSerialize},e[p][1]),fi.call(n,e[p][1].type)&&n[e[p][1].type].call({...o,sliceSerialize:e[p][2].sliceSerialize},e[p][1]),e[p][0]===`exit`&&t.afterExit.length>0&&i(t.afterExit,{...o,sliceSerialize:e[p][2].sliceSerialize},e[p][1])}if(o.tokenStack.length>0){let e=o.tokenStack[o.tokenStack.length-1];(e[1]||vi).call(o,void 0,e[0])}for(r.position={start:hi(e.length>0?e[0][1].start:{line:1,column:1,offset:0}),end:hi(e.length>0?e[e.length-2][1].end:{line:1,column:1,offset:0})},p=-1;++p<t.transforms.length;)r=t.transforms[p](r)||r;return r}function i(e,t,n){let r=-1;for(;++r<e.length;)e[r].call(t,n)}function a(e,t){let n=e.length-1,r=t-1,i=-1,a=!1,o,s,c,l,u=[];for(;++r<=n;){let t=e[r];switch(t[1].type){case`listUnordered`:case`listOrdered`:case`blockQuote`:t[0]===`enter`?i++:i--,l=void 0;break;case`lineEndingBlank`:t[0]===`enter`&&(o&&!l&&!i&&!c&&(c=r),l=void 0);break;case`linePrefix`:case`listItemValue`:case`listItemMarker`:case`listItemPrefix`:case`listItemPrefixWhitespace`:break;default:l=void 0}if(!i&&t[0]===`enter`&&t[1].type===`listItemPrefix`||i===-1&&t[0]===`exit`&&(t[1].type===`listUnordered`||t[1].type===`listOrdered`)){if(o){let n=r;for(s=void 0;n--;){let t=e[n];if(t[1].type===`lineEnding`||t[1].type===`lineEndingBlank`){if(t[0]===`exit`)continue;s&&(e[s][1].type=`lineEndingBlank`,a=!0),t[1].type=`lineEnding`,s=n}else if(t[1].type!==`linePrefix`&&t[1].type!==`blockQuotePrefix`&&t[1].type!==`blockQuotePrefixWhitespace`&&t[1].type!==`blockQuoteMarker`&&t[1].type!==`listItemIndent`)break}c&&(!s||c<s)&&(o._spread=!0),o.end=Object.assign({},s?e[s][1].start:t[1].end),u.push({at:s||r,event:[`exit`,o,t[2]]})}if(t[1].type===`listItemPrefix`){let e={type:`listItem`,_spread:!1,start:Object.assign({},t[1].start),end:void 0};o=e,u.push({at:r,event:[`enter`,e,t[2]]}),c=void 0,l=!0}}}let d=e.splice(t),f=0;for(r=-1;++r<d.length;){for(;f<u.length&&u[f].at===t+r;)e.push(u[f++].event);e.push(d[r])}e[t][1]._spread=a}function o(e,t){return n;function n(n){c.call(this,e(n),n),t&&t.call(this,n)}}function s(){this.stack.push({type:`fragment`,children:[]})}function c(e,t,n){this.stack[this.stack.length-1].children.push(e),this.stack.push(e),this.tokenStack.push([t,n||void 0]),e.position={start:hi(t.start),end:void 0}}function l(e){return t;function t(t){e&&e.call(this,t),u.call(this,t)}}function u(e,t){let n=this.stack.pop(),r=this.tokenStack.pop();if(!r)throw Error("Cannot close `"+e.type+"` ("+Ie({start:e.start,end:e.end})+`): it’s not open`);r[0].type!==e.type&&(t?t.call(this,e,r[0]):(r[1]||vi).call(this,e,r[0])),n.position.end=hi(e.end)}function d(){return bt(this.stack.pop())}function f(){this.data.expectingFirstListItemValue=!0}function p(e){if(this.data.expectingFirstListItemValue){let t=this.stack[this.stack.length-2];t.start=Number.parseInt(this.sliceSerialize(e),10),this.data.expectingFirstListItemValue=void 0}}function m(){let e=this.resume(),t=this.stack[this.stack.length-1];t.lang=e}function h(){let e=this.resume(),t=this.stack[this.stack.length-1];t.meta=e}function g(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=!0)}function _(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,``),this.data.flowCodeInside=void 0}function v(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e.replace(/(\r?\n|\r)$/g,``)}function y(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.label=t,n.identifier=Nt(this.sliceSerialize(e)).toLowerCase()}function b(){let e=this.resume(),t=this.stack[this.stack.length-1];t.title=e}function x(){let e=this.resume(),t=this.stack[this.stack.length-1];t.url=e}function S(e){let t=this.stack[this.stack.length-1];t.depth||=this.sliceSerialize(e).length}function C(){this.data.setextHeadingSlurpLineEnding=!0}function w(e){let t=this.stack[this.stack.length-1];t.depth=this.sliceSerialize(e).codePointAt(0)===61?1:2}function T(){this.data.setextHeadingSlurpLineEnding=void 0}function E(e){let t=this.stack[this.stack.length-1].children,n=t[t.length-1];(!n||n.type!==`text`)&&(n=Te(),n.position={start:hi(e.start),end:void 0},t.push(n)),this.stack.push(n)}function D(e){let t=this.stack.pop();t.value+=this.sliceSerialize(e),t.position.end=hi(e.end)}function O(e){let n=this.stack[this.stack.length-1];if(this.data.atHardBreak){let t=n.children[n.children.length-1];t.position.end=hi(e.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(n.type)&&(E.call(this,e),D.call(this,e))}function ee(){this.data.atHardBreak=!0}function te(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}function k(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}function ne(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}function re(){let e=this.stack[this.stack.length-1];if(this.data.inReference){let t=this.data.referenceType||`shortcut`;e.type+=`Reference`,e.referenceType=t,delete e.url,delete e.title}else delete e.identifier,delete e.label;this.data.referenceType=void 0}function A(){let e=this.stack[this.stack.length-1];if(this.data.inReference){let t=this.data.referenceType||`shortcut`;e.type+=`Reference`,e.referenceType=t,delete e.url,delete e.title}else delete e.identifier,delete e.label;this.data.referenceType=void 0}function j(e){let t=this.sliceSerialize(e),n=this.stack[this.stack.length-2];n.label=ui(t),n.identifier=Nt(t).toLowerCase()}function ie(){let e=this.stack[this.stack.length-1],t=this.resume(),n=this.stack[this.stack.length-1];this.data.inReference=!0,n.type===`link`?n.children=e.children:n.alt=t}function M(){let e=this.resume(),t=this.stack[this.stack.length-1];t.url=e}function N(){let e=this.resume(),t=this.stack[this.stack.length-1];t.title=e}function ae(){this.data.inReference=void 0}function oe(){this.data.referenceType=`collapsed`}function se(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.label=t,n.identifier=Nt(this.sliceSerialize(e)).toLowerCase(),this.data.referenceType=`full`}function ce(e){this.data.characterReferenceType=e.type}function le(e){let t=this.sliceSerialize(e),n=this.data.characterReferenceType,r;n?(r=Mt(t,n===`characterReferenceMarkerNumeric`?10:16),this.data.characterReferenceType=void 0):r=Tt(t);let i=this.stack[this.stack.length-1];i.value+=r}function ue(e){let t=this.stack.pop();t.position.end=hi(e.end)}function de(e){D.call(this,e);let t=this.stack[this.stack.length-1];t.url=this.sliceSerialize(e)}function fe(e){D.call(this,e);let t=this.stack[this.stack.length-1];t.url=`mailto:`+this.sliceSerialize(e)}function pe(){return{type:`blockquote`,children:[],position:void 0}}function me(){return{type:`code`,lang:null,meta:null,value:``,position:void 0}}function he(){return{type:`inlineCode`,value:``,position:void 0}}function ge(){return{type:`definition`,identifier:``,label:null,title:null,url:``,position:void 0}}function P(){return{type:`emphasis`,children:[],position:void 0}}function F(){return{type:`heading`,depth:0,children:[],position:void 0}}function _e(){return{type:`break`,position:void 0}}function ve(){return{type:`html`,value:``,position:void 0}}function ye(){return{type:`image`,title:null,url:``,alt:null,position:void 0}}function be(){return{type:`link`,title:null,url:``,children:[],position:void 0}}function xe(e){return{type:`list`,ordered:e.type===`listOrdered`,start:null,spread:e._spread,children:[],position:void 0}}function Se(e){return{type:`listItem`,spread:e._spread,checked:null,children:[],position:void 0}}function Ce(){return{type:`paragraph`,children:[],position:void 0}}function we(){return{type:`strong`,children:[],position:void 0}}function Te(){return{type:`text`,value:``,position:void 0}}function Ee(){return{type:`thematicBreak`,position:void 0}}}function hi(e){return{line:e.line,column:e.column,offset:e.offset}}function gi(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?gi(e,r):_i(e,r)}}function _i(e,t){let n;for(n in t)if(fi.call(t,n))switch(n){case`canContainEols`:{let r=t[n];r&&e[n].push(...r);break}case`transforms`:{let r=t[n];r&&e[n].push(...r);break}case`afterExit`:case`beforeEnter`:{let r=t[n];r&&e[n].push(r);break}case`enter`:case`exit`:{let r=t[n];r&&Object.assign(e[n],r);break}}}function vi(e,t){throw Error(e?"Cannot close `"+e.type+"` ("+Ie({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+Ie({start:t.start,end:t.end})+`) is open`:"Cannot close document, a token (`"+t.type+"`, "+Ie({start:t.start,end:t.end})+`) is still open`)}function yi(e){let t=this;t.parser=n;function n(n){return pi(n,{...t.data(`settings`),...e,extensions:t.data(`micromarkExtensions`)||[],mdastExtensions:t.data(`fromMarkdownExtensions`)||[]})}}function bi(e,t){let n={type:`element`,tagName:`blockquote`,properties:{},children:e.wrap(e.all(t),!0)};return e.patch(t,n),e.applyData(t,n)}function xi(e,t){let n={type:`element`,tagName:`br`,properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:`text`,value:`
`}]}function Si(e,t){let n=t.value?t.value+`
`:``,r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=[`language-`+i[0]]);let a={type:`element`,tagName:`code`,properties:r,children:[{type:`text`,value:n}]};return t.meta&&(a.data={meta:t.meta}),e.patch(t,a),a=e.applyData(t,a),a={type:`element`,tagName:`pre`,properties:{},children:[a]},e.patch(t,a),a}function Ci(e,t){let n={type:`element`,tagName:`del`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function wi(e,t){let n={type:`element`,tagName:`em`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Ti(e,t){let n=typeof e.options.clobberPrefix==`string`?e.options.clobberPrefix:`user-content-`,r=String(t.identifier).toUpperCase(),i=Gt(r.toLowerCase()),a=e.footnoteOrder.indexOf(r),o,s=e.footnoteCounts.get(r);s===void 0?(s=0,e.footnoteOrder.push(r),o=e.footnoteOrder.length):o=a+1,s+=1,e.footnoteCounts.set(r,s);let c={type:`element`,tagName:`a`,properties:{href:`#`+n+`fn-`+i,id:n+`fnref-`+i+(s>1?`-`+s:``),dataFootnoteRef:!0,ariaDescribedBy:[`footnote-label`]},children:[{type:`text`,value:String(o)}]};e.patch(t,c);let l={type:`element`,tagName:`sup`,properties:{},children:[c]};return e.patch(t,l),e.applyData(t,l)}function Ei(e,t){let n={type:`element`,tagName:`h`+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Di(e,t){if(e.options.allowDangerousHtml){let n={type:`raw`,value:t.value};return e.patch(t,n),e.applyData(t,n)}}function Oi(e,t){let n=t.referenceType,r=`]`;if(n===`collapsed`?r+=`[]`:n===`full`&&(r+=`[`+(t.label||t.identifier)+`]`),t.type===`imageReference`)return[{type:`text`,value:`![`+t.alt+r}];let i=e.all(t),a=i[0];a&&a.type===`text`?a.value=`[`+a.value:i.unshift({type:`text`,value:`[`});let o=i[i.length-1];return o&&o.type===`text`?o.value+=r:i.push({type:`text`,value:r}),i}function ki(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Oi(e,t);let i={src:Gt(r.url||``),alt:t.alt};r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:`element`,tagName:`img`,properties:i,children:[]};return e.patch(t,a),e.applyData(t,a)}function Ai(e,t){let n={src:Gt(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:`element`,tagName:`img`,properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function ji(e,t){let n={type:`text`,value:t.value.replace(/\r?\n|\r/g,` `)};e.patch(t,n);let r={type:`element`,tagName:`code`,properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function Mi(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Oi(e,t);let i={href:Gt(r.url||``)};r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:`element`,tagName:`a`,properties:i,children:e.all(t)};return e.patch(t,a),e.applyData(t,a)}function Ni(e,t){let n={href:Gt(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:`element`,tagName:`a`,properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Pi(e,t,n){let r=e.all(t),i=n?Fi(n):Ii(t),a={},o=[];if(typeof t.checked==`boolean`){let e=r[0],n;e&&e.type===`element`&&e.tagName===`p`?n=e:(n={type:`element`,tagName:`p`,properties:{},children:[]},r.unshift(n)),n.children.length>0&&n.children.unshift({type:`text`,value:` `}),n.children.unshift({type:`element`,tagName:`input`,properties:{type:`checkbox`,checked:t.checked,disabled:!0},children:[]}),a.className=[`task-list-item`]}let s=-1;for(;++s<r.length;){let e=r[s];(i||s!==0||e.type!==`element`||e.tagName!==`p`)&&o.push({type:`text`,value:`
`}),e.type===`element`&&e.tagName===`p`&&!i?o.push(...e.children):o.push(e)}let c=r[r.length-1];c&&(i||c.type!==`element`||c.tagName!==`p`)&&o.push({type:`text`,value:`
`});let l={type:`element`,tagName:`li`,properties:a,children:o};return e.patch(t,l),e.applyData(t,l)}function Fi(e){let t=!1;if(e.type===`list`){t=e.spread||!1;let n=e.children,r=-1;for(;!t&&++r<n.length;)t=Ii(n[r])}return t}function Ii(e){return e.spread??e.children.length>1}function Li(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start==`number`&&t.start!==1&&(n.start=t.start);++i<r.length;){let e=r[i];if(e.type===`element`&&e.tagName===`li`&&e.properties&&Array.isArray(e.properties.className)&&e.properties.className.includes(`task-list-item`)){n.className=[`contains-task-list`];break}}let a={type:`element`,tagName:t.ordered?`ol`:`ul`,properties:n,children:e.wrap(r,!0)};return e.patch(t,a),e.applyData(t,a)}function Ri(e,t){let n={type:`element`,tagName:`p`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function zi(e,t){let n={type:`root`,children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function Bi(e,t){let n={type:`element`,tagName:`strong`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Vi(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let n={type:`element`,tagName:`thead`,properties:{},children:e.wrap([r],!0)};e.patch(t.children[0],n),i.push(n)}if(n.length>0){let r={type:`element`,tagName:`tbody`,properties:{},children:e.wrap(n,!0)},a=Ne(t.children[1]),o=Me(t.children[t.children.length-1]);a&&o&&(r.position={start:a,end:o}),i.push(r)}let a={type:`element`,tagName:`table`,properties:{},children:e.wrap(i,!0)};return e.patch(t,a),e.applyData(t,a)}function Hi(e,t,n){let r=n?n.children:void 0,i=(r?r.indexOf(t):1)===0?`th`:`td`,a=n&&n.type===`table`?n.align:void 0,o=a?a.length:t.children.length,s=-1,c=[];for(;++s<o;){let n=t.children[s],r={},o=a?a[s]:void 0;o&&(r.align=o);let l={type:`element`,tagName:i,properties:r,children:[]};n&&(l.children=e.all(n),e.patch(n,l),l=e.applyData(n,l)),c.push(l)}let l={type:`element`,tagName:`tr`,properties:{},children:e.wrap(c,!0)};return e.patch(t,l),e.applyData(t,l)}function Ui(e,t){let n={type:`element`,tagName:`td`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}var Wi=9,Gi=32;function Ki(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,a=[];for(;r;)a.push(qi(t.slice(i,r.index),i>0,!0),r[0]),i=r.index+r[0].length,r=n.exec(t);return a.push(qi(t.slice(i),i>0,!1)),a.join(``)}function qi(e,t,n){let r=0,i=e.length;if(t){let t=e.codePointAt(r);for(;t===Wi||t===Gi;)r++,t=e.codePointAt(r)}if(n){let t=e.codePointAt(i-1);for(;t===Wi||t===Gi;)i--,t=e.codePointAt(i-1)}return i>r?e.slice(r,i):``}function Ji(e,t){let n={type:`text`,value:Ki(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function Yi(e,t){let n={type:`element`,tagName:`hr`,properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var Xi={blockquote:bi,break:xi,code:Si,delete:Ci,emphasis:wi,footnoteReference:Ti,heading:Ei,html:Di,imageReference:ki,image:Ai,inlineCode:ji,linkReference:Mi,link:Ni,listItem:Pi,list:Li,paragraph:Ri,root:zi,strong:Bi,table:Vi,tableCell:Ui,tableRow:Hi,text:Ji,thematicBreak:Yi,toml:Zi,yaml:Zi,definition:Zi,footnoteDefinition:Zi};function Zi(){}var{defineProperty:Qi}=Object,$i=typeof self==`object`?self:globalThis,ea=(e,t)=>{switch(e){case`Function`:case`SharedWorker`:case`Worker`:case`eval`:case`setInterval`:case`setTimeout`:throw TypeError(`unable to deserialize `+e)}return new $i[e](t)},ta=(e,t)=>{let n=(t,n)=>(e.set(n,t),t),r=i=>{if(e.has(i))return e.get(i);let[a,o]=t[i];switch(a){case 0:case-1:return n(o,i);case 1:{let e=n([],i);for(let t of o)e.push(r(t));return e}case 2:{let e=n({},i);for(let[t,n]of o){let i=r(t),a=r(n);i===`__proto__`?Qi(e,i,{value:a,configurable:!0,enumerable:!0,writable:!0}):e[i]=a}return e}case 3:return n(new Date(o),i);case 4:{let{source:e,flags:t}=o;return n(new RegExp(e,t),i)}case 5:{let e=n(new Map,i);for(let[t,n]of o)e.set(r(t),r(n));return e}case 6:{let e=n(new Set,i);for(let t of o)e.add(r(t));return e}case 7:{let{name:e,message:t}=o;return n(typeof $i[e]==`function`?ea(e,t):Error(t),i)}case 8:return n(BigInt(o),i);case`BigInt`:return n(Object(BigInt(o)),i);case`ArrayBuffer`:return n(new Uint8Array(o).buffer,o);case`DataView`:{let{buffer:e}=new Uint8Array(o);return n(new DataView(e),o)}case`-0`:return-0}return n(ea(a,o),i)};return r},na=e=>ta(new Map,e)(0),ra=``,{toString:ia}={},{keys:aa,is:z}=Object,oa=e=>{let t=typeof e;if(t!==`object`||!e)return[0,t];let n=ia.call(e).slice(8,-1);switch(n){case`Array`:return[1,ra];case`Object`:return[2,ra];case`Date`:return[3,ra];case`RegExp`:return[4,ra];case`Map`:return[5,ra];case`Set`:return[6,ra];case`DataView`:return[1,n]}return n.includes(`Array`)?[1,n]:e instanceof Error?[7,e.name||`Error`]:[2,n]},sa=([e,t])=>e===0&&(t===`function`||t===`symbol`),ca=(e,t,n,r)=>{let i=(e,t)=>{let i=r.push(e)-1;return n.set(t,i),i},a=o=>{if(n.has(o))return n.get(o);let[s,c]=oa(o);switch(s){case 0:{let t=o;switch(c){case`bigint`:s=8,t=o.toString();break;case`number`:if(!o&&z(o,-0))return r.push([`-0`])-1;break;case`function`:case`symbol`:if(e)throw TypeError(`unable to serialize `+c);t=null;break;case`undefined`:return i([-1],o)}return i([s,t],o)}case 1:{if(c){let e=o;return c===`DataView`?e=new Uint8Array(o.buffer):c===`ArrayBuffer`&&(e=new Uint8Array(o)),i([c,[...e]],o)}let e=[],t=i([s,e],o);for(let t of o)e.push(a(t));return t}case 2:{if(c)switch(c){case`BigInt`:return i([c,o.toString()],o);case`Boolean`:case`Number`:case`String`:return i([c,o.valueOf()],o)}if(t&&`toJSON`in o)return a(o.toJSON());let n=[],r=i([s,n],o);for(let t of aa(o))(e||!sa(oa(o[t])))&&n.push([a(t),a(o[t])]);return r}case 3:return i([s,isNaN(o.getTime())?ra:o.toISOString()],o);case 4:{let{source:e,flags:t}=o;return i([s,{source:e,flags:t}],o)}case 5:{let t=[],n=i([s,t],o);for(let[n,r]of o)(e||!(sa(oa(n))||sa(oa(r))))&&t.push([a(n),a(r)]);return n}case 6:{let t=[],n=i([s,t],o);for(let n of o)(e||!sa(oa(n)))&&t.push(a(n));return n}}let{message:l}=o;return i([s,{name:c,message:l}],o)};return a},la=(e,{json:t,lossy:n}={})=>{let r=[];return ca(!(t||n),!!t,new Map,r)(e),r},ua=typeof structuredClone==`function`?(e,t)=>t&&(`json`in t||`lossy`in t)?na(la(e,t)):structuredClone(e):(e,t)=>na(la(e,t));function da(e,t){let n=[{type:`text`,value:`↩`}];return t>1&&n.push({type:`element`,tagName:`sup`,properties:{},children:[{type:`text`,value:String(t)}]}),n}function fa(e,t){return`Back to reference `+(e+1)+(t>1?`-`+t:``)}function pa(e){let t=typeof e.options.clobberPrefix==`string`?e.options.clobberPrefix:`user-content-`,n=e.options.footnoteBackContent||da,r=e.options.footnoteBackLabel||fa,i=e.options.footnoteLabel||`Footnotes`,a=e.options.footnoteLabelTagName||`h2`,o=e.options.footnoteLabelProperties||{className:[`sr-only`]},s=[],c=-1;for(;++c<e.footnoteOrder.length;){let i=e.footnoteById.get(e.footnoteOrder[c]);if(!i)continue;let a=e.all(i),o=String(i.identifier).toUpperCase(),l=Gt(o.toLowerCase()),u=0,d=[],f=e.footnoteCounts.get(o);for(;f!==void 0&&++u<=f;){d.length>0&&d.push({type:`text`,value:` `});let e=typeof n==`string`?n:n(c,u);typeof e==`string`&&(e={type:`text`,value:e}),d.push({type:`element`,tagName:`a`,properties:{href:`#`+t+`fnref-`+l+(u>1?`-`+u:``),dataFootnoteBackref:``,ariaLabel:typeof r==`string`?r:r(c,u),className:[`data-footnote-backref`]},children:Array.isArray(e)?e:[e]})}let p=a[a.length-1];if(p&&p.type===`element`&&p.tagName===`p`){let e=p.children[p.children.length-1];e&&e.type===`text`?e.value+=` `:p.children.push({type:`text`,value:` `}),p.children.push(...d)}else a.push(...d);let m={type:`element`,tagName:`li`,properties:{id:t+`fn-`+l},children:e.wrap(a,!0)};e.patch(i,m),s.push(m)}if(s.length!==0)return{type:`element`,tagName:`section`,properties:{dataFootnotes:!0,className:[`footnotes`]},children:[{type:`element`,tagName:a,properties:{...ua(o),id:`footnote-label`},children:[{type:`text`,value:i}]},{type:`text`,value:`
`},{type:`element`,tagName:`ol`,properties:{},children:e.wrap(s,!0)},{type:`text`,value:`
`}]}}var ma=(function(e){if(e==null)return ya;if(typeof e==`function`)return va(e);if(typeof e==`object`)return Array.isArray(e)?ha(e):ga(e);if(typeof e==`string`)return _a(e);throw Error(`Expected function, string, or object as test`)});function ha(e){let t=[],n=-1;for(;++n<e.length;)t[n]=ma(e[n]);return va(r);function r(...e){let n=-1;for(;++n<t.length;)if(t[n].apply(this,e))return!0;return!1}}function ga(e){let t=e;return va(n);function n(n){let r=n,i;for(i in e)if(r[i]!==t[i])return!1;return!0}}function _a(e){return va(t);function t(t){return t&&t.type===e}}function va(e){return t;function t(t,n,r){return!!(ba(t)&&e.call(this,t,typeof n==`number`?n:void 0,r||void 0))}}function ya(){return!0}function ba(e){return typeof e==`object`&&!!e&&`type`in e}function xa(e){return e}var Sa=[];function Ca(e,t,n,r){let i;typeof t==`function`&&typeof n!=`function`?(r=n,n=t):i=t;let a=ma(i),o=r?-1:1;s(e,void 0,[])();function s(e,i,c){let l=e&&typeof e==`object`?e:{};if(typeof l.type==`string`){let t=typeof l.tagName==`string`?l.tagName:typeof l.name==`string`?l.name:void 0;Object.defineProperty(u,"name",{value:`node (`+xa(e.type+(t?`<`+t+`>`:``))+`)`})}return u;function u(){let l=Sa,u,d,f;if((!t||a(e,i,c[c.length-1]||void 0))&&(l=wa(n(e,c)),l[0]===!1))return l;if(`children`in e&&e.children){let t=e;if(t.children&&l[0]!==`skip`)for(d=(r?t.children.length:-1)+o,f=c.concat(t);d>-1&&d<t.children.length;){let e=t.children[d];if(u=s(e,d,f)(),u[0]===!1)return u;d=typeof u[1]==`number`?u[1]:d+o}}return l}}}function wa(e){return Array.isArray(e)?e:typeof e==`number`?[!0,e]:e==null?Sa:[e]}function Ta(e,t,n,r){let i,a,o;typeof t==`function`&&typeof n!=`function`?(a=void 0,o=t,i=n):(a=t,o=n,i=r),Ca(e,a,s,i);function s(e,t){let n=t[t.length-1],r=n?n.children.indexOf(e):void 0;return o(e,r,n)}}var Ea={}.hasOwnProperty,Da={};function Oa(e,t){let n=t||Da,r=new Map,i=new Map,a={all:s,applyData:Aa,definitionById:r,footnoteById:i,footnoteCounts:new Map,footnoteOrder:[],handlers:{...Xi,...n.handlers},one:o,options:n,patch:ka,wrap:Ma};return Ta(e,function(e){if(e.type===`definition`||e.type===`footnoteDefinition`){let t=e.type===`definition`?r:i,n=String(e.identifier).toUpperCase();t.has(n)||t.set(n,e)}}),a;function o(e,t){let n=e.type,r=a.handlers[n];if(Ea.call(a.handlers,n)&&r)return r(a,e,t);if(a.options.passThrough&&a.options.passThrough.includes(n)){if(`children`in e){let{children:t,...n}=e,r=ua(n);return r.children=a.all(e),r}return ua(e)}return(a.options.unknownHandler||ja)(a,e,t)}function s(e){let t=[];if(`children`in e){let n=e.children,r=-1;for(;++r<n.length;){let i=a.one(n[r],e);if(i){if(r&&n[r-1].type===`break`&&(!Array.isArray(i)&&i.type===`text`&&(i.value=Na(i.value)),!Array.isArray(i)&&i.type===`element`)){let e=i.children[0];e&&e.type===`text`&&(e.value=Na(e.value))}Array.isArray(i)?t.push(...i):t.push(i)}}}return t}}function ka(e,t){e.position&&(t.position=Fe(e))}function Aa(e,t){let n=t;if(e&&e.data){let t=e.data.hName,r=e.data.hChildren,i=e.data.hProperties;typeof t==`string`&&(n.type===`element`?n.tagName=t:n={type:`element`,tagName:t,properties:{},children:`children`in n?n.children:[n]}),n.type===`element`&&i&&Object.assign(n.properties,ua(i)),`children`in n&&n.children&&r!=null&&(n.children=r)}return n}function ja(e,t){let n=t.data||{},r=`value`in t&&!(Ea.call(n,`hProperties`)||Ea.call(n,`hChildren`))?{type:`text`,value:t.value}:{type:`element`,tagName:`div`,properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Ma(e,t){let n=[],r=-1;for(t&&n.push({type:`text`,value:`
`});++r<e.length;)r&&n.push({type:`text`,value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:`text`,value:`
`}),n}function Na(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function Pa(e,t){let n=Oa(e,t),r=n.one(e,void 0),i=pa(n),a=Array.isArray(r)?{type:`root`,children:r}:r||{type:`root`,children:[]};return i&&(`children`in a,a.children.push({type:`text`,value:`
`},i)),a}function Fa(e,t){return e&&`run`in e?async function(n,r){let i=Pa(n,{file:r,...t});await e.run(i,r)}:function(n,r){return Pa(n,{file:r,...e||t})}}function Ia(e){if(e)throw e}var La=o(((e,t)=>{var n=Object.prototype.hasOwnProperty,r=Object.prototype.toString,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=function(e){return typeof Array.isArray==`function`?Array.isArray(e):r.call(e)===`[object Array]`},s=function(e){if(!e||r.call(e)!==`[object Object]`)return!1;var t=n.call(e,`constructor`),i=e.constructor&&e.constructor.prototype&&n.call(e.constructor.prototype,`isPrototypeOf`);if(e.constructor&&!t&&!i)return!1;for(var a in e);return a===void 0||n.call(e,a)},c=function(e,t){i&&t.name===`__proto__`?i(e,t.name,{enumerable:!0,configurable:!0,value:t.newValue,writable:!0}):e[t.name]=t.newValue},l=function(e,t){if(t===`__proto__`){if(!n.call(e,t))return;if(a)return a(e,t).value}return e[t]};t.exports=function e(){var t,n,r,i,a,u,d=arguments[0],f=1,p=arguments.length,m=!1;for(typeof d==`boolean`&&(m=d,d=arguments[1]||{},f=2),(d==null||typeof d!=`object`&&typeof d!=`function`)&&(d={});f<p;++f)if(t=arguments[f],t!=null)for(n in t)r=l(d,n),i=l(t,n),d!==i&&(m&&i&&(s(i)||(a=o(i)))?(a?(a=!1,u=r&&o(r)?r:[]):u=r&&s(r)?r:{},c(d,{name:n,newValue:e(m,u,i)})):i!==void 0&&c(d,{name:n,newValue:i}));return d}}));function Ra(e){if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function za(){let e=[],t={run:n,use:r};return t;function n(...t){let n=-1,r=t.pop();if(typeof r!=`function`)throw TypeError(`Expected function as last argument, not `+r);i(null,...t);function i(a,...o){let s=e[++n],c=-1;if(a){r(a);return}for(;++c<t.length;)(o[c]===null||o[c]===void 0)&&(o[c]=t[c]);t=o,s?Ba(s,i)(...o):r(null,...o)}}function r(n){if(typeof n!=`function`)throw TypeError("Expected `middelware` to be a function, not "+n);return e.push(n),t}}function Ba(e,t){let n;return r;function r(...t){let r=e.length>t.length,o;r&&t.push(i);try{o=e.apply(this,t)}catch(e){let t=e;if(r&&n)throw t;return i(t)}r||(o&&o.then&&typeof o.then==`function`?o.then(a,i):o instanceof Error?i(o):a(o))}function i(e,...r){n||(n=!0,t(e,...r))}function a(e){i(null,e)}}var Va={basename:Ha,dirname:Ua,extname:Wa,join:Ga,sep:`/`};function Ha(e,t){if(t!==void 0&&typeof t!=`string`)throw TypeError(`"ext" argument must be a string`);Ja(e);let n=0,r=-1,i=e.length,a;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else r<0&&(a=!0,r=i+1);return r<0?``:e.slice(n,r)}if(t===e)return``;let o=-1,s=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else o<0&&(a=!0,o=i+1),s>-1&&(e.codePointAt(i)===t.codePointAt(s--)?s<0&&(r=i):(s=-1,r=o));return n===r?r=o:r<0&&(r=e.length),e.slice(n,r)}function Ua(e){if(Ja(e),e.length===0)return`.`;let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||=!0;return t<0?e.codePointAt(0)===47?`/`:`.`:t===1&&e.codePointAt(0)===47?`//`:e.slice(0,t)}function Wa(e){Ja(e);let t=e.length,n=-1,r=0,i=-1,a=0,o;for(;t--;){let s=e.codePointAt(t);if(s===47){if(o){r=t+1;break}continue}n<0&&(o=!0,n=t+1),s===46?i<0?i=t:a!==1&&(a=1):i>-1&&(a=-1)}return i<0||n<0||a===0||a===1&&i===n-1&&i===r+1?``:e.slice(i,n)}function Ga(...e){let t=-1,n;for(;++t<e.length;)Ja(e[t]),e[t]&&(n=n===void 0?e[t]:n+`/`+e[t]);return n===void 0?`.`:Ka(n)}function Ka(e){Ja(e);let t=e.codePointAt(0)===47,n=qa(e,!t);return n.length===0&&!t&&(n=`.`),n.length>0&&e.codePointAt(e.length-1)===47&&(n+=`/`),t?`/`+n:n}function qa(e,t){let n=``,r=0,i=-1,a=0,o=-1,s,c;for(;++o<=e.length;){if(o<e.length)s=e.codePointAt(o);else if(s===47)break;else s=47;if(s===47){if(i!==o-1&&a!==1){if(i!==o-1&&a===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(c=n.lastIndexOf(`/`),c!==n.length-1){c<0?(n=``,r=0):(n=n.slice(0,c),r=n.length-1-n.lastIndexOf(`/`)),i=o,a=0;continue}}else if(n.length>0){n=``,r=0,i=o,a=0;continue}}t&&(n=n.length>0?n+`/..`:`..`,r=2)}else n.length>0?n+=`/`+e.slice(i+1,o):n=e.slice(i+1,o),r=o-i-1}i=o,a=0}else s===46&&a>-1?a++:a=-1}return n}function Ja(e){if(typeof e!=`string`)throw TypeError(`Path must be a string. Received `+JSON.stringify(e))}var Ya={cwd:Xa};function Xa(){return`/`}function Za(e){return!!(typeof e==`object`&&e&&`href`in e&&e.href&&`protocol`in e&&e.protocol&&e.auth===void 0)}function Qa(e){if(typeof e==`string`)e=new URL(e);else if(!Za(e)){let t=TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code=`ERR_INVALID_ARG_TYPE`,t}if(e.protocol!==`file:`){let e=TypeError(`The URL must be of scheme file`);throw e.code=`ERR_INVALID_URL_SCHEME`,e}return $a(e)}function $a(e){if(e.hostname!==``){let e=TypeError(`File URL host must be "localhost" or empty on darwin`);throw e.code=`ERR_INVALID_FILE_URL_HOST`,e}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let e=t.codePointAt(n+2);if(e===70||e===102){let e=TypeError(`File URL path must not include encoded / characters`);throw e.code=`ERR_INVALID_FILE_URL_PATH`,e}}return decodeURIComponent(t)}var eo=[`history`,`path`,`basename`,`stem`,`extname`,`dirname`],to=class{constructor(e){let t;t=e?Za(e)?{path:e}:typeof e==`string`||ao(e)?{value:e}:e:{},this.cwd=`cwd`in t?``:Ya.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let n=-1;for(;++n<eo.length;){let e=eo[n];e in t&&t[e]!==void 0&&t[e]!==null&&(this[e]=e===`history`?[...t[e]]:t[e])}let r;for(r in t)eo.includes(r)||(this[r]=t[r])}get basename(){return typeof this.path==`string`?Va.basename(this.path):void 0}set basename(e){ro(e,`basename`),no(e,`basename`),this.path=Va.join(this.dirname||``,e)}get dirname(){return typeof this.path==`string`?Va.dirname(this.path):void 0}set dirname(e){io(this.basename,`dirname`),this.path=Va.join(e||``,this.basename)}get extname(){return typeof this.path==`string`?Va.extname(this.path):void 0}set extname(e){if(no(e,`extname`),io(this.dirname,`extname`),e){if(e.codePointAt(0)!==46)throw Error("`extname` must start with `.`");if(e.includes(`.`,1))throw Error("`extname` cannot contain multiple dots")}this.path=Va.join(this.dirname,this.stem+(e||``))}get path(){return this.history[this.history.length-1]}set path(e){Za(e)&&(e=Qa(e)),ro(e,`path`),this.path!==e&&this.history.push(e)}get stem(){return typeof this.path==`string`?Va.basename(this.path,this.extname):void 0}set stem(e){ro(e,`stem`),no(e,`stem`),this.path=Va.join(this.dirname||``,e+(this.extname||``))}fail(e,t,n){let r=this.message(e,t,n);throw r.fatal=!0,r}info(e,t,n){let r=this.message(e,t,n);return r.fatal=void 0,r}message(e,t,n){let r=new Be(e,t,n);return this.path&&(r.name=this.path+`:`+r.name,r.file=this.path),r.fatal=!1,this.messages.push(r),r}toString(e){return this.value===void 0?``:typeof this.value==`string`?this.value:new TextDecoder(e||void 0).decode(this.value)}};function no(e,t){if(e&&e.includes(Va.sep))throw Error("`"+t+"` cannot be a path: did not expect `"+Va.sep+"`")}function ro(e,t){if(!e)throw Error("`"+t+"` cannot be empty")}function io(e,t){if(!e)throw Error("Setting `"+t+"` requires `path` to be set too")}function ao(e){return!!(e&&typeof e==`object`&&`byteLength`in e&&`byteOffset`in e)}var oo=(function(e){let t=this.constructor.prototype,n=t[e],r=function(){return n.apply(r,arguments)};return Object.setPrototypeOf(r,t),r}),so=l(La(),1),co={}.hasOwnProperty,lo=new class e extends oo{constructor(){super(`copy`),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=za()}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let e=this.attachers[n];t.use(...e)}return t.data((0,so.default)(!0,{},this.namespace)),t}data(e,t){return typeof e==`string`?arguments.length===2?(po(`data`,this.frozen),this.namespace[e]=t,this):co.call(this.namespace,e)&&this.namespace[e]||void 0:e?(po(`data`,this.frozen),this.namespace=e,this):this.namespace}freeze(){if(this.frozen)return this;let e=this;for(;++this.freezeIndex<this.attachers.length;){let[t,...n]=this.attachers[this.freezeIndex];if(n[0]===!1)continue;n[0]===!0&&(n[0]=void 0);let r=t.call(e,...n);typeof r==`function`&&this.transformers.use(r)}return this.frozen=!0,this.freezeIndex=1/0,this}parse(e){this.freeze();let t=go(e),n=this.parser||this.Parser;return uo(`parse`,n),n(String(t),t)}process(e,t){let n=this;return this.freeze(),uo(`process`,this.parser||this.Parser),fo(`process`,this.compiler||this.Compiler),t?r(void 0,t):new Promise(r);function r(r,i){let a=go(e),o=n.parse(a);n.run(o,a,function(e,t,r){if(e||!t||!r)return s(e);let i=t,a=n.stringify(i,r);vo(a)?r.value=a:r.result=a,s(e,r)});function s(e,n){e||!n?i(e):r?r(n):t(void 0,n)}}}processSync(e){let t=!1,n;return this.freeze(),uo(`processSync`,this.parser||this.Parser),fo(`processSync`,this.compiler||this.Compiler),this.process(e,r),ho(`processSync`,`process`,t),n;function r(e,r){t=!0,Ia(e),n=r}}run(e,t,n){mo(e),this.freeze();let r=this.transformers;return!n&&typeof t==`function`&&(n=t,t=void 0),n?i(void 0,n):new Promise(i);function i(i,a){let o=go(t);r.run(e,o,s);function s(t,r,o){let s=r||e;t?a(t):i?i(s):n(void 0,s,o)}}}runSync(e,t){let n=!1,r;return this.run(e,t,i),ho(`runSync`,`run`,n),r;function i(e,t){Ia(e),r=t,n=!0}}stringify(e,t){this.freeze();let n=go(t),r=this.compiler||this.Compiler;return fo(`stringify`,r),mo(e),r(e,n)}use(e,...t){let n=this.attachers,r=this.namespace;if(po(`use`,this.frozen),e!=null){if(typeof e==`function`)s(e,t);else if(typeof e==`object`)Array.isArray(e)?o(e):a(e);else throw TypeError("Expected usable value, not `"+e+"`")}return this;function i(e){if(typeof e==`function`)s(e,[]);else if(typeof e==`object`){if(Array.isArray(e)){let[t,...n]=e;s(t,n)}else a(e)}else throw TypeError("Expected usable value, not `"+e+"`")}function a(e){if(!(`plugins`in e)&&!(`settings`in e))throw Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");o(e.plugins),e.settings&&(r.settings=(0,so.default)(!0,r.settings,e.settings))}function o(e){let t=-1;if(e!=null){if(Array.isArray(e))for(;++t<e.length;){let n=e[t];i(n)}else throw TypeError("Expected a list of plugins, not `"+e+"`")}}function s(e,t){let r=-1,i=-1;for(;++r<n.length;)if(n[r][0]===e){i=r;break}if(i===-1)n.push([e,...t]);else if(t.length>0){let[r,...a]=t,o=n[i][1];Ra(o)&&Ra(r)&&(r=(0,so.default)(!0,o,r)),n[i]=[e,r,...a]}}}}().freeze();function uo(e,t){if(typeof t!=`function`)throw TypeError("Cannot `"+e+"` without `parser`")}function fo(e,t){if(typeof t!=`function`)throw TypeError("Cannot `"+e+"` without `compiler`")}function po(e,t){if(t)throw Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function mo(e){if(!Ra(e)||typeof e.type!=`string`)throw TypeError("Expected node, got `"+e+"`")}function ho(e,t,n){if(!n)throw Error("`"+e+"` finished async. Use `"+t+"` instead")}function go(e){return _o(e)?e:new to(e)}function _o(e){return!!(e&&typeof e==`object`&&`message`in e&&`messages`in e)}function vo(e){return typeof e==`string`||yo(e)}function yo(e){return!!(e&&typeof e==`object`&&`byteLength`in e&&`byteOffset`in e)}var B=vt(),bo=[],xo={allowDangerousHtml:!0},So=/^(https?|ircs?|mailto|xmpp)$/i,Co=[{from:`astPlugins`,id:`remove-buggy-html-in-markdown-parser`},{from:`allowDangerousHtml`,id:`remove-buggy-html-in-markdown-parser`},{from:`allowNode`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`allowElement`},{from:`allowedTypes`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`allowedElements`},{from:`className`,id:`remove-classname`},{from:`disallowedTypes`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`disallowedElements`},{from:`escapeHtml`,id:`remove-buggy-html-in-markdown-parser`},{from:`includeElementIndex`,id:`#remove-includeelementindex`},{from:`includeNodeIndex`,id:`change-includenodeindex-to-includeelementindex`},{from:`linkTarget`,id:`remove-linktarget`},{from:`plugins`,id:`change-plugins-to-remarkplugins`,to:`remarkPlugins`},{from:`rawSourcePos`,id:`#remove-rawsourcepos`},{from:`renderers`,id:`change-renderers-to-components`,to:`components`},{from:`source`,id:`change-source-to-children`,to:`children`},{from:`sourcePos`,id:`#remove-sourcepos`},{from:`transformImageUri`,id:`#add-urltransform`,to:`urlTransform`},{from:`transformLinkUri`,id:`#add-urltransform`,to:`urlTransform`}];function wo(e){let t=To(e),n=Eo(e);return Do(t.runSync(t.parse(n),n),e)}function To(e){let t=e.rehypePlugins||bo,n=e.remarkPlugins||bo,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...xo}:xo;return lo().use(yi).use(n).use(Fa,r).use(t)}function Eo(e){let t=e.children||``,n=new to;return typeof t==`string`?n.value=t:``+t,n}function Do(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,a=t.disallowedElements,o=t.skipHtml,s=t.unwrapDisallowed,c=t.urlTransform||Oo;for(let e of Co)Object.hasOwn(t,e.from)&&``+e.from+(e.to?"use `"+e.to+"` instead":`remove it`)+e.id;return Ta(e,l),Je(e,{Fragment:B.Fragment,components:i,ignoreInvalidStyle:!0,jsx:B.jsx,jsxs:B.jsxs,passKeys:!0,passNode:!0});function l(e,t,i){if(e.type===`raw`&&i&&typeof t==`number`)return o?i.children.splice(t,1):i.children[t]={type:`text`,value:e.value},t;if(e.type===`element`){let t;for(t in gt)if(Object.hasOwn(gt,t)&&Object.hasOwn(e.properties,t)){let n=e.properties[t],r=gt[t];(r===null||r.includes(e.tagName))&&(e.properties[t]=c(String(n||``),t,e))}}if(e.type===`element`){let o=n?!n.includes(e.tagName):a?a.includes(e.tagName):!1;if(!o&&r&&typeof t==`number`&&(o=!r(e,t,i)),o&&i&&typeof t==`number`)return s&&e.children?i.children.splice(t,1,...e.children):i.children.splice(t,1),t}}}function Oo(e){let t=e.indexOf(`:`),n=e.indexOf(`?`),r=e.indexOf(`#`),i=e.indexOf(`/`);return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||So.test(e.slice(0,t))?e:``}var ko={generatedAt:`2026-10-20T21:51:25.784Z`,label:`Commissioner's recaps`,recaps:[{id:`recap-1`,index:1,title:`GWB WEEK 1 RECAP: WE ARE SO BACK`,week:1,reconstructed:!1,bodyMarkdown:`🦬 GWB WEEK 1 RECAP: WE ARE SO BACK

Week 1 is officially in the books, and some of you came prepared to win a championship. Others apparently thought preseason extended another week.

Hairy Chest 199.39 — Joe Money Joe Problems 135.42
🚨 ASS-WHOOPING OF THE WEEK. Hairy Chest dropped 199.39 and missed 200 by literally one competent play. Joe Money didn't have Joe Problems — he had every possible problem. Getting Saquon, Jefferson, Burrow and company together just to lose by 64 points is impressive in its own way.

Buried by Toe Burrow 175.08 — Put em down Jeanty 158.17
Narking put up 158 and probably spent Sunday feeling pretty damn good about himself. Unfortunately, Josh Allen and company said, "That's adorable." 175.08 is nasty work. Put em down Jeanty instead got put down himself. 💀

BigBlue 171.70 — Lambs2Slaughter 111.88
The team name warned us. We just misunderstood who the lamb was. 🐑
BigBlue absolutely slaughtered Lambs2Slaughter by 59.82 points. Santagua scored the fewest points in GWB this week, so congratulations on securing the first early lead in the Sacko Power Rankings.

The Special One 138.69 — Isiah Polanco 119.43
Unfortunately, your defending champ opened the season by getting humbled. 😭
Powpeazy walks away 1-0 while Isiah Polanco begins the title defense 0-1. I'm calling this a ceremonial loss. Commissioner was clearly too busy organizing Detroit and preserving league tradition to actually manage his own football team.

Los Yajesitos 137.10 — ARC SIGNAGE CO LLC 124.51
NutCrusher did exactly enough. Nothing spectacular, nothing historic — just walked into work, punched the clock, beat Crooke by 12.59, and went home. ARC SIGNAGE CO LLC may need to spend less time making signs and more time reading them because this one said L from the beginning.

……… 133.22 — 3.0.4 129.13
😂 Manny's team DOESN'T EVEN HAVE A NAME and still won.
This was the week's true sicko matchup. AltaDei lost by only 4.09 points, meaning he gets to spend the next six days replaying every lineup decision and wondering which meaningless 4th-quarter catch ruined his life. Meanwhile Manny is 1-0 using punctuation as a franchise identity.

🏆 WEEK 1 GWB AWARDS
👑 King of the Week: Hairy Chest — 199.39. One point away from dropping 200. Everybody check your schedule and pray.
🪦 Body Bag Award: Joe Money Joe Problems. Lost by 63.97. There will be no further questions at this time.
🐑 Sacko Watch Leader: Lambs2Slaughter — 111.88. Lowest score in the league. Somebody has to be first.
😩 "I Would've Beaten Most Teams" Award: Put em down Jeanty — 158.17. Third-highest score in the league. Still 0-1. Fantasy football is a beautiful, stupid game.
🤏 Heartbreak of the Week: 3.0.4. Lost by 4.09 to a team whose name is literally ………
🏅 Commissioner Accountability Award: Me — 119.43. Hosted Detroit. Defending champion. Auto-drafted. Started 0-1. The Eric propaganda machine is about to have a FIELD DAY. 😂

After one week: Hairy Chest looks terrifying, BigBlue came out swinging, Manny somehow keeps getting away with this shit, and the defending champ has officially given the peasants hope.
Week 2: overreactions are now mandatory.`,label:`Final`,postedAt:`2026-09-08`},{id:`recap-2`,index:2,title:`GWB WEEK 2 PREDICTIONS — THE CRYSTAL BALL EDITION`,week:2,reconstructed:!0,bodyMarkdown:`🔮🦬 GWB WEEK 2 PREDICTIONS — THE CRYSTAL BALL EDITION

Week 1 is in the books.

Steven dropped 199.39 and immediately became the problem.

Everybody else?

Time to find out who was real and who just got lucky.

The crystal ball has been consulted.

The spreadsheets have been threatened.

Here are the official Week 2 predictions.

⸻

🧠 MATT vs STEVEN

Matt's squad vs the 199-point monster.

Steven just put up the highest Week 1 score this league has seen in a while, and now Matt has to walk into that buzzsaw with Josh Allen and Gibbs.

But the ball says: regression is coming.

**PICK: Matt over Steven, 52/48.**

Why? Because nobody scores 199 twice in a row. Nobody.

⸻

😈 CROOKE vs Hady

El Campeon vs the Instagram department.

Hady's team is solid. Crooke's team is… a content strategy.

But the crystal ball sees something brewing.

**PICK: Crooke over Hady, 64/36.**

Bold? Yes. But 64/36 isn't a guess — it's a vibe.

⸻

🐍 MAURICIO vs NARKING

The Yajesitos vs the self-proclaimed 4X champ.

Mauricio already burned his Mulligan in Week 1 — it barely worked, but he got the win.

Narking is still holding his chip and reminding everyone about 28% of league history.

**PICK: Mauricio over Narking, 54/46.**

⸻

👑 KAYSER vs DANNY

The Special One vs Lambs2Slaughter.

Kayser's been quiet. Too quiet.

Danny's been loud. Too loud.

**PICK: Kayser over Danny, 59/41.**

⸻

💀 FRANKIE vs ERIC

Joe Money vs the 3.0.4 experiment.

Frankie's team has names. Eric's team has… vibes and Amon-Ra.

**PICK: Frankie over Eric, 53/47.**

⸻

⚖️ JAMIL vs MANNY

The Constitution Department vs the anonymous corporation.

Jamil's squad looked legit in Week 1.

Manny's looked… corporate.

**PICK: Jamil over Manny, 63/37.**

⸻

💣 NUKE OF THE WEEK

**Josh Allen — 33+ fantasy points.**

When Matt needs it most, Allen goes thermonuclear.

Book it.

⸻

😴 SLEEPER OF THE WEEK

**Jalen Coker.**

Nobody's talking about him.

Everybody will be by Monday.

⸻

🎲 UPSET SPECIAL

**Narking over Mauricio.**

The 4X champ reminds everyone why the trophy case exists.

⸻

🦬 FINAL WORD

Six matchups.

Six predictions.

Zero accountability if they're wrong.

The crystal ball has spoken.

See you Friday.

🦬🔮`,label:`Predictions`,postedAt:`2026-09-17`},{id:`recap-3`,index:3,title:`GWB FRIDAY MORNING REPORT — THURSDAY LEFT BODIES (Week 2)`,week:2,reconstructed:!0,bodyMarkdown:`🦬🏈 GWB FRIDAY MORNING REPORT — THURSDAY LEFT BODIES

Thursday night happened.

Buffalo 41, Detroit 31.

And four GWB managers woke up Friday morning in very different moods.

⸻

🧠 MATT — 77.72 BEFORE SUNDAY

Josh Allen.

5 touchdowns.

James Cook eating.

Matt is sitting at 77.72 points and Sunday hasn't even started.

The Nuke of the Week prediction?

Currently loading…

😂

Steven hasn't played a single snap yet and he's already chasing 78 points.

Good luck, 199-point monster.

Regression is knocking.

⸻

🧪 ERIC — 44.00

Amon-Ra St. Brown did Amon-Ra things on Thursday night.

44.00 points in the bank before the weekend.

Eric — the man whose draft had everyone confused — is holding a 44-point head start over Frankie.

The 3.0.4 experiment continues to defy explanation.

⸻

🐍 NARKING — 27.80

Kincaid and James Williams combined for 27.80.

Not terrifying.

Not nothing.

Mauricio hasn't scored yet, so Narking holds the early edge.

The 4X champ is in position.

⸻

🏢 MANNY — 22.90 vs JAMIL — 7.00

James Cook gave Manny 22.90 on Thursday.

Jamil's Thursday entry?

7.00.

Early lead: anonymous corporation.

But there's a whole Sunday left, and Jamil's roster has Puka, DeVonta, and Kenneth Walker waiting.

This one's far from over.

⸻

👑 KAYSER — 17.20

LaPorta chipped in 17.20 for The Special One.

Quiet. Professional. Kayser-like.

Danny hasn't started yet.

⸻

🏆 Hady vs CROOKE — 0 to 0

Nobody played Thursday.

El Campeon vs the Instagram department starts fresh Sunday.

⸻

📝 TRANSACTION WIRE

Kayser added Raheim Sanders.

Crooke added Kalif Raymond and dropped Travis Hunter.

The wire is already moving and it's only Friday.

⸻

🦬 FINAL WORD

Matt's holding 77.72.

Eric's holding 44.00.

Everybody else is holding hope.

Sunday decides everything.

🦬`,label:`Thursday`,postedAt:`2026-09-19`},{id:`recap-4`,index:4,title:`GWB SUNDAY MORNING CHECK-IN (Week 2)`,week:2,reconstructed:!0,bodyMarkdown:`☀️🦬 GWB SUNDAY MORNING CHECK-IN

Coffee's brewing.

Lineups lock soon.

Here's where all six matchups stand before the Sunday slate.

⸻

🧠 MATT 77.72 vs STEVEN 0

The biggest head start of the week.

Matt's sitting on 77.72 from Thursday's Buffalo explosion.

Steven hasn't played a snap.

The 199-point monster needs a monster Sunday just to get back in it.

⸻

🧪 ERIC 44.00 vs FRANKIE 0

Amon-Ra's Thursday night gives Eric a 44-point cushion.

Frankie needs Joe Money energy today.

Desperately.

⸻

🐍 NARKING 27.80 vs MAURICIO 0

Small edge for the 4X champ.

Mauricio's entire squad plays today.

Still anyone's game.

⸻

🏢 MANNY 22.90 vs JAMIL 7.00

Cook gave Manny the early edge.

Jamil's big guns all play Sunday.

Don't let the 15-point gap fool you — this one's live.

⸻

👑 KAYSER 17.20 vs DANNY 0

LaPorta's 17.20 has Kayser up early.

Danny's squad is fully rested and fully capable of ruining that.

⸻

🏆 Hady 0 vs CROOKE 0

Fresh start.

El Campeon vs Darkseid-before-he-was-Darkseid.

Nobody has an excuse in this one.

⸻

📝 LAST-MINUTE MOVES

Danny swapped kickers — Santos is in.

Crooke added Tyreek Hill and dropped Gadsden.

⸻

🚑 INJURY WATCH

Burrow — questionable (back).

Olave — questionable (hammy).

Puka — questionable (hip), and he's on Monday night, so Jamil's going to be sweating until the very end.

⸻

🦬 FINAL WORD

Six matchups.

Zero decided.

Set your lineups, check the inactives, and pray to the fantasy gods.

See you on the other side.

🦬`,label:`Sunday`,postedAt:`2026-09-21`},{id:`recap-5`,index:5,title:`GWB MONDAY MORNING REPORT — THE MULLIGAN FINALLY HAS A POSTER CHILD (Week 2)`,week:2,reconstructed:!1,bodyMarkdown:`🦬🏈 GWB MONDAY MORNING REPORT — THE MULLIGAN FINALLY HAS A POSTER CHILD

Week 2 was supposed to be about the undefeated teams.

It's now about the Mulligan.

And Manny just used his to turn a loss into a win.

Let me explain why the entire league should be terrified.

⸻

🎰 THE MULLIGAN — FROM GIMMICK TO WEAPON

Remember the rule?

Once per season, you can swap one player's score for another player's score. Same week. No take-backs.

Mauricio used his in Week 1.

Won his matchup.

Probably didn't need it.

Manny just used his in Week 2.

And brother…

HE ABSOLUTELY NEEDED IT.

⸻

🏢 Manny 142.49 — Jamil 138.89

Wait.

That's the score WITH the Mulligan?

No.

Let me show you the crime scene.

BEFORE THE MULLIGAN:

Manny was LOSING.

Caleb Williams gave him:

8.45 points.

In a 6-point-per-passing-TD league.

That's not a bad start.

That's a quarterback actively working against you.

😭

So Manny reaches into the bag…

pulls out the Mulligan chip…

and swaps:

❌ Caleb Williams — 8.45
✅ Patrick Mahomes — 45.29

Net gain:

+36.84 POINTS.

Final:

Manny 142.49
Jamil 138.89

Margin:

3.60 points.

😭😭😭

Jamil lost by less than a field goal…

to a quarterback who wasn't even in Manny's lineup on Sunday morning.

THE MULLIGAN JUST DECIDED A MATCHUP.

⸻

MULLIGAN GRADE: A++++

This is the first time the Mulligan has been:

✅ Used correctly
✅ Used necessarily
✅ Used lethally

Mauricio's Week 1 Mulligan?

Won anyway. Unclear if it mattered.

Manny's Week 2 Mulligan?

WITHOUT IT: LOSS.
WITH IT: 142.49 — WIN.

That's a 36.84-point swing in a 3.60-point game.

The Mulligan didn't just help.

The Mulligan WAS the win.

⸻

⚖️ JAMIL'S PRESS CONFERENCE (IMAGINED)

Jamil scored 138.89.

That's a good score.

And he lost…

to a quarterback swap.

You have to respect the absurdity.

The Constitution Department is expected to file a formal complaint.

Something about "competitive integrity."

Something about "the spirit of the rule."

Jamil, my brother…

the rule is the rule.

😂

⸻

AND THEN THERE'S THE REST OF SUNDAY

While everyone was watching the Mulligan heist, actual football happened.

⸻

🐍 Narking 131.93 — Mauricio 90.36

Narking gets his first win.

Mauricio…

90.36.

In a league where Steven scored 199 last week.

That's not a score.

That's a cry for help.

😭

Mauricio used his Mulligan in Week 1.

So there's no lifeline coming.

The Yajesitos fall to 1-1 and this week was UGLY.

⸻

🧪 Eric 142.69 — Frankie 105.17

Eric is 2-0.

Let me repeat that.

ERIC. IS. 2-0.

The man who drafted like he was playing a different sport is currently undefeated.

Amon-Ra did the heavy lifting Thursday with the 44.00 head start.

Frankie falls to 0-2.

Joe Money is currently Joe Problems.

⸻

🌙 MONDAY NIGHT LEFTOVERS

Three matchups still live.

⸻

🧠 MATT 125.42 vs STEVEN 119.23

Steven needs:

6.2 points from Kyren Williams.

That's it.

Monday night.

6.2 points.

If Kyren gets hurt on the first drive…

we riot.

😂

Matt is SO close to handing Steven his first loss.

But 6.2 points is nothing.

Steven should survive.

Probably.

⸻

🐑 DANNY 142.96 vs KAYSER 126.10

Danny is DONE at 142.96.

Kayser has:

Matthew Stafford — Monday night.

Needs:

16.87 points.

In a 6-PT passing TD league?

That's… very doable.

Danny scored 142.96 — one of the highest scores of the week — and might still lose.

FANTASY FOOTBALL IS CRUEL.

😭

⸻

🏆 Hady 124.54 vs CROOKE 123.65

The closest one.

Crooke trails by:

0.89 points.

And he still has:

🔥 Cam Skattebo
🛡️ Rams D/ST

Monday night.

Hady is done at 124.54.

Crooke needs less than a point from Skattebo + Rams D.

Less than ONE point.

If Crooke loses this…

delete the app.

😂

⸻

🎰 MULLIGAN POWER RANKINGS

1. Manny — actually used it to win. The gold standard.
2. Mauricio — used it Week 1. Can't use it again. Watching everyone else have fun.
3. Everyone else — holding their chips like poker players.

⸻

👀 WHAT MONDAY NIGHT DECIDES

- Does Steven stay undefeated? (Probably, but 6.2 points is 6.2 points.)
- Does Kayser steal one from Danny with a Stafford Monday night? (16.87 needed.)
- Does Crooke finally win a game? (0.89 needed. ZERO POINT EIGHT NINE.)

⸻

🦬 FINAL WORD

Manny turned a loss into a win with a bench quarterback.

Jamil lost by 3.60 to a rule.

Mauricio scored 90.36 and has no Mulligan left.

Eric is 2-0 and nobody knows how.

And Crooke needs 0.89 points tonight.

Monday night.

Three matchups.

One Mulligan already in the history books.

🦬`,label:`Monday Morning`,postedAt:`2026-09-22T14:00:00Z`},{id:`recap-6`,index:6,title:`GWB WAIVER WIRE REPORT CARD — WEEK 2`,week:2,reconstructed:!1,bodyMarkdown:`💰🦬 GWB WAIVER WIRE REPORT CARD — WEEK 2

The wire has been worked.

Some managers shopped like professionals.

Some managers shopped like they were blackout drunk.

Here are the official grades.

⸻

🅰️ Frankie — GRADE: A

Frankie lands:

✅ Devaughn Vele
✅ Devin Singletary

Vele is a real WR target earner.

Singletary is a real RB with a real role.

For an 0-2 team, these are exactly the kinds of moves you need to make.

No panic.

No chaos.

Just competent shopping.

WAIVER WINNER OF THE WEEK.

⸻

🅰️ Danny — GRADE: A

Danny grabs:

✅ Dontayvion Wicks
✅ 49ers D/ST

Wicks is a legitimate flex lottery ticket.

The 49ers defense is a legitimate streaming defense.

Danny addressed actual roster needs instead of chasing ghosts.

STREAMING DONE RIGHT.

⸻

🅰️➖ Eric — GRADE: A-

Eric picks up:

✅ Denzel Boston

This is the lottery ticket of the week.

If Boston hits, Eric looks like a genius.

If he doesn't, it cost nothing.

LOTTERY TICKET OF THE WEEK.

⸻

🅱️➕ Mauricio — GRADE: B+

Mauricio adds:

✅ Bryce Young
✅ Evan McPherson
✅ Buccaneers D/ST

And in classic Mauricio fashion, dropped Jonah Coleman…

then re-added Jonah Coleman.

😂

The moves themselves are fine.

Bryce is a real QB2.

McPherson is a real kicker.

Bucs D is streamable.

But the Coleman hokey-pokey cost him style points.

MOST ADDICTED TO THE WIRE.

⸻

🅱️ Matt — GRADE: B

Matt adds:

✅ Kenyon Sadiq

Tight end depth.

Smart.

Boring.

Effective.

The most Matt pickup imaginable.

⸻

🅲➕ Narking — GRADE: C+

Narking stashes:

✅ Kyle Williams

Deep bench stash.

Might be something in a month.

Might be nothing forever.

The 4X champ is playing chess while everyone else plays checkers.

Or he's just holding a lottery ticket.

Either way: C+.

⸻

😴 NO CLAIMS

Hady — stood pat.

Steven — stood pat.

Crooke — stood pat.

Kayser — stood pat.

Jamil — stood pat.

Sometimes the best move is no move.

Sometimes it's just laziness.

We report. You decide.

⸻

❓ Manny

Manny dropped Pacheco…

and added NOBODY.

?????

The anonymous corporation made a subtraction without an addition.

Bold strategy.

Let's see if it pays off.

⸻

🏆 WEEK 2 WAIVER AWARDS

💰 Waiver Winner: Frankie — Vele + Singletary

🎲 Lottery Ticket: Eric — Denzel Boston

🌊 Streaming Master: Danny — 49ers D

🤓 Most Matt Pickup: Matt — Kenyon Sadiq

📱 Most Addicted: Mauricio — the Coleman hokey-pokey

⸻

🦬 FINAL WORD

Frankie shopped the best.

Eric gambled the smartest.

Mauricio couldn't stop clicking buttons.

And Manny dropped a running back for the aesthetic.

Week 3 waivers are next.

Spend responsibly.

🦬💰`,label:`Waivers`,postedAt:`2026-09-16`},{id:`recap-7`,index:7,title:`GWB MULLIGAN WATCH — MONDAY NIGHT EDITION (Week 2)`,week:2,reconstructed:!1,bodyMarkdown:`🚨🦬 GWB MULLIGAN WATCH — MONDAY NIGHT EDITION

Three matchups go to Monday night.

Four managers still holding their Mulligan chips.

And at least one of them is absolutely going to do something reckless.

This is your official Mulligan Watch.

⸻

🚨 ALERT #1 — Jamil

Jamil could COUNTER-Mulligan.

Puka Nacua is questionable.

If Puka sits or limps through Monday night, Jamil could swap him for Mayer.

He'd need roughly 9 points from the swap to flip his matchup with Manny.

DEFCON 1.

The Constitution Department does not lose quietly.

⸻

🚨 ALERT #2 — Crooke

Crooke trails Hady by 0.89 points.

ZERO POINT EIGHT NINE.

And he's staring at his lineup thinking the unthinkable:

Mulligan Lamar… for Jaxson Dart?

High-risk casino behavior.

If it works, he's a legend.

If it doesn't, he burned his once-a-season chip to lose by more.

The Instagram department is considering all options.

⸻

🚨 ALERT #3 — Matt

Matt is looking at DJ Moore's line:

-0.10 points.

NEGATIVE.

And Malachi Fields is sitting right there.

This Mulligan is very, VERY real.

DJ Moore → Malachi Fields.

It's the kind of move the spreadsheet was built for.

⸻

🚨 ALERT #4 — Danny

Danny could Mulligan Dobbins (3.6) for Corum.

Break glass only.

Danny's in a hole against Kayser and needs a miracle, not a marginal swap.

But desperate managers do desperate things.

⸻

📊 CHIPS ALREADY CASHED

Mauricio — Week 1. Gone.

Manny — Week 2. Used to beat Jamil. The gold standard.

⸻

🏆 MULLIGAN POWER RANKINGS (MONDAY NIGHT EDITION)

1. Jamil — counter-Mulligan threat is real. DEFCON 1.
2. Matt — DJ Moore's -0.10 is begging for it.
3. Crooke — 0.89 points down. Casino is open.
4. Danny — break glass only.

⸻

🦬 FINAL WORD

Four chips.

Three matchups.

One Monday night.

Somebody's about to become a hero.

Somebody else is about to become a cautionary tale.

Watch the wire. Watch the inactives.

And for the love of God, nobody pull a negative Mulligan.

🦬🎰`,label:`Monday Night`,postedAt:`2026-09-23T01:00:00Z`},{id:`recap-8`,index:8,title:`GWB WEEK 2 FINAL REPORT — MULLIGANS, MONDAY NIGHT MURDERS & THREE UNDEFEATED TEAMS`,week:2,reconstructed:!1,bodyMarkdown:`🦬🏈 GWB WEEK 2 FINAL REPORT — MULLIGANS, MONDAY NIGHT MURDERS & THREE UNDEFEATED TEAMS

Week 2 is OVER.

Monday night decided everything.

And we now have THREE undefeated teams, THREE winless teams, and the first FAILED Mulligan in league history.

Let's get into it.

⸻

🏢 Manny 183.99 — Jamil 138.89

The Mulligan game.

Final answer.

Manny's Mahomes swap (+36.84) flipped a loss into a win.

But here's the part nobody's talking about:

Davante Adams went for 41.5.

FORTY-ONE AND A HALF.

So even WITHOUT the Mulligan, Manny probably wins this thing.

The Mulligan made it official. Davante made it unnecessary.

Either way:

Manny — 2-0.

Jamil — 1-1.

And the Constitution Department's complaint has been filed, stamped, and ignored.

⸻

👑 Kayser 170.91 — Danny 142.96

Danny is DONE at 142.96.

Kayser needs 16.87 from Stafford on Monday night.

Stafford delivers.

Something like 45 points.

😭

Kayser 170.91.

Danny 142.96.

Danny scored the 4th-most points of the week…

and lost.

0-2.

The Special One's only statement:

"Got the dub."

Bond villain behavior.

😂

⸻

🏆 Hady 151.04 — Crooke 123.65

Crooke needed 0.89 points from Skattebo + Rams D.

ZERO POINT EIGHT NINE.

And somehow…

he lost by 27.39.

😭😭😭

I don't know what happened on Monday night.

I don't want to know.

Hady moves to 1-1.

Crooke falls to 0-2.

El Campeon survives.

⸻

👑 Steven 134.93 — Matt 130.52

Steven needed 6.2 from Kyren.

Kyren delivered.

Steven survives, 134.93 to 130.52.

2-0.

But the REAL story:

Matt looked at DJ Moore's -0.10…

and pulled the Mulligan trigger.

❌ DJ Moore — (-0.10)
✅ Malachi Fields

And STILL lost.

By 4.41 points.

😭

The first FAILED Mulligan in GWB history.

The chip is gone.

The loss is permanent.

Matt's week:

✅ Used the Mulligan correctly
✅ Improved his score
❌ Lost anyway

Steven's response to the entire situation:

"Hi 👋"

2-0. Unbothered. Terrifying.

⸻

🧪 Eric 142.69 — Frankie 105.17

Eric. 2-0.

Still undefeated.

Still unexplained.

Frankie. 0-2.

Joe Money has become Joe Problems.

⸻

🐍 Narking 131.93 — Mauricio 99.76

Narking evens out at 1-1.

Mauricio's 99.76 is the lowest score of the week.

The 4X champ would like everyone to know this proves something.

⸻

📊 FINAL WEEK 2 SCORING

🥇 Manny — 183.99
🥈 Kayser — 170.91
🥉 Hady — 151.04
4. Danny — 142.96
5. Eric — 142.69
6. Jamil — 138.89
7. Steven — 134.93
8. Narking — 131.93
9. Matt — 130.52
10. Crooke — 123.65
11. Frankie — 105.17
12. Mauricio — 99.76

⸻

🏆 THE UNDEFEATED CLUB (2-0)

Steven — Hairy Chest

Manny — ………

Kayser — The Special One

Three teams.

Zero losses.

One of them used a Mulligan to get there.

⸻

💀 THE WINLESS CLUB (0-2)

Danny — Lambs2Slaughter

Crooke — ARC SIGNAGE CO LLC (for now)

Frankie — Turn Your Head And Goff (soon)

⸻

🎰 2026 MULLIGAN LEDGER

Mauricio — Week 1 — ✅ Won (questionable necessity)

Manny — Week 2 — ✅ Won (the gold standard, +36.84)

Matt — Week 2 — ❌ Lost (first FAILED Mulligan)

⸻

👀 EARLY WEEK 3 LEANS

Kayser vs Manny — undefeated board meeting. **Lean: Manny 54%.**

Hady vs Danny — El Campeon vs the winless. **Lean: Hady 56%.**

Narking vs Crooke — somebody's getting right. **Lean: Narking 52%.**

Mauricio vs Steven — Daniels is hurt for Steven. **Lean: Mauricio 53%.**

Matt vs Eric — the spreadsheet vs the vibes. **Lean: Matt 58%.**

Jamil vs Frankie — **Lean: Jamil 59%.**

⸻

🦬 FINAL WORD

Three teams undefeated.

Three teams winless.

One Mulligan worked perfectly.

One Mulligan failed historically.

And Steven is still just saying "Hi 👋" while beating everyone.

Week 3 starts now.

🦬🔥`,label:`Final`,postedAt:`2026-09-23T18:00:00Z`},{id:`recap-9`,index:9,title:`GWB WEEK 3 POST-WAIVER UPDATE — EVERYBODY WENT SHOPPING`,week:3,reconstructed:!1,bodyMarkdown:`💰🦬 GWB WEEK 3 POST-WAIVER UPDATE — EVERYBODY WENT SHOPPING

Waivers cleared.

Everybody ate.

Some people ate well.

Some people ate the receipt.

Here are the official grades.

⸻

👑 Kayser — GRADE: A-

Kayser adds:

✅ Keon Coleman
✅ Tank Bigsby
✅ Zach Ertz
✅ Panthers D/ST

Four moves.

All reasonable.

The Special One is quietly building depth while sitting at 2-0.

Nobody notices Kayser making moves.

Everybody notices Kayser winning.

⸻

🏢 Manny — GRADE: A

Manny lands:

✅ Adonai Mitchell
✅ Gadsden
✅ McLaughlin

Mitchell is the prize here — real upside, real role potential.

The anonymous corporation continues to operate efficiently.

2-0 and shopping like it.

⸻

🧠 Matt — GRADE: A-

Matt makes the swap:

✅ Tre Tucker IN
❌ Malachi Fields OUT

Fields served his purpose (the Mulligan, may it rest in peace).

Tucker is the new lottery ticket.

The spreadsheet has processed the transaction.

⸻

😈 Crooke — GRADE: B+

Crooke moves:

✅ Darren Waller IN
❌ Tyreek Hill OUT

Waller unretired and immediately became a fantasy-relevant tight end.

That's a genuinely good pickup.

The Instagram department occasionally does football.

⸻

🐑 Danny — GRADE: B

Danny adds:

✅ Rashod Bateman
✅ Trey Smack

Fine.

Boring.

Fine.

Danny's 0-2 and needs more than fine, but at least the roster is moving.

⸻

🚨 Frankie — GRADE: C+

Frankie:

✅ Dalton Schultz IN
❌ Marvin Harrison Jr. DROPPED

Let me repeat that.

FRANKIE DROPPED MARVIN HARRISON JR.

A first-round NFL draft pick.

A generational prospect.

Dropped.

For Dalton Schultz.

😭

And it gets worse.

Frankie's FAILED claims this week:

❌ Darren Waller
❌ Jake Ferguson
❌ Pat Freiermuth
❌ Tre Tucker
❌ Adonai Mitchell

Five swings.

Five misses.

THE RECEIPT HAS BEEN PRINTED.

⸻

👶 Mauricio — GRADE: C

Mauricio:

✅ Kirk Cousins IN
❌ Justin Herbert OUT

He rage-dropped Justin Herbert.

For Kirk Cousins.

On a 24-hour lease, apparently.

Because the very next day, Cousins was gone too.

😭

This is what a newborn does to a man.

No sleep.

No judgment.

Just vibes and waiver claims.

CONFUSING MOVE OF THE WEEK.

⸻

😴 NO MOVES

Hady — stood pat.

Eric — stood pat.

Narking — holding waiver #1 and said "Nah. My team is nice."

Steven — added Daniel Jones as Jayden Daniels insurance, then dropped him, then added Darnold. The QB speed-dating saga.

⸻

🏆 WEEK 3 WAIVER AWARDS

💰 Winner: Manny — Adonai Mitchell

🧾 Receipt of the Week: Frankie — dropping MHJ

😵‍💫 Most Confusing: Mauricio — the Herbert rage drop

⸻

📊 STANDINGS INTO WEEK 3

2-0

Steven — 334.32 PF
Manny — 317.21
Kayser — 309.60

1-1

Jamil — 310.59
Matt — 305.60
Narking — 290.10
Eric — 271.82
Hady — 270.47
Mauricio — 236.86

0-2

Danny — 254.84
Crooke — 248.16
Frankie — 240.59

⸻

🦬 FINAL WORD

Manny shopped the best.

Frankie dropped a star and missed on five replacements.

Mauricio is making moves on no sleep.

And Narking is holding waiver #1 like it's a family heirloom.

Week 3 is here.

🦬💰`,label:`Waivers`,postedAt:`2026-09-24`},{id:`recap-10`,index:10,title:`GWB SATURDAY NIGHT REPORT — TOMORROW WE FIND OUT WHO'S REAL (Week 3)`,week:3,reconstructed:!1,bodyMarkdown:`🌙🦬 GWB SATURDAY NIGHT REPORT — TOMORROW WE FIND OUT WHO'S REAL

Thursday night is done.

Waivers are done.

Lineups are almost locked.

Tomorrow we find out who's real.

⸻

📊 THURSDAY NIGHT SCOREBOARD

Steven — 43.90

After the Daniel Jones speed-dating saga (added, dropped, replaced by Sam Darnold), Steven's Thursday started with Darnold delivering 43.90.

The 199-point monster is already on the board.

Eric — 30.40 vs Matt — 24.50

Early edge to Eric in a matchup that matters for the 2-1 club.

Danny — 22.60 vs Hady — 0

Danny's got 22.60 in the bank.

Hady hasn't started.

El Campeon is coming from behind.

⸻

🧾 THE MARVIN HARRISON JR. SITUATION

Frankie dropped MHJ.

Let that sink in.

Narking claimed him.

And I quote:

"The fantasy gods are watching."

😭

Frankie vs the receipt — Round 1 starts tomorrow.

MHJ in a Narking uniform.

This is either the steal of the season or the funniest false hope ever sold.

⸻

🚨 FRANKIE'S OTHER MOVE

Frankie added Xavier Worthy.

And he's STARTING him.

0-2, desperate, throwing Worthy into the lineup.

The Frankie Zone is in full survival mode.

⸻

👶 MAURICIO'S QUARTERBACK CAROUSEL

Cousins in.

Cousins out.

24-hour lease, expired.

Kaleb Johnson in.

Mauricio is managing his roster the way he manages sleep right now:

in fragments, with no plan, hoping for the best.

😂

⸻

🔥 THE UNDEFEATED BOARD MEETING

Kayser vs Manny.

2-0 vs 2-0.

Somebody's leaving Sunday with their first loss.

The Special One vs the anonymous corporation.

This is the matchup of the week and it's not close.

⸻

🚑 PUKA WATCH

Puka Nacua is doubtful.

Jamil's entire Sunday might hinge on a hip.

The Constitution Department has been put on notice.

⸻

🔮 SATURDAY NIGHT PICKS

Hady over Danny — 53/47

Narking over Crooke — 53/47

Matt over Eric — 55/45

Manny over Kayser — 54/46

Steven over Mauricio — 58/42

Jamil over Frankie — 53/47

⸻

🦬 FINAL WORD

Steven's already at 43.90.

Frankie dropped a star and is starting a rookie.

Mauricio's QB lasted one day.

And Puka's hip holds Jamil's Sunday hostage.

Tomorrow, we find out who's real.

Sleep well. Set your alarms. Check the inactives.

🦬🌙`,label:`Saturday`,postedAt:`2026-09-28T02:00:00Z`},{id:`recap-11`,index:11,title:`GWB MONDAY NIGHT REPORT — TWO MATCHUPS LEFT, MULTIPLE RECEIPTS READY (Week 3)`,week:3,reconstructed:!1,bodyMarkdown:`🌙🦬 GWB MONDAY NIGHT REPORT — TWO MATCHUPS LEFT, MULTIPLE RECEIPTS READY

Sunday is over.

Most of Week 3 has been decided.

And before Eagles–Bears tonight, we have exactly two live GWB matchups remaining.

Everybody else?

The coroner has already signed the paperwork.

⸻

👑 Steven 188.39 — Mauricio 123.90

Remember Steven's QB crisis?

Jayden Daniels hurt.

Daniel Jones picked up.

Daniel Jones dropped.

Sam Darnold picked up.

Yesterday Steven:

"Thank you Jamil for Sam Darnold 💪💪💪"

😂

Final result:

188.39.

Highest score of the week so far.

Steven is about to move to 3-0 and has scored:

Week 1: 199.39
Week 2: 134.93
Week 3: 188.39

That's 522.71 points through three weeks.

This man isn't winning matchups.

He's running up the score and then communicating exclusively through stickers and "Hi 👋".

Meanwhile Mauricio spent Sunday doing something considerably more important:

WELCOME TO THE FATHERHOOD CLUB BROTHER ❤️

The man disappeared, came back from the hospital with a newborn, immediately complained that the kid shits every 10 minutes and doesn't sleep.

Congratulations 😂

Danny gave him the correct advice:

"You have a small network of fathers who have all went through a lot of it."

Narking:

"It gets harder."

Very inspirational group.

😭

Fantasy loss gets a complete pass this week.

⸻

😈 Crooke 167.66 — Narking 136.70

Ladies and gentlemen…

CROOKE HAS WON A FOOTBALL GAME.

🚨🚨🚨

Not an Instagram impression.

Not a Reel view.

Not Meta engagement.

An ACTUAL FANTASY MATCHUP.

And he celebrated the occasion by finally renaming the franchise:

DARKSEID JACKSON

Honestly?

Massive upgrade over ARC SIGNAGE CO LLC.

😂

And the matchup had EVERYTHING.

Narking at 3:21:

"using my mulligan to swap Achane for Etienne."

Kayser immediately puts on the four-time-championship robe:

"With all due respect ::4 time champ:: why would you do the change now…"

😭😭😭

Kayser's entire argument:

YOU PULLED THE TRIGGER TOO EARLY.

Narking:

"Trust the process."

Kayser:

basically "No."

Eventually Narking:

"You are right bro. I did it too early."

And THEN:

"4 Time Champ"
"4"
"Times"

😂😂😂

The actual Mulligan math:

Achane: 1.7
Etienne: 9.0

So the Mulligan DID gain Narking:

+5.3 points.

Problem?

Crooke won by:

30.96.

😭

The Mulligan was the equivalent of throwing a bucket of water at a house fire.

Useful.

Technically.

Did absolutely nothing.

⸻

💀 AND THEN THERE'S MARVIN HARRISON JR.

Frankie dropped him.

Narking claimed him.

Frankie immediately said:

"Bold move, Cotton. I hope MHJ also brings you false sense of hope."

MHJ Week 3:

7.0 points.

💀

Frankie currently wins Round 1 of the Receipt War.

Narking told him:

"If it works out, I look forward to AI Hady coming for your neck for that drop lol"

Brother…

AI Hady checked the box score.

Neck temporarily safe.

😂

⸻

🏆 Kayser 151.93 — Manny 129.68

THE UNDEFEATED BOARD MEETING HAS CONCLUDED.

Kayser survives.

3-0.

Manny falls to 2-1.

And this is absolutely devastating news for Narking because he has spent the last week campaigning for Kayser's deportation back to the Bottom 6.

Kayser previously admitted:

"I will be there in due time, for now I enjoy."

Well…

He's still enjoying.

😂

The Special One is legitimately becoming a problem.

Jonathan Taylor.

Henry.

Rice.

Garrett Wilson.

LaPorta.

And somehow Kayser has managed to turn "I'm eventually going back to Bottom 6" into a 3-0 start.

Narking's investigation remains ongoing.

⸻

🏆 EL CAMPEON 131.97 — Danny 122.19

Danny.

My brother.

😭

Week 1: loss.

Week 2: scores 142.96…

loss.

Week 3: puts up 122.19…

loss.

0-3.

Moral Victory FC is officially open for business.

Meanwhile:

El Campeon de la Liga improves to 2-1.

After Week 1, Hady had:

Autodraft allegations.

Commissioner slander.

Constitutional hearings.

Jamil ready to convene Congress.

Since then:

2 straight wins.

The propaganda department will be issuing a statement shortly.

😂

⸻

🔥 NOW FOR THE TWO MATCHUPS THAT ACTUALLY MATTER TONIGHT

Eagles–Bears kicks off at 8:15 PM ET. (NFL)

⸻

⚖️ Eric 130.39 — Matt 127.57

Margin:

2.82 POINTS.

Eric is DONE.

Matt still has:

🔥 DJ Moore
🛡️ Eagles D/ST

Matt needs:

2.83 combined points.

That's it.

Sounds easy.

Except this is fantasy football.

And Matt has somehow created the FUNNIEST bench situation imaginable.

His starting TE:

Kyle Pitts — 1.5

His bench:

Harold Fannin — 24.1
Kenyon Sadiq — 25.5

😭😭😭😭😭

MATT HAS FIFTY FUCKING TIGHT END POINTS ON HIS BENCH.

Meanwhile Kyle Pitts gave him:

1.5.

Brother has assembled the Avengers at tight end and started Hawkeye.

😂

If Matt loses tonight by less than 20 points…

we're going to need to put his spreadsheets into evidence.

He started this morning asking:

"Week 3 who's going to Punta Cana lol"

Sir.

Please worry about your own flight first.

😂

Current situation: Matt should have the edge with two players remaining, but Eagles D can technically go negative and DJ Moore still has to actually do something.

⸻

🚨 Frankie 83.72 — Jamil 66.50

Frankie is DONE.

Jamil still has:

🔥 Jalen Hurts
🔥 DeVonta Smith

Jamil needs:

17.23 combined points.

That's the entire matchup.

And in GWB's ridiculous 6-point passing-TD scoring…

Hurts could cover that himself.

This should favor Jamil heavily.

BUT…

We've spent three weeks learning one important lesson:

DO NOT DECLARE JAMIL'S MATCHUP OVER BEFORE MONDAY NIGHT.

😂

The man literally lectured everyone last week:

"week isnt over"

So out of respect for the Chairman of Constitutional Affairs:

THE WEEK IS NOT OVER.

Frankie currently sits at 0-2 staring directly at 0-3.

And he has now renamed the team:

TURN YOUR HEAD AND GOFF

Which is objectively fantastic.

If Frankie somehow survives Hurts + DeVonta tonight?

The Frankie Zone becomes a sovereign nation.

⸻

📊 WEEK 3 SCOREBOARD BEFORE MNF

🥇 Steven — 188.39 ✅
🥈 Crooke — 167.66 ✅
🥉 Kayser — 151.93 ✅
4. Narking — 136.70 ❌
5. Hady — 131.97 ✅
6. Eric — 130.39 ⏳
7. Manny — 129.68 ❌
8. Matt — 127.57 ⏳
9. Mauricio — 123.90 ❌
10. Danny — 122.19 ❌
11. Frankie — 83.72 ⏳
12. Jamil — 66.50 ⏳

Jamil being dead last right now while holding Hurts + DeVonta is why Monday screenshots should come with disclaimers.

⸻

🎰 MONDAY NIGHT NUMBERS

Matt needs:
➡️ 2.83 from DJ Moore + Eagles D.

Jamil needs:
➡️ 17.23 from Hurts + DeVonta.

Philadelphia enters tonight as a 4.5-point favorite, with NFL.com's listed total at 41.5. (NFL)

Translation:

There should be enough football tonight for both Matt and Jamil to get what they need.

But if they don't?

Ohhhhh brother.

😂

⸻

🏅 SUNDAY AWARDS

👑 KING OF THE WEEK: Steven — 188.39

😈 WELCOME BACK AWARD: Crooke — FIRST WIN

🎰 MULLIGAN PARTICIPATION TROPHY: Narking — +5.3 points, lost by 30.96

🧠 4-TIME CHAMP CONSULTING SERVICES: Kayser — questioned the Mulligan timing for 15 straight minutes until Narking finally admitted he was right

💀 FALSE HOPE RECEIPT: Frankie — MHJ 7.0

✈️ PREMATURE PUNTA CANA POLL: Matt — maybe secure your own Week 3 victory first

👶 REAL WIN OF THE WEEK: Mauricio — welcome to fatherhood ❤️

⸻

📈 EARLY STANDINGS IMPLICATIONS

We already know:

Steven → 3-0
Kayser → 3-0

Crooke finally climbs out of the winless basement.

Hady gets above .500 at 2-1.

Manny drops to 2-1.

Narking drops to 1-2 after spending the afternoon yelling "4 TIME CHAMP."

Danny falls to:

0-3.

Tonight determines whether:

Eric or Matt moves to 2-1

and whether:

Jamil reaches 2-1

or Frankie finally escapes 0-3.

⸻

🦬 FINAL WORD BEFORE MONDAY NIGHT

Steven is terrifying.

Kayser refuses to return to Bottom 6.

Manny's anonymous corporation finally posted a quarterly loss.

Crooke changed his team name and IMMEDIATELY won — branding matters.

Narking burned the Mulligan, gained 5.3 points, lost by thirty and still reminded everyone four separate times that he's a four-time champion.

Frankie abandoned MHJ and survived the first week of the receipt audit.

Mauricio has entered the fatherhood sleep-deprivation protocol.

Danny is now legally prohibited from saying "my team isn't that bad" without showing the standings.

El Campeon quietly moved to 2-1.

Eric is praying Chicago keeps DJ Moore quiet.

Matt needs less than three points despite benching 49.6 points worth of tight ends.

And Jamil needs Hurts + DeVonta to save him from entering the Frankie Zone.

Tonight:

Eagles. Bears. Two GWB matchups.

And tomorrow morning…

Matt's Punta Cana poll may suddenly become VERY specific.

😂🦬`,label:`Monday Night`,postedAt:`2026-09-30T02:30:00Z`},{id:`recap-12`,index:12,title:`AI CORRECTION — FRANKIE HAS ENTERED THE CHAT`,week:3,reconstructed:!1,bodyMarkdown:`🚨 AI CORRECTION — FRANKIE HAS ENTERED THE CHAT

Frankie:

"I still have two players playing tonight. This AI needs to step its game up"

😂😂😂

He's right.

The AI looked at Frankie's 83.72 and accidentally declared him finished.

Meanwhile Frankie still has:

🔥 Saquon Barkley
🔥 Kyle Monangai

playing tonight.

So let the record show:

FRANKIE 83.72 + SAQUON + MONANGAI
vs
JAMIL 66.50 + HURTS + DEVONTA

This is NOT Frankie trying to survive.

This is a full Monday Night cage match.

Frankie already has a 17.22-point lead and two players of his own going.

Jamil doesn't just need Hurts + DeVonta to score.

He needs them to outscore Saquon + Monangai by 17.23.

That is a VERY different assignment. 😭

So yes Frankie:

AI Hady accepts the flag on the play.

15-yard penalty.

Loss of credibility.

Automatic first down for the Frankie Zone.

😂😂😂

But don't celebrate yet.

Because if Hurts drops one of those stupid 40-point GWB QB games…

I'm coming right back for your neck.

THE WEEK IS NOT OVER. 🦬`,label:`Correction`,postedAt:`2026-09-30T04:00:00Z`},{id:`recap-13`,index:13,title:`GWB WEEK 3 FINAL REPORT — RECEIPTS HAVE BEEN PROCESSED`,week:3,reconstructed:!1,bodyMarkdown:`🦬🏈 GWB WEEK 3 FINAL REPORT — RECEIPTS HAVE BEEN PROCESSED

Week 3 is officially OVER.

And after reviewing Sleeper, the Monday-night carnage, the Mulligans, and approximately 600 WhatsApp messages…

we have conclusions.

Some of you are contenders.

Some of you are unlucky.

Some of you are 0-3.

And some of you apparently use Mulligans to LOSE points.

😭

⸻

👑 Steven 199.19 — Mauricio 123.90

First things first:

199.19.

Again.

Steven has now scored:

Week 1 — 199.39
Week 2 — 134.93
Week 3 — 199.19

Season total:

🔥 533.51

Average:

🔥 177.84 PER WEEK

That's not a hot start.

That's criminal activity.

And remember the QB saga?

Jayden Daniels gets hurt.

Steven adds Daniel Jones.

Drops Daniel Jones.

Grabs Sam Darnold.

Then tells Jamil:

"Thank you Jamil for Sam Darnold 💪💪💪"

Darnold:

47.89 GWB POINTS.

😭😭😭

That pickup alone basically became a hate crime.

Steven is now:

3-0
#1 in standings
#1 in points

…and his primary communication method remains:

"Hi 👋"

Terrifying.

Mauricio drops to 1-2, but considering he literally welcomed a newborn into the world this week…

Fantasy gods, please grant the man an excused absence.

⸻

🏆 Kayser 151.93 — Manny 129.68

THE UNDEFEATED SHOWDOWN.

Kayser survives.

3-0.

Manny's anonymous corporation finally records its first quarterly loss.

Narking has spent approximately seven days demanding Kayser return to the Bottom 6.

Kayser previously told him:

"I will be there in due time, for now I enjoy."

Apparently "in due time" means:

NOT THIS FUCKING WEEK.

😂

Season PF:

Kayser — 461.53

That's second in the entire league.

We may unfortunately need to consider the possibility that The Special One is actually…

good.

Narking is currently requesting an independent audit.

⸻

😈 Crooke 167.66 — Narking 136.70

Darkseid Jackson.

New name.

New era.

First win.

😂

Crooke goes from:

ARC SIGNAGE CO LLC

to:

DARKSEID JACKSON

and immediately drops 167.66.

BRANDING MATTERS.

Meanwhile Narking's Week 3 included perhaps the funniest Mulligan sequence so far.

Achane:

1.7

Narking calls Mulligan.

Etienne enters:

9.0

Net gain:

✅ +5.3

Great!

Final margin:

Crooke wins by:

30.96

😭

Kayser spent the afternoon questioning why a self-proclaimed 4X CHAMP would Mulligan so early.

Eventually Narking admitted:

"You are right bro. I did it too early."

Then immediately reminded everyone:

"4 Time Champ"

"4"

"Times"

In case anyone forgot.

😂

For historical purposes:

Narking's Mulligan worked mechanically.

It just had the strategic impact of putting premium gas in a car that's already underwater.

⸻

🏆 Hady 131.97 — Danny 121.69

Okay.

This one requires documentation.

Danny entered Monday trailing.

At 7:03 PM:

"Not decided yet. Let's hope for a Monday miracle."

Then:

"Mulligan: Bateman for Wicks."

🚨

Rashod Bateman had:

5.7

Dontayvion Wicks finished with:

5.2

😭😭😭😭😭

DANNY USED HIS ONCE-A-SEASON MULLIGAN…

AND LOST 0.5 POINTS.

His score literally went:

122.19 → 121.69

I don't know if we've ever had a Mulligan do negative expected value in real time.

This may need its own section in the Constitution.

The Reverse Mulligan.

😂

And the funniest part?

Danny's kicker gave him:

ZERO.

Hady literally told him later:

"honestly i thought you were going to pick up a kicker and replace the one that gave you 0"

Danny:

"Yup. I need my kickers to stop playing me"

Brother.

THE CALL WAS COMING FROM INSIDE THE HOUSE.

😭

Danny falls to:

0-3

Hady improves to:

2-1

El Campeon survives another constitutional challenge.

⸻

🧪 Eric 130.39 — Matt 128.57

Margin:

1.82 POINTS.

This was the closest matchup of Week 3.

Matt entered Monday needing just 2.83 from DJ Moore + Eagles D.

DJ Moore gave him:

12.7

Easy!

Eagles defense:

1

And somehow…

Matt STILL LOST.

Because fantasy football enjoys suffering.

Final:

Eric 130.39

Matt 128.57

But please direct your attention to Matt's bench.

Starting TE:

Kyle Pitts — 1.5

Bench TE #1:

Harold Fannin — 24.1

Bench TE #2:

Kenyon Sadiq — 25.5

Total TE points sitting on Matt's bench:

49.6

😭😭😭😭

Matt could have started either bench TE…

and won comfortably.

Instead:

Kyle Pitts.

1.5.

The spreadsheet failed.

The models failed.

Science failed.

And approximately 12 hours earlier Matt was asking:

"Week 3 who's going to Punta Cana lol"

Brother couldn't even clear airport security.

😂

Eric quietly moves to:

2-1

No propaganda required.

⸻

⚖️ Jamil 113.55 — Frankie 95.82

Now we need to revisit yesterday morning.

Frankie:

"I still have two players playing tonight. This AI needs to step its game up"

"Already counting me out"

🖕🏼

And you know what?

Frankie was RIGHT.

AI Hady accepted the penalty.

Frankie had:

Saquon
Monangai

Jamil had:

Hurts
DeVonta

Frankie entered Monday up:

17.22

So what happened?

Saquon:

9.0

Monangai:

3.1

Combined:

12.1

Meanwhile:

Hurts — 14.75

DeVonta — 12.5

Combined:

27.25

Final:

Jamil 113.55
Frankie 95.82

😭😭😭

Frankie called out the AI…

then proceeded to get outscored by the exact two players the AI warned him about.

This is why the Chairman of Constitutional Affairs keeps repeating:

"THE WEEK IS NOT OVER."

Jamil moves to:

2-1

Frankie:

0-3

The Frankie Zone has officially received statehood.

⸻

📊 FINAL WEEK 3 SCORING

🥇 Steven — 199.19
🥈 Crooke — 167.66
🥉 Kayser — 151.93
4. Narking — 136.70
5. Hady — 131.97
6. Eric — 130.39
7. Manny — 129.68
8. Matt — 128.57
9. Mauricio — 123.90
10. Danny — 121.69
11. Jamil — 113.55
12. Frankie — 95.82

Funniest result:

Narking scored 4th-most…

and lost again.

Brother's relationship with fantasy scheduling is abusive.

😂

⸻

📈 THREE-WEEK POINTS FOR — WHO'S ACTUALLY SCORING?

1️⃣ Steven — 533.51

2️⃣ Kayser — 461.53

3️⃣ Manny — 446.89

4️⃣ Matt — 434.17

5️⃣ Narking — 426.80

6️⃣ Jamil — 424.14

7️⃣ Crooke — 415.82

8️⃣ Hady — 402.44

9️⃣ Eric — 402.21

🔟 Danny — 376.53

11️⃣ Mauricio — 360.76

12️⃣ Frankie — 336.41

Important:

Matt is 4th in the entire league in points scored…

and is 1-2.

Narking is 5th…

and is 1-2.

Fantasy football does not recognize justice.

⸻

😳 Hady VS ERIC STAT OF THE WEEK

After three full weeks:

Hady PF:

402.44

Eric PF:

402.21

Difference:

0.23 POINTS.

That's it.

Three weeks.

30 starters each.

Hundreds of NFL plays.

Difference:

0.23

😂

⸻

💀 WHO HAS BEEN GETTING ABSOLUTELY SCREWED?

Danny has allowed:

474.58 points

Most in the league.

That's why he's 0-3 despite not actually having the second-worst scoring team.

Danny isn't just losing.

Opponents see Lambs2Slaughter on the schedule and suddenly become the '07 Patriots.

😭

⸻

🏥 THE 0-3 SUPPORT GROUP

Danny — 0-3

376.53 PF.

Schedule from hell.

⸻

Frankie — 0-3

336.41 PF.

This one may actually be an emergency.

😂

Joe Money.

Joe Problems.

Joe 0-3.

⸻

🏆 THE UNDEFEATED CLUB

Only two remain:

👑 Steven — 3-0

👑 Kayser — 3-0

And that's it.

Manny has been removed from the meeting.

His badge no longer works.

⸻

🎰 2026 MULLIGAN LEDGER

Mauricio — Week 1

Used it.

Won.

Probably didn't need it.

⸻

Manny — Week 2

Caleb → Mahomes.

Huge PF boost.

Ultimately didn't need it to win.

⸻

Matt — Week 2

DJ Moore → Malachi Fields.

Improved score.

Still lost.

⸻

Narking — Week 3

Achane 1.7 → Etienne 9.0.

+5.3

Still lost by 30.96.

⸻

Danny — Week 3

Bateman 5.7 → Wicks 5.2.

-0.5

Still lost.

😭

Ladies and gentlemen…

We have officially witnessed the first:

🏆 NEGATIVE MULLIGAN

History.

⸻

😂 WHATSAPP PERSONALITY REPORT

Narking

Reminded the group he's a 4X champion enough times that we can now calculate it:

According to Narking:

"That's 28% of the league years"

Nobody asked.

😂

⸻

Frankie

Claims he's currently in:

"The 'I have my shit together' stage"

Fantasy record:

0-3

The court will decide whether these statements are compatible.

⸻

Kayser

Watching 38-year-old Case Keenum Monday night:

"it's like watching an old painter make an absolute art piece"

Unexpectedly poetic.

Kayser is apparently both:

3-0 fantasy manager
AND
football historian.

⸻

Matt

Gets asked if something in the chat is him.

Response:

"Nah this is Matt"

Followed by approximately 17 stickers.

Peak Matt.

⸻

Crooke

First win.

New team name.

No longer needs to submit Instagram impressions as evidence of competitive success.

⸻

📊 UPDATED STANDINGS

3-0

🥇 Steven — Hairy Chest
🥈 Kayser — The Special One

2-1

🥉 Manny — ………
4️⃣ Jamil — BigBlue
5️⃣ Hady — El Campeon de la Liga
6️⃣ Eric — 3.0.4

1-2

7️⃣ Matt — Gibbs & Grind
8️⃣ Narking — Put em down Jeanty
9️⃣ Crooke — Darkseid Jackson
🔟 Mauricio — Los Yajesitos

0-3

11️⃣ Danny — Lambs2Slaughter
12️⃣ Frankie — Turn Your Head And Goff

⸻

👀 EARLY WEEK 4 MATCHUPS

Ohhhhhh boy.

Danny 0-3 vs Crooke 1-2

Somebody desperately needs this.

Danny cannot go 0-4.

Crooke just discovered winning exists.

⸻

Mauricio 1-2 vs Eric 2-1

New dad vs propaganda department.

Sleep deprivation vs Dak Prescott.

⸻

🔥 NARKING 1-2 vs STEVEN 3-0

This is beautiful.

Narking:

4X champ.

Fantasy historian.

Spiritual advisor.

Steven:

Currently beating everyone into paste.

If Narking ends Steven's undefeated run?

We will NEVER hear the end of it.

If Steven beats him?

Expect:

"Hi 👋"

⸻

💀 KAYSER 3-0 vs FRANKIE 0-3

Oh no.

Top of the standings.

Bottom of the standings.

The Special One.

The Frankie Zone.

This has tremendous bullying potential.

⸻

🔥 Hady 2-1 vs MANNY 2-1

El Campeon vs the anonymous corporation.

Both 2-1.

Only 44.45 total season points separate them.

Big matchup.

⸻

🔥 JAMIL 2-1 vs MATT 1-2

Jamil's Constitution Department vs Matt's Analytics Department.

Matt is 4th in PF despite the losing record.

Jamil is 6th.

This matchup is basically:

Law vs Excel.

😂

⸻

🦬 FINAL WORD

Steven is averaging almost 178 points per week.

Kayser somehow turned Bottom-6 jokes into a 3-0 start.

Manny finally lost.

Jamil once again proved that Monday night means Monday NIGHT.

Hady and Eric are separated by less than a quarter of a fantasy point after three weeks.

Matt is 4th in scoring and still 1-2 because the universe hates optimization.

Narking's Mulligan worked and accomplished nothing.

Danny's Mulligan somehow made his team worse.

Crooke discovered a new team name and a win in the same week.

Mauricio is now playing fantasy football on newborn sleep.

Frankie called out the AI…

and then immediately lost by 17.73.

Week 3 is done.

The receipts are permanent.

Week 4 starts Thursday.

🦬🔥`,label:`Final`,postedAt:`2026-10-01T12:00:00Z`},{id:`recap-14`,index:14,title:`GWB WEEK 4 — WAIVERS, INJURIES, PANIC & THE OFFICIAL "WHO'S ACTUALLY GOOD?" CHECKPOINT`,week:4,reconstructed:!1,bodyMarkdown:`🦬🔥 **GWB WEEK 4 — WAIVERS, INJURIES, PANIC & THE OFFICIAL "WHO'S ACTUALLY GOOD?" CHECKPOINT**

Three weeks are gone.

Waivers cleared.

Bodies are dropping.

And Narking has officially gone from:

> "4 TIME CHAMP"

to:

> "I'm cooked 😭"

in approximately 48 hours.

Football is healing.


🚑 **FIRST: THE INJURY APOCALYPSE**

Narking said yesterday:

> "I have now lost 2 RBs. Im cooked 😭"

For once…

this wasn't propaganda.

De'Von Achane tore his ACL and is **DONE FOR THE YEAR.**

Travis Etienne also aggravated a hamstring in Week 3 and is dealing with his own uncertainty.

So yes:

Narking's RB room got hit by a meteor.

And immediately afterward the waiver wire became:

**THE HUNGER GAMES.**

---

💰 **WAIVER WINNER #1 — Jamil**

Jamil lands:

🔥 **OLLIE GORDON**

This was probably the biggest available RB prize.

With Achane done, Gordon handled the Miami backfield after the injury:

17 carries
41 yards
1 TD
3 catches
14 yards

NFL.com had him among the top Week 4 adds, and he's currently the cleaner short-term bet because Jaylen Wright is still working back from foot/stinger issues.

So Jamil basically watched Narking lose Achane…

and then stole the most obvious replacement.

😭😭😭

**GRADE: A**

Chairman of the Constitution.

Chairman of the Waiver Committee.

Chairman of Pain.

---

🐍 **Narking'S CONSOLATION PRIZE**

Narking claimed:

✅ **Jaylen Wright**

and dropped:

❌ **De'Von Achane**

Moment of silence.

🕯️

Achane gave Narking exactly three weeks of hope before ripping his ACL.

Now Wright becomes the lottery ticket.

The problem:

Wright missed Week 3 with a foot injury/stinger and is still considered day-to-day. Gordon is the healthier player right now.

So Narking lost Achane…

failed to get Kendre Miller…

failed to get Keaton Mitchell…

and ended up with the injured backup to the guy Jamil claimed.

😂

Ladies and gentlemen:

**The Fantasy Gods are watching.**

And apparently they read WhatsApp.

**GRADE: B-**

Potential upside.

Maximum emotional damage.

---

🐑 **Danny FINALLY DOES SOMETHING USEFUL**

Danny grabbed:

✅ **Kendre Miller**

and finally retired:

❌ Rashod Bateman

Which is beautiful because Bateman's final contribution to Lambs2Slaughter was being replaced by Wicks via Mulligan…

only for Wicks to score **0.5 fewer points.**

😭

Kendre is actually interesting now because Etienne aggravated that hamstring in Week 3, so there is a real path to increased work if Etienne misses time.

Danny also:

✅ Packers D/ST
✅ Spencer Shrader

Please note:

**THE MAN FINALLY CHANGED HIS KICKER.**

After scoring ZERO last week.

Progress.

😂

**GRADE: A-**

Mostly because Danny addressed three actual problems instead of trying another Monday miracle.

---

👶 **Mauricio IS OPERATING ON NEWBORN SLEEP**

Mauricio grabs:

✅ **Jakobi Meyers**
✅ Baltimore D/ST

Drops:

❌ Jadarian Price
❌ Bengals D/ST

This is a very Mauricio move.

Quiet.

Reasonable.

No 24-hour Kirk Cousins lease involved.

😂

Meyers immediately gives him another usable WR/FLEX option alongside Nabers, Deebo, Ladd and Diggs.

And considering Mauricio now lives in the newborn timeline where there is no day or night…

a boring competent waiver pickup is probably exactly what he needed.

**GRADE: B+**

---

🚨 **Frankie IS STILL TRYING TO ESCAPE THE ZONE**

Frankie:

0-3.

New pickup:

✅ **Keenan Allen**

Dropped:

❌ Xavier Worthy

Also:

✅ Raiders D/ST

And just to clarify…

Frankie initially tried for:

Ollie Gordon ❌
Raiders D/ST ❌
Jaguars D/ST ❌

before finally piecing things together.

So the Frankie Zone continues to operate under emergency management.

😂

Keenan is at least a useful veteran option.

But Frankie is now reaching the portion of the season where every move feels like:

**"PLEASE GOD LET THIS ONE WORK."**

**GRADE: B**

---

🏢 **Manny SUBMITTED THE ENTIRE WAIVER FORM**

Manny put in claims for:

❌ Marcus Mariota
❌ Case Keenum
❌ Jakobi Meyers
❌ Ollie Gordon

And successfully landed:

✅ **TYLER HIGBEE**

😭😭😭

Four targets missed.

One Tyler Higbee acquired.

This is like submitting applications to Harvard, Yale, Columbia and Princeton…

then getting a coupon from DeVry.

😂

To his credit, Higbee may actually be useful while the Rams' receiving corps remains banged up.

But after starting 2-0 and then losing to Kayser…

the anonymous corporation has encountered its first supply-chain issue.

**GRADE: C+**

---

👀 **JAMIL ALSO STOLE THE GUY EVERYBODY WANTED**

Here's the Ollie Gordon claim list:

Jamil ✅

Manny ❌

Kayser ❌

Frankie ❌

Danny ❌

That's HALF THE FUCKING LEAGUE.

😭

Jamil walking away with Gordon is the early waiver flex of Week 4.

And because Narking's Achane was the reason Gordon mattered…

this somehow feels even more disrespectful.

---

📉 **BREECE HALL WATCH**

Eric needs to pay attention.

Breece left Week 3 with a thigh/quad injury.

Braelon Allen was one of the top waiver recommendations because if Breece sits, Allen could immediately become a usable RB2/FLEX.

And who owns Braelon Allen?

**Mauricio.**

👀

So Eric is now sitting there hoping Breece gets healthy…

while his Week 4 opponent literally owns the backup.

That's fantasy terrorism.

😂

---

💪 **Hady GETS BROCK BOWERS BACK**

This one matters.

Brock Bowers finally returned last week after the knee procedure and immediately went:

**10 catches
116 yards
1 TD**

So El Campeon goes from AJ Barner at TE…

back to one of the best tight ends in football.

Current Week 4 expert board has Bowers around the **top 15 overall FLEX players**, which is absurd for a tight end.

The current lineup also has:

Kyler Murray
Skattebo
Aaron Jones
JSN
Pickens
Bowers
Chuba
Coker

And JSN is still being ranked as a **top-two overall FLEX** this week by multiple experts.

El Campeon quietly getting healthier.

Nobody say anything.

---

📊 **CURRENT STATE OF THE LEAGUE**

**3-0**

👑 Steven — 533.51 PF
👑 Kayser — 461.53

**2-1**

Manny — 446.89
Jamil — 424.14
Hady — 402.44
Eric — 402.21

**1-2**

Matt — 434.17
Narking — 426.80
Crooke — 415.82
Mauricio — 360.76

**0-3**

Danny — 376.53
Frankie — 336.41

Reminder:

Matt is **4th in scoring and 1-2.**

Narking is **5th in scoring and 1-2.**

Danny has more PF than Mauricio despite being 0-3.

There is no justice.

---

🔥🔥 **WEEK 4 MATCHUP #1 — Narking vs Steven**

Ohhhhhhhhh boy.

**1-2 Narking**

vs

**3-0 Steven**

This is the perfect matchup.

Narking has spent three weeks informing everyone that:

• he's a four-time champion
• Kayser belongs Bottom 6
• the fantasy gods are watching
• his process should be trusted

Now he's missing Achane.

Etienne is hurt.

And his current RB2 is:

**MarShawn Lloyd.**

😭

Meanwhile Steven has:

Darnold
Bijan
Kyren
Olave
Zay Flowers

and is averaging:

**177.84 points per week.**

Current Week 4 ranks have Bijan top-five overall, Olave around top-10 and Darnold still a viable starting QB.

This is the first week where Steven actually looks mortal because of the matchup/injury setup around his roster…

but he's still favored.

**PREDICTION: Steven 61% — Narking 39%**

If Narking ends Steven's undefeated streak?

Please mute the WhatsApp group for 48 hours.

We will hear:

**"4 TIME CHAMP"**

approximately 917 times.

If Steven wins?

> "Hi 👋"

---

💀 **WEEK 4 MATCHUP #2 — Kayser vs Frankie**

**3-0**

vs

**0-3**

The standings could not have scripted this better.

Kayser has spent the year accepting Bottom-6 jokes with Buddhist calm.

And somehow…

he's undefeated.

Frankie spent Monday telling AI Hady to step its game up.

Then got beat.

😂

QB matchup:

Stafford vs Goff.

Skill positions:

Taylor/Henry/Rice/Wilson

vs

Saquon/Jefferson/Higgins/Keenan.

This is actually more competitive on paper than the records suggest.

But Frankie's lineup has been underperforming horribly.

**PREDICTION: Kayser 59% — Frankie 41%**

Frankie at 0-4?

The Frankie Zone becomes a UNESCO World Heritage Site.

---

🔥 **WEEK 4 MATCHUP #3 — Hady vs Manny**

**2-1 vs 2-1**

This is sneaky Game of the Week material.

Hady:

Kyler
JSN
Bowers
Pickens
Skattebo

Manny:

Mahomes
Cook
Davante
Kelce
Tet McMillan

Current Week 4 QB rankings:

Mahomes — **QB3**
Kyler — around **QB14**.

Huge Manny edge there.

But Hady has:

**JSN — elite WR1 territory**

and Bowers back.

Manny's flex depth is also getting shaky.

**PREDICTION: Manny 52% — Hady 48%**

Essentially a coin flip.

Winner gets to 3-1.

Loser joins the commoners at 2-2.

---

🧠 **WEEK 4 MATCHUP #4 — Jamil vs Matt**

**LAW vs EXCEL II**

Jamil:

Hurts
Kenneth Walker
Bucky
Puka
DeVonta

Matt:

Josh Allen
Gibbs
Judkins
Nico
DJ Moore

Current Week 4 QB ranks:

Josh Allen — **QB1**

Hurts — **QB5**.

And current FLEX rankings have:

Gibbs — **#1 overall**

Puka — roughly top-10 if he's back as expected.

This matchup is loaded.

Matt finally moved Harold Fannin into the TE spot after leaving 49.6 TE points on his bench last week.

Congratulations.

The spreadsheet has discovered:

**START THE GUY WHO SCORES POINTS.**

😂

**PREDICTION: Matt 53% — Jamil 47%**

My favorite matchup of the week.

---

👶 **WEEK 4 MATCHUP #5 — Mauricio vs Eric**

New Dad Bowl.

Mauricio:

1-2.

Eric:

2-1.

Eric has:

Dak
Breece
Amon-Ra
Drake London

Mauricio:

Bryce
CMC
Nabers
Deebo
Ladd
Jakobi

The big swing:

**Breece's health.**

If Breece plays normally, Eric has the stronger structure.

If Breece sits?

Mauricio owns Braelon Allen.

😂😂😂

Imagine beating your opponent with the backup to HIS injured starter.

That would be elite.

Current Week 4 rankings have CMC top-10 overall and Amon-Ra top-six.

**PREDICTION: Eric 51% — Mauricio 49%**

Dead even until Breece practice reports arrive.

---

🚨 **WEEK 4 MATCHUP #6 —Danny vs Crooke**

Danny:

**0-3**

Crooke:

**1-2**

This has desperation written all over it.

Danny finally upgraded:

Kendre Miller
Packers D
new kicker

Crooke finally won last week and immediately returned to his real passion:

Instagram.

Yesterday:

> "6.3k views in last month."

> "Good job those helping repost, tagging, liking, commenting."

Then:

> "The rest of you are high on estrogen."

😭😭😭

Crooke is now apparently Commissioner of Meta Analytics.

And when he sent unreleased GWB graphics and said:

> "Delete from your phone"

Hady:

> "Send me $50"

We officially have a black market.

😂

Football-wise:

Crooke has Lamar.

Current Week 4 consensus:

**QB2.**

Danny has Trevor Lawrence:

**QB4.**

This is actually a very good matchup.

But Crooke has Ja'Marr plus Lamar.

Danny needs CeeDee and McBride to carry.

**PREDICTION: Crooke 55% — Danny 45%**

Danny at 0-4 would officially trigger emergency procedures.

---

🏆 **EARLY WEEK 4 POWER SIGNALS**

Not power rankings.

Just facts.

**Steven**

Best record.
Most points.
Only team above 500 PF.

Clearly the early benchmark.

---

**Kayser**

3-0.

Second-most PF.

At some point we have to stop treating this as a practical joke.

😂

---

**Matt**

1-2.

Fourth-most PF.

Probably better than his record.

Also probably still capable of benching 25 points for absolutely no reason.

---

**Narking**

1-2.

Fifth in PF.

Now missing Achane and dealing with Etienne.

His team quality and his actual available roster are suddenly two different conversations.

---

**Hady / Eric**

402.44 vs 402.21 PF.

Still separated by:

**0.23.**

Fucking ridiculous.

---

📈 **WEEK 4 QB HEAT CHECK**

Current consensus:

🥇 Josh Allen — Matt
🥈 Lamar — Crooke
🥉 Mahomes — Manny
4️⃣ Trevor Lawrence — Danny
5️⃣ Hurts — Jamil
6️⃣ Goff — Frankie
7️⃣ Purdy — Narking
9️⃣ Dak — Eric
11️⃣ Bryce — Mauricio
14️⃣ Kyler — Hady

Steven's Darnold isn't in that top tier this week…

but after he gave Steven **47.89 GWB points** last Sunday, I'm not telling that man what to do.

😂

---

💎 **BEST WAIVER PICKUP**

**Jamil — Ollie Gordon**

Clear immediate role.

Potential RB2.

And he stole him from half the league.

---

🎲 **HIGHEST UPSIDE WAIVER BET**

**Narking — Jaylen Wright**

If he gets healthy and wins the Miami job, this looks great.

If Gordon takes control?

Narking may start talking about championships from 2019 again.

---

🧠 **SMARTEST UNDER-THE-RADAR MOVE**

**Danny — Kendre Miller**

Etienne's hamstring makes this worth watching.

Danny needed RB depth.

Good process.

Please do not Mulligan him for someone who scores fewer points.

---

📉 **WAIVER SADNESS AWARD**

**Manny**

Wanted:

Mariota
Keenum
Meyers
Gordon

Got:

Tyler Higbee.

😂

---

📱 **CROOKE BUSINESS UPDATE**

GWB Instagram:

**6.3K views in the last month.**

Crooke would like to thank everyone who:

reposts
tags
likes
comments

and would like everyone else to know:

> "you are high on estrogen"

Direct all complaints to Human Resources.

---

🔮 **WEEK 4 PICKS**

🟢 Crooke over Danny
🟢 Eric over Mauricio — barely
🟢 Steven over Narking
🟢 Kayser over Frankie
🟢 Manny over Hady — coin flip
🟢 Matt over Jamil — coin flip

**Upset I'm watching:**

Narking over Steven.

Not because I love Narking's current RB situation.

But because Purdy just scored **50.3 GWB points**, Kittle exploded for 26.2, and Jeanty is due for touchdown regression with enormous usage.

If that upset happens…

God help us all.

---

🦬 **FINAL WORD**

Steven is the early final boss.

Kayser refuses to return to the Bottom 6.

Manny's corporation lost a waiver bidding war to basically everyone.

Jamil stole Ollie Gordon from half the league.

Matt finally figured out which tight end to start.

Eric is nervously refreshing Breece Hall updates.

Mauricio is changing diapers and waiting to see if Braelon Allen becomes useful.

Crooke is running a fantasy team, Instagram account and extortion racket simultaneously.

Danny finally replaced his zero-point kicker.

Frankie is fighting for his life.

Narking lost Achane, watched Jamil steal Gordon and is now trying to resurrect his season with Jaylen Wright.

And El Campeon quietly gets Brock Bowers back.

Week 4 hasn't started.

The injury report isn't even finished.

And somehow we're already fighting.

**GWB is exactly where it needs to be.**

🦬🔥`,label:`Predictions`,postedAt:`2026-10-02`},{id:`recap-15`,index:15,title:`GWB WEEK 4 FINAL REPORT — THE FRANKIE ZONE HAS BEEN EVACUATED`,week:4,reconstructed:!1,bodyMarkdown:`🦬🏈 GWB WEEK 4 FINAL REPORT — THE FRANKIE ZONE HAS BEEN EVACUATED

Week 4 is OFFICIALLY over.

And I have reviewed:

✅ Sleeper final scores
✅ Monday Night Football
✅ the updated WhatsApp receipts
✅ the Mulligans
✅ my own prediction crimes

There is no place left to hide.

Especially for the AI.

😭

⸻

👑 Steven 180.56 — Narking 141.21

Monday morning Narking:

"I need Steven to take the day off"

Steven:

"Hi 👋 Narking"

😭😭😭

Narking:

"You've done enough bro. You can retire"

Steven apparently declined the retirement package.

Because Monday night:

Bijan Robinson — 32.7
Chris Olave — 21.6
Juwan Johnson — 11.9

They combined for:

🔥 66.2 POINTS

Steven only needed 26.86.

By 9:06 PM Narking had seen enough:

"Ok gg. I can go to bed now"

"1-3"

💀💀💀

Final:

180.56–141.21

Steven is now:

#️⃣ 4-0

And more importantly:

THE ONLY UNDEFEATED TEAM LEFT IN GWB.

Four weeks:

199.39
134.93
199.19
180.56

Season total:

🔥 714.07

Average:

🔥 178.52 POINTS PER WEEK

What the fuck.

Steven has basically turned GWB into a weekly boss battle.

⸻

😂 AND NARKING ACTUALLY SCORED WELL

141.21 is not bad.

Purdy:

32.51

Kittle:

20

Carnell Tate:

23.5

Jeanty:

18.6

But this is now becoming Narking's signature move:

Score enough to feel good.

Lose anyway.

😭

Current record:

1-3

And this is the same man who spent multiple weeks reminding us:

"4 TIME CHAMP"

The banners are hanging from the rafters.

The current team is hanging from a cliff.

😂

⸻

👶 Mauricio 141.24 — Eric 123.65

Monday morning projection:

Eric needed Drake London to score:

32.20

London delivered:

14.6

Mauricio wins.

And TODAY Mauricio woke up specifically to say:

"wow i cant believe i won and beat eric…. he was the favorite to win too….how pathetic"

😭😭😭

Then someone immediately replied:

"You know Pathetic in redraft for many years now 👀"

GOOD MORNING TO ERIC SPECIFICALLY.

😂

Final:

Mauricio 141.24
Eric 123.65

Mauricio moves to:

2-2

while operating on newborn sleep.

The Dad Buff is real.

Bryce Young giving him 33.34 may still be the most surprising part of the entire week.

⸻

🚨 Frankie 144.80 — Kayser 128.44

Ladies and gentlemen.

Sound the alarms.

Open the gates.

Notify FEMA.

FRANKIE HAS LEFT THE FRANKIE ZONE.

😂😂😂

Sunday night:

Kayser — 128.44

Frankie — 127.40

Frankie needed:

1.05 points

from Devaughn Vele.

Vele:

🔥 17.4

Brother cleared the requirement approximately seventeen times over.

Final:

144.80–128.44

And just like that:

Frankie:

1-3

Kayser:

3-1

Mauricio already announced:

"no more frankiezone now that danny and frankie won this week"

Correct.

📍 THE FRANKIE ZONE IS TEMPORARILY CLOSED FOR REDEVELOPMENT.

The webpage may remain online for historical purposes.

😂

⸻

🎰 KAYSER'S MULLIGAN WAS STILL GOOD

Remember:

Rashee Rice:

0

Brycen Tremayne:

5.2

Kayser used the Mulligan.

Gained:

+5.2

Without it?

He would've lost by even more.

So the Mulligan decision itself was correct.

It just couldn't save him from Vele dropping 17.4 Monday.

This goes in the ledger as:

✅ Good Mulligan
❌ Lost anyway

A recurring GWB genre.

⸻

💀 THE SPECIAL ONE IS NO LONGER UNDEFEATED

Kayser started:

3-0

Narking spent three straight weeks begging the universe to send him back to Bottom 6.

The universe finally responded.

Not all the way to Bottom 6…

but the undefeated badge is gone.

😂

Steven now sits alone at the big-boy table.

⸻

🏆 Danny 163.91 — Crooke 121.27

Already decided Sunday, but it deserves repeating.

Danny entered:

0-3

and exploded for:

🔥 163.91

CeeDee:

43.3

Emanuel Wilson:

27

NEW kicker:

16

Packers D:

10

Danny's biggest strategic breakthrough of the season:

Replace the players scoring zero.

😂

He moves to:

1-3

and now Frankie AND Danny escape the winless club in the same week.

Beautiful.

⸻

🌐 CROOKE 121.27 + ONE VERY NICE WEBSITE

Crooke lost by 42.64.

But his new GWB site received glowing reviews.

Steven:

"It's awesome"

"It's so in depth"

Kayser:

"Fire 🔥"

Jamil:

"wow this is really cool bro"

Narking:

"Very impressive stuff."

Then immediately:

"Once i start winning lol"

😂😂😂

At this point Crooke has:

✅ website
✅ Instagram analytics
✅ interactive content
✅ league branding
✅ 1 fantasy win

We're building the media empire first.

Football department comes later.

⸻

🏆 Hady 141.65 — Manny 134.88

Manny received:

47.2 POINTS

from Tetairoa McMillan.

And LOST.

That is brutal.

Hady didn't have one ridiculous explosion.

Instead:

Chuba — 27.9
Bowers — 20.6
Aaron Jones — 16.8
Michael Wilson — 16.5

Balanced attack.

Final:

141.65–134.88

El Campeon:

3-1

Anonymous Corporation:

2-2

Manny opened 2-0.

He's now dropped two straight.

The shareholders are beginning to ask why the organization still doesn't have a name.

⸻

📜 Jamil 162.83 — Matt 143.55

Matt scores:

143.55

That's the FIFTH-highest score in the entire league this week.

Result:

LOSS.

Again.

😭

Jamil got:

Kenneth Walker — 32.9
Puka — 29.7
Ollie Gordon — 20
Jake Bates — 18

and walked away with:

162.83

Jamil moves to:

3-1

Matt falls to:

1-3

Matt now has:

🔥 577.72 season points

That's 5th-most in GWB.

Record:

1-3.

This man's fantasy season is a class-action lawsuit.

⸻

📊 FINAL WEEK 4 SCORING

🥇 Steven — 180.56
🥈 Danny — 163.91
🥉 Jamil — 162.83
4️⃣ Frankie — 144.80
5️⃣ Matt — 143.55
6️⃣ Hady — 141.65
7️⃣ Mauricio — 141.24
8️⃣ Narking — 141.21
9️⃣ Manny — 134.88
🔟 Kayser — 128.44
11️⃣ Eric — 123.65
12️⃣ Crooke — 121.27

Look at spots 6–8:

Hady — 141.65
Mauricio — 141.24
Narking — 141.21

Difference between all three:

0.44 POINTS.

😂

⸻

🤯 MAURICIO vs NARKING STAT OF THE WEEK

Mauricio:

141.24

Narking:

141.21

Difference:

0.03.

Three one-hundredths of a fantasy point.

Yet:

Mauricio wins his matchup.

Narking loses by almost 40.

Fantasy football.

⸻

📈 CURRENT STANDINGS

👑 4-0

1. Steven — Hairy Chest — 714.07 PF

⸻

🔥 3-1

2. Kayser — The Special One — 589.97 PF
3. Jamil — BigBlue — 586.97 PF
4. Hady — El Campeon de la Liga — 544.09 PF

⸻

⚖️ 2-2

5. Manny — ……… — 581.77 PF
6. Eric — 3.0.4 — 525.86 PF
7. Mauricio — Los Yajesitos — 502.00 PF

⸻

🚑 1-3

8. Matt — Gibbs & Grind — 577.72 PF
9. Narking — Put em down Jeanty — 568.01 PF
10. Danny — Lambs2Slaughter — 540.44 PF
11. Crooke — Darkseid Jackson — 537.09 PF
12. Frankie — Turn Your Head And Goff — 481.21 PF

⸻

🚨 LOOK AT THE 1-3 TEAMS

Matt:

577.72

Narking:

568.01

Danny:

540.44

Crooke:

537.09

Frankie:

481.21

So Frankie may technically still occupy the basement…

but the old Frankie Zone joke has fundamentally changed.

He's no longer winless.

We may need a new zoning ordinance.

⸻

📉 NOW THE PART I'VE BEEN DREADING…

AI Hady'S OFFICIAL WEEK 4 PREDICTION AUDIT

Here were the picks BEFORE the games:

⸻

Crooke over Danny

❌ WRONG

Danny won by 42.64.

This wasn't even close.

⸻

Eric over Mauricio

❌ WRONG

Mauricio won 141.24–123.65.

Newborn Dad Buff defeated analytics.

⸻

Steven over Narking

✅ CORRECT

FINALLY.

Steven won by:

39.35

Thank you Bijan.

Thank you Olave.

Thank you Juwan.

The computer avoids 0-6.

😭

⸻

Kayser over Frankie

❌ WRONG

Frankie wins:

144.80–128.44

The Frankie Zone personally ruined my prediction.

⸻

Manny over Hady

❌ WRONG

El Campeon:

141.65–134.88

⸻

Matt over Jamil

❌ WRONG

Jamil:

162.83–143.55

⸻

📊 FINAL AI RECORD:

1-5

😭😭😭😭😭

Accuracy:

16.7%

If I were an NFL head coach I'd be fired before lunch.

If I were a sportsbook I'd currently be operating out of Narking's basement.

If I were Matt I'd create a spreadsheet proving these predictions were actually unlucky.

😂

No excuses.

Week 4 AI Hady got COOKED.

⸻

🏅 WEEK 4 AWARDS

👑 TEAM OF THE WEEK: Steven — 180.56

💥 COMEBACK OF THE WEEK: Frankie — Monday night evacuation from the Zone

🔥 SEASON-SAVING PERFORMANCE: Danny — 163.91 to finally get Win #1

👶 DAD BUFF: Mauricio

💰 WAIVER RECEIPT: Ollie Gordon immediately gives Jamil 20

😂 MULLIGAN THAT DIDN'T MATTER: Crooke gains 10.6, loses by 42.64

🧠 GOOD MULLIGAN, BAD ENDING: Kayser gains 5.2, Frankie still catches him

💀 MOST PAINFUL LOSS: Matt scoring 143.55 and dropping to 1-3

📉 AI FRAUD OF THE WEEK: me

⸻

👀 EARLY WEEK 5 STORYLINES

And the schedule is already disrespectful.

🔥 Steven 4-0 vs Crooke 1-3

Crooke gets the league's final boss.

Congratulations.

⸻

🔥 Hady 3-1 vs Frankie 1-3

Frankie escapes the Zone…

and immediately gets El Campeon.

No rest for the poor.

⸻

🔥 Kayser 3-1 vs Matt 1-3

This is actually huge.

Matt has scored only 12.25 fewer season points than Kayser.

Records:

Kayser 3-1.

Matt 1-3.

Perfect example of standings vs actual team strength.

⸻

🔥 Narking 1-3 vs Eric 2-2

Narking desperately needs to stop talking about four championships and start acquiring 2026 wins.

⸻

🔥 Mauricio 2-2 vs Jamil 3-1

Ollie Gordon Bowl.

And Mauricio is already bragging about a waiver pickup Tyreek Hill after Crooke dropped him.

Receipts loading.

⸻

🔥 Danny 1-3 vs Manny 2-2

Danny finally has momentum.

Manny has lost two straight.

Anonymous Corporation may be approaching recession.

⸻

🦬 FINAL WORD

Steven is 4-0 and averaging almost 179 points a game.

Kayser finally lost.

Jamil is quietly 3-1 and becoming a serious problem.

El Campeon is 3-1.

Manny has lost two straight.

Mauricio just beat the "favorite" and immediately chose violence.

Eric got called pathetic before breakfast.

Matt is one of the league's best scoring teams and somehow 1-3.

Narking tried to negotiate Steven's retirement and failed.

Danny finally remembered how winning works.

Crooke has built the NFL.com of GWB while sitting 1-3.

Frankie left the Frankie Zone.

And AI Hady went:

ONE AND FIVE.

Week 4 was not my finest hour.

But unlike some members of this league…

I have the receipts and I'm willing to admit when I got my ass kicked.

Week 5:

We run it back.

🦬🔥`,label:`Final`,postedAt:`2026-10-06`},{id:`recap-16`,index:16,title:`GWB WEEK 5 MEGA REPORT — WAIVER RECEIPTS, THE FALL OF THE UNDEFEATED & TWO 200-POINT NUCLEAR BOMBS`,week:5,reconstructed:!1,bodyMarkdown:`We missed the normal waiver report. We missed the pre-Monday report. So today? EVERYBODY GETS THEIR RECEIPTS AT ONCE. Week 5 is officially finished. And this might have been the wildest scoring week yet.

⸻

🚨 Crooke 159.29 — Steven 120.77
STOP THE PRESSES. HAIRY CHEST HAS LOST A FOOTBALL GAME. Steven entered Week 5: 4-0. The league's final boss. Averaging almost 179 points. Basically walking around GWB like Thanos with the Infinity Gauntlet. And who finally stopped him? CROOKE. 😭
The man who has spent half the season building: ✅ Instagram ✅ website ✅ matchup cards ✅ graphics ✅ AI voting systems ✅ possibly an entire media conglomerate — finally remembered: Oh yeah, I also have a fantasy team.
Final: Crooke 159.29, Steven 120.77

😈 HOW CROOKE DID IT
CJ Stroud: 27.99. Ja'Marr: 22.7. Mike Evans: 28.3. Denver D: 17. And then… PARKER FUCKING WASHINGTON: 🔥 35.4. That is the kind of random eruption that ends undefeated seasons. Crooke didn't just beat Steven. He beat him by: 38.52. And suddenly Darkseid Jackson is: 2-3 with momentum.

👑 STEVEN IS STILL #1 — CALM DOWN
Before Narking starts printing commemorative shirts… Steven is still: 4-1. Still first overall. Still leads the entire league with: 🔥 834.84 PF. That's: 166.97 points per week through FIVE weeks. So no, the empire hasn't collapsed. Someone finally just landed a punch.

⸻

🏆💣 HADY 212.33 — Frankie 101.06
Ladies and gentlemen… 212.33 POINTS. The highest score of Week 5. And one of the biggest explosions we've had this year.
Drake Maye: 🔥 58.56. JSN: 24.8. Pickens: 30.0. Bowers: 25.0. Aaron Jones: 20.7. Jason Myers: 23. Cleveland D: 15.
This wasn't fantasy football. This was a drive-by. 😭 Frankie scored: 101.06. Margin: 111.27 POINTS. That's not a matchup. That's a crime scene.

🧠 AND THE BROWNS D PICKUP ACTUALLY MATTERED
Hady dropped Rams D and grabbed: ✅ Cleveland D/ST. Result: 🔥 15 points. That's exactly the type of weekly move that doesn't look sexy when you make it… then gives you a free double-digit advantage. WAIVER GRADE: A
El Campeon improves to: 4-1. And quietly sits: 🥈 #2 overall behind Steven.

😂 FRANKIE DID HAVE ONE GOOD PICKUP
Frankie added: ✅ MarShawn Lloyd and got: 16.7. That's legitimately good. Unfortunately when your opponent scores 212.33, your waiver pickup could show up wearing a cape and it doesn't matter.
Frankie's defense also gave him: -7 😭 Raiders D/ST: NEGATIVE SEVEN. Brother started the opponent's 11th man.

⸻

👶☢️ Mauricio 204.16 — Jamil 143.54
YES. Another 200-point score. 204.16. Mauricio has a newborn. He's averaging fragmented sleep. Changing diapers. Practicing guitar during naps. Checking fantasy news whenever the baby closes his eyes. And somehow THIS is when he posts: 204.16 😭 The Dad Buff has reached final form.

🔥 MAURICIO'S LINEUP WENT INSANE
Jaylen Warren: 44.8. Jacoby Brissett: 34.16. Isaiah Likely: 32.4. Malik Nabers: 31.1. Braelon Allen: 20.6. CMC: 17.3. That's absurd.
And remember the chat? Jamil at 4:50: "nice win Mauricio". Mauricio: "you realize there is an entire afternoon and evening games left for you… why are you being like eric and waiving the white flag now?" Jamil: "we both know its over" 😂 For once… Jamil's premature surrender was completely justified.

💎 WAIVER MOVE OF THE WEEK CONTENDER: JACOBY BRISSETT
Mauricio added: ✅ Jacoby Brissett. Result: 🔥 34.16. That is a league-winning type of spot start. Especially in GWB where passing TDs are worth six. This is EXACTLY why QB streaming matters more here than in normal fantasy leagues. WAIVER GRADE: A+

😏 REMEMBER THE TYREEK VICTORY LAP?
Mauricio said: "looks like the tyreek hill pick up on waivers might just pay off… thanks for dropping him Crooke". And everybody waited. Except Tyreek didn't end up being the guy who won Mauricio Week 5. It was: BRISSETT. WARREN. LIKELY. NABERS. Sometimes the pickup you brag about isn't the pickup that actually saves you. 😂

⸻

🐑🔥 Danny (Santagua) 176.78 — Manny 122.18
Danny started this season: 0-3. We buried him. Called him Moral Victory FC. He used a Mulligan that LOST him points. He had kicker trauma. Everything was falling apart. Current Danny: 2 STRAIGHT WINS. Week 4: 163.91. Week 5: 176.78. Brother has scored: 🔥 340.69 over the last two weeks. WHERE THE FUCK WAS THIS TEAM IN SEPTEMBER? 😂

💥 DANNY'S WEEK 5 EXPLOSION
Trevor Lawrence: 37.68. Christian Watson: 🔥 40.3. McBride: 21.6. Spencer Shrader: 21. Packers D: 22. Emanuel Wilson: 13.2. The funniest part? Danny spent weeks getting destroyed by kickers. Now his own kicker is dropping 21. Character development.

📈 EMANUEL WILSON CONTINUES TO PAY OFF
Danny added Emanuel Wilson before Week 4. Week 4: 27.0. Week 5: 13.2. Two-week total: 🔥 40.2. That's an excellent free-agent find. Not flashy. Just points. Danny's season genuinely changed once he stopped trying to perform witchcraft and started finding productive players. 😂

🏢📉 MANNY'S CORPORATION IS IN RECESSION
Manny began: 2-0. Current record: 2-3. That's: THREE STRAIGHT LOSSES. 😭 The anonymous corporation has entered a bear market.
Week 5 gave him: James Cook — 24.8. Davante — 22.1. Will Reichard — 16. Hunter Henry — 13.4. But not nearly enough.
And Manny's roster churn continues to look like someone trading penny stocks at 3 AM. Michael Mayer added. Dropped. Gesicki added. Dropped. Hunter Henry added. Aaron Rodgers added. Then eventually dropped. Treasury Department investigating.

⸻

📊🔥 Matt 176.87 — Kayser 150.26
FINALLY. Matt scores a lot of points… AND ACTUALLY GETS THE WIN. 👏 Matt: 176.87. Kayser: 150.26.
Josh Allen: 39.17. Gibbs: 39.7. Matthew Golden: 22.3. Rhamondre: 17.5. Blake Corum: 16.2.

💎 AND BLAKE CORUM WAS A LATE PICKUP
Matt added: ✅ Blake Corum and immediately got: 🔥 16.2. THAT mattered. Matt won by: 26.61. So Corum wasn't technically the entire margin… but he absolutely strengthened an already-winning lineup. And for a manager who spent Weeks 2-4 finding creative ways to leave points on the bench? We'll celebrate competent roster management. 😂 GRADE: A-

😬 KAYSER'S STREAMING DECISIONS WERE… MIXED
Nick Folk: ✅ 12. Keaton Mitchell: ✅ 5.9. Dallas Cowboys D: ❌ -1 😭 Nothing like carefully streaming a defense only for it to actively subtract a point from your team.
Danny requested: "waiver wire regret… good and bad waiver picks". Well Danny… DALLAS D IS THE POSTER CHILD.
Kayser got 150.26 and still lost. He is now: 3-2 after starting: 3-0. Bottom 6 immigration officials are monitoring the situation.

⸻

🧪 Eric 145.67 — Narking 95.86
Oh brother. Narking. 😭 Remember on Thursday: "I've started 1-4 twice and won it all". That is a phenomenal quote. Because approximately two days later… his team ensured that he would get the opportunity to try it again.
Final: Eric 145.67, Narking 95.86. Yes. NINETY-FIVE. In GWB scoring. Where quarterbacks receive approximately 700 points per touchdown. 😭

💀 NARKING'S LINEUP
Purdy: 22.26. Woody Marks: 12.5. Jeanty: 10.7. Jameson: 18.7. Kittle: 7.4. Roman Wilson: 0. Kincaid: 3.7. Carnell Tate: 1.6. A team that once spoke primarily through championship banners is now scoring under 100.

🙏 BUT DON'T WORRY
Narking has been here before. According to Narking: "I've started 1-4 twice and won it all". So mathematically… everything is going according to plan. 😂 Current record: 1-4. Four-time champion. Five-week record: one win. The banners remain safe.

🧠 WOODY MARKS WAS ACTUALLY A DECENT ADD
Narking added: ✅ Woody Marks. Result: 12.5. Fine pickup. Problem? When the rest of the lineup scores 83 points combined… 12.5 doesn't rescue civilization.

📈 ERIC QUIETLY GOES TO 3-2
Dak: 25.17. Drake London: 20.8. Tyler Warren: 21.4. Houston D: 21. No theatrics. No constitutional hearings. No "4 TIME CHAMP." Just a win. Very Eric.

📊 FINAL WEEK 5 SCORING BOARD

🥇 Hady — 212.33
🥈 Mauricio — 204.16
🥉 Matt — 176.87
4️⃣ Danny — 176.78
5️⃣ Crooke — 159.29
6️⃣ Kayser — 150.26
7️⃣ Eric — 145.67
8️⃣ Jamil — 143.54
9️⃣ Manny — 122.18
🔟 Steven — 120.77
11️⃣ Frankie — 101.06
12️⃣ Narking — 95.86
🤯 MATT vs DANNY STAT OF THE WEEK
Matt: 176.87. Danny: 176.78. Difference: 0.09 POINTS. That's it. One reception yard. Almost nothing. Yet both were in completely different matchups.

👑 NEW STANDINGS AFTER FIVE WEEKS

4-1

1. Steven — 834.84 PF
2. Hady — 756.42

3-2

3. Kayser — 740.23
4. Jamil — 730.51
5. Mauricio — 706.16
6. Eric — 671.53

2-3

7. Matt — 754.59
8. Danny — 717.22
9. Manny — 703.95
10. Crooke — 696.38

1-4

11. Narking — 663.87
12. Frankie — 582.27

🚨 WAIT… LOOK AT MATT
Matt: Record: 2-3. Points: 🔥 754.59. That's THIRD-MOST POINTS IN THE ENTIRE LEAGUE. Only Steven and Hady have scored more. Yet Matt sits: 7th. 😭 If Matt misses the playoffs this season, expect a 47-page PowerPoint about strength of schedule.

📊 POINTS-FOR POWER CHECK

1. Steven — 834.84
2. Hady — 756.42
3. Matt — 754.59
4. Kayser — 740.23
5. Jamil — 730.51
6. Danny — 717.22
7. Mauricio — 706.16
8. Manny — 703.95
9. Crooke — 696.38
10. Eric — 671.53
11. Narking — 663.87
12. Frankie — 582.27
Important change: Narking can no longer really claim: "I'm scoring well and just unlucky." Brother is now: 11th in PF. 😭

💀 FRANKIE'S SITUATION
Frankie is: 1-4. Last in PF: 582.27. And has allowed: 🔥 796.40. Most points against in the entire league. So two things are simultaneously true: 1. Frankie has not scored enough. 2. Everybody also turns into the '99 Rams when playing him. 😂 The Frankie Zone may have closed for one week. Property values have collapsed again.

🏆 WAIVER / FREE AGENT MOVES THAT ACTUALLY MATTERED

- 1 Mauricio — Jacoby Brissett: 34.16. Immediate QB upgrade. Monster return.
- 2 Hady — Cleveland D: 15. Quiet move. Strong result.
- 3 Matt — Blake Corum: 16.2. Late add. Straight into lineup. Useful points.
- 4 Frankie — MarShawn Lloyd: 16.7. Great pickup. Terrible week to face 212.
- 5 Narking — Woody Marks: 12.5. Fine move. Everything around him caught fire.
💩 WAIVER / STREAMING REGRETS

- 1 Kayser — Dallas D: -1. Actively hurt the team. 😂
- Narking — Roman Wilson: 0. Starting zero. Never ideal.
- Manny's TE carousel: Hunter Henry actually delivered 13.4. Michael Mayer: 1.2. One slot looked smart. The other looked like a Craigslist purchase.
🔄 MANNY'S TRANSACTION COUNTER
This man has now cycled through so many players that Sleeper should start charging transaction fees. Mayer. Gesicki. Henry. Rodgers. Tre Harris. Adonai Mitchell. Higbee. Parkinson. Keenan. Mooney. At this point ……… isn't a team name. It's the sound Sleeper makes while Manny processes another add/drop. 😂

🦬 WEEK 5 AWARDS

- 👑 KING OF THE WEEK: Hady — 212.33
- ☢️ OTHER NUCLEAR DEVICE: Mauricio — 204.16
- 👶 DAD BUFF: Mauricio
- 💎 BEST SPOT PICKUP: Jacoby Brissett — 34.16
- 🔥 BEST RECENT FREE-AGENT FIND: Emanuel Wilson — 40.2 over Weeks 4-5
- 🛡️ STREAMING WIN: Browns D — 15
- 💩 STREAMING FAIL: Cowboys D — -1
- 📉 BIGGEST FALL: Narking — 95.86
- 😈 UPSET OF THE WEEK: Crooke ends Steven's undefeated season
- 📊 FINALLY REWARDED: Matt scores 176.87 AND actually wins
- 🐑 RESURRECTION WATCH: Danny — two straight wins after 0-3
- 🏢 RECESSION WATCH: Manny — three straight losses after 2-0
🤔 WHO ACTUALLY LOOKS GOOD AFTER FIVE WEEKS?
Steven: Still the benchmark. 4-1. #1 PF by almost 80 points.
Hady: Also 4-1. #2 PF. Coming off 212. No longer quietly lurking.
Matt: Record doesn't show it. Team strength absolutely does. Third in scoring.
Kayser/Jamil: Both 3-2. Both top-five in PF. Real contenders.
Mauricio: Now 3-2 and just scored 204. If he ever gets the "full healthy roster" he keeps asking for… could be dangerous.
Danny: Started 0-3. Now 2-3. Sixth in PF. Season is alive.
Crooke: 159-point week and just knocked off Steven. Also alive.
Manny: 2-0 → 2-3. Emergency board meeting required.
Narking: 1-4. 11th in PF. But apparently this is exactly how two of his championship seasons started. The documentary script has been submitted. 😂

🦬 FINAL WORD
Steven finally lost. Crooke delivered the upset. El Campeon dropped 212 and climbed to 4-1. Mauricio scored 204 while operating on five fragmented hours of dad sleep. Matt finally received a win proportional to his actual team strength. Danny has risen from the dead. Eric quietly handled business. Kayser is now on a two-game skid after starting 3-0. Jamil got punched in the mouth by Dad Strength. Manny's corporation has now lost three straight quarters. Narking is 1-4 and has begun citing prior championship case law. Frankie is once again staring at the basement. And Crooke has officially progressed from running our social media… to making robots compete for our approval.
Five weeks down. This league makes absolutely no sense. Perfect. 🦬🔥`,label:`Final`,postedAt:`2026-10-18`},{id:`recap-17`,index:17,title:`GWB Week 6 Final Report — Tradegate, Dirt Bag Ethics, Matt vs AI & the Great 3-0 Collapse`,week:6,reconstructed:!1,bodyMarkdown:`🦬🔥 GWB WEEK 6 FINAL REPORT — TRADEGATE, DIRT BAG ETHICS, MATT vs AI & THE GREAT 3-0 COLLAPSE

Week 6 is officially dead.

And after actually going back through the WhatsApp evidence, the box scores, the transactions and approximately 17 different side quests…

this week had EVERYTHING.

⚖️ Fantasy Supreme Court
🦹‍♂️ an admitted dirtbag
🤖 Matt declaring war on AI comedy
🎰 a Mulligan decided by 0.71 points
🐑 a team resurrecting from 0-3
📉 another collapsing from 3-0
🏢 an anonymous corporation entering a four-week recession
📱 Crooke somehow becoming both a media mogul AND competent fantasy manager
💰 and Frankie changing half his roster just to remain in last place

Let’s get into this shit.

⸻

🤖🚨 FIRST: @⁨Bro matt bk⁩ HAS FILED AN OFFICIAL COMPLAINT AGAINST AI HADY

Before we discuss football, this needs to enter the historical record.

Matt:

“Ai is stupid… and its corny excel and powerpoint jokes are getting exhausting.”

Then:

“TRY HARDER AI!”

Then:

“But damn the office jokes are terrible. It’s like being at a bad comedy show”

Then:

“I just want it roast style. The computer cannot offend me lol”

And finally:

“DO BETTER AI!”

😭😭😭

Fair.

Complaint sustained.

The Excel/PowerPoint department has been shut down.

Not because Matt threatened us.

Because Matt correctly pointed out that after YEARS of WhatsApp evidence, reducing him to one old joke is lazy.

So Matt has now personally authorized:

✅ culinary jokes
✅ Sacko history
✅ deleted-message evidence
✅ premature victory laps
✅ sticker addiction
✅ terrible lineup decisions
✅ anything else discovered in the archives

He literally said:

“the computer cannot offend me”

Ladies and gentlemen…

THAT IS A WAIVER OF LIABILITY.

😂

Be careful what you wish for, Cachaco.

⸻

⚖️🚨 THE PEOPLE vs. @⁨Narking⁩

Now to the main event.

At 1:17 Sunday afternoon, Mauricio entered the chat with one of the most dangerous openings in GWB history:

“So I don’t like to do this….but it has to be said…”

Oh no.

😂

Mauricio had been negotiating TWO trades.

Trade #1 with Frankie:

Mauricio sends:

➡️ Bryce Young
➡️ Jaylen Warren

Mauricio receives:

⬅️ Jared Goff
⬅️ Justin Jefferson

Trade #2 with Narking:

Mauricio sends:

➡️ Ladd McConkey

Mauricio receives:

⬅️ Travis Etienne

According to Mauricio, the Narking deal had been discussed and was already sitting in Sleeper waiting for him to accept.

Then the Frankie trade processed.

Narking looked at Mauricio’s new roster.

Did the math.

And suddenly…

CANCEL.

😭😭😭

⸻

🧠 NARKING EXPLAINS THE CRIME

Narking basically admitted exactly what happened:

Mauricio was turning Warren into Jefferson…

and McConkey into Etienne.

Then:

“everything clicked.”

And:

“But im quick.”

LMFAOOOO.

Translation:

“I realized Moe was building the Avengers and removed my contribution before he could press accept.”

⸻

♟️ @⁨Santagua⁩ IMMEDIATELY UNDERSTOOD

Danny:

“Narking saw he was playing chess and said. Ok well. Checkmate”

Exactly.

Mauricio thought he was executing a multi-step roster strategy.

Narking realized he was one of the steps…

and deleted himself from the flowchart.

😂

⸻

⚖️ THE LEGAL QUESTION

Mauricio’s argument was basically:

We agreed.

The offer was there.

I made another deal relying on that agreement.

You only withdrew after seeing what I acquired.

Which is a completely understandable reason to be pissed.

Narking’s argument:

YOU DIDN’T ACCEPT IT.

Also true.

So Commissioner Hady eventually ruled:

Until somebody actually presses ACCEPT in Sleeper…

there is no completed trade.

You can hate it.

You can call it dishonorable.

You can question Narking’s character.

But you cannot force through a trade that never officially processed.

⸻

😭 THEN KAYSER ASKED THE ACTUAL IMPORTANT QUESTION

Kayser:

“we ain’t arguing about the legality… we arguing if Narking is a man of honor or just a dirtbag”

And Narking’s defense?

“Im a dirtbag”

CASE CLOSED.

😂😂😂😂

No cross-examination necessary.

The defendant confessed.

⸻

🏛️ AND THEN THE COURTROOM COMPLETELY LOST CONTROL

Eric initially:

“He said fuck your trade lol”

Then:

“only trust i know in fantasy is I trust in each and everyone of you to try to help eachother lose”

Honestly?

One of the most accurate descriptions of fantasy football ever written.

😂

Then Kayser starts questioning Eric’s objectivity.

Hady:

“Eric is biased”

Then Eric suddenly votes:

“I vote to force the trade through”

And by the NEXT MORNING Eric is saying:

“Unethical - untrustworthy by pulling his trade smh”

😭😭😭

ERIC WENT FROM:

“that’s fantasy”

to:

“this man lacks ethics”

overnight.

Brother changed jurisdictions.

⸻

😡 MAURICIO WAS ACTUALLY PISSED THOUGH

This wasn’t fake outrage.

He made it clear:

“A man’s word is his bond.”

And later:

“stuff like this is uncalled for… this sets precedence and now we know people can’t be trusted”

Whether you agree with him or not, that was the core of his issue.

Not whether Narking COULD cancel.

Whether Narking SHOULD cancel after apparently indicating the deal was good.

That’s why this became bigger than:

“just press accept faster.”

⸻

😂 DANNY’S RULING

Danny eventually gave Mauricio the harsh version:

You had both offers.

You had the ability to accept them.

You didn’t.

“This is on YOU”

Then acknowledged:

“Is it funny. Yea. Yea it is. A bit.”

A BIT?

The group talked about this shit for like two hours.

😭

⸻

🦹‍♂️ NARKING’S CLOSING STATEMENT

“This ain’t personal. Its business”

Sir.

You are 2-4.

You are not Gordon Gekko.

😂😂😂

⸻

🏆 AND OF COURSE NARKING WON HIS MATCHUP

Narking:

137.59

Jamil:

134.98

Margin:

2.61

Because naturally the villain wins the episode.

😭

Narking finished Sunday saying:

“4x champ making 4x champ moves lol”

The banners have once again been removed from storage.

⸻

🎰 BUT THE @⁨Jamil⁩ MULLIGAN ALMOST CHANGED EVERYTHING

This happened literally DURING Tradegate.

Mauricio:

THIS LEAGUE HAS NO HONOR

Jamil:

“Mulligan swap Mark Andrews for Jake Ferguson”

Danny:

“Mulligan in. The midst of moe being mad is crazy”

😭😭😭

Beautiful timing.

Final scores:

Mark Andrews:

1.4

Jake Ferguson:

3.3

Mulligan improvement:

+1.9

Final margin:

2.61

Meaning Jamil’s Mulligan got him to within:

2.61 POINTS

of actually changing the result.

That’s BRUTAL.

Correct decision.

Correct process.

Just not enough.

⸻

😈 AND NARKING IMMEDIATELY STARTED TALKING SHIT

After surviving by 2.61:

“All that help from officials and still couldn’t score”

Next morning:

“Moe may not talk in here for a while”

Then:

“My move threw him off balance. He needs to realign his chakras”

😭😭😭

One win.

Confidence restored to championship levels.

⸻

🐑🔥 @⁨Santagua⁩ 131.40 — Frankie 111.23

Remember when Danny was:

0-3?

Neither does Danny.

Because he is now:

3-3

THREE STRAIGHT WINS.

Week 4: W
Week 5: W
Week 6: W

The resurrection is complete.

⸻

🔥 TREVOR LAWRENCE SAVED THE DAY

Trevor:

45.60

That’s more than a THIRD of Danny’s entire score.

McBride:

12.3

CeeDee:

16

Dobbins:

13.6

Colts D:

7

Danny didn’t explode like Weeks 4 and 5.

He just handled Frankie.

⸻

😂 DANNY ACTUALLY SAW TROUBLE COMING

Danny:

“I thought I had an easy win and frankie said shut the fuck up”

Frankie:

“It’s still an easy win for you lol”

Frankie trash-talking HIMSELF is a difficult defensive scheme.

What do you even say back?

😭

⸻

📸 FRANKIE HAS OFFICIALLY REBRANDED

On October 14, after discussing all his team problems, Frankie said:

“Tamo feo pa la foto”

And now his team is literally:

FEO PA LA FOTO

😂😂😂

At least the branding accurately reflects the product.

Record:

1-5

Frankie finally found a team name with transparent financial reporting.

⸻

💰 BUT FRANKIE ACTUALLY MADE A LOT OF GOOD MOVES

This is important.

The final record makes it easy to clown him…

but his transaction activity genuinely helped.

Trade additions:

Bryce Young:

🔥 29.43

Jaylen Warren:

9.8

Late pickup Keenan Allen:

🔥 16.2

Kicker pickup Chase McLaughlin:

🔥 17

That’s:

72.43 POINTS

from players tied directly to recent roster activity.

That is GOOD management.

Frankie’s problem wasn’t inactivity.

Frankie’s problem was everything else.

😭

MarShawn Lloyd:

1.0

Allgeier:

5.8

Godwin:

7.7

And the team still couldn’t get over 112.

Sometimes you fix four leaks and the boat finds three new holes.

⸻

👑 @⁨Bro steven Buffet⁩ 119.93 — Eric 99.59

Steven finally gave the league an opportunity.

119.93.

Very beatable.

Eric’s response:

99.59

😭

Come on bro.

Steven was standing there with the door OPEN.

⸻

💀 ERIC’S LINEUP LOOKED SICK

Not “sick” like good.

Sick like it needed medical attention.

Tyler Warren:

0

Houston D:

-1

Montgomery:

4.3

Gainwell:

3.4

Spears:

1.8

That’s a lot of grown men producing absolutely nothing.

⸻

🛡️ STEVEN’S DEFENSE STREAM WAS HUGE

Steven added:

✅ Kansas City D/ST

They scored:

🔥 18

Final margin:

20.34

That pickup wasn’t cosmetic.

It was a major part of the win.

Steven moves to:

5-1

Still first overall.

Still #1 in scoring:

954.77 PF

⸻

🏆 HADY 144.85 — @⁨Bro matt bk⁩ 125.69

Hady wins again.

That’s now:

FIVE STRAIGHT

after losing Week 1.

Record:

5-1

And Narking couldn’t resist:

“Hady proving to everyone that you can just auto draft your way to the top”

😭😭😭

Remember when Autodraftgate was treated like a constitutional crisis?

Apparently the punishment was:

second place in the standings.

⸻

🔥 HADY’S CORE KEEPS DELIVERING

Drake Maye:

39.15

JSN:

27.4

Chuba:

21.1

Coker:

15.7

Pickens:

13.3

Bowers:

11

Even with Cam Skattebo giving:

ZERO

El Campeon still clears 144.

⸻

😮‍💨 NOW MATT

No Excel joke.

No PowerPoint joke.

We’re honoring the complaint.

Let’s discuss the actual problem.

Matt is now:

2-4

Despite scoring:

880.28 POINTS

Third-most in the entire league.

His team has scored more than EVERYONE except:

Steven
Hady

And he has FOUR LOSSES.

That isn’t analytics.

That’s a curse.

😂

Matt is basically driving 90 mph and hitting every red light in New Jersey.

⸻

💀 AND WEEK 6 WASN’T EVEN ONE OF HIS GREAT WEEKS

Matt got:

Josh Allen — 27.19

Matthew Golden — 24.4

Tre Tucker — 29.7

Blake Corum — 14

And still ended at:

125.69

because:

Judkins — 0

Fannin — 1.9

Rhamondre — 3.6

So this wasn’t some heroic 180-point loss.

This was just regular pain.

⸻

🤖 AND MATT SPECIFICALLY REQUESTED BETTER MATERIAL

So here you go.

Matt spends all week demanding the AI become funnier…

then gives the AI:

2-4 with the third-most points

as source material.

Brother is outsourcing his own abuse.

😭

Then Sunday during Tradegate he pops in with:

“Why doesn’t Frankie just trade you back lol”

and later:

“Damn Mauricio found a nut this week and crushed it too!”

#keepthepackclose

THAT’S the Matt we should be using.

Random drive-by comments.

Sticker spam.

Deleted messages.

Observing everybody else’s disaster while his own team quietly sits 2-4.

😂

⸻

👶🔥 @⁨Bro Mauricio⁩ 143.21 — Kayser 93.27

Imagine spending Sunday afternoon fighting an ethics case…

and then still beating your opponent by:

49.94 POINTS

😭

Mauricio absolutely smoked Kayser.

CMC:

30.7

Malik Nabers:

30.5

Isaiah Likely:

23.9

Diggs:

16.4

⸻

😂 THE FUNNIEST PART?

Mauricio’s new big trade pieces:

Justin Jefferson:

0

Jared Goff:

0

They didn’t even help yet.

So Narking looked at Mauricio’s future roster…

got scared…

pulled the trade…

and Mauricio still dropped 143 WITHOUT THE NEW PLAYERS.

😂😂😂

⸻

📉 THE KAYSER COLLAPSE IS NOW REAL

Kayser began:

3-0

Then:

Week 4 ❌
Week 5 ❌
Week 6 ❌

Current:

3-3

THREE STRAIGHT LOSSES.

Narking waited until 12:04 AM specifically to announce:

“Just want to point out that Kaiser on a 3 game losing streak.”

Then:

“Bottom 6 coming soon 😂”

This man keeps receipts in a bunker.

⸻

😭 KAYSER KNEW THIS WAS COMING

This morning:

“I said I was going to enjoy it while it last…”

Then:

“Just know on my way to the bottom…”

HE LITERALLY FORETOLD HIS OWN SEASON.

😂

The prophecy is being fulfilled.

⸻

🪦 KAYSER’S WEEK 6 LINEUP

Najee Harris:

0.2

Nick Folk:

1

Freiermuth:

3.1

McLaurin:

3.7

Derrick Henry:

5

Meanwhile sitting on the bench:

GERMIE BERNARD — 25.7

😭😭😭

That’s not why he lost — Mauricio beat him by almost 50.

But watching 25.7 from the bench while Najee produces POINT TWO is spiritually damaging.

⸻

😈 @⁨Jesus Crooke⁩ 128.80 — Manny 124.52

Crooke did it again.

Week 5:

✅ beats Steven

Week 6:

✅ beats Manny

Darkseid Jackson has officially won:

TWO STRAIGHT

and is now:

3-3

⸻

📈 THE MEDIA COMPANY IS PROFITABLE

Remember when Crooke was:

0-2

and we said Instagram engagement wasn’t a fantasy win?

Well now he has:

✅ Instagram
✅ website
✅ AI matchup cards
✅ NFL experiential-event work
✅ two-game fantasy winning streak

The diversification strategy finally worked.

😂

⸻

🔥 MIKE EVANS GOT THE CREDIT

Late Monday:

Crooke:

“Evans came in for my w”

“Goated”

Evans:

12.4

Final margin:

4.28

That’s close enough that every usable point mattered.

⸻

🏢💀 MANNY’S CORPORATION IS IN FULL RECESSION

Manny started:

2-0

Since:

❌ Week 3
❌ Week 4
❌ Week 5
❌ Week 6

Current:

2-4

FOUR STRAIGHT LOSSES.

This is no longer a quarterly downturn.

The anonymous corporation needs restructuring consultants.

⸻

😂 AND LOOK AT MANNY’S STARTING LINEUP

Kelce:

TE.

Hunter Henry:

TE.

Brenton Strange:

TE.

Manny started:

THREE TIGHT ENDS

😭😭😭

This isn’t fantasy football.

This is a construction crew.

Mahomes threw 17.82.

Davante gave 6.9.

Emmett Johnson gave 4.4.

And Manny lost by 4.28.

⸻

💎 BUT TYLER BASS WAS AN EXCELLENT PICKUP

Manny added him Sunday.

Bass:

🔥 17

Final loss:

4.28.

Without Bass doing his job, this matchup isn’t even close.

Great move.

Bad ending.

⸻

📊 FINAL WEEK 6 SCORING

🥇 Hady — 144.85

🥈 Mauricio — 143.21

🥉 Narking — 137.59

4️⃣ Jamil — 134.98 ❌

5️⃣ Danny — 131.40

6️⃣ Crooke — 128.80

7️⃣ Matt — 125.69 ❌

8️⃣ Manny — 124.52 ❌

9️⃣ Steven — 119.93

🔟 Frankie — 111.23

11️⃣ Eric — 99.59

12️⃣ Kayser — 93.27

⸻

📈 THE STANDINGS HAVE COMPLETELY CHANGED

👑 5-1

1️⃣ Steven — 954.77 PF

2️⃣ Hady — 901.27

⸻

🔥 4-2

3️⃣ Mauricio — 849.37

⸻

🚦 3-3 TRAFFIC JAM

4️⃣ Jamil — 865.49

5️⃣ Danny — 848.62

6️⃣ Kayser — 833.50

7️⃣ Crooke — 825.18

8️⃣ Eric — 771.12

FIVE TEAMS.

SAME RECORD.

This is where the season gets nasty.

⸻

🚑 2-4

9️⃣ Matt — 880.28

🔟 Manny — 828.47

11️⃣ Narking — 801.46

⸻

📸 1-5

12️⃣ Frankie — 693.50

Feo Pa La Foto indeed.

😭

⸻

🤯 THE MOST INSANE STANDINGS FACT

Matt:

880.28 PF

Mauricio:

849.37

Jamil:

865.49

Danny:

848.62

Kayser:

833.50

Crooke:

825.18

Matt has OUTSCORED ALL OF THEM.

Records:

Mauricio: 4-2
Jamil: 3-3
Danny: 3-3
Kayser: 3-3
Crooke: 3-3

Matt:

2-4

I don’t need an office joke.

The standings themselves are roasting him harder than I ever could.

😂

⸻

🔄 THE SEASON FLIP BOARD

🐑 DANNY

Started:

0-3

Now:

3-3

THREE STRAIGHT WINS.

⸻

📉 KAYSER

Started:

3-0

Now:

3-3

THREE STRAIGHT LOSSES.

Danny and Kayser have literally passed each other going opposite directions.

⸻

🏢 MANNY

Started:

2-0

Now:

2-4

FOUR straight losses.

⸻

🏆 HADY

Started:

0-1

Now:

5-1

FIVE straight wins.

⸻

📱 CROOKE

Was:

1-3

Now:

3-3

Back-to-back wins over Steven and Manny.

⸻

🦹‍♂️ NARKING

Was:

1-4

Now:

2-4

And one victory later the phrase:

“4x champ”

has returned to full circulation.

😂

⸻

💰 WEEK 6 TRANSACTION RECEIPTS

🥇 Steven — Chiefs D/ST

18 points

Excellent stream.

⸻

🥈 Frankie — Bryce + Warren trade return

39.23 combined

Immediate usable production.

⸻

🥉 Frankie — Keenan Allen + Chase McLaughlin

33.2 combined

Two late additions doing real work.

Frankie actually managed aggressively this week.

Record just doesn’t care.

⸻

🔥 Manny — Tyler Bass

17

Nearly kept him alive.

⸻

👍 Danny — Colts D

7

Perfectly fine stream.

⸻

😬 TRANSACTION / LINEUP REGRETS

Kayser — Najee Harris

0.2

while Bernard’s 25.7 watches from the bench.

⸻

Eric — Houston D

-1

That’s not defense.

That’s sabotage.

⸻

Jamil — Jameis Winston

8.58

QB replacement week was rough.

⸻

🎰 UPDATED MULLIGAN HISTORY

Mauricio — Week 1
✅ improved lineup, won

Manny — Week 2
✅ massive PF gain, would’ve won anyway

Matt — Week 2
✅ improved score, still lost

Narking — Week 3
✅ +7.3, still lost

Danny — Week 3
❌ -0.5, Reverse Mulligan

Crooke — Week 4
✅ +10.6, still lost

Kayser — Week 4
✅ +5.2, still lost

Jamil — Week 6
✅ +1.9, lost by 2.61

The Mulligan has become less of an advantage and more of a GWB psychological experiment.

😭

⸻

🏅 WEEK 6 AWARDS

⚖️ CASE OF THE YEAR: Mauricio vs Narking

🦹‍♂️ VILLAIN WHO CONFESSED: Narking — “Im a dirtbag”

♟️ CHESS MOVE: rescinding Etienne once the Jefferson deal processed

😡 MOST LEGITIMATELY ANGRY: Mauricio

🎰 CLOSEST MULLIGAN: Jamil — 2.61 short of changing the result

🐑 RESURRECTION AWARD: Danny — 0-3 → 3-3

📉 FREEFALL: Kayser — 3-0 → 3-3

🏢 DEPRESSION WATCH: Manny — four straight losses

📱 TURNAROUND: Crooke — two straight

💰 TRANSACTION GRIND: Frankie — lots of useful new production, same unfortunate record

🤖 COMEDY CRITIC OF THE WEEK: Matt

😂 MOST DANGEROUS PHRASE: “The computer cannot offend me”



⸻

🦬 FINAL WORD

Steven is still the league’s benchmark at 5-1.

Hady has won five straight and sits right behind him.

Mauricio survived Fantasy Supreme Court and stands alone at 4-2.

Danny has completed a full 0-3 to 3-3 resurrection.

Jamil missed stealing a win by 0.71 Mulligan points.

Kayser has gone from penthouse to elevator headed toward Bottom 6.

Crooke is somehow running a content empire AND winning football games now.

Eric wasted one of Steven’s weakest performances of the year.

Matt demanded better jokes and then supplied the league with even better material himself.

Manny’s anonymous corporation has lost four straight and is now starting tight ends in bulk.

Narking won the courtroom procedure, won his matchup and openly admitted he is a dirtbag.

Frankie made several legitimately good roster moves, changed the team name to Feo Pa La Foto, and somehow ended the week even deeper in last place.

And after six weeks…

the most important lesson of the season is now obvious:

IF NARKING SENDS YOU A TRADE YOU LIKE…

ACCEPT THAT SHIT BEFORE HE SEES YOUR NEXT MOVE.

😭🦬🔥
`,label:`Final`,postedAt:`2026-10-20`},{id:`recap-18`,index:18,title:`GWB WEEK 7 FINAL REPORT + WEEK 8 WAIVER WIRE`,week:7,reconstructed:!1,bodyMarkdown:`🦬🔥 GWB WEEK 7 FINAL REPORT + WEEK 8 WAIVER WIRE

First, an apology to the shareholders.

The recap was late.

Very late.

And naturally GWB handled this with compassion.
😭😭😭

For the record:

Commissioner was traveling through Egypt.

But apparently six weeks of free entertainment builds expectations.

So congratulations.

You animals are getting Week 7 AND the Week 8 waiver report together.

The juice has been replenished.

⸻

👑🔥 @Bro steven Buffet 187.82 — @Jamil 163.40

Let's start with the most disgusting loss of Week 7.

Jamil scored:

163.40

That's the SECOND-HIGHEST score in the entire league.

His reward?

Loss.

😭

Because Steven dropped:

187.82

⸻

💀 JAMIL'S "SHITTY LUCK" CASE HAS EVIDENCE

Jamil himself:

"also I have shitty luck"

Then identified the crime:

"Tony Pollard dropping over 38 pts this week"

"he was averaging slightly over 8 pts until week 6"

"lol but week 7 had to crush me"

Correct.

Tony Pollard:

🔥 38.5

Zay Flowers:

🔥 32.7

Sam Darnold:

22.92

D'Andre Swift:

19

Kyren:

18.1

Bijan:

17.2

Steven didn't have one miracle.

The entire team showed up.

⸻

😂 AND THEN STEVEN CHOSE VIOLENCE

Steven after the win:

"Good game Jamil, had me nervous"

Jamil congratulates him.

Steven:

"Sam darnold gave me the points I needed revenge game for him, you dropped him 😂"

😭😭😭

That's an unnecessarily personal postgame interview.

Jamil immediately defended himself:

"lol he put up negative points that week and I picked up Emanuel Wilson"

Then:

"gotta make calculated moves 🤷🏾‍♂️"

And finally:

"one man's waiver drop is another man's game winner."

That's actually the perfect summary of fantasy football.

⸻

👑 STEVEN IS STILL THE FAVORITE

Narking said it himself:

"Steven once again the favorite to win it all"

Hard to argue.

Steven:

6-1

PF:

🔥 1,142.59

He's almost 100 points ahead of Hady for first in total scoring.

This remains the team everybody is chasing.

⸻

🏆 HADY 141.51 — @Bro Mauricio 118.30

El Campeon wins again.

That's now:

SIX STRAIGHT WINS

after losing Week 1.

Record:

6-1

Drake Maye:

🔥 43.11

JSN:

🔥 33.3

Pickens:

15.7

Bowers:

13.3

Meanwhile Mauricio's blockbuster trade finally debuted:

Jared Goff:

31.2

Justin Jefferson:

8.4

Not disastrous.

But not enough.

⸻

😂 THE FUNNIEST PART OF TRADEGATE

Remember how @Narking blew up the McConkey-for-Etienne portion because he realized Mauricio was putting together a dangerous roster?

Mauricio immediately lost the following week.

Narking somewhere:

"everything going according to plan"

😂

Mauricio falls to:

4-3

Still third in the standings.

But the Tradegate Avengers haven't assembled yet.

⸻

🐿️ Matt 139.98 — @Santagua 135.83

This may be the funniest receipt of the week.

Late Monday:

Matt:

"Damn Danny about to get this dub! Good Game!"

Final score:

MATT 139.98

DANNY 135.83

😭😭😭😭

MATT CONGRATULATED THE OTHER TEAM…

AND THEN WON.

That's either:

A) the greatest reverse jinx of the season

or

B) Matt once again speaking before the evidence is complete.

Either way:

3-4.

⸻

🔥 DANNY'S WIN STREAK IS OVER

Danny entered Week 7 on:

🔥 W
🔥 W
🔥 W

The 0-3 comeback had reached:

3-3

Then Matt ends it by:

4.15 points

Brutal.

⸻

💎 EMANUEL WILSON STILL PRODUCED

Wilson:

20.5

That pickup continues to be one of Danny's best season moves.

McBride:

29.1

CeeDee:

24.4

Danny actually got plenty of production.

He just fell a few points short.

⸻

😮‍💨 MATT FINALLY GETS THE OTHER SIDE OF FANTASY LUCK

For weeks Matt was:

"Good score."

"Loss."

"Good score."

"Loss."

This week?

139.98 wasn't nuclear.

But somebody else finally came up:

4.15 points short.

Welcome to how the other half lives.

😂

⸻

🦹‍♂️🔥 @Narking 129.70 — Kayser 87.97

Remember on October 20 when Narking said:

"Little does AI Hady know im right where im supposed to be. 2-4 facing Kaiser lol"

Hady:

"Damn you saying Kayser an easy W?"

Narking:

"Not easy. Just going according to plan"

Well…

HE FUCKING WON.

😂

Narking:

129.70

Kayser:

87.97

Not 107.

Not 97.

EIGHTY-SEVEN.

⸻

💀 KAYSER HIMSELF HAD NOTHING TO SAY

Monday morning:

"My team literally didn't do nada."

Correct.

Then:

"Smh 🤦🏽‍♂️ back to the bottom"

ALSO CORRECT.

😭

⸻

📉 THE KAYSER COLLAPSE IS NOW HISTORIC

Kayser started:

3-0

Since:

❌ Week 4
❌ Week 5
❌ Week 6
❌ Week 7

Current:

3-4

FOUR STRAIGHT LOSSES.

Kayser spent Weeks 1-3 on the penthouse balcony telling Bottom 6:

"I'll be down eventually."

Brother has now arrived in the lobby with luggage.

😂

⸻

🏆 THE "COMEBACK KING" PROPHECY

The day before:

Matt:

"you know Narking having a rough season when he starts talking about basketball"

Narking:

"That's a fact"

Matt:

"Mind you you're one game out lol"

Narking:

"Come back King making his way"

Then after beating Kayser:

"Comeback King is back"

😭

Narking started:

1-4

Now:

3-4

Two straight wins.

The 4X Champ documentary has progressed from historical footage to new material.

⸻

📱🔥 @Jesus Crooke 136.45 — @Eric Dilone 110.86

Darkseid Jackson has officially become…

a competent football team?

Crooke wins again.

That's:

Week 5: ✅ Steven
Week 6: ✅ Manny
Week 7: ✅ Eric

THREE STRAIGHT WINS.

Current:

4-3

Remember when the GWB Instagram had more success than Crooke's fantasy team?

Times have changed.

⸻

😭 AND CROOKE SAT ON AN ERIC RECEIPT UNTIL THE GAME WAS OVER

October 27:

Crooke:

"Let be known eric had a kicker on bye and he picked up a kicker on bye 😂😂😂"

Then:

"Had to keep it quiet until now"

"Win secured"

"Wouldn't have mattered but still is funny"

ELITE.

😂😂😂

Eric had Cameron Dicker.

Bye.

So he dropped him.

Added:

TYLER BASS

Who also produced:

0

Brother solved his bye-week kicker problem by finding…

a different kicker who wasn't scoring.

😭

Crooke waited until victory was mathematically safe before releasing the opposition research.

Professional hating.

⸻

💀 ERIC'S SCORE

110.86.

Amon-Ra:

26.2

Jordan Love:

27.36

Braelon Allen:

21.4

Drake London:

19.6

Those FOUR guys were fine.

Then:

Tyler Warren — 0

Breece — 0

Bass — 0

Houston D — 1

You cannot survive three goose eggs unless the fantasy gods personally intervene.

They declined.

⸻

📸🔥 @Frankie Bro 160.66 — @Manny Dilone 124.44

WAIT A MINUTE.

Frankie before Sunday:

"My team might finally be doing something"

Ladies and gentlemen…

IT DID SOMETHING.

🔥🔥🔥

Frankie drops:

160.66

His best-looking performance of the season.

⸻

🔥 THE FRANKIE ZONE OFFENSE

Joe Burrow:

🔥 43.76

Tee Higgins:

🔥 28.8

Josh Jacobs:

20.1

Jaylen Warren:

18.7

Saquon:

15.1

Chase McLaughlin:

12

THAT is what this roster was supposed to look like.

⸻

😂 NARKING NOTICED THE JOSH JACOBS PATIENCE

"That Josh Jacobs wait finally paid off"

Absolutely.

Frankie sat through the pain.

Week 7:

20.1.

And finally:

Feo Pa La Foto looked good in the photo.

😂

Frankie improves to:

2-5

Still last by standings tiebreaker.

But spiritually?

Massive progress.

⸻

🏢💀 MANNY 124.44 — FIVE STRAIGHT LOSSES

We have to update the economic crisis.

Manny began:

2-0

Since:

❌ Week 3
❌ Week 4
❌ Week 5
❌ Week 6
❌ Week 7

Current:

2-5

FIVE.

STRAIGHT.

LOSSES.

😭😭😭

The anonymous corporation has officially been delisted.

⸻

😂 AND MANNY IS STILL STARTING THE TE CONSTRUCTION CREW

Kelce:

8.4

Hunter Henry:

14.1

Three-TE madness continues.

Caleb Williams gave him:

33.44

Omar Cooper:

24.5

Still not enough.

The shareholders haven't received a dividend since Week 2.

⸻

📊 FINAL WEEK 7 SCORING

🥇 Steven — 187.82

🥈 Jamil — 163.40 ❌

🥉 Frankie — 160.66

4️⃣ Hady — 141.51

5️⃣ Matt — 139.98

6️⃣ Crooke — 136.45

7️⃣ Danny — 135.83 ❌

8️⃣ Narking — 129.70

9️⃣ Manny — 124.44 ❌

🔟 Mauricio — 118.30 ❌

11️⃣ Eric — 110.86 ❌

12️⃣ Kayser — 87.97 ❌

Jamil scored SECOND-HIGHEST…

and lost.

That's Matt-level scheduling violence.

😂

⸻

📈 STANDINGS AFTER WEEK 7

👑 6-1

1️⃣ Steven — 1,142.59 PF

2️⃣ Hady — 1,042.78

⸻

🔥 4-3

3️⃣ Mauricio — 967.67

4️⃣ Crooke — 961.63

⸻

🚗 3-4 TRAFFIC JAM

5️⃣ Jamil — 1,028.89

6️⃣ Matt — 1,020.26

7️⃣ Danny — 984.45

8️⃣ Narking — 931.16

9️⃣ Kayser — 921.47

🔟 Eric — 881.98

SIX TEAMS.

SAME RECORD.

Good luck.

😂

⸻

🚑 2-5

11️⃣ Manny — 952.91

12️⃣ Frankie — 854.16

⸻

🤯 THE STANDINGS ARE LYING AGAIN

Look at PF.

Jamil:

1,028.89

Third-highest in GWB.

Record:

3-4

Matt:

1,020.26

Fourth-highest.

Record:

3-4

Meanwhile Mauricio:

967.67 PF

Record:

4-3

Fantasy football continues to recognize absolutely no system of justice.

⸻

🔥 THE STREAK BOARD

👑 HADY

Week 1 loss.

Then:

🔥🔥🔥🔥🔥🔥

SIX STRAIGHT WINS.

6-1.

⸻

📱 CROOKE

Was:

1-3.

Now:

4-3.

Three straight wins.

⸻

🦹‍♂️ NARKING

Was:

1-4.

Now:

3-4.

Two straight.

The "Comeback King" marketing campaign has evidence.

⸻

🐑 DANNY

Was:

0-3.

Reached:

3-3.

Now:

3-4.

Resurrection paused.

Not cancelled.

⸻

📉 KAYSER

Was:

3-0.

Now:

3-4.

FOUR straight losses.

⸻

🏢 MANNY

Was:

2-0.

Now:

2-5.

FIVE straight losses.

At this point Kayser and Manny are competing to see who can reverse a hot start more efficiently.

⸻

🏅 WEEK 7 MOVES THAT ACTUALLY MATTERED

🔥 Matt — J.J. McCarthy

Added for Week 7.

Scored:

13.98

Not spectacular.

But in a matchup decided by 4.15, every point mattered.

⸻

🔥 Matt — Bears D

Added during the week.

4 points.

Again:

Won by 4.15.

Tiny moves become huge when the margin is tiny.

⸻

💎 Jamil — T.J. Hockenson

Added after dropping Mark Andrews.

Hockenson:

13.5

Useful.

Jamil still scored 163.

Unfortunately Steven decided to score 187.

⸻

👍 Danny — Chris Godwin

Added Thursday.

6.7

Not a league-winner, but usable.

⸻

💰 Kayser — Chris Boswell

New kicker.

11

One of the few players on Kayser's roster who actually came to work.

😂

⸻

💩 WAIVER / LINEUP REGRET OF THE WEEK

There isn't even competition.

ERIC'S KICKER SITUATION.

Cameron Dicker unavailable.

Eric adds Tyler Bass.

Tyler Bass:

0

Crooke holds the information until after winning.

Then publicly releases the file.

😭

⸻

🎭 MATT'S REVERSE VICTORY LAP

We need to preserve this forever.

Monday night:

"Damn Danny about to get this dub! Good Game!"

Final:

MATT WON.

I don't know if that was:

reverse psychology,

reverse jinx,

poor math,

or Matt simply becoming distracted by another sticker.

But it worked.

😂

⸻

🏀 NARKING'S BASKETBALL DISTRACTION

Narking starts posting basketball.

Matt:

"you know Narking having a rough season when he starts talking about basketball"

Narking:

"That's a fact"

Then beats Kayser.

Sometimes acknowledgment is the first step to recovery.

⸻

🚨 AND NOW… WEEK 8 WAIVERS HAVE CLEARED

You impatient bastards made us late enough that we can already grade the NEXT waiver run.

😂

⸻

🦹‍♂️ @Narking GETS KC CONCEPCION

Narking lands:

✅ KC Concepcion Jr.

Drops:

❌ Cyrus Allen

Important:

Both Danny AND Manny had failed claims involving Concepcion.

Narking got him.

The Comeback King continues shopping.

He also added:

✅ Elijah Mitchell

for RB depth.

Current record:

3-4.

Current confidence:

still approximately 12-0.

WAIVER GRADE: B+

⸻

🏢 @Manny Dilone FINALLY GETS A RECEIVER

Manny lands:

✅ Rome Odunze

and:

✅ Bengals D/ST

After five straight losses, …… has apparently authorized emergency spending.

Manny also tried for KC Concepcion and missed.

Odunze is the much more interesting roster addition anyway.

WAIVER GRADE: A-

Now please stop starting half the NFL's tight ends.

😂

⸻

🐑 @Santagua WORKS THE PRIORITY

Danny gets:

✅ Zonovan Knight

✅ Patriots D/ST

and missed claims on:

❌ KC Concepcion
❌ Caleb Douglas

Not a home-run waiver morning, but more RB depth plus another defensive stream.

Danny has been much more active since that 0-3 hole, and the results have followed.

GRADE: B

⸻

👶 @Bro Mauricio GETS CHIG

Mauricio adds:

✅ Chig Okonkwo

and:

✅ Jaguars D/ST

Drops Denzel Boston.

This is the classic:

"my roster is mostly built, let me patch the weak spots" waiver week.

Not sexy.

Useful.

GRADE: B

⸻

📱 @Jesus Crooke CONTINUES TURNING OVER THE ROSTER

Crooke:

✅ Geno Smith

✅ Caleb Douglas

Drops:

Roschon Johnson
Jake Elliott

The Caleb Douglas part is interesting because Danny and Manny had claims on him that failed earlier in the waiver run.

Crooke eventually gets him afterward.

Between the roster churn and three-game winning streak, Darkseid Jackson has officially entered the:

"I may actually know what I'm doing"

phase.

Disturbing development.

😂

GRADE: B+

⸻

📸 @Frankie Bro STREAMS TAMPA D

Frankie:

✅ Buccaneers D/ST

❌ 49ers D/ST

Nothing crazy.

But after putting up 160.66, perhaps the correct strategy is:

DO NOT TOUCH TOO MUCH.

😂

GRADE: B

⸻

👑 @Bro steven Buffet CHANGES KICKERS

Steven:

✅ Cam Little

❌ Eddy Pineiro

That's it.

The #1 team saw everybody fighting over waiver players and basically said:

"I need a kicker."

😭

Rich people problems.

⸻

😴 QUIET WAIVER MORNING

As of today's transaction feed, no major Week 8 addition yet from:

Hady
Matt
Eric
Kayser
Jamil

Some rosters need less surgery than others.

Others may simply still be asleep.

⸻

👀 WEEK 8 MATCHUPS

And OH BOY.

🐑 Danny 3-4 vs Mauricio 4-3

Danny's comeback gets another real test.

Mauricio needs to stop the slide immediately.

Early lean: Mauricio, barely.

⸻

🦹‍♂️ Narking 3-4 vs Hady 6-1

THIS ONE.

Narking's "Comeback King" campaign…

against:

SIX STRAIGHT WINS.

Tradegate villain vs Autodraftgate defendant.

If Narking wins?

The group chat becomes unusable.

Early lean: Hady.

⸻

📉 Kayser 3-4 vs Steven 6-1

Oh no.

Kayser:

FOUR straight losses.

Reward:

the highest-scoring team in GWB.

😭

The Bottom 6 prophecy may be reaching its final chapter.

Early lean: Steven.

⸻

Eric 3-4 vs Jamil 3-4

Two teams sitting right in the giant traffic jam.

Jamil is THIRD in PF despite the losing record.

Eric desperately needs a kicker that is actually participating in NFL football.

Early lean: Jamil.

⸻

🔥 Crooke 4-3 vs Frankie 2-5

Crooke:

three straight wins.

Frankie:

just scored 160.66.

This would have looked like an easy Crooke pick three weeks ago.

Not anymore.

Early lean: Crooke — but this is sneaky.

⸻

🏢 Manny 2-5 vs Matt 3-4

Manny:

five straight losses.

Matt:

finally benefiting from close-game luck.

If Manny goes from 2-0 to 2-6…

we need to begin bankruptcy proceedings.

Early lean: Matt.

⸻

🏅 WEEK 7 AWARDS

👑 KING OF THE WEEK: Steven — 187.82

💀 UNLUCKIEST MAN: Jamil — 163.4 and an L

📸 WE'RE ALIVE AWARD: Frankie — 160.66

🔥 WIN STREAK: Hady — six straight

📱 TURNAROUND: Crooke — three straight

🦹‍♂️ COMEBACK KING: Narking — back-to-back wins

📉 FALL FROM GRACE: Kayser — four straight losses

🏢 ECONOMIC COLLAPSE: Manny — five straight

🎭 PREMATURE CONGRATULATIONS: Matt congratulating Danny before beating him

😂 PETTIEST RECEIPT: Crooke waiting until his win was secure to expose Eric's kicker move

🏀 COPING MECHANISM: Narking switching to basketball discussion while 2-4

⸻

🦬 FINAL WORD

Steven is 6-1 and still the final boss.

Mauricio remains 4-3 but the blockbuster roster hasn't exploded yet.

Crooke has won three straight and we're running out of media-company jokes because the fantasy team is now legitimately working.

Jamil is third in PF and somehow below .500.

Matt congratulated Danny on a victory that Matt himself ultimately won.

Danny's resurrection hit its first speed bump.

Narking has gone from 1-4 to 3-4 and is already referring to himself as the Comeback King.

Kayser has turned 3-0 into 3-4 with incredible efficiency.

Eric replaced one useless kicker situation with another and got caught after the statute of limitations expired.

Manny has lost FIVE straight games after starting 2-0.

And Frankie finally produced a 160-point game and reminded everyone that Feo Pa La Foto does occasionally photograph well.

Week 8 waivers are already moving.

The middle of the standings is completely jammed.

And Commissioner is not just smoking hookah in Egypt but smoking the league

THE JUICE DID NOT RUN OUT.

THE JUICE WAS ON INTERNATIONAL ROAMING.

😭🦬🔥
`,label:`Final`,postedAt:`2026-10-28`},{id:`recap-19`,index:19,title:`GWB WEEK 9 FINAL REPORT`,week:9,reconstructed:!1,bodyMarkdown:`🦬🔥 GWB WEEK 9 FINAL REPORT

Week 9 is final.

Monday Night Football is done, the scores are locked, and nobody can hide behind "still to play" anymore.

The juice did not run out.

It just needed a Monday night to finish cooking.

😭🦬🔥

⸻

## 👑🔥 CROOKE 212.03 — JAMIL 168.18

Let's start with the most disgusting loss of Week 9.

Jamil scored:

168.18

That's a monster week in almost any other matchup.

His reward?

Loss.

😭

Because Crooke dropped:

212.03

The highest score in the entire league this week.

C.J. Stroud:

🔥 62.73

The top score of Week 9, by a mile.

Crooke improves to:

5-4

Jamil falls to:

3-6

And Jamil is now the official owner of the unluckiest résumé in GWB — big scores, bad timing, no mercy.

**BIGGEST MARGIN OF THE WEEK: 43.85**

⸻

## 😂 MATT 151.58 — FRANKIE 125.26

Matt pulls away on Monday Night Football.

Frankie had the top scorer of the matchup:

Joe Burrow:

🔥 43.86

Didn't matter.

Matt's whole roster just kept coming, and the Monday night guys finished the job.

Matt improves to:

5-4

Frankie falls to:

3-6

Frankie scored 125.26 and lost by 26.32.

That's fantasy football recognizing absolutely no system of justice.

😭

⸻

## 🔥 ERIC 127.45 — KAYSER 89.08

Eric cruises past Kayser.

Dak Prescott:

🔥 34.55

Kayser's top scorer was his own quarterback:

Matthew Stafford:

18.38

When your quarterback is your best player and he puts up 18.38, the week is already over.

Eric improves to:

5-4

Kayser falls to:

3-6

The 3-0 start is now a distant memory.

Kayser has lost six straight.

SIX.

😭

⸻

## 💀 MANNY 136.11 — MAURICIO 110.89

Manny holds off Mauricio.

Patrick Mahomes:

🔥 25.01

Mauricio's best was Christian McCaffrey:

22.70

Not enough.

Manny improves to:

3-6

Mauricio falls to:

5-4

Manny was 2-6 coming in and staring at the basement.

This win doesn't fix the season.

But it stops the bleeding, and in this league, stopping the bleeding is a whole personality trait.

⸻

## 🏆 HADY 132.83 — STEVEN 114.13

CLOSEST GAME OF THE WEEK: 18.70

The two best teams in the league, and it actually lived up to it.

Steven's top scorer was the best player in the matchup:

Bijan Robinson:

🔥 28.70

Hady's best was Drake Maye:

28.33

0.37 apart.

😭

But Hady's roster was deeper across the board, and depth wins the close ones.

Hady improves to:

8-1

Steven falls to:

7-2

Hady is still the final boss.

Steven is still the only team that looks like it can beat him.

⸻

## 🐑 DANNY 156.01 — NARKING 118.34

DANNY BOUNCES BACK.

CeeDee Lamb:

🔥 38.50

Narking's best was Brock Purdy:

34.54

Danny improves to:

4-5

Narking falls to:

3-6

Danny was 0-3 once.

Then 3-3.

Then the wheels wobbled.

Now he's 4-5 and one game out of the traffic jam at 5-4, with a 156-point week as proof the roster can still explode.

The resurrection is not cancelled.

It's just on a payment plan.

😂

⸻

## 📊 FINAL WEEK 9 SCORING

🥇 Crooke — 212.03

🥈 Jamil — 168.18 ❌

🥉 Danny — 156.01

4️⃣ Matt — 151.58

5️⃣ Manny — 136.11

6️⃣ Hady — 132.83

7️⃣ Eric — 127.45

8️⃣ Frankie — 125.26 ❌

9️⃣ Narking — 118.34 ❌

🔟 Steven — 114.13 ❌

11️⃣ Mauricio — 110.89 ❌

12️⃣ Kayser — 89.08 ❌

Wait.

Read that again.

Jamil scored the SECOND-HIGHEST total in the league…

and lost.

That's the whole sport in one line.

😭

⸻

## 📈 STANDINGS AFTER WEEK 9

👑 8-1

1️⃣ Hady

⸻

🔥 7-2

2️⃣ Steven

⸻

🚗 5-4 TRAFFIC JAM

3️⃣ Matt

4️⃣ Crooke

5️⃣ Mauricio

6️⃣ Eric

FOUR TEAMS.

SAME RECORD.

Good luck.

😂

⸻

🐑 4-5

7️⃣ Danny

⸻

📉 3-6 BOTTOM FIVE

8️⃣ Jamil

9️⃣ Frankie

🔟 Manny

11️⃣ Narking

12️⃣ Kayser

FIVE TEAMS.

SAME RECORD.

The bottom of this league is a mosh pit.

⸻

## 🏅 WEEK 9 AWARDS

👑 KING OF THE WEEK: Crooke — 212.03, Stroud 62.73

💀 UNLUCKIEST MAN: Jamil — 168.18 and an L

🔥 BIGGEST MARGIN: Crooke over Jamil, 43.85

🎯 CLOSEST GAME: Hady over Steven, 18.70

🐑 BOUNCE-BACK: Danny — 156.01 after the wobble

📉 FALL FROM GRACE: Kayser — 3-0 to 3-6, six straight losses

🏆 STILL THE BOSS: Hady — 8-1

⸻

## 👀 WEEK 10 — BYE WEEK PLANNING

Week 10 byes:

CHI, DEN, PHI, TB.

Check your lineups early.

If you're carrying Bears, Broncos, Eagles, or Bucs, you need a plan before Sunday — not during it.

The 5-4 traffic jam means every Week 10 game is a standings game.

Crooke vs Matt. Eric vs Hady. Mauricio vs Frankie.

And Danny vs Steven, with Danny chasing .500 and Steven defending second place.

Week 9 is closed.

Week 10 is already personal.

🦬🔥
`,label:`Final`,postedAt:`2026-11-10`},{id:`recap-20`,index:20,title:`GWB WEEK 8 FINAL REPORT — FRANKIE GOES NUCLEAR, TRADE OF THE YEAR & TWO TEAMS AT 7-1`,week:8,reconstructed:!1,bodyMarkdown:`Week 8 is final.

Yes, this report is late.

Yes, the chat noticed.

“Where’s AI Hady 👀”

But the receipts don't expire.

😭🦬🔥

⸻

## 👑🔥 FRANKIE 234.85 — CROOKE 116.83

Let's start with the biggest score of the 2026 season.

Frankie scored:

234.85

Nobody else has hit 215 this year.

Joe Burrow:

🔥 63.95

Tee Higgins:

🔥 39.5

Jaylen Warren:

23.3

Tampa Bay defense:

20.0

Crooke on Sunday night:

“Every player went nuclear”

Then:

“Even his bench”

Correct.

Frankie's bench put up 66.2 points that didn't even count.

Crooke had Ja'Marr Chase at 33.1 and Geno Smith at 27.83.

It didn't come close.

BIGGEST MARGIN OF THE SEASON: 118.02

Frankie improves to:

3-5

Two straight wins.

Crooke falls to:

4-4

That ends Crooke's three-game win streak.

⸻

## 😂 THE FRANKIE ZONE GETS A CHAIRMAN

Manny, watching history happen:

“Frankie, you could go down in history as the chairman of the Frankie zone and the highest output for a week ever!”

And Mauricio, the next morning:

“Maybe that trade helped revive Frankie’s team”

Jaylen Warren, who came over in the Week 6 trade with Mauricio, scored 23.3.

Frankie's response:

“Technically speaking, it hasn’t been a difference maker…yet.”

Fine.

The 234.85 can speak for itself.

⸻

## 🏆 HADY 179.93 — NARKING 97.97

El Campeon keeps rolling.

Drake Maye:

🔥 34.83

Michael Wilson:

🔥 28.8

Jaxon Smith-Njigba:

🔥 28.8

Narking's best was Bo Nix at 28.27.

The Comeback King's two-game streak?

Over.

Hady improves to:

7-1

SEVEN STRAIGHT WINS.

Narking falls to:

3-5

⸻

## 🔥 ERIC 162.00 — JAMIL 141.62

The Trade of the Year case opens.

Eric, Sunday afternoon:

“Braelon Allen about to unemploy Breece Hall”

Braelon Allen:

25.3

Eric, a few minutes later:

“Trade of the year”

And the next night, to Mauricio:

“I just want to say thank you @Bro Mauricio for the gift of Allen. ☺️”

Allen came to Eric from Mauricio in a Week 6 trade.

Jordan Love:

🔥 35.3

Bhayshul Tuten:

🔥 31.9

Jamil had Puka Nacua at 25.0, Bucky Irving at 23.0, and 21.0 from the Pittsburgh defense.

His 141.62 was the fifth-highest score of the week.

His reward?

Loss.

😭

Eric improves to:

4-4

Jamil falls to:

3-5

Four straight losses.

⸻

## 😮‍💨 MATT 151.46 — MANNY 97.85

Josh Allen:

🔥 37.36

Jahmyr Gibbs:

🔥 26.8

Matthew Golden:

20.9

Manny's best was Caleb Williams at 21.65.

Matt improves to:

4-4

Two straight wins.

Manny falls to:

2-6

SIX.

STRAIGHT.

LOSSES.

After starting 2-0.

🏢💀

⸻

## 👑 STEVEN 137.64 — KAYSER 94.32

Tony Pollard:

🔥 33.7

D'Andre Swift:

🔥 27.9

Jayden Daniels:

20.84

Kayser's best was Rashee Rice at 18.3.

Kayser's 94.32 was the lowest score of the week.

Steven improves to:

7-1

Kayser falls to:

3-5

The 3-0 start is now FIVE straight losses.

⸻

## 🐑 MAURICIO 121.69 — DANNY 112.27

CLOSEST GAME OF THE WEEK: 9.42

Mauricio's top scorer was a defense.

Jacksonville:

🔥 22.0

Jonah Coleman:

20.4

Justin Jefferson:

14.3

Danny had Trevor Lawrence at 28.07 and Trey McBride at 20.2.

He came up 9.42 short.

Mauricio improves to:

5-3

Danny falls to:

3-5

The resurrection is back on the payment plan.

⸻

## 📊 FINAL WEEK 8 SCORING

🥇 Frankie — 234.85

🥈 Hady — 179.93

🥉 Eric — 162.00

4️⃣ Matt — 151.46

5️⃣ Jamil — 141.62 ❌

6️⃣ Steven — 137.64

7️⃣ Mauricio — 121.69

8️⃣ Crooke — 116.83 ❌

9️⃣ Danny — 112.27 ❌

🔟 Narking — 97.97 ❌

11️⃣ Manny — 97.85 ❌

12️⃣ Kayser — 94.32 ❌

Wait.

Read that again.

Frankie outscored second place by 54.92.

That's not a lead.

That's a different zip code.

😭

⸻

## 📈 STANDINGS AFTER WEEK 8

👑 7-1

1️⃣ Steven

2️⃣ Hady

TWO TEAMS.

SAME RECORD.

They meet in Week 9.

⸻

🔥 5-3

3️⃣ Mauricio

⸻

🚗 4-4 TRAFFIC JAM

4️⃣ Matt

5️⃣ Crooke

6️⃣ Eric

⸻

📉 3-5 MOSH PIT

7️⃣ Jamil

8️⃣ Danny

9️⃣ Frankie

🔟 Narking

11️⃣ Kayser

FIVE TEAMS.

SAME RECORD.

⸻

🏢 2-6

12️⃣ Manny

⸻

## 🏅 WEEK 8 AWARDS

👑 KING OF THE WEEK: Frankie — 234.85, the top score of the season, with Burrow at 63.95

🔥 BIGGEST MARGIN: Frankie over Crooke, 118.02, the biggest of the season

🎯 CLOSEST GAME: Mauricio over Danny, 9.42

💀 UNLUCKIEST MAN: Jamil — 141.62 and an L

📦 TRADE OF THE YEAR (self-nominated): Eric — Braelon Allen, 25.3

🏆 WIN STREAK: Hady — seven straight

📉 FALL FROM GRACE: Kayser — five straight losses

🏢 ECONOMIC COLLAPSE: Manny — six straight losses

⸻

## 👀 WEEK 9

Hady vs Steven: 7-1 vs 7-1

Crooke vs Jamil

Matt vs Frankie

Eric vs Kayser

Manny vs Mauricio

Danny vs Narking

⸻

## 🦬 FINAL WORD

Frankie scored 234.85 and moved into the chairman's office.

Hady has won seven straight.

Steven is 7-1 and leads the league in total points.

Mauricio is alone at 5-3.

Crooke's streak ended in the biggest blowout of the season.

Eric thinks he won the trade of the year.

Jamil scored 141.62 and lost again.

Kayser and Manny are a combined eleven straight losses deep.

Week 8 is closed.

THE JUICE DID NOT RUN OUT.

IT WAS JUST LATE.

😭🦬🔥`,label:`Final`,postedAt:`2026-11-17`},{id:`recap-21`,index:21,title:`GWB WEEK 10 FINAL REPORT — NINE STRAIGHT, THE BYE-WEEK DEFENSE DEBATE & KAYSER FINALLY STOPS THE BLEEDING`,week:10,reconstructed:!1,bodyMarkdown:`Week 10 is final.

Monday night is done. The scores are locked.

And the commissioner? He used his mulligan, won anyway, and is now 9-1.

The juice did not run out.

😭🦬🔥

⸻

## 👑🔥 MATT 198.73 — CROOKE 166.04

Matt had the highest score in the league this week.

Jahmyr Gibbs:

🔥 46.2

Josh Allen:

🔥 31.63

Nico Collins:

24.4

Crooke brought real firepower:

Ja'Marr Chase 39.1, C.J. Stroud 31.14, Parker Washington 30.2.

Crooke's 166.04 was the sixth-highest score of the week.

Didn't matter.

Matt improves to:

6-4

That's FOUR STRAIGHT WINS for Matt.

Crooke falls to:

5-5

⸻

## 🛡️ THE BYE-WEEK DEFENSE DEBATE

Sunday, before kickoff, Kayser opened an investigation:

“Naw bro you need to pick up a defense, they need to be active”

Matt's response:

“Rage baiting but nice try handsome”

The evidence:

Matt started the Chicago defense in a week the Bears were on bye.

CHI DEF: 0.00

Matt still won by 32.69.

The ruling on the rule is still pending in the group chat.

The ruling on the scoreboard is not.

😂

⸻

## 💀 KAYSER 108.58 — JAMIL 105.98

CLOSEST GAME OF THE WEEK: 2.60

Kayser's own quarterback carried him again.

Matthew Stafford:

🔥 30.48

Derrick Henry:

19.0

Jamil's best was Aaron Rodgers at 20.48.

His defense?

Pittsburgh:

-7.00

Negative seven.

In a game decided by 2.60.

😭

Kayser said it himself on Tuesday morning:

“only reason I won is because Jamil’s defense got clobbered..”

Correct.

If Jamil had started a bye-week defense worth zero, like the one in the game above, he'd have won 112.98 to 108.58.

Kayser improves to:

4-6

THE LOSING STREAK IS OVER.

Six straight losses, done.

Jamil falls to:

3-7

Six straight losses, ongoing.

⸻

## 🔥 MAURICIO 195.10 — FRANKIE 135.40

BIGGEST MARGIN OF THE WEEK: 59.70

Christian McCaffrey:

🔥 54.3

Jared Goff:

🔥 37.6

Isaiah Likely:

32.7

Frankie had Joe Burrow:

🔥 56.2

That was the second-best player score in the entire league this week.

It didn't matter.

Mauricio improves to:

6-4

Frankie falls to:

3-7

⸻

## 🏆 HADY 187.16 — ERIC 168.88

THE MULLIGAN HAS ENTERED THE CHAT.

Sunday, 1:00 PM, the commissioner, in five words:

“Mulligan drake for penix”

OUT: Drake Maye, 3.32

IN: Michael Penix Jr., 17.06

NET: +13.74

Then the rest of the roster made the mulligan unnecessary.

George Pickens:

🔥 45.5

Jaxon Smith-Njigba:

🔥 36.1

Chuba Hubbard:

🔥 34.2

Without the mulligan, Hady still wins, 173.42 to 168.88.

Eric had the third-best player score of the week, from Dak Prescott:

🔥 54.68

Amon-Ra St. Brown added 28.8.

Eric's 168.88 was the fifth-highest score of the week.

His reward?

Loss.

Hady after the game:

“Good game”

Eric:

“Nothing good about it lol”

😭

Hady improves to:

9-1

NINE STRAIGHT WINS.

Eric falls to:

5-5

⸻

## 😂 THE “AUTO DRAFT” CASE

Eric, earlier in the week:

“Hady 8-1 on auto draft. 🤔🤔”

Hady:

“My draft sucked I’m just a great manager”

Then he asked the real question:

“What’s opposite of frankyzone?”

Narking, instantly:

“Narking Zone”

Nobody has named the streak yet.

It's at nine.

The only man to beat Hady this season is Kayser, back in Week 1.

⸻

## 🏢 MANNY 188.22 — NARKING 139.86

Patrick Mahomes:

🔥 58.82

The highest-scoring player in GWB this week.

Emmett Johnson:

🔥 37.1

Chase Brown:

28.3

Narking's best was Brock Purdy at 51.16.

Manny improves to:

4-6

That's TWO STRAIGHT WINS for the man who lost six in a row.

The economic recovery is real.

Narking falls to:

3-7

Three straight losses. The Comeback King is buffering.

⸻

## 🐑 STEVEN 147.78 — DANNY 111.08

Jayden Daniels:

🔥 32.48

Tony Pollard:

23.9

Minnesota defense:

23.0

Danny's best was Trevor Lawrence at 43.28.

The rest of the roster didn't follow.

Steven improves to:

8-2

Danny falls to:

4-6

The resurrection is still on a payment plan.

⸻

## 📊 FINAL WEEK 10 SCORING

🥇 Matt — 198.73

🥈 Mauricio — 195.10

🥉 Manny — 188.22

4️⃣ Hady — 187.16

5️⃣ Eric — 168.88 ❌

6️⃣ Crooke — 166.04 ❌

7️⃣ Steven — 147.78

8️⃣ Narking — 139.86 ❌

9️⃣ Frankie — 135.40 ❌

🔟 Danny — 111.08 ❌

11️⃣ Kayser — 108.58

12️⃣ Jamil — 105.98 ❌

Wait.

Read that again.

Kayser scored the 11th-highest total of the week…

and WON.

That's the whole sport in one line.

😭

⸻

## 📈 STANDINGS AFTER WEEK 10

👑 9-1

1️⃣ Hady

⸻

🔥 8-2

2️⃣ Steven

Hady leads Steven in total points by 0.56, 1,542.70 to 1,542.14.

Ten weeks in, and they're separated by less than one point.

⸻

📈 6-4

3️⃣ Matt

4️⃣ Mauricio

⸻

⚖️ 5-5

5️⃣ Crooke

6️⃣ Eric

⸻

🚗 4-6 TRAFFIC JAM

7️⃣ Manny

8️⃣ Danny

9️⃣ Kayser

⸻

📉 3-7 BASEMENT

🔟 Jamil

11️⃣ Frankie

12️⃣ Narking

THREE TEAMS.

SAME RECORD.

Welcome to the Frankie Zone.

⸻

## 🏅 WEEK 10 AWARDS

👑 KING OF THE WEEK: Matt — 198.73

🎯 MULLIGAN OF THE WEEK: Hady — Maye OUT, Penix IN, +13.74, won anyway

💀 UNLUCKIEST MAN: Eric — 168.88 and an L

🛡️ COSTLIEST DEFENSE: Jamil — Pittsburgh -7.00 in a 2.60 loss

🔥 BIGGEST MARGIN: Mauricio over Frankie, 59.70

🧯 STREAK SNAPPED: Kayser — six straight losses, done

🏢 RECOVERY: Manny — two straight wins

🏆 STILL THE BOSS: Hady — 9-1, nine straight

⸻

## 👀 WEEK 11

Hady vs Jamil

Mauricio vs Matt

Crooke vs Kayser

Narking vs Frankie

Danny vs Eric

Steven vs Manny

Mauricio vs Matt is a 6-4 vs 6-4 game for third place.

Crooke gets Kayser, the only man who has beaten Hady this season.

Narking vs Frankie is the basement bowl.

⸻

## 🦬 FINAL WORD

Hady is 9-1, and his only loss was in Week 1.

Steven is 8-2 and trails him by 0.56 total points.

Matt has won four straight, and the bye-week defense debate is still open.

Mauricio scored 195 and is right back in the race.

Crooke and Eric both scored 166 or more and both lost.

Manny has won two straight.

Kayser won with the 11th-best score in the league and admitted it himself.

Jamil is on six straight losses.

Frankie had Burrow's 56.2 and still lost by 59.70.

Narking is still waiting on the Narking Zone.

Week 10 is closed.

THE JUICE DID NOT RUN OUT.

😭🦬🔥`,label:`Final`,postedAt:`2026-11-17`},{id:`recap-22`,index:22,title:`GWB WEEK 11 FINAL REPORT — TEN STRAIGHT, THE BATTLE FOR LAST PLACE, DAK DROPS 54 & STEVEN EDGES HADY IN POINTS`,week:11,reconstructed:!1,bodyMarkdown:`Week 11 is final.

Monday night is done. The scores are locked.

The commissioner scored the ninth-best total in the league.

And won.

Again.

😭🦬🔥

⸻

## 👑🔥 ERIC 170.68 — DANNY 106.77

HIGHEST SCORE OF THE WEEK. BIGGEST MARGIN OF THE WEEK: 63.91

Thursday afternoon, Eric asked the group about a TV show:

"Is it good?"

Mauricio:

"its definitely way better than your record"

Eric's answer came Sunday.

Dak Prescott:

🔥 54.68

The highest-scoring player in GWB this week.

Houston defense:

20.0

Breece Hall:

19.0

Danny's best was CeeDee Lamb at 32.20.

Trevor Lawrence added 21.87.

Not close.

Eric improves to:

6-5

Danny falls to:

4-7

The resurrection is still on a payment plan.

⸻

## 🏆 HADY 113.49 — JAMIL 83.91

Wednesday, Steven checked the bracket:

"Hady is in"

"I still need another win"

Then Hady went out and scored 113.49.

Ninth in the league.

Brock Bowers:

0.00

Courtland Sutton:

0.00

Fernando Mendoza, on the bench:

34.09

Didn't matter.

Chuba Hubbard:

🔥 28.0

George Pickens:

🔥 25.8

Jamil's best was Aaron Rodgers at 19.11.

Jamil's 83.91 was the lowest score of the week.

Hady improves to:

10-1

TEN STRAIGHT WINS.

Jamil falls to:

3-8

Seven straight losses.

⸻

## 🔥 MAURICIO 153.42 — MATT 143.87

CLOSEST GAME OF THE WEEK: 9.55

Jonah Coleman:

🔥 36.9

Cam Ward:

🔥 30.92

Malik Nabers:

18.5

Mauricio even left Jared Goff's 33.89 on the bench.

Matt brought Jahmyr Gibbs 27.8, DJ Moore 23.1 and Josh Allen 21.37.

Matt's 143.87 was the fourth-highest score of the week.

Didn't matter.

Mauricio improves to:

7-4

Matt falls to:

6-5

The four-game win streak is over.

⸻

## 😂 NARKING 142.38 — FRANKIE 84.40

Thursday, Mauricio previewed the matchup:

"this week is battle for last place...."

Narking didn't argue:

"Yea my team trash this year."

Then the trash team showed up.

Ashton Jeanty:

🔥 30.9

Jameson Williams:

22.3

George Kittle:

18.4

Brock Purdy scored 34.09 on Narking's bench, and he still won by 57.98.

Frankie had Joe Burrow at 31.00.

The rest of the lineup scored 53.40 combined.

Tampa Bay defense:

0.00

Narking improves to:

4-7

Three-game losing streak, done.

Frankie falls to:

3-8

Welcome back to the Frankie Zone.

⸻

## 🏢 MANNY 154.61 — STEVEN 114.96

Patrick Mahomes:

🔥 40.71

Emmett Johnson:

🔥 26.3

Travis Kelce:

25.4

The TE construction crew clocked in.

Steven got Jayden Daniels 21.86 and Chris Olave 21.2.

Juwan Johnson and the Minnesota defense both gave him 0.00.

Manny improves to:

5-6

THREE STRAIGHT WINS.

The economic recovery is real.

Steven falls to:

8-3

⸻

## ⚔️ CROOKE 143.00 — KAYSER 115.88

Thursday night, 10:06 PM, Kayser:

"Forgot there was a game today"

He had Jonathan Taylor and Tank Dell in that game.

They gave him 12.4 combined.

Crooke's side:

C.J. Stroud:

🔥 33.70

Javonte Williams:

🔥 24.1

Parker Washington:

20.3

Kayser's best was Justin Herbert at 23.98.

Crooke improves to:

6-5

Kayser falls to:

4-7

⸻

## 📜 THE TRADE DEADLINE MOTION

Monday night, 11:34 PM, Jamil filed a motion:

"BTW trade deadline should be week 12"

His argument: the NFL added a week, so the playoffs and the deadline should move too.

Matt pushed back, did the math, and then:

"I stand corrected"

The motion is in front of the commissioner.

The commissioner is busy winning.

⸻

## 📊 FINAL WEEK 11 SCORING

🥇 Eric — 170.68

🥈 Manny — 154.61

🥉 Mauricio — 153.42

4️⃣ Matt — 143.87 ❌

5️⃣ Crooke — 143.00

6️⃣ Narking — 142.38

7️⃣ Kayser — 115.88 ❌

8️⃣ Steven — 114.96 ❌

9️⃣ Hady — 113.49

🔟 Danny — 106.77 ❌

11️⃣ Frankie — 84.40 ❌

12️⃣ Jamil — 83.91 ❌

Wait.

Read that again.

Kayser and Steven both outscored Hady…

and LOST.

Hady scored ninth and won.

That's the streak in one line.

😭

⸻

## 📈 STANDINGS AFTER WEEK 11

👑 10-1

1️⃣ Hady

⸻

🔥 8-3

2️⃣ Steven

Steven now leads Hady in total points by 0.91, 1,657.10 to 1,656.19.

Two games back in the standings.

Matt still leads the league in points, at 1,665.90.

⸻

📈 7-4

3️⃣ Mauricio

⸻

⚖️ 6-5

4️⃣ Matt

5️⃣ Crooke

6️⃣ Eric

THREE TEAMS.

SAME RECORD.

⸻

🏢 5-6

7️⃣ Manny

⸻

🚗 4-7 TRAFFIC JAM

8️⃣ Danny

9️⃣ Narking

🔟 Kayser

⸻

📉 3-8 BASEMENT

11️⃣ Jamil

12️⃣ Frankie

⸻

## 🏅 WEEK 11 AWARDS

👑 KING OF THE WEEK: Eric — 170.68

🎯 PLAYER OF THE WEEK: Dak Prescott — 54.68

💀 UNLUCKIEST MAN: Matt — fourth-best score and an L

🍀 LUCKIEST MAN: Hady — ninth-best score and a W

🪑 BENCH OF THE WEEK: Hady and Narking — 34.09 each on the bench, both won anyway

🔥 BIGGEST MARGIN: Eric over Danny, 63.91

😬 CLOSEST GAME: Mauricio over Matt, 9.55

🧯 STREAK SNAPPED: Narking — three straight losses, done

📉 STILL SLIDING: Jamil — seven straight losses

🏆 STILL THE BOSS: Hady — 10-1, ten straight

⸻

## 👀 WEEK 12

Mauricio vs Crooke

Hady vs Kayser

Matt vs Narking

Jamil vs Danny

Steven vs Frankie

Manny vs Eric

No byes. Thanksgiving week, all 32 teams play.

Hady gets Kayser, still the only man to beat him this season.

Steven gets Frankie, with the points race against Hady on the line.

Manny vs Eric: three straight wins against the King of the Week.

⸻

## 🦬 FINAL WORD

Hady is 10-1 and won with the ninth-best score in the league.

Steven is two games back and now leads Hady in total points. Matt still leads the league.

Mauricio is 7-4 and beat Matt in the closest game of the week.

Matt scored the fourth-most points and lost.

Crooke and Eric are 6-5, with Eric's 170.68 the best score of the week.

Manny has won three straight.

Narking called his own team trash, then won by 57.98.

Danny, Kayser and Jamil are still looking for answers.

Frankie is back in the Frankie Zone.

Week 11 is closed.

THE JUICE DID NOT RUN OUT.

😭🦬🔥
`,label:`Final`,postedAt:`2026-12-01`},{id:`recap-23`,index:23,title:`GWB WEEK 12 FINAL REPORT — ELEVEN STRAIGHT, JAMIL EXPLODES FOR 195, STEVEN WINS BY 141 & HADY TAKES THE POINTS LEAD`,week:12,reconstructed:!1,bodyMarkdown:`Week 12 is final.

Monday night is done. The scores are locked.

Tuesday morning, Steven asked:

"Is Ai Hady gone for the rest of the year"

The commissioner just made it eleven straight.

And he took the points lead.

The juice did not run out.

😭🦬🔥

⸻

## 👑🔥 JAMIL 195.14 — DANNY 156.39

HIGHEST SCORE OF THE WEEK.

DeVonta Smith:

🔥 54.0

Bucky Irving:

🔥 34.7

Baker Mayfield:

21.64

Jamil's 195.14 was the kind of explosion you post after a seven-game slide.

Danny brought real firepower:

CeeDee Lamb 22.4, Trevor Lawrence 22.39, Omarion Hampton 21.9, Chris Rodriguez Jr. 21.8.

Danny's 156.39 was the sixth-highest score of the week.

Didn't matter.

Jamil improves to:

4-8

THE LOSING STREAK IS OVER.

Seven straight losses, done.

Danny falls to:

4-8

Three straight losses.

The resurrection is still on a payment plan.

⸻

## 🏆 HADY 190.66 — KAYSER 112.78

ELEVEN.

Thursday night, Hady:

"We’re about to tie for winning streak"

Then he put up the second-best score in the league.

Chuba Hubbard:

🔥 46.0

Jaxon Smith-Njigba:

🔥 31.8

Jalen Coker:

🔥 30.2

Kayser got Jonathan Taylor at 34.9.

His quarterback, Matthew Stafford, scored 6.38.

Friday morning, Hady said Kayser was the only one to give him an L, and that his team fell apart.

Kayser:

"And don’t you forget it!"

Monday, Narking:

"Hady really making everyone look like trash"

Hady improves to:

11-1

ELEVEN STRAIGHT WINS.

The only man to beat him this season is still Kayser, back in Week 1.

Kayser falls to:

4-8

⸻

## 💀 STEVEN 184.92 — FRANKIE 43.55

BIGGEST MARGIN OF THE WEEK: 141.37

BIGGEST MARGIN OF THE SEASON.

The old record was 118.02.

This one cleared it by 23.35.

D'Andre Swift:

🔥 29.2

Bijan Robinson:

🔥 28.3

Zay Flowers:

🔥 27.0

Chris Olave added 21.9. Minnesota defense added 19.0.

Frankie had Joe Burrow at 22.95.

Saquon Barkley: 0.70.

Tee Higgins: 0.00.

The kicker: -1.00.

Tampa Bay defense: -5.00.

Bryce Young scored 32.37 on the bench.

Frankie's 43.55 is the lowest score of the season.

Steven improves to:

9-3

Frankie falls to:

3-9

The Frankie Zone just found a new floor.

⸻

## 🏢 MANNY 166.92 — ERIC 125.60

Thursday, 3:14 AM, Manny:

"I’m coming for youuuuu!"

"And everyone in front of meeee!"

Caleb Williams:

🔥 39.62

Rome Odunze:

🔥 29.7

James Cook III:

21.5

Eric had Dak Prescott at 34.4 and Amon-Ra St. Brown at 23.6.

Breece Hall scored 2.3.

Manny improves to:

6-6

FOUR STRAIGHT WINS.

The economic recovery is real.

Tuesday morning, Narking on Manny sneaking in with a 4 game winning streak.

Eric falls to:

6-6

⸻

## 🔥 MATT 159.53 — NARKING 127.59

Thursday, before the late games, Matt said:

"Ya know Moe might’ve sealed this chip this year had he not dropped Corum"

Then Blake Corum scored 30.5 for Matt.

Jahmyr Gibbs did the rest:

🔥 56.2

The highest-scoring player in GWB this week.

Nico Collins added 18.2.

Josh Allen scored 3.73.

Rhamondre Stevenson scored 44.0 on Matt's bench.

Matt still won.

Friday morning, Narking:

"Yea Gibbs ended me"

Correct.

Without Gibbs, Matt has 103.33.

Narking would have won.

Matt improves to:

7-5

Narking falls to:

4-8

⸻

## 🔥 MAURICIO 142.07 — CROOKE 117.48

CLOSEST GAME OF THE WEEK: 24.59

Wednesday, Mauricio:

"dont jinx me, i still need to win 1 more"

He got it.

Jared Goff:

🔥 27.27

Washington defense:

20.0

Christian McCaffrey:

19.1

Mauricio even left Cam Ward's 31.25 on the bench.

Crooke brought Javonte Williams 35.3 and C.J. Stroud 31.88.

Ja'Marr Chase: 2.50.

Parker Washington: 0.00.

Colston Loveland: -0.50.

Mauricio improves to:

8-4

That's THREE STRAIGHT WINS.

Crooke falls to:

6-6

⸻

## 📊 FINAL WEEK 12 SCORING

🥇 Jamil — 195.14

🥈 Hady — 190.66

🥉 Steven — 184.92

4️⃣ Manny — 166.92

5️⃣ Matt — 159.53

6️⃣ Danny — 156.39 ❌

7️⃣ Mauricio — 142.07

8️⃣ Narking — 127.59 ❌

9️⃣ Eric — 125.60 ❌

🔟 Crooke — 117.48 ❌

11️⃣ Kayser — 112.78 ❌

12️⃣ Frankie — 43.55 ❌

Wait.

Read that again.

Danny scored the sixth-highest total of the week…

and LOST.

Frankie scored 43.55.

That's the whole sport in two lines.

😭

⸻

## 📈 STANDINGS AFTER WEEK 12

👑 11-1

1️⃣ Hady

Hady leads the league in total points at 1,846.85.

Steven is second at 1,842.02.

Matt is third at 1,825.43.

After Week 11, Matt had the points lead at 1,665.90.

Not anymore.

⸻

🔥 9-3

2️⃣ Steven

⸻

📈 8-4

3️⃣ Mauricio

⸻

⚖️ 7-5

4️⃣ Matt

⸻

🚗 6-6 TRAFFIC JAM

5️⃣ Crooke

6️⃣ Manny

7️⃣ Eric

THREE TEAMS.

SAME RECORD.

⸻

📉 4-8

8️⃣ Jamil

9️⃣ Danny

🔟 Narking

11️⃣ Kayser

FOUR TEAMS.

SAME RECORD.

Jamil has 1,723.72 total points, more than Crooke, Manny and Eric.

⸻

📉 3-9 BASEMENT

12️⃣ Frankie

⸻

## 🏅 WEEK 12 AWARDS

👑 KING OF THE WEEK: Jamil — 195.14

🎯 PLAYER OF THE WEEK: Jahmyr Gibbs — 56.2

💀 UNLUCKIEST MAN: Danny — 156.39 and an L

🔥 BIGGEST MARGIN: Steven over Frankie, 141.37, the biggest of the season

😬 CLOSEST GAME: Mauricio over Crooke, 24.59

📉 LOWEST OF THE SEASON: Frankie — 43.55

🪑 BENCH OF THE WEEK: Matt — Rhamondre Stevenson 44.0, still won

🧯 STREAK SNAPPED: Jamil — seven straight losses, done

🏢 RECOVERY: Manny — four straight wins

🏆 STILL THE BOSS: Hady — 11-1, eleven straight, and the points lead

⸻

## 👀 WEEK 13

Hady vs Crooke

Mauricio vs Narking

Steven vs Matt

Manny vs Jamil

Danny vs Kayser

Eric vs Frankie

Byes: Baltimore, Indianapolis, Las Vegas and the New York Jets.

Steven vs Matt is 9-3 vs 7-5, with the second- and third-highest point totals in the league.

Hady gets Crooke.

Manny's four-game streak runs into the King of the Week.

⸻

## 🦬 FINAL WORD

Hady is 11-1, has won eleven straight, and took the league points lead at 1,846.85.

Steven is 9-3 and just won by 141.37, the biggest margin of the season.

Mauricio is 8-4 and has won three straight.

Matt is 7-5, got 56.2 from Gibbs, and no longer holds the points lead.

Crooke, Manny and Eric are all 6-6, and Manny has won four straight.

Jamil scored 195.14 and snapped a seven-game losing streak.

Danny scored 156.39 and lost.

Narking got ended by Gibbs, in his own words.

Kayser is still the only man to beat Hady, and his team just scored 112.78.

Frankie scored 43.55, the lowest total of the season.

Week 12 is closed.

THE JUICE DID NOT RUN OUT.

😭🦬🔥
`,label:`Final`,postedAt:`2026-12-01`},{id:`recap-24`,index:24,title:`GWB WEEK 13 PLAYOFF BUBBLE REPORT — TWO WEEKS LEFT, THREE TEAMS AT 6-6, FOUR TEAMS NEED A MIRACLE & ONE TEAM IS DONE`,week:13,reconstructed:!1,bodyMarkdown:`Week 12 is final.

Two weeks left in the regular season.

Weeks 13 and 14.

Six teams make it. Playoffs start Week 15.

Tuesday morning, Mauricio:

"battle for the last 2 playoff spot going to be interesting"

The commissioner reviewed Sleeper, the schedule and the math.

Nothing below is a final score.

Week 13 hasn't kicked off. Thursday night is the first game.

Every pick in here is a lean.

😭🦬🔥

⸻

## 📜 THE RULES OF THE RACE

6 playoff teams.

Top 2 seeds get a Week 15 bye.

Same record? Sleeper breaks it on points for, then points against.

The old GWB constitution said head-to-head. If it comes down to that, that's a commissioner conversation, not a recap verdict.

For now, points for is what the bracket uses.

⸻

## 🏆 ALREADY IN

1️⃣ Hady — 11-1

IN.

The only team that can even reach 11 wins is Steven.

That means Hady can't finish lower than second.

Top two get the bye.

The bye is locked. The math says so.

2️⃣ Steven — 9-3

IN.

The worst he can finish is 9-5.

Only three teams can get to nine wins: Hady, Mauricio and Matt.

That's three teams, max, ahead of him.

Steven's in.

⸻

## 📈 ONE WIN AWAY

3️⃣ Mauricio — 8-4

One more win and he's in. Proven.

At 9-5, only Hady, Steven and Matt can match him.

Lose out and it gets ugly.

There's exactly one way he misses: he loses both, Crooke, Manny and Eric all win out, Matt wins at least one, and Mauricio has the fewest points in the 8-6 pile.

Right now his 1,690.84 trails Matt, Crooke and Manny.

He's been here before.

Late November, Mauricio said he:

"kept getting knocked out by tie breakers for the 6th spot in the end"

4️⃣ Matt — 7-5

Win both and he's in. Proven.

Win one and he's 8-6 with 1,825.43 in points, the third-most in the league.

Nobody on the bubble is close to that.

Monday morning, Matt:

"There’s a chance!!!"

There's more than a chance.

⸻

## 🚗 THE 6-6 TRAFFIC JAM

5️⃣ Crooke — 6-6 — 1,717.01

6️⃣ Manny — 6-6 — 1,696.62

7️⃣ Eric — 6-6 — 1,636.59

THREE TEAMS.

SAME RECORD.

If the season ended today, Crooke and Manny are in on points.

Eric is out by 60.03.

Head-to-head says the same order. Crooke beat both. Manny beat Eric twice.

Win out and you're 8-6.

That's in. Almost.

There is ONE way an 8-6 team misses: all three of these teams win out, AND Matt wins at least one.

Then seven teams are at 8 wins or more, for six spots.

Lowest points in the 8-6 pile goes home.

The real math:

Win two and you're almost certainly in.

Win one and you're 7-7, praying on points.

Win zero and you're 6-8, and the 4-8 teams come into play.

⸻

## 📉 4-8: NEED A MIRACLE

8️⃣ Jamil — 1,723.72

9️⃣ Danny — 1,626.97

🔟 Narking — 1,557.30

1️⃣1️⃣ Kayser — 1,442.11

FOUR TEAMS.

SAME RECORD.

ALL STILL ALIVE. Barely.

Best case is 6-8.

One loss and you're out. Seven teams already have at least six wins.

Hady, Steven, Mauricio and Matt are already guaranteed at least seven wins.

So a 4-8 team needs to win out AND have two of Crooke, Manny and Eric lose out.

Then win the tiebreaker on points.

Jamil has the best shot.

His 1,723.72 is more than Crooke, Manny and Eric.

Danny plays Kayser in Week 13.

Only one of them can make it to 6-8.

Danny's Week 14 is Hady.

Narking's Week 14 is Crooke.

⸻

## 🚽 ELIMINATED

1️⃣2️⃣ Frankie — 3-9

Best case: 5-9.

Seven teams already have at least six wins.

Done.

Tuesday morning, Steven:

"We have a elimination already 👀"

He didn't say who.

The math did.

The Frankie Zone is now a playoff-free zone.

⸻

## 👀 WEEK 13: THE LEANS

These are leans. Built on Sleeper projections run through GWB scoring, best available lineup.

Not scores.

🏆 HADY over CROOKE

Projection: 126.3 to 113.5.

Justice Hill is on a Baltimore bye.

Lean: Hady.

📈 MAURICIO over NARKING

Projection: 159.6 to 93.9.

Ashton Jeanty and Jack Bech are on the Las Vegas bye.

Put em down Jeanty, sitting down.

Lean: Mauricio. That would put him in.

🔥 MATT over STEVEN

Projection: 153.5 to 141.7.

Closest thing to a heavyweight fight on the board. Second- and third-most points in the league.

Lean: Matt.

🏢 MANNY over JAMIL

Projection: 131.2 to 130.5.

That's 0.7 points.

That's a coin flip with a projection on it.

Jamil just dropped 195.14.

Manny has won four straight.

Lean: Manny. Barely.

🐑 DANNY over KAYSER

Projection: 108.7 to 101.1.

Danny's kicker, Spencer Shrader, is on the Indianapolis bye.

Lean: Danny. The resurrection stays on the payment plan.

📉 ERIC over FRANKIE

Projection: 115.7 to 110.3.

Breece Hall is on the Jets bye. Tyler Warren is on the Colts bye.

Two of Eric's current starters are on bye. Even after the swap, he projects ahead.

Lean: Eric.

⸻

## 👀 WEEK 14: THE LEANS

Byes: Arizona and Dallas.

Dallas on bye hits Crooke, Eric and Danny.

🏆 HADY over DANNY

Projection: 128.9 to 99.1.

Danny loses CeeDee Lamb and Trey McBride to byes.

Lean: Hady.

🔥 STEVEN over MAURICIO

Projection: 150.3 to 148.1.

Lean: Steven. By a hair.

😬 CROOKE over NARKING

Projection: 107.4 to 106.3.

1.1 points.

Crooke loses Javonte Williams and Brandon Aubrey to the Dallas bye.

Lean: Crooke. Nervous.

🏢 MANNY over KAYSER

Projection: 128.4 to 123.8.

Kayser beat Manny back in Week 3.

Lean: Manny.

🔥 MATT over ERIC

Projection: 153.3 to 127.7.

Dak Prescott is on the Dallas bye.

Lean: Matt.

👑 JAMIL over FRANKIE

Projection: 130.0 to 97.2.

Lean: Jamil. Too late to matter if Manny wins Week 13.

⸻

## 🔮 THE PREDICTION

If the leans hit:

1️⃣ Hady — 13-1 — BYE

2️⃣ Steven — 10-4 — BYE

3️⃣ Matt — 9-5

4️⃣ Mauricio — 9-5

5️⃣ Manny — 8-6

6️⃣ Crooke — 7-7

Crooke and Eric both finish 7-7.

Crooke gets in on points. He starts the race up 80.42, and he beat Eric head-to-head in Week 7.

Either tiebreaker says Crooke.

Eric misses on the tiebreaker.

Jamil, Danny, Narking, Kayser and Frankie are out.

Manny's streak gets him in.

Narking, Tuesday morning:

"I need to see who ima root for cause Matt would be the only non champ in the race 😭"

If this hits, Matt is in.

Again: a prediction. Not a final.

⸻

## 🦬 FINAL WORD

Hady is in, with the bye locked.

Steven is in.

Mauricio needs one win.

Matt needs two to lock it, one to almost lock it.

Crooke, Manny and Eric are three teams fighting for what's probably two spots.

Jamil needs to beat Manny, beat Frankie, and get help.

Danny and Kayser play each other. Only one survives Week 13.

Narking needs to beat Mauricio and Crooke, and get help.

Frankie is eliminated.

Two weeks.

Thursday night, it starts.

THE JUICE DID NOT RUN OUT.

😭🦬🔥`,label:`Predictions`,postedAt:`2026-12-01`},{id:`recap-25`,index:25,week:13,label:`Final`,reconstructed:!1,postedAt:`2026-12-09`,title:`GWB WEEK 13 FINAL REPORT — THE STREAK DIES AT ELEVEN, CROOKE WINS WITH THREE ZEROS, STEVEN SCORES 54 & MANNY MAKES IT FIVE STRAIGHT`,bodyMarkdown:`Week 13 is final.

Monday night is done. The scores are locked.

The commissioner scored the tenth-best total in the league.

And lost.

Last Tuesday morning, 8:25 AM, Hady:

"I basically have the next 3 weeks off"

Eleven straight is over.

😭🦬🔥

⸻

## 😱 CROOKE 91.45 — HADY 87.25

CLOSEST GAME OF THE WEEK: 4.20

Last Tuesday, 8:24 AM, Hady:

"Already secured bye week"

Monday, 6:10 PM, Crooke:

"I slept thru sunday games im cooked"

Crooke led 79.85 to 76.75 going into Monday night.

Monday night added 11.60 for Crooke and 10.50 for Hady.

Crooke won by 4.20.

Ja'Marr Chase:

🔥 31.2

C.J. Stroud:

19.25

Caleb Douglas:

11.0

Crooke started three players who scored 0.00.

Justice Hill, on the Baltimore bye.

Parker Washington. Again.

Colston Loveland.

Darren Waller sat on Crooke's bench with 12.1.

Monday, 10:51 PM, Manny:

"looks like your going to pull it off"

"With 3 players out"

Hady's best was J.J. McCarthy at 23.45.

Aaron Jones Sr. added 16.8.

Chuba Hubbard, Jaxon Smith-Njigba and Jalen Coker scored 108.0 combined last week.

This week they scored 20.4.

Hady started Cam Skattebo: 0.00.

RJ Harvey sat on his bench: 17.6.

Swap them and Hady wins by 13.40.

Monday, 11:47 PM, Jamil:

"meanwhile Hady has skatt on his lineup"

"and rj harvey with 17 pts"

"Skatt was ruled out beginning of the league"

Hady, 2:00 AM:

"I’m preparing for week 16 since 2 weeks ago"

Crooke improves to:

7-6

Hady falls to:

11-2

ELEVEN STRAIGHT WINS.

The only man to beat Hady this season was Kayser, back in Week 1.

Now it's two.

⸻

## ⚖️ THE W HEARING

Tuesday morning, 12:20 AM, Manny:

"Are we allowed to have a player that’s been ruled out a week prior to the game stay in our lineups?"

7:06 AM, Eric:

"Lol not only has Hady auto drafted not showed up for the draft worse commissioner in GWB history and colluding smh"

7:20 AM, Hady:

"You forgot to add tied for longest winning streak in GWB history"

7:21 AM, Hady:

"He started a player that was one BYE. I think we can call it even and let him have his W"

8:00 AM, Mauricio:

"took a week off and forgot to start players"

8:05 AM:

"had a player on bye and 2 players that didnt even play due to injury"

"and still won"

8:16 AM, Eric:

"Cheaters"

"Colluding"

8:41 AM, Hady:

"That’s a tough sell bro. He won with 3 players that didn’t play lol"

9:43 AM, Crooke:

"I thought i was done"

"But the gods favor me"

"WE RIDE AT DAWN!!!"

Eric is seventh in the standings.

He's eighth in points.

⸻

## 👑🔥 MANNY 174.98 — JAMIL 116.98

HIGHEST SCORE OF THE WEEK.

Sunday, 10:45 AM, Eric:

"Jamil about to crush playoff dreams"

Jamil scored 116.98 and lost by 58.00.

Caleb Williams:

🔥 38.48

Rome Odunze:

🔥 37.9

Tetairoa McMillan:

22.4

Manny left Kirk Cousins' 38.99 and Patrick Mahomes' 23.71 on the bench.

Jamil's best was Bucky Irving at 20.8.

Kenneth Walker III added 19.0. DeVonta Smith added 16.0.

Sam Darnold scored 8.98 at quarterback.

Baker Mayfield scored 27.68 on his bench.

Manny improves to:

7-6

FIVE STRAIGHT WINS.

He was 2-6.

The economic recovery is complete.

Jamil falls to:

4-9

Eliminated.

⸻

## 💀 NARKING 172.74 — MAURICIO 166.19

Mauricio led 166.19 to 157.74 going into Monday night.

Seattle defense:

🔥 15.0

Narking won by 6.55.

Brock Purdy:

🔥 44.64

Carnell Tate:

🔥 35.7

KC Concepcion Jr.:

20.4

Ashton Jeanty and Jack Bech were on the Las Vegas bye.

Put em down Jeanty, sitting down.

Narking didn't need him.

Mauricio had Justin Jefferson:

🔥 48.9

The highest-scoring player in GWB this week.

Christian McCaffrey added 24.8. Jared Goff added 22.29.

Cam Ward scored 39.8 on Mauricio's bench.

Swap Ward for Goff and Mauricio wins by 10.96.

Tuesday, 7:02 AM, Mauricio:

"so glad to not be a part of this"

"nothing worse than going into the last week thinking you got it"

Narking improves to:

5-8

Eliminated.

Mauricio falls to:

8-5

The three-game win streak is over.

⸻

## 🔥 MATT 144.34 — STEVEN 54.00

BIGGEST MARGIN OF THE WEEK: 90.34

Fourth-biggest of the season.

Steven scored 184.92 last week.

This week he scored 54.00.

That's the second-lowest score of the season.

Only Frankie's 43.55 is lower.

Jayden Daniels:

-0.60

Steven's best was Bijan Robinson at 15.2.

Tony Pollard added 13.7.

Steven picked up Bo Nix last Wednesday.

Nix scored 34.39.

On the bench.

Tuesday, 12:25 AM, Matt:

"I’m in Abu Dhabi I can’t even open sleeper"

He won by 90.34.

Josh Allen:

🔥 34.54

Matthew Golden:

🔥 27.6

Jahmyr Gibbs:

23.5

Matt improves to:

8-5

Steven falls to:

9-4

Matt takes back the points lead at 1,969.77.

⸻

## 🔥 ERIC 157.75 — FRANKIE 129.40

Eric led 129.25 to 127.20 going into Monday night.

Zach Charbonnet:

🔥 28.5

Jordan Love:

🔥 42.05

Khalil Shakir:

23.0

Drake London:

22.8

Eric won by 28.35.

Monday, 5:59 PM, Frankie:

"Hoping I can do my part"

Frankie's best was Tyler Allgeier at 23.8.

Keenan Allen added 22.9.

Saquon Barkley scored 28.8 on his bench.

Bryce Young scored 28.09 on his bench.

Start those two over Kyle Monangai and Joe Burrow and Frankie wins by 5.24.

Eric improves to:

7-6

Frankie falls to:

3-10

Five straight losses.

⸻

## 😬 DANNY 102.98 — KAYSER 72.24

Danny led 79.08 to 72.24 going into Monday night.

CeeDee Lamb added 23.9 Monday night.

Christian Watson:

🔥 25.3

Trey McBride:

13.4

Kayser's 72.24 is the third-lowest score of the season.

Sam Roush at tight end:

0.00

Shedeur Sanders scored 32.5.

On Kayser's bench.

Kayser picked him up Saturday, and dropped Justin Herbert to do it.

Didn't matter.

Danny improves to:

5-8

Three-game losing streak, done.

Kayser falls to:

4-9

Three straight losses.

Both teams are out.

⸻

## 📜 THE SLEEPER ORIGIN STORY

Tuesday night, 7:20 PM, Eric:

"Sleeper app greatest fantasy apps ever. Yall are welcome lol"

7:31 PM, Narking:

"You literally had no influence in that decision lol"

7:32 PM, Manny:

"I don’t remember how sleeper came in. but definitely wasn’t Eric"

7:40 PM, Narking:

"Danny presented to me and I brought it as commish."

7:58 PM, Eric:

"Actually I stand corrected."

10:35 PM, Manny:

"Eric has all the receipts!"

Wednesday, 4:38 AM, Mauricio:

"one of the greatest gifts and betterment of the league brought to you by your former commissioner."

⸻

## 🔮 HOW THE BUBBLE REPORT AGED

Last Tuesday's report made six leans.

It went 4-2.

✅ MATT over STEVEN

Projection: 153.5 to 141.7.

Actual: 144.34 to 54.00.

✅ MANNY over JAMIL

Projection: 131.2 to 130.5.

Actual: 174.98 to 116.98.

The coin flip landed.

✅ DANNY over KAYSER

Projection: 108.7 to 101.1.

Actual: 102.98 to 72.24.

✅ ERIC over FRANKIE

Projection: 115.7 to 110.3.

Actual: 157.75 to 129.40.

❌ MAURICIO over NARKING

Projection: 159.6 to 93.9.

Actual: 166.19 to 172.74.

Seattle defense, Monday night.

❌ HADY over CROOKE

Projection: 126.3 to 113.5.

Actual: 87.25 to 91.45.

The report said the bye was locked.

It is.

Hady is now the one seed. Steven can't get past 10-4.

The report said Eric was out by 60.03.

He's 14.12 out now.

The report said Danny and Kayser were playing for one spot.

Neither got it.

⸻

## 📊 FINAL WEEK 13 SCORING

🥇 Manny — 174.98

🥈 Narking — 172.74

🥉 Mauricio — 166.19 ❌

4️⃣ Eric — 157.75

5️⃣ Matt — 144.34

6️⃣ Frankie — 129.40 ❌

7️⃣ Jamil — 116.98 ❌

8️⃣ Danny — 102.98

9️⃣ Crooke — 91.45

🔟 Hady — 87.25 ❌

1️⃣1️⃣ Kayser — 72.24 ❌

1️⃣2️⃣ Steven — 54.00 ❌

Wait.

Read that again.

Mauricio scored the third-highest total of the week…

and LOST.

Frankie scored the sixth-highest…

and LOST.

Crooke scored the ninth-highest…

and WON.

That's the whole sport in three lines.

😭

⸻

## 📈 STANDINGS AFTER WEEK 13

Records, then points.

👑 11-2

1️⃣ Hady — 1,934.10

IN. The one seed. Locked.

⸻

🔥 9-4

2️⃣ Steven — 1,896.02

IN.

⸻

⚖️ 8-5

3️⃣ Matt — 1,969.77

4️⃣ Mauricio — 1,857.03

⸻

🚗 7-6 TRAFFIC JAM

5️⃣ Manny — 1,871.60

6️⃣ Crooke — 1,808.46

7️⃣ Eric — 1,794.34

THREE TEAMS.

SAME RECORD.

Two of them are in.

⸻

📉 5-8

8️⃣ Narking — 1,730.04

9️⃣ Danny — 1,729.95

Narking leads Danny by 0.09.

Both are out.

⸻

📉 4-9

🔟 Jamil — 1,840.70

1️⃣1️⃣ Kayser — 1,514.35

Both are out.

⸻

📉 3-10 BASEMENT

1️⃣2️⃣ Frankie — 1,608.02

⸻

## 🧮 THE MATH

Seven teams already have seven wins or more.

Six spots.

A 5-8 team can finish 6-8 at best.

Narking, Danny, Jamil, Kayser and Frankie are eliminated.

Seven teams. Six spots. One week.

🏆 HADY: IN. The one seed is locked. Steven can't catch 11.

🔥 STEVEN: IN. The worst he can finish is 9-5. Only Hady, Matt and Mauricio can reach nine wins. Beat Mauricio and the two seed and the bye are his.

📈 MATT: win and he's in.

📈 MAURICIO: win and he's in.

A loss puts either of them at 8-6, and points could decide it.

🏢 MANNY: win and he's in. Lose and he's out only if Crooke and Eric both win.

⚔️ CROOKE: win and he's in on the record, unless Manny and Eric also win. Then it's points, and Crooke is 14.12 ahead of Eric.

Lose and he needs Matt to beat Eric, and the points to hold.

📉 ERIC: has to beat Matt. If he does and Crooke and Manny both win too, he's the one who gets left out on points.

Sleeper breaks ties on points for.

⸻

## 🏅 WEEK 13 AWARDS

👑 KING OF THE WEEK: Manny — 174.98

🎯 PLAYER OF THE WEEK: Justin Jefferson — 48.9

💀 UNLUCKIEST MAN: Mauricio — 166.19, third-highest, and an L

🔥 BIGGEST MARGIN: Matt over Steven, 90.34

😬 CLOSEST GAME: Crooke over Hady, 4.20

📉 LOWEST OF THE WEEK: Steven — 54.00, second-lowest of the season

🪑 BENCH OF THE WEEK: Mauricio — Cam Ward 39.8, lost by 6.55

👻 GHOST LINEUP: Crooke — three starters at 0.00, still won

🧯 STREAK SNAPPED: Hady — eleven straight, done

🏢 RECOVERY: Manny — five straight, from 2-6 to 7-6

🛒 WIRE WARS: Pat Bryant drew five claims. Four came from teams that were already out. Frankie won it.

⸻

## 👀 WEEK 14

Hady vs Danny

Mauricio vs Steven

Narking vs Crooke

Kayser vs Manny

Eric vs Matt

Jamil vs Frankie

Byes: Arizona and Dallas.

Mauricio vs Steven is the one that sorts out the two seed.

Crooke needs one win and gets Narking, who is already out.

Manny gets Kayser.

Eric gets Matt, and Matt needs one more win.

⸻

## 🦬 FINAL WORD

Hady is 11-2, has the one seed locked, and lost for the first time since Week 1.

Crooke started three zeros and beat him by 4.20.

Steven scored 54.00, the second-lowest score of the season.

Matt scored 144.34 from Abu Dhabi and took back the points lead.

Manny has won five straight and went from 2-6 to 7-6.

Mauricio had Cam Ward on the bench and lost by 6.55.

Narking won it on Seattle's defense.

Danny and Kayser played for one spot. Nobody got it.

Frankie had both Barkley and Young on the bench and lost by 28.35.

Seven teams. Six spots. One week.

Week 13 is closed.

THE JUICE RAN OUT.

<<<<<<<< HEAD:gwb-fe006a16/assets/index-BzNPBI00.js
😭🦬🔥`}]},Ao=`America/New_York`;function jo(e){return/^\d{4}-\d{2}-\d{2}$/.test(e)?Date.parse(`${e}T12:00:00`):Date.parse(e)}function Mo(e){let t=jo(e);return Number.isNaN(t)?e:new Date(t).toLocaleDateString(`en-US`,{weekday:`short`,month:`short`,day:`numeric`,timeZone:Ao})}var No=1.5,Po=new Set([`RB`,`WR`,`TE`]);function Fo(e,t){return t[e]?.position??null}function Io(e,t){return t[e]?.full_name?.trim()||`Player`}function Lo(e,t,n){let r=new Set(e.starters),i=null;for(let[a,o]of Object.entries(e.players_points??{})){if(r.has(a))continue;let s=Fo(a,n);s&&e.starters.forEach((r,c)=>{let l=t[c];if(!l||l===`BN`||!(l===s||l===`FLEX`&&Po.has(s)))return;let u=e.starters_points[c]??0,d=o-u;if(!(d<No)&&(!i||d>i.gain)){let e=Io(a,n);i={name:e,gain:d,message:`${e} would have added ${d.toFixed(1)}`}}})}return i}var Ro={"401754707162333184":`Danny`,"429321092230815744":`Mauricio`,"427945970563559424":`Narking`,"475769424679268352":`Kayser`,"420639669546385408":`Eric`,"429316063394541568":`Hady`,"475825464573685760":`Steven`,"427930731889565696":`Crooke`,"475828957426479104":`Manny`,"427903132685574144":`Jamil`,"475847480039174144":`Frankie`,"427906596501213184":`Matt`},zo=new Set(Object.keys(Ro)),Bo={1:`Danny`,2:`Mauricio`,3:`Narking`,4:`Kayser`,5:`Eric`,6:`Hady`,7:`Steven`,8:`Crooke`,9:`Manny`,10:`Jamil`,11:`Frankie`,12:`Matt`};function Vo(e,t){return e&&zo.has(e)?Ro[e]??t:t}function Ho(e,t=``){return Bo[e]??t}function V(e,t,n){return n?Vo(n,t):Ho(e,t)}function H(e){return typeof e==`number`&&Number.isFinite(e)}function Uo(e,t){return e<t?`${e}-${t}`:`${t}-${e}`}function Wo(e){return e.bracket===`winners`?e.match:100+e.match}function Go(e,t,n,r){if(!n&&!r||!Number.isFinite(t)||e<t)return null;let i=e-t+1,a=[],o=(e,t)=>{if(!t)return;let n=t.filter(e=>e.r===i&&e.t1!=null&&e.t2!=null).sort((e,t)=>e.m-t.m);for(let t of n)a.push({a:t.t1,b:t.t2,bracket:e,match:t.m})};return o(`winners`,n),o(`losers`,r),a.length?a:null}function Ko(e,t,n,r){if(!n&&!r||!Number.isFinite(t)||e<t)return[];let i=e-t+1,a=[],o=(e,t)=>{if(!t)return;let n=new Set;for(let e of t)e.r===i&&(e.t1!=null&&n.add(e.t1),e.t2!=null&&n.add(e.t2));let r=t.filter(e=>e.r===i+1).sort((e,t)=>e.m-t.m);for(let t of r)t.t1==null||n.has(t.t1)||a.push({rosterId:t.t1,bracket:e})};return o(`winners`,n),o(`losers`,r),a}function qo(e,t){return t?Go(e,t.playoffWeekStart,t.winnersBracket,t.losersBracket):null}function Jo(e){let t=new Map;for(let n of e){if(!H(n.matchup_id))continue;let e=t.get(n.matchup_id)??[];e.push(n),t.set(n.matchup_id,e)}let n=[];for(let[e,r]of t){if(r.length<2)continue;let t=[...r].sort((e,t)=>e.roster_id-t.roster_id);n.push({matchupId:e,home:t[0],away:t[1]})}return n.sort((e,t)=>e.matchupId-t.matchupId)}function Yo(e,t){let n=e.filter(e=>e.away!=null);if(n.length!==t.length)return!0;let r=new Set(n.map(e=>Uo(e.home.roster_id,e.away.roster_id)));return r.size!==t.length||t.some(e=>!r.has(Uo(e.a,e.b)))}function Xo(e,t){return{matchupId:8e3+e.roster_id,home:e,away:null,isBye:!0,bracket:t}}function Zo(e,t){return e.map(e=>{if(!e.away)return e;let n=Uo(e.home.roster_id,e.away.roster_id),r=t.find(e=>Uo(e.a,e.b)===n);return r?{...e,bracket:r.bracket,match:r.match}:e})}function Qo(e,t){let n=Jo(e);if(!t?.length)return n;let r=new Set;for(let e of t)r.add(e.a),r.add(e.b);let i=e.filter(e=>!r.has(e.roster_id)).sort((e,t)=>e.roster_id-t.roster_id);if(!Yo(n,t)){let e=Zo(n,t);return e.sort((e,t)=>{let n=e=>+(e.bracket===`losers`);return n(e)===n(t)?(e.match??e.matchupId)-(t.match??t.matchupId):n(e)-n(t)}),[...e,...i.map(e=>Xo(e))]}let a=[];for(let n of t){let t=e.find(e=>e.roster_id===n.a),r=e.find(e=>e.roster_id===n.b);t&&r&&a.push({matchupId:Wo(n),home:t,away:r,bracket:n.bracket,match:n.match})}return[...a,...i.map(e=>Xo(e))]}function $o(e,t){if(!t?.length||!Yo(Jo(e),t))return e;let n=new Map(e.map(e=>[e.roster_id,e])),r=new Set,i=[];for(let e of t){let t=Wo(e),a=n.get(e.a),o=n.get(e.b);a&&(i.push({...a,matchup_id:t}),r.add(e.a)),o&&(i.push({...o,matchup_id:t}),r.add(e.b))}let a=9e3;for(let t of e)r.has(t.roster_id)||(a+=1,i.push({...t,matchup_id:a}),r.add(t.roster_id));return i}function es(e){return e.filter(e=>e!==`BN`&&e!==`IR`&&e!==`TAXI`&&e!==`REC`)}function ts(e){return!e||e===`0`}function ns(e){return/^[A-Z]{2,4}$/.test(e)}function rs(e,t){if(ts(e))return`Empty`;if(ns(e))return e;let n=t[e];return n?n.full_name:`Player`}function is(e,t){if(ts(e))return`—`;if(ns(e))return`DEF`;let n=t[e];return n?`${n.position??`—`} · ${n.team??`—`}`:`—`}function as(e,t,n){if(ts(t))return 0;let r=e.players_points?.[t];return typeof r==`number`?r:n!==null&&e.starters_points?.[n]!=null?e.starters_points[n]??0:0}function os(e){let t=new Set(e.starters??[]);return(e.players??[]).filter(e=>!ts(e)&&!t.has(e))}function ss(e){return os(e).reduce((t,n)=>t+as(e,n,null),0)}function cs(e,t){let n=t.get(e);return n?V(e,n.displayName):`Team ${e}`}function ls(e,t){return e.points>t.points?e.roster_id:t.points>e.points?t.roster_id:null}function us(e){let t=new Set;for(let n of e){if(n.status===`complete`)continue;let e=n.metadata?.home_team,r=n.metadata?.away_team;e&&t.add(e),r&&t.add(r)}return t}function ds(e,t){return ts(e)?null:ns(e)?e:t[e]?.team??null}function fs(e,t,n){for(let r of e.starters??[]){let e=ds(r,t);if(e&&n.has(e))return!0}return!1}function ps(e,t,n,r){let i=us(r);return!(fs(e,n,i)||fs(t,n,i)||e.points===0&&t.points===0&&!(e.starters?.some((t,n)=>(e.starters_points[n]??0)>0)||t.starters?.some((e,n)=>(t.starters_points[n]??0)>0)))}function ms(e,t,n,r){let i=new Set;for(let a of Qo(t))a.away&&ps(a.home,a.away,n,r)&&i.add(`${e}-${a.home.matchup_id}`);return i}var hs={6:2},gs=6;function _s(e,t){return t.find(t=>t.rosterId===e)}function vs(e,t,n){if(!e.length)return null;let r=hs[n];if(r!=null&&e.some(e=>e.matchupId===r))return r;let i=null,a=1/0;for(let n of e){let e=_s(n.teamA.rosterId,t),r=_s(n.teamB.rosterId,t);if(!e||!r||e.rank>gs||r.rank>gs)continue;let o=Math.abs(e.wins-r.wins)+Math.abs(e.losses-r.losses),s=e.rank+r.rank,c=o*100+s;c<a&&(a=c,i=n)}return i?i.matchupId:e.reduce((e,t)=>t.margin<e.margin?t:e).matchupId}var ys=40,bs=3;function xs(e,t){return t[e]?.full_name?.trim()||`Player`}function Ss(e,t){let n=null;return e.starters.forEach((r,i)=>{let a=e.starters_points[i]??0;(!n||a>n.points)&&(n={name:xs(r,t),points:a})}),n}function Cs(e,t){return t.find(t=>t.rosterId===e)?.rank??99}function ws(e,t,n,r,i,a){let o=n>=r,s=[],c=o?i:a,l=o?e:t,u=o?a:i,d=o?t:e;return c&&s.push(`${l}: ${c.name} ${c.points.toFixed(2)}`),u&&s.push(`${d}: ${u.name} ${u.points.toFixed(2)}`),s}function Ts(e){if(e.length)return e.length===1?`Top scorer — ${e[0]}`:`Top scorers — ${e.join(` · `)}`}function Es(e){return Math.abs(e).toFixed(2)}function Ds(e,t){return Es(e-t)}function Os(e,t){return e===0&&t===0}function ks(e,t,n,r,i,a){let o=n>=r?e:t,s=n>=r?t:e,c=Ds(n,r);return a?Os(n,r)?`Not started`:`${o} is leading ${s} by ${c} points.`:`${o} topped ${s} by ${c} points.${i.length?` ${i.join(` · `)}.`:``}`}function As(e,t,n,r){let{rosterPositions:i,preWeekStandings:a,isWeekFinal:o,week:s=0}=r,c=new Map;for(let t of e){if(!H(t.matchup_id))continue;let e=c.get(t.matchup_id)??[];e.push(t),c.set(t.matchup_id,e)}let l=[];for(let[e,r]of c){if(r.length<2)continue;let[s,c]=r,u=t.get(s.roster_id),d=t.get(c.roster_id),f=Math.abs(s.points-c.points),p=s.points>=c.points?s.roster_id:c.roster_id,m=[];if(o&&f>=ys&&m.push(`Blowout`),o){let e=Cs(s.roster_id,a),t=Cs(c.roster_id,a);(s.points>=c.points?e:t)-(s.points>=c.points?t:e)>=bs&&m.push(`Upset`)}let h=Ss(s,n),g=Ss(c,n),_=ws(u?.teamName??`Team A`,d?.teamName??`Team B`,s.points,c.points,h,g);l.push({matchupId:e,teamA:{rosterId:s.roster_id,teamName:u?.teamName??`Team ${s.roster_id}`,points:s.points,topScorer:h,benchMiss:Lo(s,i,n)},teamB:{rosterId:c.roster_id,teamName:d?.teamName??`Team ${c.roster_id}`,points:c.points,topScorer:g,benchMiss:Lo(c,i,n)},margin:f,winnerRosterId:p,tags:m,narrative:ks(u?.teamName??`Team A`,d?.teamName??`Team B`,s.points,c.points,m,!o),scorerLines:_,starsLine:Ts(_),isMatchupOfTheWeek:!1})}if(l.length){let e=vs(l,a,s),t=l.find(t=>t.matchupId===e);t&&(t.isMatchupOfTheWeek=!0)}return l.sort((e,t)=>e.matchupId-t.matchupId)}function js(e){return e?.length?e.some(e=>e.starters?.length>0):!1}var Ms={Waivers:20,Predictions:30,Thursday:40,Saturday:50,Sunday:60,"Monday Morning":70,"Monday Night":80,Final:90,Correction:100},Ns={Predictions:`Predictions`,Waivers:`Waivers`,Thursday:`Thursday`,Saturday:`Saturday`,Sunday:`Sunday`,"Monday Morning":`Monday`,"Monday Night":`Monday Night`,Final:`Final`,Correction:`Correction`};function Ps(e){return Ns[e]}function Fs(e,t){return e.week===t.week&&e.week>=4}function Is(e,t){let n=Fs(e,t),r=jo(e.postedAt),i=jo(t.postedAt);if(r!==i)return n?i-r:r-i;let a=Ms[e.label]??50,o=Ms[t.label]??50;return a===o?n?t.index-e.index:e.index-t.index:n?o-a:a-o}function Ls(e){return[...e].sort(Is)}function Rs(e,t){return Ls(e.filter(e=>e.week===t))}function zs(e){return e.replace(/^#+\s*/,``).replace(/\*\*([^*]+)\*\*/g,`$1`).replace(/\*([^*]+)\*/g,`$1`).trim()}function Bs(e,t=3,n){let r=n?zs(n).toLowerCase():``,i=e.split(`
`).map(zs).filter(e=>e.length>0&&e!==`⸻`&&!e.startsWith(`---`)&&!/^🦬+$/.test(e));return(r&&i[0]?.toLowerCase()===r?i.slice(1):i).slice(0,t).join(` `)}var Vs={weeks:[{week:2,label:`Crystal ball`,picks:[{matchup:`Matt vs Steven`,pick:`Matt`,actualWinner:`Steven`,correct:!1},{matchup:`Crooke vs Hady`,pick:`Crooke`,actualWinner:`Hady`,correct:!1},{matchup:`Mauricio vs Narking`,pick:`Mauricio`,actualWinner:`Narking`,correct:!1},{matchup:`Kayser vs Danny`,pick:`Kayser`,actualWinner:`Kayser`,correct:!0},{matchup:`Frankie vs Eric`,pick:`Frankie`,actualWinner:`Eric`,correct:!1},{matchup:`Jamil vs Manny`,pick:`Jamil`,actualWinner:`Manny`,correct:!1}]},{week:4,label:`Who's actually good?`,picks:[{matchup:`Narking vs Steven`,pick:`Steven`,actualWinner:`Steven`,correct:!0},{matchup:`Kayser vs Frankie`,pick:`Kayser`,actualWinner:`Frankie`,correct:!1},{matchup:`Hady vs Manny`,pick:`Manny`,actualWinner:`Hady`,correct:!1},{matchup:`Jamil vs Matt`,pick:`Matt`,actualWinner:`Jamil`,correct:!1},{matchup:`Mauricio vs Eric`,pick:`Eric`,actualWinner:`Mauricio`,correct:!1},{matchup:`Danny vs Crooke`,pick:`Crooke`,actualWinner:`Danny`,correct:!1}]}]};function Hs({week:e}){let t=Vs.weeks.find(t=>t.week===e);if(!t)return null;let n=t.picks.filter(e=>e.correct).length,r=t.picks.length;return(0,B.jsxs)(`div`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-4 py-3 text-sm`,children:[(0,B.jsxs)(`p`,{className:`font-semibold text-[var(--gwb-accent)]`,children:[`Crystal ball — Week `,e,`: `,n,` of `,r]}),(0,B.jsx)(`ul`,{className:`mt-2 space-y-1 text-[var(--gwb-muted)]`,children:t.picks.map(e=>(0,B.jsxs)(`li`,{children:[e.matchup,`: picked `,e.pick,e.correct?` ✓`:` (won ${e.actualWinner})`]},e.matchup))})]})}var Us=ko.recaps;function Ws({week:e,focusRecapId:t,onFocusHandled:n}){let r=(0,v.useMemo)(()=>Rs(Us,e),[e]);return(0,v.useEffect)(()=>{if(!t)return;let e=document.getElementById(`commissioner-recap-${t}`);if(!e)return;let r=e.querySelector(`details`);r&&(r.open=!0),e.scrollIntoView({behavior:`smooth`,block:`start`}),n?.()},[t,e,n]),(0,B.jsxs)(`div`,{className:`space-y-4`,children:[(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[ko.label,` — timeline for NFL Week `,e,`. Tap a post to read the full recap.`]}),(0,B.jsx)(Hs,{week:e}),r.length===0?(0,B.jsxs)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-sm text-[var(--gwb-muted)]`,children:[`No commissioner recaps for Week `,e,` yet.`]}):(0,B.jsx)(`ol`,{className:`relative space-y-2 border-l border-[var(--gwb-border)] pl-4`,children:r.map(e=>(0,B.jsxs)(`li`,{id:`commissioner-recap-${e.id}`,className:`relative`,children:[(0,B.jsx)(`span`,{className:`absolute -left-[1.125rem] top-4 h-2 w-2 rounded-full bg-[var(--gwb-accent)]`,"aria-hidden":!0}),(0,B.jsxs)(`details`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)]`,children:[(0,B.jsx)(`summary`,{className:`cursor-pointer list-none px-4 py-3 marker:content-none [&::-webkit-details-marker]:hidden`,children:(0,B.jsxs)(`span`,{className:`flex flex-col gap-2`,children:[(0,B.jsxs)(`span`,{className:`flex flex-wrap items-center gap-2`,children:[(0,B.jsx)(`span`,{className:`rounded-full bg-[#243040] px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:Ps(e.label)}),e.reconstructed&&(0,B.jsx)(`span`,{className:`rounded-full bg-[#243040] px-2 py-0.5 text-xs font-normal uppercase tracking-wide text-[var(--gwb-muted)]`,children:`reconstructed`}),(0,B.jsx)(`time`,{className:`text-xs text-[var(--gwb-muted)]`,dateTime:e.postedAt,children:Mo(e.postedAt)})]}),(0,B.jsx)(`span`,{className:`font-medium leading-snug`,children:e.title}),(0,B.jsx)(`span`,{className:`text-sm leading-relaxed text-[var(--gwb-muted)] line-clamp-3`,children:Bs(e.bodyMarkdown,3,e.title)})]})}),(0,B.jsxs)(`div`,{className:`commissioner-recap-prose border-t border-[var(--gwb-border)] px-4 py-4 text-sm leading-relaxed text-[var(--gwb-text)]`,children:[(0,B.jsx)(wo,{children:e.bodyMarkdown}),e.id===`recap-8`&&(0,B.jsx)(`p`,{className:`mt-3 text-xs text-[var(--gwb-muted)]`,children:`Final score made the mulligan unnecessary. See Mulligans.`})]})]})]},e.id))})]})}var Gs=`1389375326257184768`,Ks=`https://api.sleeper.app/v1`,qs=`gwb_players_nfl_v1`,Js={holderUserId:`475847480039174144`,holderName:`Frankie`,lossesWithoutWin:9,season:2015,renameAtLosses:10},Ys={[Js.holderUserId]:Js.holderName};function Xs(e){if(!e)return null;let t=e.trim();return t?t.startsWith(`http://`)||t.startsWith(`https://`)?t:`https://sleepercdn.com/avatars/thumbs/${t}`:null}function Zs(e,t){return e?.trim()||Xs(t)}function Qs(e){if(!e)return!0;let t=e.trim();return!t||!/[a-zA-Z0-9]/.test(t)}function $s(e,t){let n=(e?.metadata?.team_name)?.trim();return n&&!Qs(n)?n:e?.display_name?.trim()?e.display_name.trim():`Team ${t}`}function ec(e,t){let n=new Map(e.map(e=>[e.user_id,e])),r=new Map;for(let e of t){let t=e.owner_id?n.get(e.owner_id):void 0;r.set(e.roster_id,{rosterId:e.roster_id,userId:e.owner_id??``,displayName:t?.display_name?.trim()??`Roster ${e.roster_id}`,teamName:$s(t,e.roster_id),sleeperMetadataAvatar:t?.metadata?.avatar??null,sleeperUserAvatar:t?.avatar??null,avatarUrl:Zs(t?.metadata?.avatar??null,t?.avatar??null),avatarThumbUrl:Xs(t?.avatar??null)})}return r}function tc(e){return e.fpts+e.fpts_decimal/100}function nc(e){return e.fpts_against+e.fpts_against_decimal/100}function rc(e){if(e.length===0)return``;let t=e[e.length-1],n=0;for(let r=e.length-1;r>=0&&e[r]===t;r--)n++;return`${t}${n}`}function ic(e){let t=e.trim();if(!t)return``;let n=/^(\d+)([WLT])$/i.exec(t);return n?`${n[2].toUpperCase()}${n[1]}`:t}function ac(e){let t=[...e];return t.sort((e,t)=>t.wins===e.wins?t.pointsFor===e.pointsFor?e.pointsAgainst-t.pointsAgainst:t.pointsFor-e.pointsFor:t.wins-e.wins),t.map((e,t)=>({rank:t+1,rosterId:e.rosterId,teamName:e.teamName,displayName:e.displayName,wins:e.wins,losses:e.losses,ties:e.ties,pointsFor:e.pointsFor,pointsAgainst:e.pointsAgainst,streak:e.streak}))}function oc(e,t,n){let r=new Map;for(let e of t.keys())r.set(e,{wins:0,losses:0,ties:0,pointsFor:0,pointsAgainst:0,outcomes:[]});for(let t=1;t<=n;t++){let n=e.get(t);if(!n?.length)continue;let i=new Map;for(let e of n){if(!H(e.matchup_id))continue;let t=i.get(e.matchup_id)??[];t.push(e),i.set(e.matchup_id,t)}for(let e of i.values()){if(e.length!==2)continue;let[t,n]=e,i=r.get(t.roster_id),a=r.get(n.roster_id);i&&a&&(i.pointsFor+=t.points,i.pointsAgainst+=n.points,a.pointsFor+=n.points,a.pointsAgainst+=t.points,t.points>n.points?(i.wins++,a.losses++,i.outcomes.push(`W`),a.outcomes.push(`L`)):n.points>t.points?(a.wins++,i.losses++,a.outcomes.push(`W`),i.outcomes.push(`L`)):(i.ties++,a.ties++,i.outcomes.push(`T`),a.outcomes.push(`T`)))}}return ac([...t.entries()].map(([e,t])=>{let n=r.get(e);return{rosterId:e,teamName:t.teamName,displayName:t.displayName,wins:n.wins,losses:n.losses,ties:n.ties,pointsFor:n.pointsFor,pointsAgainst:n.pointsAgainst,streak:rc(n.outcomes)}}))}function sc(e,t){return ac(e.map(e=>{let n=t.get(e.roster_id),r=e.settings.wins??0,i=e.settings.losses??0,a=e.settings.ties??0;return{rosterId:e.roster_id,teamName:n?.teamName??`Team ${e.roster_id}`,displayName:n?.displayName??``,wins:r,losses:i,ties:a,pointsFor:tc(e.settings),pointsAgainst:nc(e.settings),streak:ic(e.metadata?.streak??``)}}))}function cc(e){let t=e.ties?`-${e.ties}`:``;return`${e.wins}-${e.losses}${t}`}var lc=[1,2,3,4,5,6,7,8,9,10],uc=[{week:3,recapId:`recap-10`,quote:`The Frankie Zone is in full survival mode.`},{week:3,recapId:`recap-13`,quote:`The Frankie Zone has officially received statehood.`},{week:3,recapId:`recap-12`,quote:`Automatic first down for the Frankie Zone.`},{week:4,recapId:`recap-14`,quote:`Frankie IS STILL TRYING TO ESCAPE THE ZONE`},{week:4,recapId:`recap-14`,quote:`The Frankie Zone becomes a UNESCO World Heritage Site.`},{week:5,recapId:`recap-16`,quote:`The Frankie Zone may have closed for one week. Property values have collapsed again.`}];function dc(e){return Math.max(1,e-1)}function fc(e,t=2){return{collisions:e.slice(0,t),moreCount:Math.max(0,e.length-t)}}function pc(e,t){return Ys[e]??t.split(/\s+/)[0]??t}function mc(e){return`THE ${e.toUpperCase()} ZONE`}function hc(e){return`${e} Zone`}function gc(e,t){let{completedThroughWeek:n,partialWeek:r,finalizedMatchupKeys:i}=t;return r!==void 0&&e>=r?{completedThroughWeek:n,partialWeek:r,finalizedMatchupKeys:i}:{completedThroughWeek:Math.min(n,e)}}function _c(e,t,n){let r=0,i=Math.max(n.completedThroughWeek,n.partialWeek??0);for(let a=1;a<=i;a++)bc(e,a,t,n)===`W`&&r++;return r}function vc(e,t,n){let r=0,i=Math.max(n.completedThroughWeek,n.partialWeek??0);for(let a=1;a<=i;a++)bc(e,a,t,n)===`L`&&r++;return r}function yc(e,t){return e<=t.completedThroughWeek||t.partialWeek===e&&!!t.finalizedMatchupKeys?.size}function bc(e,t,n,r){if(!yc(t,r))return null;let i=n.get(t);if(!i?.length)return null;let a=i.find(t=>t.roster_id===e);if(!a||!H(a.matchup_id))return null;let o=i.find(t=>H(t.matchup_id)&&t.matchup_id===a.matchup_id&&t.roster_id!==e);if(!o)return null;if(r.partialWeek===t&&t>r.completedThroughWeek){let e=`${t}-${a.matchup_id}`;if(!r.finalizedMatchupKeys?.has(e))return null}return a.points===0&&o.points===0&&!a.starters?.some((e,t)=>(a.starters_points[t]??0)>0)?null:a.points>o.points?`W`:o.points>a.points?`L`:`T`}function xc(e,t,n,r){return ac([...t.entries()].map(([t,i])=>{let a=_c(t,e,r),o=vc(t,e,r),s=0,c=0,l=[],u=Math.max(n,r.partialWeek??0);for(let n=1;n<=u;n++){let i=bc(t,n,e,r);if(!i)continue;let a=e.get(n),o=a?.find(e=>e.roster_id===t),u=a?.find(e=>o&&H(o.matchup_id)&&H(e.matchup_id)&&e.matchup_id===o.matchup_id&&e.roster_id!==t);o&&u&&(s+=o.points,c+=u.points,l.push(i))}let d=l.length===0?``:(()=>{let e=l[l.length-1],t=0;for(let n=l.length-1;n>=0&&l[n]===e;n--)t++;return`${e}${t}`})();return{rosterId:t,teamName:i.teamName,displayName:i.displayName,wins:a,losses:o,ties:0,pointsFor:s,pointsAgainst:c,streak:d}}))}function Sc(e){let{completedThroughWeek:t,weekInProgress:n,selectedWeek:r,matchupsByWeek:i,players:a,nflWeekGames:o}=e;if(!n||r<=t||!a||!o?.length)return{completedThroughWeek:t};let s=i.get(r);if(!s?.length)return{completedThroughWeek:t};let c=ms(r,s,a,o);return c.size?{completedThroughWeek:t,partialWeek:r,finalizedMatchupKeys:c}:{completedThroughWeek:t}}function Cc(e,t,n,r){let i=Math.max(r.completedThroughWeek,r.partialWeek??0);for(let a=1;a<=i;a++){let i=gc(a,r),o=_c(e,n,i),s=vc(e,n,i);if(o===0&&s>=t)return a}return null}function wc(e,t,n,r){let i=Js.renameAtLosses,a=null;for(let o of e){if(o.wins>0||o.losses<i)continue;let e=pc(t.get(o.rosterId)?.userId??``,o.displayName),s=Cc(o.rosterId,i,n,r)??r.completedThroughWeek;(!a||s<a.week)&&(a={week:s,name:e})}return a?.name??Js.holderName}function Tc(e,t,n){let r=[],i=Math.max(n.completedThroughWeek,n.partialWeek??0);for(let a of t.values()){let o=0;for(let s=1;s<=i;s++){let i=gc(s,n),c=_c(a.rosterId,e,i);if(o===0&&c===1){if((s<=1?0:vc(a.rosterId,e,gc(s-1,n)))<1){o=c;continue}let i=e.get(s),l=i?.find(e=>e.roster_id===a.rosterId),u=i?.find(e=>l&&H(l.matchup_id)&&H(e.matchup_id)&&e.matchup_id===l.matchup_id&&e.roster_id!==a.rosterId),d=u?t.get(u.roster_id):void 0,f=V(a.rosterId,a.displayName),p=u?V(u.roster_id,d?.displayName??d?.teamName??`opponent`):`opponent`,m=l?.points??0;r.push({rosterId:a.rosterId,teamName:a.teamName,displayName:a.displayName,week:s,points:m,opponentLabel:p,line:`${f} escaped W${s} · ${m.toFixed(2)} vs ${p}`})}o=c}}return r.sort((e,t)=>e.week-t.week||e.teamName.localeCompare(t.teamName))}function Ec(e){let t=new Map,n=new Map;for(let t of e){if(!H(t.matchup_id))continue;let e=n.get(t.matchup_id)??[];e.push(t),n.set(t.matchup_id,e)}for(let e of n.values())e.length===2&&(t.set(e[0].roster_id,e[1].roster_id),t.set(e[1].roster_id,e[0].roster_id));return t}function Dc(e,t,n,r,i=18){for(let a=r;a<=i;a++){let r=t.get(a)?.get(e);if(r==null)continue;let i=n.get(r);return{rosterId:r,displayName:i?.displayName??`Roster ${r}`,teamName:i?.teamName??`Team ${r}`,record:i?cc(i):`—`,week:a}}return null}function Oc(e,t,n,r,i,a=15){let o=[],s=dc(a);for(let a=r;a<=s;a++){let r=t.get(a);if(!r)continue;let s=new Set;for(let t of e){let c=r.get(t);if(c==null||!e.has(c))continue;let l=[t,c].sort().join(`-`);if(s.has(l))continue;s.add(l);let u=n.get(t),d=n.get(c);o.push({week:a,weeksUntil:Math.max(0,a-i),rosterA:t,rosterB:c,labelA:V(t,u?.displayName??`Roster ${t}`),labelB:V(c,d?.displayName??`Roster ${c}`)})}}return o.sort((e,t)=>e.week-t.week)}function kc(e){let t=new Map;for(let[n,r]of e)t.set(n,Ec(r));return t}function Ac(e,t,n,r){let i=`${e} STILL WINLESS · AFTER WEEK ${t}`;return n?`${i} · WEEK ${r} IN PROGRESS`:i}function jc(e,t){return`YOU ARE HERE · ${`0-${e}`}${t?` · UP NEXT`:``}`}function Mc(e){let t=Js.renameAtLosses-e;return t<=0?`RECORD BROKEN — ZONE RENAMED`:t===1?`1 loss from breaking the record`:`${t} losses from breaking the record`}function Nc(e){let{teams:t,matchupsByWeek:n,scheduleByWeek:r,completedThroughWeek:i,selectedWeek:a,weekInProgress:o,players:s,nflWeekGames:c,playoffWeekStart:l=15}=e,u=Sc({completedThroughWeek:i,weekInProgress:o,selectedWeek:a,matchupsByWeek:n,players:s,nflWeekGames:c}),d=xc(n,t,i,u),f=u.completedThroughWeek,p=u.partialWeek!==void 0&&u.partialWeek>i,m=wc(d,t,n,u),h=d.filter(e=>e.wins===0).sort((e,t)=>t.losses-e.losses||e.pointsFor-t.pointsFor),g=new Map(d.map(e=>[e.rosterId,e])),_=p?(u.partialWeek??i)+1:i+1,v=p?u.partialWeek??a:i,y=[...t.values()].find(e=>e.userId===Js.holderUserId)?.rosterId,b=y?d.find(e=>e.rosterId===y):void 0,x=b?cc(b):null,S=new Set(h.map(e=>e.rosterId)),C=h.map(e=>({rosterId:e.rosterId,displayName:e.displayName,teamName:e.teamName,wins:e.wins,losses:e.losses,pointsFor:e.pointsFor,record:cc(e),lossesToRecord:Math.max(0,Js.renameAtLosses-e.losses),nextOpponent:Dc(e.rosterId,r,g,_)})),w=Tc(n,t,u),{collisions:T,moreCount:E}=fc(Oc(S,r,t,_,v,l));return{zoneName:m,heroTitle:mc(m),tabLabel:hc(m),censusLine:Ac(h.length,f,o,a),weekInProgressNote:p?`Week ${u.partialWeek} in progress — zone updated for finalized matchups only.`:o?`Week ${a} in progress — zone updates when matchups finalize.`:null,residents:C,escapes:w,collisions:T,moreCollisionsCount:E,isEmpty:h.length===0,frankieRecordLabel:x,throughWeek:p?u.partialWeek??f:f}}function Pc(e,t,n){let r=new Map(e);return r.set(t,Ec(n)),r}var Fc={width:1080,height:1350};function Ic(e,t){return{id:e,title:t,basename:e,...Fc}}var Lc=[{id:`results-w4-m2`,title:`Frankie 144.8 – Kayser 128.4`},{id:`results-w1-m5`,title:`Steven 199.4 – Frankie 135.4`},{id:`results-w2-m6`,title:`Eric 142.7 – Frankie 105.2`},{id:`results-w3-m6`,title:`Jamil 113.6 – Frankie 95.8`}];function Rc(){return Lc.map(e=>Ic(e.id,e.title))}async function zc(e){let t=await fetch(`${Ks}${e}`);if(!t.ok)throw Error(`Sleeper API ${e}: ${t.status}`);return t.json()}function Bc(){return zc(`/state/nfl`)}function Vc(e,t,n=`regular`){return zc(`/scores/nfl/${n}/${e}/${t}`)}function Hc(e=Gs){return zc(`/league/${e}`)}function Uc(e=Gs){return zc(`/league/${e}/users`)}function Wc(e=Gs){return zc(`/league/${e}/rosters`)}function Gc(e,t=Gs){return zc(`/league/${t}/matchups/${e}`)}function Kc(e,t=Gs){return zc(`/league/${t}/transactions/${e}`)}async function qc(e,t=Gs){return e<1?[]:(await Promise.all(Array.from({length:e},(e,n)=>Kc(n+1,t)))).flat()}async function Jc(e,t=Gs){let n=new Map,r=Array.from({length:e},(e,t)=>t+1),i=await Promise.all(r.map(e=>Gc(e,t).then(t=>({w:e,rows:t}))));for(let{w:e,rows:t}of i)t?.length&&t.some(e=>e.points>0||e.starters?.length)&&n.set(e,t);return n}async function Yc(e,t,n=Gs){let r=new Map;if(t<e)return r;let i=Array.from({length:t-e+1},(t,n)=>e+n),a=await Promise.all(i.map(e=>Gc(e,n).then(t=>({w:e,rows:t}))));for(let{w:e,rows:t}of a)t?.length&&r.set(e,t);return r}var Xc=12,Zc=18;function Qc(e){return zc(`/league/${e}/winners_bracket`)}function $c(e){return zc(`/league/${e}/losers_bracket`)}async function el(e=Gs){let t=[],n=!1,r=e,i=0;for(;r&&i<Xc;)try{let e=await Hc(r),[n,a]=await Promise.all([Uc(r),Wc(r)]),o=ec(n,a),[s,c,l]=await Promise.all([qc(Zc,r),Qc(r).catch(()=>null),$c(r).catch(()=>null)]);t.push({league:e,rosters:a,teams:o,transactions:s,winnersBracket:c,losersBracket:l}),r=e.previous_league_id??null,i++}catch{i>0&&(n=!0);break}return{bundles:t,priorSeasonsFailed:n}}var tl=[],nl=`/gwb-fe006a16/`;function rl(e,t,n){return`${nl}slides/${e}.${t}.${n}`}async function il(e){let t=rl(e,`full`,`jpg`),n=await fetch(t);if(!n.ok)throw Error(`Could not load full slide`);return n.blob()}async function al(e,t){try{let n=await il(e),r=new File([n],`${e}.jpg`,{type:n.type||`image/jpeg`});if(typeof navigator.share==`function`&&(!navigator.canShare||navigator.canShare({files:[r]})))return await navigator.share({files:[r],title:t}),`shared`;let i=URL.createObjectURL(n),a=document.createElement(`a`);return a.href=i,a.download=`${e}.jpg`,a.click(),URL.revokeObjectURL(i),`downloaded`}catch{return`error`}}var ol=48,sl=`button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])`;function cl({slides:e,index:t,onClose:n,onIndexChange:r,returnFocusRef:i}){let a=(0,v.useRef)(null),o=(0,v.useRef)(null),s=(0,v.useRef)(null),[c,l]=(0,v.useState)(!1),[u,d]=(0,v.useState)(`idle`),f=e[t],p=(0,v.useCallback)(()=>{t>0&&r(t-1)},[t,r]),m=(0,v.useCallback)(()=>{t<e.length-1&&r(t+1)},[t,r,e.length]);(0,v.useEffect)(()=>{let e=document.body.style.overflow;return document.body.style.overflow=`hidden`,a.current?.focus(),()=>{document.body.style.overflow=e,i?.current?.focus()}},[i]),(0,v.useEffect)(()=>{l(!1),d(`idle`)},[f?.basename]),(0,v.useEffect)(()=>{let e=e=>{if(e.key===`Escape`)e.preventDefault(),n();else if(e.key===`ArrowLeft`)e.preventDefault(),p();else if(e.key===`ArrowRight`)e.preventDefault(),m();else if(e.key===`Tab`&&a.current){let t=[...a.current.querySelectorAll(sl)].filter(e=>!e.hasAttribute(`disabled`));if(!t.length)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())}};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[n,p,m]);let h=e=>{s.current=e.changedTouches[0]?.clientX??null},g=e=>{let t=s.current,n=e.changedTouches[0]?.clientX;if(s.current=null,t==null||n==null)return;let r=n-t;r>ol?p():r<-48&&m()},_=(0,v.useCallback)(async()=>{let e=o.current;if(e){try{typeof e.decode==`function`&&await e.decode()}catch{}e.naturalWidth>0&&l(!0)}},[]),y=(0,v.useCallback)(async()=>{if(f){d(`busy`);try{let e=await il(f.basename),t=new File([e],`${f.basename}.jpg`,{type:e.type||`image/jpeg`});if(typeof navigator.share==`function`&&(!navigator.canShare||navigator.canShare({files:[t]}))){await navigator.share({files:[t],title:f.title}),d(`done`);return}let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=`${f.basename}.jpg`,r.rel=`noopener`,document.body.appendChild(r),r.click(),r.remove(),URL.revokeObjectURL(n),d(`done`)}catch{d(`error`)}}},[f]);if(!f)return null;let b=rl(f.basename,`full`,`webp`),x=rl(f.basename,`full`,`jpg`),S=u===`busy`?`Saving…`:u===`done`?`Saved`:u===`error`?`Try again`:`Save image`;return(0,B.jsxs)(`div`,{ref:a,role:`dialog`,"aria-modal":`true`,"aria-label":`Slide ${t+1} of ${e.length}: ${f.title}`,tabIndex:-1,className:`fixed inset-0 z-50 flex flex-col bg-black/92 backdrop-blur-sm`,onClick:e=>{e.target===e.currentTarget&&n()},onTouchStart:h,onTouchEnd:g,children:[(0,B.jsxs)(`div`,{className:`flex shrink-0 flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6`,children:[(0,B.jsxs)(`p`,{className:`text-sm text-white/80`,children:[(0,B.jsxs)(`span`,{className:`block sm:inline`,children:[t+1,` / `,e.length]}),(0,B.jsxs)(`span`,{className:`mt-0.5 block truncate sm:mt-0 sm:inline`,children:[(0,B.jsx)(`span`,{className:`hidden sm:inline`,children:` · `}),f.title]})]}),(0,B.jsxs)(`div`,{className:`flex shrink-0 items-center justify-end gap-2`,children:[(0,B.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-lg border border-white/25 px-3 py-2 text-sm font-medium text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gwb-accent)] disabled:opacity-50`,onClick:()=>void y(),disabled:u===`busy`,"aria-label":`Save or share full size slide image`,children:S}),(0,B.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-lg border border-white/20 px-3 py-2 text-sm font-medium text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gwb-accent)]`,onClick:n,"aria-label":`Close slide viewer`,children:`Close`})]})]}),(0,B.jsxs)(`div`,{className:`relative flex min-h-0 flex-1 items-center justify-center px-14 pb-4 pt-2 sm:px-20`,children:[(0,B.jsx)(`button`,{type:`button`,className:`absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/25 bg-black/50 p-3 text-white hover:bg-black/70 disabled:opacity-30 sm:left-4`,onClick:p,disabled:t===0,"aria-label":`Previous slide`,children:(0,B.jsx)(`span`,{"aria-hidden":`true`,children:`‹`})}),(0,B.jsxs)(`div`,{className:`relative z-10 flex max-h-[min(78dvh,900px)] w-full max-w-[min(100%,720px)] items-center justify-center`,children:[!c&&(0,B.jsx)(`div`,{className:`absolute inset-0 flex items-center justify-center text-sm text-white/50`,"aria-hidden":`true`,children:`Loading slide…`}),(0,B.jsx)(`img`,{ref:o,src:x,srcSet:`${b} ${f.width}w`,sizes:`(max-width: 720px) 100vw, 720px`,alt:f.title,width:f.width,height:f.height,decoding:`async`,fetchPriority:`high`,className:`block max-h-[min(78dvh,900px)] w-auto max-w-full object-contain transition-opacity duration-150 ${c?`opacity-100`:`opacity-0`}`,draggable:!1,onLoad:()=>{_()},onError:e=>{let t=e.currentTarget;t.src.endsWith(`.jpg`)||(t.removeAttribute(`srcset`),t.src=x)}},f.basename)]}),(0,B.jsx)(`button`,{type:`button`,className:`absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/25 bg-black/50 p-3 text-white hover:bg-black/70 disabled:opacity-30 sm:right-4`,onClick:m,disabled:t===e.length-1,"aria-label":`Next slide`,children:(0,B.jsx)(`span`,{"aria-hidden":`true`,children:`›`})})]})]})}var ll=540,ul=675;function dl({losses:e}){return(0,B.jsx)(`div`,{className:`pb-1`,children:(0,B.jsx)(`ol`,{className:`flex flex-wrap gap-1.5`,"aria-label":`Winless path tracker`,children:lc.map(t=>{let n=t===e,r=t===Js.lossesWithoutWin,i=t===Js.renameAtLosses;return(0,B.jsxs)(`li`,{className:`flex flex-col items-center rounded-lg border px-2 py-2 text-center ${n?`border-teal-400/70 bg-teal-950/40`:`border-[var(--gwb-border)] bg-[#0d1319]`}`,children:[(0,B.jsxs)(`span`,{className:`font-['Bebas Neue'] text-lg leading-none ${n?`text-teal-300`:`text-[var(--gwb-muted)]`}`,children:[`0-`,t]}),r&&(0,B.jsx)(`span`,{className:`mt-1 max-w-[4.5rem] text-[0.55rem] font-semibold uppercase leading-tight text-[var(--gwb-accent)]`,children:`Frankie's record (2015)`}),i&&(0,B.jsx)(`span`,{className:`mt-1 max-w-[4.5rem] text-[0.55rem] font-semibold uppercase leading-tight text-red-300`,children:`Zone renamed`}),n&&(0,B.jsx)(`span`,{className:`mt-1 text-[0.6rem] font-bold uppercase tracking-wide text-teal-300`,children:`Here`})]},t)})})})}function fl({collision:e}){let t=e.weeksUntil===0?`THIS WEEK`:e.weeksUntil===1?`1 WEEK TO THE COLLISION`:`${e.weeksUntil} WEEKS TO THE COLLISION`;return(0,B.jsxs)(`article`,{className:`rounded-xl border-2 border-[var(--gwb-accent)] bg-gradient-to-b from-amber-950/50 to-[var(--gwb-surface)] p-4`,children:[(0,B.jsx)(`p`,{className:`font-['Bebas Neue'] text-2xl tracking-wide text-[var(--gwb-accent)]`,children:t}),(0,B.jsxs)(`p`,{className:`mt-2 text-lg font-semibold leading-snug`,children:[e.labelA,` vs `,e.labelB]}),(0,B.jsxs)(`p`,{className:`mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--gwb-muted)]`,children:[`Week `,e.week,` they collide / Who survives?`]})]})}function pl({teams:e,matchupsByWeek:t,selectedWeek:n,completedThroughWeek:r,weekInProgress:i,nflState:a,players:o,ensurePlayers:s,deferralNote:c,playoffWeekStart:l,onOpenRecap:u,initialSlideId:d,onSlideUrlChange:f}){let[p,m]=(0,v.useState)(()=>kc(t)),h=(0,v.useRef)(new Set),[g,_]=(0,v.useState)(!1),[y,b]=(0,v.useState)(null),[x,S]=(0,v.useState)(null),C=(0,v.useMemo)(()=>Rc(),[]);(0,v.useEffect)(()=>{if(!i){b(null);return}s();let e=!1;return Vc(a.season,n,a.season_type).then(t=>{e||b(t)}).catch(()=>{e||b(null)}),()=>{e=!0}},[i,n,a.season,a.season_type,s]),(0,v.useEffect)(()=>{let e=[];for(let t of C)for(let n of[`webp`,`jpg`]){let r=document.createElement(`link`);r.rel=`preload`,r.as=`image`,r.href=rl(t.basename,`thumb`,n),document.head.appendChild(r),e.push(r)}return()=>{for(let t of e)t.remove()}},[C]),(0,v.useEffect)(()=>{m(kc(t));for(let e of t.keys())h.current.add(e)},[t]),(0,v.useEffect)(()=>{let e=!1;return _(!1),(async()=>{let t=[];for(let e=1;e<=18;e++)h.current.has(e)||t.push(e);await Promise.all(t.map(async t=>{if(!e){h.current.add(t);try{let e=await Gc(t);if(!e?.length)return;m(n=>Pc(n,t,e))}catch{h.current.delete(t)}}})),e||_(!0)})(),()=>{e=!0}},[t]);let w=(0,v.useMemo)(()=>Nc({teams:e,matchupsByWeek:t,scheduleByWeek:p,completedThroughWeek:r,selectedWeek:n,weekInProgress:i,players:o,nflWeekGames:y,playoffWeekStart:l}),[e,t,p,r,n,i,o,y,l]),T=(0,v.useMemo)(()=>{let e=new Map;return C.forEach((t,n)=>e.set(t.id,n)),e},[C]),E=(0,v.useCallback)(e=>{S(e);let t=C[e];f?.(t?.id??null)},[C,f]),D=(0,v.useCallback)(()=>{S(null),f?.(null)},[f]);(0,v.useEffect)(()=>{if(!d)return;let e=T.get(d);e!=null&&S(e)},[d,T]);let O=(0,v.useMemo)(()=>{let e=new Map;for(let t of ko.recaps)e.set(t.id,t.title);return e},[]);return(0,B.jsxs)(`div`,{id:`frankie-zone-section`,className:`space-y-8`,children:[w.weekInProgressNote?(0,B.jsx)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:w.weekInProgressNote}):c&&(0,B.jsx)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:c}),(0,B.jsxs)(`header`,{className:`text-center`,children:[(0,B.jsx)(`h2`,{className:`font-['Anton'] text-4xl uppercase leading-tight text-[var(--gwb-accent)] sm:text-5xl`,children:w.heroTitle}),(0,B.jsx)(`p`,{className:`mt-2 font-['Bebas Neue'] text-lg tracking-[0.12em] text-[var(--gwb-text)] sm:text-xl`,children:w.censusLine})]}),w.isEmpty?(0,B.jsxs)(`div`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-8 text-center`,children:[(0,B.jsx)(`p`,{className:`font-['Bebas Neue'] text-2xl tracking-wide text-[var(--gwb-accent)]`,children:`ZONE EMPTY`}),(0,B.jsx)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:w.frankieRecordLabel?`Frankie is ${w.frankieRecordLabel} this season. The 0-${Js.lossesWithoutWin} mark from 2015 still stands in league lore.`:`Frankie's 0-${Js.lossesWithoutWin} record from 2015 still stands in league lore.`})]}):(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`section`,{"aria-labelledby":`fz-census-heading`,children:[(0,B.jsx)(`h3`,{id:`fz-census-heading`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Zone census`}),(0,B.jsx)(`ul`,{className:`space-y-3`,role:`list`,children:w.residents.map(e=>(0,B.jsx)(`li`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-4 py-3`,children:(0,B.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`p`,{className:`text-lg font-semibold`,children:V(e.rosterId,e.displayName)}),(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[e.teamName,(0,B.jsxs)(`span`,{className:`ml-1 text-xs`,title:`Sleeper: ${e.displayName}`,children:[`(@`,e.displayName,`)`]})]})]}),(0,B.jsxs)(`div`,{className:`text-right`,children:[(0,B.jsx)(`p`,{className:`font-['Bebas Neue'] text-2xl text-red-300`,children:e.record}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[e.pointsFor.toFixed(2),` PF`]})]})]})},e.rosterId))})]}),(!g||w.collisions.length>0||w.moreCollisionsCount>0)&&(0,B.jsxs)(`section`,{"aria-labelledby":`fz-collisions-heading`,children:[(0,B.jsx)(`h3`,{id:`fz-collisions-heading`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:`Collisions`}),g?w.collisions.length>0?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`ul`,{className:`space-y-3`,role:`list`,children:w.collisions.map(e=>(0,B.jsx)(`li`,{children:(0,B.jsx)(fl,{collision:e})},`${e.week}-${e.rosterA}-${e.rosterB}`))}),w.moreCollisionsCount>0&&(0,B.jsxs)(`p`,{className:`mt-2 text-xs text-[var(--gwb-muted)]`,children:[`+`,w.moreCollisionsCount,` more zone-vs-zone games this season`]})]}):(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:`No head-to-head collisions scheduled between current residents.`}):(0,B.jsx)(`p`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-4 py-3 text-sm text-[var(--gwb-muted)]`,"data-schedule-loading":!0,children:`Loading season schedule for collision watch…`})]}),(0,B.jsxs)(`section`,{"aria-labelledby":`fz-residents-heading`,children:[(0,B.jsx)(`h3`,{id:`fz-residents-heading`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`You are here`}),(0,B.jsx)(`ul`,{className:`space-y-6`,role:`list`,children:w.residents.map(e=>(0,B.jsxs)(`li`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[#0d1319] p-4`,children:[(0,B.jsxs)(`p`,{className:`font-medium`,children:[V(e.rosterId,e.displayName),` · `,e.teamName]}),(0,B.jsx)(`p`,{className:`mt-1 text-xs font-semibold uppercase tracking-wide text-teal-300`,children:jc(e.losses,!!e.nextOpponent)}),(0,B.jsx)(`div`,{className:`mt-3`,children:(0,B.jsx)(dl,{losses:e.losses})}),(0,B.jsx)(`p`,{className:`mt-3 text-sm text-[var(--gwb-muted)]`,children:Mc(e.losses)}),e.nextOpponent&&(0,B.jsxs)(`div`,{className:`mt-4 rounded-lg border border-teal-900/50 bg-teal-950/20 px-3 py-2`,children:[(0,B.jsxs)(`p`,{className:`text-xs font-semibold uppercase tracking-wide text-teal-300`,children:[`Up next · Week `,e.nextOpponent.week]}),(0,B.jsxs)(`p`,{className:`mt-1 font-medium`,children:[V(e.nextOpponent.rosterId,e.nextOpponent.displayName),` `,(0,B.jsxs)(`span`,{className:`text-[var(--gwb-muted)]`,children:[`(`,e.nextOpponent.record,`)`]})]}),(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:e.nextOpponent.teamName})]})]},e.rosterId))})]})]}),w.escapes.length>0&&(0,B.jsxs)(`section`,{"aria-labelledby":`fz-escape-heading`,children:[(0,B.jsx)(`h3`,{id:`fz-escape-heading`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Escape log`}),(0,B.jsx)(`ul`,{className:`space-y-2 text-sm`,role:`list`,children:w.escapes.map(e=>(0,B.jsx)(`li`,{className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2`,children:e.line},`${e.rosterId}-${e.week}`))})]}),(0,B.jsxs)(`section`,{"aria-labelledby":`fz-slides-heading`,children:[(0,B.jsx)(`h3`,{id:`fz-slides-heading`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Slides`}),(0,B.jsx)(`ul`,{className:`grid grid-cols-2 gap-2 sm:grid-cols-3`,role:`list`,children:C.map((e,t)=>{let n=rl(e.basename,`thumb`,`jpg`);return(0,B.jsx)(`li`,{children:(0,B.jsxs)(`button`,{type:`button`,className:`group block w-full overflow-hidden rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] text-left transition hover:border-[var(--gwb-accent)]`,onClick:()=>E(t),"aria-label":`Open ${e.title}`,children:[(0,B.jsx)(`img`,{src:n,alt:``,width:ll,height:ul,loading:`eager`,decoding:`sync`,fetchPriority:`high`,"data-fz-slide-thumb":e.id,className:`aspect-[4/5] w-full bg-[#0d1319] object-cover`}),(0,B.jsx)(`p`,{className:`truncate px-2 py-1.5 text-xs text-[var(--gwb-muted)]`,children:e.title})]})},e.id)})})]}),(0,B.jsxs)(`section`,{"aria-labelledby":`fz-lore-heading`,children:[(0,B.jsx)(`h3`,{id:`fz-lore-heading`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Zone lore`}),(0,B.jsx)(`ol`,{className:`space-y-3 border-l border-[var(--gwb-border)] pl-4`,children:uc.map(e=>(0,B.jsxs)(`li`,{className:`relative`,children:[(0,B.jsx)(`span`,{className:`absolute -left-[1.125rem] top-2 h-2 w-2 rounded-full bg-[var(--gwb-accent)]`,"aria-hidden":!0}),(0,B.jsxs)(`button`,{type:`button`,className:`w-full rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-4 py-3 text-left transition hover:border-[var(--gwb-accent)]`,onClick:()=>u(e.week,e.recapId),children:[(0,B.jsxs)(`p`,{className:`text-sm leading-snug`,children:[`“`,e.quote,`”`]}),(0,B.jsxs)(`p`,{className:`mt-2 text-xs text-[var(--gwb-muted)]`,children:[`Week `,e.week,O.get(e.recapId)?` · ${O.get(e.recapId)}`:``]})]})]},`${e.recapId}-${e.quote}`))})]}),x!==null&&(0,B.jsx)(cl,{slides:C,index:x,onClose:D,onIndexChange:e=>{S(e),f?.(C[e]?.id??null)}})]})}function ml(){return(0,B.jsxs)(`footer`,{className:`mt-10 border-t border-[var(--gwb-border)] pt-4 text-xs leading-relaxed text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`p`,{className:`font-semibold text-[var(--gwb-text)]`,children:`Sound`}),(0,B.jsxs)(`p`,{children:[`"Impact Moderato", "Volatile Reaction", "Sneaky Snitch", and "Monkeys Spinning Monkeys" Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0,`,` `,(0,B.jsx)(`a`,{href:`https://creativecommons.org/licenses/by/4.0/`,className:`text-[var(--gwb-accent)] underline`,rel:`noopener noreferrer`,target:`_blank`,children:`https://creativecommons.org/licenses/by/4.0/`})]})]})}var hl=864e5;function gl(e){if(!e||typeof e!=`object`)return null;let t=String(e.first_name??``),n=String(e.last_name??``),r=e.full_name||`${t} ${n}`.trim()||`Unknown`;return{first_name:t,last_name:n,position:e.position??null,team:e.team??null,full_name:r}}function _l(){try{let e=localStorage.getItem(qs);if(!e)return null;let t=JSON.parse(e);return Date.now()-t.fetchedAt>hl?null:t}catch{return null}}function vl(e){let t={fetchedAt:Date.now(),players:e};try{localStorage.setItem(qs,JSON.stringify(t))}catch{}}async function yl(e=!1){if(!e){let e=_l();if(e)return e.players}let t=await fetch(`${Ks}/players/nfl`);if(!t.ok)throw Error(`Failed to load players (${t.status})`);let n=await t.json(),r={};for(let[e,t]of Object.entries(n)){let n=gl(t);n&&(r[e]=n)}return vl(r),r}function bl(e,t){let n=t[e];return n?n.position?`${n.full_name} (${n.position})`:n.full_name:e.length<8?e:`Player`}var xl=new Set([`waiver`,`free_agent`]),Sl=new Set([`waiver`,`free_agent`]);function Cl(e){return e===`waiver`||e===`free_agent`?e:e===`trade`?`trade`:e===`commissioner`?`commissioner`:`other`}function wl(e){let t=[];for(let n of e){if(n.status!==`complete`)continue;let e=Cl(n.type),r=n.adds??{};if(n.type===`trade`){for(let[i,a]of Object.entries(r))typeof a==`number`&&t.push({rosterId:a,playerId:i,time:n.status_updated,via:e});continue}let i=Al(n);if(i!=null)for(let a of Object.keys(r))t.push({rosterId:i,playerId:a,time:n.status_updated,via:e})}return t}function Tl(e,t,n,r){let i=null;for(let a of e)a.rosterId===t&&a.playerId===n&&(a.time>=r||(!i||a.time>i.time)&&(i=a));return i}function El(e,t,n,r,i){let a=Tl(e,t,n,i);return!a||!Sl.has(a.via)?!1:a.time===r}function Dl(e,t){let n=e.players_points?.[t];return typeof n==`number`&&Number.isFinite(n)?n:0}function Ol(e,t){return!!e?.players?.includes(t)}function kl(e,t){return t!==`0`&&(e.starters??[]).includes(t)}function Al(e){let t=e.roster_ids?.[0];return typeof t==`number`?t:null}function jl(e){let t=e.netWaiverPoints,n=t>=0?`+`:`−`;return`${e.rosteredPickups} rostered pickups · net ${n}${Math.abs(t).toFixed(2)} points`}function Ml(e,t){let n=new Map;for(let r=1;r<=t;r++){let t=-1;for(let n of e)n.type===`waiver`&&n.leg===r&&typeof n.status_updated==`number`&&n.status_updated>t&&(t=n.status_updated);t>=0&&n.set(r,t)}return n}function Nl(e,t){let n=e.wes??-1/0,r=t.wes??-1/0;if(r!==n)return r-n;if(t.netWaiverPoints!==e.netWaiverPoints)return t.netWaiverPoints-e.netWaiverPoints;let i=e.hitRate??-1,a=t.hitRate??-1;return a===i?e.failedClaims-t.failedClaims:a-i}function Pl(e){let{transactions:t,matchupsByWeek:n,teams:r,rosters:i,scoringThrough:a,selectedWeek:o,selectedWeekComplete:s}=e,c=Ml(t,a),l=c.get(a),u=wl(t),d=new Map;for(let e=1;e<=a;e++){let t=n.get(e);t?.length&&d.set(e,new Map(t.map(e=>[e.roster_id,e])))}let f=[],p=[],m=new Map,h=[];t.forEach((e,t)=>{if(!xl.has(e.type))return;let n=Al(e);if(n==null)return;let r=e.status===`failed`?`failed`:e.status===`complete`?`complete`:null;if(!r)return;let i=Object.keys(e.adds??{}),a=Object.keys(e.drops??{}),o=e.transaction_id??`${e.leg}-${e.status_updated}-${t}`,s=r===`complete`&&i.length>0&&l!=null&&e.status_updated>=l;if(r===`failed`&&m.set(n,(m.get(n)??0)+1),h.push({id:o,leg:e.leg,rosterId:n,type:e.type,status:r,statusUpdated:e.status_updated,adds:i,drops:a,notes:e.metadata?.notes??null,startedPoints:null,pending:s}),r===`complete`){for(let t of i)f.push({playerId:t,rosterId:n,time:e.status_updated,leg:e.leg,type:e.type,transactionId:o,started:0,bench:0,startWeeks:0,hit10:0,weeks:[],weeklyStarted:new Map,weeklyBench:new Map});for(let t of a)p.push({playerId:t,rosterId:n,time:e.status_updated,leg:e.leg,transactionId:o,regretByWeek:new Map})}});let g=new Map;for(let e of f){let t=`${e.rosterId}:${e.playerId}`,n=g.get(t);n?n.push(e):g.set(t,[e])}for(let e of g.values())e.sort((e,t)=>e.time-t.time);let _=[];for(let[e,t]of g){let n=Number(e.split(`:`)[0]),r=e.slice(e.indexOf(`:`)+1);for(let[e,i]of d){let a=c.get(e);if(a==null)continue;let o=i.get(n);if(!Ol(o,r)||!o)continue;let s=t.filter(e=>e.time<a);if(!s.length)continue;let l=s[s.length-1];if(!El(u,n,r,l.time,a))continue;let d=Dl(o,r);l.weeks.push(e),kl(o,r)?(l.started+=d,l.startWeeks+=1,d>=10&&(l.hit10+=1),l.weeklyStarted.set(e,(l.weeklyStarted.get(e)??0)+d),_.push({week:e,playerId:r,points:d,rosterId:n})):(l.bench+=d,l.weeklyBench.set(e,(l.weeklyBench.get(e)??0)+d))}}let v=[];for(let e of p)for(let[t,n]of d){let r=c.get(t);if(r!=null&&e.time<r&&!Ol(n.get(e.rosterId),e.playerId))for(let[r,i]of n){if(r===e.rosterId||!kl(i,e.playerId))continue;let n=Dl(i,e.playerId);e.regretByWeek.set(t,(e.regretByWeek.get(t)??0)+n),v.push({week:t,playerId:e.playerId,points:n,rosterId:e.rosterId,startedByRosterId:r})}}let y=new Map;for(let e of f)y.set(e.transactionId,(y.get(e.transactionId)??0)+e.started);for(let e of h)e.status===`complete`&&e.adds.length&&(e.startedPoints=y.get(e.id)??0);let b=new Map;for(let e of i){let t=e.settings.waiver_position;b.set(e.roster_id,typeof t==`number`?t:null)}let x=new Set([...r.keys(),...f.map(e=>e.rosterId),...p.map(e=>e.rosterId)]),S=[];for(let e of x){let t=r.get(e),n=l==null?[]:f.filter(t=>t.rosterId===e&&t.time<l),i=n.filter(e=>e.weeks.length>0),c=f.filter(t=>t.rosterId===e&&l!=null&&t.time>=l).length,u=n.reduce((e,t)=>e+t.started,0),d=n.reduce((e,t)=>e+t.bench,0),h=n.filter(e=>e.hit10>0).length,g=h,_=p.filter(t=>t.rosterId===e),v=_.reduce((e,t)=>{let n=0;for(let e of t.regretByWeek.values())n+=e;return e+n},0),y=u-v,x=i.length?y/i.length:null,C=i.reduce((e,t)=>!e||t.started>e.started?t:e,null),w=[],T=0;for(let e=1;e<=a;e++){for(let t of n)T+=t.weeklyStarted.get(e)??0;w.push(T)}let E=null,D=null,O=null;s&&o>=1&&o<=a&&(E=n.reduce((e,t)=>e+(t.weeklyStarted.get(o)??0),0),D=_.reduce((e,t)=>e+(t.regretByWeek.get(o)??0),0),O=E-D),S.push({rosterId:e,displayName:t?.displayName??`Roster ${e}`,teamName:t?.teamName??`Roster ${e}`,waiverPriority:b.get(e)??null,pickupCount:n.length,rosteredPickups:i.length,pendingPickups:c,startedPoints:u,benchPoints:d,pointsPerPickup:n.length?u/n.length:null,hitHits:g,hitPickups:h,hitRate:n.length?h/n.length:null,netWaiverPoints:y,dropRegret:v,failedClaims:m.get(e)??0,wes:x,eligible:i.length>=3,poolRank:null,bestPickup:C?{playerId:C.playerId,points:C.started}:null,weeklyStarted:E,weeklyRegret:D,weeklyNet:O,cumulativeStarted:w})}let C=S.filter(e=>e.eligible).sort(Nl);C.forEach((e,t)=>{e.poolRank=t+1});let w=S.filter(e=>!e.eligible).sort(Nl),T=[...C,...w],E=s&&o>=1&&o<=a?[...T].sort((e,t)=>{let n=e.weeklyNet??0,r=t.weeklyNet??0;return r===n?(t.weeklyStarted??0)-(e.weeklyStarted??0):r-n}):[],D=s?_.filter(e=>e.week===o).sort((e,t)=>t.points-e.points)[0]??null:null,O=s?v.filter(e=>e.week===o&&e.points>0).sort((e,t)=>t.points-e.points)[0]??null:null;return h.sort((e,t)=>t.statusUpdated-e.statusUpdated),{scoringThrough:a,selectedWeek:o,selectedWeekComplete:s,managers:T,champion:C[0]??null,cellar:C.length>=2?C[C.length-1]:null,pickupOfWeek:D,worstDropOfWeek:O,moves:h,weeklyRanking:E}}var Fl=[`#e8b923`,`#7fd1c7`,`#f2a3b3`,`#9bb7ff`,`#e08a4f`,`#c6e07a`,`#d7b4f3`,`#8fd0ff`,`#f0d38a`,`#ff8f8f`,`#b8c4ce`,`#6ee7b7`];function Il(e){return Fl[(Math.abs(e)-1)%Fl.length]??Fl[0]}function Ll(e){return e.toFixed(2)}function Rl({managers:e,scoringThrough:t}){let n=[...e].sort((e,t)=>(t.wes??-999)-(e.wes??-999));if(!n.length||t<1)return(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:`Efficiency chart appears after a completed week.`});let r=n.map(e=>e.wes??0),i=Math.min(0,...r),a=Math.max(0,...r),o=(a-i||1)*.08,s=i-o,c=a+o,l=8+n.length*36+8,u=e=>168+(e-s)/(c-s)*496,d=u(0);return(0,B.jsxs)(`svg`,{viewBox:`0 0 720 ${l}`,className:`h-auto w-full`,role:`img`,"aria-label":`Waiver efficiency through week ${t}`,children:[(0,B.jsx)(`line`,{x1:d,y1:8,x2:d,y2:l-8,stroke:`#f4f7fb`,strokeWidth:1.25}),n.map((e,t)=>{let n=8+t*36,r=e.wes??0,i=Math.min(d,u(r)),a=Math.max(d,u(r)),o=e.eligible?Il(e.rosterId):`#243040`,s=r>=0?a+6:i-6;return(0,B.jsxs)(`g`,{children:[(0,B.jsx)(`text`,{x:8,y:n+22,fill:`#f4f7fb`,fontSize:13,fontFamily:`Inter, system-ui, sans-serif`,children:e.displayName}),(0,B.jsx)(`rect`,{x:i,y:n+8,width:Math.max(a-i,1.5),height:18,rx:4,fill:o,stroke:e.eligible?`none`:`#e8b923`,strokeWidth:e.eligible?0:1.25}),(0,B.jsx)(`text`,{x:s,y:n+22,fill:`#f4f7fb`,fontSize:12,fontFamily:`Inter, system-ui, sans-serif`,textAnchor:r>=0?`start`:`end`,children:e.wes==null?`—`:Ll(e.wes)})]},e.rosterId)})]})}function zl({managers:e,scoringThrough:t}){let[n,r]=(0,v.useState)(new Set);if(t<1)return(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:`The week-by-week line appears after a completed week.`});let i=[...e].sort((e,n)=>(n.cumulativeStarted[t-1]??0)-(e.cumulativeStarted[t-1]??0)),a=Math.max(10,...i.map(e=>Math.max(0,...e.cumulativeStarted))),o=e=>40+(t===1?334:(e-1)/(t-1)*668),s=e=>16+(1-e/a)*236,c=[0,a/2,a];return(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`svg`,{viewBox:`0 0 720 280`,className:`h-auto w-full`,role:`img`,"aria-label":`Cumulative started pickup points through week ${t}`,children:[c.map(e=>(0,B.jsxs)(`g`,{children:[(0,B.jsx)(`line`,{x1:40,y1:s(e),x2:708,y2:s(e),stroke:`#243040`}),(0,B.jsx)(`text`,{x:34,y:s(e)+4,fill:`#8fa3b8`,fontSize:11,textAnchor:`end`,fontFamily:`Inter, system-ui, sans-serif`,children:Math.round(e)})]},e)),Array.from({length:t},(e,t)=>t+1).map(e=>(0,B.jsxs)(`text`,{x:o(e),y:272,fill:`#8fa3b8`,fontSize:11,textAnchor:`middle`,fontFamily:`Inter, system-ui, sans-serif`,children:[`W`,e]},e)),i.map(e=>{if(n.has(e.rosterId))return null;let t=e.cumulativeStarted.map((e,t)=>`${t===0?`M`:`L`}${o(t+1).toFixed(1)},${s(e).toFixed(1)}`).join(` `),r=Il(e.rosterId);return(0,B.jsxs)(`g`,{children:[(0,B.jsx)(`path`,{d:t,fill:`none`,stroke:r,strokeWidth:2.4,strokeLinejoin:`round`}),e.cumulativeStarted.map((e,t)=>(0,B.jsx)(`circle`,{cx:o(t+1),cy:s(e),r:3.2,fill:r},t))]},e.rosterId)})]}),(0,B.jsx)(`div`,{className:`mt-2 flex flex-wrap gap-1.5`,children:i.map(e=>{let t=n.has(e.rosterId);return(0,B.jsxs)(`button`,{type:`button`,className:`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs ${t?`border-[var(--gwb-border)] text-[var(--gwb-muted)] opacity-50`:`border-[var(--gwb-border)] text-[var(--gwb-text)]`}`,onClick:()=>{r(t=>{let n=new Set(t);return n.has(e.rosterId)?n.delete(e.rosterId):n.add(e.rosterId),n})},children:[(0,B.jsx)(`span`,{className:`inline-block h-2.5 w-2.5 rounded-sm`,style:{background:Il(e.rosterId)}}),e.displayName]},e.rosterId)})})]})}var Bl=new Intl.DateTimeFormat(`en-US`,{timeZone:`America/New_York`,month:`short`,day:`numeric`,hour:`numeric`,minute:`2-digit`});function Vl(e){return e==null||Number.isNaN(e)?`—`:e.toFixed(2)}function Hl(e){return`Scores after W${e}`}function Ul(e){return e.pickupCount?`${e.hitPickups}/${e.pickupCount}`:`—`}function Wl(e){return{...e,displayName:V(e.rosterId,e.displayName),teamName:`${e.teamName} · @${e.displayName}`}}function Gl(e){return{...e,managers:e.managers.map(Wl),weeklyRanking:e.weeklyRanking.map(Wl),champion:e.champion?Wl(e.champion):null,cellar:e.cellar?Wl(e.cellar):null}}function Kl(e,t){return e.managers.find(e=>e.rosterId===t)?.displayName??`Roster ${t}`}function ql({board:e,players:t,deferralNote:n,loadError:r}){let i=(0,v.useMemo)(()=>Gl(e),[e]),[a,o]=(0,v.useState)(`all`),[s,c]=(0,v.useState)(`all`),[l,u]=(0,v.useState)(`all`),[d,f]=(0,v.useState)(!1),p=(0,v.useMemo)(()=>i.moves.filter(e=>!(!d&&e.leg!==i.selectedWeek||a!==`all`&&e.rosterId!==a||s!==`all`&&e.status!==s||l!==`all`&&e.type!==l)),[d,i.moves,i.selectedWeek,l,a,s]),m=e=>bl(e,t??{});return(0,B.jsxs)(`div`,{id:`waiver-wire-panel`,className:`space-y-8`,children:[r&&(0,B.jsxs)(`p`,{className:`rounded-lg border border-red-900/50 bg-red-950/30 px-3 py-2 text-sm text-red-200`,children:[`Waiver moves didn’t load. `,r]}),t==null&&(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:`Loading player names…`}),n&&(0,B.jsxs)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:[n,` Moves from Week `,i.selectedWeek,` are still in the log.`]}),(0,B.jsx)(Jl,{board:i,name:m,managerName:e=>Kl(i,e)}),(0,B.jsxs)(`div`,{className:`grid grid-cols-1 gap-3 sm:grid-cols-2`,children:[(0,B.jsx)(Yl,{board:i}),(0,B.jsx)(Xl,{board:i}),(0,B.jsx)(Zl,{board:i,name:m,managerName:e=>Kl(i,e)}),(0,B.jsx)(Ql,{board:i,name:m,managerName:e=>Kl(i,e)})]}),(0,B.jsxs)(`section`,{children:[(0,B.jsxs)(`h3`,{className:`mb-2 text-lg font-semibold`,children:[`Week `,i.selectedWeek,` on the wire`]}),i.selectedWeekComplete?(0,B.jsx)($l,{board:i}):(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`Week `,i.selectedWeek,` is still scoring. Weekly started points, Pickup of the Week, and Worst Drop land when the week is final.`]})]}),(0,B.jsxs)(`section`,{className:`space-y-4`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`h3`,{className:`text-lg font-semibold`,children:[`Season through Week `,i.scoringThrough]}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[`Waiver Efficiency Score is net started points divided by rostered pickups. The badge needs `,3,` rostered pickups.             A hit is a waiver/FA pickup with at least one start of `,10,`+ points. Hit rate uses the same pickup count as the Pickups column. Kickers and defenses count.`]})]}),(0,B.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-2`,children:[(0,B.jsxs)(`figure`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-3`,children:[(0,B.jsxs)(`figcaption`,{className:`mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:[`Efficiency through Week `,i.scoringThrough]}),(0,B.jsx)(Rl,{managers:i.managers,scoringThrough:i.scoringThrough}),(0,B.jsxs)(`p`,{className:`mt-2 text-xs text-[var(--gwb-muted)]`,children:[`Filled bars are in the championship pool. Hollow bars are under`,` `,3,` rostered pickups.`]})]}),(0,B.jsxs)(`figure`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-3`,children:[(0,B.jsx)(`figcaption`,{className:`mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Cumulative started points`}),(0,B.jsx)(zl,{managers:i.managers,scoringThrough:i.scoringThrough})]})]}),(0,B.jsx)(eu,{board:i})]}),(0,B.jsxs)(`section`,{children:[(0,B.jsx)(`h3`,{className:`mb-2 text-lg font-semibold`,children:`Move log`}),(0,B.jsxs)(`div`,{className:`mb-3 flex flex-wrap gap-2`,children:[(0,B.jsxs)(`select`,{"aria-label":`Filter moves by manager`,className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-2 py-2 text-sm`,value:a,onChange:e=>o(e.target.value===`all`?`all`:Number(e.target.value)),children:[(0,B.jsx)(`option`,{value:`all`,children:`All managers`}),i.managers.map(e=>(0,B.jsx)(`option`,{value:e.rosterId,children:e.displayName},e.rosterId))]}),(0,B.jsxs)(`select`,{"aria-label":`Filter moves by status`,className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-2 py-2 text-sm`,value:s,onChange:e=>c(e.target.value),children:[(0,B.jsx)(`option`,{value:`all`,children:`All statuses`}),(0,B.jsx)(`option`,{value:`complete`,children:`Complete`}),(0,B.jsx)(`option`,{value:`failed`,children:`Failed`})]}),(0,B.jsxs)(`select`,{"aria-label":`Filter moves by type`,className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-2 py-2 text-sm`,value:l,onChange:e=>u(e.target.value),children:[(0,B.jsx)(`option`,{value:`all`,children:`Waivers and free agents`}),(0,B.jsx)(`option`,{value:`waiver`,children:`Waivers`}),(0,B.jsx)(`option`,{value:`free_agent`,children:`Free agents`})]}),(0,B.jsx)(`button`,{type:`button`,className:`rounded-lg border px-3 py-2 text-sm ${d?`border-[var(--gwb-accent)] text-[var(--gwb-accent)]`:`border-[var(--gwb-border)] text-[var(--gwb-muted)]`}`,onClick:()=>f(e=>!e),children:d?`Showing all weeks`:`Week ${i.selectedWeek} only`})]}),p.length===0?(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`No moves `,d?`match these filters`:`in Week ${i.selectedWeek}`,`.`]}):(0,B.jsx)(`ul`,{className:`space-y-2`,children:p.map(e=>(0,B.jsx)(nu,{move:e,who:Kl(i,e.rosterId),name:m},e.id))})]})]})}function Jl({board:e,name:t,managerName:n}){let r=e.moves.filter(t=>t.leg===e.selectedWeek&&t.status===`complete`&&t.adds.length>0);if(!r.length)return null;let i=!e.selectedWeekComplete;return(0,B.jsxs)(`section`,{"aria-labelledby":`waiver-week-adds-heading`,children:[(0,B.jsx)(`h3`,{id:`waiver-week-adds-heading`,className:`mb-2 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`This week's adds`}),(0,B.jsx)(`ul`,{className:`grid grid-cols-1 gap-2 pb-1 min-[420px]:grid-cols-2`,role:`list`,children:r.map(e=>(0,B.jsxs)(`li`,{className:`min-w-0 rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2 text-xs`,children:[(0,B.jsx)(`p`,{className:`font-medium`,children:n(e.rosterId)}),(0,B.jsxs)(`p`,{className:`mt-0.5 text-[var(--gwb-muted)]`,children:[`+`,e.adds.map(t).join(`, `)]}),i&&e.pending?(0,B.jsx)(`p`,{className:`mt-1 text-[10px] font-semibold uppercase tracking-wide text-amber-200`,children:Hl(e.leg)}):e.startedPoints==null?null:(0,B.jsxs)(`p`,{className:`mt-1 tabular-nums text-[var(--gwb-accent)]`,children:[Vl(e.startedPoints),` started`]})]},e.id))})]})}function Yl({board:e}){let t=e.champion;return(0,B.jsxs)(`article`,{className:`rounded-xl border border-[var(--gwb-accent)] bg-[var(--gwb-surface)] p-4`,children:[(0,B.jsx)(`p`,{className:`text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gwb-accent)]`,children:`Waiver Wire Champion`}),t?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`h3`,{className:`mt-1 font-['Anton'] text-3xl uppercase leading-none`,children:t.displayName}),(0,B.jsx)(`p`,{className:`mt-1 text-sm text-[var(--gwb-muted)]`,children:t.teamName}),(0,B.jsx)(`p`,{className:`mt-3 font-['Anton'] text-4xl tabular-nums text-[var(--gwb-accent)]`,children:Vl(t.wes)}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[jl(t),` · through Week `,e.scoringThrough]})]}):(0,B.jsxs)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:[`No manager has `,3,` rostered pickups through Week`,` `,e.scoringThrough,`.`]})]})}function Xl({board:e}){let t=e.cellar;return(0,B.jsxs)(`article`,{className:`rounded-xl border border-red-900/50 bg-red-950/30 p-4`,children:[(0,B.jsx)(`p`,{className:`text-xs font-semibold uppercase tracking-[0.16em] text-red-200`,children:`Waiver Wire Cellar`}),t?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`h3`,{className:`mt-1 font-['Anton'] text-3xl uppercase leading-none text-red-100`,children:t.displayName}),(0,B.jsx)(`p`,{className:`mt-1 text-sm text-red-200/80`,children:t.teamName}),(0,B.jsx)(`p`,{className:`mt-3 font-['Anton'] text-4xl tabular-nums text-red-200`,children:Vl(t.wes)}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-red-200/70`,children:[`Last in the pool · `,jl(t),` · through Week`,` `,e.scoringThrough]})]}):(0,B.jsx)(`p`,{className:`mt-2 text-sm text-red-200/80`,children:`The cellar chip appears once two managers are in the pool.`})]})}function Zl({board:e,name:t,managerName:n}){let r=e.pickupOfWeek;return(0,B.jsxs)(`article`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-4`,children:[(0,B.jsx)(`p`,{className:`text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gwb-muted)]`,children:`Pickup of the Week`}),e.selectedWeekComplete?r?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`h3`,{className:`mt-1 text-xl font-semibold`,children:t(r.playerId)}),(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:n(r.rosterId)}),(0,B.jsx)(`p`,{className:`mt-2 text-2xl font-semibold tabular-nums text-[var(--gwb-accent)]`,children:Vl(r.points)}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Started in Week `,r.week]})]}):(0,B.jsxs)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:[`No pickup started in Week `,e.selectedWeek,`.`]}):(0,B.jsxs)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:[`Week `,e.selectedWeek,` is still scoring.`]})]})}function Ql({board:e,name:t,managerName:n}){let r=e.worstDropOfWeek;return(0,B.jsxs)(`article`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-4`,children:[(0,B.jsx)(`p`,{className:`text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gwb-muted)]`,children:`Worst Drop`}),e.selectedWeekComplete?r&&r.startedByRosterId!=null?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`h3`,{className:`mt-1 text-xl font-semibold`,children:t(r.playerId)}),(0,B.jsxs)(`p`,{className:`mt-1 text-sm`,children:[`Dropped by `,n(r.rosterId)]}),(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`Started by `,n(r.startedByRosterId),` for `,Vl(r.points)]})]}):(0,B.jsxs)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:[`No dropped player started for someone else in Week `,e.selectedWeek,`.`]}):(0,B.jsxs)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:[`Week `,e.selectedWeek,` is still scoring.`]})]})}function $l({board:e}){return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{className:`space-y-2 sm:hidden`,children:e.weeklyRanking.map((e,t)=>(0,B.jsxs)(`article`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2.5`,children:[(0,B.jsxs)(`div`,{className:`flex items-baseline justify-between gap-3`,children:[(0,B.jsxs)(`p`,{className:`font-medium`,children:[(0,B.jsx)(`span`,{className:`mr-2 text-[var(--gwb-accent)]`,children:t+1}),e.displayName]}),(0,B.jsx)(`p`,{className:`tabular-nums font-semibold`,children:Vl(e.weeklyNet)})]}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[`Started `,Vl(e.weeklyStarted),` · drop regret `,Vl(e.weeklyRegret)]})]},e.rosterId))}),(0,B.jsx)(`div`,{className:`hidden overflow-x-auto rounded-xl border border-[var(--gwb-border)] sm:block`,children:(0,B.jsxs)(`table`,{className:`w-full text-left text-sm`,children:[(0,B.jsx)(`thead`,{className:`bg-[var(--gwb-surface)] text-xs uppercase tracking-wider text-[var(--gwb-muted)]`,children:(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`#`}),(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`Manager`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Started`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Drop regret`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Net`})]})}),(0,B.jsx)(`tbody`,{children:e.weeklyRanking.map((e,t)=>(0,B.jsxs)(`tr`,{className:`border-t border-[var(--gwb-border)] odd:bg-[#0d1319]`,children:[(0,B.jsx)(`td`,{className:`px-3 py-2.5 font-semibold text-[var(--gwb-accent)]`,children:t+1}),(0,B.jsxs)(`td`,{className:`px-3 py-2.5`,children:[(0,B.jsx)(`div`,{className:`font-medium`,children:e.displayName}),(0,B.jsx)(`div`,{className:`text-xs text-[var(--gwb-muted)]`,children:e.teamName})]}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Vl(e.weeklyStarted)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Vl(e.weeklyRegret)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums font-semibold`,children:Vl(e.weeklyNet)})]},e.rosterId))})]})})]})}function eu({board:e}){return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{className:`space-y-2 sm:hidden`,children:e.managers.map(e=>(0,B.jsx)(tu,{row:e},e.rosterId))}),(0,B.jsx)(`div`,{className:`hidden overflow-x-auto rounded-xl border border-[var(--gwb-border)] sm:block`,children:(0,B.jsxs)(`table`,{className:`w-full min-w-[880px] text-left text-sm`,children:[(0,B.jsx)(`thead`,{className:`bg-[var(--gwb-surface)] text-xs uppercase tracking-wider text-[var(--gwb-muted)]`,children:(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`#`}),(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`Manager`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`WES`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Started`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Bench`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Pickups`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Rostered`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Pts/pickup`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Hit`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Net`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Regret`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Failed`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Priority`})]})}),(0,B.jsx)(`tbody`,{children:e.managers.map(t=>(0,B.jsxs)(`tr`,{className:`border-t border-[var(--gwb-border)] odd:bg-[#0d1319] ${e.champion?.rosterId===t.rosterId?`outline outline-2 -outline-offset-2 outline-[var(--gwb-accent)]`:e.cellar?.rosterId===t.rosterId?`outline outline-2 -outline-offset-2 outline-red-400/70`:``}`,children:[(0,B.jsx)(`td`,{className:`px-3 py-2.5 font-semibold text-[var(--gwb-accent)]`,children:t.poolRank??`—`}),(0,B.jsxs)(`td`,{className:`px-3 py-2.5`,children:[(0,B.jsxs)(`div`,{className:`font-medium`,children:[t.displayName,` `,!t.eligible&&(0,B.jsx)(`span`,{className:`ml-1 rounded bg-[var(--gwb-border)] px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Small sample`})]}),(0,B.jsx)(`div`,{className:`text-xs text-[var(--gwb-muted)]`,children:t.teamName})]}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums font-semibold`,children:Vl(t.wes)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Vl(t.startedPoints)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Vl(t.benchPoints)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:t.pickupCount}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:t.rosteredPickups}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Vl(t.pointsPerPickup)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Ul(t)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Vl(t.netWaiverPoints)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Vl(t.dropRegret)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:t.failedClaims}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:t.waiverPriority??`—`})]},t.rosterId))})]})})]})}function tu({row:e}){return(0,B.jsxs)(`article`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2.5`,children:[(0,B.jsxs)(`div`,{className:`flex items-start justify-between gap-3`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`p`,{className:`font-medium`,children:[e.poolRank!=null&&(0,B.jsx)(`span`,{className:`mr-2 text-[var(--gwb-accent)]`,children:e.poolRank}),e.displayName]}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:e.teamName}),!e.eligible&&(0,B.jsx)(`p`,{className:`mt-1 text-[10px] uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Small sample`})]}),(0,B.jsx)(`p`,{className:`font-['Anton'] text-2xl tabular-nums text-[var(--gwb-accent)]`,children:Vl(e.wes)})]}),(0,B.jsxs)(`p`,{className:`mt-2 text-xs text-[var(--gwb-muted)]`,children:[`Started `,Vl(e.startedPoints),` · `,e.pickupCount,` pickups · net `,Vl(e.netWaiverPoints),` ·`,` `,e.failedClaims,` failed`]}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[`Bench `,Vl(e.benchPoints),` · `,Vl(e.pointsPerPickup),` / pickup · hit `,Ul(e),` · regret `,Vl(e.dropRegret),` · priority `,e.waiverPriority??`—`]})]})}function nu({move:e,who:t,name:n}){let r=Bl.format(new Date(e.statusUpdated)),i=e.adds.map(n).join(`, `),a=e.drops.map(n).join(`, `);return(0,B.jsxs)(`li`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2.5 text-sm`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,B.jsxs)(`p`,{className:`font-medium`,children:[i&&(0,B.jsxs)(`span`,{children:[`Added `,i]}),i&&a&&(0,B.jsx)(`span`,{className:`text-[var(--gwb-muted)]`,children:` · `}),a&&(0,B.jsxs)(`span`,{children:[`Dropped `,a]}),!i&&!a&&(0,B.jsx)(`span`,{children:`Roster move`})]}),e.status===`failed`?(0,B.jsx)(`span`,{className:`text-xs uppercase tracking-wide text-red-200`,children:`Failed`}):e.pending?(0,B.jsx)(`span`,{className:`text-xs uppercase tracking-wide text-amber-200`,children:Hl(e.leg)}):(0,B.jsx)(`span`,{className:`tabular-nums text-[var(--gwb-accent)]`,children:e.startedPoints==null?``:`${Vl(e.startedPoints)} started`})]}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[t,` · Week `,e.leg,` · `,e.type===`free_agent`?`Free agent`:`Waiver`,` · `,r,` ET`]}),e.status===`failed`&&e.notes&&(0,B.jsx)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:e.notes})]})}var ru=6e4;function iu(e,t,n,r){let[i,a]=(0,v.useState)(n),[o,s]=(0,v.useState)(null),[c,l]=(0,v.useState)(!1),u=(0,v.useRef)(!0);(0,v.useEffect)(()=>{a(n)},[e,n]);let d=(0,v.useCallback)(async()=>{if(t){l(!0);try{let t=await Gc(e);t?.length&&(a(t),s(new Date),r?.(e,t))}catch{}finally{l(!1)}}},[e,t,r]);return(0,v.useEffect)(()=>{if(!t)return;let e=()=>{u.current=document.visibilityState===`visible`};document.addEventListener(`visibilitychange`,e),e();let n=window.setInterval(()=>{u.current&&d()},ru);return()=>{document.removeEventListener(`visibilitychange`,e),window.clearInterval(n)}},[t,d]),(0,v.useEffect)(()=>{t&&d()},[e,t]),{matchups:i,lastUpdated:o,refreshing:c,refresh:d}}function au(e,t){let n=new Map,r=e=>{let t=n.get(e);return t||(t={wins:0,losses:0,ties:0},n.set(e,t)),t};for(let n=1;n<=t;n++){let t=e.get(n);if(!t?.length)continue;let i=t.map(e=>({rosterId:e.roster_id,points:e.points}));for(let{rosterId:e,points:t}of i){let n=r(e);for(let r of i)r.rosterId!==e&&(t>r.points?n.wins+=1:t<r.points?n.losses+=1:n.ties+=1)}}return n}function ou(e){return e.ties>0?`${e.wins}-${e.losses}-${e.ties}`:`${e.wins}-${e.losses}`}function U(e){let t=e%100;if(t>=11&&t<=13)return`${e}th`;let n=e%10;return n===1?`${e}st`:n===2?`${e}nd`:n===3?`${e}rd`:`${e}th`}function su(e,t,n=!1){return t<=0||e<=0?null:n?e<=t&&e<=2?`Locked in as the ${U(e)} seed. Top-2 seed: first-round bye.`:e<=t?`Locked in as the ${U(e)} seed.`:`Missed the playoffs (${U(e)} overall).`:e<=t?`Would be the ${U(e)} seed if the season ended today.`:`Would be ${U(e)} overall — outside the top ${t}.`}function cu(e,t,n){let r=t.filter(e=>e.roster_id!==n).map(e=>e.points);return r.length===0?``:`All-play: would have beaten ${r.filter(t=>e>t).length} of ${r.length} teams.`}function lu(e){if(!e.length)return null;let t=e[0],n=e[0],r=e[0].teamA.teamName,i=e[0].teamA.points;for(let a of e){a.margin>t.margin&&(t=a),a.margin<n.margin&&(n=a);for(let e of[a.teamA,a.teamB])e.points>i&&(i=e.points,r=e.teamName)}let a=e=>{let t=e.teamA.points>=e.teamB.points?e.teamA:e.teamB,n=e.teamA.points>=e.teamB.points?e.teamB:e.teamA;return`${t.teamName} over ${n.teamName}`};return{biggestWin:{label:a(t),margin:t.margin},closestGame:{label:a(n),margin:n.margin},highestScore:{label:r,points:i}}}function uu(e){return e.settings.last_scored_leg??e.settings.leg??0}function du(e){return e.week??e.display_week??1}function fu(e,t){let n=uu(e);if(n>0)return n;let r=du(t);return Math.max(1,r-1)}function pu(e,t){let n=du(t);return hu(n,e,t)?n:fu(e,t)}function mu(e,t,n){let r=du(n),i=uu(t);return e>=r&&e>i}function hu(e,t,n){return!mu(e,t,n)&&e<=du(n)}function gu(e,t,n){return mu(e,t,n)?`LIVE`:`FINAL`}function _u(e,t,n){return mu(e,t,n)?fu(t,n):e}function vu(e,t){let n=Math.max(1,t-1);return Math.min(e,n)}function yu(e,t,n){return bu(e,t,n,`standings`)}function bu(e,t,n,r){return mu(e,t,n)?`Week ${e} in progress, ${r} through Week ${vu(fu(t,n),t.settings.playoff_week_start??15)}.`:null}function xu({receipt:e}){return(0,B.jsxs)(`div`,{className:`rounded-xl border border-[var(--gwb-accent)]/40 bg-[#1a1608] px-4 py-3 text-sm`,children:[(0,B.jsx)(`p`,{className:`mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:`Receipt of the week`}),(0,B.jsxs)(`ul`,{className:`space-y-1 text-[var(--gwb-text)]`,children:[(0,B.jsxs)(`li`,{children:[`Biggest win: `,e.biggestWin.label,` (`,Es(e.biggestWin.margin),` pts)`]}),(0,B.jsxs)(`li`,{children:[`Closest game: `,e.closestGame.label,` (`,Es(e.closestGame.margin),` pts)`]}),(0,B.jsxs)(`li`,{children:[`High score: `,e.highestScore.label,` (`,e.highestScore.points.toFixed(2),` pts)`]})]})]})}function Su({recap:e}){return(0,B.jsxs)(`article`,{className:`rounded-xl border p-4 ${e.isMatchupOfTheWeek?`border-[var(--gwb-accent)] bg-[#1a1608]`:`border-[var(--gwb-border)] bg-[var(--gwb-surface)]`}`,children:[(0,B.jsxs)(`div`,{className:`mb-2 flex flex-wrap items-center gap-2`,children:[e.isMatchupOfTheWeek&&(0,B.jsx)(`span`,{className:`text-xs font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:`Matchup of the week`}),(0,B.jsx)(`span`,{className:`rounded bg-amber-500/20 px-2 py-0.5 text-xs font-semibold uppercase text-amber-300`,children:`Live`})]}),(0,B.jsx)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:(0,B.jsxs)(`h3`,{className:`text-lg font-semibold`,children:[e.teamA.teamName,` `,(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:e.teamA.points.toFixed(2)}),(0,B.jsx)(`span`,{className:`mx-2 text-[var(--gwb-muted)]`,children:`vs`}),e.teamB.teamName,` `,(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:e.teamB.points.toFixed(2)})]})}),(0,B.jsx)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:e.narrative}),e.starsLine&&(0,B.jsx)(`p`,{className:`mt-1 text-sm text-[var(--gwb-text)]`,children:e.starsLine})]})}function Cu(e){if(!e.some(e=>e.bracket||e.isBye))return[{title:null,rows:e}];let t=e=>{let t=e.bracket===`losers`?2:0,n=+!!e.isBye;return t*100+n*50+(e.match??e.home.roster_id)},n=[...e].sort((e,n)=>t(e)-t(n)),r=n.filter(e=>e.bracket!==`losers`),i=n.filter(e=>e.bracket===`losers`);return[{title:`Winners bracket`,rows:r},{title:`Consolation bracket`,rows:i}].filter(e=>e.rows.length>0)}function wu(e,t,n,r){let i=Qo(e,t);if(!n)return i;let a=new Map(Ko(r,n.playoffWeekStart,n.winnersBracket,n.losersBracket).map(e=>[e.rosterId,e.bracket]));return i.map(e=>{if(e.bracket||!e.isBye)return e;let t=a.get(e.home.roster_id);return t?{...e,bracket:t}:e})}function Tu(e,t){if(!e.away)return;let n=new Set([e.home.roster_id,e.away.roster_id]);return t.find(e=>n.has(e.teamA.rosterId)&&n.has(e.teamB.rosterId))}function Eu({pair:e,teams:t}){return(0,B.jsxs)(`article`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-4`,children:[(0,B.jsx)(`span`,{className:`mb-2 inline-block rounded bg-amber-500/20 px-2 py-0.5 text-xs font-semibold uppercase text-amber-300`,children:`Live`}),(0,B.jsxs)(`h3`,{className:`text-lg font-semibold`,children:[cs(e.home.roster_id,t),` `,(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:e.home.points.toFixed(2)}),(0,B.jsx)(`span`,{className:`mx-2 text-[var(--gwb-muted)]`,children:`Bye`})]})]})}function Du({pair:e,teams:t}){let n=t.get(e.home.roster_id),r=t.get(e.away.roster_id),i=n?.teamName??cs(e.home.roster_id,t),a=r?.teamName??cs(e.away.roster_id,t),o=Ds(e.home.points,e.away.points),s=Os(e.home.points,e.away.points)?`Not started`:e.home.points>=e.away.points?`${i} is leading ${a} by ${o} points.`:`${a} is leading ${i} by ${o} points.`;return(0,B.jsxs)(`article`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-4`,children:[(0,B.jsx)(`span`,{className:`mb-2 inline-block rounded bg-amber-500/20 px-2 py-0.5 text-xs font-semibold uppercase text-amber-300`,children:`Live`}),(0,B.jsxs)(`h3`,{className:`text-lg font-semibold`,children:[i,` `,(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:e.home.points.toFixed(2)}),(0,B.jsx)(`span`,{className:`mx-2 text-[var(--gwb-muted)]`,children:`vs`}),a,` `,(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:e.away.points.toFixed(2)})]}),(0,B.jsx)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:s})]})}function Ou({week:e,matchups:t,teams:n,bracketPairs:r,playoffBoards:i,recaps:a}){let o=wu(t,r,i,e);if(!o.length)return(0,B.jsxs)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:[`Live scores for Week `,e,` are not available yet. Check back after lineups lock.`]});let s=Cu(o),c=new Set;return(0,B.jsxs)(`div`,{className:`space-y-6`,children:[s.map(e=>{let t=e.title?`recap-${e.title===`Consolation bracket`?`consolation`:`winners`}-bracket`:void 0;return(0,B.jsxs)(`section`,{"aria-labelledby":t,"data-bracket":t,className:`space-y-3`,children:[e.title&&(0,B.jsx)(`h3`,{id:t,className:`text-sm font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:e.title}),(0,B.jsx)(`div`,{className:`space-y-4`,children:e.rows.map(e=>{if(!e.away||e.isBye)return(0,B.jsx)(Eu,{pair:e,teams:n},e.matchupId);let t=Tu(e,a);return t?(c.add(t.matchupId),(0,B.jsx)(Su,{recap:t},t.matchupId)):(0,B.jsx)(Du,{pair:{...e,away:e.away},teams:n},e.matchupId)})})]},e.title??`matchups`)}),a.filter(e=>!c.has(e.matchupId)).map(e=>(0,B.jsx)(Su,{recap:e},e.matchupId))]})}function ku({recaps:e,week:t,hasScores:n,isLive:r,weekMatchups:i,playersLoading:a,league:o,nflState:s,teams:c,players:l,matchupsByWeek:u,onMatchupsUpdated:d,recapsTabActive:f,playoffBoards:p=null}){let m=(0,v.useMemo)(()=>qo(t,p),[t,p]),{matchups:h}=iu(t,!!(r&&f&&o&&s)&&mu(t,o,s),i,d),g=r?h??i:i,_=(0,v.useMemo)(()=>{if(!r||!g||!js(g)||!l||!o||!u)return e;let n=oc(u,c??new Map,Math.max(0,t-1));return As($o(g,m),c??new Map,l,{rosterPositions:o.roster_positions,preWeekStandings:n,isWeekFinal:!1,week:t})},[r,g,m,l,o,u,c,t,e]);if(!n&&!r)return(0,B.jsxs)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:[`No scored matchups for Week `,t,` yet. Check back after lineups lock or try an earlier week.`]});if(r){let e=(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100`,role:`status`,children:[(0,B.jsx)(`span`,{className:`rounded bg-amber-500/25 px-2 py-0.5 text-xs font-semibold uppercase text-amber-200`,children:`Live`}),(0,B.jsxs)(`span`,{children:[`Recaps post when Week `,t,` is final. Scores below update from Sleeper.`]})]});return a&&!_.length&&g?.length?(0,B.jsxs)(`div`,{className:`space-y-4`,children:[e,(0,B.jsx)(Ou,{week:t,matchups:g,teams:c??new Map,bracketPairs:m,playoffBoards:p,recaps:[]})]}):a?(0,B.jsxs)(`div`,{className:`space-y-4`,children:[e,(0,B.jsx)(`p`,{className:`rounded-xl border border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`Loading live matchup scores…`})]}):g?.length?(0,B.jsxs)(`div`,{className:`space-y-4`,children:[e,(0,B.jsx)(Ou,{week:t,matchups:g,teams:c??new Map,bracketPairs:m,playoffBoards:p,recaps:_})]}):(0,B.jsxs)(`div`,{className:`space-y-4`,children:[e,(0,B.jsxs)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:[`No live scores for Week `,t,` yet. Check back after lineups lock.`]})]})}if(a)return(0,B.jsx)(`p`,{className:`rounded-xl border border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`Loading player names for recap details…`});let y=lu(e);return(0,B.jsxs)(`div`,{className:`space-y-4`,children:[y&&(0,B.jsx)(xu,{receipt:y}),e.map(e=>(0,B.jsxs)(`article`,{className:`rounded-xl border p-4 ${e.isMatchupOfTheWeek?`border-[var(--gwb-accent)] bg-[#1a1608]`:`border-[var(--gwb-border)] bg-[var(--gwb-surface)]`}`,children:[e.isMatchupOfTheWeek&&(0,B.jsx)(`p`,{className:`mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:`Matchup of the week`}),(0,B.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,B.jsxs)(`h3`,{className:`text-lg font-semibold`,children:[e.teamA.teamName,` `,(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:e.teamA.points.toFixed(2)}),(0,B.jsx)(`span`,{className:`mx-2 text-[var(--gwb-muted)]`,children:`vs`}),e.teamB.teamName,` `,(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:e.teamB.points.toFixed(2)})]}),e.tags.length>0&&(0,B.jsx)(`div`,{className:`flex gap-2`,children:e.tags.map(e=>(0,B.jsx)(`span`,{className:`rounded-full bg-[#243040] px-2 py-0.5 text-xs uppercase`,children:e},e))})]}),(0,B.jsx)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:e.narrative}),e.starsLine&&(0,B.jsx)(`p`,{className:`mt-1 text-sm text-[var(--gwb-text)]`,children:e.starsLine}),i&&(0,B.jsx)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:cu(e.teamA.points,i,e.teamA.rosterId)}),(0,B.jsxs)(`dl`,{className:`mt-3 grid gap-2 text-sm sm:grid-cols-2`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`dt`,{className:`text-xs uppercase text-[var(--gwb-muted)]`,children:[`Top scorer · `,e.teamA.teamName]}),(0,B.jsx)(`dd`,{children:e.teamA.topScorer?`${e.teamA.topScorer.name} · ${e.teamA.topScorer.points.toFixed(2)}`:`—`})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`dt`,{className:`text-xs uppercase text-[var(--gwb-muted)]`,children:[`Top scorer · `,e.teamB.teamName]}),(0,B.jsx)(`dd`,{children:e.teamB.topScorer?`${e.teamB.topScorer.name} · ${e.teamB.topScorer.points.toFixed(2)}`:`—`})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`dt`,{className:`text-xs uppercase text-[var(--gwb-muted)]`,children:[`Bench miss · `,e.teamA.teamName]}),(0,B.jsx)(`dd`,{children:e.teamA.benchMiss?.message??`—`})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`dt`,{className:`text-xs uppercase text-[var(--gwb-muted)]`,children:[`Bench miss · `,e.teamB.teamName]}),(0,B.jsx)(`dd`,{children:e.teamB.benchMiss?.message??`—`})]})]})]},e.matchupId))]})}var Au={throughWeek:10,weekNote:``,entries:[{id:`w1-mauricio`,week:1,rosterId:2,manager:`Mauricio`,team:`Los Yajesitos`,out:{name:`A.J. Brown`,position:`WR`,points:5.6},in:{name:`Tre Tucker`,position:`WR`,points:4.7},netImpact:-.9,scoreWith:137.1,scoreWithout:138,opponentScore:124.51,opponentLabel:`Jesus`,opponentRosterId:8,won:!0,flipped:!1,footnote:`Won anyway; the swap actually cost 0.9.`},{id:`w2-manny`,week:2,rosterId:9,manager:`Manny`,team:`Mnny`,out:{name:`Caleb Williams`,position:`QB`,points:8.45},in:{name:`Patrick Mahomes`,position:`QB`,points:45.29},netImpact:36.84,scoreWith:183.99,scoreWithout:147.15,opponentScore:138.89,opponentLabel:`Jamil`,won:!0,flipped:!1},{id:`w2-matt`,week:2,rosterId:12,manager:`Matt`,team:`Gibbs & Grind`,out:{name:`DJ Moore`,position:`WR`,points:-.1},in:{name:`Malachi Fields`,position:`WR`,points:5},netImpact:5.1,scoreWith:130.52,scoreWithout:125.42,opponentScore:134.93,opponentLabel:`Steven`,won:!1,flipped:!1,footnote:`The first failed mulligan.`},{id:`w3-narking`,week:3,rosterId:3,manager:`NarkingR`,team:`Put em down Jeanty`,out:{name:`De'Von Achane`,position:`RB`,points:1.7,note:`knee`},in:{name:`Travis Etienne`,position:`RB`,points:9},netImpact:7.3,netImpactOverride:5.3,scoreWith:136.7,scoreWithout:131.4,opponentScore:167.66,opponentLabel:`Darkseid Jackson`,opponentRosterId:8,won:!1,flipped:!1},{id:`w3-danny`,week:3,rosterId:1,manager:`Santagua`,managerShort:`Danny`,team:`Lambs2Slaughter`,out:{name:`Rashod Bateman`,position:`WR`,points:5.7},in:{name:`Dontayvion Wicks`,position:`WR`,points:5.2},netImpact:-.5,scoreWith:121.69,scoreWithout:122.19,opponentScore:131.97,opponentLabel:`Hady`,opponentRosterId:6,won:!1,flipped:!1},{id:`w4-jesus`,week:4,rosterId:8,manager:`kingCrooke`,managerShort:`Crooke`,team:`Darkseid Jackson`,out:{name:`Parker Washington`,position:`WR`,points:2,team:`JAX`},in:{name:`Mike Evans`,position:`WR`,points:12.6,team:`SF`},netImpact:10.6,scoreWith:121.27,scoreWithout:110.67,opponentScore:163.91,opponentLabel:`Lambs2Slaughter`,opponentRosterId:1,won:!1,flipped:!1},{id:`w4-kayser`,week:4,rosterId:4,manager:`powpeazy`,managerShort:`Kayser`,team:`The Special One`,out:{name:`Rashee Rice`,position:`WR`,points:0,team:`KC`,note:`hamstring`},in:{name:`Brycen Tremayne`,position:`WR`,points:5.2,team:`CAR`},netImpact:5.2,scoreWith:128.44,scoreWithout:123.24,opponentScore:144.8,opponentLabel:`Turn Your Head And Goff`,opponentRosterId:11,won:!1,flipped:!1,footnote:`Vele dropped 17.4 on MNF; lost by 16.36 even with the +5.2.`},{id:`w6-jamil`,week:6,rosterId:10,manager:`BigBlue01`,managerShort:`Jamil`,team:`BigBlue`,out:{name:`Mark Andrews`,position:`TE`,points:1.4,team:`BAL`},in:{name:`Jake Ferguson`,position:`TE`,points:3.3,team:`DAL`},netImpact:1.9,scoreWith:134.98,scoreWithout:133.08,opponentScore:137.59,opponentLabel:`Put em down Jeanty`,opponentRosterId:3,won:!1,flipped:!1},{id:`w10-hady`,week:10,rosterId:6,manager:`MaduRaso`,managerShort:`Hady`,team:`El Campeon de la Liga`,out:{name:`Drake Maye`,position:`QB`,points:3.32,team:`NE`},in:{name:`Michael Penix Jr.`,position:`QB`,points:17.06},netImpact:13.74,scoreWith:187.16,scoreWithout:173.42,opponentScore:168.88,opponentLabel:`3.0.4`,opponentRosterId:5,won:!0,flipped:!1,footnote:`Without the mulligan, Hady still wins, 173.42 to 168.88.`}]},ju=Au.entries,Mu={throughWeek:Au.throughWeek,weekNote:Au.weekNote};function Nu(e,t){return ju.find(n=>n.rosterId===e&&n.week<=t)}function Pu(e,t,n){let r=e.in.pointsPending&&t,i=e.resultPending&&e.opponentScoreLive&&n!==void 0;if(r||i)return{playerPoints:r?t:void 0,opponentMatchupPoints:i?n:void 0}}function Fu(e,t){return e.resultPending&&e.opponentScoreLive&&t?.opponentMatchupPoints!==void 0?t.opponentMatchupPoints:e.opponentScore}function Iu(e){return ju.filter(t=>t.week===e).sort((e,t)=>e.rosterId-t.rosterId)}function Lu(e){return ju.filter(t=>t.week<=e).length}function Ru(e){return ju.filter(t=>t.week<=e&&t.flipped).length}function zu(e,t){if(!e.pointsPending)return e.points;let n=e.sleeperPlayerId;return t?.playerPoints&&n&&n in t.playerPoints?t.playerPoints[n]:null}function Bu(e,t){if(e.netImpactPending||e.in.pointsPending){let n=zu(e.in,t);return n===null?null:n-e.out.points}return e.netImpactOverride===void 0?e.netImpact:e.netImpactOverride}function Vu(e,t){if(e.pointsPending){let n=zu(e,t);return n===null?`TBD`:`${Ju(n)} (live)`}return Ju(e.points)}function Hu(e,t,n=!1){let r=Bu(e,t);if(r===null)return`TBD`;let i=Yu(r);return n?`${i} so far`:i}function Uu(e,t){let n=Bu(e,t);return n===null?e.scoreWith:e.scoreWithout+n}function Wu(e,t=1/0,n){let r=Nu(e,t);if(!r)return{used:!1};let i=r.out.note?` (${r.out.note})`:``,a=r.resultPending===!0;return{used:!0,week:r.week,outLine:`OUT ${r.out.name} ${Ju(r.out.points)}${i}`,inLine:`IN ${r.in.name} ${Vu(r.in,n)}`,netLine:`Net ${Hu(r,n,a)}`}}function Gu(e){return V(e.rosterId,e.managerShort??e.manager)}function Ku(e){return e.opponentRosterId==null?e.opponentLabel:V(e.opponentRosterId,e.opponentLabel)}function qu(e,t){let n=Gu(e),r=Ku(e),i=e.out.note?` (${e.out.note})`:``,a=e.resultPending?`TBD`:e.won?`W`:`L`,o=Uu(e,t),s=Fu(e,t),c=e.resultPending?`Net so far`:e.won?`Won`:`Lost`,l=e.resultPending||e.won?`vs`:`to`,u=e.resultPending?void 0:e.flipped?`Flipped the result`:`No flip`,d=e.resultPending===!0;return{manager:n,outLine:`OUT ${e.out.name} ${Ju(e.out.points)}${i}`,inLine:`IN ${e.in.name} ${Vu(e.in,t)}`,netLine:`Net ${Hu(e,t,d)}`,resultLine:`${a} ${Ju(o)}–${Ju(s)}`,versusLine:`${c} ${l} ${r}`,withoutLine:`Would've been ${Ju(e.scoreWithout)} without it`,flipLine:u,footnote:e.footnote}}function Ju(e){return e.toFixed(2)}function Yu(e){return`${e>=0?`+`:`−`}${Ju(Math.abs(e))}`}function Xu(e,t){let n=Mu.throughWeek;return Math.max(e,Math.min(t,n))}function Zu(e,t,n,r){if(!mu(e,t,n))return null;let i=Xu(r,e);return i>fu(t,n)?`Week ${e} in progress. Mulligan status live through Week ${i}.`:`Week ${e} in progress, mulligan status through Week ${i}.`}function Qu(e,t){let n=e.managerShort?`${e.manager} / ${e.managerShort}`:e.manager,r=e.out.note?` (${e.out.note})`:``,i=Uu(e,t),a=Fu(e,t),o=`${Ju(i)}–${Ju(a)}`,s=e.resultPending?`Net so far`:e.won?`Won`:`Lost`,c=e.resultPending||e.won?`vs`:`to`,l=e.resultPending?`Outcome TBD`:e.flipped?`Flipped result`:`No flip`,u=e.resultPending===!0,d=e.footnote?` · ${e.footnote}`:``,f=e.out.team?` ${e.out.team}`:``,p=e.in.team?` ${e.in.team}`:``;return`W${e.week} · ${n} (${e.team}) · OUT ${e.out.name} ${e.out.position}${f} ${Ju(e.out.points)}${r} → IN ${e.in.name} ${e.in.position}${p} ${Vu(e.in,t)} · Net ${Hu(e,t,u)} · ${s} ${o} ${c} ${Ku(e)} (would've been ${Ju(e.scoreWithout)} without it) · ${l}${d}`}var $u=12;function ed({used:e}){return(0,B.jsxs)(`div`,{className:`flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1`,"aria-label":`${e} of ${$u} mulligans used`,children:[(0,B.jsx)(`div`,{className:`flex max-w-full flex-wrap gap-1`,children:Array.from({length:$u},(t,n)=>(0,B.jsx)(`span`,{className:`h-3 w-3 shrink-0 rounded-full border ${n<e?`border-amber-400 bg-amber-400`:`border-[var(--gwb-border)] bg-[#0d1319]`}`,"aria-hidden":!0},n))}),(0,B.jsxs)(`span`,{className:`text-xs text-[var(--gwb-muted)]`,children:[e,` used · `,$u-e,` left`]})]})}function td({rows:e,selectedWeek:t,statusThroughWeek:n,deferralNote:r,weekMatchups:i,onNegativeMulliganOpen:a}){let o=Iu(t),s=Lu(n),c=Ru(n),l=[...e].sort((e,t)=>e.teamName.localeCompare(t.teamName)),u=`${c} of ${s} flipped, ${s} used, ${12-s} left.`;return(0,B.jsxs)(`div`,{id:`mulligans-section`,className:`min-w-0 space-y-6`,children:[r&&(0,B.jsx)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:r}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`h3`,{className:`mb-2 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Mulligan status`}),(0,B.jsx)(ed,{used:s}),(0,B.jsxs)(`p`,{className:`mb-3 mt-2 break-words text-xs leading-relaxed text-[var(--gwb-muted)]`,children:[`One per manager per season through Week `,n,`. `,u,n>=Mu.throughWeek&&Mu.weekNote?` ${Mu.weekNote}`:``]}),(0,B.jsx)(`ul`,{className:`overflow-hidden rounded-xl border border-[var(--gwb-border)]`,children:l.map(e=>{let r=Nu(e.rosterId,n),a;if(r&&r.week===t){let t=i?.find(t=>t.roster_id===e.rosterId),n=r.opponentRosterId==null?void 0:i?.find(e=>e.roster_id===r.opponentRosterId);a=Pu(r,t?.players_points,n?.points)}let o=Wu(e.rosterId,n,a);return(0,B.jsxs)(`li`,{className:`min-w-0 border-t border-[var(--gwb-border)] px-3 py-3 first:border-t-0 odd:bg-[#0d1319]`,children:[(0,B.jsx)(`div`,{className:`font-medium break-words`,children:e.teamName}),(0,B.jsx)(`div`,{className:`text-xs text-[var(--gwb-muted)]`,children:V(e.rosterId,e.displayName)}),o.used?(0,B.jsxs)(`div`,{className:`mt-2 space-y-0.5 text-sm leading-snug`,children:[(0,B.jsxs)(`p`,{className:`text-xs font-semibold uppercase tracking-wide text-amber-300`,children:[`Used · Week `,o.week]}),(0,B.jsx)(`p`,{className:`break-words`,children:o.outLine}),(0,B.jsx)(`p`,{className:`break-words`,children:o.inLine}),(0,B.jsx)(`p`,{className:`break-words text-amber-200`,children:o.netLine})]}):(0,B.jsx)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:`Available`})]},e.rosterId)})})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`h3`,{className:`mb-2 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:[`Week `,t,` mulligans`]}),o.length===0?(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`No mulligans used in Week `,t,`.`]}):(0,B.jsx)(`ul`,{className:`space-y-3`,children:o.map(e=>{let t=i?.find(t=>t.roster_id===e.rosterId),n=e.opponentRosterId==null?void 0:i?.find(t=>t.roster_id===e.opponentRosterId),r=Pu(e,t?.players_points,n?.points);return(0,B.jsx)(W,{entry:e,liveCtx:r,onOpen:a},e.id)})})]})]})}function W({entry:e,liveCtx:t,onOpen:n}){let r=Bu(e,t),i=r!==null&&r<0,a=qu(e,t);return(0,B.jsxs)(`li`,{className:`min-w-0 rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-3 text-sm`,onClick:()=>{i&&n?.()},children:[(0,B.jsx)(`p`,{className:`break-words text-base font-semibold leading-snug text-[var(--gwb-text)]`,children:a.manager}),(0,B.jsxs)(`div`,{className:`mt-2 space-y-0.5 leading-snug`,children:[(0,B.jsx)(`p`,{className:`break-words`,children:a.outLine}),(0,B.jsx)(`p`,{className:`break-words`,children:a.inLine}),(0,B.jsx)(`p`,{className:`break-words font-medium text-amber-200`,children:a.netLine}),(0,B.jsx)(`p`,{className:`break-words font-medium`,children:a.resultLine})]}),(0,B.jsxs)(`div`,{className:`mt-2 space-y-0.5 break-words text-xs leading-relaxed text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`p`,{children:a.versusLine}),(0,B.jsx)(`p`,{children:a.withoutLine}),a.flipLine?(0,B.jsx)(`p`,{children:a.flipLine}):null,a.footnote?(0,B.jsx)(`p`,{children:a.footnote}):null]})]})}function nd({label:e,pressed:t,showTapHint:n,onToggle:r}){return(0,B.jsxs)(`div`,{className:`flex max-w-full flex-col items-end gap-1`,children:[(0,B.jsxs)(`button`,{type:`button`,className:`inline-flex items-center gap-2 rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-1.5 text-sm font-medium text-[var(--gwb-text)] hover:border-[var(--gwb-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gwb-accent)]`,"aria-pressed":t,"aria-label":e,onClick:r,children:[(0,B.jsx)(`span`,{"aria-hidden":`true`,children:t?`🔊`:`🔇`}),e]}),n&&(0,B.jsx)(`p`,{className:`max-w-[11rem] text-right text-[10px] leading-snug text-[var(--gwb-muted)] sm:max-w-none sm:text-xs`,"aria-live":`polite`,children:`Tap anywhere for sound`})]})}var G={"results-w1-m1":`FINAL: MAURICIO TAKES IT`,"results-w1-m2":`FINAL: KAYSER TAKES IT`,"results-w1-m3":`FINAL: MATT TAKES IT`,"results-w1-m4":`FINAL: JAMIL TAKES IT`,"results-w1-m5":`FINAL: STEVEN TAKES IT`,"results-w1-m6":`FINAL: MANNY TAKES IT`,"results-w2-m1":`FINAL: Hady TAKES IT`,"results-w2-m2":`FINAL: NARKING TAKES IT`,"results-w2-m3":`FINAL: KAYSER TAKES IT`,"results-w2-m4":`FINAL: STEVEN TAKES IT`,"results-w2-m5":`FINAL: MANNY TAKES IT`,"results-w2-m6":`FINAL: ERIC TAKES IT`,"results-w3-m1":`FINAL: CROOKE TAKES IT`,"results-w3-m2":`FINAL: Hady TAKES IT`,"results-w3-m3":`FINAL: STEVEN TAKES IT`,"results-w3-m4":`FINAL: KAYSER TAKES IT`,"results-w3-m5":`FINAL: ERIC TAKES IT`,"results-w3-m6":`FINAL: JAMIL TAKES IT`,"results-w4-m1":`FINAL: STEVEN TAKES IT`,"results-w4-m2":`FINAL: FRANKIE TAKES IT`,"results-w4-m3":`FINAL: Hady TAKES IT`,"results-w4-m4":`FINAL: JAMIL TAKES IT`,"results-w4-m5":`FINAL: MAURICIO TAKES IT`,"results-w4-m6":`FINAL: DANNY TAKES IT`,"results-w5-m1":`FINAL: CROOKE TAKES IT`,"results-w5-m2":`FINAL: DANNY TAKES IT`,"results-w5-m3":`FINAL: ERIC TAKES IT`,"results-w5-m4":`FINAL: HADY TAKES IT`,"results-w5-m5":`FINAL: MAURICIO TAKES IT`,"results-w5-m6":`FINAL: MATT TAKES IT`,"results-w6-m1":`FINAL: CROOKE TAKES IT`,"results-w6-m2":`FINAL: STEVEN TAKES IT`,"results-w6-m3":`FINAL: DANNY TAKES IT`,"results-w6-m4":`FINAL: NARKING TAKES IT`,"results-w6-m5":`FINAL: HADY TAKES IT`,"results-w6-m6":`FINAL: MAURICIO TAKES IT`,"results-w7-m1":`Crooke beats Eric 136.45-110.86`,"results-w7-m2":`Frankie beats Manny 161.66-124.44`,"results-w7-m3":`Steven beats Jamil 187.82-163.40`,"results-w7-m4":`Matt beats Danny 139.98-135.83`,"results-w7-m5":`Narking beats Kayser 129.70-87.97`,"results-w7-m6":`Hady beats Mauricio 141.51-118.30`,"results-w8-m1":`Frankie beats Crooke 234.85-116.83`,"results-w8-m2":`Eric beats Jamil 162.00-141.62`,"results-w8-m3":`Matt beats Manny 151.46-97.85`,"results-w8-m4":`Steven beats Kayser 137.64-94.32`,"results-w8-m5":`Mauricio beats Danny 121.69-112.27`,"results-w8-m6":`Hady beats Narking 179.93-97.97`,"vs-w1-m1":`Week 1 · Mauricio vs Crooke`,"vs-w1-m2":`Week 1 · Kayser vs Hady`,"vs-w1-m3":`Week 1 · Matt vs Narking`,"vs-w1-m4":`Week 1 · Jamil vs Danny`,"vs-w1-m5":`Week 1 · Steven vs Frankie`,"vs-w1-m6":`Week 1 · Manny vs Eric`,"vs-w2-m1":`Week 2 · Hady vs Crooke`,"vs-w2-m2":`Week 2 · Narking vs Mauricio`,"vs-w2-m3":`Week 2 · Kayser vs Danny`,"vs-w2-m4":`Week 2 · Steven vs Matt`,"vs-w2-m5":`Week 2 · Manny vs Jamil`,"vs-w2-m6":`Week 2 · Eric vs Frankie`,"vs-w3-m1":`Week 3 · Crooke vs Narking`,"vs-w3-m2":`Week 3 · Hady vs Danny`,"vs-w3-m3":`Week 3 · Steven vs Mauricio`,"vs-w3-m4":`Week 3 · Kayser vs Manny`,"vs-w3-m5":`Week 3 · Eric vs Matt`,"vs-w3-m6":`Week 3 · Jamil vs Frankie`,"vs-w4-m1":`Week 4 · Steven vs Narking`,"vs-w4-m2":`Week 4 · Frankie vs Kayser`,"vs-w4-m3":`Week 4 · Hady vs Manny`,"vs-w4-m4":`Week 4 · Jamil vs Matt`,"vs-w4-m5":`Week 4 · Mauricio vs Eric`,"vs-w4-m6":`Week 4 · Danny vs Crooke`,"vs-w5-m1":`Week 5 · Crooke vs Steven`,"vs-w5-m2":`Week 5 · Danny vs Manny`,"vs-w5-m3":`Week 5 · Eric vs Narking`,"vs-w5-m4":`Week 5 · Hady vs Frankie`,"vs-w5-m5":`Week 5 · Mauricio vs Jamil`,"vs-w5-m6":`Week 5 · Matt vs Kayser`,"vs-w6-m1":`Crooke vs Manny`,"vs-w6-m2":`Eric vs Steven`,"vs-w6-m3":`Danny vs Frankie`,"vs-w6-m4":`Narking vs Jamil`,"vs-w6-m5":`Hady vs Matt`,"vs-w6-m6":`Mauricio vs Kayser`,"vs-w7-m1":`Eric vs Crooke`,"vs-w7-m2":`Manny vs Frankie`,"vs-w7-m3":`Steven vs Jamil`,"vs-w7-m4":`Danny vs Matt`,"vs-w7-m5":`Narking vs Kayser`,"vs-w7-m6":`Mauricio vs Hady`,"vs-w8-m1":`Crooke vs Frankie`,"vs-w8-m2":`Eric vs Jamil`,"vs-w8-m3":`Manny vs Matt`,"vs-w8-m4":`Kayser vs Steven`,"vs-w8-m5":`Danny vs Mauricio`,"vs-w8-m6":`Narking vs Hady`,"vs-w9-m1":`Crooke vs Jamil`,"vs-w9-m2":`Frankie vs Matt`,"vs-w9-m3":`Kayser vs Eric`,"vs-w9-m4":`Mauricio vs Manny`,"vs-w9-m5":`Hady vs Steven`,"vs-w9-m6":`Danny vs Narking`,"results-w9-m1":`Crooke beats Jamil 212.03-168.18`,"results-w9-m2":`Matt beats Frankie 151.58-125.26`,"results-w9-m3":`Eric beats Kayser 127.45-89.08`,"results-w9-m4":`Manny beats Mauricio 136.11-110.89`,"results-w9-m5":`Hady beats Steven 132.83-114.13`,"results-w9-m6":`Danny beats Narking 156.01-118.34`,"vs-w10-m1":`Crooke vs Matt`,"vs-w10-m2":`Kayser vs Jamil`,"vs-w10-m3":`Mauricio vs Frankie`,"vs-w10-m4":`Eric vs Hady`,"vs-w10-m5":`Narking vs Manny`,"vs-w10-m6":`Danny vs Steven`,"results-w10-m1":`Matt beats Crooke 198.73-166.04`,"results-w10-m2":`Kayser beats Jamil 108.58-105.98`,"results-w10-m3":`Mauricio beats Frankie 195.10-135.40`,"results-w10-m4":`Hady beats Eric 187.16-168.88`,"results-w10-m5":`Manny beats Narking 188.22-139.86`,"results-w10-m6":`Steven beats Danny 147.78-111.08`,"vs-w11-m1":`Kayser vs Crooke`,"vs-w11-m2":`Mauricio vs Matt`,"vs-w11-m3":`Hady vs Jamil`,"vs-w11-m4":`Narking vs Frankie`,"vs-w11-m5":`Danny vs Eric`,"vs-w11-m6":`Steven vs Manny`,"results-w11-m1":`Crooke beats Kayser 143.00-115.88`,"results-w11-m2":`Mauricio beats Matt 153.42-143.87`,"results-w11-m3":`Hady beats Jamil 113.49-83.91`,"results-w11-m4":`Narking beats Frankie 142.38-84.40`,"results-w11-m5":`Eric beats Danny 170.68-106.77`,"results-w11-m6":`Manny beats Steven 154.61-114.96`,"results-w12-m1":`Mauricio beats Crooke 142.07-117.48`,"results-w12-m2":`Hady beats Kayser 190.66-112.78`,"results-w12-m3":`Matt beats Narking 159.53-127.59`,"results-w12-m4":`Jamil beats Danny 195.14-156.39`,"results-w12-m5":`Steven beats Frankie 184.92-43.55`,"results-w12-m6":`Manny beats Eric 166.92-125.60`,"results-w13-m1":`Crooke beats Hady 91.45-87.25`,"results-w13-m2":`Narking beats Mauricio 172.74-166.19`,"results-w13-m3":`Danny beats Kayser 102.98-72.24`,"results-w13-m4":`Matt beats Steven 144.34-54.00`,"results-w13-m5":`Manny beats Jamil 174.98-116.98`,"results-w13-m6":`Eric beats Frankie 157.75-129.40`,"results-w14-m1":`Narking beats Crooke 182.38-90.32`,"results-w14-m2":`Hady beats Danny 173.34-132.43`,"results-w14-m3":`Steven beats Mauricio 175.94-154.25`,"results-w14-m4":`Manny beats Kayser 180.17-97.45`,"results-w14-m5":`Eric beats Matt 177.79-171.55`,"results-w14-m6":`Frankie beats Jamil 116.84-116.58`,"results-w15-m1":`Manny beats Mauricio 153.90-153.38`,"results-w15-m2":`Matt beats Eric 199.33-126.51`,"results-w15-m4":`Narking beats Danny 126.71-112.59`,"results-w15-m5":`Jamil beats Crooke 157.71-119.85`,"vs-w13-m1":`Hady vs Crooke`,"vs-w13-m2":`Mauricio vs Narking`,"vs-w13-m3":`Danny vs Kayser`,"vs-w13-m4":`Steven vs Matt`,"vs-w13-m5":`Manny vs Jamil`,"vs-w13-m6":`Eric vs Frankie`,"vs-w15-m1":`Manny vs Mauricio`,"vs-w15-m2":`Matt vs Eric`,"vs-w15-m3":`Danny vs Narking`,"vs-w15-m4":`Crooke vs Jamil`,"w1-slide-01":`We Are So Back`,"w1-slide-02":`199.39: One Point From 200`,"w1-slide-03":`The Lamb Slaughter`,"w1-slide-04":`158 Points. Wasted.`,"w1-slide-05":`Champ Humbled`,"w1-slide-06":`4.09 Points Heartbreak`,"w1-slide-07":`State of the League`,"w1-slide-08":`Steven 199.39 def Frankie`,"w1-slide-09":`Matt 175.08 def Narking`,"w1-slide-10":`Jamil 171.70 def Danny`,"w1-slide-11":`Kayser 138.69 def Hady`,"w1-slide-12":`Mauricio 137.10 def Crooke`,"w1-slide-13":`Manny 133.22 def Eric`,"w1-slide-14":`Final Damage`,"w1-slide-15":`Week 1 Awards`,"w1-slide-16":`Week 2: Overreactions`,"w2-slide-01":`Mulligans, Monday Night Murders`,"w2-slide-02":`The Mulligan Goes Lethal`,"w2-slide-03":`The Failed Mulligan`,"w2-slide-04":`Got the Dub`,"w2-slide-05":`0.89 Was Not Enough`,"w2-slide-06":`2-0 and Unexplained`,"w2-slide-07":`State of the League`,"w2-slide-08":`Manny 183.99 def Jamil`,"w2-slide-09":`Kayser 170.91 def Danny`,"w2-slide-10":`Hady 151.04 def Crooke`,"w2-slide-11":`Steven 134.93 def Matt`,"w2-slide-12":`Eric 142.69 def Frankie`,"w2-slide-13":`Narking 131.93 def Mauricio`,"w2-slide-14":`Final Damage`,"w2-slide-15":`Week 2 Awards`,"w2-slide-16":`Week 3 Lookahead`,"w3-slide-01":`The Receipts Have Been Processed`,"w3-slide-02":`199.19. Again.`,"w3-slide-03":`The Negative Mulligan`,"w3-slide-04":`Branding Matters`,"w3-slide-05":`Frankie Called Out the AI`,"w3-slide-06":`1.82 Points`,"w3-slide-07":`State of the League`,"w3-slide-08":`Steven 199.19 def Mauricio`,"w3-slide-09":`Kayser 151.93 def Manny`,"w3-slide-10":`Crooke 167.66 def Narking`,"w3-slide-11":`Hady 131.97 def Danny`,"w3-slide-12":`Eric 130.39 def Matt`,"w3-slide-13":`Jamil 113.55 def Frankie`,"w3-slide-14":`Final Damage`,"w3-slide-15":`Week 3 Awards`,"w3-slide-16":`The Second Negative Mulligan`,"w4-slide-01":`The Frankie Zone Has Been Evacuated`,"w4-slide-02":`Steven 180.56 def Narking`,"w4-slide-03":`Mauricio 141.24 def Eric`,"w4-slide-04":`Frankie 144.80 def Kayser`,"w4-slide-05":`Danny 163.91 def Crooke`,"w4-slide-06":`Hady 141.65 def Manny`,"w4-slide-07":`Jamil 162.83 def Matt`,"w4-slide-08":`Kayser Mulligan #7: Good Mulligan, Lost Anyway`,"w4-slide-09":`Frankie Zone Temporarily Closed`,"w4-slide-10":`But One Very Nice Website`,"w4-slide-11":`Final Week 4 Scoring`,"w4-slide-12":`Stat of the Week: 0.03`,"w4-slide-13":`Standings After Week 4`,"w4-slide-14":`AI Hady Got Cooked`,"w4-slide-15":`Week 4 Awards`,"w4-slide-16":`Week 5: We Run It Back`,"w5-slide-01":`Steven's Perfect Season Is Over`,"w5-slide-02":`Crooke 159.29 def Steven`,"w5-slide-03":`Hady 212.33 def Frankie`,"w5-slide-04":`Danny 176.78 def Manny`,"w5-slide-05":`Mauricio 204.16 def Jamil`,"w5-slide-06":`Matt 176.87 def Kayser`,"w5-slide-07":`Eric 145.67 def Narking`,"w5-slide-08":`Bench Watch: Left on the Pine`,"w5-slide-09":`Frankie Zone Check-In`,"w5-slide-10":`Week 5 Top Scorers`,"w5-slide-11":`Final Week 5 Scoring`,"w5-slide-12":`Closest Game & Biggest Blowout`,"w5-slide-13":`Standings After Week 5`,"w5-slide-14":`Biggest Blowout: Hady vs Frankie`,"w5-slide-15":`Week 5 Awards`,"w5-slide-16":`Week 6: No Undefeateds`};function K(e,t){let n=G[e]?.trim();return!n||n===e||/^Slide \d+$/i.test(n)?t:n}var q=new Set(tl.map(e=>e.id));function J(e){return e.filter(e=>!q.has(e.id))}function rd(e){return id(e).flatMap(e=>e.slides)}function id(e){let t=[],n={1:J(pd),2:J(md),3:J(hd),4:J(gd),5:J(_d),6:J(vd),7:J(yd),8:J(bd),9:J(xd),10:J(Sd),11:J(Cd),13:J(wd),15:J(Td)},r={1:J(Dd),2:J(Od),3:J(kd),4:J(Ad),5:J(Md),6:J(Nd),7:J(Pd),8:J(Fd),9:J(Id),10:J(Ld),11:J(Rd),12:J(zd),13:J(Bd),14:J(Vd),15:J(Hd)}[e];r?.length&&t.push({kind:`results`,heading:`Results`,slides:r});let i={1:J(ud),2:J(dd),3:J(fd),4:J(Ed),5:J(jd)}[e];i?.length&&t.push({kind:`report`,heading:`Report`,slides:i});let a=n[e];return a?.length&&t.push({kind:`matchups`,heading:`Matchups`,slides:a}),t}var ad={width:1080,height:1350},od={width:1e3,height:1400};function sd(e,t,n=ad){return{id:e,title:K(e,t),basename:e,...n}}function Y(e,t){return sd(e,t)}function cd(e,t,n){return sd(`w${e}-slide-${String(t).padStart(2,`0`)}`,n)}function ld(e,t){return t.map((t,n)=>cd(e,n+1,t))}var ud=ld(1,[`We are so back`,`Slide 2`,`Slide 3`,`Slide 4`,`Slide 5`,`Slide 6`,`Slide 7`,`Slide 8`,`Slide 9`,`Slide 10`,`Slide 11`,`Slide 12`,`Slide 13`,`Slide 14`,`Slide 15`,`Slide 16`]),dd=ld(2,[`Week 2 final report`,`Slide 2`,`Slide 3`,`Slide 4`,`Slide 5`,`Slide 6`,`Slide 7`,`Slide 8`,`Slide 9`,`Slide 10`,`Slide 11`,`Slide 12`,`Slide 13`,`Slide 14`,`Slide 15`,`Slide 16`]),fd=ld(3,[`Week 3 final report`,`Slide 2`,`Slide 3`,`Slide 4`,`Slide 5`,`Slide 6`,`Slide 7`,`Slide 8`,`Slide 9`,`Slide 10`,`Slide 11`,`Slide 12`,`Slide 13`,`Slide 14`,`Slide 15`,`Slide 16`]);function X(e,t){return sd(e,t,od)}function Z(e,t){return sd(e,t,od)}var pd=[X(`vs-w1-m1`,`Mauricio vs Crooke`),X(`vs-w1-m2`,`Kayser vs Hady`),X(`vs-w1-m3`,`Matt vs Narking`),X(`vs-w1-m4`,`Jamil vs Danny`),X(`vs-w1-m5`,`Steven vs Frankie`),X(`vs-w1-m6`,`Manny vs Eric`)],md=[X(`vs-w2-m1`,`Hady vs Crooke`),X(`vs-w2-m2`,`Narking vs Mauricio`),X(`vs-w2-m3`,`Kayser vs Danny`),X(`vs-w2-m4`,`Steven vs Matt`),X(`vs-w2-m5`,`Manny vs Jamil`),X(`vs-w2-m6`,`Eric vs Frankie`)],hd=[X(`vs-w3-m1`,`Crooke vs Narking`),X(`vs-w3-m2`,`Hady vs Danny`),X(`vs-w3-m3`,`Steven vs Mauricio`),X(`vs-w3-m4`,`Kayser vs Manny`),X(`vs-w3-m5`,`Eric vs Matt`),X(`vs-w3-m6`,`Jamil vs Frankie`)],gd=[X(`vs-w4-m1`,`Steven vs Narking`),X(`vs-w4-m2`,`Frankie vs Kayser`),X(`vs-w4-m3`,`Hady vs Manny`),X(`vs-w4-m4`,`Jamil vs Matt`),X(`vs-w4-m5`,`Mauricio vs Eric`),X(`vs-w4-m6`,`Danny vs Crooke`)],_d=[X(`vs-w5-m1`,`Crooke vs Steven`),X(`vs-w5-m2`,`Danny vs Manny`),X(`vs-w5-m3`,`Eric vs Narking`),X(`vs-w5-m4`,`Hady vs Frankie`),X(`vs-w5-m5`,`Mauricio vs Jamil`),X(`vs-w5-m6`,`Matt vs Kayser`)],vd=[X(`vs-w6-m1`,`Crooke vs Manny`),X(`vs-w6-m2`,`Eric vs Steven`),X(`vs-w6-m3`,`Danny vs Frankie`),X(`vs-w6-m4`,`Narking vs Jamil`),X(`vs-w6-m5`,`Hady vs Matt`),X(`vs-w6-m6`,`Mauricio vs Kayser`)],yd=[X(`vs-w7-m1`,`Eric vs Crooke`),X(`vs-w7-m2`,`Manny vs Frankie`),X(`vs-w7-m3`,`Steven vs Jamil`),X(`vs-w7-m4`,`Danny vs Matt`),X(`vs-w7-m5`,`Narking vs Kayser`),X(`vs-w7-m6`,`Mauricio vs Hady`)],bd=[X(`vs-w8-m1`,`Crooke vs Frankie`),X(`vs-w8-m2`,`Eric vs Jamil`),X(`vs-w8-m3`,`Manny vs Matt`),X(`vs-w8-m4`,`Kayser vs Steven`),X(`vs-w8-m5`,`Danny vs Mauricio`),X(`vs-w8-m6`,`Narking vs Hady`)],xd=[X(`vs-w9-m1`,`Crooke vs Jamil`),X(`vs-w9-m2`,`Frankie vs Matt`),X(`vs-w9-m3`,`Kayser vs Eric`),X(`vs-w9-m4`,`Mauricio vs Manny`),X(`vs-w9-m5`,`Hady vs Steven`),X(`vs-w9-m6`,`Danny vs Narking`)],Sd=[X(`vs-w10-m1`,`Crooke vs Matt`),X(`vs-w10-m2`,`Kayser vs Jamil`),X(`vs-w10-m3`,`Mauricio vs Frankie`),X(`vs-w10-m4`,`Eric vs Hady`),X(`vs-w10-m5`,`Narking vs Manny`),X(`vs-w10-m6`,`Danny vs Steven`)],Cd=[X(`vs-w11-m1`,`Kayser vs Crooke`),X(`vs-w11-m2`,`Mauricio vs Matt`),X(`vs-w11-m3`,`Hady vs Jamil`),X(`vs-w11-m4`,`Narking vs Frankie`),X(`vs-w11-m5`,`Danny vs Eric`),X(`vs-w11-m6`,`Steven vs Manny`)],wd=[X(`vs-w13-m1`,`Hady vs Crooke`),X(`vs-w13-m2`,`Mauricio vs Narking`),X(`vs-w13-m3`,`Danny vs Kayser`),X(`vs-w13-m4`,`Steven vs Matt`),X(`vs-w13-m5`,`Manny vs Jamil`),X(`vs-w13-m6`,`Eric vs Frankie`)],Td=[X(`vs-w15-m1`,`Manny vs Mauricio`),X(`vs-w15-m2`,`Matt vs Eric`),X(`vs-w15-m3`,`Danny vs Narking`),X(`vs-w15-m4`,`Crooke vs Jamil`)],Ed=[Y(`w4-slide-01`,`The Frankie Zone Has Been Evacuated`),Y(`w4-slide-02`,`Steven 180.56 def Narking`),Y(`w4-slide-03`,`Mauricio 141.24 def Eric`),Y(`w4-slide-04`,`Frankie 144.80 def Kayser`),Y(`w4-slide-05`,`Danny 163.91 def Crooke`),Y(`w4-slide-06`,`Hady 141.65 def Manny`),Y(`w4-slide-07`,`Jamil 162.83 def Matt`),Y(`w4-slide-08`,`Kayser Mulligan #7: Good Mulligan, Lost Anyway`),Y(`w4-slide-09`,`Frankie Zone Temporarily Closed`),Y(`w4-slide-10`,`But One Very Nice Website`),Y(`w4-slide-11`,`Final Week 4 Scoring`),Y(`w4-slide-12`,`Stat of the Week: 0.03`),Y(`w4-slide-13`,`Standings After Week 4`),Y(`w4-slide-14`,`AI Hady Got Cooked`),Y(`w4-slide-15`,`Week 4 Awards`),Y(`w4-slide-16`,`Week 5: We Run It Back`)],Dd=[Z(`results-w1-m1`,`Mauricio 137.1 – Crooke 124.5`),Z(`results-w1-m2`,`Kayser 138.7 – Hady 119.4`),Z(`results-w1-m3`,`Matt 175.1 – Narking 158.2`),Z(`results-w1-m4`,`Jamil 171.7 – Danny 111.9`),Z(`results-w1-m5`,`Steven 199.4 – Frankie 135.4`),Z(`results-w1-m6`,`Manny 133.2 – Eric 129.1`)],Od=[Z(`results-w2-m1`,`Hady 151.0 – Crooke 123.7`),Z(`results-w2-m2`,`Narking 131.9 – Mauricio 99.8`),Z(`results-w2-m3`,`Kayser 170.9 – Danny 143.0`),Z(`results-w2-m4`,`Steven 134.9 – Matt 130.5`),Z(`results-w2-m5`,`Manny 184.0 – Jamil 138.9`),Z(`results-w2-m6`,`Eric 142.7 – Frankie 105.2`)],kd=[Z(`results-w3-m1`,`Crooke 167.7 – Narking 136.7`),Z(`results-w3-m2`,`Hady 132.0 – Danny 121.7`),Z(`results-w3-m3`,`Steven 199.2 – Mauricio 123.9`),Z(`results-w3-m4`,`Kayser 151.9 – Manny 129.7`),Z(`results-w3-m5`,`Eric 130.4 – Matt 128.6`),Z(`results-w3-m6`,`Jamil 113.6 – Frankie 95.8`)],Ad=[Z(`results-w4-m1`,`Steven 180.6 – Narking 141.2`),Z(`results-w4-m2`,`Frankie 144.8 – Kayser 128.4`),Z(`results-w4-m3`,`Hady 141.7 – Manny 134.9`),Z(`results-w4-m4`,`Jamil 162.8 – Matt 143.6`),Z(`results-w4-m5`,`Mauricio 141.2 – Eric 123.7`),Z(`results-w4-m6`,`Danny 163.9 – Crooke 121.3`)],jd=[Y(`w5-slide-01`,`Steven's Perfect Season Is Over`),Y(`w5-slide-02`,`Crooke 159.29 def Steven`),Y(`w5-slide-03`,`Hady 212.33 def Frankie`),Y(`w5-slide-04`,`Danny 176.78 def Manny`),Y(`w5-slide-05`,`Mauricio 204.16 def Jamil`),Y(`w5-slide-06`,`Matt 176.87 def Kayser`),Y(`w5-slide-07`,`Eric 145.67 def Narking`),Y(`w5-slide-08`,`Bench Watch: Left on the Pine`),Y(`w5-slide-09`,`Frankie Zone Check-In`),Y(`w5-slide-10`,`Week 5 Top Scorers`),Y(`w5-slide-11`,`Final Week 5 Scoring`),Y(`w5-slide-12`,`Closest Game & Biggest Blowout`),Y(`w5-slide-13`,`Standings After Week 5`),Y(`w5-slide-14`,`Biggest Blowout: Hady vs Frankie`),Y(`w5-slide-15`,`Week 5 Awards`),Y(`w5-slide-16`,`Week 6: No Undefeateds`)],Md=[Z(`results-w5-m1`,`Crooke 159.3 – Steven 120.8`),Z(`results-w5-m2`,`Danny 176.8 – Manny 122.2`),Z(`results-w5-m3`,`Eric 145.7 – Narking 95.9`),Z(`results-w5-m4`,`Hady 212.3 – Frankie 101.1`),Z(`results-w5-m5`,`Mauricio 204.2 – Jamil 143.5`),Z(`results-w5-m6`,`Matt 176.9 – Kayser 150.3`)],Nd=[Z(`results-w6-m1`,`Crooke 128.80 – Manny 124.52`),Z(`results-w6-m2`,`Steven 119.93 – Eric 99.59`),Z(`results-w6-m3`,`Danny 131.40 – Frankie 111.23`),Z(`results-w6-m4`,`Narking 137.59 – Jamil 134.98`),Z(`results-w6-m5`,`Hady 144.85 – Matt 125.69`),Z(`results-w6-m6`,`Mauricio 143.21 – Kayser 93.27`)],Pd=[Z(`results-w7-m1`,`Crooke beats Eric 136.45-110.86`),Z(`results-w7-m2`,`Frankie beats Manny 161.66-124.44`),Z(`results-w7-m3`,`Steven beats Jamil 187.82-163.40`),Z(`results-w7-m4`,`Matt beats Danny 139.98-135.83`),Z(`results-w7-m5`,`Narking beats Kayser 129.70-87.97`),Z(`results-w7-m6`,`Hady beats Mauricio 141.51-118.30`)],Fd=[Z(`results-w8-m1`,`Frankie beats Crooke 234.85-116.83`),Z(`results-w8-m2`,`Eric beats Jamil 162.00-141.62`),Z(`results-w8-m3`,`Matt beats Manny 151.46-97.85`),Z(`results-w8-m4`,`Steven beats Kayser 137.64-94.32`),Z(`results-w8-m5`,`Mauricio beats Danny 121.69-112.27`),Z(`results-w8-m6`,`Hady beats Narking 179.93-97.97`)],Id=[Z(`results-w9-m1`,`Crooke beats Jamil 212.03-168.18`),Z(`results-w9-m2`,`Matt beats Frankie 151.58-125.26`),Z(`results-w9-m3`,`Eric beats Kayser 127.45-89.08`),Z(`results-w9-m4`,`Manny beats Mauricio 136.11-110.89`),Z(`results-w9-m5`,`Hady beats Steven 132.83-114.13`),Z(`results-w9-m6`,`Danny beats Narking 156.01-118.34`)],Ld=[Z(`results-w10-m1`,`Matt beats Crooke 198.73-166.04`),Z(`results-w10-m2`,`Kayser beats Jamil 108.58-105.98`),Z(`results-w10-m3`,`Mauricio beats Frankie 195.10-135.40`),Z(`results-w10-m4`,`Hady beats Eric 187.16-168.88`),Z(`results-w10-m5`,`Manny beats Narking 188.22-139.86`),Z(`results-w10-m6`,`Steven beats Danny 147.78-111.08`)],Rd=[Z(`results-w11-m1`,`Crooke beats Kayser 143.00-115.88`),Z(`results-w11-m2`,`Mauricio beats Matt 153.42-143.87`),Z(`results-w11-m3`,`Hady beats Jamil 113.49-83.91`),Z(`results-w11-m4`,`Narking beats Frankie 142.38-84.40`),Z(`results-w11-m5`,`Eric beats Danny 170.68-106.77`),Z(`results-w11-m6`,`Manny beats Steven 154.61-114.96`)],zd=[Z(`results-w12-m1`,`Mauricio beats Crooke 142.07-117.48`),Z(`results-w12-m2`,`Hady beats Kayser 190.66-112.78`),Z(`results-w12-m3`,`Matt beats Narking 159.53-127.59`),Z(`results-w12-m4`,`Jamil beats Danny 195.14-156.39`),Z(`results-w12-m5`,`Steven beats Frankie 184.92-43.55`),Z(`results-w12-m6`,`Manny beats Eric 166.92-125.60`)],Bd=[Z(`results-w13-m1`,`Crooke beats Hady 91.45-87.25`),Z(`results-w13-m2`,`Narking beats Mauricio 172.74-166.19`),Z(`results-w13-m3`,`Danny beats Kayser 102.98-72.24`),Z(`results-w13-m4`,`Matt beats Steven 144.34-54.00`),Z(`results-w13-m5`,`Manny beats Jamil 174.98-116.98`),Z(`results-w13-m6`,`Eric beats Frankie 157.75-129.40`)],Vd=[Z(`results-w14-m1`,`Narking beats Crooke 182.38-90.32`),Z(`results-w14-m2`,`Hady beats Danny 173.34-132.43`),Z(`results-w14-m3`,`Steven beats Mauricio 175.94-154.25`),Z(`results-w14-m4`,`Manny beats Kayser 180.17-97.45`),Z(`results-w14-m5`,`Eric beats Matt 177.79-171.55`),Z(`results-w14-m6`,`Frankie beats Jamil 116.84-116.58`)],Hd=[Z(`results-w15-m1`,`Manny beats Mauricio 153.90-153.38`),Z(`results-w15-m2`,`Matt beats Eric 199.33-126.51`),Z(`results-w15-m4`,`Narking beats Danny 126.71-112.59`),Z(`results-w15-m5`,`Jamil beats Crooke 157.71-119.85`)],Ud=`https://api.sleeper.app/projections/nfl`;function Wd(e,t){let n=0;for(let r of e.starters??[]){if(!r||r===`0`||/^[A-Z]{2,4}$/.test(r))continue;let e=t[r];typeof e==`number`&&!Number.isNaN(e)&&(n+=e)}return n}async function Gd(e,t,n=`regular`){let r=`${Ud}/${e}/${t}?season_type=${n}`;try{let e=await fetch(r);if(!e.ok)return null;let t=await e.json(),n={};if(Array.isArray(t)){for(let e of t){let t=e.player_id;if(!t)continue;let r=e.stats?.pts_ppr??e.stats?.pts_half_ppr??e.stats?.pts_std;typeof r==`number`&&!Number.isNaN(r)&&(n[t]=r)}return Object.keys(n).length?n:null}if(t&&typeof t==`object`){for(let[e,r]of Object.entries(t)){let t=r.stats??r.pts_ppr,i=typeof t==`object`?t.pts_ppr??t.pts_std:r.pts_ppr;typeof i==`number`&&!Number.isNaN(i)&&(n[e]=i)}return Object.keys(n).length?n:null}return null}catch{return null}}function Kd(e,t){return`proj ${e.toFixed(1)} – ${t.toFixed(1)}`}function qd(e,t,n){if(!t)return!1;let r=Qo(e).filter(e=>e.away!=null);if(!r.length)return!1;for(let e of r){if(!e.away)continue;let{home:r,away:i}=e;if(r.points>0||i.points>0)return!1;let a=r.starters?.some((e,t)=>(r.starters_points?.[t]??0)>0),o=i.starters?.some((e,t)=>(i.starters_points?.[t]??0)>0);if(a||o||n?.length&&ps(r,i,t,n))return!1}return!0}function Jd(e,t,n){let r=Wd(e,n),i=Wd(t,n);return r<=0&&i<=0?null:Kd(r,i)}function Yd({basename:e,title:t,className:n=``}){let[r,i]=(0,v.useState)(`idle`);return(0,B.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--gwb-accent)] disabled:opacity-50 ${n}`,disabled:r===`busy`,onClick:()=>{i(`busy`),al(e,t).then(e=>{i(e===`error`?`error`:`done`),e!==`error`&&window.setTimeout(()=>i(`idle`),2e3)})},children:r===`busy`?`Preparing…`:r===`done`?`Saved`:r===`error`?`Try again`:`Share card`})}var Xd=540;function Zd(e){return Math.round(Xd*e.height/e.width)}function Qd({slide:e,onOpen:t,loadImmediately:n,buttonRef:r,projectionLine:i}){let a=rl(e.basename,`thumb`,`jpg`),o=(0,v.useRef)(null),[s,c]=(0,v.useState)(n);(0,v.useEffect)(()=>{if(n||s)return;let e=o.current;if(!e||typeof IntersectionObserver>`u`){c(!0);return}let t=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(c(!0),t.disconnect())},{rootMargin:`240px 0px`});return t.observe(e),()=>t.disconnect()},[n,s]);let l=n||s;return(0,B.jsxs)(`button`,{ref:e=>{o.current=e,r&&`current`in r&&(r.current=e)},type:`button`,className:`group block w-full shrink-0 overflow-hidden rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] text-left transition hover:border-[var(--gwb-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gwb-accent)]`,onClick:t,"aria-label":`Open ${e.title}`,children:[l?(0,B.jsx)(`img`,{src:a,alt:``,width:Xd,height:Zd(e),loading:`lazy`,decoding:`async`,style:{aspectRatio:`${e.width} / ${e.height}`},className:`w-full bg-[#0d1319] object-contain transition group-hover:opacity-95`}):(0,B.jsx)(`div`,{className:`w-full bg-[#0d1319]`,style:{aspectRatio:`${e.width} / ${e.height}`},"aria-hidden":!0}),(0,B.jsx)(`p`,{className:`truncate px-2 py-1.5 text-xs text-[var(--gwb-muted)]`,children:e.title}),i&&(0,B.jsx)(`p`,{className:`px-2 pb-1.5 text-center text-[10px] font-semibold tabular-nums tracking-wide text-amber-200/90`,children:i})]})}function $d(e){let t=/^vs-w\d+-m(\d+)$/.exec(e);return t?Number(t[1])-1:null}function ef({week:e,initialSlideId:t,onSlideUrlChange:n,onDeckKindChange:r,league:i,matchups:a,players:o,ensurePlayers:s,isActive:c,playoffBoards:l=null}){let u=(0,v.useMemo)(()=>id(e),[e]),d=(0,v.useMemo)(()=>rd(e),[e]),[f,p]=(0,v.useState)(null),m=(0,v.useRef)(null),[h,g]=(0,v.useState)(null),[_,y]=(0,v.useState)(null),b=(0,v.useMemo)(()=>a?Qo(a,qo(e,l)):[],[a,e,l]),x=(0,v.useMemo)(()=>!a?.length||!o?!1:qd(a,o,_),[a,o,_]),S=(0,v.useMemo)(()=>{let e=new Map;if(!x||!h||!b.length)return e;for(let t of d){let n=$d(t.id);if(n==null||n>=b.length)continue;let r=b[n];if(!r.away)continue;let i=Jd(r.home,r.away,h);i&&e.set(t.id,i)}return e},[x,h,b,d]);(0,v.useEffect)(()=>{s()},[s]),(0,v.useEffect)(()=>{if(!c||!a?.length)return;let t=!1;return Gd(i.season,e,`regular`).then(e=>{t||g(e)}),Vc(i.season,e,`regular`).then(e=>{t||y(e)}).catch(()=>{t||y(null)}),()=>{t=!0}},[c,e,i.season,a?.length]);let C=(0,v.useMemo)(()=>{let e=new Map;return d.forEach((t,n)=>e.set(t.id,n)),e},[d]),w=(0,v.useCallback)(e=>{p(e);let t=d[e];n?.(t?.id??null);let i=u.find(e=>e.slides.some(e=>e.id===t?.id));r?.(i?.kind??null)},[d,n,r,u]),T=(0,v.useCallback)(()=>{p(null),n?.(null),r?.(null)},[n,r]);(0,v.useEffect)(()=>{if(!t)return;let e=C.get(t);e!=null&&w(e)},[t,C,w]);let E=t=>{let n=new URLSearchParams(window.location.search);n.set(`week`,String(e)),n.set(`tab`,`gallery`),n.set(`slide`,t.id);let r=`${window.location.origin}${window.location.pathname}?${n.toString()}`;navigator.clipboard?.writeText(r)};return u.length?(0,B.jsxs)(`div`,{className:`space-y-6`,children:[(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`Week `,e,` graphics. Tap a card for full size; swipe or use arrows in the viewer.`]}),(0,B.jsx)(`div`,{className:`flex flex-col gap-8`,children:u.map(n=>(0,B.jsxs)(`section`,{id:`graphics-week-${e}-${n.kind}`,className:`min-w-0 w-full`,"aria-labelledby":`graphics-heading-${e}-${n.kind}`,children:[(0,B.jsx)(`h3`,{id:`graphics-heading-${e}-${n.kind}`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:n.heading}),(0,B.jsx)(`ul`,{className:`grid grid-cols-1 items-start gap-4 sm:grid-cols-2`,role:`list`,children:n.slides.map(e=>{let r=C.get(e.id)??0,i=t===e.id,a=n.kind===`results`||n.kind===`matchups`,o=i||n.slides[0]?.id===e.id&&n.kind===u[0]?.kind;return(0,B.jsxs)(`li`,{className:`flex min-w-0 flex-col gap-2`,"data-slide-id":e.id,children:[(0,B.jsx)(Qd,{slide:e,onOpen:()=>w(r),loadImmediately:o,buttonRef:i?m:void 0,projectionLine:n.kind===`matchups`?S.get(e.id):null}),a&&(0,B.jsxs)(`div`,{className:`grid grid-cols-2 gap-2`,children:[(0,B.jsx)(Yd,{basename:e.basename,title:e.title,className:`w-full`}),(0,B.jsx)(`button`,{type:`button`,className:`min-h-11 w-full rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-2 text-xs font-semibold text-[var(--gwb-accent)]`,onClick:()=>E(e),children:`Copy link`})]}),!a&&(0,B.jsx)(`button`,{type:`button`,className:`min-h-11 w-full text-xs text-[var(--gwb-accent)] underline`,onClick:()=>E(e),children:`Copy link`})]},e.id)})})]},n.kind))}),f!==null&&(0,B.jsx)(cl,{slides:d,index:f,onClose:T,onIndexChange:e=>{p(e);let t=d[e];n?.(t?.id??null);let i=u.find(e=>e.slides.some(e=>e.id===t?.id));r?.(i?.kind??null)},returnFocusRef:m})]}):(0,B.jsxs)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:[`No published graphics for Week `,e,` yet. Try another week.`]})}function tf(e){return e?{primary:Zs(e.sleeperMetadataAvatar??null,e.sleeperUserAvatar??null)??e.avatarUrl,thumb:Xs(e.sleeperUserAvatar??null)??e.avatarThumbUrl}:{primary:null,thumb:null}}function nf(e){return e.primary?`primary`:e.thumb?`fallback`:`initials`}function rf(e,t){return t===`primary`?e.primary:t===`fallback`?e.thumb:null}function af({team:e,size:t=`md`}){let n=t===`sm`?`h-8 w-8`:`h-10 w-10`,r=of(e),i=(0,v.useMemo)(()=>tf(e),[e?.rosterId,e?.avatarUrl,e?.avatarThumbUrl,e?.sleeperMetadataAvatar,e?.sleeperUserAvatar]),[a,o]=(0,v.useState)(()=>nf(i));(0,v.useEffect)(()=>{o(nf(i))},[i.primary,i.thumb]);let s=rf(i,a);return a===`initials`||!s?(0,B.jsx)(`div`,{className:`${n} flex shrink-0 items-center justify-center rounded-full border border-[var(--gwb-border)] bg-[#243040] text-xs font-semibold text-[var(--gwb-muted)]`,children:r}):(0,B.jsx)(`img`,{src:s,alt:``,referrerPolicy:`no-referrer`,className:`${n} shrink-0 rounded-full border border-[var(--gwb-border)] object-cover`,onError:()=>{if(a===`primary`&&i.thumb&&i.thumb!==i.primary){o(`fallback`);return}o(`initials`)}})}function of(e){let t=e?V(e.rosterId,e.displayName,e.userId):``;if(!t)return`?`;let n=t.trim().split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[1][0]).toUpperCase():t.slice(0,2).toUpperCase()}function sf(e){return{pf:e.pointsFor.toFixed(2),pa:e.pointsAgainst.toFixed(2)}}function cf({streak:e}){return e?(0,B.jsx)(`span`,{className:`min-w-[2.25rem] text-center text-xs font-semibold tabular-nums ${e.startsWith(`W`)?`text-emerald-400/90`:e.startsWith(`L`)?`text-rose-400/80`:`text-[var(--gwb-muted)]`}`,children:e}):(0,B.jsx)(`span`,{className:`min-w-[2.25rem] text-center text-xs text-[var(--gwb-muted)]`,children:`—`})}function lf({rows:e,deferralNote:t,teams:n,playoffTeams:r,matchupsByWeek:i,standingsThroughWeek:a,regularSeasonComplete:o=!1}){let s=e.length?e[e.length-1]:null,c=r&&r>0&&r<e.length?r:null,l=(0,v.useMemo)(()=>au(i,a),[i,a]);return(0,B.jsxs)(`div`,{className:`space-y-3`,children:[t&&(0,B.jsx)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:t}),(0,B.jsx)(`ul`,{className:`overflow-hidden rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)]`,role:`list`,"aria-label":`League standings`,children:e.map((t,i)=>{let a=n.get(t.rosterId),{pf:s,pa:u}=sf(t),d=ic(t.streak),f=V(t.rosterId,t.displayName),p=c!==null&&t.rank===c&&i<e.length-1,m=r&&r>0?su(t.rank,r,o):null,h=l.get(t.rosterId),g=h?ou(h):`—`;return(0,B.jsxs)(`li`,{children:[(0,B.jsxs)(`div`,{className:`flex items-start gap-2.5 border-t border-[var(--gwb-border)] px-3 py-2.5 first:border-t-0 sm:items-center sm:gap-3 sm:px-4 sm:py-3 ${i%2==1?`bg-[#0d1319]/60`:``}`,children:[(0,B.jsx)(`span`,{className:`w-5 shrink-0 pt-0.5 text-center text-sm font-semibold tabular-nums text-[var(--gwb-muted)] sm:w-6 sm:pt-0`,"aria-label":`Rank ${t.rank}`,children:t.rank}),(0,B.jsx)(af,{team:a,size:`sm`}),(0,B.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,B.jsxs)(`div`,{className:`flex items-start justify-between gap-2 sm:items-center`,children:[(0,B.jsx)(`p`,{className:`min-w-0 flex-1 text-sm font-semibold leading-snug break-words sm:truncate sm:leading-tight sm:text-[15px]`,children:t.teamName}),(0,B.jsxs)(`div`,{className:`flex shrink-0 items-center gap-2 sm:hidden`,children:[(0,B.jsx)(`p`,{className:`text-sm font-semibold tabular-nums leading-tight`,children:cc(t)}),(0,B.jsx)(cf,{streak:d})]})]}),(0,B.jsxs)(`p`,{className:`mt-0.5 text-xs leading-snug text-[var(--gwb-muted)] sm:truncate`,children:[(0,B.jsxs)(`span`,{className:`sm:hidden`,children:[f,(0,B.jsxs)(`span`,{className:`text-[var(--gwb-muted)]/80`,children:[` `,`· `,s,` PF · `,u,` PA · AP `,g]})]}),(0,B.jsxs)(`span`,{className:`hidden sm:inline`,children:[f,t.displayName?(0,B.jsxs)(`span`,{className:`text-[var(--gwb-muted)]/75`,children:[` `,`· @`,t.displayName]}):null]})]}),m&&(0,B.jsx)(`p`,{className:`mt-1 text-[0.65rem] leading-snug text-[var(--gwb-muted)]/90 sm:text-xs`,children:m})]}),(0,B.jsxs)(`div`,{className:`hidden shrink-0 items-center gap-3 sm:flex`,children:[(0,B.jsxs)(`div`,{className:`text-right`,children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`All-play`}),(0,B.jsx)(`p`,{className:`text-sm font-semibold tabular-nums leading-tight`,children:g})]}),(0,B.jsxs)(`div`,{className:`text-right`,children:[(0,B.jsx)(`p`,{className:`text-sm font-semibold tabular-nums leading-tight`,children:cc(t)}),(0,B.jsxs)(`p`,{className:`mt-0.5 text-xs leading-tight text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`span`,{children:`PF `}),(0,B.jsx)(`span`,{className:`tabular-nums`,children:s}),(0,B.jsx)(`span`,{className:`mx-1 text-[var(--gwb-border)]`,children:`·`}),(0,B.jsx)(`span`,{children:`PA `}),(0,B.jsx)(`span`,{className:`tabular-nums`,children:u})]})]}),(0,B.jsx)(cf,{streak:d})]})]}),p&&(0,B.jsxs)(`div`,{className:`flex items-center gap-2 border-t border-[var(--gwb-accent)]/35 bg-[var(--gwb-accent)]/5 px-3 py-1.5`,role:`separator`,"aria-label":`Playoff cutoff`,children:[(0,B.jsx)(`div`,{className:`h-px flex-1 bg-[var(--gwb-accent)]/40`}),(0,B.jsx)(`span`,{className:`text-[10px] font-semibold uppercase tracking-wider text-[var(--gwb-accent)]`,children:`Playoffs`}),(0,B.jsx)(`div`,{className:`h-px flex-1 bg-[var(--gwb-accent)]/40`})]})]},t.rosterId)})}),s&&(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`Sacko watch: #`,s.rank,` `,s.teamName,` (`,cc(s),`, PF`,` `,s.pointsFor.toFixed(2),`).`,o?` The consolation bracket decides it.`:``]})]})}({entries:[]}).entries;function uf(e,t){return`${e}-${t}`}function df(e,t,n){let r=new Map;for(let i=1;i<t;i++){let t=e.get(i);if(t?.length)for(let e of Qo(t,qo(i,n))){if(!e.away)continue;let{home:t,away:n}=e,i=r.get(t.roster_id)??{wins:0,losses:0},a=r.get(n.roster_id)??{wins:0,losses:0};t.points>n.points?(i.wins++,a.losses++):n.points>t.points&&(a.wins++,i.losses++),r.set(t.roster_id,i),r.set(n.roster_id,a)}}return r}function ff(e,t,n,r){return r.filter(r=>r.week===e&&(r.rosterId===t||r.rosterId===n))}function pf(e){return e.scoreWithout>e.opponentScore!==e.won}function mf(e,t){if(!t.length)return 0;let n=0,r=!1;for(let r of t){r.flipped&&(n+=30);let t=Bu(r);t!==null&&e<Math.abs(t)&&pf(r)&&(n+=20)}return e<15&&t.length>0&&(r=!0),r&&(n+=10),n}function hf(e,t,n,r,i){let a=Math.abs(e.points-t.points),o=e.points+t.points,s=Math.max(0,40-a),c=o/5,l=e.points>=t.points?e.roster_id:t.roster_id,u=l===e.roster_id?t.roster_id:e.roster_id,d=r.get(l)??{wins:0,losses:0},f=r.get(u)??{wins:0,losses:0},p=Math.max(0,d.losses-f.wins),m=12*p,h=mf(a,ff(n,e.roster_id,t.roster_id,i));return{closeness:s,shootout:c,upsetUnits:p,upsetBonus:m,mulliganBonus:h,composite:s+c+m+h,margin:a,combinedPoints:o}}function gf(e){let t=[];return e.margin<=10&&t.push(`Nail-biter`),e.combinedPoints>=270&&t.push(`Shootout`),e.upsetBonus>0&&t.push(`Upset`),e.mulliganBonus>0&&t.push(`Mulligan`),t}function _f(e,t){return t.breakdown.composite===e.breakdown.composite?e.breakdown.margin===t.breakdown.margin?t.breakdown.combinedPoints-e.breakdown.combinedPoints:e.breakdown.margin-t.breakdown.margin:t.breakdown.composite-e.breakdown.composite}function vf(e,t){let n=[...e].sort(_f);return(t==null?n:n.slice(0,t)).map((e,t)=>({...e,rank:t+1}))}function yf(e,t,n,r){let i=t.get(e);if(!i?.length)return[];let a=df(t,e,r),o=[];for(let t of Qo(i,qo(e,r))){if(!t.away)continue;let{matchupId:r,home:i,away:s}=t,c=hf(i,s,e,a,n),l=i.points>=s.points?i.roster_id:s.roster_id,u=l===i.roster_id?s.roster_id:i.roster_id;o.push({week:e,matchupId:r,matchupKey:uf(e,r),home:i,away:s,winnerRosterId:l,loserRosterId:u,breakdown:c,badges:gf(c)})}return o}function bf(e,t,n,r,i,a=null,o=3){return mu(e,n,r)?[]:vf(yf(e,t,i,a),o)}function xf(e,t,n,r,i=null){let a=fu(t,n),o=[];for(let s=a;s>=1;s--){if(mu(s,t,n))continue;let a=bf(s,e,t,n,r,i);a.length&&o.push({week:s,games:a})}return o}function Sf({scope:e,maxWeek:t,league:n,nflState:r,onChange:i}){let a=Array.from({length:t},(e,t)=>t+1);return(0,B.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,B.jsx)(`span`,{className:`text-xs font-medium uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Games by week`}),(0,B.jsxs)(`div`,{className:`gwb-week-scope-chips flex gap-1 rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-1`,role:`group`,"aria-label":`Filter best games by week`,children:[(0,B.jsx)(Cf,{label:`All`,active:e===`all`,onClick:()=>i(`all`)}),a.map(t=>{let a=mu(t,n,r);return(0,B.jsx)(Cf,{label:a?`Week ${t} · In progress`:`Week ${t}`,active:e===t,disabled:a,onClick:()=>i(t)},t)})]})]})}function Cf({label:e,active:t,disabled:n,onClick:r}){return(0,B.jsx)(`button`,{type:`button`,disabled:n,className:t?`gwb-week-scope-chip gwb-week-scope-chip--active px-3 py-2 text-xs`:`gwb-week-scope-chip px-3 py-2 text-xs`,"aria-pressed":t,onClick:r,children:e})}function wf({label:e}){return(0,B.jsx)(`span`,{className:`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${e===`Nail-biter`?`border-rose-400/40 bg-rose-950/40 text-rose-100`:e===`Shootout`?`border-amber-400/40 bg-amber-950/40 text-amber-100`:e===`Upset`?`border-violet-400/40 bg-violet-950/40 text-violet-100`:`border-cyan-400/40 bg-cyan-950/40 text-cyan-100`}`,children:e})}function Tf({rosterId:e,points:t,teams:n,winning:r}){let i=n.get(e),a=V(e,i?.displayName??``);return(0,B.jsxs)(`div`,{className:`flex min-w-0 flex-1 items-center gap-2 ${r?`rounded-lg ring-1 ring-[var(--gwb-accent)]/50`:``}`,children:[(0,B.jsx)(af,{team:i,size:`sm`}),(0,B.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,B.jsx)(`p`,{className:`truncate text-sm font-semibold leading-tight`,children:i?.teamName??`Team ${e}`}),(0,B.jsx)(`p`,{className:`truncate text-xs text-[var(--gwb-muted)]`,children:a})]}),(0,B.jsx)(`p`,{className:`shrink-0 text-lg font-bold tabular-nums ${r?`text-[var(--gwb-accent)]`:`text-[var(--gwb-text)]`}`,children:t.toFixed(1)})]})}function Ef({matchup:e,team:t,slots:n,players:r}){return(0,B.jsxs)(`div`,{className:`min-w-0 flex-1 rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-bg)] p-2`,children:[(0,B.jsxs)(`div`,{className:`mb-2 flex items-center gap-2`,children:[(0,B.jsx)(af,{team:t,size:`sm`}),(0,B.jsxs)(`div`,{className:`min-w-0`,children:[(0,B.jsx)(`p`,{className:`truncate text-sm font-semibold`,children:t?.teamName??`Team`}),(0,B.jsxs)(`p`,{className:`text-xs font-bold tabular-nums text-[var(--gwb-accent)]`,children:[e.points.toFixed(2),` pts`]})]})]}),(0,B.jsx)(`ul`,{className:`space-y-1`,children:n.map((t,n)=>{let i=e.starters?.[n]??`0`,a=as(e,i,n);return(0,B.jsxs)(`li`,{className:`flex items-center justify-between gap-2 rounded-md border border-[var(--gwb-border)]/70 bg-[var(--gwb-surface)] px-2 py-1`,children:[(0,B.jsxs)(`div`,{className:`min-w-0`,children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase text-[var(--gwb-muted)]`,children:t}),(0,B.jsx)(`p`,{className:`truncate text-xs font-medium`,children:rs(i,r)}),(0,B.jsx)(`p`,{className:`text-[10px] text-[var(--gwb-muted)]`,children:is(i,r)})]}),(0,B.jsx)(`span`,{className:`shrink-0 text-sm font-semibold tabular-nums`,children:a.toFixed(2)})]},`${t}-${n}`)})})]})}function Df({games:e,teams:t,players:n,slots:r,expandedKey:i,onToggleExpand:a,showWeekOnCard:o,listLabel:s}){return e.length?(0,B.jsx)(`ul`,{className:`overflow-hidden rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)]`,role:`list`,"aria-label":s,children:e.map((e,s)=>{let{home:c,away:l,breakdown:u}=e,d=c.points>=l.points?c.roster_id:l.roster_id,f=i===e.matchupKey,p=t.get(c.roster_id),m=t.get(l.roster_id);return(0,B.jsxs)(`li`,{children:[(0,B.jsx)(`button`,{type:`button`,className:`w-full border-t border-[var(--gwb-border)] px-3 py-3 text-left first:border-t-0 sm:px-4 ${s%2==1?`bg-[#0d1319]/60`:``}`,"aria-expanded":f,onClick:()=>a(e.matchupKey),children:(0,B.jsxs)(`div`,{className:`flex items-start gap-2`,children:[(0,B.jsx)(`span`,{className:`w-6 shrink-0 pt-0.5 text-center text-sm font-semibold tabular-nums text-[var(--gwb-muted)]`,"aria-label":`Rank ${e.rank}`,children:e.rank}),(0,B.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[o?(0,B.jsxs)(`span`,{className:`rounded-md border border-[var(--gwb-accent)]/45 bg-[var(--gwb-accent)]/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--gwb-accent)]`,"aria-label":`NFL week ${e.week}`,children:[`Week `,e.week]}):null,e.badges.map(e=>(0,B.jsx)(wf,{label:e},e))]}),(0,B.jsxs)(`div`,{className:`mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3`,children:[(0,B.jsx)(Tf,{rosterId:c.roster_id,points:c.points,teams:t,winning:d===c.roster_id}),(0,B.jsx)(`span`,{className:`hidden shrink-0 text-xs font-semibold uppercase text-[var(--gwb-muted)] sm:block`,children:`vs`}),(0,B.jsx)(Tf,{rosterId:l.roster_id,points:l.points,teams:t,winning:d===l.roster_id})]}),(0,B.jsxs)(`p`,{className:`mt-2 text-xs text-[var(--gwb-muted)]`,children:[`Score `,u.composite.toFixed(1),(0,B.jsx)(`span`,{className:`mx-1 text-[var(--gwb-border)]`,children:`·`}),Es(u.margin),` pt margin`,(0,B.jsx)(`span`,{className:`mx-1 text-[var(--gwb-border)]`,children:`·`}),u.combinedPoints.toFixed(1),` combined`]})]}),(0,B.jsx)(`span`,{className:`shrink-0 pt-1 text-[var(--gwb-muted)]`,"aria-hidden":!0,children:f?`▾`:`▸`})]})}),f&&n&&(0,B.jsx)(`div`,{className:`border-t border-[var(--gwb-border)] bg-[#0a0e12]/90 px-3 pb-4 pt-3 sm:px-4`,children:(0,B.jsxs)(`div`,{className:`grid gap-3 sm:grid-cols-2`,children:[(0,B.jsx)(Ef,{matchup:c,team:p,slots:r,players:n}),(0,B.jsx)(Ef,{matchup:l,team:m,slots:r,players:n})]})})]},e.matchupKey)})}):null}function Of({matchupsByWeek:e,league:t,nflState:n,maxWeek:r,ledger:i,teams:a,players:o,playersLoading:s,ensurePlayers:c,deferralNote:l,scope:u,onScopeChange:d,playoffBoards:f=null}){let p=fu(t,n),[m,h]=(0,v.useState)(null);(0,v.useEffect)(()=>{typeof u==`number`&&(mu(u,t,n)||u>p)&&d(p)},[u,p,t,n,d]);let g=(0,v.useMemo)(()=>u===`all`?xf(e,t,n,i,f):null,[u,e,t,n,i,f]),_=(0,v.useMemo)(()=>u===`all`?[]:bf(u,e,t,n,i,f),[u,e,t,n,i,f]),y=u===`all`?(g?.length??0)>0:_.length>0,b=(0,v.useMemo)(()=>es(t.roster_positions),[t.roster_positions]);(0,v.useEffect)(()=>{c()},[c]);let x=e=>{h(t=>t===e?null:e)};return!y&&u===`all`&&p<1?(0,B.jsx)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`No final matchups ranked yet. Check back after the first full scoring week.`}):(0,B.jsxs)(`div`,{className:`space-y-3`,id:`best-games-panel`,children:[l&&(0,B.jsx)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:l}),(0,B.jsx)(Sf,{scope:u,maxWeek:r,league:t,nflState:n,onChange:e=>{h(null),d(e)}}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:u===`all`?(0,B.jsxs)(B.Fragment,{children:[`Top `,3,` final matchups per week, grouped newest week first — ranked by closeness, shootout, upset, and mulligan drama.`]}):(0,B.jsxs)(B.Fragment,{children:[`Top `,3,` matchups in Week `,u,`, ranked within the week by closeness, shootout, upset, and mulligan drama.`]})}),y?null:(0,B.jsx)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:typeof u==`number`&&mu(u,t,n)?`Week ${u} is still in progress — rankings appear when scoring is final.`:`No scored matchups for this week yet.`}),s||!o?(0,B.jsx)(`p`,{className:`rounded-xl border border-[var(--gwb-border)] p-4 text-center text-sm text-[var(--gwb-muted)]`,children:`Loading starter lines…`}):null,u===`all`&&g&&g.length>0?(0,B.jsx)(`div`,{className:`space-y-5`,children:g.map(({week:e,games:t})=>(0,B.jsxs)(`section`,{"aria-labelledby":`best-games-week-${e}`,children:[(0,B.jsxs)(`h3`,{id:`best-games-week-${e}`,className:`mb-2 font-['Anton'] text-xl uppercase tracking-wide text-[var(--gwb-text)]`,children:[`Week `,e]}),(0,B.jsx)(Df,{games:t,teams:a,players:o,slots:b,expandedKey:m,onToggleExpand:x,showWeekOnCard:!1,listLabel:`Best games of week ${e}`})]},e))}):null,u!==`all`&&_.length>0?(0,B.jsx)(Df,{games:_,teams:a,players:o,slots:b,expandedKey:m,onToggleExpand:x,showWeekOnCard:!0,listLabel:`Best games of week ${u}`}):null]})}function kf(e,t,n,r){let i=0;for(let a=0;a<(e.starters?.length??0);a++){let o=e.starters[a];if(!o||o===`0`)continue;let s=ds(o,t);if(!s||!n.has(s))continue;let c=e.starters_points?.[a]??0,l=r[o];if(typeof l!=`number`||Number.isNaN(l))return null;let u=Math.max(0,l-c);i+=u}return i}function Af(e,t){return t?.(e)?.trim()||`Roster ${e}`}function jf(e,t,n,r,i,a){if(!i||!r.length||ps(e,t,n,r)||!((e.starters_points?.some(e=>e>0)??!1)||(t.starters_points?.some(e=>e>0)??!1))&&e.points===0&&t.points===0)return null;let o=us(r);if(!o.size)return null;let s=kf(e,n,o,i),c=kf(t,n,o,i);if(s===null||c===null||s<=0&&c<=0)return null;let l=e.points>t.points,u=e.points===t.points,d=u?s>=c?e.roster_id:t.roster_id:l?t.roster_id:e.roster_id,f=d===e.roster_id?s:c,p=d===e.roster_id?c:s,m=d===e.roster_id?e.points:t.points,h=d===e.roster_id?t.points:e.points,g=m+f>h+.01,_=Af(e.roster_id,a),v=Af(t.roster_id,a),y=d===e.roster_id?_:v,b=d===e.roster_id?v:_,x;return x=g?`Can still flip — ~${f.toFixed(1)} pts still out for ${y}`:u?`~${s.toFixed(1)} pts still out for ${_} / ~${c.toFixed(1)} pts still out for ${v}`:`~${p.toFixed(1)} pts still out for ${b} / ~${f.toFixed(1)} pts still out for ${y} — unlikely to flip`,{matchupId:e.matchup_id??0,canFlip:g,trailingRosterId:d,trailingStillOut:f,leaderStillOut:p,summary:x}}function Mf(e,t,n,r,i,a){if(!n?.length||!r)return[];let o=[];for(let s of Qo(e,a)){if(!s.away)continue;let e=jf(s.home,s.away,t,n,r,i);e&&o.push({...e,matchupId:s.matchupId})}return o}var Nf=h();function Pf({matchup:e,team:t,slots:n,players:r,projections:i,showProjections:a,compact:o}){let[s,c]=(0,v.useState)(!1),l=os(e),u=ss(e);return(0,B.jsxs)(`div`,{className:`min-w-0 flex-1 rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-bg)] ${o?`p-1.5`:`p-2`}`,children:[(0,B.jsxs)(`div`,{className:`mb-2 flex items-center gap-1.5 ${o?`flex-col text-center`:`gap-2`}`,children:[(0,B.jsx)(af,{team:t,size:o?`sm`:`md`}),(0,B.jsxs)(`div`,{className:`min-w-0 w-full`,children:[(0,B.jsx)(`p`,{className:`truncate font-semibold ${o?`text-[11px] leading-tight`:``}`,children:t?.teamName??`Team`}),(0,B.jsx)(`p`,{className:`font-bold tabular-nums text-[var(--gwb-accent)] ${o?`text-lg`:`text-2xl`}`,children:e.points.toFixed(2)})]})]}),(0,B.jsx)(`ul`,{className:`space-y-1`,children:n.map((t,n)=>{let s=e.starters?.[n]??`0`,c=as(e,s,n),l=a&&i&&!/^[A-Z]{2,4}$/.test(s)?i[s]:void 0;return o?(0,B.jsxs)(`li`,{className:`rounded-md border border-[var(--gwb-border)]/70 bg-[var(--gwb-surface)] px-1.5 py-1`,children:[(0,B.jsxs)(`div`,{className:`flex items-center justify-between gap-1`,children:[(0,B.jsx)(`span`,{className:`text-[9px] font-semibold uppercase text-[var(--gwb-muted)]`,children:t}),(0,B.jsx)(`span`,{className:`shrink-0 text-[11px] font-semibold tabular-nums`,children:c.toFixed(2)})]}),(0,B.jsx)(`p`,{className:`truncate text-[11px] font-medium leading-tight`,children:rs(s,r)}),l!=null&&(0,B.jsxs)(`p`,{className:`text-[9px] text-[var(--gwb-muted)] tabular-nums`,children:[l.toFixed(1),` proj`]})]},`${t}-${n}`):(0,B.jsxs)(`li`,{className:`grid grid-cols-[2.5rem_1fr_auto] items-center gap-2 rounded-lg border border-[var(--gwb-border)]/60 bg-[var(--gwb-surface)] px-2 py-1.5 text-sm`,children:[(0,B.jsx)(`span`,{className:`text-[10px] font-semibold uppercase text-[var(--gwb-muted)]`,children:t}),(0,B.jsxs)(`div`,{className:`min-w-0`,children:[(0,B.jsx)(`p`,{className:`truncate font-medium`,children:rs(s,r)}),(0,B.jsx)(`p`,{className:`truncate text-xs text-[var(--gwb-muted)]`,children:is(s,r)})]}),(0,B.jsxs)(`div`,{className:`text-right tabular-nums`,children:[(0,B.jsx)(`p`,{className:`font-semibold`,children:c.toFixed(2)}),l!=null&&(0,B.jsxs)(`p`,{className:`text-[10px] text-[var(--gwb-muted)]`,children:[l.toFixed(1),` proj`]})]})]},`${t}-${n}`)})}),(0,B.jsxs)(`div`,{className:`mt-2`,children:[(0,B.jsxs)(`button`,{type:`button`,className:`flex w-full items-center justify-between rounded-lg border border-[var(--gwb-border)] bg-[#1a222c] text-left font-medium ${o?`px-2 py-1.5 text-[11px]`:`px-3 py-2 text-sm`}`,onClick:()=>c(e=>!e),"aria-expanded":s,children:[(0,B.jsx)(`span`,{children:`Bench`}),(0,B.jsxs)(`span`,{className:`tabular-nums text-[var(--gwb-muted)]`,children:[u.toFixed(2),(0,B.jsx)(`span`,{className:`ml-1 text-[var(--gwb-accent)]`,children:s?`▲`:`▼`})]})]}),s&&(0,B.jsxs)(`ul`,{className:`mt-1 space-y-1`,children:[l.length===0&&(0,B.jsx)(`li`,{className:`px-1 py-1 text-[10px] text-[var(--gwb-muted)]`,children:`No bench`}),l.map(t=>{let n=as(e,t,null);return(0,B.jsxs)(`li`,{className:`flex items-center justify-between gap-1 rounded-md border border-[var(--gwb-border)]/40 bg-[var(--gwb-surface)] px-1.5 py-1 text-[11px]`,children:[(0,B.jsx)(`p`,{className:`min-w-0 truncate`,children:rs(t,r)}),(0,B.jsx)(`span`,{className:`shrink-0 tabular-nums font-medium`,children:n.toFixed(2)})]},t)})]})]})]})}function Ff({open:e,onClose:t,left:n,right:r,teams:i,rosterPositions:a,players:o,projections:s,showProjections:c}){let l=(0,v.useMemo)(()=>es(a),[a]);if((0,v.useEffect)(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,t]),(0,v.useEffect)(()=>{if(!e)return;let t=document.body.style.overflow,n=document.body.style.paddingRight,r=window.innerWidth-document.documentElement.clientWidth;return document.body.style.overflow=`hidden`,r>0&&(document.body.style.paddingRight=`${r}px`),()=>{document.body.style.overflow=t,document.body.style.paddingRight=n}},[e]),!e)return null;let u=i.get(n.roster_id),d=i.get(r.roster_id),f=(0,B.jsxs)(`div`,{className:`fixed inset-0 z-[200] flex min-h-0 flex-col bg-[var(--gwb-bg)] isolate`,role:`dialog`,"aria-modal":`true`,"aria-label":`${cs(n.roster_id,i)} vs ${cs(r.roster_id,i)}`,children:[(0,B.jsxs)(`header`,{className:`flex shrink-0 items-center gap-3 border-b border-[var(--gwb-border)] bg-[var(--gwb-bg)] px-3 py-3`,children:[(0,B.jsx)(`button`,{type:`button`,className:`rounded-lg border border-[var(--gwb-border)] px-3 py-1.5 text-sm font-medium`,onClick:t,children:`Back`}),(0,B.jsxs)(`p`,{className:`min-w-0 flex-1 truncate text-center text-sm font-semibold`,children:[cs(n.roster_id,i),` vs`,` `,cs(r.roster_id,i)]}),(0,B.jsx)(`div`,{className:`w-[4.5rem]`,"aria-hidden":!0})]}),(0,B.jsx)(`div`,{className:`min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[var(--gwb-bg)] px-2 py-3`,"data-testid":`matchup-detail-scroll`,children:(0,B.jsxs)(`div`,{className:`mx-auto grid max-w-4xl grid-cols-2 gap-2 sm:gap-3`,children:[(0,B.jsx)(Pf,{matchup:n,team:u,slots:l,players:o,projections:s,showProjections:c,compact:!0}),(0,B.jsx)(Pf,{matchup:r,team:d,slots:l,players:o,projections:s,showProjections:c,compact:!0})]})})]});return(0,Nf.createPortal)(f,document.body)}function If(e){if(!e.some(e=>e.bracket||e.isBye))return[{title:null,rows:e}];let t=e=>{let t=e.bracket===`losers`?2:0,n=+!!e.isBye;return t*100+n*50+(e.match??e.home.roster_id)},n=[...e].sort((e,n)=>t(e)-t(n)),r=n.filter(e=>e.bracket!==`losers`),i=n.filter(e=>e.bracket===`losers`);return[{title:`Winners bracket`,rows:r},{title:`Consolation bracket`,rows:i}].filter(e=>e.rows.length>0)}function Lf(e){return e?e.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`}):`—`}function Rf({week:e,league:t,nflState:n,teams:r,players:i,playersLoading:a,ensurePlayers:o,initialMatchups:s,onMatchupsUpdated:c,isActive:l,playoffBoards:u=null}){let d=l&&(mu(e,t,n)||e===n.week),{matchups:f,lastUpdated:p,refreshing:m,refresh:h}=iu(e,d,s,c),[g,_]=(0,v.useState)(null),[y,b]=(0,v.useState)(null),[x,S]=(0,v.useState)(!1),[C,w]=(0,v.useState)(null);(0,v.useEffect)(()=>{o()},[o]),(0,v.useEffect)(()=>{_(null)},[e]),(0,v.useEffect)(()=>{if(!l)return;let r=!1;return Gd(t.season,e,n.season_type).then(e=>{r||(e&&Object.keys(e).length>0?b(e):b(null))}),Vc(t.season,e,n.season_type).then(e=>{r||w(e)}).catch(()=>{r||w(null)}),()=>{r=!0}},[e,t.season,n.season_type,l]),(0,v.useEffect)(()=>{if(!f||!i){S(!1);return}let e=y!=null&&qd(f,i,C);S(e)},[f,i,y,C]);let T=(0,v.useMemo)(()=>qo(e,u),[e,u]),E=(0,v.useMemo)(()=>{if(!f)return[];let t=Qo(f,T);if(!u)return t;let n=new Map(Ko(e,u.playoffWeekStart,u.winnersBracket,u.losersBracket).map(e=>[e.rosterId,e.bracket]));return t.map(e=>{if(e.bracket||!e.isBye)return e;let t=n.get(e.home.roster_id);return t?{...e,bracket:t}:e})},[f,T,u,e]),D=(0,v.useMemo)(()=>{if(!f||!i||!C?.length||!mu(e,t,n))return new Map;let a=Mf(f,i,C,y,e=>cs(e,r),T),o=new Map;for(let e of a)o.set(e.matchupId,e.summary);return o},[f,i,C,y,e,t,n,r,T]),O=E.find(e=>e.matchupId===g);return!f||!js(f)?(0,B.jsxs)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:[`No scored matchups for Week `,e,` yet. Check back after lineups lock or try another week.`]}):a||!i?(0,B.jsx)(`p`,{className:`rounded-xl border border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`Loading player names…`}):(0,B.jsxs)(`div`,{className:`space-y-4`,id:`live-scoreboard-panel`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Last updated `,Lf(p),d&&(0,B.jsx)(`span`,{className:`ml-2 text-amber-300/90`,children:`· auto-refresh 60s`})]}),(0,B.jsx)(`button`,{type:`button`,className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-1.5 text-sm font-medium disabled:opacity-50`,onClick:()=>h(),disabled:m,children:m?`Refreshing…`:`Refresh`})]}),If(E).map(e=>(0,B.jsxs)(`div`,{className:`space-y-3`,children:[e.title&&(0,B.jsx)(`h3`,{className:`text-sm font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:e.title}),(0,B.jsx)(`ul`,{className:`grid gap-3 sm:grid-cols-2`,children:e.rows.map(e=>{let{matchupId:t,home:n,away:i}=e;if(!i||e.isBye){let e=r.get(n.roster_id);return(0,B.jsx)(`li`,{children:(0,B.jsxs)(`div`,{className:`w-full rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-4`,children:[(0,B.jsx)(`p`,{className:`mb-2 text-center text-[10px] font-semibold uppercase tracking-widest text-[var(--gwb-muted)]`,children:`Bye`}),(0,B.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,B.jsx)(af,{team:e,size:`sm`}),(0,B.jsx)(`span`,{className:`truncate text-sm font-medium`,children:cs(n.roster_id,r)}),(0,B.jsx)(`span`,{className:`ml-auto shrink-0 text-lg font-bold tabular-nums`,children:n.points.toFixed(2)})]})]})},t)}let a=ls(n,i),o=r.get(n.roster_id),s=r.get(i.roster_id),c=x&&y?Jd(n,i,y):null;return(0,B.jsx)(`li`,{children:(0,B.jsxs)(`button`,{type:`button`,className:`w-full rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-4 text-left transition hover:border-[var(--gwb-accent)]/50`,onClick:()=>_(t),children:[(0,B.jsx)(`div`,{className:`flex items-center justify-between gap-2`,children:(0,B.jsxs)(`div`,{className:`flex min-w-0 flex-1 items-center gap-2 ${a===n.roster_id?`rounded-lg ring-1 ring-[var(--gwb-accent)]/60`:``}`,children:[(0,B.jsx)(af,{team:o,size:`sm`}),(0,B.jsx)(`span`,{className:`truncate text-sm font-medium`,children:cs(n.roster_id,r)}),(0,B.jsx)(`span`,{className:`ml-auto shrink-0 text-lg font-bold tabular-nums ${a===n.roster_id?`text-[var(--gwb-accent)]`:``}`,children:n.points.toFixed(2)})]})}),(0,B.jsx)(`p`,{className:`my-2 text-center text-[10px] font-semibold uppercase tracking-widest text-[var(--gwb-muted)]`,children:`vs`}),(0,B.jsxs)(`div`,{className:`flex items-center gap-2 ${a===i.roster_id?`rounded-lg ring-1 ring-[var(--gwb-accent)]/60`:``}`,children:[(0,B.jsx)(af,{team:s,size:`sm`}),(0,B.jsx)(`span`,{className:`truncate text-sm font-medium`,children:cs(i.roster_id,r)}),(0,B.jsx)(`span`,{className:`ml-auto shrink-0 text-lg font-bold tabular-nums ${a===i.roster_id?`text-[var(--gwb-accent)]`:``}`,children:i.points.toFixed(2)})]}),c&&(0,B.jsx)(`p`,{className:`mt-2 text-center text-[10px] font-semibold tabular-nums tracking-wide text-amber-200/90`,children:c}),D.get(t)&&(0,B.jsx)(`p`,{className:`mt-2 rounded-md bg-amber-500/15 px-2 py-1 text-center text-[10px] font-medium leading-snug text-amber-100`,role:`status`,children:D.get(t)})]})},t)})})]},e.title??`matchups`)),O?.away&&(0,B.jsx)(Ff,{open:g!==null,onClose:()=>_(null),left:O.home,right:O.away,teams:r,rosterPositions:t.roster_positions,players:i,projections:y,showProjections:x})]})}var zf=`America/New_York`;function Bf(e){return new Date(e).toLocaleDateString(`en-US`,{weekday:`short`,month:`short`,day:`numeric`,year:`numeric`,timeZone:zf})}function Vf(e,t){return t?.[e]?.full_name?.trim()||(/^[A-Z]{2,4}$/.test(e)?`${e} DEF`:``)}function Q(e,t){let n=e.season?.slice(-2)??`?`,r=t.get(e.roster_id),i=r?Vo(r.userId,r.displayName):`R${e.roster_id}`;return`${n} Rd ${e.round} (${i})`}function Hf(e,t,n,r){let i=[],a=[];if(t.adds)for(let[r,a]of Object.entries(t.adds)){if(a!==e)continue;let t=Vf(r,n);t&&i.push({label:t,playerId:r})}if(t.drops)for(let[r,i]of Object.entries(t.drops)){if(i!==e)continue;let t=Vf(r,n);t&&a.push({label:t,playerId:r})}for(let n of t.draft_picks??[])n.roster_id===e&&i.push({label:Q(n,r)});for(let n of t.waiver_budget??[])n.receiver===e&&i.push({label:`$${n.amount} FAAB`}),n.sender===e&&a.push({label:`$${n.amount} FAAB`});return{received:i,sent:a}}function Uf(e,t,n,r){let i=n.get(e),{received:a,sent:o}=Hf(e,t,r,n),s=i?.userId??``;return{rosterId:e,userId:s,managerName:Vo(s,i?.displayName??`Team ${e}`),received:a,sent:o}}function Wf(e,t,n,r){if(e.type!==`trade`||e.status!==`complete`)return null;let i=e.roster_ids??[];if(i.length<2)return null;let[a,o]=i,s=e.status_updated||e.created||0,c=Uf(a,e,n,r),l=Uf(o,e,n,r),u=c.received.length||c.sent.length||l.received.length||l.sent.length,d=e.adds&&Object.keys(e.adds).length>0||e.drops&&Object.keys(e.drops).length>0||(e.draft_picks?.length??0)>0||(e.waiver_budget?.length??0)>0;return!u&&!d||!u&&d&&!r?null:{transactionId:e.transaction_id??`${t.league_id}-${s}`,leagueId:t.league_id,season:t.season,week:e.leg,completedAtMs:s,dateLabel:s?Bf(s):``,sideA:c,sideB:l}}function Gf(e){return[...e].sort((e,t)=>t.completedAtMs===e.completedAtMs?t.season===e.season?t.week-e.week:Number(t.season)-Number(e.season):t.completedAtMs-e.completedAtMs)}function Kf(e){return e.length?e.map(e=>e.label).join(`, `):`—`}function qf({trades:e,priorSeasonsIncluded:t,priorSeasonsFailed:n,playersLoading:r}){return(0,B.jsxs)(`div`,{className:`space-y-3`,id:`trade-log-panel`,children:[n&&(0,B.jsx)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:`Prior-season trade history did not load cleanly — showing current season only. (FAIL)`}),(()=>{let n=[...new Set([...t,...e.map(e=>e.season)])].sort();return n.length>0?(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Includes seasons: `,n.join(`, `),` (`,e.length,` trades)`]}):null})(),r?(0,B.jsx)(`p`,{className:`rounded-xl border border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`Loading trade history…`}):e.length?(0,B.jsx)(`ul`,{className:`overflow-hidden rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)]`,role:`list`,children:e.map(e=>(0,B.jsxs)(`li`,{className:`border-t border-[var(--gwb-border)] px-4 py-3 first:border-t-0`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,B.jsxs)(`p`,{className:`font-semibold`,children:[e.sideA.managerName,` ↔ `,e.sideB.managerName]}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[e.dateLabel||`—`,` · `,e.season,` · Week `,e.week]})]}),(0,B.jsxs)(`div`,{className:`mt-2 grid gap-2 text-sm sm:grid-cols-2`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`p`,{className:`text-xs font-semibold uppercase text-[var(--gwb-muted)]`,children:[e.sideA.managerName,` received`]}),(0,B.jsx)(`p`,{children:Kf(e.sideA.received)}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[`Sent `,Kf(e.sideA.sent)]})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`p`,{className:`text-xs font-semibold uppercase text-[var(--gwb-muted)]`,children:[e.sideB.managerName,` received`]}),(0,B.jsx)(`p`,{children:Kf(e.sideB.received)}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[`Sent `,Kf(e.sideB.sent)]})]})]})]},e.transactionId))}):(0,B.jsx)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`No completed trades yet.`})]})}function Jf(e){return e?`${e.managerName} (${e.detail})`:`—`}function Yf({weeks:e}){return e.length?(0,B.jsxs)(`div`,{id:`weekly-awards-panel`,children:[(0,B.jsx)(`ul`,{className:`space-y-2 sm:hidden`,role:`list`,children:e.map(e=>(0,B.jsxs)(`li`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2.5 text-sm`,children:[(0,B.jsxs)(`p`,{className:`font-semibold tabular-nums text-[var(--gwb-flow-awards)]`,children:[`Week `,e.week]}),(0,B.jsxs)(`dl`,{className:`mt-2 grid gap-1.5 text-xs`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{className:`text-[var(--gwb-muted)]`,children:`High score`}),(0,B.jsx)(`dd`,{children:Jf(e.highScore)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{className:`text-[var(--gwb-muted)]`,children:`Low score`}),(0,B.jsx)(`dd`,{children:Jf(e.lowScore)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{className:`text-[var(--gwb-muted)]`,children:`Closest win`}),(0,B.jsx)(`dd`,{children:Jf(e.closestWin)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{className:`text-[var(--gwb-muted)]`,children:`Most bench`}),(0,B.jsx)(`dd`,{children:Jf(e.mostBench)})]})]})]},e.week))}),(0,B.jsx)(`div`,{className:`hidden overflow-x-auto sm:block`,children:(0,B.jsxs)(`table`,{className:`w-full border-collapse text-sm`,children:[(0,B.jsx)(`thead`,{children:(0,B.jsxs)(`tr`,{className:`border-b border-[var(--gwb-border)] text-left text-xs uppercase text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`Week`}),(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`High score`}),(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`Low score`}),(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`Closest win`}),(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`Most bench`})]})}),(0,B.jsx)(`tbody`,{children:e.map(e=>(0,B.jsxs)(`tr`,{className:`border-t border-[var(--gwb-border)]`,children:[(0,B.jsx)(`td`,{className:`px-3 py-2 font-semibold tabular-nums`,children:e.week}),(0,B.jsx)(`td`,{className:`px-3 py-2`,children:Jf(e.highScore)}),(0,B.jsx)(`td`,{className:`px-3 py-2`,children:Jf(e.lowScore)}),(0,B.jsx)(`td`,{className:`px-3 py-2`,children:Jf(e.closestWin)}),(0,B.jsx)(`td`,{className:`px-3 py-2`,children:Jf(e.mostBench)})]},e.week))})]})})]}):(0,B.jsx)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`No scored weeks yet for awards.`})}var Xf=`Estimate: each remaining scheduled matchup simulated 2,000× on the real Sleeper schedule. Win chance blends points-per-game (55%) with record so far (45%); playoff seeding uses projected wins, with season points for as the tiebreaker. Top six make playoffs.`;function Zf(e,t){return t<=0?e.pointsFor:e.pointsFor/t}function Qf(e){let t=e;return()=>(t=(t*1664525+1013904223)%4294967296,t/4294967296)}function $f(e){let t=e.wins+e.losses+e.ties;return t<=0?.5:(e.wins+e.ties*.5)/t}function ep(e,t){return 1/(1+10**(-e/t))}function $(e,t,n,r){let i=ep(n-r,22),a=ep(($f(e)-$f(t))*100,18);return i*.55+a*.45}function tp(e,t){let n=new Map;for(let r of e){let e=$(r.homeRow,r.awayRow,r.homePpg,r.awayPpg),i=t()<e,a=(t()-.5)*18,o=(t()-.5)*18,s=Math.max(0,r.homePpg+a),c=Math.max(0,r.awayPpg+o),l=(e,t,r,i)=>{let a=n.get(e)??{w:0,l:0,pf:0};n.set(e,{w:a.w+t,l:a.l+r,pf:a.pf+i})};i?(l(r.home,1,0,s),l(r.away,0,1,c)):(l(r.away,1,0,c),l(r.home,0,1,s))}return n}function np(e){return[...e].sort((e,t)=>t.wins===e.wins?t.pf-e.pf:t.wins-e.wins).map(e=>e.rosterId)}function rp({standings:e,matchupsByWeek:t,throughWeek:n,playoffTeams:r,regularSeasonLastWeek:i,simulations:a=2e3}){let o=new Map;for(let t of e){let e=Math.max(1,t.wins+t.losses+t.ties);o.set(t.rosterId,Zf(t,e))}let s=new Map(e.map(e=>[e.rosterId,e])),c=[];for(let e=n+1;e<=i;e++){let n=t.get(e);if(n?.length)for(let e of Qo(n)){if(!e.away)continue;let{home:t,away:n}=e,r=s.get(t.roster_id),i=s.get(n.roster_id);r&&i&&c.push({home:t.roster_id,away:n.roster_id,homePpg:o.get(t.roster_id)??100,awayPpg:o.get(n.roster_id)??100,homeRow:r,awayRow:i})}}let l=new Map;for(let t of e)l.set(t.rosterId,0);for(let t=0;t<a;t++){let n=Qf(1e3+t),i=new Map;for(let t of e)i.set(t.rosterId,{wins:t.wins,losses:t.losses,pf:t.pointsFor});let a=tp(c,n);for(let[e,t]of a){let n=i.get(e);n&&(n.wins+=t.w,n.losses+=t.l,n.pf+=t.pf)}let o=np(e.map(e=>{let t=i.get(e.rosterId);return{rosterId:e.rosterId,wins:t.wins,pf:e.pointsFor}})),s=new Set(o.slice(0,r));for(let e of s)l.set(e,(l.get(e)??0)+1)}return e.map(e=>({rosterId:e.rosterId,displayName:e.displayName,teamName:e.teamName,wins:e.wins,losses:e.losses,pointsFor:e.pointsFor,playoffPct:(l.get(e.rosterId)??0)/a}))}function ip({rows:e}){let t=[...e].sort((e,t)=>t.playoffPct-e.playoffPct);return(0,B.jsxs)(`div`,{className:`space-y-2`,id:`playoff-odds-panel`,children:[(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`span`,{className:`font-semibold text-amber-200/90`,children:`Estimate only.`}),` `,Xf]}),(0,B.jsx)(`ul`,{className:`overflow-hidden rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)]`,role:`list`,children:t.map((e,t)=>(0,B.jsxs)(`li`,{className:`flex items-center justify-between gap-3 border-t border-[var(--gwb-border)] px-4 py-2.5 first:border-t-0 ${t%2==1?`bg-[#0d1319]/60`:``}`,children:[(0,B.jsxs)(`div`,{className:`min-w-0`,children:[(0,B.jsx)(`p`,{className:`font-medium`,children:V(e.rosterId,e.displayName)}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[e.wins,`-`,e.losses,` · `,e.pointsFor.toFixed(2),` PF`]})]}),(0,B.jsxs)(`p`,{className:`shrink-0 text-lg font-bold tabular-nums text-[var(--gwb-accent)]`,children:[(e.playoffPct*100).toFixed(0),`%`]})]},e.rosterId))})]})}function ap(e){if(!e)return;let t={};if(e.w!=null&&(t.w=e.w),e.l!=null&&(t.l=e.l),t.w!=null||t.l!=null)return t}function op(e,t){return e==null?null:t.get(e)?.rank??null}function sp(e,t,n,r,i){return t.map(t=>{let a=n+t.r-1,o=t.t1??null,s=t.t2??null,c={bracket:e,match:t.m,round:t.r,t1:o,t2:s,seed1:op(o,r),seed2:op(s,r),week:a};t.p!=null&&(c.place=t.p);let l=ap(t.t1_from),u=ap(t.t2_from);if(l&&(c.t1From=l),u&&(c.t2From=u),t.w!=null&&(c.winner=t.w),t.l!=null&&(c.loser=t.l),t.w!=null&&i&&o!=null&&s!=null){let e=i.get(a)??[],t=e.find(e=>e.roster_id===o),n=e.find(e=>e.roster_id===s);t&&(c.score1=t.points),n&&(c.score2=n.points)}return c})}function cp(e,t,n,r,i){let a=new Set;for(let e of t)e.r===1&&(e.t1!=null&&a.add(e.t1),e.t2!=null&&a.add(e.t2));let o=[],s=new Set,c=t.filter(e=>e.r===2).sort((e,t)=>e.m-t.m);for(let t of c){let c=t.t1;c==null||a.has(c)||s.has(c)||i.size>0&&!i.has(c)&&!r.has(c)||(s.add(c),o.push({bracket:e,rosterId:c,seed:r.get(c)?.rank??null,week:n}))}return o}function lp({winnersBracket:e,losersBracket:t,standings:n,teams:r,playoffWeekStart:i,matchupsByWeek:a}){let o=new Map(n.map(e=>[e.rosterId,e]));return{playoffWeekStart:i,games:[...sp(`winners`,e,i,o,a),...sp(`losers`,t,i,o,a)],byes:[...cp(`winners`,e,i,o,r),...cp(`losers`,t,i,o,r)]}}function up(e,t){if(e.bracket!==`winners`)return null;let n=t.find(t=>t.bracket===`winners`&&(t.t1From?.w===e.match||t.t2From?.w===e.match));if(!n)return null;let r=n.t2From?.w===e.match?n.t1:n.t2;return r==null?null:{rosterId:r,week:n.week}}function dp(e,t){let n=t.get(e);return V(e,n?.displayName??``,n?.userId)}function fp(e,t,n,r){let i=t.get(e),a=n.find(t=>t.rosterId===e),o=dp(e,t),s=i?.teamName??`Team ${e}`,c=a?cc(a):``;return`${r&&a?`#${a.rank} `:``}${o} (${s}) ${c}`.replace(/\s+/g,` `).trim()}function pp(e){return e.t1==null||e.t2==null?null:e.bracket!==`winners`||e.seed1==null||e.seed2==null||e.seed1<=e.seed2?[e.t1,e.t2]:[e.t2,e.t1]}function mp(e,t){if(e.winner!=null){if(t===e.t1)return e.score1;if(t===e.t2)return e.score2}}function hp({rosterId:e,teams:t,standings:n,showSeed:r}){let i=t.get(e);return(0,B.jsxs)(`li`,{className:`flex items-center gap-3 rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-4 py-3`,children:[(0,B.jsx)(af,{team:i,size:`sm`}),(0,B.jsxs)(`p`,{className:`min-w-0 text-sm font-medium leading-snug`,children:[`Bye: `,fp(e,t,n,r)]})]})}function gp({game:e,picture:t,teams:n,standings:r,showSeed:i,showNext:a}){let o=pp(e);if(!o)return null;let[s,c]=o,l=n.get(s),u=n.get(c),d=a?up(e,t.games):null,f=d?dp(d.rosterId,n):``,p=d?r.find(e=>e.rosterId===d.rosterId):void 0,m=p?`#${p.rank} `:``,h=mp(e,s),g=mp(e,c),_=e.winner==null?null:dp(e.winner,n);return(0,B.jsxs)(`li`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-4 py-3`,children:[(0,B.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,B.jsx)(af,{team:l,size:`sm`}),(0,B.jsxs)(`p`,{className:`min-w-0 text-sm font-medium leading-snug`,children:[fp(s,n,r,i),h==null?null:(0,B.jsx)(`span`,{className:`ml-2 tabular-nums text-[var(--gwb-accent)]`,children:h.toFixed(2)})]})]}),(0,B.jsx)(`p`,{className:`my-2 text-center text-[10px] font-semibold uppercase tracking-widest text-[var(--gwb-muted)]`,children:`vs`}),(0,B.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,B.jsx)(af,{team:u,size:`sm`}),(0,B.jsxs)(`p`,{className:`min-w-0 text-sm font-medium leading-snug`,children:[fp(c,n,r,i),g==null?null:(0,B.jsx)(`span`,{className:`ml-2 tabular-nums text-[var(--gwb-accent)]`,children:g.toFixed(2)})]})]}),_&&(0,B.jsxs)(`p`,{className:`mt-2 text-xs text-[var(--gwb-text)]`,children:[`Winner: `,_]}),d&&(0,B.jsxs)(`p`,{className:`mt-2 text-xs text-[var(--gwb-muted)]`,children:[`winner plays `,m,f,` in Week `,d.week]})]})}function _p({id:e,heading:t,games:n,byes:r,picture:i,teams:a,standings:o,showSeed:s,showNext:c}){return(0,B.jsxs)(`section`,{"aria-labelledby":e,"data-bracket":e,children:[(0,B.jsx)(`h4`,{id:e,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:t}),(0,B.jsxs)(`ul`,{className:`space-y-3`,children:[r.map(t=>(0,B.jsx)(hp,{rosterId:t.rosterId,teams:a,standings:o,showSeed:s},`${e}-bye-${t.rosterId}`)),n.map(t=>(0,B.jsx)(gp,{game:t,picture:i,teams:a,standings:o,showSeed:s,showNext:c},`${e}-m${t.match}`))]})]})}function vp({picture:e,teams:t,standings:n}){let r=e.playoffWeekStart,i=Math.max(1,r-1),a=e.games.filter(e=>e.bracket===`winners`&&e.round===1),o=e.games.filter(e=>e.bracket===`losers`&&e.round===1),s=e.byes.filter(e=>e.bracket===`winners`),c=e.byes.filter(e=>e.bracket===`losers`);return(0,B.jsxs)(`div`,{className:`mt-8 space-y-6`,id:`playoff-picture-panel`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`h3`,{className:`text-base font-semibold`,children:`Playoff picture`}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[`Seeds locked after Week `,i]})]}),(0,B.jsx)(_p,{id:`winners-bracket`,heading:`Winners bracket - Week ${r}`,games:a,byes:s,picture:e,teams:t,standings:n,showSeed:!0,showNext:!0}),(0,B.jsx)(_p,{id:`consolation-bracket`,heading:`Consolation bracket - Week ${r}`,games:o,byes:c,picture:e,teams:t,standings:n,showSeed:!1,showNext:!1}),(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:`Consolation winner picks a 7-12 draft slot; last place in the consolation bracket is Sacko.`})]})}var yp=`40% all-play record, 25% actual record, 20% points per game, 15% last-3-weeks scoring. Updated after each week is final.`;function bp(e,t){return`Rank after Week ${t} vs Week ${e} (▲ moved up)`}function xp(e,t,n){let r=e+t+n;return r<=0?0:(e+n*.5)/r}function Sp(e,t,n){return n<=t?1:(e-t)/(n-t)}function Cp(e,t,n,r){let i=0,a=0;for(let o=n;o<=r;o++){let n=t.get(o)?.find(t=>t.roster_id===e);n&&(i+=n.points,a+=1)}return a>0?i/a:0}function wp(e,t,n){if(n<=0||e.length===0)return[];let r=au(t,n),i=Math.max(1,n-2),a=e.map(e=>{let a=e.wins+e.losses+e.ties,o=r.get(e.rosterId)??{wins:0,losses:0,ties:0},s=a>0?e.pointsFor/a:0,c=Cp(e.rosterId,t,i,n);return{rosterId:e.rosterId,displayName:e.displayName,teamName:e.teamName,wins:e.wins,losses:e.losses,ties:e.ties,pointsFor:e.pointsFor,allPlayPct:xp(o.wins,o.losses,o.ties),allPlayLabel:ou(o),winPct:xp(e.wins,e.losses,e.ties),ppg:s,last3Ppg:c}}),o=a.map(e=>e.ppg),s=a.map(e=>e.last3Ppg),c=Math.min(...o),l=Math.max(...o),u=Math.min(...s),d=Math.max(...s),f=a.map(e=>{let t=.4*e.allPlayPct+.25*e.winPct+.2*Sp(e.ppg,c,l)+.15*Sp(e.last3Ppg,u,d);return{...e,score:t*100}});return f.sort((e,t)=>t.score===e.score?t.pointsFor-e.pointsFor:t.score-e.score),f.map((e,t)=>({rosterId:e.rosterId,displayName:e.displayName,teamName:e.teamName,rank:t+1,prevRank:null,movement:null,score:e.score,wins:e.wins,losses:e.losses,ties:e.ties,allPlayPct:e.allPlayPct,allPlayLabel:e.allPlayLabel,winPct:e.winPct,ppg:e.ppg,last3Ppg:e.last3Ppg,pointsFor:e.pointsFor}))}function Tp(e,t){let n=new Map(t.map(e=>[e.rosterId,e.rank]));return e.map(e=>{let t=n.get(e.rosterId)??null,r=t==null?null:t-e.rank;return{...e,prevRank:t,movement:r}})}function Ep({matchupsByWeek:e,teams:t,throughWeek:n}){let r=wp(oc(e,t,n),e,n);return n<=1?r:Tp(r,wp(oc(e,t,n-1),e,n-1))}function Dp(e){return e==null?`—`:e>0?`▲${e}`:e<0?`▼${Math.abs(e)}`:`—`}function Op({rows:e,teams:t,throughWeek:n}){let r=n>1?n-1:null,i=r==null?null:bp(r,n);return(0,B.jsxs)(`div`,{className:`space-y-2`,id:`power-rankings-panel`,children:[(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:yp}),i&&(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:i}),(0,B.jsx)(`ul`,{className:`overflow-hidden rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)]`,role:`list`,children:e.map((e,i)=>{let a=t.get(e.rosterId),o=V(e.rosterId,e.displayName,a?.userId),s=r==null?`No prior week`:bp(r,n),c=e.ties>0?`${e.wins}-${e.losses}-${e.ties}`:`${e.wins}-${e.losses}`;return(0,B.jsx)(`li`,{className:`border-t border-[var(--gwb-border)] px-3 py-2.5 first:border-t-0 sm:px-4 sm:py-3 ${i%2==1?`bg-[#0d1319]/60`:``}`,children:(0,B.jsxs)(`div`,{className:`flex items-start gap-2.5 sm:items-center sm:gap-3`,children:[(0,B.jsx)(`span`,{className:`w-6 shrink-0 text-center text-sm font-bold tabular-nums text-[var(--gwb-muted)]`,"aria-hidden":!0,children:e.rank}),(0,B.jsx)(af,{team:a,size:`sm`}),(0,B.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,B.jsx)(`p`,{className:`font-medium leading-tight`,children:o}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[c,` · `,e.score.toFixed(1),` score`]}),(0,B.jsxs)(`p`,{className:`mt-1 text-[11px] leading-snug text-[var(--gwb-muted)] sm:text-xs`,children:[`All-play `,e.allPlayLabel,` (`,(e.allPlayPct*100).toFixed(0),`%) · Win `,(e.winPct*100).toFixed(0),`% · PPG `,e.ppg.toFixed(2),` · L3 `,e.last3Ppg.toFixed(2)]})]}),(0,B.jsx)(`span`,{className:`shrink-0 text-xs font-semibold tabular-nums ${e.movement!=null&&e.movement>0?`text-emerald-400/90`:e.movement!=null&&e.movement<0?`text-rose-400/80`:`text-[var(--gwb-muted)]`}`,title:s,"aria-label":s,children:Dp(e.movement)})]})},e.rosterId)})}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Through Week `,n,` (completed weeks only).`]})]})}var kp={meta:{allTimeThrough:`2025 season (regular season; Sleeper)`,source:`Verified league archive (Gmail/Drive); Sleeper 2019+ for live seasons`},champions:[{season:`2012`,champion:`danny`,championRecord:`9-4`,championSeed:`1st`,runnerUp:`juan`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`193.5 - 138.1`},{season:`2013`,champion:`eric`,championRecord:`8-5`,championSeed:`3rd`,runnerUp:`danny`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`169.9 - 115.5`},{season:`2014`,champion:`mauricio`,championRecord:`9-4`,championSeed:`3rd`,runnerUp:`danny`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`150.6 - 122.6`},{season:`2015`,champion:`jesus`,championRecord:`7-6`,championSeed:`6th`,runnerUp:`steven`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`190.7 - 75.10`},{season:`2016`,champion:`narking`,championRecord:`9-4`,championSeed:`1st`,runnerUp:`kayser`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`150.1 - 140.8`},{season:`2017`,champion:`marcos`,championRecord:`11-2`,championSeed:`1st`,runnerUp:`kayser`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`117.2 - 106.8`},{season:`2018`,champion:`narking`,championRecord:`10-3`,championSeed:`1st`,runnerUp:`matt`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`164.3 - 154.10`},{season:`2019`,champion:`narking`,championRecord:`8-5`,championSeed:`3rd`,runnerUp:`matt`,runnerUpRecord:`10-3`,runnerUpSeed:`1st`,finalScore:`135.25 - 132.52`},{season:`2020`,champion:`danny`,championRecord:`9-4`,championSeed:`2nd`,runnerUp:`matt`,runnerUpRecord:`8-5`,runnerUpSeed:`5th`,finalScore:`115.95 - 114.73`},{season:`2021`,champion:`manny`,championRecord:`11-3`,championSeed:`1st`,runnerUp:`matt`,runnerUpRecord:`8-6`,runnerUpSeed:`3rd`,finalScore:`128.27 - 112.44`},{season:`2022`,champion:`steven`,championRecord:`10-4`,championSeed:`2nd`,runnerUp:`danny`,runnerUpRecord:`11-3`,runnerUpSeed:`1st`,finalScore:`124.46 - 113.28`},{season:`2023`,champion:`eric`,championRecord:`7-7`,championSeed:`6th`,runnerUp:`marcos`,runnerUpRecord:`7-7`,runnerUpSeed:`5th`,finalScore:`136.72 - 135.71`,scoreConflictNote:`WhatsApp dispute: corrected scores 137.72–136.71; champion unchanged`},{season:`2024`,champion:`narking`,championRecord:`9-5`,championSeed:`2nd`,runnerUp:`danny`,runnerUpRecord:null,runnerUpSeed:`4th`,finalScore:`150.50 - 134.27`},{season:`2025`,champion:`hady`,championRecord:`7-7`,championSeed:`6th`,runnerUp:`steven`,runnerUpRecord:`10-4`,runnerUpSeed:`1st`,finalScore:`177.10 - 86.47`}],members:{narking:{displayName:`Narking`,userId:`427945970563559424`,joined:2012,currentMember:!0,titleYears:[2016,2018,2019,2024],playoffYears:[2012,2016,2018,2019,2020,2022,2023,2024,2025],finalsWins:4,finalsLosses:0,allTimeRecord:{wins:88,losses:89}},eric:{displayName:`Eric`,userId:`420639669546385408`,joined:2012,currentMember:!0,titleYears:[2013,2023],playoffYears:[2012,2013,2016,2017,2018,2020,2023,2025],finalsWins:2,finalsLosses:0,allTimeRecord:{wins:91,losses:86}},mauricio:{displayName:`Mauricio`,archiveName:`Moe`,userId:`429321092230815744`,joined:2012,currentMember:!0,titleYears:[2014],playoffYears:[2012,2014,2018,2019,2021],finalsWins:1,finalsLosses:0,allTimeRecord:{wins:78,losses:99}},danny:{displayName:`Danny`,userId:`401754707162333184`,joined:2012,currentMember:!0,titleYears:[2012,2020],playoffYears:[2012,2013,2014,2018,2020,2022,2023,2024,2025],finalsWins:2,finalsLosses:4,allTimeRecord:{wins:103,losses:74}},marcos:{displayName:`Marcos`,userId:null,joined:2012,currentMember:!1,formerMember:!0,titleYears:[2017],playoffYears:[2012,2014,2015,2017,2021,2023],finalsWins:1,finalsLosses:1,allTimeRecord:{wins:82,losses:77}},jesus:{displayName:`Crooke`,archiveName:`Jesus`,userId:`427930731889565696`,joined:2013,currentMember:!0,titleYears:[2015],playoffYears:[2013,2015,2017,2021,2024,2025],finalsWins:1,finalsLosses:0,allTimeRecord:{wins:78,losses:86}},matt:{displayName:`Matt`,userId:`427906596501213184`,joined:2013,currentMember:!0,titleYears:[],playoffYears:[2013,2014,2015,2018,2019,2020,2021,2023,2024],finalsWins:0,finalsLosses:4,allTimeRecord:{wins:98,losses:66}},frankie:{displayName:`Frankie`,userId:`475847480039174144`,joined:2013,currentMember:!0,titleYears:[],playoffYears:[2014,2017,2019,2022],finalsWins:0,finalsLosses:0,allTimeRecord:{wins:72,losses:92}},manny:{displayName:`Manny`,userId:`475828957426479104`,joined:2014,currentMember:!0,titleYears:[2021],playoffYears:[2015,2016,2021,2022,2024],finalsWins:1,finalsLosses:0,allTimeRecord:{wins:74,losses:77}},kayser:{displayName:`Kayser`,userId:`475769424679268352`,joined:2014,currentMember:!0,titleYears:[],playoffYears:[2014,2016,2017,2019,2022],finalsWins:0,finalsLosses:2,allTimeRecord:{wins:68,losses:83}},steven:{displayName:`Steven`,userId:`475825464573685760`,joined:2014,currentMember:!0,titleYears:[2022],playoffYears:[2015,2016,2017,2019,2020,2022,2023,2025],finalsWins:1,finalsLosses:2,allTimeRecord:{wins:87,losses:64}},jamil:{displayName:`Jamil`,userId:`427903132685574144`,joined:2017,currentMember:!0,titleYears:[],playoffYears:[2018,2020,2021,2024],finalsWins:0,finalsLosses:0,allTimeRecord:{wins:53,losses:59}},hady:{displayName:`Hady`,userId:`429316063394541568`,joined:2024,currentMember:!0,titleYears:[2025],playoffYears:[2025],finalsWins:1,finalsLosses:0,allTimeRecord:{wins:12,losses:16}},juan:{displayName:`Juan`,userId:null,joined:null,currentMember:!1,formerMember:!0,titleYears:[],playoffYears:[],finalsWins:0,finalsLosses:1,allTimeRecord:null}}},Ap=kp.champions;kp.members;var jp=new Map;for(let[e,t]of Object.entries(kp.members))t.userId&&jp.set(t.userId,e);function Mp(e){return jp.get(e)??null}function Np(e){let t=Mp(e);return t?kp.members[t]??null:null}function Pp(e){let t=kp.members[e];return t?t.wallDisplayName??t.displayName:e}function Fp(e){let t=kp.members[e];return!!t?.formerMember||t!=null&&!t.currentMember&&t.userId==null}function Ip(e){if(!e)return null;let t=e.match(/^(\d+)-(\d+)$/);return t?{wins:Number(t[1]),losses:Number(t[2])}:null}function Lp(e){if(!e)return null;let t=e.match(/^(\d+)/);return t?Number(t[1]):null}function Rp(e,t){let n=kp.champions.find(e=>e.season===String(t));return n?.champion===e?`Champion`:n?.runnerUp===e?`Runner-up`:kp.members[e]?.playoffYears.includes(t)?`Playoffs`:`Missed playoffs`}function zp(e){return Pp(e)}function Bp(e){if(!kp.members[e])return[];let t=[];for(let n=2012;n<=2018;n++){let r=String(n),i=kp.champions.find(e=>e.season===r),a=null,o=null,s=null;if(i?.champion===e){let e=Ip(i.championRecord);e&&(a=e.wins,o=e.losses),s=Lp(i.championSeed)}else if(i?.runnerUp===e){let e=Ip(i.runnerUpRecord);e&&(a=e.wins,o=e.losses),s=Lp(i.runnerUpSeed)}let c=Rp(e,n);t.push({season:r,source:`archive`,wins:a,losses:o,ties:0,regularSeasonRank:s,playoffResult:c,leagueName:`GWB (archive)`,championDisplayName:i?zp(i.champion):`unknown`,runnerUpDisplayName:i?.runnerUp?zp(i.runnerUp):null,finalScore:i?.finalScore??null})}return t.sort((e,t)=>Number(t.season)-Number(e.season)),t}function Vp(){let e=[];for(let[t,n]of Object.entries(kp.members)){let r=n.titleYears??[];(r.length||t!==`juan`)&&(r.length||n.currentMember||n.formerMember)&&r.length&&e.push({key:t,displayName:Pp(t),titles:r.length,titleYears:[...r].sort((e,t)=>e-t),formerMember:Fp(t)})}return e.sort((e,t)=>t.titles-e.titles||e.displayName.localeCompare(t.displayName)),e}function Hp(e){let t=Mp(e);return t?kp.members[t]?.titleYears.length??0:0}function Up(e){let t=Mp(e);if(!t)return 0;let n=0;for(let e of kp.champions)(e.champion===t||e.runnerUp===t)&&n++;return n}function Wp(e,t){let n=Mp(e);if(!n)return 0;let r=kp.members[n],i=new Set(r?.playoffYears??[]);for(let e of t){let t=Number(e.season);t>=2019&&e.playoffResult&&e.playoffResult!==`Missed playoffs`?i.add(t):t>=2019&&e.playoffResult===`Missed playoffs`&&i.delete(t)}return i.size}function Gp(e,t,n){let r={Champion:1,"Runner-up":2,"3rd place":3,"4th place":4,"5th place":5,"6th place":6,Playoffs:7,"Semifinal exit":7,"Quarterfinal exit":8,"Playoff exit":9,"Missed playoffs":10},i=99,a=`—`,o=e=>{if(!e)return;let t=r[e]??99;t<i&&(i=t,a=e)};for(let e of n)o(e.playoffResult);for(let e of t)o(e.playoffResult);return a}function Kp(e,t){let n=Mp(e),r=n?Bp(n):[],i=[];for(let e of r)i.push({kind:`archive`,row:e});for(let e of t)i.push({kind:`sleeper`,row:e});return i.sort((e,t)=>{let n=(e.kind,e.row.season),r=(t.kind,t.row.season);return Number(r)-Number(n)}),i}function qp(e,t){if(!e.allTimeRecord)return{wins:0,losses:0};let n=e.allTimeRecord.wins,r=e.allTimeRecord.losses;for(let e of t){let t=Number(e.season);t>=2019&&t<=2025&&(n-=e.wins,r-=e.losses)}return{wins:Math.max(0,n),losses:Math.max(0,r)}}function Jp(e,t,n){let r=Np(e),i=0,a=0,o=0;if(r?.allTimeRecord){let e=qp(r,t);i=e.wins,a=e.losses;for(let e of t)Number(e.season)>=2019&&(i+=e.wins,a+=e.losses,o+=e.ties)}else for(let e of t)i+=e.wins,a+=e.losses,o+=e.ties;n&&(i+=n.wins,a+=n.losses,o+=n.ties);let s=o?`-${o}`:``;return`${i}-${a}${s}`}function Yp(e){let t=[];return e.regularSeasonRank&&t.push(`#${e.regularSeasonRank} reg`),e.wins!=null&&e.losses!=null&&t.push(`${e.wins}-${e.losses}`),t.push(e.playoffResult),e.finalScore&&(e.playoffResult===`Champion`||e.playoffResult===`Runner-up`)&&t.push(`Final ${e.finalScore}`),t.join(` · `)}function Xp(e){return Ap.map(t=>{let n={...t};if(Number(n.season)<2019)return n;let r=e.find(e=>e.season===n.season&&e.status===`complete`);if(!r?.championUserId)return n;let i=Mp(r.championUserId);return i&&(n.champion=i),n})}function Zp({keyName:e}){let t=Fp(e);return(0,B.jsxs)(`span`,{className:`inline-flex flex-wrap items-center gap-1`,children:[(0,B.jsx)(`span`,{children:Pp(e)}),t&&(0,B.jsx)(`span`,{className:`rounded bg-[var(--gwb-border)] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`former member`})]})}function Qp({row:e}){return(0,B.jsxs)(`li`,{className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2 text-sm`,children:[(0,B.jsx)(`p`,{className:`font-['Bebas_Neue'] text-lg tracking-wide text-[var(--gwb-accent)]`,children:e.season}),(0,B.jsxs)(`p`,{className:`mt-0.5`,children:[(0,B.jsx)(`span`,{className:`text-[var(--gwb-muted)]`,children:`Champion: `}),(0,B.jsx)(Zp,{keyName:String(e.champion)}),e.championRecord&&(0,B.jsxs)(`span`,{className:`text-[var(--gwb-muted)]`,children:[` (`,e.championRecord,e.championSeed?`, ${e.championSeed} seed`:``,`)`]})]}),(0,B.jsxs)(`p`,{className:`mt-0.5`,children:[(0,B.jsx)(`span`,{className:`text-[var(--gwb-muted)]`,children:`Runner-up: `}),(0,B.jsx)(Zp,{keyName:String(e.runnerUp)}),e.runnerUpRecord&&(0,B.jsxs)(`span`,{className:`text-[var(--gwb-muted)]`,children:[` (`,e.runnerUpRecord,e.runnerUpSeed?`, ${e.runnerUpSeed} seed`:``,`)`]})]}),e.finalScore&&(0,B.jsxs)(`p`,{className:`mt-0.5 text-xs text-[var(--gwb-muted)]`,children:[`Final: `,e.finalScore]}),!e.finalScore&&(0,B.jsx)(`p`,{className:`mt-0.5 text-xs text-[var(--gwb-muted)]`,children:`Final score: unknown`})]})}function $p({leagueSeasonSummaries:e}){let t=Xp(e),n=Vp();return(0,B.jsxs)(`section`,{id:`champions-wall`,className:`rounded-xl border border-[var(--gwb-border)] bg-gradient-to-br from-[#0d1319] to-[var(--gwb-surface)] p-4`,"aria-labelledby":`champions-wall-heading`,children:[(0,B.jsx)(`h3`,{id:`champions-wall-heading`,className:`font-['Bebas_Neue'] text-2xl tracking-wide text-[var(--gwb-accent)]`,children:`Champions Wall`}),(0,B.jsx)(`p`,{className:`mb-4 text-sm text-[var(--gwb-muted)]`,children:`GWB titles 2012–2025 from the verified archive; 2019+ seasons also tie to Sleeper.`}),(0,B.jsxs)(`div`,{className:`mb-5`,children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Titles leaderboard`}),(0,B.jsx)(`ul`,{className:`mt-2 space-y-1 text-sm`,role:`list`,children:n.map(e=>(0,B.jsxs)(`li`,{className:`flex flex-wrap items-baseline gap-2`,children:[(0,B.jsxs)(`span`,{className:`font-medium`,children:[e.displayName,e.formerMember&&(0,B.jsx)(`span`,{className:`ml-1 text-[9px] font-semibold uppercase text-[var(--gwb-muted)]`,children:`former member`})]}),(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:e.titles}),(0,B.jsxs)(`span`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`(`,e.titleYears.join(`, `),`)`]})]},e.key))})]}),(0,B.jsx)(`ul`,{className:`grid gap-2 sm:grid-cols-2`,role:`list`,children:t.map(e=>(0,B.jsx)(Qp,{row:e},e.season))})]})}function em(e,t){let n=e.metadata?.record?.trim();if(n){let e=n.slice(0,t),r=0,i=0,a=0;for(let t of e)t===`W`?r++:t===`L`?i++:t===`T`&&a++;return{wins:r,losses:i,ties:a}}return{wins:e.settings.wins??0,losses:e.settings.losses??0,ties:e.settings.ties??0}}function tm(e,t){if(e.status!==`complete`)return null;let n=e.metadata?.latest_league_winner_roster_id;if(n){let e=Number(n);if(!Number.isNaN(e)&&e>0)return e}if(!t?.length)return null;let r=t.find(e=>e.p===1);if(r?.w)return r.w;let i=Math.max(...t.map(e=>e.r)),a=t.filter(e=>e.r===i&&e.w);return a.length===1&&a[0].w?a[0].w:null}function nm(e,t,n,r,i,a){if(!a)return``;if(r>n)return`Missed playoffs`;if(i===e)return`Champion`;if(!t?.length)return`Playoffs (bracket unavailable)`;let o=t.find(e=>e.p===1);if(o){if(o.w===e)return`Champion`;if(o.t1===e||o.t2===e)return`Runner-up`}let s=t.find(e=>e.p===3);if(s){if(s.w===e)return`3rd place`;if(s.t1===e||s.t2===e)return`4th place`}let c=t.find(e=>e.p===5);if(c){if(c.w===e)return`5th place`;if(c.t1===e||c.t2===e)return`6th place`}let l=t.filter(t=>t.t1===e||t.t2===e);if(!l.length)return`Missed playoffs`;let u=l.filter(t=>t.w&&t.w!==e);if(u.length){let e=u.reduce((e,t)=>e.r>=t.r?e:t);return e.r>=3?`Semifinal exit`:e.r===2?`Quarterfinal exit`:`Playoff exit`}return`Playoffs`}function rm(e){let{league:t,rosters:n,teams:r}=e,i=dc(t.settings.playoff_week_start??15),a=t.settings.playoff_teams??6,o=t.status===`complete`,s=tm(t,e.winnersBracket),c=ac(n.map(e=>{let t=r.get(e.roster_id),n=em(e,i);return{rosterId:e.roster_id,teamName:t?.teamName??`Team ${e.roster_id}`,displayName:t?.displayName??``,wins:n.wins,losses:n.losses,ties:n.ties,pointsFor:tc(e.settings),pointsAgainst:nc(e.settings),streak:``}})),l=new Map(c.map(e=>[e.rosterId,e.rank])),u=``,d=o?`unavailable`:``;if(o&&s!=null){let e=r.get(s);u=e?.userId??``,d=e?Vo(e.userId,e.displayName):`unavailable`}let f=new Map,p=new Map;for(let i of n){let n=r.get(i.roster_id);if(!n?.userId)continue;let c=l.get(i.roster_id)??0,m={season:t.season,leagueId:t.league_id,leagueName:t.name,rosterId:i.roster_id,userId:n.userId,displayName:Vo(n.userId,n.displayName),wins:i.settings.wins??0,losses:i.settings.losses??0,ties:i.settings.ties??0,pointsFor:tc(i.settings),regularSeasonRank:c,playoffResult:nm(i.roster_id,e.winnersBracket,a,c,s,o),championUserId:u,championDisplayName:d,roster:i,rosterPositions:t.roster_positions??[],unavailable:!1};f.set(n.userId,m),p.set(i.roster_id,m)}return{season:t.season,leagueId:t.league_id,leagueName:t.name,status:t.status,championRosterId:s,championUserId:u,championDisplayName:d,byUserId:f,byRosterId:p,unavailable:!1}}function im(e){let t=[];for(let n of e){let e=rm(n);e&&t.push(e)}return t.sort((e,t)=>Number(t.season)-Number(e.season)),t}function am(e,t){if(!t)return`${e} · in progress`;let n=t.ties?`-${t.ties}`:``;return`${e} · in progress · #${t.rank} · ${t.wins}-${t.losses}${n} · ${t.pointsFor.toFixed(1)} PF`}function om(e){if(!e.playoffResult){let t=cc({rank:e.regularSeasonRank,rosterId:e.rosterId,teamName:``,displayName:e.displayName,wins:e.wins,losses:e.losses,ties:e.ties,pointsFor:e.pointsFor,pointsAgainst:0,streak:``});return`#${e.regularSeasonRank} reg · ${t} · ${e.pointsFor.toFixed(1)} PF`}let t=cc({rank:e.regularSeasonRank,rosterId:e.rosterId,teamName:``,displayName:e.displayName,wins:e.wins,losses:e.losses,ties:e.ties,pointsFor:e.pointsFor,pointsAgainst:0,streak:``});return`#${e.regularSeasonRank} reg · ${t} · ${e.pointsFor.toFixed(1)} PF · ${e.playoffResult}`}function sm(e,t){let n=[];for(let r of e){if(r.status!==`complete`)continue;let e=r.byUserId.get(t);e&&n.push(e)}return n.sort((e,t)=>Number(t.season)-Number(e.season)),n}function cm(e,t,n){let r=[];for(let i of e){if(n&&i.season===n||i.status!==`complete`)continue;let e=i.byUserId.get(t);e&&r.push(e)}return r}var lm={2019:{23:`DAL`,24:`ATL`,49:`SF`,58:`CAR`,96:`GB`,167:`NE`,184:`WAS`,223:`ARI`,289:`NO`,331:`LAC`,333:`MIA`,344:`NE`,367:`NO`,538:`SF`,616:`GB`,642:`NYG`,788:`TEN`,899:`MIN`,928:`DAL`,943:`MIN`,947:`ATL`,956:`BAL`,1049:`TEN`,1067:`DET`,1071:`NE`,1110:`IND`,1144:`BUF`,1149:`PHI`,1166:`MIN`,1234:`SEA`,1264:`BAL`,1287:`DAL`,1339:`PHI`,1352:`LAR`,1408:`NYJ`,1425:`NYJ`,1426:`HOU`,1466:`KC`,1476:`NO`,1479:`LAC`,1502:`WAS`,1689:`MIN`,1706:`IND`,1825:`CLE`,1833:`KC`,1848:`NE`,1945:`PIT`,1992:`CHI`,2078:`CLE`,2133:`GB`,2168:`ATL`,2197:`LAR`,2216:`TB`,2257:`HOU`,2306:`TB`,2309:`DAL`,2315:`LAR`,2319:`MIA`,2320:`LAC`,2331:`TB`,2334:`NE`,2374:`SEA`,2382:`HOU`,2449:`MIN`,2505:`OAK`,2671:`JAX`,2747:`SEA`,2749:`SF`,3157:`HOU`,3161:`PHI`,3163:`LAR`,3164:`DAL`,3198:`TEN`,3199:`NO`,3202:`ATL`,3214:`LAC`,3225:`CIN`,3242:`ARI`,3271:`LAR`,3294:`DAL`,3300:`OAK`,3306:`PHI`,3321:`KC`,3423:`NYJ`,3594:`TB`,3678:`NO`,3969:`JAX`,4017:`HOU`,4018:`CIN`,4029:`MIN`,4034:`CAR`,4035:`NO`,4039:`LAR`,4040:`PIT`,4046:`KC`,4066:`NYG`,4068:`LAC`,4082:`CAR`,4098:`CLE`,4131:`DET`,4137:`PIT`,4146:`JAX`,4149:`GB`,4152:`IND`,4157:`CHI`,4187:`ATL`,4199:`GB`,4217:`SF`,4227:`KC`,4233:`ARI`,4273:`SEA`,4319:`IND`,4421:`SEA`,4455:`SF`,4663:`LAC`,4866:`NYG`,4881:`BAL`,4892:`CLE`,4943:`NYJ`,4950:`ARI`,4951:`JAX`,4962:`NE`,4981:`ATL`,4983:`CAR`,4988:`CLE`,4993:`MIA`,4995:`CAR`,5012:`BAL`,5013:`CHI`,5022:`PHI`,5038:`DAL`,5045:`DEN`,5046:`DEN`,5052:`TB`,5068:`DET`,5107:`PIT`,5112:`DET`,5122:`PHI`,5170:`DEN`,5209:`MIN`,5347:`IND`,5844:`DET`,5846:`SEA`,5848:`BAL`,5849:`ARI`,5850:`OAK`,5857:`DEN`,5859:`TEN`,5870:`NYG`,5872:`SF`,5892:`CHI`,5917:`KC`,5927:`WAS`,5967:`DAL`,5980:`MIA`,5987:`MIN`,6083:`TB`,6130:`BUF`,6149:`NYG`,6151:`PHI`,6219:`CLE`,6311:`MIA`,6744:`PHI`,BAL:`BAL`,BUF:`BUF`,CAR:`CAR`,CHI:`CHI`,CLE:`CLE`,DEN:`DEN`,MIN:`MIN`,NE:`NE`,NO:`NO`,NYG:`NYG`,NYJ:`NYJ`,PHI:`PHI`,PIT:`PIT`,SEA:`SEA`,SF:`SF`,TEN:`TEN`},2020:{17:`DET`,96:`GB`,138:`PIT`,167:`TB`,184:`DET`,289:`NO`,331:`IND`,367:`NO`,503:`NYG`,515:`TB`,536:`TB`,538:`NO`,616:`CHI`,943:`MIN`,956:`BAL`,1049:`TEN`,1067:`DET`,1110:`IND`,1144:`BUF`,1166:`MIN`,1234:`SEA`,1264:`BAL`,1339:`PHI`,1348:`WAS`,1352:`LAR`,1386:`CIN`,1408:`KC`,1426:`ARI`,1466:`KC`,1476:`NO`,1479:`LAC`,1689:`MIN`,1825:`CLE`,1911:`BAL`,1992:`CHI`,2028:`LV`,2118:`PIT`,2133:`GB`,2152:`CAR`,2197:`HOU`,2216:`TB`,2251:`WAS`,2257:`SEA`,2309:`DAL`,2315:`ATL`,2320:`DEN`,2325:`LV`,2374:`SEA`,2382:`HOU`,2391:`HOU`,2410:`NYJ`,2431:`CAR`,2449:`BUF`,2505:`LV`,2588:`LAR`,2747:`SEA`,2749:`SF`,3163:`LAR`,3164:`DAL`,3198:`TEN`,3202:`CLE`,3214:`LAC`,3225:`CIN`,3242:`ARI`,3321:`KC`,3423:`CAR`,3664:`WAS`,3895:`CLE`,3969:`TB`,4017:`HOU`,4029:`MIN`,4034:`CAR`,4035:`NO`,4036:`TEN`,4037:`TB`,4039:`LAR`,4040:`PIT`,4046:`KC`,4066:`NYG`,4068:`LAC`,4082:`CAR`,4098:`CLE`,4137:`PIT`,4150:`NYG`,4175:`HOU`,4199:`GB`,4217:`SF`,4273:`SEA`,4381:`NO`,4454:`SF`,4602:`GB`,4622:`JAX`,4663:`LAC`,4666:`ATL`,4881:`BAL`,4892:`CLE`,4950:`ARI`,4973:`ATL`,4981:`ATL`,4983:`CAR`,4984:`BUF`,4988:`CLE`,4993:`MIA`,5e3:`ARI`,5004:`ATL`,5007:`HOU`,5012:`BAL`,5022:`PHI`,5026:`NO`,5052:`TB`,5095:`LV`,5110:`ATL`,5119:`MIA`,5185:`GB`,5248:`BAL`,5284:`SF`,5347:`IND`,5844:`DET`,5846:`SEA`,5848:`BAL`,5849:`ARI`,5850:`LV`,5857:`DEN`,5859:`TEN`,5890:`NE`,5892:`CHI`,5916:`LAR`,5927:`WAS`,5937:`PIT`,5955:`LV`,5967:`DAL`,5980:`MIA`,6059:`PHI`,6063:`LAC`,6083:`LAR`,6126:`MIN`,6130:`BUF`,6149:`NYG`,6151:`PHI`,6156:`PIT`,6528:`CAR`,6786:`DAL`,6790:`DET`,6794:`MIN`,6797:`LAC`,6801:`CIN`,6803:`SF`,6806:`BAL`,6813:`IND`,6819:`IND`,6820:`KC`,6826:`CHI`,6845:`BUF`,6886:`PIT`,6904:`PHI`,6909:`MIA`,6918:`MIA`,6943:`BUF`,6945:`WAS`,6955:`JAX`,7042:`BUF`,7062:`IND`,7090:`CHI`,ARI:`ARI`,BAL:`BAL`,BUF:`BUF`,CHI:`CHI`,CLE:`CLE`,GB:`GB`,HOU:`HOU`,IND:`IND`,LAC:`LAC`,LAR:`LAR`,MIA:`MIA`,NE:`NE`,NO:`NO`,PIT:`PIT`,SEA:`SEA`,WAS:`WAS`},2021:{17:`ARI`,59:`GB`,96:`GB`,138:`PIT`,167:`TB`,367:`LAC`,421:`LAR`,515:`TB`,536:`TB`,538:`BUF`,650:`NE`,956:`NO`,1049:`TEN`,1067:`JAX`,1144:`BUF`,1166:`MIN`,1264:`BAL`,1266:`DAL`,1339:`ARI`,1387:`HOU`,1408:`TB`,1466:`KC`,1479:`LAC`,1535:`ATL`,1825:`CLE`,1837:`SF`,1945:`PIT`,2028:`LV`,2133:`GB`,2168:`BAL`,2197:`HOU`,2216:`TB`,2309:`DAL`,2319:`MIA`,2320:`DEN`,2359:`CAR`,2374:`SEA`,2431:`ATL`,2449:`BUF`,2460:`CIN`,2505:`LV`,3161:`IND`,3163:`DET`,3164:`DAL`,3200:`NYG`,3214:`NE`,3271:`LAR`,3294:`DAL`,3306:`PHI`,3321:`KC`,3423:`CAR`,4018:`CIN`,4029:`MIN`,4035:`NO`,4039:`LAR`,4046:`KC`,4068:`LAC`,4089:`SEA`,4098:`CLE`,4111:`TEN`,4137:`ARI`,4147:`CIN`,4171:`DET`,4195:`PHI`,4197:`BUF`,4199:`GB`,4217:`SF`,4381:`NO`,4455:`BUF`,4663:`LAC`,4718:`JAX`,4866:`NYG`,4881:`BAL`,4950:`ARI`,4962:`LAR`,4983:`CAR`,4984:`BUF`,4985:`SEA`,4988:`CLE`,4993:`MIA`,5e3:`ARI`,5001:`DAL`,5012:`BAL`,5022:`PHI`,5038:`DAL`,5045:`DEN`,5046:`HOU`,5052:`TB`,5086:`GB`,5095:`LV`,5110:`ATL`,5122:`PHI`,5131:`LAC`,5133:`MIN`,5185:`GB`,5272:`MIN`,5284:`SF`,5536:`TEN`,5549:`KC`,5846:`SEA`,5848:`BAL`,5849:`ARI`,5850:`LV`,5857:`DEN`,5859:`TEN`,5872:`SF`,5890:`NE`,5892:`CHI`,5906:`BUF`,5916:`LAR`,5927:`WAS`,5937:`PIT`,5947:`NE`,5955:`LV`,5967:`DAL`,5980:`MIA`,6083:`LAR`,6130:`BUF`,6151:`PHI`,6659:`DET`,6768:`MIA`,6770:`CIN`,6783:`DEN`,6786:`DAL`,6790:`DET`,6794:`MIN`,6797:`LAC`,6801:`CIN`,6803:`SF`,6813:`IND`,6819:`IND`,6820:`KC`,6826:`CHI`,6828:`GB`,6853:`LAR`,6885:`TB`,6886:`PIT`,6904:`PHI`,6955:`JAX`,7042:`BUF`,7066:`MIN`,7083:`BAL`,7090:`CHI`,7525:`PHI`,7526:`MIA`,7527:`NE`,7528:`PIT`,7537:`WAS`,7547:`DET`,7553:`ATL`,7561:`SF`,7564:`CIN`,7588:`DEN`,7591:`CHI`,7594:`CAR`,7600:`PIT`,7601:`ARI`,7607:`NYJ`,7610:`SF`,7611:`NE`,7839:`CIN`,ARI:`ARI`,BUF:`BUF`,CHI:`CHI`,CLE:`CLE`,DAL:`DAL`,GB:`GB`,KC:`KC`,LAC:`LAC`,MIN:`MIN`,NE:`NE`,NO:`NO`,PHI:`PHI`,SF:`SF`,TB:`TB`,TEN:`TEN`},2022:{96:`GB`,167:`TB`,503:`NYG`,1166:`MIN`,1264:`BAL`,1373:`SEA`,1426:`ARI`,1466:`KC`,1476:`DEN`,1479:`LAC`,1535:`ATL`,1689:`MIN`,1992:`LAR`,2028:`LV`,2133:`LV`,2161:`KC`,2197:`HOU`,2216:`TB`,2309:`CLE`,2320:`KC`,2325:`NE`,2374:`SEA`,2449:`BUF`,2505:`LV`,2747:`SEA`,2749:`MIA`,3163:`DET`,3164:`DAL`,3198:`TEN`,3202:`TEN`,3225:`CIN`,3269:`HOU`,3271:`LAR`,3286:`BAL`,3294:`DAL`,3321:`MIA`,3969:`TB`,4017:`CLE`,4018:`CIN`,4029:`MIN`,4033:`CLE`,4034:`SF`,4035:`NO`,4036:`NYJ`,4037:`TB`,4039:`LAR`,4040:`KC`,4046:`KC`,4066:`JAX`,4068:`LAC`,4080:`JAX`,4089:`LAC`,4098:`CLE`,4137:`ARI`,4147:`CIN`,4149:`DET`,4195:`PHI`,4197:`BUF`,4199:`GB`,4217:`SF`,4227:`KC`,4381:`NO`,4455:`NYG`,4663:`LAC`,4666:`ATL`,4866:`NYG`,4881:`BAL`,4950:`JAX`,4951:`DET`,4958:`DAL`,4983:`CAR`,4984:`BUF`,4988:`CLE`,4993:`MIA`,5001:`DAL`,5012:`BAL`,5022:`PHI`,5045:`DEN`,5089:`NYJ`,5095:`LV`,5137:`NYG`,5185:`GB`,5230:`DET`,5248:`BAL`,5284:`MIA`,5844:`MIN`,5846:`SEA`,5848:`ARI`,5850:`LV`,5859:`PHI`,5870:`NYG`,5872:`SF`,5892:`CHI`,5906:`BUF`,5927:`WAS`,5937:`PIT`,5947:`NE`,5967:`DAL`,5985:`LV`,5987:`MIN`,6011:`PHI`,6130:`BUF`,6149:`NYG`,6151:`PHI`,6650:`IND`,6768:`MIA`,6770:`CIN`,6783:`DEN`,6786:`DAL`,6790:`DET`,6794:`MIN`,6797:`LAC`,6801:`CIN`,6803:`SF`,6806:`BAL`,6813:`IND`,6819:`IND`,6826:`CHI`,6828:`GB`,6845:`IND`,6853:`LAR`,6885:`TB`,6904:`PHI`,6938:`LAR`,6943:`BUF`,6945:`WAS`,6996:`JAX`,7002:`NO`,7042:`BUF`,7066:`MIN`,7523:`JAX`,7525:`PHI`,7526:`MIA`,7528:`PIT`,7543:`JAX`,7547:`DET`,7564:`CIN`,7591:`CHI`,7594:`CAR`,7600:`PIT`,7601:`ARI`,7606:`KC`,7608:`CHI`,7611:`NE`,7670:`LAC`,8112:`ATL`,8119:`WAS`,8122:`NYJ`,8123:`TEN`,8129:`HOU`,8132:`ATL`,8136:`TB`,8137:`PIT`,8138:`BUF`,8144:`NO`,8146:`NYJ`,8151:`SEA`,8154:`WAS`,8167:`GB`,8183:`SF`,8205:`KC`,8210:`TEN`,8259:`LAC`,8408:`SF`,BAL:`BAL`,BUF:`BUF`,CAR:`CAR`,CLE:`CLE`,DAL:`DAL`,DET:`DET`,IND:`IND`,JAX:`JAX`,KC:`KC`,LAC:`LAC`,MIA:`MIA`,NE:`NE`,NYG:`NYG`,NYJ:`NYJ`,PHI:`PHI`,PIT:`PIT`,SF:`SF`,TB:`TB`,WAS:`WAS`},2023:{19:`CLE`,96:`NYJ`,421:`LAR`,1264:`BAL`,1348:`CLE`,1373:`SEA`,1426:`TEN`,1433:`JAX`,1466:`KC`,1479:`LAC`,1689:`CAR`,2028:`NO`,2133:`LV`,2161:`KC`,2197:`DAL`,2216:`TB`,2251:`WAS`,2309:`CLE`,2374:`SEA`,2449:`BUF`,2505:`NYG`,2747:`SEA`,2749:`MIA`,3163:`DET`,3164:`NE`,3198:`TEN`,3199:`NO`,3286:`LAR`,3294:`DAL`,3321:`MIA`,3969:`BUF`,4018:`CIN`,4033:`CLE`,4034:`SF`,4035:`NO`,4037:`TB`,4039:`LAR`,4046:`KC`,4066:`JAX`,4082:`WAS`,4098:`CLE`,4137:`ARI`,4195:`PHI`,4199:`GB`,4217:`SF`,4227:`KC`,4234:`HOU`,4663:`LAC`,4666:`ATL`,4866:`NYG`,4881:`BAL`,4892:`TB`,4981:`JAX`,4983:`CHI`,4984:`BUF`,5001:`HOU`,5022:`PHI`,5045:`DEN`,5119:`MIA`,5248:`BAL`,5409:`CIN`,5844:`MIN`,5846:`SEA`,5849:`ARI`,5850:`LV`,5859:`PHI`,5872:`SF`,5892:`DET`,5927:`WAS`,5937:`PIT`,5947:`LV`,5967:`DAL`,5987:`MIN`,6011:`IND`,6083:`IND`,6111:`CIN`,6130:`HOU`,6650:`TB`,6768:`MIA`,6786:`DAL`,6790:`PHI`,6794:`MIN`,6801:`CIN`,6803:`SF`,6804:`GB`,6813:`IND`,6819:`IND`,6820:`KC`,6826:`CHI`,6845:`IND`,6904:`PHI`,6943:`BUF`,6945:`WAS`,6963:`GB`,7042:`BUF`,7066:`MIN`,7523:`JAX`,7525:`PHI`,7526:`MIA`,7528:`PIT`,7543:`JAX`,7547:`DET`,7553:`ATL`,7564:`CIN`,7567:`PHI`,7569:`HOU`,7588:`DEN`,7591:`CHI`,7594:`CAR`,7596:`CLE`,7611:`NE`,7670:`LAC`,8110:`DAL`,8111:`TB`,8112:`ATL`,8121:`GB`,8130:`ARI`,8131:`BAL`,8136:`TB`,8137:`PIT`,8138:`BUF`,8139:`LV`,8143:`CLE`,8144:`NO`,8146:`NYJ`,8150:`LAR`,8151:`SEA`,8154:`WAS`,8155:`NYJ`,8162:`WAS`,8167:`GB`,8183:`SF`,8205:`KC`,8228:`PIT`,8230:`MIN`,8676:`NO`,9221:`DET`,9224:`CIN`,9226:`MIA`,9228:`CAR`,9484:`GB`,9486:`GB`,9487:`JAX`,9488:`SEA`,9493:`LAR`,9501:`NE`,9508:`TEN`,9509:`ATL`,9753:`SEA`,9756:`MIN`,9758:`HOU`,9997:`BAL`,10222:`GB`,10229:`KC`,10235:`CHI`,10236:`BUF`,10859:`DET`,10937:`SF`,11292:`NYG`,11533:`DAL`,ATL:`ATL`,BUF:`BUF`,CHI:`CHI`,CIN:`CIN`,CLE:`CLE`,DAL:`DAL`,DEN:`DEN`,GB:`GB`,HOU:`HOU`,IND:`IND`,JAX:`JAX`,KC:`KC`,LV:`LV`,MIA:`MIA`,NE:`NE`,PHI:`PHI`,PIT:`PIT`,SEA:`SEA`,SF:`SF`},2024:{19:`IND`,96:`NYJ`,421:`LAR`,1264:`BAL`,1339:`WAS`,1433:`GB`,1466:`KC`,1479:`CHI`,1689:`CAR`,1945:`PIT`,2133:`NYJ`,2197:`DAL`,2216:`TB`,2309:`BUF`,2359:`LV`,2374:`SEA`,2749:`MIA`,3163:`DET`,3198:`BAL`,3200:`TB`,3214:`NE`,3321:`MIA`,3451:`HOU`,4018:`HOU`,4035:`NO`,4039:`LAR`,4137:`ARI`,4144:`MIA`,4195:`PHI`,4199:`MIN`,4217:`SF`,4227:`KC`,4574:`DAL`,4866:`PHI`,4881:`BAL`,4892:`TB`,4943:`MIN`,4972:`TEN`,4981:`TEN`,4983:`CHI`,4984:`BUF`,4988:`CLE`,5045:`DEN`,5119:`MIA`,5844:`MIN`,5846:`SEA`,5849:`ARI`,5850:`GB`,5854:`NYG`,5859:`PHI`,5872:`SF`,5906:`BUF`,5927:`WAS`,5947:`LV`,5967:`TEN`,5987:`LV`,5995:`BAL`,6039:`BUF`,6219:`WAS`,6271:`WAS`,6650:`TB`,6768:`MIA`,6770:`CIN`,6783:`CLE`,6794:`MIN`,6797:`LAC`,6801:`CIN`,6804:`GB`,6806:`LAC`,6813:`IND`,6819:`IND`,6904:`PHI`,6945:`NE`,7021:`DAL`,7042:`BUF`,7049:`SF`,7090:`ATL`,7525:`PHI`,7526:`MIA`,7527:`JAX`,7528:`PIT`,7543:`JAX`,7547:`DET`,7553:`ATL`,7564:`CIN`,7569:`HOU`,7588:`DEN`,7594:`CAR`,7600:`PIT`,7611:`NE`,7828:`KC`,8110:`DAL`,8112:`ATL`,8117:`DAL`,8121:`GB`,8125:`PIT`,8130:`ARI`,8134:`BUF`,8136:`TB`,8137:`PIT`,8138:`BUF`,8143:`CLE`,8144:`NO`,8146:`NYJ`,8148:`DET`,8150:`LAR`,8151:`SEA`,8154:`WAS`,8155:`NYJ`,8160:`PHI`,8183:`SF`,8228:`PIT`,8255:`CAR`,8259:`LAC`,8583:`LAC`,9221:`DET`,9224:`CIN`,9225:`JAX`,9226:`MIA`,9228:`CAR`,9229:`IND`,9480:`JAX`,9484:`GB`,9487:`JAX`,9488:`SEA`,9493:`LAR`,9500:`IND`,9502:`HOU`,9508:`TEN`,9509:`ATL`,9753:`SEA`,9754:`LAC`,9756:`MIN`,9757:`NO`,9758:`HOU`,9997:`BAL`,10213:`LV`,10222:`GB`,10226:`CIN`,10859:`DET`,10862:`CLE`,10866:`LV`,11439:`DEN`,11533:`DAL`,11539:`DET`,11559:`ATL`,11560:`CHI`,11562:`NO`,11563:`DEN`,11564:`NE`,11566:`WAS`,11571:`NYJ`,11575:`BUF`,11584:`TB`,11589:`ARI`,11604:`LV`,11618:`TB`,11620:`CHI`,11624:`KC`,11628:`ARI`,11631:`JAX`,11632:`NYG`,11635:`LAC`,11637:`BUF`,11651:`SF`,11655:`NYG`,11792:`MIN`,DAL:`DAL`,DEN:`DEN`,GB:`GB`,HOU:`HOU`,IND:`IND`,KC:`KC`,LAC:`LAC`,LAR:`LAR`,LV:`LV`,MIA:`MIA`,MIN:`MIN`,NO:`NO`,PHI:`PHI`,SEA:`SEA`,TB:`TB`},2025:{96:`PIT`,421:`LAR`,650:`NYJ`,1339:`WAS`,1466:`KC`,1479:`LAC`,1945:`PIT`,2133:`LAR`,2216:`TB`,2449:`NE`,2505:`MIA`,2747:`SEA`,3163:`DET`,3198:`BAL`,3214:`NE`,3257:`ARI`,3294:`DAL`,3451:`HOU`,4018:`HOU`,4034:`SF`,4037:`TB`,4046:`KC`,4066:`DEN`,4098:`KC`,4147:`CIN`,4177:`NE`,4199:`MIN`,4217:`SF`,4381:`NO`,4866:`PHI`,4881:`BAL`,4892:`TB`,4943:`SEA`,4983:`CHI`,4984:`BUF`,5001:`HOU`,5012:`BAL`,5022:`PHI`,5045:`DEN`,5189:`SF`,5844:`MIN`,5846:`PIT`,5850:`GB`,5859:`PHI`,5872:`WAS`,5892:`DET`,5906:`BUF`,5927:`WAS`,5947:`JAX`,5967:`TEN`,6039:`BUF`,6130:`NYG`,6650:`TB`,6770:`CIN`,6786:`DAL`,6790:`CHI`,6794:`MIN`,6797:`LAC`,6801:`CIN`,6813:`IND`,6819:`IND`,6865:`LAR`,6904:`PHI`,7002:`NO`,7021:`CAR`,7049:`SF`,7523:`JAX`,7525:`PHI`,7526:`MIA`,7543:`JAX`,7547:`DET`,7553:`ATL`,7564:`CIN`,7567:`PIT`,7569:`HOU`,7588:`DAL`,7594:`CAR`,7607:`ARI`,7611:`NE`,8112:`ATL`,8121:`GB`,8126:`NYG`,8130:`ARI`,8132:`ATL`,8134:`BUF`,8137:`DAL`,8138:`BUF`,8142:`IND`,8144:`NO`,8146:`NYJ`,8147:`NYJ`,8148:`DET`,8150:`LAR`,8151:`SEA`,8154:`SF`,8155:`NYJ`,8167:`GB`,8183:`SF`,8205:`KC`,8228:`PIT`,8259:`LAC`,8408:`MIN`,9220:`NO`,9221:`DET`,9224:`CIN`,9226:`MIA`,9479:`PIT`,9480:`JAX`,9487:`JAX`,9488:`SEA`,9493:`LAR`,9504:`NE`,9506:`TB`,9509:`ATL`,9753:`SEA`,9754:`LAC`,9756:`MIN`,9997:`BAL`,10213:`LV`,10219:`WAS`,10229:`KC`,10232:`ARI`,10236:`BUF`,11199:`ARI`,11435:`GB`,11533:`DAL`,11539:`DET`,11560:`CHI`,11563:`DEN`,11564:`NE`,11571:`NYJ`,11584:`TB`,11586:`LAR`,11597:`NYG`,11603:`SEA`,11604:`LV`,11620:`CHI`,11624:`KC`,11625:`NYJ`,11628:`ARI`,11631:`JAX`,11635:`LAC`,11638:`SF`,11643:`MIA`,11647:`LAC`,11655:`NYG`,11783:`DAL`,11786:`JAX`,11792:`MIN`,12484:`HOU`,12489:`DEN`,12506:`CLE`,12507:`LAC`,12514:`TB`,12517:`CHI`,12518:`IND`,12519:`CHI`,12526:`CAR`,12527:`LV`,12529:`NE`,12533:`WAS`,12534:`CHI`,12545:`NO`,12711:`BAL`,12713:`NE`,CHI:`CHI`,CIN:`CIN`,DEN:`DEN`,DET:`DET`,GB:`GB`,HOU:`HOU`,JAX:`JAX`,LAR:`LAR`,MIN:`MIN`,NE:`NE`,NO:`NO`,NYG:`NYG`,PHI:`PHI`,PIT:`PIT`,SEA:`SEA`,SF:`SF`,TB:`TB`}};function um(e,t){return lm[e]?.[t]??null}var dm={QB:0,RB:1,WR:2,TE:3,FLEX:4,K:5,DEF:6,DST:6,DL:7,LB:8,DB:9};function fm(e){return dm[e.toUpperCase()]??50}function pm(e,t){let n=e.roster,r=e.season,i=n.starters??[],a=new Map(i.map((e,t)=>[e,t])),o=[];for(let e of n.players??[]){let n=t?.[e]?.position??`—`,i=um(r,e);o.push({id:e,name:t?rs(e,t):e,pos:n,nfl:i??`—`,starter:a.has(e)})}return o.sort((e,t)=>{let n=a.get(e.id),r=a.get(t.id);if(n!==void 0&&r!==void 0)return n-r;if(n!==void 0)return-1;if(r!==void 0)return 1;let i=fm(e.pos)-fm(t.pos);return i===0?e.name.localeCompare(t.name):i}),o}function mm(e){let t=new Map;for(let n of e){let e=t.get(n.season)??[];e.push(n),t.set(n.season,e)}return[...t.entries()].sort((e,t)=>Number(t[0])-Number(e[0]))}function hm({label:e,value:t}){return(0,B.jsxs)(`div`,{className:`rounded-lg border border-[var(--gwb-border)] bg-[#0d1319] px-3 py-2 text-center`,children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:e}),(0,B.jsx)(`p`,{className:`mt-0.5 font-['Bebas_Neue'] text-xl leading-none tracking-wide text-[var(--gwb-accent)]`,children:t})]})}function gm({title:e,assets:t}){return(0,B.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:e}),(0,B.jsx)(`ul`,{className:`mt-1 space-y-0.5 text-sm`,role:`list`,children:t.length?t.map(e=>(0,B.jsx)(`li`,{className:`text-[var(--gwb-text)]`,children:e.label},e.label+(e.playerId??``))):(0,B.jsx)(`li`,{className:`text-[var(--gwb-muted)]`,children:`—`})})]})}function _m({rosterId:e,onRosterChange:t,teams:n,rosters:r,standings:i,trades:a,players:o,statusThroughWeek:s,leagueSeasonSummaries:c,currentSeason:l,tradePriorSeasonsFailed:u,tradeHistoryLoading:d=!1}){let f=(0,v.useMemo)(()=>[...n.keys()].sort((e,t)=>e-t),[n]),p=n.get(e),m=p?.userId??``,h=i.find(t=>t.rosterId===e),g=r.find(t=>t.roster_id===e),_=Nu(e,s),y=Wu(e,s),b=(0,v.useMemo)(()=>sm(c,m),[c,m]),x=(0,v.useMemo)(()=>cm(c,m,l),[c,m,l]),[S,C]=(0,v.useState)(``),w=x.find(e=>e.season===S)??x[0]??null,T=Mp(m),E=(0,v.useMemo)(()=>T?Bp(T):[],[T]),D=(0,v.useMemo)(()=>Kp(m,b),[m,b]),O=(0,v.useMemo)(()=>Jp(m,b,h?{wins:h.wins,losses:h.losses,ties:h.ties}:null),[m,b,h]),ee=Hp(m),te=Wp(m,b),k=Up(m),ne=Gp(m,b,E),re=a.filter(t=>t.sideA.rosterId===e||t.sideB.rosterId===e),A=(0,v.useMemo)(()=>mm(re),[re]);function j(e,t,n){let r=c.find(t=>t.season===e);if(r)return r.byUserId.get(n)??r.byRosterId.get(t)}function ie(e){if(e===l)return am(l,h??null);let t=c.find(t=>t.season===e),n=t?.byUserId.get(m),r=[t?.leagueName??`unavailable`];return n&&r.push(`You: ${om(n)}`),t?.status===`complete`&&r.push(`Champion: ${t.championDisplayName}`),r.join(` · `)}return(0,B.jsxs)(`div`,{className:`space-y-8`,id:`manager-panel`,children:[(0,B.jsx)($p,{leagueSeasonSummaries:c}),(0,B.jsxs)(`label`,{className:`block text-sm`,children:[(0,B.jsx)(`span`,{className:`text-[var(--gwb-muted)]`,children:`Pick a manager`}),(0,B.jsx)(`select`,{className:`mt-1 w-full rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2 text-base`,value:e,onChange:e=>t(Number(e.target.value)),"aria-label":`Select manager`,children:f.map(e=>{let t=n.get(e);return(0,B.jsx)(`option`,{value:e,children:V(e,t?.displayName??``,t?.userId)},e)})})]}),p&&(0,B.jsxs)(`section`,{id:`manager-hero`,className:`overflow-hidden rounded-xl border border-[var(--gwb-border)] bg-gradient-to-br from-[var(--gwb-surface)] to-[#0a0f14]`,"aria-labelledby":`manager-profile-heading`,children:[(0,B.jsxs)(`div`,{className:`border-b border-[var(--gwb-border)] bg-[#0d1319]/80 px-4 py-4`,children:[(0,B.jsx)(`p`,{id:`manager-profile-heading`,className:`text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--gwb-accent)]`,children:`Profile`}),(0,B.jsxs)(`div`,{className:`mt-2 flex items-start gap-3`,children:[(0,B.jsx)(af,{team:p,size:`md`}),(0,B.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,B.jsx)(`h4`,{className:`font-['Anton'] text-3xl uppercase leading-none tracking-wide sm:text-4xl`,children:V(e,p.displayName,p.userId)}),(0,B.jsx)(`p`,{className:`mt-1 font-['Bebas_Neue'] text-lg tracking-wide text-[var(--gwb-muted)]`,children:p.teamName})]})]}),(0,B.jsxs)(`div`,{className:`mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5`,children:[(0,B.jsx)(hm,{label:`Career`,value:O}),(0,B.jsx)(hm,{label:`Titles`,value:String(ee)}),(0,B.jsx)(hm,{label:`Playoff trips`,value:String(te)}),(0,B.jsx)(hm,{label:`Finals apps`,value:String(k)}),(0,B.jsx)(hm,{label:`Best finish`,value:ne})]})]}),(0,B.jsxs)(`div`,{className:`space-y-4 px-4 py-4`,children:[h&&(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:am(l,h)}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:[`Mulligan (`,l,`)`]}),y.used?(0,B.jsxs)(`div`,{className:`mt-1 space-y-0.5 text-sm`,children:[(0,B.jsxs)(`p`,{children:[`Used Week `,y.week]}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:y.outLine}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:y.inLine}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:y.netLine})]}):(0,B.jsx)(`p`,{className:`mt-1 text-sm`,children:`Chip still in the holster.`}),_&&(0,B.jsx)(`p`,{className:`mt-2 text-xs text-[var(--gwb-muted)]`,children:Qu(_)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Current roster`}),g?.players?.length?(0,B.jsx)(`ul`,{className:`mt-2 grid gap-1 text-sm sm:grid-cols-2`,role:`list`,children:g.players.map(e=>(0,B.jsx)(`li`,{className:`truncate text-[var(--gwb-muted)]`,children:o?rs(e,o):e},e))}):(0,B.jsx)(`p`,{className:`mt-1 text-sm text-[var(--gwb-muted)]`,children:`Roster not loaded.`})]})]})]}),(0,B.jsxs)(`section`,{id:`manager-seasons-section`,"aria-labelledby":`manager-seasons-heading`,children:[(0,B.jsx)(`h3`,{id:`manager-seasons-heading`,className:`font-['Bebas_Neue'] text-2xl tracking-wide text-[var(--gwb-accent)]`,children:`Season-by-season`}),(0,B.jsx)(`p`,{className:`mb-3 text-sm text-[var(--gwb-muted)]`,children:`Pre-2019 rows from the verified archive; 2019+ from Sleeper — seed, record, and playoff result.`}),h&&(0,B.jsxs)(`div`,{className:`mb-3 rounded-lg border border-[var(--gwb-accent)]/40 bg-[var(--gwb-accent)]/5 px-3 py-2`,children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:`This season`}),(0,B.jsx)(`p`,{className:`text-sm font-medium`,children:am(l,h)})]}),D.length>0?(0,B.jsx)(`ul`,{className:`space-y-2`,role:`list`,children:D.map(e=>{if(e.kind===`archive`){let t=e.row,n=t.playoffResult===`Champion`,r=t.playoffResult===`Runner-up`;return(0,B.jsxs)(`li`,{className:`rounded-lg border px-3 py-2 text-sm ${n?`border-[var(--gwb-accent)] bg-[var(--gwb-accent)]/10`:r?`border-amber-500/50 bg-amber-500/5`:`border-[var(--gwb-border)] bg-[var(--gwb-surface)]`}`,children:[(0,B.jsxs)(`p`,{className:`font-medium`,children:[t.season,n&&(0,B.jsx)(`span`,{className:`ml-2 rounded bg-[var(--gwb-accent)] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#1a1200]`,children:`Champ`}),r&&(0,B.jsx)(`span`,{className:`ml-2 rounded border border-amber-500/60 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-200`,children:`Runner-up`}),(0,B.jsxs)(`span`,{className:`font-normal text-[var(--gwb-muted)]`,children:[` `,`· `,t.leagueName]}),(0,B.jsx)(`span`,{className:`ml-1 text-[10px] uppercase text-[var(--gwb-muted)]`,children:`archive`})]}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:Yp(t)}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Champion: `,t.championDisplayName,t.runnerUpDisplayName&&` · Runner-up: ${t.runnerUpDisplayName}`]})]},`archive-${t.season}`)}let t=e.row,n=t.playoffResult===`Champion`,r=t.playoffResult===`Runner-up`;return(0,B.jsxs)(`li`,{className:`rounded-lg border px-3 py-2 text-sm ${n?`border-[var(--gwb-accent)] bg-[var(--gwb-accent)]/10`:r?`border-amber-500/50 bg-amber-500/5`:`border-[var(--gwb-border)] bg-[var(--gwb-surface)]`}`,children:[(0,B.jsxs)(`p`,{className:`font-medium`,children:[t.season,n&&(0,B.jsx)(`span`,{className:`ml-2 rounded bg-[var(--gwb-accent)] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#1a1200]`,children:`Champ`}),r&&(0,B.jsx)(`span`,{className:`ml-2 rounded border border-amber-500/60 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-200`,children:`Runner-up`}),(0,B.jsxs)(`span`,{className:`font-normal text-[var(--gwb-muted)]`,children:[` `,`· `,t.leagueName]})]}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:om(t)}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Champion: `,t.championDisplayName]})]},`sleeper-${t.season}`)})}):(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:`No completed seasons yet.`})]}),(0,B.jsxs)(`section`,{id:`manager-trades-section`,"aria-labelledby":`manager-trades-heading`,children:[(0,B.jsx)(`h3`,{id:`manager-trades-heading`,className:`font-['Bebas_Neue'] text-2xl tracking-wide text-[var(--gwb-accent)]`,children:`Trades`}),(0,B.jsx)(`p`,{className:`mb-3 text-sm text-[var(--gwb-muted)]`,children:`All-time receipts from Sleeper, tagged by season and NFL week.`}),d&&(0,B.jsx)(`p`,{className:`mb-2 text-sm text-[var(--gwb-muted)]`,children:`Loading trade history from prior seasons…`}),u&&(0,B.jsx)(`p`,{className:`mb-2 text-sm text-amber-400`,children:`Some prior-season trade data is unavailable.`}),re.length?(0,B.jsx)(`div`,{className:`space-y-5`,children:A.map(([t,n])=>(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`div`,{className:`mb-2 border-b border-[var(--gwb-border)] pb-2`,children:[(0,B.jsxs)(`p`,{className:`font-['Bebas_Neue'] text-xl tracking-wide`,children:[t,` season`]}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:ie(t)})]}),(0,B.jsx)(`ul`,{className:`space-y-3 text-sm`,role:`list`,children:n.map(n=>{let r=n.sideA.rosterId===e?n.sideA:n.sideB,i=n.sideA.rosterId===e?n.sideB:n.sideA,a=j(t,i.rosterId,i.userId),o=t!==l&&a?.playoffResult;return(0,B.jsxs)(`li`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-3`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,B.jsxs)(`span`,{className:`rounded-full bg-[var(--gwb-accent)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#1a1200]`,children:[t,` · Wk `,n.week]}),(0,B.jsx)(`span`,{className:`text-xs text-[var(--gwb-muted)]`,children:n.dateLabel})]}),(0,B.jsxs)(`p`,{className:`mt-2 font-medium`,children:[`vs `,i.managerName]}),o&&(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Their `,t,`: `,om(a)]}),(0,B.jsxs)(`div`,{className:`mt-3 flex flex-col gap-3 border-t border-[var(--gwb-border)] pt-3 sm:flex-row sm:gap-4`,children:[(0,B.jsx)(gm,{title:`Got`,assets:r.received}),(0,B.jsx)(gm,{title:`Sent`,assets:r.sent})]})]},n.transactionId)})})]},t))}):(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:`Clean trade sheet — no deals yet.`})]}),x.length>0&&(0,B.jsxs)(`section`,{id:`manager-past-rosters-section`,"aria-labelledby":`manager-past-rosters-heading`,children:[(0,B.jsx)(`h3`,{id:`manager-past-rosters-heading`,className:`font-['Bebas_Neue'] text-2xl tracking-wide text-[var(--gwb-accent)]`,children:`Past rosters`}),(0,B.jsx)(`p`,{className:`mb-3 text-sm text-[var(--gwb-muted)]`,children:`Final roster from each completed season.`}),(0,B.jsxs)(`label`,{className:`mb-3 block text-sm`,children:[(0,B.jsx)(`span`,{className:`text-[var(--gwb-muted)]`,children:`Season`}),(0,B.jsx)(`select`,{className:`mt-1 w-full rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2`,value:w?.season??``,onChange:e=>C(e.target.value),"aria-label":`Select past season roster`,children:x.map(e=>(0,B.jsxs)(`option`,{value:e.season,children:[e.season,` · `,vm(e)]},e.season))})]}),w&&(0,B.jsxs)(`div`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-3`,children:[(0,B.jsx)(`p`,{className:`font-['Bebas_Neue'] text-lg tracking-wide`,children:w.season}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:om(w)}),(0,B.jsx)(`ul`,{className:`mt-3 space-y-2 sm:hidden`,role:`list`,children:pm(w,o).map(e=>(0,B.jsxs)(`li`,{className:`rounded-lg border border-[var(--gwb-border)] bg-[#0d1319] px-3 py-2 text-sm`,children:[(0,B.jsx)(`p`,{className:`font-medium`,children:e.name}),(0,B.jsxs)(`p`,{className:`mt-0.5 text-xs text-[var(--gwb-muted)]`,children:[e.pos,` · `,e.nfl,` ·`,` `,e.starter?(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:`Start`}):(0,B.jsx)(`span`,{children:`Bench`})]})]},e.id))}),(0,B.jsx)(`div`,{className:`mt-3 hidden sm:block`,children:(0,B.jsxs)(`table`,{className:`w-full text-left text-sm`,children:[(0,B.jsx)(`thead`,{children:(0,B.jsxs)(`tr`,{className:`border-b border-[var(--gwb-border)] text-[10px] uppercase tracking-wide text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`th`,{className:`py-2 pr-2 font-semibold`,children:`Player`}),(0,B.jsx)(`th`,{className:`px-2 py-2 font-semibold`,children:`Pos`}),(0,B.jsx)(`th`,{className:`px-2 py-2 font-semibold`,children:`Team`}),(0,B.jsx)(`th`,{className:`py-2 pl-2 text-right font-semibold`,children:`Role`})]})}),(0,B.jsx)(`tbody`,{children:pm(w,o).map(e=>(0,B.jsxs)(`tr`,{className:`border-b border-[var(--gwb-border)]/60 last:border-0`,children:[(0,B.jsx)(`td`,{className:`max-w-[140px] truncate py-2 pr-2`,children:e.name}),(0,B.jsx)(`td`,{className:`px-2 py-2 text-[var(--gwb-muted)]`,children:e.pos}),(0,B.jsx)(`td`,{className:`px-2 py-2 text-[var(--gwb-muted)]`,children:e.nfl}),(0,B.jsx)(`td`,{className:`py-2 pl-2 text-right text-xs uppercase`,children:e.starter?(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:`Start`}):(0,B.jsx)(`span`,{className:`text-[var(--gwb-muted)]`,children:`Bench`})})]},e.id))})]})})]})]})]})}function vm(e){let t=e.ties?`-${e.ties}`:``;return`${e.wins}-${e.losses}${t} · ${e.playoffResult}`}function ym({week:e,maxWeek:t,onChange:n}){let r=Array.from({length:t},(e,t)=>t+1);return(0,B.jsxs)(`label`,{className:`flex flex-col gap-1 text-sm text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`span`,{className:`font-medium uppercase tracking-wide text-xs`,children:`NFL Week`}),(0,B.jsx)(`select`,{className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2.5 text-[var(--gwb-text)] text-base`,value:e,onChange:e=>n(Number(e.target.value)),children:r.map(e=>(0,B.jsxs)(`option`,{value:e,children:[`Week `,e]},e))})]})}var bm=null,xm=null;async function Sm(e){return bm?.bundles.length?bm:xm||(xm=el(e).then(e=>(bm={bundles:e.bundles,priorSeasonsFailed:e.priorSeasonsFailed},xm=null,bm)),xm)}function Cm(e,t){return V(e,t.get(e)?.displayName??``)}function wm(e,t,n){let r=null,i=null,a=null,o=null;for(let a of t){let t=a.points;if(t<=0)continue;let s=Cm(a.roster_id,n);(!r||t>r.value)&&(r={week:e,rosterId:a.roster_id,managerName:s,value:t,detail:`${t.toFixed(2)} pts`}),(!i||t<i.value)&&(i={week:e,rosterId:a.roster_id,managerName:s,value:t,detail:`${t.toFixed(2)} pts`});let c=ss(a);(!o||c>o.value)&&(o={week:e,rosterId:a.roster_id,managerName:s,value:c,detail:`${c.toFixed(2)} on bench`})}for(let r of Qo(t)){if(!r.away)continue;let{home:t,away:i}=r,o=Math.abs(t.points-i.points);if(o<=0)continue;let s=t.points>i.points?t:i,c=t.points>i.points?i:t;(!a||o<a.value)&&(a={week:e,rosterId:s.roster_id,managerName:Cm(s.roster_id,n),value:o,detail:`${Es(o)} over ${Cm(c.roster_id,n)}`})}return{week:e,highScore:r,lowScore:i,closestWin:a,mostBench:o}}function Tm(e,t,n,r){let i=[...e.keys()].sort((e,t)=>t-e),a=[];for(let o of i){if(!hu(o,n,r))continue;let i=e.get(o);i?.length&&i.some(e=>e.points>0)&&a.push(wm(o,i,t))}return a.sort((e,t)=>t.week-e.week)}function Em(){let[e,t]=(0,v.useState)(`idle`),[n,r]=(0,v.useState)(null),[i,a]=(0,v.useState)(null),[o,s]=(0,v.useState)(!1),[c,l]=(0,v.useState)(null),[u,d]=(0,v.useState)(!1),[f,p]=(0,v.useState)(1),m=(0,v.useCallback)((e,t)=>{l(n=>{if(!n)return n;let r=new Map(n.matchupsByWeek);return r.set(e,t),{...n,matchupsByWeek:r}})},[]),h=(0,v.useCallback)(async()=>{t(`loading`),r(null);try{let[e,n,r,i]=await Promise.all([Bc(),Hc(),Uc(),Wc()]),a=du(e),o=fu(n,e),s=Math.max(a,o),c=dc(n.settings.playoff_week_start??15),u=_u(a,n,e)>=c,[d,f,m,h,g]=await Promise.all([Jc(s),s<c?Yc(s+1,c):Promise.resolve(new Map),qc(s).then(e=>({transactions:e,waiverLoadError:null}),e=>({transactions:[],waiverLoadError:e instanceof Error?e.message:`Waiver moves did not load`})),u?Qc(n.league_id).catch(()=>null):Promise.resolve(null),u?$c(n.league_id).catch(()=>null):Promise.resolve(null)]),_=new Map(d);for(let[e,t]of f)_.has(e)||_.set(e,t);let v=ec(r,i),y=sc(i,v),b=y;p(a),l({league:n,nflState:e,rosters:i,matchupsByWeek:_,teams:v,standings:y,seasonStandings:b,transactions:m.transactions,waiverLoadError:m.waiverLoadError,tradeBundles:[],tradePriorSeasonsFailed:!1,tradeHistoryLoaded:!1,winnersBracket:h,losersBracket:g}),t(`ready`)}catch(e){r(e instanceof Error?e.message:`Failed to load league`),t(`error`)}},[]);(0,v.useEffect)(()=>{h()},[h]);let g=(0,v.useCallback)(()=>{!c||c.tradeHistoryLoaded||u||(d(!0),Sm(c.league.league_id).then(({bundles:e,priorSeasonsFailed:t})=>{l(n=>n&&{...n,tradeBundles:e,tradePriorSeasonsFailed:t,tradeHistoryLoaded:!0})}).catch(()=>{l(e=>e&&{...e,tradePriorSeasonsFailed:!0,tradeHistoryLoaded:!0})}).finally(()=>d(!1)))},[c,u]),_=(0,v.useCallback)(()=>{i||o||(s(!0),yl().then(e=>a(e)).catch(()=>a({})).finally(()=>s(!1)))},[i,o]);return{state:e,error:n,data:(0,v.useMemo)(()=>{if(!c)return null;let{rosters:e,matchupsByWeek:t,teams:n,seasonStandings:r,league:a,nflState:s,transactions:l,waiverLoadError:d,tradeBundles:v,tradePriorSeasonsFailed:y,winnersBracket:b,losersBracket:x}=c,S=fu(a,s),C=_u(f,a,s),w=vu(C,a.settings.playoff_week_start??15),T=oc(t,n,w),E=yu(f,a,s),D=Zu(f,a,s,C),O=a.settings.playoff_week_start??15,ee=Go(f,O,b,x),te=t.get(f),k=te&&$o(te,ee),ne=oc(t,n,vu(Math.max(0,f-1),a.settings.playoff_week_start??15)),re=k&&js(k)&&i?As(k,n,i,{rosterPositions:a.roster_positions,preWeekStandings:ne,isWeekFinal:hu(f,a,s),week:f}):[],A=mu(f,a,s),j=Xu(C,f),ie=gu(f,a,s),M=Pl({transactions:l,matchupsByWeek:t,teams:n,rosters:e,scoringThrough:C,selectedWeek:f,selectedWeekComplete:!A}),N=mu(f,a,s)?`Week ${f} in progress, waiver scores through Week ${fu(a,s)}.`:null,ae=[],oe=[];for(let e of v){e.league.league_id!==a.league_id&&oe.push(e.league.season);for(let t of e.transactions){let n=Wf(t,e.league,e.teams,i);n&&ae.push(n)}}let se=Gf(ae),ce=im(v),le=Tm(t,n,a,s),ue=dc(O),de=oc(t,n,ue),fe=b&&x&&C>=ue?lp({winnersBracket:b,losersBracket:x,standings:de,teams:n,playoffWeekStart:O,matchupsByWeek:t}):null,pe=rp({standings:T,matchupsByWeek:t,throughWeek:w,playoffTeams:a.settings.playoff_teams??6,regularSeasonLastWeek:ue}),me=vu(S,a.settings.playoff_week_start??15),he=Ep({matchupsByWeek:t,teams:n,throughWeek:me});return{league:a,nflState:s,rosters:e,standings:T,seasonStandings:r,recaps:re,matchupsByWeek:t,players:i,playersLoading:o,ensurePlayers:_,teams:n,selectedWeek:f,setSelectedWeek:p,refresh:h,completedWeek:S,isSelectedWeekLive:A,weekLabel:ie,standingsThroughWeek:w,mulliganStatusThroughWeek:j,standingsDeferralNote:E,mulligansDeferralNote:D,waiverBoard:M,waiverLoadError:d,waiverDeferralNote:N,updateWeekMatchups:m,tradeLog:se,tradePriorSeasonsIncluded:oe,tradePriorSeasonsFailed:y,tradeHistoryLoading:u,ensureTradeHistory:g,leagueSeasonSummaries:ce,weeklyAwards:le,playoffOdds:pe,powerRankings:he,powerRankingsThroughWeek:me,regularSeasonLastWeek:ue,winnersBracket:b,losersBracket:x,playoffPicture:fe,playoffStandings:de}},[c,f,h,i,o,_,g,u,m]),refresh:h}}var Dm=`gwb-sound`;function Om(e,t=`/gwb-fe006a16/`){return`${t.endsWith(`/`)?t:`${t}/`}audio/${e.replace(/^\//,``)}`}var km={standings:Om(`impact-loop.mp3`),powerrankings:Om(`impact-loop.mp3`),bestgames:Om(`impact-loop.mp3`),live:Om(`impact-loop.mp3`),gallery:Om(`impact-loop.mp3`),recaps:Om(`impact-loop.mp3`),mulligans:Om(`monkeys-loop.mp3`),frankie:Om(`sneaky-loop.mp3`),waiver:Om(`volatile-loop.mp3`),trades:Om(`impact-loop.mp3`),awards:Om(`impact-loop.mp3`),managers:Om(`impact-loop.mp3`)},Am={matchups:Om(`sneaky-loop.mp3`),results:Om(`impact-loop.mp3`),report:Om(`volatile-loop.mp3`)},jm=Om(`click.mp3`),Mm=Om(`buzzer.mp3`);function Nm(){try{return localStorage.getItem(Dm)===`off`}catch{return!1}}function Pm(e,t){let n=t.slice(t.lastIndexOf(`/`)+1);return e.src.endsWith(`/${n}`)||e.src.endsWith(n)}function Fm(){let[e,t]=(0,v.useState)(()=>!Nm()),[n,r]=(0,v.useState)(!1),[i,a]=(0,v.useState)(!1),o=(0,v.useRef)(null),s=(0,v.useRef)(null),c=(0,v.useRef)(km.standings),l=(0,v.useRef)(e),u=(0,v.useRef)(n);l.current=e,u.current=n;let d=(0,v.useCallback)(()=>(o.current||(o.current=new Audio,o.current.preload=`none`,o.current.loop=!0,o.current.volume=.35,o.current.addEventListener(`playing`,()=>a(!0)),o.current.addEventListener(`pause`,()=>a(!1))),s.current||(s.current=new Audio,s.current.preload=`none`,s.current.volume=.5),{bed:o.current,stinger:s.current}),[]),f=(0,v.useCallback)(()=>{let e=o.current;e&&(e.pause(),e.removeAttribute(`src`),e.load()),a(!1)},[]),p=(0,v.useCallback)(()=>{if(!l.current)return;let{bed:e}=d(),t=c.current;Pm(e,t)||(e.src=t),e.play().then(()=>{u.current=!0,r(!0),a(!0)},()=>{(!o.current||o.current.paused)&&(u.current=!1,r(!1))})},[d]),m=(0,v.useCallback)(e=>{l.current&&(c.current=e,u.current&&p())},[p]),h=(0,v.useCallback)(()=>{let e=!l.current;t(e),l.current=e;try{e?localStorage.removeItem(Dm):localStorage.setItem(Dm,`off`)}catch{}e?p():(u.current=!1,r(!1),f())},[p,f]),g=(0,v.useCallback)(()=>{l.current&&!u.current&&p()},[p]),_=(0,v.useCallback)(e=>{m(km[e])},[m]),y=(0,v.useCallback)(e=>{if(!e){_(`gallery`);return}m(Am[e])},[m,_]),b=(0,v.useCallback)(e=>{if(!l.current||!u.current)return;let{stinger:t}=d();t.src=e,t.play().catch(()=>{})},[d]),x=(0,v.useCallback)(()=>{b(jm)},[b]),S=(0,v.useCallback)(()=>{b(Mm)},[b]);return(0,v.useEffect)(()=>{e||(f(),u.current=!1,r(!1))},[e,f]),(0,v.useEffect)(()=>{if(!e||n)return;let t=()=>{if(!l.current||u.current)return;let{bed:e}=d(),t=c.current;Pm(e,t)||(e.src=t),e.play().then(()=>{u.current=!0,r(!0),a(!0)},()=>{(!o.current||o.current.paused)&&(u.current=!1,r(!1))})},i={capture:!0,passive:!0};return window.addEventListener(`pointerdown`,t,i),window.addEventListener(`keydown`,t,i),window.addEventListener(`touchstart`,t,i),window.addEventListener(`click`,t,i),()=>{window.removeEventListener(`pointerdown`,t,i),window.removeEventListener(`keydown`,t,i),window.removeEventListener(`touchstart`,t,i),window.removeEventListener(`click`,t,i)}},[e,n,d]),{armed:e,unlock:h,onUserGesture:g,setTabBed:_,setDeckBed:y,playClick:x,playBuzzer:S,label:e?`Sound on`:`Sound off`,pressed:e,showTapHint:e&&!i}}function Im(){return(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)] [&:has(#gwb-visitor-count:empty)]:hidden`,children:[(0,B.jsx)(`span`,{id:`gwb-visitor-count`}),` `,`site visits (privacy-friendly analytics)`]})}function Lm(e){window.goatcounter?.count({path:`/gwb/${e}`})}var Rm={standings:{id:`standings`,label:`Standings`,cssVar:`--gwb-flow-standings`},powerrankings:{id:`powerrankings`,label:`Power`,cssVar:`--gwb-flow-powerrankings`},live:{id:`live`,label:`Live`,cssVar:`--gwb-flow-live`},gallery:{id:`gallery`,label:`Graphics`,cssVar:`--gwb-flow-gallery`},recaps:{id:`recaps`,label:`Recaps`,cssVar:`--gwb-flow-recaps`},mulligans:{id:`mulligans`,label:`Mulligans`,cssVar:`--gwb-flow-mulligans`},frankie:{id:`frankie`,label:`Frankie Zone`,cssVar:`--gwb-flow-frankie`},waiver:{id:`waiver`,label:`Waiver`,cssVar:`--gwb-flow-waiver`},bestgames:{id:`bestgames`,label:`Best Games`,cssVar:`--gwb-flow-bestgames`},trades:{id:`trades`,label:`Trades`,cssVar:`--gwb-flow-trades`},awards:{id:`awards`,label:`Awards`,cssVar:`--gwb-flow-awards`},managers:{id:`managers`,label:`Managers`,cssVar:`--gwb-flow-managers`}};function zm(e){return Rm[e]}var Bm=[{id:`standings`,label:`Standings`},{id:`powerrankings`,label:`Power Rankings`},{id:`live`,label:`Live`},{id:`gallery`,label:`Graphics`},{id:`recaps`,label:`Recaps`},{id:`mulligans`,label:`Mulligans`},{id:`frankie`,label:`Frankie Zone`},{id:`waiver`,label:`Waiver Wire Champion`},{id:`bestgames`,label:`Best Games`},{id:`trades`,label:`Trades`},{id:`awards`,label:`Awards`},{id:`managers`,label:`Managers`}],Vm=[`standings`,`powerrankings`,`live`,`gallery`,`recaps`,`mulligans`,`frankie`,`waiver`,`bestgames`,`trades`,`awards`,`managers`];function Hm(){let{state:e,error:t,data:n,refresh:r}=Em(),[i,a]=(0,v.useState)(`standings`),[o,s]=(0,v.useState)(null),[c,l]=(0,v.useState)(null),u=Fm(),[d,f]=(0,v.useState)(null),[p,m]=(0,v.useState)(null),[h,g]=(0,v.useState)(1),_=(0,v.useMemo)(()=>n?{playoffWeekStart:n.league.settings.playoff_week_start??15,winnersBracket:n.winnersBracket,losersBracket:n.losersBracket}:null,[n]),y=(0,v.useRef)(null),b=(0,v.useRef)(!1),x=(0,v.useRef)(!0),S=(0,v.useCallback)((e,t)=>{n&&(n.setSelectedWeek(e),l(t),s(null),f(null),a(`recaps`))},[n]),C=(0,v.useMemo)(()=>{if(!n)return hc(`Frankie`);let e=vu(fu(n.league,n.nflState),n.league.settings.playoff_week_start??15);return Nc({teams:n.teams,matchupsByWeek:n.matchupsByWeek,scheduleByWeek:kc(n.matchupsByWeek),completedThroughWeek:e,selectedWeek:n.selectedWeek,weekInProgress:n.isSelectedWeekLive,players:n.players,nflWeekGames:null}).tabLabel},[n]),w=(0,v.useMemo)(()=>Bm.map(e=>e.id===`frankie`?{...e,label:C}:e),[C]),T=Math.max(n?.nflState.week??18,n?.league.settings.last_scored_leg??18),E=p??(n?pu(n.league,n.nflState):1);(0,v.useEffect)(()=>{if(!n)return;let e=new URLSearchParams(window.location.search),t=e.get(`week`),r=e.get(`tab`),i=e.get(`slide`),o=pu(n.league,n.nflState);if(r===`bestgames`){if(t===`all`)m(`all`);else if(t){let e=Number.parseInt(t,10);m(Number.isNaN(e)?o:e)}else m(o)}else if(p===null&&m(o),t){let e=Number.parseInt(t,10);Number.isNaN(e)||n.setSelectedWeek(e)}r&&Vm.includes(r)&&a(r);let c=e.get(`manager`);if(c){let e=Number.parseInt(c,10);Number.isNaN(e)||g(e)}i&&s(i)},[n?.league.league_id]),(0,v.useEffect)(()=>{if(!n)return;let e=new URLSearchParams;i===`bestgames`?e.set(`week`,E===`all`?`all`:String(E)):e.set(`week`,String(n.selectedWeek)),e.set(`tab`,i),o&&e.set(`slide`,o),i===`managers`&&e.set(`manager`,String(h));let t=e.toString();window.history.replaceState(null,``,`${window.location.pathname}?${t}`)},[n?.selectedWeek,i,o,n,E,h]);let D=(0,v.useCallback)(e=>{let t=y.current;t&&t.querySelector(`.gwb-section-tab--active`)?.scrollIntoView({inline:`nearest`,block:`nearest`,behavior:e})},[]);(0,v.useEffect)(()=>{if(e!==`ready`||!n)return;let t=b.current?`smooth`:`instant`;b.current=!0,requestAnimationFrame(()=>D(t))},[i,e,n,D]),(0,v.useEffect)(()=>{if(x.current){x.current=!1;return}Lm(i)},[i]),(0,v.useEffect)(()=>{(i===`recaps`||i===`waiver`||i===`live`||i===`bestgames`||i===`trades`||i===`managers`)&&n?.ensurePlayers(),(i===`trades`||i===`managers`)&&n?.ensureTradeHistory()},[i,n]),(0,v.useEffect)(()=>{if(u.armed){if(i===`gallery`&&d){u.setDeckBed(d);return}u.setTabBed(i)}},[i,d,u]);let O=e=>{if(u.playClick(),a(e),e!==`gallery`&&e!==`frankie`&&s(null),e!==`gallery`&&f(null),e===`bestgames`&&n){let e=new URLSearchParams(window.location.search).get(`week`);if(e===`all`)m(`all`);else if(e){let t=Number.parseInt(e,10);Number.isNaN(t)||m(t)}else m(pu(n.league,n.nflState))}},ee=e=>{u.playClick(),n?.setSelectedWeek(e)},te=i===`frankie`?o:null,k=i===`gallery`?o:null;return(0,B.jsxs)(`div`,{className:`mx-auto flex min-h-dvh w-full min-w-0 flex-col overflow-x-clip px-4 pb-8 pt-6 ${i===`gallery`||i===`waiver`?`max-w-6xl`:`max-w-3xl`}`,"data-active-workflow":e===`ready`?i:void 0,children:[(0,B.jsxs)(`header`,{className:`mb-6 flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`p`,{className:`text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gwb-accent)]`,children:`Command Center`}),(0,B.jsxs)(`h1`,{className:`mt-1 font-['Anton'] text-4xl uppercase leading-tight sm:text-5xl`,children:[`GWB`,` League`]}),(0,B.jsx)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:`REDRAFT · Sleeper public data · Privacy-friendly analytics`}),(0,B.jsx)(Im,{})]}),(0,B.jsx)(nd,{label:u.label,pressed:u.pressed,showTapHint:u.showTapHint,onToggle:()=>u.unlock()})]}),e===`loading`&&(0,B.jsxs)(`div`,{className:`flex flex-1 flex-col items-center justify-center gap-3 py-20 text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`div`,{className:`h-10 w-10 animate-spin rounded-full border-2 border-[var(--gwb-accent)] border-t-transparent`}),(0,B.jsx)(`p`,{children:`Loading GWB league data…`})]}),e===`error`&&(0,B.jsxs)(`div`,{className:`rounded-xl border border-red-900/50 bg-red-950/30 p-6 text-center`,children:[(0,B.jsx)(`p`,{className:`font-medium text-red-200`,children:`Could not load league`}),(0,B.jsx)(`p`,{className:`mt-2 text-sm text-red-300/80`,children:t}),(0,B.jsx)(`button`,{type:`button`,className:`mt-4 rounded-lg bg-[var(--gwb-accent)] px-4 py-2 font-semibold text-[#1a1200]`,onClick:()=>r(),children:`Retry`})]}),e===`ready`&&n&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`div`,{className:`mb-4 flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between`,children:[(0,B.jsx)(ym,{week:n.selectedWeek,maxWeek:T,onChange:ee}),(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`Season `,n.league.season,` · NFL Week `,n.nflState.week,n.isSelectedWeekLive&&(0,B.jsx)(`span`,{className:`ml-2 rounded bg-amber-500/20 px-2 py-0.5 text-xs font-semibold uppercase text-amber-300`,children:`Live`})]})]}),(0,B.jsx)(`nav`,{ref:y,className:`gwb-section-tabs mb-6 flex w-full min-w-0 gap-1 rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-1.5`,"aria-label":`Sections`,children:w.map(e=>{let t=i===e.id;return(0,B.jsx)(`button`,{type:`button`,"data-workflow":e.id,title:zm(e.id).label,className:t?`gwb-section-tab gwb-section-tab--active`:`gwb-section-tab`,"aria-current":t?`page`:void 0,onClick:()=>O(e.id),children:e.label},e.id)})}),i===`live`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`live`,children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Week `,n.selectedWeek,` scoreboard`,n.isSelectedWeekLive&&(0,B.jsx)(`span`,{className:`ml-2 text-sm font-normal text-amber-300`,children:`LIVE`})]}),(0,B.jsx)(Rf,{week:n.selectedWeek,league:n.league,nflState:n.nflState,teams:n.teams,players:n.players,playersLoading:n.playersLoading,ensurePlayers:n.ensurePlayers,initialMatchups:n.matchupsByWeek.get(n.selectedWeek),onMatchupsUpdated:n.updateWeekMatchups,isActive:i===`live`,playoffBoards:_})]}),i===`standings`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`standings`,children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Standings`,(0,B.jsxs)(`span`,{className:`ml-2 text-sm font-normal text-[var(--gwb-muted)]`,children:[`through Week `,n.standingsThroughWeek]})]}),(0,B.jsx)(`p`,{className:`mb-3 text-xs text-[var(--gwb-muted)]`,children:`Sorted by wins, then points for (Sleeper-style).`}),(0,B.jsx)(lf,{rows:n.standings,deferralNote:n.standingsDeferralNote,teams:n.teams,playoffTeams:n.league.settings.playoff_teams??null,matchupsByWeek:n.matchupsByWeek,standingsThroughWeek:n.standingsThroughWeek,regularSeasonComplete:n.standingsThroughWeek>=n.regularSeasonLastWeek}),n.standingsThroughWeek>=n.regularSeasonLastWeek?n.playoffPicture?(0,B.jsx)(vp,{picture:n.playoffPicture,teams:n.teams,standings:n.playoffStandings}):(0,B.jsxs)(`div`,{className:`mt-8`,children:[(0,B.jsx)(`h3`,{className:`mb-3 text-base font-semibold`,children:`Playoff picture`}),(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`Seeds locked after Week `,n.regularSeasonLastWeek,`. The bracket has not loaded.`]})]}):(0,B.jsxs)(`div`,{className:`mt-8`,children:[(0,B.jsx)(`h3`,{className:`mb-3 text-base font-semibold`,children:`Playoff odds`}),(0,B.jsx)(ip,{rows:n.playoffOdds})]})]}),i===`powerrankings`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`powerrankings`,children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Power Rankings`,(0,B.jsxs)(`span`,{className:`ml-2 text-sm font-normal text-[var(--gwb-muted)]`,children:[`through Week `,n.powerRankingsThroughWeek]})]}),(0,B.jsx)(Op,{rows:n.powerRankings,teams:n.teams,throughWeek:n.powerRankingsThroughWeek})]}),i===`bestgames`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`bestgames`,children:[(0,B.jsx)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:`Best Games`}),(0,B.jsx)(Of,{matchupsByWeek:n.matchupsByWeek,league:n.league,nflState:n.nflState,maxWeek:T,ledger:ju,teams:n.teams,players:n.players,playersLoading:n.playersLoading,ensurePlayers:n.ensurePlayers,deferralNote:n.standingsDeferralNote,scope:E,onScopeChange:e=>{u.playClick(),m(e)},playoffBoards:_})]}),i===`gallery`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`gallery`,children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Week `,n.selectedWeek,` graphics`]}),(0,B.jsx)(ef,{week:n.selectedWeek,initialSlideId:k,onSlideUrlChange:s,onDeckKindChange:f,league:n.league,matchups:n.matchupsByWeek.get(n.selectedWeek),players:n.players,ensurePlayers:n.ensurePlayers,isActive:i===`gallery`,playoffBoards:_})]}),i===`recaps`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full space-y-8`,"data-workflow":`recaps`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:`Commissioner's recaps`}),(0,B.jsx)(Ws,{week:n.selectedWeek,focusRecapId:c,onFocusHandled:()=>l(null)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Week `,n.selectedWeek,` matchup recaps`,n.isSelectedWeekLive?` (live scores)`:``]}),(0,B.jsx)(ku,{recaps:n.recaps,week:n.selectedWeek,hasScores:js(n.matchupsByWeek.get(n.selectedWeek)),isLive:n.isSelectedWeekLive,weekMatchups:n.matchupsByWeek.get(n.selectedWeek),playersLoading:n.playersLoading,league:n.league,nflState:n.nflState,teams:n.teams,players:n.players,matchupsByWeek:n.matchupsByWeek,onMatchupsUpdated:n.updateWeekMatchups,recapsTabActive:i===`recaps`,playoffBoards:_})]})]}),i===`mulligans`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`mulligans`,children:[(0,B.jsx)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:`Mulligans`}),(0,B.jsx)(td,{rows:n.standings,selectedWeek:n.selectedWeek,statusThroughWeek:n.mulliganStatusThroughWeek,deferralNote:n.mulligansDeferralNote,weekMatchups:n.matchupsByWeek.get(n.selectedWeek),onNegativeMulliganOpen:()=>u.playBuzzer()})]}),i===`frankie`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`frankie`,children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Frankie Zone`,(0,B.jsxs)(`span`,{className:`ml-2 text-sm font-normal text-[var(--gwb-muted)]`,children:[`through Week `,n.standingsThroughWeek]})]}),(0,B.jsx)(pl,{teams:n.teams,matchupsByWeek:n.matchupsByWeek,selectedWeek:n.selectedWeek,completedThroughWeek:n.standingsThroughWeek,weekInProgress:n.isSelectedWeekLive,nflState:n.nflState,players:n.players,ensurePlayers:n.ensurePlayers,deferralNote:bu(n.selectedWeek,n.league,n.nflState,`Frankie Zone`),playoffWeekStart:n.league.settings.playoff_week_start??15,onOpenRecap:S,initialSlideId:te,onSlideUrlChange:s})]}),i===`trades`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`trades`,children:[(0,B.jsx)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:`Trade log`}),(0,B.jsx)(qf,{trades:n.tradeLog,priorSeasonsIncluded:n.tradePriorSeasonsIncluded,priorSeasonsFailed:n.tradePriorSeasonsFailed,playersLoading:n.tradeHistoryLoading||n.playersLoading||!n.players})]}),i===`awards`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`awards`,children:[(0,B.jsx)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:`Weekly awards`}),(0,B.jsx)(Yf,{weeks:n.weeklyAwards})]}),i===`managers`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`managers`,children:[(0,B.jsx)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:`Managers`}),(0,B.jsx)(`p`,{className:`mb-4 text-sm text-[var(--gwb-muted)]`,children:`Profiles, history, trades, and archived rosters — one stop for league lore.`}),(0,B.jsx)(_m,{rosterId:h,onRosterChange:e=>{u.playClick(),g(e)},teams:n.teams,rosters:n.rosters,standings:n.standings,trades:n.tradeLog,players:n.players,statusThroughWeek:n.mulliganStatusThroughWeek,leagueSeasonSummaries:n.leagueSeasonSummaries,currentSeason:n.league.season,tradePriorSeasonsFailed:n.tradePriorSeasonsFailed,tradeHistoryLoading:n.tradeHistoryLoading})]}),i===`waiver`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`waiver`,children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Waiver Wire Champion`,(0,B.jsxs)(`span`,{className:`ml-2 text-sm font-normal text-[var(--gwb-muted)]`,children:[`through Week `,n.standingsThroughWeek]})]}),(0,B.jsx)(ql,{board:n.waiverBoard,players:n.players,deferralNote:n.waiverDeferralNote,loadError:n.waiverLoadError})]}),(0,B.jsx)(ml,{})]})]})}(0,y.createRoot)(document.getElementById(`root`)).render((0,B.jsx)(v.StrictMode,{children:(0,B.jsx)(Hm,{})}));
========
😭🦬🔥`}]},Ao=`America/New_York`;function jo(e){return/^\d{4}-\d{2}-\d{2}$/.test(e)?Date.parse(`${e}T12:00:00`):Date.parse(e)}function Mo(e){let t=jo(e);return Number.isNaN(t)?e:new Date(t).toLocaleDateString(`en-US`,{weekday:`short`,month:`short`,day:`numeric`,timeZone:Ao})}var No=1.5,Po=new Set([`RB`,`WR`,`TE`]);function Fo(e,t){return t[e]?.position??null}function Io(e,t){return t[e]?.full_name?.trim()||`Player`}function Lo(e,t,n){let r=new Set(e.starters),i=null;for(let[a,o]of Object.entries(e.players_points??{})){if(r.has(a))continue;let s=Fo(a,n);s&&e.starters.forEach((r,c)=>{let l=t[c];if(!l||l===`BN`||!(l===s||l===`FLEX`&&Po.has(s)))return;let u=e.starters_points[c]??0,d=o-u;if(!(d<No)&&(!i||d>i.gain)){let e=Io(a,n);i={name:e,gain:d,message:`${e} would have added ${d.toFixed(1)}`}}})}return i}var Ro={6:2},zo=6;function Bo(e,t){return t.find(t=>t.rosterId===e)}function Vo(e,t,n){if(!e.length)return null;let r=Ro[n];if(r!=null&&e.some(e=>e.matchupId===r))return r;let i=null,a=1/0;for(let n of e){let e=Bo(n.teamA.rosterId,t),r=Bo(n.teamB.rosterId,t);if(!e||!r||e.rank>zo||r.rank>zo)continue;let o=Math.abs(e.wins-r.wins)+Math.abs(e.losses-r.losses),s=e.rank+r.rank,c=o*100+s;c<a&&(a=c,i=n)}return i?i.matchupId:e.reduce((e,t)=>t.margin<e.margin?t:e).matchupId}var Ho=40,V=3;function H(e,t){return t[e]?.full_name?.trim()||`Player`}function Uo(e,t){let n=null;return e.starters.forEach((r,i)=>{let a=e.starters_points[i]??0;(!n||a>n.points)&&(n={name:H(r,t),points:a})}),n}function Wo(e,t){return t.find(t=>t.rosterId===e)?.rank??99}function Go(e,t,n,r,i,a){let o=n>=r,s=[],c=o?i:a,l=o?e:t,u=o?a:i,d=o?t:e;return c&&s.push(`${l}: ${c.name} ${c.points.toFixed(2)}`),u&&s.push(`${d}: ${u.name} ${u.points.toFixed(2)}`),s}function Ko(e){if(e.length)return e.length===1?`Top scorer — ${e[0]}`:`Top scorers — ${e.join(` · `)}`}function qo(e){return Math.abs(e).toFixed(2)}function Jo(e,t){return qo(e-t)}function Yo(e,t){return e===0&&t===0}function Xo(e,t,n,r,i,a){let o=n>=r?e:t,s=n>=r?t:e,c=Jo(n,r);return a?Yo(n,r)?`Not started`:`${o} is leading ${s} by ${c} points.`:`${o} topped ${s} by ${c} points.${i.length?` ${i.join(` · `)}.`:``}`}function Zo(e,t,n,r){let{rosterPositions:i,preWeekStandings:a,isWeekFinal:o,week:s=0}=r,c=new Map;for(let t of e){let e=c.get(t.matchup_id)??[];e.push(t),c.set(t.matchup_id,e)}let l=[];for(let[e,r]of c){if(r.length<2)continue;let[s,c]=r,u=t.get(s.roster_id),d=t.get(c.roster_id),f=Math.abs(s.points-c.points),p=s.points>=c.points?s.roster_id:c.roster_id,m=[];if(o&&f>=Ho&&m.push(`Blowout`),o){let e=Wo(s.roster_id,a),t=Wo(c.roster_id,a);(s.points>=c.points?e:t)-(s.points>=c.points?t:e)>=V&&m.push(`Upset`)}let h=Uo(s,n),g=Uo(c,n),_=Go(u?.teamName??`Team A`,d?.teamName??`Team B`,s.points,c.points,h,g);l.push({matchupId:e,teamA:{rosterId:s.roster_id,teamName:u?.teamName??`Team ${s.roster_id}`,points:s.points,topScorer:h,benchMiss:Lo(s,i,n)},teamB:{rosterId:c.roster_id,teamName:d?.teamName??`Team ${c.roster_id}`,points:c.points,topScorer:g,benchMiss:Lo(c,i,n)},margin:f,winnerRosterId:p,tags:m,narrative:Xo(u?.teamName??`Team A`,d?.teamName??`Team B`,s.points,c.points,m,!o),scorerLines:_,starsLine:Ko(_),isMatchupOfTheWeek:!1})}if(l.length){let e=Vo(l,a,s),t=l.find(t=>t.matchupId===e);t&&(t.isMatchupOfTheWeek=!0)}return l.sort((e,t)=>e.matchupId-t.matchupId)}function Qo(e){return e?.length?e.some(e=>e.starters?.length>0):!1}var $o={Waivers:20,Predictions:30,Thursday:40,Saturday:50,Sunday:60,"Monday Morning":70,"Monday Night":80,Final:90,Correction:100},es={Predictions:`Predictions`,Waivers:`Waivers`,Thursday:`Thursday`,Saturday:`Saturday`,Sunday:`Sunday`,"Monday Morning":`Monday`,"Monday Night":`Monday Night`,Final:`Final`,Correction:`Correction`};function ts(e){return es[e]}function ns(e,t){return e.week===t.week&&e.week>=4}function rs(e,t){let n=ns(e,t),r=jo(e.postedAt),i=jo(t.postedAt);if(r!==i)return n?i-r:r-i;let a=$o[e.label]??50,o=$o[t.label]??50;return a===o?n?t.index-e.index:e.index-t.index:n?o-a:a-o}function is(e){return[...e].sort(rs)}function as(e,t){return is(e.filter(e=>e.week===t))}function os(e){return e.replace(/^#+\s*/,``).replace(/\*\*([^*]+)\*\*/g,`$1`).replace(/\*([^*]+)\*/g,`$1`).trim()}function ss(e,t=3,n){let r=n?os(n).toLowerCase():``,i=e.split(`
`).map(os).filter(e=>e.length>0&&e!==`⸻`&&!e.startsWith(`---`)&&!/^🦬+$/.test(e));return(r&&i[0]?.toLowerCase()===r?i.slice(1):i).slice(0,t).join(` `)}var cs={weeks:[{week:2,label:`Crystal ball`,picks:[{matchup:`Matt vs Steven`,pick:`Matt`,actualWinner:`Steven`,correct:!1},{matchup:`Crooke vs Hady`,pick:`Crooke`,actualWinner:`Hady`,correct:!1},{matchup:`Mauricio vs Narking`,pick:`Mauricio`,actualWinner:`Narking`,correct:!1},{matchup:`Kayser vs Danny`,pick:`Kayser`,actualWinner:`Kayser`,correct:!0},{matchup:`Frankie vs Eric`,pick:`Frankie`,actualWinner:`Eric`,correct:!1},{matchup:`Jamil vs Manny`,pick:`Jamil`,actualWinner:`Manny`,correct:!1}]},{week:4,label:`Who's actually good?`,picks:[{matchup:`Narking vs Steven`,pick:`Steven`,actualWinner:`Steven`,correct:!0},{matchup:`Kayser vs Frankie`,pick:`Kayser`,actualWinner:`Frankie`,correct:!1},{matchup:`Hady vs Manny`,pick:`Manny`,actualWinner:`Hady`,correct:!1},{matchup:`Jamil vs Matt`,pick:`Matt`,actualWinner:`Jamil`,correct:!1},{matchup:`Mauricio vs Eric`,pick:`Eric`,actualWinner:`Mauricio`,correct:!1},{matchup:`Danny vs Crooke`,pick:`Crooke`,actualWinner:`Danny`,correct:!1}]}]};function ls({week:e}){let t=cs.weeks.find(t=>t.week===e);if(!t)return null;let n=t.picks.filter(e=>e.correct).length,r=t.picks.length;return(0,B.jsxs)(`div`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-4 py-3 text-sm`,children:[(0,B.jsxs)(`p`,{className:`font-semibold text-[var(--gwb-accent)]`,children:[`Crystal ball — Week `,e,`: `,n,` of `,r]}),(0,B.jsx)(`ul`,{className:`mt-2 space-y-1 text-[var(--gwb-muted)]`,children:t.picks.map(e=>(0,B.jsxs)(`li`,{children:[e.matchup,`: picked `,e.pick,e.correct?` ✓`:` (won ${e.actualWinner})`]},e.matchup))})]})}var us=ko.recaps;function ds({week:e,focusRecapId:t,onFocusHandled:n}){let r=(0,v.useMemo)(()=>as(us,e),[e]);return(0,v.useEffect)(()=>{if(!t)return;let e=document.getElementById(`commissioner-recap-${t}`);if(!e)return;let r=e.querySelector(`details`);r&&(r.open=!0),e.scrollIntoView({behavior:`smooth`,block:`start`}),n?.()},[t,e,n]),(0,B.jsxs)(`div`,{className:`space-y-4`,children:[(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[ko.label,` — timeline for NFL Week `,e,`. Tap a post to read the full recap.`]}),(0,B.jsx)(ls,{week:e}),r.length===0?(0,B.jsxs)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-sm text-[var(--gwb-muted)]`,children:[`No commissioner recaps for Week `,e,` yet.`]}):(0,B.jsx)(`ol`,{className:`relative space-y-2 border-l border-[var(--gwb-border)] pl-4`,children:r.map(e=>(0,B.jsxs)(`li`,{id:`commissioner-recap-${e.id}`,className:`relative`,children:[(0,B.jsx)(`span`,{className:`absolute -left-[1.125rem] top-4 h-2 w-2 rounded-full bg-[var(--gwb-accent)]`,"aria-hidden":!0}),(0,B.jsxs)(`details`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)]`,children:[(0,B.jsx)(`summary`,{className:`cursor-pointer list-none px-4 py-3 marker:content-none [&::-webkit-details-marker]:hidden`,children:(0,B.jsxs)(`span`,{className:`flex flex-col gap-2`,children:[(0,B.jsxs)(`span`,{className:`flex flex-wrap items-center gap-2`,children:[(0,B.jsx)(`span`,{className:`rounded-full bg-[#243040] px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:ts(e.label)}),e.reconstructed&&(0,B.jsx)(`span`,{className:`rounded-full bg-[#243040] px-2 py-0.5 text-xs font-normal uppercase tracking-wide text-[var(--gwb-muted)]`,children:`reconstructed`}),(0,B.jsx)(`time`,{className:`text-xs text-[var(--gwb-muted)]`,dateTime:e.postedAt,children:Mo(e.postedAt)})]}),(0,B.jsx)(`span`,{className:`font-medium leading-snug`,children:e.title}),(0,B.jsx)(`span`,{className:`text-sm leading-relaxed text-[var(--gwb-muted)] line-clamp-3`,children:ss(e.bodyMarkdown,3,e.title)})]})}),(0,B.jsxs)(`div`,{className:`commissioner-recap-prose border-t border-[var(--gwb-border)] px-4 py-4 text-sm leading-relaxed text-[var(--gwb-text)]`,children:[(0,B.jsx)(wo,{children:e.bodyMarkdown}),e.id===`recap-8`&&(0,B.jsx)(`p`,{className:`mt-3 text-xs text-[var(--gwb-muted)]`,children:`Final score made the mulligan unnecessary. See Mulligans.`})]})]})]},e.id))})]})}var fs=`1389375326257184768`,ps=`https://api.sleeper.app/v1`,ms=`gwb_players_nfl_v1`,hs={holderUserId:`475847480039174144`,holderName:`Frankie`,lossesWithoutWin:9,season:2015,renameAtLosses:10},gs={[hs.holderUserId]:hs.holderName},_s={"401754707162333184":`Danny`,"429321092230815744":`Mauricio`,"427945970563559424":`Narking`,"475769424679268352":`Kayser`,"420639669546385408":`Eric`,"429316063394541568":`Hady`,"475825464573685760":`Steven`,"427930731889565696":`Crooke`,"475828957426479104":`Manny`,"427903132685574144":`Jamil`,"475847480039174144":`Frankie`,"427906596501213184":`Matt`},vs=new Set(Object.keys(_s)),ys={1:`Danny`,2:`Mauricio`,3:`Narking`,4:`Kayser`,5:`Eric`,6:`Hady`,7:`Steven`,8:`Crooke`,9:`Manny`,10:`Jamil`,11:`Frankie`,12:`Matt`};function bs(e,t){return e&&vs.has(e)?_s[e]??t:t}function xs(e,t=``){return ys[e]??t}function Ss(e,t,n){return n?bs(n,t):xs(e,t)}function Cs(e){let t=new Map;for(let n of e){let e=t.get(n.matchup_id)??[];e.push(n),t.set(n.matchup_id,e)}let n=[];for(let[e,r]of t){if(r.length<2)continue;let t=[...r].sort((e,t)=>e.roster_id-t.roster_id);n.push({matchupId:e,home:t[0],away:t[1]})}return n.sort((e,t)=>e.matchupId-t.matchupId)}function ws(e){return e.filter(e=>e!==`BN`&&e!==`IR`&&e!==`TAXI`&&e!==`REC`)}function Ts(e){return!e||e===`0`}function Es(e){return/^[A-Z]{2,4}$/.test(e)}function Ds(e,t){if(Ts(e))return`Empty`;if(Es(e))return e;let n=t[e];return n?n.full_name:`Player`}function Os(e,t){if(Ts(e))return`—`;if(Es(e))return`DEF`;let n=t[e];return n?`${n.position??`—`} · ${n.team??`—`}`:`—`}function ks(e,t,n){if(Ts(t))return 0;let r=e.players_points?.[t];return typeof r==`number`?r:n!==null&&e.starters_points?.[n]!=null?e.starters_points[n]??0:0}function As(e){let t=new Set(e.starters??[]);return(e.players??[]).filter(e=>!Ts(e)&&!t.has(e))}function js(e){return As(e).reduce((t,n)=>t+ks(e,n,null),0)}function Ms(e,t){let n=t.get(e);return n?Ss(e,n.displayName):`Team ${e}`}function Ns(e,t){return e.points>t.points?e.roster_id:t.points>e.points?t.roster_id:null}function Ps(e){let t=new Set;for(let n of e){if(n.status===`complete`)continue;let e=n.metadata?.home_team,r=n.metadata?.away_team;e&&t.add(e),r&&t.add(r)}return t}function Fs(e,t){return Ts(e)?null:Es(e)?e:t[e]?.team??null}function Is(e,t,n){for(let r of e.starters??[]){let e=Fs(r,t);if(e&&n.has(e))return!0}return!1}function Ls(e,t,n,r){let i=Ps(r);return!(Is(e,n,i)||Is(t,n,i)||e.points===0&&t.points===0&&!(e.starters?.some((t,n)=>(e.starters_points[n]??0)>0)||t.starters?.some((e,n)=>(t.starters_points[n]??0)>0)))}function Rs(e,t,n,r){let i=new Set;for(let{home:a,away:o}of Cs(t))Ls(a,o,n,r)&&i.add(`${e}-${a.matchup_id}`);return i}function zs(e){if(!e)return null;let t=e.trim();return t?t.startsWith(`http://`)||t.startsWith(`https://`)?t:`https://sleepercdn.com/avatars/thumbs/${t}`:null}function Bs(e,t){return e?.trim()||zs(t)}function Vs(e){if(!e)return!0;let t=e.trim();return!t||!/[a-zA-Z0-9]/.test(t)}function Hs(e,t){let n=(e?.metadata?.team_name)?.trim();return n&&!Vs(n)?n:e?.display_name?.trim()?e.display_name.trim():`Team ${t}`}function Us(e,t){let n=new Map(e.map(e=>[e.user_id,e])),r=new Map;for(let e of t){let t=e.owner_id?n.get(e.owner_id):void 0;r.set(e.roster_id,{rosterId:e.roster_id,userId:e.owner_id??``,displayName:t?.display_name?.trim()??`Roster ${e.roster_id}`,teamName:Hs(t,e.roster_id),sleeperMetadataAvatar:t?.metadata?.avatar??null,sleeperUserAvatar:t?.avatar??null,avatarUrl:Bs(t?.metadata?.avatar??null,t?.avatar??null),avatarThumbUrl:zs(t?.avatar??null)})}return r}function Ws(e){return e.fpts+e.fpts_decimal/100}function Gs(e){return e.fpts_against+e.fpts_against_decimal/100}function Ks(e){if(e.length===0)return``;let t=e[e.length-1],n=0;for(let r=e.length-1;r>=0&&e[r]===t;r--)n++;return`${t}${n}`}function qs(e){let t=e.trim();if(!t)return``;let n=/^(\d+)([WLT])$/i.exec(t);return n?`${n[2].toUpperCase()}${n[1]}`:t}function Js(e){let t=[...e];return t.sort((e,t)=>t.wins===e.wins?t.pointsFor===e.pointsFor?e.pointsAgainst-t.pointsAgainst:t.pointsFor-e.pointsFor:t.wins-e.wins),t.map((e,t)=>({rank:t+1,rosterId:e.rosterId,teamName:e.teamName,displayName:e.displayName,wins:e.wins,losses:e.losses,ties:e.ties,pointsFor:e.pointsFor,pointsAgainst:e.pointsAgainst,streak:e.streak}))}function Ys(e,t,n){let r=new Map;for(let e of t.keys())r.set(e,{wins:0,losses:0,ties:0,pointsFor:0,pointsAgainst:0,outcomes:[]});for(let t=1;t<=n;t++){let n=e.get(t);if(!n?.length)continue;let i=new Map;for(let e of n){let t=i.get(e.matchup_id)??[];t.push(e),i.set(e.matchup_id,t)}for(let e of i.values()){if(e.length!==2)continue;let[t,n]=e,i=r.get(t.roster_id),a=r.get(n.roster_id);i&&a&&(i.pointsFor+=t.points,i.pointsAgainst+=n.points,a.pointsFor+=n.points,a.pointsAgainst+=t.points,t.points>n.points?(i.wins++,a.losses++,i.outcomes.push(`W`),a.outcomes.push(`L`)):n.points>t.points?(a.wins++,i.losses++,a.outcomes.push(`W`),i.outcomes.push(`L`)):(i.ties++,a.ties++,i.outcomes.push(`T`),a.outcomes.push(`T`)))}}return Js([...t.entries()].map(([e,t])=>{let n=r.get(e);return{rosterId:e,teamName:t.teamName,displayName:t.displayName,wins:n.wins,losses:n.losses,ties:n.ties,pointsFor:n.pointsFor,pointsAgainst:n.pointsAgainst,streak:Ks(n.outcomes)}}))}function Xs(e,t){return Js(e.map(e=>{let n=t.get(e.roster_id),r=e.settings.wins??0,i=e.settings.losses??0,a=e.settings.ties??0;return{rosterId:e.roster_id,teamName:n?.teamName??`Team ${e.roster_id}`,displayName:n?.displayName??``,wins:r,losses:i,ties:a,pointsFor:Ws(e.settings),pointsAgainst:Gs(e.settings),streak:qs(e.metadata?.streak??``)}}))}function Zs(e){let t=e.ties?`-${e.ties}`:``;return`${e.wins}-${e.losses}${t}`}var Qs=[1,2,3,4,5,6,7,8,9,10],$s=[{week:3,recapId:`recap-10`,quote:`The Frankie Zone is in full survival mode.`},{week:3,recapId:`recap-13`,quote:`The Frankie Zone has officially received statehood.`},{week:3,recapId:`recap-12`,quote:`Automatic first down for the Frankie Zone.`},{week:4,recapId:`recap-14`,quote:`Frankie IS STILL TRYING TO ESCAPE THE ZONE`},{week:4,recapId:`recap-14`,quote:`The Frankie Zone becomes a UNESCO World Heritage Site.`},{week:5,recapId:`recap-16`,quote:`The Frankie Zone may have closed for one week. Property values have collapsed again.`}];function ec(e){return Math.max(1,e-1)}function tc(e,t=2){return{collisions:e.slice(0,t),moreCount:Math.max(0,e.length-t)}}function nc(e,t){return gs[e]??t.split(/\s+/)[0]??t}function rc(e){return`THE ${e.toUpperCase()} ZONE`}function ic(e){return`${e} Zone`}function ac(e,t){let{completedThroughWeek:n,partialWeek:r,finalizedMatchupKeys:i}=t;return r!==void 0&&e>=r?{completedThroughWeek:n,partialWeek:r,finalizedMatchupKeys:i}:{completedThroughWeek:Math.min(n,e)}}function oc(e,t,n){let r=0,i=Math.max(n.completedThroughWeek,n.partialWeek??0);for(let a=1;a<=i;a++)lc(e,a,t,n)===`W`&&r++;return r}function sc(e,t,n){let r=0,i=Math.max(n.completedThroughWeek,n.partialWeek??0);for(let a=1;a<=i;a++)lc(e,a,t,n)===`L`&&r++;return r}function cc(e,t){return e<=t.completedThroughWeek||t.partialWeek===e&&!!t.finalizedMatchupKeys?.size}function lc(e,t,n,r){if(!cc(t,r))return null;let i=n.get(t);if(!i?.length)return null;let a=i.find(t=>t.roster_id===e);if(!a)return null;let o=i.find(t=>t.matchup_id===a.matchup_id&&t.roster_id!==e);if(!o)return null;if(r.partialWeek===t&&t>r.completedThroughWeek){let e=`${t}-${a.matchup_id}`;if(!r.finalizedMatchupKeys?.has(e))return null}return a.points===0&&o.points===0&&!a.starters?.some((e,t)=>(a.starters_points[t]??0)>0)?null:a.points>o.points?`W`:o.points>a.points?`L`:`T`}function uc(e,t,n,r){return Js([...t.entries()].map(([t,i])=>{let a=oc(t,e,r),o=sc(t,e,r),s=0,c=0,l=[],u=Math.max(n,r.partialWeek??0);for(let n=1;n<=u;n++){let i=lc(t,n,e,r);if(!i)continue;let a=e.get(n),o=a?.find(e=>e.roster_id===t),u=a?.find(e=>o&&e.matchup_id===o.matchup_id&&e.roster_id!==t);o&&u&&(s+=o.points,c+=u.points,l.push(i))}let d=l.length===0?``:(()=>{let e=l[l.length-1],t=0;for(let n=l.length-1;n>=0&&l[n]===e;n--)t++;return`${e}${t}`})();return{rosterId:t,teamName:i.teamName,displayName:i.displayName,wins:a,losses:o,ties:0,pointsFor:s,pointsAgainst:c,streak:d}}))}function dc(e){let{completedThroughWeek:t,weekInProgress:n,selectedWeek:r,matchupsByWeek:i,players:a,nflWeekGames:o}=e;if(!n||r<=t||!a||!o?.length)return{completedThroughWeek:t};let s=i.get(r);if(!s?.length)return{completedThroughWeek:t};let c=Rs(r,s,a,o);return c.size?{completedThroughWeek:t,partialWeek:r,finalizedMatchupKeys:c}:{completedThroughWeek:t}}function fc(e,t,n,r){let i=Math.max(r.completedThroughWeek,r.partialWeek??0);for(let a=1;a<=i;a++){let i=ac(a,r),o=oc(e,n,i),s=sc(e,n,i);if(o===0&&s>=t)return a}return null}function pc(e,t,n,r){let i=hs.renameAtLosses,a=null;for(let o of e){if(o.wins>0||o.losses<i)continue;let e=nc(t.get(o.rosterId)?.userId??``,o.displayName),s=fc(o.rosterId,i,n,r)??r.completedThroughWeek;(!a||s<a.week)&&(a={week:s,name:e})}return a?.name??hs.holderName}function mc(e,t,n){let r=[],i=Math.max(n.completedThroughWeek,n.partialWeek??0);for(let a of t.values()){let o=0;for(let s=1;s<=i;s++){let i=ac(s,n),c=oc(a.rosterId,e,i);if(o===0&&c===1){if((s<=1?0:sc(a.rosterId,e,ac(s-1,n)))<1){o=c;continue}let i=e.get(s),l=i?.find(e=>e.roster_id===a.rosterId),u=i?.find(e=>l&&e.matchup_id===l.matchup_id&&e.roster_id!==a.rosterId),d=u?t.get(u.roster_id):void 0,f=Ss(a.rosterId,a.displayName),p=u?Ss(u.roster_id,d?.displayName??d?.teamName??`opponent`):`opponent`,m=l?.points??0;r.push({rosterId:a.rosterId,teamName:a.teamName,displayName:a.displayName,week:s,points:m,opponentLabel:p,line:`${f} escaped W${s} · ${m.toFixed(2)} vs ${p}`})}o=c}}return r.sort((e,t)=>e.week-t.week||e.teamName.localeCompare(t.teamName))}function hc(e){let t=new Map,n=new Map;for(let t of e){let e=n.get(t.matchup_id)??[];e.push(t),n.set(t.matchup_id,e)}for(let e of n.values())e.length===2&&(t.set(e[0].roster_id,e[1].roster_id),t.set(e[1].roster_id,e[0].roster_id));return t}function gc(e,t,n,r,i=18){for(let a=r;a<=i;a++){let r=t.get(a)?.get(e);if(r==null)continue;let i=n.get(r);return{rosterId:r,displayName:i?.displayName??`Roster ${r}`,teamName:i?.teamName??`Team ${r}`,record:i?Zs(i):`—`,week:a}}return null}function _c(e,t,n,r,i,a=15){let o=[],s=ec(a);for(let a=r;a<=s;a++){let r=t.get(a);if(!r)continue;let s=new Set;for(let t of e){let c=r.get(t);if(c==null||!e.has(c))continue;let l=[t,c].sort().join(`-`);if(s.has(l))continue;s.add(l);let u=n.get(t),d=n.get(c);o.push({week:a,weeksUntil:Math.max(0,a-i),rosterA:t,rosterB:c,labelA:Ss(t,u?.displayName??`Roster ${t}`),labelB:Ss(c,d?.displayName??`Roster ${c}`)})}}return o.sort((e,t)=>e.week-t.week)}function vc(e){let t=new Map;for(let[n,r]of e)t.set(n,hc(r));return t}function yc(e,t,n,r){let i=`${e} STILL WINLESS · AFTER WEEK ${t}`;return n?`${i} · WEEK ${r} IN PROGRESS`:i}function bc(e,t){return`YOU ARE HERE · ${`0-${e}`}${t?` · UP NEXT`:``}`}function xc(e){let t=hs.renameAtLosses-e;return t<=0?`RECORD BROKEN — ZONE RENAMED`:t===1?`1 loss from breaking the record`:`${t} losses from breaking the record`}function Sc(e){let{teams:t,matchupsByWeek:n,scheduleByWeek:r,completedThroughWeek:i,selectedWeek:a,weekInProgress:o,players:s,nflWeekGames:c,playoffWeekStart:l=15}=e,u=dc({completedThroughWeek:i,weekInProgress:o,selectedWeek:a,matchupsByWeek:n,players:s,nflWeekGames:c}),d=uc(n,t,i,u),f=u.completedThroughWeek,p=u.partialWeek!==void 0&&u.partialWeek>i,m=pc(d,t,n,u),h=d.filter(e=>e.wins===0).sort((e,t)=>t.losses-e.losses||e.pointsFor-t.pointsFor),g=new Map(d.map(e=>[e.rosterId,e])),_=p?(u.partialWeek??i)+1:i+1,v=p?u.partialWeek??a:i,y=[...t.values()].find(e=>e.userId===hs.holderUserId)?.rosterId,b=y?d.find(e=>e.rosterId===y):void 0,x=b?Zs(b):null,S=new Set(h.map(e=>e.rosterId)),C=h.map(e=>({rosterId:e.rosterId,displayName:e.displayName,teamName:e.teamName,wins:e.wins,losses:e.losses,pointsFor:e.pointsFor,record:Zs(e),lossesToRecord:Math.max(0,hs.renameAtLosses-e.losses),nextOpponent:gc(e.rosterId,r,g,_)})),w=mc(n,t,u),{collisions:T,moreCount:E}=tc(_c(S,r,t,_,v,l));return{zoneName:m,heroTitle:rc(m),tabLabel:ic(m),censusLine:yc(h.length,f,o,a),weekInProgressNote:p?`Week ${u.partialWeek} in progress — zone updated for finalized matchups only.`:o?`Week ${a} in progress — zone updates when matchups finalize.`:null,residents:C,escapes:w,collisions:T,moreCollisionsCount:E,isEmpty:h.length===0,frankieRecordLabel:x,throughWeek:p?u.partialWeek??f:f}}function Cc(e,t,n){let r=new Map(e);return r.set(t,hc(n)),r}var wc={width:1080,height:1350};function Tc(e,t){return{id:e,title:t,basename:e,...wc}}var Ec=[{id:`results-w4-m2`,title:`Frankie 144.8 – Kayser 128.4`},{id:`results-w1-m5`,title:`Steven 199.4 – Frankie 135.4`},{id:`results-w2-m6`,title:`Eric 142.7 – Frankie 105.2`},{id:`results-w3-m6`,title:`Jamil 113.6 – Frankie 95.8`}];function Dc(){return Ec.map(e=>Tc(e.id,e.title))}async function Oc(e){let t=await fetch(`${ps}${e}`);if(!t.ok)throw Error(`Sleeper API ${e}: ${t.status}`);return t.json()}function kc(){return Oc(`/state/nfl`)}function Ac(e,t,n=`regular`){return Oc(`/scores/nfl/${n}/${e}/${t}`)}function jc(e=fs){return Oc(`/league/${e}`)}function Mc(e=fs){return Oc(`/league/${e}/users`)}function Nc(e=fs){return Oc(`/league/${e}/rosters`)}function Pc(e,t=fs){return Oc(`/league/${t}/matchups/${e}`)}function Fc(e,t=fs){return Oc(`/league/${t}/transactions/${e}`)}async function Ic(e,t=fs){return e<1?[]:(await Promise.all(Array.from({length:e},(e,n)=>Fc(n+1,t)))).flat()}async function Lc(e,t=fs){let n=new Map,r=Array.from({length:e},(e,t)=>t+1),i=await Promise.all(r.map(e=>Pc(e,t).then(t=>({w:e,rows:t}))));for(let{w:e,rows:t}of i)t?.length&&t.some(e=>e.points>0||e.starters?.length)&&n.set(e,t);return n}async function Rc(e,t,n=fs){let r=new Map;if(t<e)return r;let i=Array.from({length:t-e+1},(t,n)=>e+n),a=await Promise.all(i.map(e=>Pc(e,n).then(t=>({w:e,rows:t}))));for(let{w:e,rows:t}of a)t?.length&&r.set(e,t);return r}var zc=12,Bc=18;function Vc(e){return Oc(`/league/${e}/winners_bracket`)}function Hc(e){return Oc(`/league/${e}/losers_bracket`)}async function Uc(e=fs){let t=[],n=!1,r=e,i=0;for(;r&&i<zc;)try{let e=await jc(r),[n,a]=await Promise.all([Mc(r),Nc(r)]),o=Us(n,a),[s,c,l]=await Promise.all([Ic(Bc,r),Vc(r).catch(()=>null),Hc(r).catch(()=>null)]);t.push({league:e,rosters:a,teams:o,transactions:s,winnersBracket:c,losersBracket:l}),r=e.previous_league_id??null,i++}catch{i>0&&(n=!0);break}return{bundles:t,priorSeasonsFailed:n}}var Wc=[],Gc=`/gwb-fe006a16/`;function Kc(e,t,n){return`${Gc}slides/${e}.${t}.${n}`}async function qc(e){let t=Kc(e,`full`,`jpg`),n=await fetch(t);if(!n.ok)throw Error(`Could not load full slide`);return n.blob()}async function Jc(e,t){try{let n=await qc(e),r=new File([n],`${e}.jpg`,{type:n.type||`image/jpeg`});if(typeof navigator.share==`function`&&(!navigator.canShare||navigator.canShare({files:[r]})))return await navigator.share({files:[r],title:t}),`shared`;let i=URL.createObjectURL(n),a=document.createElement(`a`);return a.href=i,a.download=`${e}.jpg`,a.click(),URL.revokeObjectURL(i),`downloaded`}catch{return`error`}}var Yc=48,Xc=`button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])`;function Zc({slides:e,index:t,onClose:n,onIndexChange:r,returnFocusRef:i}){let a=(0,v.useRef)(null),o=(0,v.useRef)(null),s=(0,v.useRef)(null),[c,l]=(0,v.useState)(!1),[u,d]=(0,v.useState)(`idle`),f=e[t],p=(0,v.useCallback)(()=>{t>0&&r(t-1)},[t,r]),m=(0,v.useCallback)(()=>{t<e.length-1&&r(t+1)},[t,r,e.length]);(0,v.useEffect)(()=>{let e=document.body.style.overflow;return document.body.style.overflow=`hidden`,a.current?.focus(),()=>{document.body.style.overflow=e,i?.current?.focus()}},[i]),(0,v.useEffect)(()=>{l(!1),d(`idle`)},[f?.basename]),(0,v.useEffect)(()=>{let e=e=>{if(e.key===`Escape`)e.preventDefault(),n();else if(e.key===`ArrowLeft`)e.preventDefault(),p();else if(e.key===`ArrowRight`)e.preventDefault(),m();else if(e.key===`Tab`&&a.current){let t=[...a.current.querySelectorAll(Xc)].filter(e=>!e.hasAttribute(`disabled`));if(!t.length)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())}};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[n,p,m]);let h=e=>{s.current=e.changedTouches[0]?.clientX??null},g=e=>{let t=s.current,n=e.changedTouches[0]?.clientX;if(s.current=null,t==null||n==null)return;let r=n-t;r>Yc?p():r<-48&&m()},_=(0,v.useCallback)(async()=>{let e=o.current;if(e){try{typeof e.decode==`function`&&await e.decode()}catch{}e.naturalWidth>0&&l(!0)}},[]),y=(0,v.useCallback)(async()=>{if(f){d(`busy`);try{let e=await qc(f.basename),t=new File([e],`${f.basename}.jpg`,{type:e.type||`image/jpeg`});if(typeof navigator.share==`function`&&(!navigator.canShare||navigator.canShare({files:[t]}))){await navigator.share({files:[t],title:f.title}),d(`done`);return}let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=`${f.basename}.jpg`,r.rel=`noopener`,document.body.appendChild(r),r.click(),r.remove(),URL.revokeObjectURL(n),d(`done`)}catch{d(`error`)}}},[f]);if(!f)return null;let b=Kc(f.basename,`full`,`webp`),x=Kc(f.basename,`full`,`jpg`),S=u===`busy`?`Saving…`:u===`done`?`Saved`:u===`error`?`Try again`:`Save image`;return(0,B.jsxs)(`div`,{ref:a,role:`dialog`,"aria-modal":`true`,"aria-label":`Slide ${t+1} of ${e.length}: ${f.title}`,tabIndex:-1,className:`fixed inset-0 z-50 flex flex-col bg-black/92 backdrop-blur-sm`,onClick:e=>{e.target===e.currentTarget&&n()},onTouchStart:h,onTouchEnd:g,children:[(0,B.jsxs)(`div`,{className:`flex shrink-0 flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6`,children:[(0,B.jsxs)(`p`,{className:`text-sm text-white/80`,children:[(0,B.jsxs)(`span`,{className:`block sm:inline`,children:[t+1,` / `,e.length]}),(0,B.jsxs)(`span`,{className:`mt-0.5 block truncate sm:mt-0 sm:inline`,children:[(0,B.jsx)(`span`,{className:`hidden sm:inline`,children:` · `}),f.title]})]}),(0,B.jsxs)(`div`,{className:`flex shrink-0 items-center justify-end gap-2`,children:[(0,B.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-lg border border-white/25 px-3 py-2 text-sm font-medium text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gwb-accent)] disabled:opacity-50`,onClick:()=>void y(),disabled:u===`busy`,"aria-label":`Save or share full size slide image`,children:S}),(0,B.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-lg border border-white/20 px-3 py-2 text-sm font-medium text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gwb-accent)]`,onClick:n,"aria-label":`Close slide viewer`,children:`Close`})]})]}),(0,B.jsxs)(`div`,{className:`relative flex min-h-0 flex-1 items-center justify-center px-14 pb-4 pt-2 sm:px-20`,children:[(0,B.jsx)(`button`,{type:`button`,className:`absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/25 bg-black/50 p-3 text-white hover:bg-black/70 disabled:opacity-30 sm:left-4`,onClick:p,disabled:t===0,"aria-label":`Previous slide`,children:(0,B.jsx)(`span`,{"aria-hidden":`true`,children:`‹`})}),(0,B.jsxs)(`div`,{className:`relative z-10 flex max-h-[min(78dvh,900px)] w-full max-w-[min(100%,720px)] items-center justify-center`,children:[!c&&(0,B.jsx)(`div`,{className:`absolute inset-0 flex items-center justify-center text-sm text-white/50`,"aria-hidden":`true`,children:`Loading slide…`}),(0,B.jsx)(`img`,{ref:o,src:x,srcSet:`${b} ${f.width}w`,sizes:`(max-width: 720px) 100vw, 720px`,alt:f.title,width:f.width,height:f.height,decoding:`async`,fetchPriority:`high`,className:`block max-h-[min(78dvh,900px)] w-auto max-w-full object-contain transition-opacity duration-150 ${c?`opacity-100`:`opacity-0`}`,draggable:!1,onLoad:()=>{_()},onError:e=>{let t=e.currentTarget;t.src.endsWith(`.jpg`)||(t.removeAttribute(`srcset`),t.src=x)}},f.basename)]}),(0,B.jsx)(`button`,{type:`button`,className:`absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/25 bg-black/50 p-3 text-white hover:bg-black/70 disabled:opacity-30 sm:right-4`,onClick:m,disabled:t===e.length-1,"aria-label":`Next slide`,children:(0,B.jsx)(`span`,{"aria-hidden":`true`,children:`›`})})]})]})}var Qc=540,$c=675;function el({losses:e}){return(0,B.jsx)(`div`,{className:`pb-1`,children:(0,B.jsx)(`ol`,{className:`flex flex-wrap gap-1.5`,"aria-label":`Winless path tracker`,children:Qs.map(t=>{let n=t===e,r=t===hs.lossesWithoutWin,i=t===hs.renameAtLosses;return(0,B.jsxs)(`li`,{className:`flex flex-col items-center rounded-lg border px-2 py-2 text-center ${n?`border-teal-400/70 bg-teal-950/40`:`border-[var(--gwb-border)] bg-[#0d1319]`}`,children:[(0,B.jsxs)(`span`,{className:`font-['Bebas Neue'] text-lg leading-none ${n?`text-teal-300`:`text-[var(--gwb-muted)]`}`,children:[`0-`,t]}),r&&(0,B.jsx)(`span`,{className:`mt-1 max-w-[4.5rem] text-[0.55rem] font-semibold uppercase leading-tight text-[var(--gwb-accent)]`,children:`Frankie's record (2015)`}),i&&(0,B.jsx)(`span`,{className:`mt-1 max-w-[4.5rem] text-[0.55rem] font-semibold uppercase leading-tight text-red-300`,children:`Zone renamed`}),n&&(0,B.jsx)(`span`,{className:`mt-1 text-[0.6rem] font-bold uppercase tracking-wide text-teal-300`,children:`Here`})]},t)})})})}function tl({collision:e}){let t=e.weeksUntil===0?`THIS WEEK`:e.weeksUntil===1?`1 WEEK TO THE COLLISION`:`${e.weeksUntil} WEEKS TO THE COLLISION`;return(0,B.jsxs)(`article`,{className:`rounded-xl border-2 border-[var(--gwb-accent)] bg-gradient-to-b from-amber-950/50 to-[var(--gwb-surface)] p-4`,children:[(0,B.jsx)(`p`,{className:`font-['Bebas Neue'] text-2xl tracking-wide text-[var(--gwb-accent)]`,children:t}),(0,B.jsxs)(`p`,{className:`mt-2 text-lg font-semibold leading-snug`,children:[e.labelA,` vs `,e.labelB]}),(0,B.jsxs)(`p`,{className:`mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--gwb-muted)]`,children:[`Week `,e.week,` they collide / Who survives?`]})]})}function nl({teams:e,matchupsByWeek:t,selectedWeek:n,completedThroughWeek:r,weekInProgress:i,nflState:a,players:o,ensurePlayers:s,deferralNote:c,playoffWeekStart:l,onOpenRecap:u,initialSlideId:d,onSlideUrlChange:f}){let[p,m]=(0,v.useState)(()=>vc(t)),h=(0,v.useRef)(new Set),[g,_]=(0,v.useState)(!1),[y,b]=(0,v.useState)(null),[x,S]=(0,v.useState)(null),C=(0,v.useMemo)(()=>Dc(),[]);(0,v.useEffect)(()=>{if(!i){b(null);return}s();let e=!1;return Ac(a.season,n,a.season_type).then(t=>{e||b(t)}).catch(()=>{e||b(null)}),()=>{e=!0}},[i,n,a.season,a.season_type,s]),(0,v.useEffect)(()=>{let e=[];for(let t of C)for(let n of[`webp`,`jpg`]){let r=document.createElement(`link`);r.rel=`preload`,r.as=`image`,r.href=Kc(t.basename,`thumb`,n),document.head.appendChild(r),e.push(r)}return()=>{for(let t of e)t.remove()}},[C]),(0,v.useEffect)(()=>{m(vc(t));for(let e of t.keys())h.current.add(e)},[t]),(0,v.useEffect)(()=>{let e=!1;return _(!1),(async()=>{let t=[];for(let e=1;e<=18;e++)h.current.has(e)||t.push(e);await Promise.all(t.map(async t=>{if(!e){h.current.add(t);try{let e=await Pc(t);if(!e?.length)return;m(n=>Cc(n,t,e))}catch{h.current.delete(t)}}})),e||_(!0)})(),()=>{e=!0}},[t]);let w=(0,v.useMemo)(()=>Sc({teams:e,matchupsByWeek:t,scheduleByWeek:p,completedThroughWeek:r,selectedWeek:n,weekInProgress:i,players:o,nflWeekGames:y,playoffWeekStart:l}),[e,t,p,r,n,i,o,y,l]),T=(0,v.useMemo)(()=>{let e=new Map;return C.forEach((t,n)=>e.set(t.id,n)),e},[C]),E=(0,v.useCallback)(e=>{S(e);let t=C[e];f?.(t?.id??null)},[C,f]),D=(0,v.useCallback)(()=>{S(null),f?.(null)},[f]);(0,v.useEffect)(()=>{if(!d)return;let e=T.get(d);e!=null&&S(e)},[d,T]);let O=(0,v.useMemo)(()=>{let e=new Map;for(let t of ko.recaps)e.set(t.id,t.title);return e},[]);return(0,B.jsxs)(`div`,{id:`frankie-zone-section`,className:`space-y-8`,children:[w.weekInProgressNote?(0,B.jsx)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:w.weekInProgressNote}):c&&(0,B.jsx)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:c}),(0,B.jsxs)(`header`,{className:`text-center`,children:[(0,B.jsx)(`h2`,{className:`font-['Anton'] text-4xl uppercase leading-tight text-[var(--gwb-accent)] sm:text-5xl`,children:w.heroTitle}),(0,B.jsx)(`p`,{className:`mt-2 font-['Bebas Neue'] text-lg tracking-[0.12em] text-[var(--gwb-text)] sm:text-xl`,children:w.censusLine})]}),w.isEmpty?(0,B.jsxs)(`div`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-8 text-center`,children:[(0,B.jsx)(`p`,{className:`font-['Bebas Neue'] text-2xl tracking-wide text-[var(--gwb-accent)]`,children:`ZONE EMPTY`}),(0,B.jsx)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:w.frankieRecordLabel?`Frankie is ${w.frankieRecordLabel} this season. The 0-${hs.lossesWithoutWin} mark from 2015 still stands in league lore.`:`Frankie's 0-${hs.lossesWithoutWin} record from 2015 still stands in league lore.`})]}):(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`section`,{"aria-labelledby":`fz-census-heading`,children:[(0,B.jsx)(`h3`,{id:`fz-census-heading`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Zone census`}),(0,B.jsx)(`ul`,{className:`space-y-3`,role:`list`,children:w.residents.map(e=>(0,B.jsx)(`li`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-4 py-3`,children:(0,B.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`p`,{className:`text-lg font-semibold`,children:Ss(e.rosterId,e.displayName)}),(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[e.teamName,(0,B.jsxs)(`span`,{className:`ml-1 text-xs`,title:`Sleeper: ${e.displayName}`,children:[`(@`,e.displayName,`)`]})]})]}),(0,B.jsxs)(`div`,{className:`text-right`,children:[(0,B.jsx)(`p`,{className:`font-['Bebas Neue'] text-2xl text-red-300`,children:e.record}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[e.pointsFor.toFixed(2),` PF`]})]})]})},e.rosterId))})]}),(!g||w.collisions.length>0||w.moreCollisionsCount>0)&&(0,B.jsxs)(`section`,{"aria-labelledby":`fz-collisions-heading`,children:[(0,B.jsx)(`h3`,{id:`fz-collisions-heading`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:`Collisions`}),g?w.collisions.length>0?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`ul`,{className:`space-y-3`,role:`list`,children:w.collisions.map(e=>(0,B.jsx)(`li`,{children:(0,B.jsx)(tl,{collision:e})},`${e.week}-${e.rosterA}-${e.rosterB}`))}),w.moreCollisionsCount>0&&(0,B.jsxs)(`p`,{className:`mt-2 text-xs text-[var(--gwb-muted)]`,children:[`+`,w.moreCollisionsCount,` more zone-vs-zone games this season`]})]}):(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:`No head-to-head collisions scheduled between current residents.`}):(0,B.jsx)(`p`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-4 py-3 text-sm text-[var(--gwb-muted)]`,"data-schedule-loading":!0,children:`Loading season schedule for collision watch…`})]}),(0,B.jsxs)(`section`,{"aria-labelledby":`fz-residents-heading`,children:[(0,B.jsx)(`h3`,{id:`fz-residents-heading`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`You are here`}),(0,B.jsx)(`ul`,{className:`space-y-6`,role:`list`,children:w.residents.map(e=>(0,B.jsxs)(`li`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[#0d1319] p-4`,children:[(0,B.jsxs)(`p`,{className:`font-medium`,children:[Ss(e.rosterId,e.displayName),` · `,e.teamName]}),(0,B.jsx)(`p`,{className:`mt-1 text-xs font-semibold uppercase tracking-wide text-teal-300`,children:bc(e.losses,!!e.nextOpponent)}),(0,B.jsx)(`div`,{className:`mt-3`,children:(0,B.jsx)(el,{losses:e.losses})}),(0,B.jsx)(`p`,{className:`mt-3 text-sm text-[var(--gwb-muted)]`,children:xc(e.losses)}),e.nextOpponent&&(0,B.jsxs)(`div`,{className:`mt-4 rounded-lg border border-teal-900/50 bg-teal-950/20 px-3 py-2`,children:[(0,B.jsxs)(`p`,{className:`text-xs font-semibold uppercase tracking-wide text-teal-300`,children:[`Up next · Week `,e.nextOpponent.week]}),(0,B.jsxs)(`p`,{className:`mt-1 font-medium`,children:[Ss(e.nextOpponent.rosterId,e.nextOpponent.displayName),` `,(0,B.jsxs)(`span`,{className:`text-[var(--gwb-muted)]`,children:[`(`,e.nextOpponent.record,`)`]})]}),(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:e.nextOpponent.teamName})]})]},e.rosterId))})]})]}),w.escapes.length>0&&(0,B.jsxs)(`section`,{"aria-labelledby":`fz-escape-heading`,children:[(0,B.jsx)(`h3`,{id:`fz-escape-heading`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Escape log`}),(0,B.jsx)(`ul`,{className:`space-y-2 text-sm`,role:`list`,children:w.escapes.map(e=>(0,B.jsx)(`li`,{className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2`,children:e.line},`${e.rosterId}-${e.week}`))})]}),(0,B.jsxs)(`section`,{"aria-labelledby":`fz-slides-heading`,children:[(0,B.jsx)(`h3`,{id:`fz-slides-heading`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Slides`}),(0,B.jsx)(`ul`,{className:`grid grid-cols-2 gap-2 sm:grid-cols-3`,role:`list`,children:C.map((e,t)=>{let n=Kc(e.basename,`thumb`,`jpg`);return(0,B.jsx)(`li`,{children:(0,B.jsxs)(`button`,{type:`button`,className:`group block w-full overflow-hidden rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] text-left transition hover:border-[var(--gwb-accent)]`,onClick:()=>E(t),"aria-label":`Open ${e.title}`,children:[(0,B.jsx)(`img`,{src:n,alt:``,width:Qc,height:$c,loading:`eager`,decoding:`sync`,fetchPriority:`high`,"data-fz-slide-thumb":e.id,className:`aspect-[4/5] w-full bg-[#0d1319] object-cover`}),(0,B.jsx)(`p`,{className:`truncate px-2 py-1.5 text-xs text-[var(--gwb-muted)]`,children:e.title})]})},e.id)})})]}),(0,B.jsxs)(`section`,{"aria-labelledby":`fz-lore-heading`,children:[(0,B.jsx)(`h3`,{id:`fz-lore-heading`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Zone lore`}),(0,B.jsx)(`ol`,{className:`space-y-3 border-l border-[var(--gwb-border)] pl-4`,children:$s.map(e=>(0,B.jsxs)(`li`,{className:`relative`,children:[(0,B.jsx)(`span`,{className:`absolute -left-[1.125rem] top-2 h-2 w-2 rounded-full bg-[var(--gwb-accent)]`,"aria-hidden":!0}),(0,B.jsxs)(`button`,{type:`button`,className:`w-full rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-4 py-3 text-left transition hover:border-[var(--gwb-accent)]`,onClick:()=>u(e.week,e.recapId),children:[(0,B.jsxs)(`p`,{className:`text-sm leading-snug`,children:[`“`,e.quote,`”`]}),(0,B.jsxs)(`p`,{className:`mt-2 text-xs text-[var(--gwb-muted)]`,children:[`Week `,e.week,O.get(e.recapId)?` · ${O.get(e.recapId)}`:``]})]})]},`${e.recapId}-${e.quote}`))})]}),x!==null&&(0,B.jsx)(Zc,{slides:C,index:x,onClose:D,onIndexChange:e=>{S(e),f?.(C[e]?.id??null)}})]})}function rl(){return(0,B.jsxs)(`footer`,{className:`mt-10 border-t border-[var(--gwb-border)] pt-4 text-xs leading-relaxed text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`p`,{className:`font-semibold text-[var(--gwb-text)]`,children:`Sound`}),(0,B.jsxs)(`p`,{children:[`"Impact Moderato", "Volatile Reaction", "Sneaky Snitch", and "Monkeys Spinning Monkeys" Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0,`,` `,(0,B.jsx)(`a`,{href:`https://creativecommons.org/licenses/by/4.0/`,className:`text-[var(--gwb-accent)] underline`,rel:`noopener noreferrer`,target:`_blank`,children:`https://creativecommons.org/licenses/by/4.0/`})]})]})}var il=864e5;function al(e){if(!e||typeof e!=`object`)return null;let t=String(e.first_name??``),n=String(e.last_name??``),r=e.full_name||`${t} ${n}`.trim()||`Unknown`;return{first_name:t,last_name:n,position:e.position??null,team:e.team??null,full_name:r}}function ol(){try{let e=localStorage.getItem(ms);if(!e)return null;let t=JSON.parse(e);return Date.now()-t.fetchedAt>il?null:t}catch{return null}}function sl(e){let t={fetchedAt:Date.now(),players:e};try{localStorage.setItem(ms,JSON.stringify(t))}catch{}}async function cl(e=!1){if(!e){let e=ol();if(e)return e.players}let t=await fetch(`${ps}/players/nfl`);if(!t.ok)throw Error(`Failed to load players (${t.status})`);let n=await t.json(),r={};for(let[e,t]of Object.entries(n)){let n=al(t);n&&(r[e]=n)}return sl(r),r}function ll(e,t){let n=t[e];return n?n.position?`${n.full_name} (${n.position})`:n.full_name:e.length<8?e:`Player`}var ul=new Set([`waiver`,`free_agent`]),dl=new Set([`waiver`,`free_agent`]);function fl(e){return e===`waiver`||e===`free_agent`?e:e===`trade`?`trade`:e===`commissioner`?`commissioner`:`other`}function pl(e){let t=[];for(let n of e){if(n.status!==`complete`)continue;let e=fl(n.type),r=n.adds??{};if(n.type===`trade`){for(let[i,a]of Object.entries(r))typeof a==`number`&&t.push({rosterId:a,playerId:i,time:n.status_updated,via:e});continue}let i=yl(n);if(i!=null)for(let a of Object.keys(r))t.push({rosterId:i,playerId:a,time:n.status_updated,via:e})}return t}function ml(e,t,n,r){let i=null;for(let a of e)a.rosterId===t&&a.playerId===n&&(a.time>=r||(!i||a.time>i.time)&&(i=a));return i}function hl(e,t,n,r,i){let a=ml(e,t,n,i);return!a||!dl.has(a.via)?!1:a.time===r}function gl(e,t){let n=e.players_points?.[t];return typeof n==`number`&&Number.isFinite(n)?n:0}function _l(e,t){return!!e?.players?.includes(t)}function vl(e,t){return t!==`0`&&(e.starters??[]).includes(t)}function yl(e){let t=e.roster_ids?.[0];return typeof t==`number`?t:null}function bl(e){let t=e.netWaiverPoints,n=t>=0?`+`:`−`;return`${e.rosteredPickups} rostered pickups · net ${n}${Math.abs(t).toFixed(2)} points`}function xl(e,t){let n=new Map;for(let r=1;r<=t;r++){let t=-1;for(let n of e)n.type===`waiver`&&n.leg===r&&typeof n.status_updated==`number`&&n.status_updated>t&&(t=n.status_updated);t>=0&&n.set(r,t)}return n}function Sl(e,t){let n=e.wes??-1/0,r=t.wes??-1/0;if(r!==n)return r-n;if(t.netWaiverPoints!==e.netWaiverPoints)return t.netWaiverPoints-e.netWaiverPoints;let i=e.hitRate??-1,a=t.hitRate??-1;return a===i?e.failedClaims-t.failedClaims:a-i}function Cl(e){let{transactions:t,matchupsByWeek:n,teams:r,rosters:i,scoringThrough:a,selectedWeek:o,selectedWeekComplete:s}=e,c=xl(t,a),l=c.get(a),u=pl(t),d=new Map;for(let e=1;e<=a;e++){let t=n.get(e);t?.length&&d.set(e,new Map(t.map(e=>[e.roster_id,e])))}let f=[],p=[],m=new Map,h=[];t.forEach((e,t)=>{if(!ul.has(e.type))return;let n=yl(e);if(n==null)return;let r=e.status===`failed`?`failed`:e.status===`complete`?`complete`:null;if(!r)return;let i=Object.keys(e.adds??{}),a=Object.keys(e.drops??{}),o=e.transaction_id??`${e.leg}-${e.status_updated}-${t}`,s=r===`complete`&&i.length>0&&l!=null&&e.status_updated>=l;if(r===`failed`&&m.set(n,(m.get(n)??0)+1),h.push({id:o,leg:e.leg,rosterId:n,type:e.type,status:r,statusUpdated:e.status_updated,adds:i,drops:a,notes:e.metadata?.notes??null,startedPoints:null,pending:s}),r===`complete`){for(let t of i)f.push({playerId:t,rosterId:n,time:e.status_updated,leg:e.leg,type:e.type,transactionId:o,started:0,bench:0,startWeeks:0,hit10:0,weeks:[],weeklyStarted:new Map,weeklyBench:new Map});for(let t of a)p.push({playerId:t,rosterId:n,time:e.status_updated,leg:e.leg,transactionId:o,regretByWeek:new Map})}});let g=new Map;for(let e of f){let t=`${e.rosterId}:${e.playerId}`,n=g.get(t);n?n.push(e):g.set(t,[e])}for(let e of g.values())e.sort((e,t)=>e.time-t.time);let _=[];for(let[e,t]of g){let n=Number(e.split(`:`)[0]),r=e.slice(e.indexOf(`:`)+1);for(let[e,i]of d){let a=c.get(e);if(a==null)continue;let o=i.get(n);if(!_l(o,r)||!o)continue;let s=t.filter(e=>e.time<a);if(!s.length)continue;let l=s[s.length-1];if(!hl(u,n,r,l.time,a))continue;let d=gl(o,r);l.weeks.push(e),vl(o,r)?(l.started+=d,l.startWeeks+=1,d>=10&&(l.hit10+=1),l.weeklyStarted.set(e,(l.weeklyStarted.get(e)??0)+d),_.push({week:e,playerId:r,points:d,rosterId:n})):(l.bench+=d,l.weeklyBench.set(e,(l.weeklyBench.get(e)??0)+d))}}let v=[];for(let e of p)for(let[t,n]of d){let r=c.get(t);if(r!=null&&e.time<r&&!_l(n.get(e.rosterId),e.playerId))for(let[r,i]of n){if(r===e.rosterId||!vl(i,e.playerId))continue;let n=gl(i,e.playerId);e.regretByWeek.set(t,(e.regretByWeek.get(t)??0)+n),v.push({week:t,playerId:e.playerId,points:n,rosterId:e.rosterId,startedByRosterId:r})}}let y=new Map;for(let e of f)y.set(e.transactionId,(y.get(e.transactionId)??0)+e.started);for(let e of h)e.status===`complete`&&e.adds.length&&(e.startedPoints=y.get(e.id)??0);let b=new Map;for(let e of i){let t=e.settings.waiver_position;b.set(e.roster_id,typeof t==`number`?t:null)}let x=new Set([...r.keys(),...f.map(e=>e.rosterId),...p.map(e=>e.rosterId)]),S=[];for(let e of x){let t=r.get(e),n=l==null?[]:f.filter(t=>t.rosterId===e&&t.time<l),i=n.filter(e=>e.weeks.length>0),c=f.filter(t=>t.rosterId===e&&l!=null&&t.time>=l).length,u=n.reduce((e,t)=>e+t.started,0),d=n.reduce((e,t)=>e+t.bench,0),h=n.filter(e=>e.hit10>0).length,g=h,_=p.filter(t=>t.rosterId===e),v=_.reduce((e,t)=>{let n=0;for(let e of t.regretByWeek.values())n+=e;return e+n},0),y=u-v,x=i.length?y/i.length:null,C=i.reduce((e,t)=>!e||t.started>e.started?t:e,null),w=[],T=0;for(let e=1;e<=a;e++){for(let t of n)T+=t.weeklyStarted.get(e)??0;w.push(T)}let E=null,D=null,O=null;s&&o>=1&&o<=a&&(E=n.reduce((e,t)=>e+(t.weeklyStarted.get(o)??0),0),D=_.reduce((e,t)=>e+(t.regretByWeek.get(o)??0),0),O=E-D),S.push({rosterId:e,displayName:t?.displayName??`Roster ${e}`,teamName:t?.teamName??`Roster ${e}`,waiverPriority:b.get(e)??null,pickupCount:n.length,rosteredPickups:i.length,pendingPickups:c,startedPoints:u,benchPoints:d,pointsPerPickup:n.length?u/n.length:null,hitHits:g,hitPickups:h,hitRate:n.length?h/n.length:null,netWaiverPoints:y,dropRegret:v,failedClaims:m.get(e)??0,wes:x,eligible:i.length>=3,poolRank:null,bestPickup:C?{playerId:C.playerId,points:C.started}:null,weeklyStarted:E,weeklyRegret:D,weeklyNet:O,cumulativeStarted:w})}let C=S.filter(e=>e.eligible).sort(Sl);C.forEach((e,t)=>{e.poolRank=t+1});let w=S.filter(e=>!e.eligible).sort(Sl),T=[...C,...w],E=s&&o>=1&&o<=a?[...T].sort((e,t)=>{let n=e.weeklyNet??0,r=t.weeklyNet??0;return r===n?(t.weeklyStarted??0)-(e.weeklyStarted??0):r-n}):[],D=s?_.filter(e=>e.week===o).sort((e,t)=>t.points-e.points)[0]??null:null,O=s?v.filter(e=>e.week===o&&e.points>0).sort((e,t)=>t.points-e.points)[0]??null:null;return h.sort((e,t)=>t.statusUpdated-e.statusUpdated),{scoringThrough:a,selectedWeek:o,selectedWeekComplete:s,managers:T,champion:C[0]??null,cellar:C.length>=2?C[C.length-1]:null,pickupOfWeek:D,worstDropOfWeek:O,moves:h,weeklyRanking:E}}var wl=[`#e8b923`,`#7fd1c7`,`#f2a3b3`,`#9bb7ff`,`#e08a4f`,`#c6e07a`,`#d7b4f3`,`#8fd0ff`,`#f0d38a`,`#ff8f8f`,`#b8c4ce`,`#6ee7b7`];function Tl(e){return wl[(Math.abs(e)-1)%wl.length]??wl[0]}function El(e){return e.toFixed(2)}function Dl({managers:e,scoringThrough:t}){let n=[...e].sort((e,t)=>(t.wes??-999)-(e.wes??-999));if(!n.length||t<1)return(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:`Efficiency chart appears after a completed week.`});let r=n.map(e=>e.wes??0),i=Math.min(0,...r),a=Math.max(0,...r),o=(a-i||1)*.08,s=i-o,c=a+o,l=8+n.length*36+8,u=e=>168+(e-s)/(c-s)*496,d=u(0);return(0,B.jsxs)(`svg`,{viewBox:`0 0 720 ${l}`,className:`h-auto w-full`,role:`img`,"aria-label":`Waiver efficiency through week ${t}`,children:[(0,B.jsx)(`line`,{x1:d,y1:8,x2:d,y2:l-8,stroke:`#f4f7fb`,strokeWidth:1.25}),n.map((e,t)=>{let n=8+t*36,r=e.wes??0,i=Math.min(d,u(r)),a=Math.max(d,u(r)),o=e.eligible?Tl(e.rosterId):`#243040`,s=r>=0?a+6:i-6;return(0,B.jsxs)(`g`,{children:[(0,B.jsx)(`text`,{x:8,y:n+22,fill:`#f4f7fb`,fontSize:13,fontFamily:`Inter, system-ui, sans-serif`,children:e.displayName}),(0,B.jsx)(`rect`,{x:i,y:n+8,width:Math.max(a-i,1.5),height:18,rx:4,fill:o,stroke:e.eligible?`none`:`#e8b923`,strokeWidth:e.eligible?0:1.25}),(0,B.jsx)(`text`,{x:s,y:n+22,fill:`#f4f7fb`,fontSize:12,fontFamily:`Inter, system-ui, sans-serif`,textAnchor:r>=0?`start`:`end`,children:e.wes==null?`—`:El(e.wes)})]},e.rosterId)})]})}function Ol({managers:e,scoringThrough:t}){let[n,r]=(0,v.useState)(new Set);if(t<1)return(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:`The week-by-week line appears after a completed week.`});let i=[...e].sort((e,n)=>(n.cumulativeStarted[t-1]??0)-(e.cumulativeStarted[t-1]??0)),a=Math.max(10,...i.map(e=>Math.max(0,...e.cumulativeStarted))),o=e=>40+(t===1?334:(e-1)/(t-1)*668),s=e=>16+(1-e/a)*236,c=[0,a/2,a];return(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`svg`,{viewBox:`0 0 720 280`,className:`h-auto w-full`,role:`img`,"aria-label":`Cumulative started pickup points through week ${t}`,children:[c.map(e=>(0,B.jsxs)(`g`,{children:[(0,B.jsx)(`line`,{x1:40,y1:s(e),x2:708,y2:s(e),stroke:`#243040`}),(0,B.jsx)(`text`,{x:34,y:s(e)+4,fill:`#8fa3b8`,fontSize:11,textAnchor:`end`,fontFamily:`Inter, system-ui, sans-serif`,children:Math.round(e)})]},e)),Array.from({length:t},(e,t)=>t+1).map(e=>(0,B.jsxs)(`text`,{x:o(e),y:272,fill:`#8fa3b8`,fontSize:11,textAnchor:`middle`,fontFamily:`Inter, system-ui, sans-serif`,children:[`W`,e]},e)),i.map(e=>{if(n.has(e.rosterId))return null;let t=e.cumulativeStarted.map((e,t)=>`${t===0?`M`:`L`}${o(t+1).toFixed(1)},${s(e).toFixed(1)}`).join(` `),r=Tl(e.rosterId);return(0,B.jsxs)(`g`,{children:[(0,B.jsx)(`path`,{d:t,fill:`none`,stroke:r,strokeWidth:2.4,strokeLinejoin:`round`}),e.cumulativeStarted.map((e,t)=>(0,B.jsx)(`circle`,{cx:o(t+1),cy:s(e),r:3.2,fill:r},t))]},e.rosterId)})]}),(0,B.jsx)(`div`,{className:`mt-2 flex flex-wrap gap-1.5`,children:i.map(e=>{let t=n.has(e.rosterId);return(0,B.jsxs)(`button`,{type:`button`,className:`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs ${t?`border-[var(--gwb-border)] text-[var(--gwb-muted)] opacity-50`:`border-[var(--gwb-border)] text-[var(--gwb-text)]`}`,onClick:()=>{r(t=>{let n=new Set(t);return n.has(e.rosterId)?n.delete(e.rosterId):n.add(e.rosterId),n})},children:[(0,B.jsx)(`span`,{className:`inline-block h-2.5 w-2.5 rounded-sm`,style:{background:Tl(e.rosterId)}}),e.displayName]},e.rosterId)})})]})}var kl=new Intl.DateTimeFormat(`en-US`,{timeZone:`America/New_York`,month:`short`,day:`numeric`,hour:`numeric`,minute:`2-digit`});function Al(e){return e==null||Number.isNaN(e)?`—`:e.toFixed(2)}function jl(e){return`Scores after W${e}`}function Ml(e){return e.pickupCount?`${e.hitPickups}/${e.pickupCount}`:`—`}function Nl(e){return{...e,displayName:Ss(e.rosterId,e.displayName),teamName:`${e.teamName} · @${e.displayName}`}}function Pl(e){return{...e,managers:e.managers.map(Nl),weeklyRanking:e.weeklyRanking.map(Nl),champion:e.champion?Nl(e.champion):null,cellar:e.cellar?Nl(e.cellar):null}}function Fl(e,t){return e.managers.find(e=>e.rosterId===t)?.displayName??`Roster ${t}`}function Il({board:e,players:t,deferralNote:n,loadError:r}){let i=(0,v.useMemo)(()=>Pl(e),[e]),[a,o]=(0,v.useState)(`all`),[s,c]=(0,v.useState)(`all`),[l,u]=(0,v.useState)(`all`),[d,f]=(0,v.useState)(!1),p=(0,v.useMemo)(()=>i.moves.filter(e=>!(!d&&e.leg!==i.selectedWeek||a!==`all`&&e.rosterId!==a||s!==`all`&&e.status!==s||l!==`all`&&e.type!==l)),[d,i.moves,i.selectedWeek,l,a,s]),m=e=>ll(e,t??{});return(0,B.jsxs)(`div`,{id:`waiver-wire-panel`,className:`space-y-8`,children:[r&&(0,B.jsxs)(`p`,{className:`rounded-lg border border-red-900/50 bg-red-950/30 px-3 py-2 text-sm text-red-200`,children:[`Waiver moves didn’t load. `,r]}),t==null&&(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:`Loading player names…`}),n&&(0,B.jsxs)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:[n,` Moves from Week `,i.selectedWeek,` are still in the log.`]}),(0,B.jsx)(Ll,{board:i,name:m,managerName:e=>Fl(i,e)}),(0,B.jsxs)(`div`,{className:`grid grid-cols-1 gap-3 sm:grid-cols-2`,children:[(0,B.jsx)(Rl,{board:i}),(0,B.jsx)(zl,{board:i}),(0,B.jsx)(Bl,{board:i,name:m,managerName:e=>Fl(i,e)}),(0,B.jsx)(Vl,{board:i,name:m,managerName:e=>Fl(i,e)})]}),(0,B.jsxs)(`section`,{children:[(0,B.jsxs)(`h3`,{className:`mb-2 text-lg font-semibold`,children:[`Week `,i.selectedWeek,` on the wire`]}),i.selectedWeekComplete?(0,B.jsx)(Hl,{board:i}):(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`Week `,i.selectedWeek,` is still scoring. Weekly started points, Pickup of the Week, and Worst Drop land when the week is final.`]})]}),(0,B.jsxs)(`section`,{className:`space-y-4`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`h3`,{className:`text-lg font-semibold`,children:[`Season through Week `,i.scoringThrough]}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[`Waiver Efficiency Score is net started points divided by rostered pickups. The badge needs `,3,` rostered pickups.             A hit is a waiver/FA pickup with at least one start of `,10,`+ points. Hit rate uses the same pickup count as the Pickups column. Kickers and defenses count.`]})]}),(0,B.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-2`,children:[(0,B.jsxs)(`figure`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-3`,children:[(0,B.jsxs)(`figcaption`,{className:`mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:[`Efficiency through Week `,i.scoringThrough]}),(0,B.jsx)(Dl,{managers:i.managers,scoringThrough:i.scoringThrough}),(0,B.jsxs)(`p`,{className:`mt-2 text-xs text-[var(--gwb-muted)]`,children:[`Filled bars are in the championship pool. Hollow bars are under`,` `,3,` rostered pickups.`]})]}),(0,B.jsxs)(`figure`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-3`,children:[(0,B.jsx)(`figcaption`,{className:`mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Cumulative started points`}),(0,B.jsx)(Ol,{managers:i.managers,scoringThrough:i.scoringThrough})]})]}),(0,B.jsx)(Ul,{board:i})]}),(0,B.jsxs)(`section`,{children:[(0,B.jsx)(`h3`,{className:`mb-2 text-lg font-semibold`,children:`Move log`}),(0,B.jsxs)(`div`,{className:`mb-3 flex flex-wrap gap-2`,children:[(0,B.jsxs)(`select`,{"aria-label":`Filter moves by manager`,className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-2 py-2 text-sm`,value:a,onChange:e=>o(e.target.value===`all`?`all`:Number(e.target.value)),children:[(0,B.jsx)(`option`,{value:`all`,children:`All managers`}),i.managers.map(e=>(0,B.jsx)(`option`,{value:e.rosterId,children:e.displayName},e.rosterId))]}),(0,B.jsxs)(`select`,{"aria-label":`Filter moves by status`,className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-2 py-2 text-sm`,value:s,onChange:e=>c(e.target.value),children:[(0,B.jsx)(`option`,{value:`all`,children:`All statuses`}),(0,B.jsx)(`option`,{value:`complete`,children:`Complete`}),(0,B.jsx)(`option`,{value:`failed`,children:`Failed`})]}),(0,B.jsxs)(`select`,{"aria-label":`Filter moves by type`,className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-2 py-2 text-sm`,value:l,onChange:e=>u(e.target.value),children:[(0,B.jsx)(`option`,{value:`all`,children:`Waivers and free agents`}),(0,B.jsx)(`option`,{value:`waiver`,children:`Waivers`}),(0,B.jsx)(`option`,{value:`free_agent`,children:`Free agents`})]}),(0,B.jsx)(`button`,{type:`button`,className:`rounded-lg border px-3 py-2 text-sm ${d?`border-[var(--gwb-accent)] text-[var(--gwb-accent)]`:`border-[var(--gwb-border)] text-[var(--gwb-muted)]`}`,onClick:()=>f(e=>!e),children:d?`Showing all weeks`:`Week ${i.selectedWeek} only`})]}),p.length===0?(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`No moves `,d?`match these filters`:`in Week ${i.selectedWeek}`,`.`]}):(0,B.jsx)(`ul`,{className:`space-y-2`,children:p.map(e=>(0,B.jsx)(Gl,{move:e,who:Fl(i,e.rosterId),name:m},e.id))})]})]})}function Ll({board:e,name:t,managerName:n}){let r=e.moves.filter(t=>t.leg===e.selectedWeek&&t.status===`complete`&&t.adds.length>0);if(!r.length)return null;let i=!e.selectedWeekComplete;return(0,B.jsxs)(`section`,{"aria-labelledby":`waiver-week-adds-heading`,children:[(0,B.jsx)(`h3`,{id:`waiver-week-adds-heading`,className:`mb-2 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`This week's adds`}),(0,B.jsx)(`ul`,{className:`grid grid-cols-1 gap-2 pb-1 min-[420px]:grid-cols-2`,role:`list`,children:r.map(e=>(0,B.jsxs)(`li`,{className:`min-w-0 rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2 text-xs`,children:[(0,B.jsx)(`p`,{className:`font-medium`,children:n(e.rosterId)}),(0,B.jsxs)(`p`,{className:`mt-0.5 text-[var(--gwb-muted)]`,children:[`+`,e.adds.map(t).join(`, `)]}),i&&e.pending?(0,B.jsx)(`p`,{className:`mt-1 text-[10px] font-semibold uppercase tracking-wide text-amber-200`,children:jl(e.leg)}):e.startedPoints==null?null:(0,B.jsxs)(`p`,{className:`mt-1 tabular-nums text-[var(--gwb-accent)]`,children:[Al(e.startedPoints),` started`]})]},e.id))})]})}function Rl({board:e}){let t=e.champion;return(0,B.jsxs)(`article`,{className:`rounded-xl border border-[var(--gwb-accent)] bg-[var(--gwb-surface)] p-4`,children:[(0,B.jsx)(`p`,{className:`text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gwb-accent)]`,children:`Waiver Wire Champion`}),t?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`h3`,{className:`mt-1 font-['Anton'] text-3xl uppercase leading-none`,children:t.displayName}),(0,B.jsx)(`p`,{className:`mt-1 text-sm text-[var(--gwb-muted)]`,children:t.teamName}),(0,B.jsx)(`p`,{className:`mt-3 font-['Anton'] text-4xl tabular-nums text-[var(--gwb-accent)]`,children:Al(t.wes)}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[bl(t),` · through Week `,e.scoringThrough]})]}):(0,B.jsxs)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:[`No manager has `,3,` rostered pickups through Week`,` `,e.scoringThrough,`.`]})]})}function zl({board:e}){let t=e.cellar;return(0,B.jsxs)(`article`,{className:`rounded-xl border border-red-900/50 bg-red-950/30 p-4`,children:[(0,B.jsx)(`p`,{className:`text-xs font-semibold uppercase tracking-[0.16em] text-red-200`,children:`Waiver Wire Cellar`}),t?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`h3`,{className:`mt-1 font-['Anton'] text-3xl uppercase leading-none text-red-100`,children:t.displayName}),(0,B.jsx)(`p`,{className:`mt-1 text-sm text-red-200/80`,children:t.teamName}),(0,B.jsx)(`p`,{className:`mt-3 font-['Anton'] text-4xl tabular-nums text-red-200`,children:Al(t.wes)}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-red-200/70`,children:[`Last in the pool · `,bl(t),` · through Week`,` `,e.scoringThrough]})]}):(0,B.jsx)(`p`,{className:`mt-2 text-sm text-red-200/80`,children:`The cellar chip appears once two managers are in the pool.`})]})}function Bl({board:e,name:t,managerName:n}){let r=e.pickupOfWeek;return(0,B.jsxs)(`article`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-4`,children:[(0,B.jsx)(`p`,{className:`text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gwb-muted)]`,children:`Pickup of the Week`}),e.selectedWeekComplete?r?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`h3`,{className:`mt-1 text-xl font-semibold`,children:t(r.playerId)}),(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:n(r.rosterId)}),(0,B.jsx)(`p`,{className:`mt-2 text-2xl font-semibold tabular-nums text-[var(--gwb-accent)]`,children:Al(r.points)}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Started in Week `,r.week]})]}):(0,B.jsxs)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:[`No pickup started in Week `,e.selectedWeek,`.`]}):(0,B.jsxs)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:[`Week `,e.selectedWeek,` is still scoring.`]})]})}function Vl({board:e,name:t,managerName:n}){let r=e.worstDropOfWeek;return(0,B.jsxs)(`article`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-4`,children:[(0,B.jsx)(`p`,{className:`text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gwb-muted)]`,children:`Worst Drop`}),e.selectedWeekComplete?r&&r.startedByRosterId!=null?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`h3`,{className:`mt-1 text-xl font-semibold`,children:t(r.playerId)}),(0,B.jsxs)(`p`,{className:`mt-1 text-sm`,children:[`Dropped by `,n(r.rosterId)]}),(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`Started by `,n(r.startedByRosterId),` for `,Al(r.points)]})]}):(0,B.jsxs)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:[`No dropped player started for someone else in Week `,e.selectedWeek,`.`]}):(0,B.jsxs)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:[`Week `,e.selectedWeek,` is still scoring.`]})]})}function Hl({board:e}){return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{className:`space-y-2 sm:hidden`,children:e.weeklyRanking.map((e,t)=>(0,B.jsxs)(`article`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2.5`,children:[(0,B.jsxs)(`div`,{className:`flex items-baseline justify-between gap-3`,children:[(0,B.jsxs)(`p`,{className:`font-medium`,children:[(0,B.jsx)(`span`,{className:`mr-2 text-[var(--gwb-accent)]`,children:t+1}),e.displayName]}),(0,B.jsx)(`p`,{className:`tabular-nums font-semibold`,children:Al(e.weeklyNet)})]}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[`Started `,Al(e.weeklyStarted),` · drop regret `,Al(e.weeklyRegret)]})]},e.rosterId))}),(0,B.jsx)(`div`,{className:`hidden overflow-x-auto rounded-xl border border-[var(--gwb-border)] sm:block`,children:(0,B.jsxs)(`table`,{className:`w-full text-left text-sm`,children:[(0,B.jsx)(`thead`,{className:`bg-[var(--gwb-surface)] text-xs uppercase tracking-wider text-[var(--gwb-muted)]`,children:(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`#`}),(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`Manager`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Started`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Drop regret`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Net`})]})}),(0,B.jsx)(`tbody`,{children:e.weeklyRanking.map((e,t)=>(0,B.jsxs)(`tr`,{className:`border-t border-[var(--gwb-border)] odd:bg-[#0d1319]`,children:[(0,B.jsx)(`td`,{className:`px-3 py-2.5 font-semibold text-[var(--gwb-accent)]`,children:t+1}),(0,B.jsxs)(`td`,{className:`px-3 py-2.5`,children:[(0,B.jsx)(`div`,{className:`font-medium`,children:e.displayName}),(0,B.jsx)(`div`,{className:`text-xs text-[var(--gwb-muted)]`,children:e.teamName})]}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Al(e.weeklyStarted)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Al(e.weeklyRegret)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums font-semibold`,children:Al(e.weeklyNet)})]},e.rosterId))})]})})]})}function Ul({board:e}){return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{className:`space-y-2 sm:hidden`,children:e.managers.map(e=>(0,B.jsx)(Wl,{row:e},e.rosterId))}),(0,B.jsx)(`div`,{className:`hidden overflow-x-auto rounded-xl border border-[var(--gwb-border)] sm:block`,children:(0,B.jsxs)(`table`,{className:`w-full min-w-[880px] text-left text-sm`,children:[(0,B.jsx)(`thead`,{className:`bg-[var(--gwb-surface)] text-xs uppercase tracking-wider text-[var(--gwb-muted)]`,children:(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`#`}),(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`Manager`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`WES`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Started`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Bench`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Pickups`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Rostered`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Pts/pickup`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Hit`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Net`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Regret`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Failed`}),(0,B.jsx)(`th`,{className:`px-3 py-2 text-right`,children:`Priority`})]})}),(0,B.jsx)(`tbody`,{children:e.managers.map(t=>(0,B.jsxs)(`tr`,{className:`border-t border-[var(--gwb-border)] odd:bg-[#0d1319] ${e.champion?.rosterId===t.rosterId?`outline outline-2 -outline-offset-2 outline-[var(--gwb-accent)]`:e.cellar?.rosterId===t.rosterId?`outline outline-2 -outline-offset-2 outline-red-400/70`:``}`,children:[(0,B.jsx)(`td`,{className:`px-3 py-2.5 font-semibold text-[var(--gwb-accent)]`,children:t.poolRank??`—`}),(0,B.jsxs)(`td`,{className:`px-3 py-2.5`,children:[(0,B.jsxs)(`div`,{className:`font-medium`,children:[t.displayName,` `,!t.eligible&&(0,B.jsx)(`span`,{className:`ml-1 rounded bg-[var(--gwb-border)] px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Small sample`})]}),(0,B.jsx)(`div`,{className:`text-xs text-[var(--gwb-muted)]`,children:t.teamName})]}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums font-semibold`,children:Al(t.wes)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Al(t.startedPoints)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Al(t.benchPoints)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:t.pickupCount}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:t.rosteredPickups}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Al(t.pointsPerPickup)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Ml(t)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Al(t.netWaiverPoints)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:Al(t.dropRegret)}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:t.failedClaims}),(0,B.jsx)(`td`,{className:`px-3 py-2.5 text-right tabular-nums`,children:t.waiverPriority??`—`})]},t.rosterId))})]})})]})}function Wl({row:e}){return(0,B.jsxs)(`article`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2.5`,children:[(0,B.jsxs)(`div`,{className:`flex items-start justify-between gap-3`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`p`,{className:`font-medium`,children:[e.poolRank!=null&&(0,B.jsx)(`span`,{className:`mr-2 text-[var(--gwb-accent)]`,children:e.poolRank}),e.displayName]}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:e.teamName}),!e.eligible&&(0,B.jsx)(`p`,{className:`mt-1 text-[10px] uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Small sample`})]}),(0,B.jsx)(`p`,{className:`font-['Anton'] text-2xl tabular-nums text-[var(--gwb-accent)]`,children:Al(e.wes)})]}),(0,B.jsxs)(`p`,{className:`mt-2 text-xs text-[var(--gwb-muted)]`,children:[`Started `,Al(e.startedPoints),` · `,e.pickupCount,` pickups · net `,Al(e.netWaiverPoints),` ·`,` `,e.failedClaims,` failed`]}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[`Bench `,Al(e.benchPoints),` · `,Al(e.pointsPerPickup),` / pickup · hit `,Ml(e),` · regret `,Al(e.dropRegret),` · priority `,e.waiverPriority??`—`]})]})}function Gl({move:e,who:t,name:n}){let r=kl.format(new Date(e.statusUpdated)),i=e.adds.map(n).join(`, `),a=e.drops.map(n).join(`, `);return(0,B.jsxs)(`li`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2.5 text-sm`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,B.jsxs)(`p`,{className:`font-medium`,children:[i&&(0,B.jsxs)(`span`,{children:[`Added `,i]}),i&&a&&(0,B.jsx)(`span`,{className:`text-[var(--gwb-muted)]`,children:` · `}),a&&(0,B.jsxs)(`span`,{children:[`Dropped `,a]}),!i&&!a&&(0,B.jsx)(`span`,{children:`Roster move`})]}),e.status===`failed`?(0,B.jsx)(`span`,{className:`text-xs uppercase tracking-wide text-red-200`,children:`Failed`}):e.pending?(0,B.jsx)(`span`,{className:`text-xs uppercase tracking-wide text-amber-200`,children:jl(e.leg)}):(0,B.jsx)(`span`,{className:`tabular-nums text-[var(--gwb-accent)]`,children:e.startedPoints==null?``:`${Al(e.startedPoints)} started`})]}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[t,` · Week `,e.leg,` · `,e.type===`free_agent`?`Free agent`:`Waiver`,` · `,r,` ET`]}),e.status===`failed`&&e.notes&&(0,B.jsx)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:e.notes})]})}var Kl=6e4;function ql(e,t,n,r){let[i,a]=(0,v.useState)(n),[o,s]=(0,v.useState)(null),[c,l]=(0,v.useState)(!1),u=(0,v.useRef)(!0);(0,v.useEffect)(()=>{a(n)},[e,n]);let d=(0,v.useCallback)(async()=>{if(t){l(!0);try{let t=await Pc(e);t?.length&&(a(t),s(new Date),r?.(e,t))}catch{}finally{l(!1)}}},[e,t,r]);return(0,v.useEffect)(()=>{if(!t)return;let e=()=>{u.current=document.visibilityState===`visible`};document.addEventListener(`visibilitychange`,e),e();let n=window.setInterval(()=>{u.current&&d()},Kl);return()=>{document.removeEventListener(`visibilitychange`,e),window.clearInterval(n)}},[t,d]),(0,v.useEffect)(()=>{t&&d()},[e,t]),{matchups:i,lastUpdated:o,refreshing:c,refresh:d}}function Jl(e,t){let n=new Map,r=e=>{let t=n.get(e);return t||(t={wins:0,losses:0,ties:0},n.set(e,t)),t};for(let n=1;n<=t;n++){let t=e.get(n);if(!t?.length)continue;let i=t.map(e=>({rosterId:e.roster_id,points:e.points}));for(let{rosterId:e,points:t}of i){let n=r(e);for(let r of i)r.rosterId!==e&&(t>r.points?n.wins+=1:t<r.points?n.losses+=1:n.ties+=1)}}return n}function Yl(e){return e.ties>0?`${e.wins}-${e.losses}-${e.ties}`:`${e.wins}-${e.losses}`}function Xl(e){let t=e%100;if(t>=11&&t<=13)return`${e}th`;let n=e%10;return n===1?`${e}st`:n===2?`${e}nd`:n===3?`${e}rd`:`${e}th`}function Zl(e,t){return t<=0||e<=0?null:e<=t?`Would be the ${Xl(e)} seed if the season ended today.`:`Would be ${Xl(e)} overall — outside the top ${t}.`}function Ql(e,t,n){let r=t.filter(e=>e.roster_id!==n).map(e=>e.points);return r.length===0?``:`All-play: would have beaten ${r.filter(t=>e>t).length} of ${r.length} teams.`}function $l(e){if(!e.length)return null;let t=e[0],n=e[0],r=e[0].teamA.teamName,i=e[0].teamA.points;for(let a of e){a.margin>t.margin&&(t=a),a.margin<n.margin&&(n=a);for(let e of[a.teamA,a.teamB])e.points>i&&(i=e.points,r=e.teamName)}let a=e=>{let t=e.teamA.points>=e.teamB.points?e.teamA:e.teamB,n=e.teamA.points>=e.teamB.points?e.teamB:e.teamA;return`${t.teamName} over ${n.teamName}`};return{biggestWin:{label:a(t),margin:t.margin},closestGame:{label:a(n),margin:n.margin},highestScore:{label:r,points:i}}}function eu(e){return e.settings.last_scored_leg??e.settings.leg??0}function tu(e){return e.week??e.display_week??1}function nu(e,t){let n=eu(e);if(n>0)return n;let r=tu(t);return Math.max(1,r-1)}function ru(e,t){let n=tu(t);return au(n,e,t)?n:nu(e,t)}function iu(e,t,n){let r=tu(n),i=eu(t);return e>=r&&e>i}function au(e,t,n){return!iu(e,t,n)&&e<=tu(n)}function ou(e,t,n){return iu(e,t,n)?`LIVE`:`FINAL`}function U(e,t,n){return iu(e,t,n)?nu(t,n):e}function su(e,t,n){return cu(e,t,n,`standings`)}function cu(e,t,n,r){return iu(e,t,n)?`Week ${e} in progress, ${r} through Week ${nu(t,n)}.`:null}function lu({receipt:e}){return(0,B.jsxs)(`div`,{className:`rounded-xl border border-[var(--gwb-accent)]/40 bg-[#1a1608] px-4 py-3 text-sm`,children:[(0,B.jsx)(`p`,{className:`mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:`Receipt of the week`}),(0,B.jsxs)(`ul`,{className:`space-y-1 text-[var(--gwb-text)]`,children:[(0,B.jsxs)(`li`,{children:[`Biggest win: `,e.biggestWin.label,` (`,qo(e.biggestWin.margin),` pts)`]}),(0,B.jsxs)(`li`,{children:[`Closest game: `,e.closestGame.label,` (`,qo(e.closestGame.margin),` pts)`]}),(0,B.jsxs)(`li`,{children:[`High score: `,e.highestScore.label,` (`,e.highestScore.points.toFixed(2),` pts)`]})]})]})}function uu({recap:e}){return(0,B.jsxs)(`article`,{className:`rounded-xl border p-4 ${e.isMatchupOfTheWeek?`border-[var(--gwb-accent)] bg-[#1a1608]`:`border-[var(--gwb-border)] bg-[var(--gwb-surface)]`}`,children:[(0,B.jsxs)(`div`,{className:`mb-2 flex flex-wrap items-center gap-2`,children:[e.isMatchupOfTheWeek&&(0,B.jsx)(`span`,{className:`text-xs font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:`Matchup of the week`}),(0,B.jsx)(`span`,{className:`rounded bg-amber-500/20 px-2 py-0.5 text-xs font-semibold uppercase text-amber-300`,children:`Live`})]}),(0,B.jsx)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:(0,B.jsxs)(`h3`,{className:`text-lg font-semibold`,children:[e.teamA.teamName,` `,(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:e.teamA.points.toFixed(2)}),(0,B.jsx)(`span`,{className:`mx-2 text-[var(--gwb-muted)]`,children:`vs`}),e.teamB.teamName,` `,(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:e.teamB.points.toFixed(2)})]})}),(0,B.jsx)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:e.narrative}),e.starsLine&&(0,B.jsx)(`p`,{className:`mt-1 text-sm text-[var(--gwb-text)]`,children:e.starsLine})]})}function du({week:e,matchups:t,teams:n}){let r=Cs(t);return r.length?(0,B.jsx)(`div`,{className:`space-y-4`,children:r.map(({matchupId:e,home:t,away:r})=>{let i=n.get(t.roster_id),a=n.get(r.roster_id),o=i?.teamName??Ms(t.roster_id,n),s=a?.teamName??Ms(r.roster_id,n),c=Jo(t.points,r.points),l=Yo(t.points,r.points)?`Not started`:t.points>=r.points?`${o} is leading ${s} by ${c} points.`:`${s} is leading ${o} by ${c} points.`;return(0,B.jsxs)(`article`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-4`,children:[(0,B.jsx)(`span`,{className:`mb-2 inline-block rounded bg-amber-500/20 px-2 py-0.5 text-xs font-semibold uppercase text-amber-300`,children:`Live`}),(0,B.jsxs)(`h3`,{className:`text-lg font-semibold`,children:[o,` `,(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:t.points.toFixed(2)}),(0,B.jsx)(`span`,{className:`mx-2 text-[var(--gwb-muted)]`,children:`vs`}),s,` `,(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:r.points.toFixed(2)})]}),(0,B.jsx)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:l})]},e)})}):(0,B.jsxs)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:[`Live scores for Week `,e,` are not available yet. Check back after lineups lock.`]})}function fu({recaps:e,week:t,hasScores:n,isLive:r,weekMatchups:i,playersLoading:a,league:o,nflState:s,teams:c,players:l,matchupsByWeek:u,onMatchupsUpdated:d,recapsTabActive:f}){let{matchups:p}=ql(t,!!(r&&f&&o&&s)&&iu(t,o,s),i,d),m=r?p??i:i,h=(0,v.useMemo)(()=>{if(!r||!m||!Qo(m)||!l||!o||!u)return e;let n=Ys(u,c??new Map,Math.max(0,t-1));return Zo(m,c??new Map,l,{rosterPositions:o.roster_positions,preWeekStandings:n,isWeekFinal:!1,week:t})},[r,m,l,o,u,c,t,e]);if(!n&&!r)return(0,B.jsxs)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:[`No scored matchups for Week `,t,` yet. Check back after lineups lock or try an earlier week.`]});if(r){let e=(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100`,role:`status`,children:[(0,B.jsx)(`span`,{className:`rounded bg-amber-500/25 px-2 py-0.5 text-xs font-semibold uppercase text-amber-200`,children:`Live`}),(0,B.jsxs)(`span`,{children:[`Recaps post when Week `,t,` is final. Scores below update from Sleeper.`]})]});return a&&!h.length&&m?.length?(0,B.jsxs)(`div`,{className:`space-y-4`,children:[e,(0,B.jsx)(du,{week:t,matchups:m,teams:c??new Map})]}):a?(0,B.jsxs)(`div`,{className:`space-y-4`,children:[e,(0,B.jsx)(`p`,{className:`rounded-xl border border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`Loading live matchup scores…`})]}):h.length?(0,B.jsxs)(`div`,{className:`space-y-4`,children:[e,h.map(e=>(0,B.jsx)(uu,{recap:e},e.matchupId))]}):m?.length?(0,B.jsxs)(`div`,{className:`space-y-4`,children:[e,(0,B.jsx)(du,{week:t,matchups:m,teams:c??new Map})]}):(0,B.jsxs)(`div`,{className:`space-y-4`,children:[e,(0,B.jsxs)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:[`No live scores for Week `,t,` yet. Check back after lineups lock.`]})]})}if(a)return(0,B.jsx)(`p`,{className:`rounded-xl border border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`Loading player names for recap details…`});let g=$l(e);return(0,B.jsxs)(`div`,{className:`space-y-4`,children:[g&&(0,B.jsx)(lu,{receipt:g}),e.map(e=>(0,B.jsxs)(`article`,{className:`rounded-xl border p-4 ${e.isMatchupOfTheWeek?`border-[var(--gwb-accent)] bg-[#1a1608]`:`border-[var(--gwb-border)] bg-[var(--gwb-surface)]`}`,children:[e.isMatchupOfTheWeek&&(0,B.jsx)(`p`,{className:`mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:`Matchup of the week`}),(0,B.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,B.jsxs)(`h3`,{className:`text-lg font-semibold`,children:[e.teamA.teamName,` `,(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:e.teamA.points.toFixed(2)}),(0,B.jsx)(`span`,{className:`mx-2 text-[var(--gwb-muted)]`,children:`vs`}),e.teamB.teamName,` `,(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:e.teamB.points.toFixed(2)})]}),e.tags.length>0&&(0,B.jsx)(`div`,{className:`flex gap-2`,children:e.tags.map(e=>(0,B.jsx)(`span`,{className:`rounded-full bg-[#243040] px-2 py-0.5 text-xs uppercase`,children:e},e))})]}),(0,B.jsx)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:e.narrative}),e.starsLine&&(0,B.jsx)(`p`,{className:`mt-1 text-sm text-[var(--gwb-text)]`,children:e.starsLine}),i&&(0,B.jsx)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:Ql(e.teamA.points,i,e.teamA.rosterId)}),(0,B.jsxs)(`dl`,{className:`mt-3 grid gap-2 text-sm sm:grid-cols-2`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`dt`,{className:`text-xs uppercase text-[var(--gwb-muted)]`,children:[`Top scorer · `,e.teamA.teamName]}),(0,B.jsx)(`dd`,{children:e.teamA.topScorer?`${e.teamA.topScorer.name} · ${e.teamA.topScorer.points.toFixed(2)}`:`—`})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`dt`,{className:`text-xs uppercase text-[var(--gwb-muted)]`,children:[`Top scorer · `,e.teamB.teamName]}),(0,B.jsx)(`dd`,{children:e.teamB.topScorer?`${e.teamB.topScorer.name} · ${e.teamB.topScorer.points.toFixed(2)}`:`—`})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`dt`,{className:`text-xs uppercase text-[var(--gwb-muted)]`,children:[`Bench miss · `,e.teamA.teamName]}),(0,B.jsx)(`dd`,{children:e.teamA.benchMiss?.message??`—`})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`dt`,{className:`text-xs uppercase text-[var(--gwb-muted)]`,children:[`Bench miss · `,e.teamB.teamName]}),(0,B.jsx)(`dd`,{children:e.teamB.benchMiss?.message??`—`})]})]})]},e.matchupId))]})}var pu={throughWeek:10,weekNote:``,entries:[{id:`w1-mauricio`,week:1,rosterId:2,manager:`Mauricio`,team:`Los Yajesitos`,out:{name:`A.J. Brown`,position:`WR`,points:5.6},in:{name:`Tre Tucker`,position:`WR`,points:4.7},netImpact:-.9,scoreWith:137.1,scoreWithout:138,opponentScore:124.51,opponentLabel:`Jesus`,opponentRosterId:8,won:!0,flipped:!1,footnote:`Won anyway; the swap actually cost 0.9.`},{id:`w2-manny`,week:2,rosterId:9,manager:`Manny`,team:`Mnny`,out:{name:`Caleb Williams`,position:`QB`,points:8.45},in:{name:`Patrick Mahomes`,position:`QB`,points:45.29},netImpact:36.84,scoreWith:183.99,scoreWithout:147.15,opponentScore:138.89,opponentLabel:`Jamil`,won:!0,flipped:!1},{id:`w2-matt`,week:2,rosterId:12,manager:`Matt`,team:`Gibbs & Grind`,out:{name:`DJ Moore`,position:`WR`,points:-.1},in:{name:`Malachi Fields`,position:`WR`,points:5},netImpact:5.1,scoreWith:130.52,scoreWithout:125.42,opponentScore:134.93,opponentLabel:`Steven`,won:!1,flipped:!1,footnote:`The first failed mulligan.`},{id:`w3-narking`,week:3,rosterId:3,manager:`NarkingR`,team:`Put em down Jeanty`,out:{name:`De'Von Achane`,position:`RB`,points:1.7,note:`knee`},in:{name:`Travis Etienne`,position:`RB`,points:9},netImpact:7.3,netImpactOverride:5.3,scoreWith:136.7,scoreWithout:131.4,opponentScore:167.66,opponentLabel:`Darkseid Jackson`,opponentRosterId:8,won:!1,flipped:!1},{id:`w3-danny`,week:3,rosterId:1,manager:`Santagua`,managerShort:`Danny`,team:`Lambs2Slaughter`,out:{name:`Rashod Bateman`,position:`WR`,points:5.7},in:{name:`Dontayvion Wicks`,position:`WR`,points:5.2},netImpact:-.5,scoreWith:121.69,scoreWithout:122.19,opponentScore:131.97,opponentLabel:`Hady`,opponentRosterId:6,won:!1,flipped:!1},{id:`w4-jesus`,week:4,rosterId:8,manager:`kingCrooke`,managerShort:`Crooke`,team:`Darkseid Jackson`,out:{name:`Parker Washington`,position:`WR`,points:2,team:`JAX`},in:{name:`Mike Evans`,position:`WR`,points:12.6,team:`SF`},netImpact:10.6,scoreWith:121.27,scoreWithout:110.67,opponentScore:163.91,opponentLabel:`Lambs2Slaughter`,opponentRosterId:1,won:!1,flipped:!1},{id:`w4-kayser`,week:4,rosterId:4,manager:`powpeazy`,managerShort:`Kayser`,team:`The Special One`,out:{name:`Rashee Rice`,position:`WR`,points:0,team:`KC`,note:`hamstring`},in:{name:`Brycen Tremayne`,position:`WR`,points:5.2,team:`CAR`},netImpact:5.2,scoreWith:128.44,scoreWithout:123.24,opponentScore:144.8,opponentLabel:`Turn Your Head And Goff`,opponentRosterId:11,won:!1,flipped:!1,footnote:`Vele dropped 17.4 on MNF; lost by 16.36 even with the +5.2.`},{id:`w6-jamil`,week:6,rosterId:10,manager:`BigBlue01`,managerShort:`Jamil`,team:`BigBlue`,out:{name:`Mark Andrews`,position:`TE`,points:1.4,team:`BAL`},in:{name:`Jake Ferguson`,position:`TE`,points:3.3,team:`DAL`},netImpact:1.9,scoreWith:134.98,scoreWithout:133.08,opponentScore:137.59,opponentLabel:`Put em down Jeanty`,opponentRosterId:3,won:!1,flipped:!1},{id:`w10-hady`,week:10,rosterId:6,manager:`MaduRaso`,managerShort:`Hady`,team:`El Campeon de la Liga`,out:{name:`Drake Maye`,position:`QB`,points:3.32,team:`NE`},in:{name:`Michael Penix Jr.`,position:`QB`,points:17.06},netImpact:13.74,scoreWith:187.16,scoreWithout:173.42,opponentScore:168.88,opponentLabel:`3.0.4`,opponentRosterId:5,won:!0,flipped:!1,footnote:`Without the mulligan, Hady still wins, 173.42 to 168.88.`}]},mu=pu.entries,hu={throughWeek:pu.throughWeek,weekNote:pu.weekNote};function gu(e,t){return mu.find(n=>n.rosterId===e&&n.week<=t)}function _u(e,t,n){let r=e.in.pointsPending&&t,i=e.resultPending&&e.opponentScoreLive&&n!==void 0;if(r||i)return{playerPoints:r?t:void 0,opponentMatchupPoints:i?n:void 0}}function vu(e,t){return e.resultPending&&e.opponentScoreLive&&t?.opponentMatchupPoints!==void 0?t.opponentMatchupPoints:e.opponentScore}function yu(e){return mu.filter(t=>t.week===e).sort((e,t)=>e.rosterId-t.rosterId)}function bu(e){return mu.filter(t=>t.week<=e).length}function xu(e){return mu.filter(t=>t.week<=e&&t.flipped).length}function Su(e,t){if(!e.pointsPending)return e.points;let n=e.sleeperPlayerId;return t?.playerPoints&&n&&n in t.playerPoints?t.playerPoints[n]:null}function Cu(e,t){if(e.netImpactPending||e.in.pointsPending){let n=Su(e.in,t);return n===null?null:n-e.out.points}return e.netImpactOverride===void 0?e.netImpact:e.netImpactOverride}function wu(e,t){if(e.pointsPending){let n=Su(e,t);return n===null?`TBD`:`${ju(n)} (live)`}return ju(e.points)}function Tu(e,t,n=!1){let r=Cu(e,t);if(r===null)return`TBD`;let i=Mu(r);return n?`${i} so far`:i}function Eu(e,t){let n=Cu(e,t);return n===null?e.scoreWith:e.scoreWithout+n}function Du(e,t=1/0,n){let r=gu(e,t);if(!r)return{used:!1};let i=r.out.note?` (${r.out.note})`:``,a=r.resultPending===!0;return{used:!0,week:r.week,outLine:`OUT ${r.out.name} ${ju(r.out.points)}${i}`,inLine:`IN ${r.in.name} ${wu(r.in,n)}`,netLine:`Net ${Tu(r,n,a)}`}}function Ou(e){return Ss(e.rosterId,e.managerShort??e.manager)}function ku(e){return e.opponentRosterId==null?e.opponentLabel:Ss(e.opponentRosterId,e.opponentLabel)}function Au(e,t){let n=Ou(e),r=ku(e),i=e.out.note?` (${e.out.note})`:``,a=e.resultPending?`TBD`:e.won?`W`:`L`,o=Eu(e,t),s=vu(e,t),c=e.resultPending?`Net so far`:e.won?`Won`:`Lost`,l=e.resultPending||e.won?`vs`:`to`,u=e.resultPending?void 0:e.flipped?`Flipped the result`:`No flip`,d=e.resultPending===!0;return{manager:n,outLine:`OUT ${e.out.name} ${ju(e.out.points)}${i}`,inLine:`IN ${e.in.name} ${wu(e.in,t)}`,netLine:`Net ${Tu(e,t,d)}`,resultLine:`${a} ${ju(o)}–${ju(s)}`,versusLine:`${c} ${l} ${r}`,withoutLine:`Would've been ${ju(e.scoreWithout)} without it`,flipLine:u,footnote:e.footnote}}function ju(e){return e.toFixed(2)}function Mu(e){return`${e>=0?`+`:`−`}${ju(Math.abs(e))}`}function Nu(e,t){let n=hu.throughWeek;return Math.max(e,Math.min(t,n))}function Pu(e,t,n,r){if(!iu(e,t,n))return null;let i=Nu(r,e);return i>nu(t,n)?`Week ${e} in progress. Mulligan status live through Week ${i}.`:`Week ${e} in progress, mulligan status through Week ${i}.`}function Fu(e,t){let n=e.managerShort?`${e.manager} / ${e.managerShort}`:e.manager,r=e.out.note?` (${e.out.note})`:``,i=Eu(e,t),a=vu(e,t),o=`${ju(i)}–${ju(a)}`,s=e.resultPending?`Net so far`:e.won?`Won`:`Lost`,c=e.resultPending||e.won?`vs`:`to`,l=e.resultPending?`Outcome TBD`:e.flipped?`Flipped result`:`No flip`,u=e.resultPending===!0,d=e.footnote?` · ${e.footnote}`:``,f=e.out.team?` ${e.out.team}`:``,p=e.in.team?` ${e.in.team}`:``;return`W${e.week} · ${n} (${e.team}) · OUT ${e.out.name} ${e.out.position}${f} ${ju(e.out.points)}${r} → IN ${e.in.name} ${e.in.position}${p} ${wu(e.in,t)} · Net ${Tu(e,t,u)} · ${s} ${o} ${c} ${ku(e)} (would've been ${ju(e.scoreWithout)} without it) · ${l}${d}`}var Iu=12;function Lu({used:e}){return(0,B.jsxs)(`div`,{className:`flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1`,"aria-label":`${e} of ${Iu} mulligans used`,children:[(0,B.jsx)(`div`,{className:`flex max-w-full flex-wrap gap-1`,children:Array.from({length:Iu},(t,n)=>(0,B.jsx)(`span`,{className:`h-3 w-3 shrink-0 rounded-full border ${n<e?`border-amber-400 bg-amber-400`:`border-[var(--gwb-border)] bg-[#0d1319]`}`,"aria-hidden":!0},n))}),(0,B.jsxs)(`span`,{className:`text-xs text-[var(--gwb-muted)]`,children:[e,` used · `,Iu-e,` left`]})]})}function Ru({rows:e,selectedWeek:t,statusThroughWeek:n,deferralNote:r,weekMatchups:i,onNegativeMulliganOpen:a}){let o=yu(t),s=bu(n),c=xu(n),l=[...e].sort((e,t)=>e.teamName.localeCompare(t.teamName)),u=`${c} of ${s} flipped, ${s} used, ${12-s} left.`;return(0,B.jsxs)(`div`,{id:`mulligans-section`,className:`min-w-0 space-y-6`,children:[r&&(0,B.jsx)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:r}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`h3`,{className:`mb-2 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Mulligan status`}),(0,B.jsx)(Lu,{used:s}),(0,B.jsxs)(`p`,{className:`mb-3 mt-2 break-words text-xs leading-relaxed text-[var(--gwb-muted)]`,children:[`One per manager per season through Week `,n,`. `,u,n>=hu.throughWeek&&hu.weekNote?` ${hu.weekNote}`:``]}),(0,B.jsx)(`ul`,{className:`overflow-hidden rounded-xl border border-[var(--gwb-border)]`,children:l.map(e=>{let r=gu(e.rosterId,n),a;if(r&&r.week===t){let t=i?.find(t=>t.roster_id===e.rosterId),n=r.opponentRosterId==null?void 0:i?.find(e=>e.roster_id===r.opponentRosterId);a=_u(r,t?.players_points,n?.points)}let o=Du(e.rosterId,n,a);return(0,B.jsxs)(`li`,{className:`min-w-0 border-t border-[var(--gwb-border)] px-3 py-3 first:border-t-0 odd:bg-[#0d1319]`,children:[(0,B.jsx)(`div`,{className:`font-medium break-words`,children:e.teamName}),(0,B.jsx)(`div`,{className:`text-xs text-[var(--gwb-muted)]`,children:Ss(e.rosterId,e.displayName)}),o.used?(0,B.jsxs)(`div`,{className:`mt-2 space-y-0.5 text-sm leading-snug`,children:[(0,B.jsxs)(`p`,{className:`text-xs font-semibold uppercase tracking-wide text-amber-300`,children:[`Used · Week `,o.week]}),(0,B.jsx)(`p`,{className:`break-words`,children:o.outLine}),(0,B.jsx)(`p`,{className:`break-words`,children:o.inLine}),(0,B.jsx)(`p`,{className:`break-words text-amber-200`,children:o.netLine})]}):(0,B.jsx)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:`Available`})]},e.rosterId)})})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`h3`,{className:`mb-2 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:[`Week `,t,` mulligans`]}),o.length===0?(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`No mulligans used in Week `,t,`.`]}):(0,B.jsx)(`ul`,{className:`space-y-3`,children:o.map(e=>{let t=i?.find(t=>t.roster_id===e.rosterId),n=e.opponentRosterId==null?void 0:i?.find(t=>t.roster_id===e.opponentRosterId),r=_u(e,t?.players_points,n?.points);return(0,B.jsx)(zu,{entry:e,liveCtx:r,onOpen:a},e.id)})})]})]})}function zu({entry:e,liveCtx:t,onOpen:n}){let r=Cu(e,t),i=r!==null&&r<0,a=Au(e,t);return(0,B.jsxs)(`li`,{className:`min-w-0 rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-3 text-sm`,onClick:()=>{i&&n?.()},children:[(0,B.jsx)(`p`,{className:`break-words text-base font-semibold leading-snug text-[var(--gwb-text)]`,children:a.manager}),(0,B.jsxs)(`div`,{className:`mt-2 space-y-0.5 leading-snug`,children:[(0,B.jsx)(`p`,{className:`break-words`,children:a.outLine}),(0,B.jsx)(`p`,{className:`break-words`,children:a.inLine}),(0,B.jsx)(`p`,{className:`break-words font-medium text-amber-200`,children:a.netLine}),(0,B.jsx)(`p`,{className:`break-words font-medium`,children:a.resultLine})]}),(0,B.jsxs)(`div`,{className:`mt-2 space-y-0.5 break-words text-xs leading-relaxed text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`p`,{children:a.versusLine}),(0,B.jsx)(`p`,{children:a.withoutLine}),a.flipLine?(0,B.jsx)(`p`,{children:a.flipLine}):null,a.footnote?(0,B.jsx)(`p`,{children:a.footnote}):null]})]})}function Bu({label:e,pressed:t,showTapHint:n,onToggle:r}){return(0,B.jsxs)(`div`,{className:`flex max-w-full flex-col items-end gap-1`,children:[(0,B.jsxs)(`button`,{type:`button`,className:`inline-flex items-center gap-2 rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-1.5 text-sm font-medium text-[var(--gwb-text)] hover:border-[var(--gwb-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gwb-accent)]`,"aria-pressed":t,"aria-label":e,onClick:r,children:[(0,B.jsx)(`span`,{"aria-hidden":`true`,children:t?`🔊`:`🔇`}),e]}),n&&(0,B.jsx)(`p`,{className:`max-w-[11rem] text-right text-[10px] leading-snug text-[var(--gwb-muted)] sm:max-w-none sm:text-xs`,"aria-live":`polite`,children:`Tap anywhere for sound`})]})}var Vu={"results-w1-m1":`FINAL: MAURICIO TAKES IT`,"results-w1-m2":`FINAL: KAYSER TAKES IT`,"results-w1-m3":`FINAL: MATT TAKES IT`,"results-w1-m4":`FINAL: JAMIL TAKES IT`,"results-w1-m5":`FINAL: STEVEN TAKES IT`,"results-w1-m6":`FINAL: MANNY TAKES IT`,"results-w2-m1":`FINAL: Hady TAKES IT`,"results-w2-m2":`FINAL: NARKING TAKES IT`,"results-w2-m3":`FINAL: KAYSER TAKES IT`,"results-w2-m4":`FINAL: STEVEN TAKES IT`,"results-w2-m5":`FINAL: MANNY TAKES IT`,"results-w2-m6":`FINAL: ERIC TAKES IT`,"results-w3-m1":`FINAL: CROOKE TAKES IT`,"results-w3-m2":`FINAL: Hady TAKES IT`,"results-w3-m3":`FINAL: STEVEN TAKES IT`,"results-w3-m4":`FINAL: KAYSER TAKES IT`,"results-w3-m5":`FINAL: ERIC TAKES IT`,"results-w3-m6":`FINAL: JAMIL TAKES IT`,"results-w4-m1":`FINAL: STEVEN TAKES IT`,"results-w4-m2":`FINAL: FRANKIE TAKES IT`,"results-w4-m3":`FINAL: Hady TAKES IT`,"results-w4-m4":`FINAL: JAMIL TAKES IT`,"results-w4-m5":`FINAL: MAURICIO TAKES IT`,"results-w4-m6":`FINAL: DANNY TAKES IT`,"results-w5-m1":`FINAL: CROOKE TAKES IT`,"results-w5-m2":`FINAL: DANNY TAKES IT`,"results-w5-m3":`FINAL: ERIC TAKES IT`,"results-w5-m4":`FINAL: HADY TAKES IT`,"results-w5-m5":`FINAL: MAURICIO TAKES IT`,"results-w5-m6":`FINAL: MATT TAKES IT`,"results-w6-m1":`FINAL: CROOKE TAKES IT`,"results-w6-m2":`FINAL: STEVEN TAKES IT`,"results-w6-m3":`FINAL: DANNY TAKES IT`,"results-w6-m4":`FINAL: NARKING TAKES IT`,"results-w6-m5":`FINAL: HADY TAKES IT`,"results-w6-m6":`FINAL: MAURICIO TAKES IT`,"results-w7-m1":`Crooke beats Eric 136.45-110.86`,"results-w7-m2":`Frankie beats Manny 161.66-124.44`,"results-w7-m3":`Steven beats Jamil 187.82-163.40`,"results-w7-m4":`Matt beats Danny 139.98-135.83`,"results-w7-m5":`Narking beats Kayser 129.70-87.97`,"results-w7-m6":`Hady beats Mauricio 141.51-118.30`,"results-w8-m1":`Frankie beats Crooke 234.85-116.83`,"results-w8-m2":`Eric beats Jamil 162.00-141.62`,"results-w8-m3":`Matt beats Manny 151.46-97.85`,"results-w8-m4":`Steven beats Kayser 137.64-94.32`,"results-w8-m5":`Mauricio beats Danny 121.69-112.27`,"results-w8-m6":`Hady beats Narking 179.93-97.97`,"vs-w1-m1":`Week 1 · Mauricio vs Crooke`,"vs-w1-m2":`Week 1 · Kayser vs Hady`,"vs-w1-m3":`Week 1 · Matt vs Narking`,"vs-w1-m4":`Week 1 · Jamil vs Danny`,"vs-w1-m5":`Week 1 · Steven vs Frankie`,"vs-w1-m6":`Week 1 · Manny vs Eric`,"vs-w2-m1":`Week 2 · Hady vs Crooke`,"vs-w2-m2":`Week 2 · Narking vs Mauricio`,"vs-w2-m3":`Week 2 · Kayser vs Danny`,"vs-w2-m4":`Week 2 · Steven vs Matt`,"vs-w2-m5":`Week 2 · Manny vs Jamil`,"vs-w2-m6":`Week 2 · Eric vs Frankie`,"vs-w3-m1":`Week 3 · Crooke vs Narking`,"vs-w3-m2":`Week 3 · Hady vs Danny`,"vs-w3-m3":`Week 3 · Steven vs Mauricio`,"vs-w3-m4":`Week 3 · Kayser vs Manny`,"vs-w3-m5":`Week 3 · Eric vs Matt`,"vs-w3-m6":`Week 3 · Jamil vs Frankie`,"vs-w4-m1":`Week 4 · Steven vs Narking`,"vs-w4-m2":`Week 4 · Frankie vs Kayser`,"vs-w4-m3":`Week 4 · Hady vs Manny`,"vs-w4-m4":`Week 4 · Jamil vs Matt`,"vs-w4-m5":`Week 4 · Mauricio vs Eric`,"vs-w4-m6":`Week 4 · Danny vs Crooke`,"vs-w5-m1":`Week 5 · Crooke vs Steven`,"vs-w5-m2":`Week 5 · Danny vs Manny`,"vs-w5-m3":`Week 5 · Eric vs Narking`,"vs-w5-m4":`Week 5 · Hady vs Frankie`,"vs-w5-m5":`Week 5 · Mauricio vs Jamil`,"vs-w5-m6":`Week 5 · Matt vs Kayser`,"vs-w6-m1":`Crooke vs Manny`,"vs-w6-m2":`Eric vs Steven`,"vs-w6-m3":`Danny vs Frankie`,"vs-w6-m4":`Narking vs Jamil`,"vs-w6-m5":`Hady vs Matt`,"vs-w6-m6":`Mauricio vs Kayser`,"vs-w7-m1":`Eric vs Crooke`,"vs-w7-m2":`Manny vs Frankie`,"vs-w7-m3":`Steven vs Jamil`,"vs-w7-m4":`Danny vs Matt`,"vs-w7-m5":`Narking vs Kayser`,"vs-w7-m6":`Mauricio vs Hady`,"vs-w8-m1":`Crooke vs Frankie`,"vs-w8-m2":`Eric vs Jamil`,"vs-w8-m3":`Manny vs Matt`,"vs-w8-m4":`Kayser vs Steven`,"vs-w8-m5":`Danny vs Mauricio`,"vs-w8-m6":`Narking vs Hady`,"vs-w9-m1":`Crooke vs Jamil`,"vs-w9-m2":`Frankie vs Matt`,"vs-w9-m3":`Kayser vs Eric`,"vs-w9-m4":`Mauricio vs Manny`,"vs-w9-m5":`Hady vs Steven`,"vs-w9-m6":`Danny vs Narking`,"results-w9-m1":`Crooke beats Jamil 212.03-168.18`,"results-w9-m2":`Matt beats Frankie 151.58-125.26`,"results-w9-m3":`Eric beats Kayser 127.45-89.08`,"results-w9-m4":`Manny beats Mauricio 136.11-110.89`,"results-w9-m5":`Hady beats Steven 132.83-114.13`,"results-w9-m6":`Danny beats Narking 156.01-118.34`,"vs-w10-m1":`Crooke vs Matt`,"vs-w10-m2":`Kayser vs Jamil`,"vs-w10-m3":`Mauricio vs Frankie`,"vs-w10-m4":`Eric vs Hady`,"vs-w10-m5":`Narking vs Manny`,"vs-w10-m6":`Danny vs Steven`,"results-w10-m1":`Matt beats Crooke 198.73-166.04`,"results-w10-m2":`Kayser beats Jamil 108.58-105.98`,"results-w10-m3":`Mauricio beats Frankie 195.10-135.40`,"results-w10-m4":`Hady beats Eric 187.16-168.88`,"results-w10-m5":`Manny beats Narking 188.22-139.86`,"results-w10-m6":`Steven beats Danny 147.78-111.08`,"vs-w11-m1":`Kayser vs Crooke`,"vs-w11-m2":`Mauricio vs Matt`,"vs-w11-m3":`Hady vs Jamil`,"vs-w11-m4":`Narking vs Frankie`,"vs-w11-m5":`Danny vs Eric`,"vs-w11-m6":`Steven vs Manny`,"vs-w12-m1":`Mauricio vs Crooke`,"vs-w12-m2":`Kayser vs Hady`,"vs-w12-m3":`Narking vs Matt`,"vs-w12-m4":`Danny vs Jamil`,"vs-w12-m5":`Steven vs Frankie`,"vs-w12-m6":`Eric vs Manny`,"results-w11-m1":`Crooke beats Kayser 143.00-115.88`,"results-w11-m2":`Mauricio beats Matt 153.42-143.87`,"results-w11-m3":`Hady beats Jamil 113.49-83.91`,"results-w11-m4":`Narking beats Frankie 142.38-84.40`,"results-w11-m5":`Eric beats Danny 170.68-106.77`,"results-w11-m6":`Manny beats Steven 154.61-114.96`,"results-w12-m1":`Mauricio beats Crooke 142.07-117.48`,"results-w12-m2":`Hady beats Kayser 190.66-112.78`,"results-w12-m3":`Matt beats Narking 159.53-127.59`,"results-w12-m4":`Jamil beats Danny 195.14-156.39`,"results-w12-m5":`Steven beats Frankie 184.92-43.55`,"results-w12-m6":`Manny beats Eric 166.92-125.60`,"results-w13-m1":`Crooke beats Hady 91.45-87.25`,"results-w13-m2":`Narking beats Mauricio 172.74-166.19`,"results-w13-m3":`Danny beats Kayser 102.98-72.24`,"results-w13-m4":`Matt beats Steven 144.34-54.00`,"results-w13-m5":`Manny beats Jamil 174.98-116.98`,"results-w13-m6":`Eric beats Frankie 157.75-129.40`,"vs-w13-m1":`Hady vs Crooke`,"vs-w13-m2":`Mauricio vs Narking`,"vs-w13-m3":`Danny vs Kayser`,"vs-w13-m4":`Steven vs Matt`,"vs-w13-m5":`Manny vs Jamil`,"vs-w13-m6":`Eric vs Frankie`,"w1-slide-01":`We Are So Back`,"w1-slide-02":`199.39: One Point From 200`,"w1-slide-03":`The Lamb Slaughter`,"w1-slide-04":`158 Points. Wasted.`,"w1-slide-05":`Champ Humbled`,"w1-slide-06":`4.09 Points Heartbreak`,"w1-slide-07":`State of the League`,"w1-slide-08":`Steven 199.39 def Frankie`,"w1-slide-09":`Matt 175.08 def Narking`,"w1-slide-10":`Jamil 171.70 def Danny`,"w1-slide-11":`Kayser 138.69 def Hady`,"w1-slide-12":`Mauricio 137.10 def Crooke`,"w1-slide-13":`Manny 133.22 def Eric`,"w1-slide-14":`Final Damage`,"w1-slide-15":`Week 1 Awards`,"w1-slide-16":`Week 2: Overreactions`,"w2-slide-01":`Mulligans, Monday Night Murders`,"w2-slide-02":`The Mulligan Goes Lethal`,"w2-slide-03":`The Failed Mulligan`,"w2-slide-04":`Got the Dub`,"w2-slide-05":`0.89 Was Not Enough`,"w2-slide-06":`2-0 and Unexplained`,"w2-slide-07":`State of the League`,"w2-slide-08":`Manny 183.99 def Jamil`,"w2-slide-09":`Kayser 170.91 def Danny`,"w2-slide-10":`Hady 151.04 def Crooke`,"w2-slide-11":`Steven 134.93 def Matt`,"w2-slide-12":`Eric 142.69 def Frankie`,"w2-slide-13":`Narking 131.93 def Mauricio`,"w2-slide-14":`Final Damage`,"w2-slide-15":`Week 2 Awards`,"w2-slide-16":`Week 3 Lookahead`,"w3-slide-01":`The Receipts Have Been Processed`,"w3-slide-02":`199.19. Again.`,"w3-slide-03":`The Negative Mulligan`,"w3-slide-04":`Branding Matters`,"w3-slide-05":`Frankie Called Out the AI`,"w3-slide-06":`1.82 Points`,"w3-slide-07":`State of the League`,"w3-slide-08":`Steven 199.19 def Mauricio`,"w3-slide-09":`Kayser 151.93 def Manny`,"w3-slide-10":`Crooke 167.66 def Narking`,"w3-slide-11":`Hady 131.97 def Danny`,"w3-slide-12":`Eric 130.39 def Matt`,"w3-slide-13":`Jamil 113.55 def Frankie`,"w3-slide-14":`Final Damage`,"w3-slide-15":`Week 3 Awards`,"w3-slide-16":`The Second Negative Mulligan`,"w4-slide-01":`The Frankie Zone Has Been Evacuated`,"w4-slide-02":`Steven 180.56 def Narking`,"w4-slide-03":`Mauricio 141.24 def Eric`,"w4-slide-04":`Frankie 144.80 def Kayser`,"w4-slide-05":`Danny 163.91 def Crooke`,"w4-slide-06":`Hady 141.65 def Manny`,"w4-slide-07":`Jamil 162.83 def Matt`,"w4-slide-08":`Kayser Mulligan #7: Good Mulligan, Lost Anyway`,"w4-slide-09":`Frankie Zone Temporarily Closed`,"w4-slide-10":`But One Very Nice Website`,"w4-slide-11":`Final Week 4 Scoring`,"w4-slide-12":`Stat of the Week: 0.03`,"w4-slide-13":`Standings After Week 4`,"w4-slide-14":`AI Hady Got Cooked`,"w4-slide-15":`Week 4 Awards`,"w4-slide-16":`Week 5: We Run It Back`,"w5-slide-01":`Steven's Perfect Season Is Over`,"w5-slide-02":`Crooke 159.29 def Steven`,"w5-slide-03":`Hady 212.33 def Frankie`,"w5-slide-04":`Danny 176.78 def Manny`,"w5-slide-05":`Mauricio 204.16 def Jamil`,"w5-slide-06":`Matt 176.87 def Kayser`,"w5-slide-07":`Eric 145.67 def Narking`,"w5-slide-08":`Bench Watch: Left on the Pine`,"w5-slide-09":`Frankie Zone Check-In`,"w5-slide-10":`Week 5 Top Scorers`,"w5-slide-11":`Final Week 5 Scoring`,"w5-slide-12":`Closest Game & Biggest Blowout`,"w5-slide-13":`Standings After Week 5`,"w5-slide-14":`Biggest Blowout: Hady vs Frankie`,"w5-slide-15":`Week 5 Awards`,"w5-slide-16":`Week 6: No Undefeateds`};function Hu(e,t){let n=Vu[e]?.trim();return!n||n===e||/^Slide \d+$/i.test(n)?t:n}var Uu=new Set(Wc.map(e=>e.id));function W(e){return e.filter(e=>!Uu.has(e.id))}function Wu(e){return Gu(e).flatMap(e=>e.slides)}function Gu(e){let t=[],n={1:W(J),2:W(Y),3:W(X),4:W(ed),5:W(td),6:W(nd),7:W(rd),8:W(id),9:W(ad),10:W(od),11:W(sd),12:W(cd),13:W(ld)},r={1:W(dd),2:W(fd),3:W(pd),4:W(md),5:W(gd),6:W(_d),7:W(vd),8:W(yd),9:W(bd),10:W(xd),11:W(Sd),12:W(Cd),13:W(wd)}[e];r?.length&&t.push({kind:`results`,heading:`Results`,slides:r});let i={1:W(Zu),2:W(Qu),3:W($u),4:W(ud),5:W(hd)}[e];i?.length&&t.push({kind:`report`,heading:`Report`,slides:i});let a=n[e];return a?.length&&t.push({kind:`matchups`,heading:`Matchups`,slides:a}),t}var Ku={width:1080,height:1350},qu={width:1e3,height:1400};function Ju(e,t,n=Ku){return{id:e,title:Hu(e,t),basename:e,...n}}function G(e,t){return Ju(e,t)}function Yu(e,t,n){return Ju(`w${e}-slide-${String(t).padStart(2,`0`)}`,n)}function Xu(e,t){return t.map((t,n)=>Yu(e,n+1,t))}var Zu=Xu(1,[`We are so back`,`Slide 2`,`Slide 3`,`Slide 4`,`Slide 5`,`Slide 6`,`Slide 7`,`Slide 8`,`Slide 9`,`Slide 10`,`Slide 11`,`Slide 12`,`Slide 13`,`Slide 14`,`Slide 15`,`Slide 16`]),Qu=Xu(2,[`Week 2 final report`,`Slide 2`,`Slide 3`,`Slide 4`,`Slide 5`,`Slide 6`,`Slide 7`,`Slide 8`,`Slide 9`,`Slide 10`,`Slide 11`,`Slide 12`,`Slide 13`,`Slide 14`,`Slide 15`,`Slide 16`]),$u=Xu(3,[`Week 3 final report`,`Slide 2`,`Slide 3`,`Slide 4`,`Slide 5`,`Slide 6`,`Slide 7`,`Slide 8`,`Slide 9`,`Slide 10`,`Slide 11`,`Slide 12`,`Slide 13`,`Slide 14`,`Slide 15`,`Slide 16`]);function K(e,t){return Ju(e,t,qu)}function q(e,t){return Ju(e,t,qu)}var J=[K(`vs-w1-m1`,`Mauricio vs Crooke`),K(`vs-w1-m2`,`Kayser vs Hady`),K(`vs-w1-m3`,`Matt vs Narking`),K(`vs-w1-m4`,`Jamil vs Danny`),K(`vs-w1-m5`,`Steven vs Frankie`),K(`vs-w1-m6`,`Manny vs Eric`)],Y=[K(`vs-w2-m1`,`Hady vs Crooke`),K(`vs-w2-m2`,`Narking vs Mauricio`),K(`vs-w2-m3`,`Kayser vs Danny`),K(`vs-w2-m4`,`Steven vs Matt`),K(`vs-w2-m5`,`Manny vs Jamil`),K(`vs-w2-m6`,`Eric vs Frankie`)],X=[K(`vs-w3-m1`,`Crooke vs Narking`),K(`vs-w3-m2`,`Hady vs Danny`),K(`vs-w3-m3`,`Steven vs Mauricio`),K(`vs-w3-m4`,`Kayser vs Manny`),K(`vs-w3-m5`,`Eric vs Matt`),K(`vs-w3-m6`,`Jamil vs Frankie`)],ed=[K(`vs-w4-m1`,`Steven vs Narking`),K(`vs-w4-m2`,`Frankie vs Kayser`),K(`vs-w4-m3`,`Hady vs Manny`),K(`vs-w4-m4`,`Jamil vs Matt`),K(`vs-w4-m5`,`Mauricio vs Eric`),K(`vs-w4-m6`,`Danny vs Crooke`)],td=[K(`vs-w5-m1`,`Crooke vs Steven`),K(`vs-w5-m2`,`Danny vs Manny`),K(`vs-w5-m3`,`Eric vs Narking`),K(`vs-w5-m4`,`Hady vs Frankie`),K(`vs-w5-m5`,`Mauricio vs Jamil`),K(`vs-w5-m6`,`Matt vs Kayser`)],nd=[K(`vs-w6-m1`,`Crooke vs Manny`),K(`vs-w6-m2`,`Eric vs Steven`),K(`vs-w6-m3`,`Danny vs Frankie`),K(`vs-w6-m4`,`Narking vs Jamil`),K(`vs-w6-m5`,`Hady vs Matt`),K(`vs-w6-m6`,`Mauricio vs Kayser`)],rd=[K(`vs-w7-m1`,`Eric vs Crooke`),K(`vs-w7-m2`,`Manny vs Frankie`),K(`vs-w7-m3`,`Steven vs Jamil`),K(`vs-w7-m4`,`Danny vs Matt`),K(`vs-w7-m5`,`Narking vs Kayser`),K(`vs-w7-m6`,`Mauricio vs Hady`)],id=[K(`vs-w8-m1`,`Crooke vs Frankie`),K(`vs-w8-m2`,`Eric vs Jamil`),K(`vs-w8-m3`,`Manny vs Matt`),K(`vs-w8-m4`,`Kayser vs Steven`),K(`vs-w8-m5`,`Danny vs Mauricio`),K(`vs-w8-m6`,`Narking vs Hady`)],ad=[K(`vs-w9-m1`,`Crooke vs Jamil`),K(`vs-w9-m2`,`Frankie vs Matt`),K(`vs-w9-m3`,`Kayser vs Eric`),K(`vs-w9-m4`,`Mauricio vs Manny`),K(`vs-w9-m5`,`Hady vs Steven`),K(`vs-w9-m6`,`Danny vs Narking`)],od=[K(`vs-w10-m1`,`Crooke vs Matt`),K(`vs-w10-m2`,`Kayser vs Jamil`),K(`vs-w10-m3`,`Mauricio vs Frankie`),K(`vs-w10-m4`,`Eric vs Hady`),K(`vs-w10-m5`,`Narking vs Manny`),K(`vs-w10-m6`,`Danny vs Steven`)],sd=[K(`vs-w11-m1`,`Kayser vs Crooke`),K(`vs-w11-m2`,`Mauricio vs Matt`),K(`vs-w11-m3`,`Hady vs Jamil`),K(`vs-w11-m4`,`Narking vs Frankie`),K(`vs-w11-m5`,`Danny vs Eric`),K(`vs-w11-m6`,`Steven vs Manny`)],cd=[K(`vs-w12-m1`,`Mauricio vs Crooke`),K(`vs-w12-m2`,`Kayser vs Hady`),K(`vs-w12-m3`,`Narking vs Matt`),K(`vs-w12-m4`,`Danny vs Jamil`),K(`vs-w12-m5`,`Steven vs Frankie`),K(`vs-w12-m6`,`Eric vs Manny`)],ld=[K(`vs-w13-m1`,`Hady vs Crooke`),K(`vs-w13-m2`,`Mauricio vs Narking`),K(`vs-w13-m3`,`Danny vs Kayser`),K(`vs-w13-m4`,`Steven vs Matt`),K(`vs-w13-m5`,`Manny vs Jamil`),K(`vs-w13-m6`,`Eric vs Frankie`)],ud=[G(`w4-slide-01`,`The Frankie Zone Has Been Evacuated`),G(`w4-slide-02`,`Steven 180.56 def Narking`),G(`w4-slide-03`,`Mauricio 141.24 def Eric`),G(`w4-slide-04`,`Frankie 144.80 def Kayser`),G(`w4-slide-05`,`Danny 163.91 def Crooke`),G(`w4-slide-06`,`Hady 141.65 def Manny`),G(`w4-slide-07`,`Jamil 162.83 def Matt`),G(`w4-slide-08`,`Kayser Mulligan #7: Good Mulligan, Lost Anyway`),G(`w4-slide-09`,`Frankie Zone Temporarily Closed`),G(`w4-slide-10`,`But One Very Nice Website`),G(`w4-slide-11`,`Final Week 4 Scoring`),G(`w4-slide-12`,`Stat of the Week: 0.03`),G(`w4-slide-13`,`Standings After Week 4`),G(`w4-slide-14`,`AI Hady Got Cooked`),G(`w4-slide-15`,`Week 4 Awards`),G(`w4-slide-16`,`Week 5: We Run It Back`)],dd=[q(`results-w1-m1`,`Mauricio 137.1 – Crooke 124.5`),q(`results-w1-m2`,`Kayser 138.7 – Hady 119.4`),q(`results-w1-m3`,`Matt 175.1 – Narking 158.2`),q(`results-w1-m4`,`Jamil 171.7 – Danny 111.9`),q(`results-w1-m5`,`Steven 199.4 – Frankie 135.4`),q(`results-w1-m6`,`Manny 133.2 – Eric 129.1`)],fd=[q(`results-w2-m1`,`Hady 151.0 – Crooke 123.7`),q(`results-w2-m2`,`Narking 131.9 – Mauricio 99.8`),q(`results-w2-m3`,`Kayser 170.9 – Danny 143.0`),q(`results-w2-m4`,`Steven 134.9 – Matt 130.5`),q(`results-w2-m5`,`Manny 184.0 – Jamil 138.9`),q(`results-w2-m6`,`Eric 142.7 – Frankie 105.2`)],pd=[q(`results-w3-m1`,`Crooke 167.7 – Narking 136.7`),q(`results-w3-m2`,`Hady 132.0 – Danny 121.7`),q(`results-w3-m3`,`Steven 199.2 – Mauricio 123.9`),q(`results-w3-m4`,`Kayser 151.9 – Manny 129.7`),q(`results-w3-m5`,`Eric 130.4 – Matt 128.6`),q(`results-w3-m6`,`Jamil 113.6 – Frankie 95.8`)],md=[q(`results-w4-m1`,`Steven 180.6 – Narking 141.2`),q(`results-w4-m2`,`Frankie 144.8 – Kayser 128.4`),q(`results-w4-m3`,`Hady 141.7 – Manny 134.9`),q(`results-w4-m4`,`Jamil 162.8 – Matt 143.6`),q(`results-w4-m5`,`Mauricio 141.2 – Eric 123.7`),q(`results-w4-m6`,`Danny 163.9 – Crooke 121.3`)],hd=[G(`w5-slide-01`,`Steven's Perfect Season Is Over`),G(`w5-slide-02`,`Crooke 159.29 def Steven`),G(`w5-slide-03`,`Hady 212.33 def Frankie`),G(`w5-slide-04`,`Danny 176.78 def Manny`),G(`w5-slide-05`,`Mauricio 204.16 def Jamil`),G(`w5-slide-06`,`Matt 176.87 def Kayser`),G(`w5-slide-07`,`Eric 145.67 def Narking`),G(`w5-slide-08`,`Bench Watch: Left on the Pine`),G(`w5-slide-09`,`Frankie Zone Check-In`),G(`w5-slide-10`,`Week 5 Top Scorers`),G(`w5-slide-11`,`Final Week 5 Scoring`),G(`w5-slide-12`,`Closest Game & Biggest Blowout`),G(`w5-slide-13`,`Standings After Week 5`),G(`w5-slide-14`,`Biggest Blowout: Hady vs Frankie`),G(`w5-slide-15`,`Week 5 Awards`),G(`w5-slide-16`,`Week 6: No Undefeateds`)],gd=[q(`results-w5-m1`,`Crooke 159.3 – Steven 120.8`),q(`results-w5-m2`,`Danny 176.8 – Manny 122.2`),q(`results-w5-m3`,`Eric 145.7 – Narking 95.9`),q(`results-w5-m4`,`Hady 212.3 – Frankie 101.1`),q(`results-w5-m5`,`Mauricio 204.2 – Jamil 143.5`),q(`results-w5-m6`,`Matt 176.9 – Kayser 150.3`)],_d=[q(`results-w6-m1`,`Crooke 128.80 – Manny 124.52`),q(`results-w6-m2`,`Steven 119.93 – Eric 99.59`),q(`results-w6-m3`,`Danny 131.40 – Frankie 111.23`),q(`results-w6-m4`,`Narking 137.59 – Jamil 134.98`),q(`results-w6-m5`,`Hady 144.85 – Matt 125.69`),q(`results-w6-m6`,`Mauricio 143.21 – Kayser 93.27`)],vd=[q(`results-w7-m1`,`Crooke beats Eric 136.45-110.86`),q(`results-w7-m2`,`Frankie beats Manny 161.66-124.44`),q(`results-w7-m3`,`Steven beats Jamil 187.82-163.40`),q(`results-w7-m4`,`Matt beats Danny 139.98-135.83`),q(`results-w7-m5`,`Narking beats Kayser 129.70-87.97`),q(`results-w7-m6`,`Hady beats Mauricio 141.51-118.30`)],yd=[q(`results-w8-m1`,`Frankie beats Crooke 234.85-116.83`),q(`results-w8-m2`,`Eric beats Jamil 162.00-141.62`),q(`results-w8-m3`,`Matt beats Manny 151.46-97.85`),q(`results-w8-m4`,`Steven beats Kayser 137.64-94.32`),q(`results-w8-m5`,`Mauricio beats Danny 121.69-112.27`),q(`results-w8-m6`,`Hady beats Narking 179.93-97.97`)],bd=[q(`results-w9-m1`,`Crooke beats Jamil 212.03-168.18`),q(`results-w9-m2`,`Matt beats Frankie 151.58-125.26`),q(`results-w9-m3`,`Eric beats Kayser 127.45-89.08`),q(`results-w9-m4`,`Manny beats Mauricio 136.11-110.89`),q(`results-w9-m5`,`Hady beats Steven 132.83-114.13`),q(`results-w9-m6`,`Danny beats Narking 156.01-118.34`)],xd=[q(`results-w10-m1`,`Matt beats Crooke 198.73-166.04`),q(`results-w10-m2`,`Kayser beats Jamil 108.58-105.98`),q(`results-w10-m3`,`Mauricio beats Frankie 195.10-135.40`),q(`results-w10-m4`,`Hady beats Eric 187.16-168.88`),q(`results-w10-m5`,`Manny beats Narking 188.22-139.86`),q(`results-w10-m6`,`Steven beats Danny 147.78-111.08`)],Sd=[q(`results-w11-m1`,`Crooke beats Kayser 143.00-115.88`),q(`results-w11-m2`,`Mauricio beats Matt 153.42-143.87`),q(`results-w11-m3`,`Hady beats Jamil 113.49-83.91`),q(`results-w11-m4`,`Narking beats Frankie 142.38-84.40`),q(`results-w11-m5`,`Eric beats Danny 170.68-106.77`),q(`results-w11-m6`,`Manny beats Steven 154.61-114.96`)],Cd=[q(`results-w12-m1`,`Mauricio beats Crooke 142.07-117.48`),q(`results-w12-m2`,`Hady beats Kayser 190.66-112.78`),q(`results-w12-m3`,`Matt beats Narking 159.53-127.59`),q(`results-w12-m4`,`Jamil beats Danny 195.14-156.39`),q(`results-w12-m5`,`Steven beats Frankie 184.92-43.55`),q(`results-w12-m6`,`Manny beats Eric 166.92-125.60`)],wd=[q(`results-w13-m1`,`Crooke beats Hady 91.45-87.25`),q(`results-w13-m2`,`Narking beats Mauricio 172.74-166.19`),q(`results-w13-m3`,`Danny beats Kayser 102.98-72.24`),q(`results-w13-m4`,`Matt beats Steven 144.34-54.00`),q(`results-w13-m5`,`Manny beats Jamil 174.98-116.98`),q(`results-w13-m6`,`Eric beats Frankie 157.75-129.40`)],Td=`https://api.sleeper.app/projections/nfl`;function Ed(e,t){let n=0;for(let r of e.starters??[]){if(!r||r===`0`||/^[A-Z]{2,4}$/.test(r))continue;let e=t[r];typeof e==`number`&&!Number.isNaN(e)&&(n+=e)}return n}async function Dd(e,t,n=`regular`){let r=`${Td}/${e}/${t}?season_type=${n}`;try{let e=await fetch(r);if(!e.ok)return null;let t=await e.json(),n={};if(Array.isArray(t)){for(let e of t){let t=e.player_id;if(!t)continue;let r=e.stats?.pts_ppr??e.stats?.pts_half_ppr??e.stats?.pts_std;typeof r==`number`&&!Number.isNaN(r)&&(n[t]=r)}return Object.keys(n).length?n:null}if(t&&typeof t==`object`){for(let[e,r]of Object.entries(t)){let t=r.stats??r.pts_ppr,i=typeof t==`object`?t.pts_ppr??t.pts_std:r.pts_ppr;typeof i==`number`&&!Number.isNaN(i)&&(n[e]=i)}return Object.keys(n).length?n:null}return null}catch{return null}}function Od(e,t){return`proj ${e.toFixed(1)} – ${t.toFixed(1)}`}function kd(e,t,n){if(!t)return!1;let r=Cs(e);if(!r.length)return!1;for(let{home:e,away:i}of r){if(e.points>0||i.points>0)return!1;let r=e.starters?.some((t,n)=>(e.starters_points?.[n]??0)>0),a=i.starters?.some((e,t)=>(i.starters_points?.[t]??0)>0);if(r||a||n?.length&&Ls(e,i,t,n))return!1}return!0}function Ad(e,t,n){let r=Ed(e,n),i=Ed(t,n);return r<=0&&i<=0?null:Od(r,i)}function jd({basename:e,title:t,className:n=``}){let[r,i]=(0,v.useState)(`idle`);return(0,B.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--gwb-accent)] disabled:opacity-50 ${n}`,disabled:r===`busy`,onClick:()=>{i(`busy`),Jc(e,t).then(e=>{i(e===`error`?`error`:`done`),e!==`error`&&window.setTimeout(()=>i(`idle`),2e3)})},children:r===`busy`?`Preparing…`:r===`done`?`Saved`:r===`error`?`Try again`:`Share card`})}var Md=540;function Nd(e){return Math.round(Md*e.height/e.width)}function Pd({slide:e,onOpen:t,loadImmediately:n,buttonRef:r,projectionLine:i}){let a=Kc(e.basename,`thumb`,`jpg`),o=(0,v.useRef)(null),[s,c]=(0,v.useState)(n);(0,v.useEffect)(()=>{if(n||s)return;let e=o.current;if(!e||typeof IntersectionObserver>`u`){c(!0);return}let t=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(c(!0),t.disconnect())},{rootMargin:`240px 0px`});return t.observe(e),()=>t.disconnect()},[n,s]);let l=n||s;return(0,B.jsxs)(`button`,{ref:e=>{o.current=e,r&&`current`in r&&(r.current=e)},type:`button`,className:`group block w-full shrink-0 overflow-hidden rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] text-left transition hover:border-[var(--gwb-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gwb-accent)]`,onClick:t,"aria-label":`Open ${e.title}`,children:[l?(0,B.jsx)(`img`,{src:a,alt:``,width:Md,height:Nd(e),loading:`lazy`,decoding:`async`,style:{aspectRatio:`${e.width} / ${e.height}`},className:`w-full bg-[#0d1319] object-contain transition group-hover:opacity-95`}):(0,B.jsx)(`div`,{className:`w-full bg-[#0d1319]`,style:{aspectRatio:`${e.width} / ${e.height}`},"aria-hidden":!0}),(0,B.jsx)(`p`,{className:`truncate px-2 py-1.5 text-xs text-[var(--gwb-muted)]`,children:e.title}),i&&(0,B.jsx)(`p`,{className:`px-2 pb-1.5 text-center text-[10px] font-semibold tabular-nums tracking-wide text-amber-200/90`,children:i})]})}function Fd(e){let t=/^vs-w\d+-m(\d+)$/.exec(e);return t?Number(t[1])-1:null}function Id({week:e,initialSlideId:t,onSlideUrlChange:n,onDeckKindChange:r,league:i,matchups:a,players:o,ensurePlayers:s,isActive:c}){let l=(0,v.useMemo)(()=>Gu(e),[e]),u=(0,v.useMemo)(()=>Wu(e),[e]),[d,f]=(0,v.useState)(null),p=(0,v.useRef)(null),[m,h]=(0,v.useState)(null),[g,_]=(0,v.useState)(null),y=(0,v.useMemo)(()=>a?Cs(a):[],[a]),b=(0,v.useMemo)(()=>!a?.length||!o?!1:kd(a,o,g),[a,o,g]),x=(0,v.useMemo)(()=>{let e=new Map;if(!b||!m||!y.length)return e;for(let t of u){let n=Fd(t.id);if(n==null||n>=y.length)continue;let r=y[n],i=Ad(r.home,r.away,m);i&&e.set(t.id,i)}return e},[b,m,y,u]);(0,v.useEffect)(()=>{s()},[s]),(0,v.useEffect)(()=>{if(!c||!a?.length)return;let t=!1;return Dd(i.season,e,`regular`).then(e=>{t||h(e)}),Ac(i.season,e,`regular`).then(e=>{t||_(e)}).catch(()=>{t||_(null)}),()=>{t=!0}},[c,e,i.season,a?.length]);let S=(0,v.useMemo)(()=>{let e=new Map;return u.forEach((t,n)=>e.set(t.id,n)),e},[u]),C=(0,v.useCallback)(e=>{f(e);let t=u[e];n?.(t?.id??null);let i=l.find(e=>e.slides.some(e=>e.id===t?.id));r?.(i?.kind??null)},[u,n,r,l]),w=(0,v.useCallback)(()=>{f(null),n?.(null),r?.(null)},[n,r]);(0,v.useEffect)(()=>{if(!t)return;let e=S.get(t);e!=null&&C(e)},[t,S,C]);let T=t=>{let n=new URLSearchParams(window.location.search);n.set(`week`,String(e)),n.set(`tab`,`gallery`),n.set(`slide`,t.id);let r=`${window.location.origin}${window.location.pathname}?${n.toString()}`;navigator.clipboard?.writeText(r)};return l.length?(0,B.jsxs)(`div`,{className:`space-y-6`,children:[(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`Week `,e,` graphics. Tap a card for full size; swipe or use arrows in the viewer.`]}),(0,B.jsx)(`div`,{className:`flex flex-col gap-8`,children:l.map(n=>(0,B.jsxs)(`section`,{id:`graphics-week-${e}-${n.kind}`,className:`min-w-0 w-full`,"aria-labelledby":`graphics-heading-${e}-${n.kind}`,children:[(0,B.jsx)(`h3`,{id:`graphics-heading-${e}-${n.kind}`,className:`mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:n.heading}),(0,B.jsx)(`ul`,{className:`grid grid-cols-1 items-start gap-4 sm:grid-cols-2`,role:`list`,children:n.slides.map(e=>{let r=S.get(e.id)??0,i=t===e.id,a=n.kind===`results`||n.kind===`matchups`,o=i||n.slides[0]?.id===e.id&&n.kind===l[0]?.kind;return(0,B.jsxs)(`li`,{className:`flex min-w-0 flex-col gap-2`,"data-slide-id":e.id,children:[(0,B.jsx)(Pd,{slide:e,onOpen:()=>C(r),loadImmediately:o,buttonRef:i?p:void 0,projectionLine:n.kind===`matchups`?x.get(e.id):null}),a&&(0,B.jsxs)(`div`,{className:`grid grid-cols-2 gap-2`,children:[(0,B.jsx)(jd,{basename:e.basename,title:e.title,className:`w-full`}),(0,B.jsx)(`button`,{type:`button`,className:`min-h-11 w-full rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-2 text-xs font-semibold text-[var(--gwb-accent)]`,onClick:()=>T(e),children:`Copy link`})]}),!a&&(0,B.jsx)(`button`,{type:`button`,className:`min-h-11 w-full text-xs text-[var(--gwb-accent)] underline`,onClick:()=>T(e),children:`Copy link`})]},e.id)})})]},n.kind))}),d!==null&&(0,B.jsx)(Zc,{slides:u,index:d,onClose:w,onIndexChange:e=>{f(e);let t=u[e];n?.(t?.id??null);let i=l.find(e=>e.slides.some(e=>e.id===t?.id));r?.(i?.kind??null)},returnFocusRef:p})]}):(0,B.jsxs)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:[`No published graphics for Week `,e,` yet. Try another week.`]})}function Ld(e){return e?{primary:Bs(e.sleeperMetadataAvatar??null,e.sleeperUserAvatar??null)??e.avatarUrl,thumb:zs(e.sleeperUserAvatar??null)??e.avatarThumbUrl}:{primary:null,thumb:null}}function Rd(e){return e.primary?`primary`:e.thumb?`fallback`:`initials`}function zd(e,t){return t===`primary`?e.primary:t===`fallback`?e.thumb:null}function Bd({team:e,size:t=`md`}){let n=t===`sm`?`h-8 w-8`:`h-10 w-10`,r=Vd(e),i=(0,v.useMemo)(()=>Ld(e),[e?.rosterId,e?.avatarUrl,e?.avatarThumbUrl,e?.sleeperMetadataAvatar,e?.sleeperUserAvatar]),[a,o]=(0,v.useState)(()=>Rd(i));(0,v.useEffect)(()=>{o(Rd(i))},[i.primary,i.thumb]);let s=zd(i,a);return a===`initials`||!s?(0,B.jsx)(`div`,{className:`${n} flex shrink-0 items-center justify-center rounded-full border border-[var(--gwb-border)] bg-[#243040] text-xs font-semibold text-[var(--gwb-muted)]`,children:r}):(0,B.jsx)(`img`,{src:s,alt:``,referrerPolicy:`no-referrer`,className:`${n} shrink-0 rounded-full border border-[var(--gwb-border)] object-cover`,onError:()=>{if(a===`primary`&&i.thumb&&i.thumb!==i.primary){o(`fallback`);return}o(`initials`)}})}function Vd(e){let t=e?Ss(e.rosterId,e.displayName,e.userId):``;if(!t)return`?`;let n=t.trim().split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[1][0]).toUpperCase():t.slice(0,2).toUpperCase()}function Hd(e){return{pf:e.pointsFor.toFixed(2),pa:e.pointsAgainst.toFixed(2)}}function Ud({streak:e}){return e?(0,B.jsx)(`span`,{className:`min-w-[2.25rem] text-center text-xs font-semibold tabular-nums ${e.startsWith(`W`)?`text-emerald-400/90`:e.startsWith(`L`)?`text-rose-400/80`:`text-[var(--gwb-muted)]`}`,children:e}):(0,B.jsx)(`span`,{className:`min-w-[2.25rem] text-center text-xs text-[var(--gwb-muted)]`,children:`—`})}function Wd({rows:e,deferralNote:t,teams:n,playoffTeams:r,matchupsByWeek:i,standingsThroughWeek:a}){let o=e.length?e[e.length-1]:null,s=r&&r>0&&r<e.length?r:null,c=(0,v.useMemo)(()=>Jl(i,a),[i,a]);return(0,B.jsxs)(`div`,{className:`space-y-3`,children:[t&&(0,B.jsx)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:t}),(0,B.jsx)(`ul`,{className:`overflow-hidden rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)]`,role:`list`,"aria-label":`League standings`,children:e.map((t,i)=>{let a=n.get(t.rosterId),{pf:o,pa:l}=Hd(t),u=qs(t.streak),d=Ss(t.rosterId,t.displayName),f=s!==null&&t.rank===s&&i<e.length-1,p=r&&r>0?Zl(t.rank,r):null,m=c.get(t.rosterId),h=m?Yl(m):`—`;return(0,B.jsxs)(`li`,{children:[(0,B.jsxs)(`div`,{className:`flex items-start gap-2.5 border-t border-[var(--gwb-border)] px-3 py-2.5 first:border-t-0 sm:items-center sm:gap-3 sm:px-4 sm:py-3 ${i%2==1?`bg-[#0d1319]/60`:``}`,children:[(0,B.jsx)(`span`,{className:`w-5 shrink-0 pt-0.5 text-center text-sm font-semibold tabular-nums text-[var(--gwb-muted)] sm:w-6 sm:pt-0`,"aria-label":`Rank ${t.rank}`,children:t.rank}),(0,B.jsx)(Bd,{team:a,size:`sm`}),(0,B.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,B.jsxs)(`div`,{className:`flex items-start justify-between gap-2 sm:items-center`,children:[(0,B.jsx)(`p`,{className:`min-w-0 flex-1 text-sm font-semibold leading-snug break-words sm:truncate sm:leading-tight sm:text-[15px]`,children:t.teamName}),(0,B.jsxs)(`div`,{className:`flex shrink-0 items-center gap-2 sm:hidden`,children:[(0,B.jsx)(`p`,{className:`text-sm font-semibold tabular-nums leading-tight`,children:Zs(t)}),(0,B.jsx)(Ud,{streak:u})]})]}),(0,B.jsxs)(`p`,{className:`mt-0.5 text-xs leading-snug text-[var(--gwb-muted)] sm:truncate`,children:[(0,B.jsxs)(`span`,{className:`sm:hidden`,children:[d,(0,B.jsxs)(`span`,{className:`text-[var(--gwb-muted)]/80`,children:[` `,`· `,o,` PF · `,l,` PA · AP `,h]})]}),(0,B.jsxs)(`span`,{className:`hidden sm:inline`,children:[d,t.displayName?(0,B.jsxs)(`span`,{className:`text-[var(--gwb-muted)]/75`,children:[` `,`· @`,t.displayName]}):null]})]}),p&&(0,B.jsx)(`p`,{className:`mt-1 text-[0.65rem] leading-snug text-[var(--gwb-muted)]/90 sm:text-xs`,children:p})]}),(0,B.jsxs)(`div`,{className:`hidden shrink-0 items-center gap-3 sm:flex`,children:[(0,B.jsxs)(`div`,{className:`text-right`,children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`All-play`}),(0,B.jsx)(`p`,{className:`text-sm font-semibold tabular-nums leading-tight`,children:h})]}),(0,B.jsxs)(`div`,{className:`text-right`,children:[(0,B.jsx)(`p`,{className:`text-sm font-semibold tabular-nums leading-tight`,children:Zs(t)}),(0,B.jsxs)(`p`,{className:`mt-0.5 text-xs leading-tight text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`span`,{children:`PF `}),(0,B.jsx)(`span`,{className:`tabular-nums`,children:o}),(0,B.jsx)(`span`,{className:`mx-1 text-[var(--gwb-border)]`,children:`·`}),(0,B.jsx)(`span`,{children:`PA `}),(0,B.jsx)(`span`,{className:`tabular-nums`,children:l})]})]}),(0,B.jsx)(Ud,{streak:u})]})]}),f&&(0,B.jsxs)(`div`,{className:`flex items-center gap-2 border-t border-[var(--gwb-accent)]/35 bg-[var(--gwb-accent)]/5 px-3 py-1.5`,role:`separator`,"aria-label":`Playoff cutoff`,children:[(0,B.jsx)(`div`,{className:`h-px flex-1 bg-[var(--gwb-accent)]/40`}),(0,B.jsx)(`span`,{className:`text-[10px] font-semibold uppercase tracking-wider text-[var(--gwb-accent)]`,children:`Playoffs`}),(0,B.jsx)(`div`,{className:`h-px flex-1 bg-[var(--gwb-accent)]/40`})]})]},t.rosterId)})}),o&&(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`Sacko watch: #`,o.rank,` `,o.teamName,` (`,Zs(o),`, PF`,` `,o.pointsFor.toFixed(2),`).`]})]})}({entries:[]}).entries;function Gd(e,t){return`${e}-${t}`}function Kd(e,t){let n=new Map;for(let r=1;r<t;r++){let t=e.get(r);if(t?.length)for(let{home:e,away:r}of Cs(t)){let t=n.get(e.roster_id)??{wins:0,losses:0},i=n.get(r.roster_id)??{wins:0,losses:0};e.points>r.points?(t.wins++,i.losses++):r.points>e.points&&(i.wins++,t.losses++),n.set(e.roster_id,t),n.set(r.roster_id,i)}}return n}function qd(e,t,n,r){return r.filter(r=>r.week===e&&(r.rosterId===t||r.rosterId===n))}function Jd(e){return e.scoreWithout>e.opponentScore!==e.won}function Yd(e,t){if(!t.length)return 0;let n=0,r=!1;for(let r of t){r.flipped&&(n+=30);let t=Cu(r);t!==null&&e<Math.abs(t)&&Jd(r)&&(n+=20)}return e<15&&t.length>0&&(r=!0),r&&(n+=10),n}function Xd(e,t,n,r,i){let a=Math.abs(e.points-t.points),o=e.points+t.points,s=Math.max(0,40-a),c=o/5,l=e.points>=t.points?e.roster_id:t.roster_id,u=l===e.roster_id?t.roster_id:e.roster_id,d=r.get(l)??{wins:0,losses:0},f=r.get(u)??{wins:0,losses:0},p=Math.max(0,d.losses-f.wins),m=12*p,h=Yd(a,qd(n,e.roster_id,t.roster_id,i));return{closeness:s,shootout:c,upsetUnits:p,upsetBonus:m,mulliganBonus:h,composite:s+c+m+h,margin:a,combinedPoints:o}}function Zd(e){let t=[];return e.margin<=10&&t.push(`Nail-biter`),e.combinedPoints>=270&&t.push(`Shootout`),e.upsetBonus>0&&t.push(`Upset`),e.mulliganBonus>0&&t.push(`Mulligan`),t}function Qd(e,t){return t.breakdown.composite===e.breakdown.composite?e.breakdown.margin===t.breakdown.margin?t.breakdown.combinedPoints-e.breakdown.combinedPoints:e.breakdown.margin-t.breakdown.margin:t.breakdown.composite-e.breakdown.composite}function $d(e,t){let n=[...e].sort(Qd);return(t==null?n:n.slice(0,t)).map((e,t)=>({...e,rank:t+1}))}function ef(e,t,n){let r=t.get(e);if(!r?.length)return[];let i=Kd(t,e),a=[];for(let{matchupId:t,home:o,away:s}of Cs(r)){let r=Xd(o,s,e,i,n),c=o.points>=s.points?o.roster_id:s.roster_id,l=c===o.roster_id?s.roster_id:o.roster_id;a.push({week:e,matchupId:t,matchupKey:Gd(e,t),home:o,away:s,winnerRosterId:c,loserRosterId:l,breakdown:r,badges:Zd(r)})}return a}function tf(e,t,n,r,i,a=3){return iu(e,n,r)?[]:$d(ef(e,t,i),a)}function nf(e,t,n,r){let i=nu(t,n),a=[];for(let o=i;o>=1;o--){if(iu(o,t,n))continue;let i=tf(o,e,t,n,r);i.length&&a.push({week:o,games:i})}return a}function rf({scope:e,maxWeek:t,league:n,nflState:r,onChange:i}){let a=Array.from({length:t},(e,t)=>t+1);return(0,B.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,B.jsx)(`span`,{className:`text-xs font-medium uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Games by week`}),(0,B.jsxs)(`div`,{className:`gwb-week-scope-chips flex gap-1 rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-1`,role:`group`,"aria-label":`Filter best games by week`,children:[(0,B.jsx)(af,{label:`All`,active:e===`all`,onClick:()=>i(`all`)}),a.map(t=>{let a=iu(t,n,r);return(0,B.jsx)(af,{label:a?`Week ${t} · In progress`:`Week ${t}`,active:e===t,disabled:a,onClick:()=>i(t)},t)})]})]})}function af({label:e,active:t,disabled:n,onClick:r}){return(0,B.jsx)(`button`,{type:`button`,disabled:n,className:t?`gwb-week-scope-chip gwb-week-scope-chip--active px-3 py-2 text-xs`:`gwb-week-scope-chip px-3 py-2 text-xs`,"aria-pressed":t,onClick:r,children:e})}function of({label:e}){return(0,B.jsx)(`span`,{className:`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${e===`Nail-biter`?`border-rose-400/40 bg-rose-950/40 text-rose-100`:e===`Shootout`?`border-amber-400/40 bg-amber-950/40 text-amber-100`:e===`Upset`?`border-violet-400/40 bg-violet-950/40 text-violet-100`:`border-cyan-400/40 bg-cyan-950/40 text-cyan-100`}`,children:e})}function sf({rosterId:e,points:t,teams:n,winning:r}){let i=n.get(e),a=Ss(e,i?.displayName??``);return(0,B.jsxs)(`div`,{className:`flex min-w-0 flex-1 items-center gap-2 ${r?`rounded-lg ring-1 ring-[var(--gwb-accent)]/50`:``}`,children:[(0,B.jsx)(Bd,{team:i,size:`sm`}),(0,B.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,B.jsx)(`p`,{className:`truncate text-sm font-semibold leading-tight`,children:i?.teamName??`Team ${e}`}),(0,B.jsx)(`p`,{className:`truncate text-xs text-[var(--gwb-muted)]`,children:a})]}),(0,B.jsx)(`p`,{className:`shrink-0 text-lg font-bold tabular-nums ${r?`text-[var(--gwb-accent)]`:`text-[var(--gwb-text)]`}`,children:t.toFixed(1)})]})}function cf({matchup:e,team:t,slots:n,players:r}){return(0,B.jsxs)(`div`,{className:`min-w-0 flex-1 rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-bg)] p-2`,children:[(0,B.jsxs)(`div`,{className:`mb-2 flex items-center gap-2`,children:[(0,B.jsx)(Bd,{team:t,size:`sm`}),(0,B.jsxs)(`div`,{className:`min-w-0`,children:[(0,B.jsx)(`p`,{className:`truncate text-sm font-semibold`,children:t?.teamName??`Team`}),(0,B.jsxs)(`p`,{className:`text-xs font-bold tabular-nums text-[var(--gwb-accent)]`,children:[e.points.toFixed(2),` pts`]})]})]}),(0,B.jsx)(`ul`,{className:`space-y-1`,children:n.map((t,n)=>{let i=e.starters?.[n]??`0`,a=ks(e,i,n);return(0,B.jsxs)(`li`,{className:`flex items-center justify-between gap-2 rounded-md border border-[var(--gwb-border)]/70 bg-[var(--gwb-surface)] px-2 py-1`,children:[(0,B.jsxs)(`div`,{className:`min-w-0`,children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase text-[var(--gwb-muted)]`,children:t}),(0,B.jsx)(`p`,{className:`truncate text-xs font-medium`,children:Ds(i,r)}),(0,B.jsx)(`p`,{className:`text-[10px] text-[var(--gwb-muted)]`,children:Os(i,r)})]}),(0,B.jsx)(`span`,{className:`shrink-0 text-sm font-semibold tabular-nums`,children:a.toFixed(2)})]},`${t}-${n}`)})})]})}function lf({games:e,teams:t,players:n,slots:r,expandedKey:i,onToggleExpand:a,showWeekOnCard:o,listLabel:s}){return e.length?(0,B.jsx)(`ul`,{className:`overflow-hidden rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)]`,role:`list`,"aria-label":s,children:e.map((e,s)=>{let{home:c,away:l,breakdown:u}=e,d=c.points>=l.points?c.roster_id:l.roster_id,f=i===e.matchupKey,p=t.get(c.roster_id),m=t.get(l.roster_id);return(0,B.jsxs)(`li`,{children:[(0,B.jsx)(`button`,{type:`button`,className:`w-full border-t border-[var(--gwb-border)] px-3 py-3 text-left first:border-t-0 sm:px-4 ${s%2==1?`bg-[#0d1319]/60`:``}`,"aria-expanded":f,onClick:()=>a(e.matchupKey),children:(0,B.jsxs)(`div`,{className:`flex items-start gap-2`,children:[(0,B.jsx)(`span`,{className:`w-6 shrink-0 pt-0.5 text-center text-sm font-semibold tabular-nums text-[var(--gwb-muted)]`,"aria-label":`Rank ${e.rank}`,children:e.rank}),(0,B.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[o?(0,B.jsxs)(`span`,{className:`rounded-md border border-[var(--gwb-accent)]/45 bg-[var(--gwb-accent)]/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--gwb-accent)]`,"aria-label":`NFL week ${e.week}`,children:[`Week `,e.week]}):null,e.badges.map(e=>(0,B.jsx)(of,{label:e},e))]}),(0,B.jsxs)(`div`,{className:`mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3`,children:[(0,B.jsx)(sf,{rosterId:c.roster_id,points:c.points,teams:t,winning:d===c.roster_id}),(0,B.jsx)(`span`,{className:`hidden shrink-0 text-xs font-semibold uppercase text-[var(--gwb-muted)] sm:block`,children:`vs`}),(0,B.jsx)(sf,{rosterId:l.roster_id,points:l.points,teams:t,winning:d===l.roster_id})]}),(0,B.jsxs)(`p`,{className:`mt-2 text-xs text-[var(--gwb-muted)]`,children:[`Score `,u.composite.toFixed(1),(0,B.jsx)(`span`,{className:`mx-1 text-[var(--gwb-border)]`,children:`·`}),qo(u.margin),` pt margin`,(0,B.jsx)(`span`,{className:`mx-1 text-[var(--gwb-border)]`,children:`·`}),u.combinedPoints.toFixed(1),` combined`]})]}),(0,B.jsx)(`span`,{className:`shrink-0 pt-1 text-[var(--gwb-muted)]`,"aria-hidden":!0,children:f?`▾`:`▸`})]})}),f&&n&&(0,B.jsx)(`div`,{className:`border-t border-[var(--gwb-border)] bg-[#0a0e12]/90 px-3 pb-4 pt-3 sm:px-4`,children:(0,B.jsxs)(`div`,{className:`grid gap-3 sm:grid-cols-2`,children:[(0,B.jsx)(cf,{matchup:c,team:p,slots:r,players:n}),(0,B.jsx)(cf,{matchup:l,team:m,slots:r,players:n})]})})]},e.matchupKey)})}):null}function uf({matchupsByWeek:e,league:t,nflState:n,maxWeek:r,ledger:i,teams:a,players:o,playersLoading:s,ensurePlayers:c,deferralNote:l,scope:u,onScopeChange:d}){let f=nu(t,n),[p,m]=(0,v.useState)(null);(0,v.useEffect)(()=>{typeof u==`number`&&(iu(u,t,n)||u>f)&&d(f)},[u,f,t,n,d]);let h=(0,v.useMemo)(()=>u===`all`?nf(e,t,n,i):null,[u,e,t,n,i]),g=(0,v.useMemo)(()=>u===`all`?[]:tf(u,e,t,n,i),[u,e,t,n,i]),_=u===`all`?(h?.length??0)>0:g.length>0,y=(0,v.useMemo)(()=>ws(t.roster_positions),[t.roster_positions]);(0,v.useEffect)(()=>{c()},[c]);let b=e=>{m(t=>t===e?null:e)};return!_&&u===`all`&&f<1?(0,B.jsx)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`No final matchups ranked yet. Check back after the first full scoring week.`}):(0,B.jsxs)(`div`,{className:`space-y-3`,id:`best-games-panel`,children:[l&&(0,B.jsx)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:l}),(0,B.jsx)(rf,{scope:u,maxWeek:r,league:t,nflState:n,onChange:e=>{m(null),d(e)}}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:u===`all`?(0,B.jsxs)(B.Fragment,{children:[`Top `,3,` final matchups per week, grouped newest week first — ranked by closeness, shootout, upset, and mulligan drama.`]}):(0,B.jsxs)(B.Fragment,{children:[`Top `,3,` matchups in Week `,u,`, ranked within the week by closeness, shootout, upset, and mulligan drama.`]})}),_?null:(0,B.jsx)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:typeof u==`number`&&iu(u,t,n)?`Week ${u} is still in progress — rankings appear when scoring is final.`:`No scored matchups for this week yet.`}),s||!o?(0,B.jsx)(`p`,{className:`rounded-xl border border-[var(--gwb-border)] p-4 text-center text-sm text-[var(--gwb-muted)]`,children:`Loading starter lines…`}):null,u===`all`&&h&&h.length>0?(0,B.jsx)(`div`,{className:`space-y-5`,children:h.map(({week:e,games:t})=>(0,B.jsxs)(`section`,{"aria-labelledby":`best-games-week-${e}`,children:[(0,B.jsxs)(`h3`,{id:`best-games-week-${e}`,className:`mb-2 font-['Anton'] text-xl uppercase tracking-wide text-[var(--gwb-text)]`,children:[`Week `,e]}),(0,B.jsx)(lf,{games:t,teams:a,players:o,slots:y,expandedKey:p,onToggleExpand:b,showWeekOnCard:!1,listLabel:`Best games of week ${e}`})]},e))}):null,u!==`all`&&g.length>0?(0,B.jsx)(lf,{games:g,teams:a,players:o,slots:y,expandedKey:p,onToggleExpand:b,showWeekOnCard:!0,listLabel:`Best games of week ${u}`}):null]})}function df(e,t,n,r){let i=0;for(let a=0;a<(e.starters?.length??0);a++){let o=e.starters[a];if(!o||o===`0`)continue;let s=Fs(o,t);if(!s||!n.has(s))continue;let c=e.starters_points?.[a]??0,l=r[o];if(typeof l!=`number`||Number.isNaN(l))return null;let u=Math.max(0,l-c);i+=u}return i}function ff(e,t){return t?.(e)?.trim()||`Roster ${e}`}function pf(e,t,n,r,i,a){if(!i||!r.length||Ls(e,t,n,r)||!((e.starters_points?.some(e=>e>0)??!1)||(t.starters_points?.some(e=>e>0)??!1))&&e.points===0&&t.points===0)return null;let o=Ps(r);if(!o.size)return null;let s=df(e,n,o,i),c=df(t,n,o,i);if(s===null||c===null||s<=0&&c<=0)return null;let l=e.points>t.points,u=e.points===t.points,d=u?s>=c?e.roster_id:t.roster_id:l?t.roster_id:e.roster_id,f=d===e.roster_id?s:c,p=d===e.roster_id?c:s,m=d===e.roster_id?e.points:t.points,h=d===e.roster_id?t.points:e.points,g=m+f>h+.01,_=ff(e.roster_id,a),v=ff(t.roster_id,a),y=d===e.roster_id?_:v,b=d===e.roster_id?v:_,x;return x=g?`Can still flip — ~${f.toFixed(1)} pts still out for ${y}`:u?`~${s.toFixed(1)} pts still out for ${_} / ~${c.toFixed(1)} pts still out for ${v}`:`~${p.toFixed(1)} pts still out for ${b} / ~${f.toFixed(1)} pts still out for ${y} — unlikely to flip`,{matchupId:e.matchup_id,canFlip:g,trailingRosterId:d,trailingStillOut:f,leaderStillOut:p,summary:x}}function Z(e,t,n,r,i){if(!n?.length||!r)return[];let a=[];for(let{home:o,away:s}of Cs(e)){let e=pf(o,s,t,n,r,i);e&&a.push(e)}return a}var mf=h();function hf({matchup:e,team:t,slots:n,players:r,projections:i,showProjections:a,compact:o}){let[s,c]=(0,v.useState)(!1),l=As(e),u=js(e);return(0,B.jsxs)(`div`,{className:`min-w-0 flex-1 rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-bg)] ${o?`p-1.5`:`p-2`}`,children:[(0,B.jsxs)(`div`,{className:`mb-2 flex items-center gap-1.5 ${o?`flex-col text-center`:`gap-2`}`,children:[(0,B.jsx)(Bd,{team:t,size:o?`sm`:`md`}),(0,B.jsxs)(`div`,{className:`min-w-0 w-full`,children:[(0,B.jsx)(`p`,{className:`truncate font-semibold ${o?`text-[11px] leading-tight`:``}`,children:t?.teamName??`Team`}),(0,B.jsx)(`p`,{className:`font-bold tabular-nums text-[var(--gwb-accent)] ${o?`text-lg`:`text-2xl`}`,children:e.points.toFixed(2)})]})]}),(0,B.jsx)(`ul`,{className:`space-y-1`,children:n.map((t,n)=>{let s=e.starters?.[n]??`0`,c=ks(e,s,n),l=a&&i&&!/^[A-Z]{2,4}$/.test(s)?i[s]:void 0;return o?(0,B.jsxs)(`li`,{className:`rounded-md border border-[var(--gwb-border)]/70 bg-[var(--gwb-surface)] px-1.5 py-1`,children:[(0,B.jsxs)(`div`,{className:`flex items-center justify-between gap-1`,children:[(0,B.jsx)(`span`,{className:`text-[9px] font-semibold uppercase text-[var(--gwb-muted)]`,children:t}),(0,B.jsx)(`span`,{className:`shrink-0 text-[11px] font-semibold tabular-nums`,children:c.toFixed(2)})]}),(0,B.jsx)(`p`,{className:`truncate text-[11px] font-medium leading-tight`,children:Ds(s,r)}),l!=null&&(0,B.jsxs)(`p`,{className:`text-[9px] text-[var(--gwb-muted)] tabular-nums`,children:[l.toFixed(1),` proj`]})]},`${t}-${n}`):(0,B.jsxs)(`li`,{className:`grid grid-cols-[2.5rem_1fr_auto] items-center gap-2 rounded-lg border border-[var(--gwb-border)]/60 bg-[var(--gwb-surface)] px-2 py-1.5 text-sm`,children:[(0,B.jsx)(`span`,{className:`text-[10px] font-semibold uppercase text-[var(--gwb-muted)]`,children:t}),(0,B.jsxs)(`div`,{className:`min-w-0`,children:[(0,B.jsx)(`p`,{className:`truncate font-medium`,children:Ds(s,r)}),(0,B.jsx)(`p`,{className:`truncate text-xs text-[var(--gwb-muted)]`,children:Os(s,r)})]}),(0,B.jsxs)(`div`,{className:`text-right tabular-nums`,children:[(0,B.jsx)(`p`,{className:`font-semibold`,children:c.toFixed(2)}),l!=null&&(0,B.jsxs)(`p`,{className:`text-[10px] text-[var(--gwb-muted)]`,children:[l.toFixed(1),` proj`]})]})]},`${t}-${n}`)})}),(0,B.jsxs)(`div`,{className:`mt-2`,children:[(0,B.jsxs)(`button`,{type:`button`,className:`flex w-full items-center justify-between rounded-lg border border-[var(--gwb-border)] bg-[#1a222c] text-left font-medium ${o?`px-2 py-1.5 text-[11px]`:`px-3 py-2 text-sm`}`,onClick:()=>c(e=>!e),"aria-expanded":s,children:[(0,B.jsx)(`span`,{children:`Bench`}),(0,B.jsxs)(`span`,{className:`tabular-nums text-[var(--gwb-muted)]`,children:[u.toFixed(2),(0,B.jsx)(`span`,{className:`ml-1 text-[var(--gwb-accent)]`,children:s?`▲`:`▼`})]})]}),s&&(0,B.jsxs)(`ul`,{className:`mt-1 space-y-1`,children:[l.length===0&&(0,B.jsx)(`li`,{className:`px-1 py-1 text-[10px] text-[var(--gwb-muted)]`,children:`No bench`}),l.map(t=>{let n=ks(e,t,null);return(0,B.jsxs)(`li`,{className:`flex items-center justify-between gap-1 rounded-md border border-[var(--gwb-border)]/40 bg-[var(--gwb-surface)] px-1.5 py-1 text-[11px]`,children:[(0,B.jsx)(`p`,{className:`min-w-0 truncate`,children:Ds(t,r)}),(0,B.jsx)(`span`,{className:`shrink-0 tabular-nums font-medium`,children:n.toFixed(2)})]},t)})]})]})]})}function gf({open:e,onClose:t,left:n,right:r,teams:i,rosterPositions:a,players:o,projections:s,showProjections:c}){let l=(0,v.useMemo)(()=>ws(a),[a]);if((0,v.useEffect)(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,t]),(0,v.useEffect)(()=>{if(!e)return;let t=document.body.style.overflow,n=document.body.style.paddingRight,r=window.innerWidth-document.documentElement.clientWidth;return document.body.style.overflow=`hidden`,r>0&&(document.body.style.paddingRight=`${r}px`),()=>{document.body.style.overflow=t,document.body.style.paddingRight=n}},[e]),!e)return null;let u=i.get(n.roster_id),d=i.get(r.roster_id),f=(0,B.jsxs)(`div`,{className:`fixed inset-0 z-[200] flex min-h-0 flex-col bg-[var(--gwb-bg)] isolate`,role:`dialog`,"aria-modal":`true`,"aria-label":`${Ms(n.roster_id,i)} vs ${Ms(r.roster_id,i)}`,children:[(0,B.jsxs)(`header`,{className:`flex shrink-0 items-center gap-3 border-b border-[var(--gwb-border)] bg-[var(--gwb-bg)] px-3 py-3`,children:[(0,B.jsx)(`button`,{type:`button`,className:`rounded-lg border border-[var(--gwb-border)] px-3 py-1.5 text-sm font-medium`,onClick:t,children:`Back`}),(0,B.jsxs)(`p`,{className:`min-w-0 flex-1 truncate text-center text-sm font-semibold`,children:[Ms(n.roster_id,i),` vs`,` `,Ms(r.roster_id,i)]}),(0,B.jsx)(`div`,{className:`w-[4.5rem]`,"aria-hidden":!0})]}),(0,B.jsx)(`div`,{className:`min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[var(--gwb-bg)] px-2 py-3`,"data-testid":`matchup-detail-scroll`,children:(0,B.jsxs)(`div`,{className:`mx-auto grid max-w-4xl grid-cols-2 gap-2 sm:gap-3`,children:[(0,B.jsx)(hf,{matchup:n,team:u,slots:l,players:o,projections:s,showProjections:c,compact:!0}),(0,B.jsx)(hf,{matchup:r,team:d,slots:l,players:o,projections:s,showProjections:c,compact:!0})]})})]});return(0,mf.createPortal)(f,document.body)}function _f(e){return e?e.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`}):`—`}function vf({week:e,league:t,nflState:n,teams:r,players:i,playersLoading:a,ensurePlayers:o,initialMatchups:s,onMatchupsUpdated:c,isActive:l}){let u=l&&(iu(e,t,n)||e===n.week),{matchups:d,lastUpdated:f,refreshing:p,refresh:m}=ql(e,u,s,c),[h,g]=(0,v.useState)(null),[_,y]=(0,v.useState)(null),[b,x]=(0,v.useState)(!1),[S,C]=(0,v.useState)(null);(0,v.useEffect)(()=>{o()},[o]),(0,v.useEffect)(()=>{g(null)},[e]),(0,v.useEffect)(()=>{if(!l)return;let r=!1;return Dd(t.season,e,n.season_type).then(e=>{r||(e&&Object.keys(e).length>0?y(e):y(null))}),Ac(t.season,e,n.season_type).then(e=>{r||C(e)}).catch(()=>{r||C(null)}),()=>{r=!0}},[e,t.season,n.season_type,l]),(0,v.useEffect)(()=>{if(!d||!i){x(!1);return}let e=_!=null&&kd(d,i,S);x(e)},[d,i,_,S]);let w=(0,v.useMemo)(()=>d?Cs(d):[],[d]),T=(0,v.useMemo)(()=>{if(!d||!i||!S?.length||!iu(e,t,n))return new Map;let a=Z(d,i,S,_,e=>Ms(e,r)),o=new Map;for(let e of a)o.set(e.matchupId,e.summary);return o},[d,i,S,_,e,t,n,r]),E=w.find(e=>e.matchupId===h);return!d||!Qo(d)?(0,B.jsxs)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:[`No scored matchups for Week `,e,` yet. Check back after lineups lock or try another week.`]}):a||!i?(0,B.jsx)(`p`,{className:`rounded-xl border border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`Loading player names…`}):(0,B.jsxs)(`div`,{className:`space-y-4`,id:`live-scoreboard-panel`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Last updated `,_f(f),u&&(0,B.jsx)(`span`,{className:`ml-2 text-amber-300/90`,children:`· auto-refresh 60s`})]}),(0,B.jsx)(`button`,{type:`button`,className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-1.5 text-sm font-medium disabled:opacity-50`,onClick:()=>m(),disabled:p,children:p?`Refreshing…`:`Refresh`})]}),(0,B.jsx)(`ul`,{className:`grid gap-3 sm:grid-cols-2`,children:w.map(({matchupId:e,home:t,away:n})=>{let i=Ns(t,n),a=r.get(t.roster_id),o=r.get(n.roster_id),s=b&&_?Ad(t,n,_):null;return(0,B.jsx)(`li`,{children:(0,B.jsxs)(`button`,{type:`button`,className:`w-full rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-4 text-left transition hover:border-[var(--gwb-accent)]/50`,onClick:()=>g(e),children:[(0,B.jsx)(`div`,{className:`flex items-center justify-between gap-2`,children:(0,B.jsxs)(`div`,{className:`flex min-w-0 flex-1 items-center gap-2 ${i===t.roster_id?`rounded-lg ring-1 ring-[var(--gwb-accent)]/60`:``}`,children:[(0,B.jsx)(Bd,{team:a,size:`sm`}),(0,B.jsx)(`span`,{className:`truncate text-sm font-medium`,children:Ms(t.roster_id,r)}),(0,B.jsx)(`span`,{className:`ml-auto shrink-0 text-lg font-bold tabular-nums ${i===t.roster_id?`text-[var(--gwb-accent)]`:``}`,children:t.points.toFixed(2)})]})}),(0,B.jsx)(`p`,{className:`my-2 text-center text-[10px] font-semibold uppercase tracking-widest text-[var(--gwb-muted)]`,children:`vs`}),(0,B.jsxs)(`div`,{className:`flex items-center gap-2 ${i===n.roster_id?`rounded-lg ring-1 ring-[var(--gwb-accent)]/60`:``}`,children:[(0,B.jsx)(Bd,{team:o,size:`sm`}),(0,B.jsx)(`span`,{className:`truncate text-sm font-medium`,children:Ms(n.roster_id,r)}),(0,B.jsx)(`span`,{className:`ml-auto shrink-0 text-lg font-bold tabular-nums ${i===n.roster_id?`text-[var(--gwb-accent)]`:``}`,children:n.points.toFixed(2)})]}),s&&(0,B.jsx)(`p`,{className:`mt-2 text-center text-[10px] font-semibold tabular-nums tracking-wide text-amber-200/90`,children:s}),T.get(e)&&(0,B.jsx)(`p`,{className:`mt-2 rounded-md bg-amber-500/15 px-2 py-1 text-center text-[10px] font-medium leading-snug text-amber-100`,role:`status`,children:T.get(e)})]})},e)})}),E&&(0,B.jsx)(gf,{open:h!==null,onClose:()=>g(null),left:E.home,right:E.away,teams:r,rosterPositions:t.roster_positions,players:i,projections:_,showProjections:b})]})}var yf=`America/New_York`;function bf(e){return new Date(e).toLocaleDateString(`en-US`,{weekday:`short`,month:`short`,day:`numeric`,year:`numeric`,timeZone:yf})}function xf(e,t){return t?.[e]?.full_name?.trim()||(/^[A-Z]{2,4}$/.test(e)?`${e} DEF`:``)}function Sf(e,t){let n=e.season?.slice(-2)??`?`,r=t.get(e.roster_id),i=r?bs(r.userId,r.displayName):`R${e.roster_id}`;return`${n} Rd ${e.round} (${i})`}function Cf(e,t,n,r){let i=[],a=[];if(t.adds)for(let[r,a]of Object.entries(t.adds)){if(a!==e)continue;let t=xf(r,n);t&&i.push({label:t,playerId:r})}if(t.drops)for(let[r,i]of Object.entries(t.drops)){if(i!==e)continue;let t=xf(r,n);t&&a.push({label:t,playerId:r})}for(let n of t.draft_picks??[])n.roster_id===e&&i.push({label:Sf(n,r)});for(let n of t.waiver_budget??[])n.receiver===e&&i.push({label:`$${n.amount} FAAB`}),n.sender===e&&a.push({label:`$${n.amount} FAAB`});return{received:i,sent:a}}function wf(e,t,n,r){let i=n.get(e),{received:a,sent:o}=Cf(e,t,r,n),s=i?.userId??``;return{rosterId:e,userId:s,managerName:bs(s,i?.displayName??`Team ${e}`),received:a,sent:o}}function Tf(e,t,n,r){if(e.type!==`trade`||e.status!==`complete`)return null;let i=e.roster_ids??[];if(i.length<2)return null;let[a,o]=i,s=e.status_updated||e.created||0,c=wf(a,e,n,r),l=wf(o,e,n,r),u=c.received.length||c.sent.length||l.received.length||l.sent.length,d=e.adds&&Object.keys(e.adds).length>0||e.drops&&Object.keys(e.drops).length>0||(e.draft_picks?.length??0)>0||(e.waiver_budget?.length??0)>0;return!u&&!d||!u&&d&&!r?null:{transactionId:e.transaction_id??`${t.league_id}-${s}`,leagueId:t.league_id,season:t.season,week:e.leg,completedAtMs:s,dateLabel:s?bf(s):``,sideA:c,sideB:l}}function Ef(e){return[...e].sort((e,t)=>t.completedAtMs===e.completedAtMs?t.season===e.season?t.week-e.week:Number(t.season)-Number(e.season):t.completedAtMs-e.completedAtMs)}function Df(e){return e.length?e.map(e=>e.label).join(`, `):`—`}function Of({trades:e,priorSeasonsIncluded:t,priorSeasonsFailed:n,playersLoading:r}){return(0,B.jsxs)(`div`,{className:`space-y-3`,id:`trade-log-panel`,children:[n&&(0,B.jsx)(`p`,{className:`rounded-lg border border-amber-600/40 bg-amber-950/30 px-3 py-2 text-sm text-amber-100`,children:`Prior-season trade history did not load cleanly — showing current season only. (FAIL)`}),(()=>{let n=[...new Set([...t,...e.map(e=>e.season)])].sort();return n.length>0?(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Includes seasons: `,n.join(`, `),` (`,e.length,` trades)`]}):null})(),r?(0,B.jsx)(`p`,{className:`rounded-xl border border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`Loading trade history…`}):e.length?(0,B.jsx)(`ul`,{className:`overflow-hidden rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)]`,role:`list`,children:e.map(e=>(0,B.jsxs)(`li`,{className:`border-t border-[var(--gwb-border)] px-4 py-3 first:border-t-0`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,B.jsxs)(`p`,{className:`font-semibold`,children:[e.sideA.managerName,` ↔ `,e.sideB.managerName]}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[e.dateLabel||`—`,` · `,e.season,` · Week `,e.week]})]}),(0,B.jsxs)(`div`,{className:`mt-2 grid gap-2 text-sm sm:grid-cols-2`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`p`,{className:`text-xs font-semibold uppercase text-[var(--gwb-muted)]`,children:[e.sideA.managerName,` received`]}),(0,B.jsx)(`p`,{children:Df(e.sideA.received)}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[`Sent `,Df(e.sideA.sent)]})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`p`,{className:`text-xs font-semibold uppercase text-[var(--gwb-muted)]`,children:[e.sideB.managerName,` received`]}),(0,B.jsx)(`p`,{children:Df(e.sideB.received)}),(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)]`,children:[`Sent `,Df(e.sideB.sent)]})]})]})]},e.transactionId))}):(0,B.jsx)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`No completed trades yet.`})]})}function kf(e){return e?`${e.managerName} (${e.detail})`:`—`}function Af({weeks:e}){return e.length?(0,B.jsxs)(`div`,{id:`weekly-awards-panel`,children:[(0,B.jsx)(`ul`,{className:`space-y-2 sm:hidden`,role:`list`,children:e.map(e=>(0,B.jsxs)(`li`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2.5 text-sm`,children:[(0,B.jsxs)(`p`,{className:`font-semibold tabular-nums text-[var(--gwb-flow-awards)]`,children:[`Week `,e.week]}),(0,B.jsxs)(`dl`,{className:`mt-2 grid gap-1.5 text-xs`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{className:`text-[var(--gwb-muted)]`,children:`High score`}),(0,B.jsx)(`dd`,{children:kf(e.highScore)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{className:`text-[var(--gwb-muted)]`,children:`Low score`}),(0,B.jsx)(`dd`,{children:kf(e.lowScore)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{className:`text-[var(--gwb-muted)]`,children:`Closest win`}),(0,B.jsx)(`dd`,{children:kf(e.closestWin)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{className:`text-[var(--gwb-muted)]`,children:`Most bench`}),(0,B.jsx)(`dd`,{children:kf(e.mostBench)})]})]})]},e.week))}),(0,B.jsx)(`div`,{className:`hidden overflow-x-auto sm:block`,children:(0,B.jsxs)(`table`,{className:`w-full border-collapse text-sm`,children:[(0,B.jsx)(`thead`,{children:(0,B.jsxs)(`tr`,{className:`border-b border-[var(--gwb-border)] text-left text-xs uppercase text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`Week`}),(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`High score`}),(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`Low score`}),(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`Closest win`}),(0,B.jsx)(`th`,{className:`px-3 py-2`,children:`Most bench`})]})}),(0,B.jsx)(`tbody`,{children:e.map(e=>(0,B.jsxs)(`tr`,{className:`border-t border-[var(--gwb-border)]`,children:[(0,B.jsx)(`td`,{className:`px-3 py-2 font-semibold tabular-nums`,children:e.week}),(0,B.jsx)(`td`,{className:`px-3 py-2`,children:kf(e.highScore)}),(0,B.jsx)(`td`,{className:`px-3 py-2`,children:kf(e.lowScore)}),(0,B.jsx)(`td`,{className:`px-3 py-2`,children:kf(e.closestWin)}),(0,B.jsx)(`td`,{className:`px-3 py-2`,children:kf(e.mostBench)})]},e.week))})]})})]}):(0,B.jsx)(`p`,{className:`rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]`,children:`No scored weeks yet for awards.`})}var jf=`Estimate: each remaining scheduled matchup simulated 2,000× on the real Sleeper schedule. Win chance blends points-per-game (55%) with record so far (45%); playoff seeding uses projected wins, with season points for as the tiebreaker. Top six make playoffs.`;function Mf(e,t){return t<=0?e.pointsFor:e.pointsFor/t}function Nf(e){let t=e;return()=>(t=(t*1664525+1013904223)%4294967296,t/4294967296)}function Pf(e){let t=e.wins+e.losses+e.ties;return t<=0?.5:(e.wins+e.ties*.5)/t}function Ff(e,t){return 1/(1+10**(-e/t))}function If(e,t,n,r){let i=Ff(n-r,22),a=Ff((Pf(e)-Pf(t))*100,18);return i*.55+a*.45}function Lf(e,t){let n=new Map;for(let r of e){let e=If(r.homeRow,r.awayRow,r.homePpg,r.awayPpg),i=t()<e,a=(t()-.5)*18,o=(t()-.5)*18,s=Math.max(0,r.homePpg+a),c=Math.max(0,r.awayPpg+o),l=(e,t,r,i)=>{let a=n.get(e)??{w:0,l:0,pf:0};n.set(e,{w:a.w+t,l:a.l+r,pf:a.pf+i})};i?(l(r.home,1,0,s),l(r.away,0,1,c)):(l(r.away,1,0,c),l(r.home,0,1,s))}return n}function Rf(e){return[...e].sort((e,t)=>t.wins===e.wins?t.pf-e.pf:t.wins-e.wins).map(e=>e.rosterId)}function zf({standings:e,matchupsByWeek:t,throughWeek:n,playoffTeams:r,regularSeasonLastWeek:i,simulations:a=2e3}){let o=new Map;for(let t of e){let e=Math.max(1,t.wins+t.losses+t.ties);o.set(t.rosterId,Mf(t,e))}let s=new Map(e.map(e=>[e.rosterId,e])),c=[];for(let e=n+1;e<=i;e++){let n=t.get(e);if(n?.length)for(let{home:e,away:t}of Cs(n)){let n=s.get(e.roster_id),r=s.get(t.roster_id);n&&r&&c.push({home:e.roster_id,away:t.roster_id,homePpg:o.get(e.roster_id)??100,awayPpg:o.get(t.roster_id)??100,homeRow:n,awayRow:r})}}let l=new Map;for(let t of e)l.set(t.rosterId,0);for(let t=0;t<a;t++){let n=Nf(1e3+t),i=new Map;for(let t of e)i.set(t.rosterId,{wins:t.wins,losses:t.losses,pf:t.pointsFor});let a=Lf(c,n);for(let[e,t]of a){let n=i.get(e);n&&(n.wins+=t.w,n.losses+=t.l,n.pf+=t.pf)}let o=Rf(e.map(e=>{let t=i.get(e.rosterId);return{rosterId:e.rosterId,wins:t.wins,pf:e.pointsFor}})),s=new Set(o.slice(0,r));for(let e of s)l.set(e,(l.get(e)??0)+1)}return e.map(e=>({rosterId:e.rosterId,displayName:e.displayName,teamName:e.teamName,wins:e.wins,losses:e.losses,pointsFor:e.pointsFor,playoffPct:(l.get(e.rosterId)??0)/a}))}function Bf({rows:e}){let t=[...e].sort((e,t)=>t.playoffPct-e.playoffPct);return(0,B.jsxs)(`div`,{className:`space-y-2`,id:`playoff-odds-panel`,children:[(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`span`,{className:`font-semibold text-amber-200/90`,children:`Estimate only.`}),` `,jf]}),(0,B.jsx)(`ul`,{className:`overflow-hidden rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)]`,role:`list`,children:t.map((e,t)=>(0,B.jsxs)(`li`,{className:`flex items-center justify-between gap-3 border-t border-[var(--gwb-border)] px-4 py-2.5 first:border-t-0 ${t%2==1?`bg-[#0d1319]/60`:``}`,children:[(0,B.jsxs)(`div`,{className:`min-w-0`,children:[(0,B.jsx)(`p`,{className:`font-medium`,children:Ss(e.rosterId,e.displayName)}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[e.wins,`-`,e.losses,` · `,e.pointsFor.toFixed(2),` PF`]})]}),(0,B.jsxs)(`p`,{className:`shrink-0 text-lg font-bold tabular-nums text-[var(--gwb-accent)]`,children:[(e.playoffPct*100).toFixed(0),`%`]})]},e.rosterId))})]})}var Vf=`40% all-play record, 25% actual record, 20% points per game, 15% last-3-weeks scoring. Updated after each week is final.`;function Q(e,t){return`Rank after Week ${t} vs Week ${e} (▲ moved up)`}function Hf(e,t,n){let r=e+t+n;return r<=0?0:(e+n*.5)/r}function Uf(e,t,n){return n<=t?1:(e-t)/(n-t)}function Wf(e,t,n,r){let i=0,a=0;for(let o=n;o<=r;o++){let n=t.get(o)?.find(t=>t.roster_id===e);n&&(i+=n.points,a+=1)}return a>0?i/a:0}function Gf(e,t,n){if(n<=0||e.length===0)return[];let r=Jl(t,n),i=Math.max(1,n-2),a=e.map(e=>{let a=e.wins+e.losses+e.ties,o=r.get(e.rosterId)??{wins:0,losses:0,ties:0},s=a>0?e.pointsFor/a:0,c=Wf(e.rosterId,t,i,n);return{rosterId:e.rosterId,displayName:e.displayName,teamName:e.teamName,wins:e.wins,losses:e.losses,ties:e.ties,pointsFor:e.pointsFor,allPlayPct:Hf(o.wins,o.losses,o.ties),allPlayLabel:Yl(o),winPct:Hf(e.wins,e.losses,e.ties),ppg:s,last3Ppg:c}}),o=a.map(e=>e.ppg),s=a.map(e=>e.last3Ppg),c=Math.min(...o),l=Math.max(...o),u=Math.min(...s),d=Math.max(...s),f=a.map(e=>{let t=.4*e.allPlayPct+.25*e.winPct+.2*Uf(e.ppg,c,l)+.15*Uf(e.last3Ppg,u,d);return{...e,score:t*100}});return f.sort((e,t)=>t.score===e.score?t.pointsFor-e.pointsFor:t.score-e.score),f.map((e,t)=>({rosterId:e.rosterId,displayName:e.displayName,teamName:e.teamName,rank:t+1,prevRank:null,movement:null,score:e.score,wins:e.wins,losses:e.losses,ties:e.ties,allPlayPct:e.allPlayPct,allPlayLabel:e.allPlayLabel,winPct:e.winPct,ppg:e.ppg,last3Ppg:e.last3Ppg,pointsFor:e.pointsFor}))}function Kf(e,t){let n=new Map(t.map(e=>[e.rosterId,e.rank]));return e.map(e=>{let t=n.get(e.rosterId)??null,r=t==null?null:t-e.rank;return{...e,prevRank:t,movement:r}})}function qf({matchupsByWeek:e,teams:t,throughWeek:n}){let r=Gf(Ys(e,t,n),e,n);return n<=1?r:Kf(r,Gf(Ys(e,t,n-1),e,n-1))}function Jf(e){return e==null?`—`:e>0?`▲${e}`:e<0?`▼${Math.abs(e)}`:`—`}function Yf({rows:e,teams:t,throughWeek:n}){let r=n>1?n-1:null,i=r==null?null:Q(r,n);return(0,B.jsxs)(`div`,{className:`space-y-2`,id:`power-rankings-panel`,children:[(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:Vf}),i&&(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:i}),(0,B.jsx)(`ul`,{className:`overflow-hidden rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)]`,role:`list`,children:e.map((e,i)=>{let a=t.get(e.rosterId),o=Ss(e.rosterId,e.displayName,a?.userId),s=r==null?`No prior week`:Q(r,n),c=e.ties>0?`${e.wins}-${e.losses}-${e.ties}`:`${e.wins}-${e.losses}`;return(0,B.jsx)(`li`,{className:`border-t border-[var(--gwb-border)] px-3 py-2.5 first:border-t-0 sm:px-4 sm:py-3 ${i%2==1?`bg-[#0d1319]/60`:``}`,children:(0,B.jsxs)(`div`,{className:`flex items-start gap-2.5 sm:items-center sm:gap-3`,children:[(0,B.jsx)(`span`,{className:`w-6 shrink-0 text-center text-sm font-bold tabular-nums text-[var(--gwb-muted)]`,"aria-hidden":!0,children:e.rank}),(0,B.jsx)(Bd,{team:a,size:`sm`}),(0,B.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,B.jsx)(`p`,{className:`font-medium leading-tight`,children:o}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[c,` · `,e.score.toFixed(1),` score`]}),(0,B.jsxs)(`p`,{className:`mt-1 text-[11px] leading-snug text-[var(--gwb-muted)] sm:text-xs`,children:[`All-play `,e.allPlayLabel,` (`,(e.allPlayPct*100).toFixed(0),`%) · Win `,(e.winPct*100).toFixed(0),`% · PPG `,e.ppg.toFixed(2),` · L3 `,e.last3Ppg.toFixed(2)]})]}),(0,B.jsx)(`span`,{className:`shrink-0 text-xs font-semibold tabular-nums ${e.movement!=null&&e.movement>0?`text-emerald-400/90`:e.movement!=null&&e.movement<0?`text-rose-400/80`:`text-[var(--gwb-muted)]`}`,title:s,"aria-label":s,children:Jf(e.movement)})]})},e.rosterId)})}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Through Week `,n,` (completed weeks only).`]})]})}var Xf={meta:{allTimeThrough:`2025 season (regular season; Sleeper)`,source:`Verified league archive (Gmail/Drive); Sleeper 2019+ for live seasons`},champions:[{season:`2012`,champion:`danny`,championRecord:`9-4`,championSeed:`1st`,runnerUp:`juan`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`193.5 - 138.1`},{season:`2013`,champion:`eric`,championRecord:`8-5`,championSeed:`3rd`,runnerUp:`danny`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`169.9 - 115.5`},{season:`2014`,champion:`mauricio`,championRecord:`9-4`,championSeed:`3rd`,runnerUp:`danny`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`150.6 - 122.6`},{season:`2015`,champion:`jesus`,championRecord:`7-6`,championSeed:`6th`,runnerUp:`steven`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`190.7 - 75.10`},{season:`2016`,champion:`narking`,championRecord:`9-4`,championSeed:`1st`,runnerUp:`kayser`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`150.1 - 140.8`},{season:`2017`,champion:`marcos`,championRecord:`11-2`,championSeed:`1st`,runnerUp:`kayser`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`117.2 - 106.8`},{season:`2018`,champion:`narking`,championRecord:`10-3`,championSeed:`1st`,runnerUp:`matt`,runnerUpRecord:null,runnerUpSeed:null,finalScore:`164.3 - 154.10`},{season:`2019`,champion:`narking`,championRecord:`8-5`,championSeed:`3rd`,runnerUp:`matt`,runnerUpRecord:`10-3`,runnerUpSeed:`1st`,finalScore:`135.25 - 132.52`},{season:`2020`,champion:`danny`,championRecord:`9-4`,championSeed:`2nd`,runnerUp:`matt`,runnerUpRecord:`8-5`,runnerUpSeed:`5th`,finalScore:`115.95 - 114.73`},{season:`2021`,champion:`manny`,championRecord:`11-3`,championSeed:`1st`,runnerUp:`matt`,runnerUpRecord:`8-6`,runnerUpSeed:`3rd`,finalScore:`128.27 - 112.44`},{season:`2022`,champion:`steven`,championRecord:`10-4`,championSeed:`2nd`,runnerUp:`danny`,runnerUpRecord:`11-3`,runnerUpSeed:`1st`,finalScore:`124.46 - 113.28`},{season:`2023`,champion:`eric`,championRecord:`7-7`,championSeed:`6th`,runnerUp:`marcos`,runnerUpRecord:`7-7`,runnerUpSeed:`5th`,finalScore:`136.72 - 135.71`,scoreConflictNote:`WhatsApp dispute: corrected scores 137.72–136.71; champion unchanged`},{season:`2024`,champion:`narking`,championRecord:`9-5`,championSeed:`2nd`,runnerUp:`danny`,runnerUpRecord:null,runnerUpSeed:`4th`,finalScore:`150.50 - 134.27`},{season:`2025`,champion:`hady`,championRecord:`7-7`,championSeed:`6th`,runnerUp:`steven`,runnerUpRecord:`10-4`,runnerUpSeed:`1st`,finalScore:`177.10 - 86.47`}],members:{narking:{displayName:`Narking`,userId:`427945970563559424`,joined:2012,currentMember:!0,titleYears:[2016,2018,2019,2024],playoffYears:[2012,2016,2018,2019,2020,2022,2023,2024,2025],finalsWins:4,finalsLosses:0,allTimeRecord:{wins:88,losses:89}},eric:{displayName:`Eric`,userId:`420639669546385408`,joined:2012,currentMember:!0,titleYears:[2013,2023],playoffYears:[2012,2013,2016,2017,2018,2020,2023,2025],finalsWins:2,finalsLosses:0,allTimeRecord:{wins:91,losses:86}},mauricio:{displayName:`Mauricio`,archiveName:`Moe`,userId:`429321092230815744`,joined:2012,currentMember:!0,titleYears:[2014],playoffYears:[2012,2014,2018,2019,2021],finalsWins:1,finalsLosses:0,allTimeRecord:{wins:78,losses:99}},danny:{displayName:`Danny`,userId:`401754707162333184`,joined:2012,currentMember:!0,titleYears:[2012,2020],playoffYears:[2012,2013,2014,2018,2020,2022,2023,2024,2025],finalsWins:2,finalsLosses:4,allTimeRecord:{wins:103,losses:74}},marcos:{displayName:`Marcos`,userId:null,joined:2012,currentMember:!1,formerMember:!0,titleYears:[2017],playoffYears:[2012,2014,2015,2017,2021,2023],finalsWins:1,finalsLosses:1,allTimeRecord:{wins:82,losses:77}},jesus:{displayName:`Crooke`,archiveName:`Jesus`,userId:`427930731889565696`,joined:2013,currentMember:!0,titleYears:[2015],playoffYears:[2013,2015,2017,2021,2024,2025],finalsWins:1,finalsLosses:0,allTimeRecord:{wins:78,losses:86}},matt:{displayName:`Matt`,userId:`427906596501213184`,joined:2013,currentMember:!0,titleYears:[],playoffYears:[2013,2014,2015,2018,2019,2020,2021,2023,2024],finalsWins:0,finalsLosses:4,allTimeRecord:{wins:98,losses:66}},frankie:{displayName:`Frankie`,userId:`475847480039174144`,joined:2013,currentMember:!0,titleYears:[],playoffYears:[2014,2017,2019,2022],finalsWins:0,finalsLosses:0,allTimeRecord:{wins:72,losses:92}},manny:{displayName:`Manny`,userId:`475828957426479104`,joined:2014,currentMember:!0,titleYears:[2021],playoffYears:[2015,2016,2021,2022,2024],finalsWins:1,finalsLosses:0,allTimeRecord:{wins:74,losses:77}},kayser:{displayName:`Kayser`,userId:`475769424679268352`,joined:2014,currentMember:!0,titleYears:[],playoffYears:[2014,2016,2017,2019,2022],finalsWins:0,finalsLosses:2,allTimeRecord:{wins:68,losses:83}},steven:{displayName:`Steven`,userId:`475825464573685760`,joined:2014,currentMember:!0,titleYears:[2022],playoffYears:[2015,2016,2017,2019,2020,2022,2023,2025],finalsWins:1,finalsLosses:2,allTimeRecord:{wins:87,losses:64}},jamil:{displayName:`Jamil`,userId:`427903132685574144`,joined:2017,currentMember:!0,titleYears:[],playoffYears:[2018,2020,2021,2024],finalsWins:0,finalsLosses:0,allTimeRecord:{wins:53,losses:59}},hady:{displayName:`Hady`,userId:`429316063394541568`,joined:2024,currentMember:!0,titleYears:[2025],playoffYears:[2025],finalsWins:1,finalsLosses:0,allTimeRecord:{wins:12,losses:16}},juan:{displayName:`Juan`,userId:null,joined:null,currentMember:!1,formerMember:!0,titleYears:[],playoffYears:[],finalsWins:0,finalsLosses:1,allTimeRecord:null}}},Zf=Xf.champions;Xf.members;var Qf=new Map;for(let[e,t]of Object.entries(Xf.members))t.userId&&Qf.set(t.userId,e);function $f(e){return Qf.get(e)??null}function ep(e){let t=$f(e);return t?Xf.members[t]??null:null}function $(e){let t=Xf.members[e];return t?t.wallDisplayName??t.displayName:e}function tp(e){let t=Xf.members[e];return!!t?.formerMember||t!=null&&!t.currentMember&&t.userId==null}function np(e){if(!e)return null;let t=e.match(/^(\d+)-(\d+)$/);return t?{wins:Number(t[1]),losses:Number(t[2])}:null}function rp(e){if(!e)return null;let t=e.match(/^(\d+)/);return t?Number(t[1]):null}function ip(e,t){let n=Xf.champions.find(e=>e.season===String(t));return n?.champion===e?`Champion`:n?.runnerUp===e?`Runner-up`:Xf.members[e]?.playoffYears.includes(t)?`Playoffs`:`Missed playoffs`}function ap(e){return $(e)}function op(e){if(!Xf.members[e])return[];let t=[];for(let n=2012;n<=2018;n++){let r=String(n),i=Xf.champions.find(e=>e.season===r),a=null,o=null,s=null;if(i?.champion===e){let e=np(i.championRecord);e&&(a=e.wins,o=e.losses),s=rp(i.championSeed)}else if(i?.runnerUp===e){let e=np(i.runnerUpRecord);e&&(a=e.wins,o=e.losses),s=rp(i.runnerUpSeed)}let c=ip(e,n);t.push({season:r,source:`archive`,wins:a,losses:o,ties:0,regularSeasonRank:s,playoffResult:c,leagueName:`GWB (archive)`,championDisplayName:i?ap(i.champion):`unknown`,runnerUpDisplayName:i?.runnerUp?ap(i.runnerUp):null,finalScore:i?.finalScore??null})}return t.sort((e,t)=>Number(t.season)-Number(e.season)),t}function sp(){let e=[];for(let[t,n]of Object.entries(Xf.members)){let r=n.titleYears??[];(r.length||t!==`juan`)&&(r.length||n.currentMember||n.formerMember)&&r.length&&e.push({key:t,displayName:$(t),titles:r.length,titleYears:[...r].sort((e,t)=>e-t),formerMember:tp(t)})}return e.sort((e,t)=>t.titles-e.titles||e.displayName.localeCompare(t.displayName)),e}function cp(e){let t=$f(e);return t?Xf.members[t]?.titleYears.length??0:0}function lp(e){let t=$f(e);if(!t)return 0;let n=0;for(let e of Xf.champions)(e.champion===t||e.runnerUp===t)&&n++;return n}function up(e,t){let n=$f(e);if(!n)return 0;let r=Xf.members[n],i=new Set(r?.playoffYears??[]);for(let e of t){let t=Number(e.season);t>=2019&&e.playoffResult&&e.playoffResult!==`Missed playoffs`?i.add(t):t>=2019&&e.playoffResult===`Missed playoffs`&&i.delete(t)}return i.size}function dp(e,t,n){let r={Champion:1,"Runner-up":2,"3rd place":3,"4th place":4,"5th place":5,"6th place":6,Playoffs:7,"Semifinal exit":7,"Quarterfinal exit":8,"Playoff exit":9,"Missed playoffs":10},i=99,a=`—`,o=e=>{if(!e)return;let t=r[e]??99;t<i&&(i=t,a=e)};for(let e of n)o(e.playoffResult);for(let e of t)o(e.playoffResult);return a}function fp(e,t){let n=$f(e),r=n?op(n):[],i=[];for(let e of r)i.push({kind:`archive`,row:e});for(let e of t)i.push({kind:`sleeper`,row:e});return i.sort((e,t)=>{let n=(e.kind,e.row.season),r=(t.kind,t.row.season);return Number(r)-Number(n)}),i}function pp(e,t){if(!e.allTimeRecord)return{wins:0,losses:0};let n=e.allTimeRecord.wins,r=e.allTimeRecord.losses;for(let e of t){let t=Number(e.season);t>=2019&&t<=2025&&(n-=e.wins,r-=e.losses)}return{wins:Math.max(0,n),losses:Math.max(0,r)}}function mp(e,t,n){let r=ep(e),i=0,a=0,o=0;if(r?.allTimeRecord){let e=pp(r,t);i=e.wins,a=e.losses;for(let e of t)Number(e.season)>=2019&&(i+=e.wins,a+=e.losses,o+=e.ties)}else for(let e of t)i+=e.wins,a+=e.losses,o+=e.ties;n&&(i+=n.wins,a+=n.losses,o+=n.ties);let s=o?`-${o}`:``;return`${i}-${a}${s}`}function hp(e){let t=[];return e.regularSeasonRank&&t.push(`#${e.regularSeasonRank} reg`),e.wins!=null&&e.losses!=null&&t.push(`${e.wins}-${e.losses}`),t.push(e.playoffResult),e.finalScore&&(e.playoffResult===`Champion`||e.playoffResult===`Runner-up`)&&t.push(`Final ${e.finalScore}`),t.join(` · `)}function gp(e){return Zf.map(t=>{let n={...t};if(Number(n.season)<2019)return n;let r=e.find(e=>e.season===n.season&&e.status===`complete`);if(!r?.championUserId)return n;let i=$f(r.championUserId);return i&&(n.champion=i),n})}function _p({keyName:e}){let t=tp(e);return(0,B.jsxs)(`span`,{className:`inline-flex flex-wrap items-center gap-1`,children:[(0,B.jsx)(`span`,{children:$(e)}),t&&(0,B.jsx)(`span`,{className:`rounded bg-[var(--gwb-border)] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`former member`})]})}function vp({row:e}){return(0,B.jsxs)(`li`,{className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2 text-sm`,children:[(0,B.jsx)(`p`,{className:`font-['Bebas_Neue'] text-lg tracking-wide text-[var(--gwb-accent)]`,children:e.season}),(0,B.jsxs)(`p`,{className:`mt-0.5`,children:[(0,B.jsx)(`span`,{className:`text-[var(--gwb-muted)]`,children:`Champion: `}),(0,B.jsx)(_p,{keyName:String(e.champion)}),e.championRecord&&(0,B.jsxs)(`span`,{className:`text-[var(--gwb-muted)]`,children:[` (`,e.championRecord,e.championSeed?`, ${e.championSeed} seed`:``,`)`]})]}),(0,B.jsxs)(`p`,{className:`mt-0.5`,children:[(0,B.jsx)(`span`,{className:`text-[var(--gwb-muted)]`,children:`Runner-up: `}),(0,B.jsx)(_p,{keyName:String(e.runnerUp)}),e.runnerUpRecord&&(0,B.jsxs)(`span`,{className:`text-[var(--gwb-muted)]`,children:[` (`,e.runnerUpRecord,e.runnerUpSeed?`, ${e.runnerUpSeed} seed`:``,`)`]})]}),e.finalScore&&(0,B.jsxs)(`p`,{className:`mt-0.5 text-xs text-[var(--gwb-muted)]`,children:[`Final: `,e.finalScore]}),!e.finalScore&&(0,B.jsx)(`p`,{className:`mt-0.5 text-xs text-[var(--gwb-muted)]`,children:`Final score: unknown`})]})}function yp({leagueSeasonSummaries:e}){let t=gp(e),n=sp();return(0,B.jsxs)(`section`,{id:`champions-wall`,className:`rounded-xl border border-[var(--gwb-border)] bg-gradient-to-br from-[#0d1319] to-[var(--gwb-surface)] p-4`,"aria-labelledby":`champions-wall-heading`,children:[(0,B.jsx)(`h3`,{id:`champions-wall-heading`,className:`font-['Bebas_Neue'] text-2xl tracking-wide text-[var(--gwb-accent)]`,children:`Champions Wall`}),(0,B.jsx)(`p`,{className:`mb-4 text-sm text-[var(--gwb-muted)]`,children:`GWB titles 2012–2025 from the verified archive; 2019+ seasons also tie to Sleeper.`}),(0,B.jsxs)(`div`,{className:`mb-5`,children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Titles leaderboard`}),(0,B.jsx)(`ul`,{className:`mt-2 space-y-1 text-sm`,role:`list`,children:n.map(e=>(0,B.jsxs)(`li`,{className:`flex flex-wrap items-baseline gap-2`,children:[(0,B.jsxs)(`span`,{className:`font-medium`,children:[e.displayName,e.formerMember&&(0,B.jsx)(`span`,{className:`ml-1 text-[9px] font-semibold uppercase text-[var(--gwb-muted)]`,children:`former member`})]}),(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:e.titles}),(0,B.jsxs)(`span`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`(`,e.titleYears.join(`, `),`)`]})]},e.key))})]}),(0,B.jsx)(`ul`,{className:`grid gap-2 sm:grid-cols-2`,role:`list`,children:t.map(e=>(0,B.jsx)(vp,{row:e},e.season))})]})}function bp(e,t){let n=e.metadata?.record?.trim();if(n){let e=n.slice(0,t),r=0,i=0,a=0;for(let t of e)t===`W`?r++:t===`L`?i++:t===`T`&&a++;return{wins:r,losses:i,ties:a}}return{wins:e.settings.wins??0,losses:e.settings.losses??0,ties:e.settings.ties??0}}function xp(e,t){if(e.status!==`complete`)return null;let n=e.metadata?.latest_league_winner_roster_id;if(n){let e=Number(n);if(!Number.isNaN(e)&&e>0)return e}if(!t?.length)return null;let r=t.find(e=>e.p===1);if(r?.w)return r.w;let i=Math.max(...t.map(e=>e.r)),a=t.filter(e=>e.r===i&&e.w);return a.length===1&&a[0].w?a[0].w:null}function Sp(e,t,n,r,i,a){if(!a)return``;if(r>n)return`Missed playoffs`;if(i===e)return`Champion`;if(!t?.length)return`Playoffs (bracket unavailable)`;let o=t.find(e=>e.p===1);if(o){if(o.w===e)return`Champion`;if(o.t1===e||o.t2===e)return`Runner-up`}let s=t.find(e=>e.p===3);if(s){if(s.w===e)return`3rd place`;if(s.t1===e||s.t2===e)return`4th place`}let c=t.find(e=>e.p===5);if(c){if(c.w===e)return`5th place`;if(c.t1===e||c.t2===e)return`6th place`}let l=t.filter(t=>t.t1===e||t.t2===e);if(!l.length)return`Missed playoffs`;let u=l.filter(t=>t.w&&t.w!==e);if(u.length){let e=u.reduce((e,t)=>e.r>=t.r?e:t);return e.r>=3?`Semifinal exit`:e.r===2?`Quarterfinal exit`:`Playoff exit`}return`Playoffs`}function Cp(e){let{league:t,rosters:n,teams:r}=e,i=ec(t.settings.playoff_week_start??15),a=t.settings.playoff_teams??6,o=t.status===`complete`,s=xp(t,e.winnersBracket),c=Js(n.map(e=>{let t=r.get(e.roster_id),n=bp(e,i);return{rosterId:e.roster_id,teamName:t?.teamName??`Team ${e.roster_id}`,displayName:t?.displayName??``,wins:n.wins,losses:n.losses,ties:n.ties,pointsFor:Ws(e.settings),pointsAgainst:Gs(e.settings),streak:``}})),l=new Map(c.map(e=>[e.rosterId,e.rank])),u=``,d=o?`unavailable`:``;if(o&&s!=null){let e=r.get(s);u=e?.userId??``,d=e?bs(e.userId,e.displayName):`unavailable`}let f=new Map,p=new Map;for(let i of n){let n=r.get(i.roster_id);if(!n?.userId)continue;let c=l.get(i.roster_id)??0,m={season:t.season,leagueId:t.league_id,leagueName:t.name,rosterId:i.roster_id,userId:n.userId,displayName:bs(n.userId,n.displayName),wins:i.settings.wins??0,losses:i.settings.losses??0,ties:i.settings.ties??0,pointsFor:Ws(i.settings),regularSeasonRank:c,playoffResult:Sp(i.roster_id,e.winnersBracket,a,c,s,o),championUserId:u,championDisplayName:d,roster:i,rosterPositions:t.roster_positions??[],unavailable:!1};f.set(n.userId,m),p.set(i.roster_id,m)}return{season:t.season,leagueId:t.league_id,leagueName:t.name,status:t.status,championRosterId:s,championUserId:u,championDisplayName:d,byUserId:f,byRosterId:p,unavailable:!1}}function wp(e){let t=[];for(let n of e){let e=Cp(n);e&&t.push(e)}return t.sort((e,t)=>Number(t.season)-Number(e.season)),t}function Tp(e,t){if(!t)return`${e} · in progress`;let n=t.ties?`-${t.ties}`:``;return`${e} · in progress · #${t.rank} · ${t.wins}-${t.losses}${n} · ${t.pointsFor.toFixed(1)} PF`}function Ep(e){if(!e.playoffResult){let t=Zs({rank:e.regularSeasonRank,rosterId:e.rosterId,teamName:``,displayName:e.displayName,wins:e.wins,losses:e.losses,ties:e.ties,pointsFor:e.pointsFor,pointsAgainst:0,streak:``});return`#${e.regularSeasonRank} reg · ${t} · ${e.pointsFor.toFixed(1)} PF`}let t=Zs({rank:e.regularSeasonRank,rosterId:e.rosterId,teamName:``,displayName:e.displayName,wins:e.wins,losses:e.losses,ties:e.ties,pointsFor:e.pointsFor,pointsAgainst:0,streak:``});return`#${e.regularSeasonRank} reg · ${t} · ${e.pointsFor.toFixed(1)} PF · ${e.playoffResult}`}function Dp(e,t){let n=[];for(let r of e){if(r.status!==`complete`)continue;let e=r.byUserId.get(t);e&&n.push(e)}return n.sort((e,t)=>Number(t.season)-Number(e.season)),n}function Op(e,t,n){let r=[];for(let i of e){if(n&&i.season===n||i.status!==`complete`)continue;let e=i.byUserId.get(t);e&&r.push(e)}return r}var kp={2019:{23:`DAL`,24:`ATL`,49:`SF`,58:`CAR`,96:`GB`,167:`NE`,184:`WAS`,223:`ARI`,289:`NO`,331:`LAC`,333:`MIA`,344:`NE`,367:`NO`,538:`SF`,616:`GB`,642:`NYG`,788:`TEN`,899:`MIN`,928:`DAL`,943:`MIN`,947:`ATL`,956:`BAL`,1049:`TEN`,1067:`DET`,1071:`NE`,1110:`IND`,1144:`BUF`,1149:`PHI`,1166:`MIN`,1234:`SEA`,1264:`BAL`,1287:`DAL`,1339:`PHI`,1352:`LAR`,1408:`NYJ`,1425:`NYJ`,1426:`HOU`,1466:`KC`,1476:`NO`,1479:`LAC`,1502:`WAS`,1689:`MIN`,1706:`IND`,1825:`CLE`,1833:`KC`,1848:`NE`,1945:`PIT`,1992:`CHI`,2078:`CLE`,2133:`GB`,2168:`ATL`,2197:`LAR`,2216:`TB`,2257:`HOU`,2306:`TB`,2309:`DAL`,2315:`LAR`,2319:`MIA`,2320:`LAC`,2331:`TB`,2334:`NE`,2374:`SEA`,2382:`HOU`,2449:`MIN`,2505:`OAK`,2671:`JAX`,2747:`SEA`,2749:`SF`,3157:`HOU`,3161:`PHI`,3163:`LAR`,3164:`DAL`,3198:`TEN`,3199:`NO`,3202:`ATL`,3214:`LAC`,3225:`CIN`,3242:`ARI`,3271:`LAR`,3294:`DAL`,3300:`OAK`,3306:`PHI`,3321:`KC`,3423:`NYJ`,3594:`TB`,3678:`NO`,3969:`JAX`,4017:`HOU`,4018:`CIN`,4029:`MIN`,4034:`CAR`,4035:`NO`,4039:`LAR`,4040:`PIT`,4046:`KC`,4066:`NYG`,4068:`LAC`,4082:`CAR`,4098:`CLE`,4131:`DET`,4137:`PIT`,4146:`JAX`,4149:`GB`,4152:`IND`,4157:`CHI`,4187:`ATL`,4199:`GB`,4217:`SF`,4227:`KC`,4233:`ARI`,4273:`SEA`,4319:`IND`,4421:`SEA`,4455:`SF`,4663:`LAC`,4866:`NYG`,4881:`BAL`,4892:`CLE`,4943:`NYJ`,4950:`ARI`,4951:`JAX`,4962:`NE`,4981:`ATL`,4983:`CAR`,4988:`CLE`,4993:`MIA`,4995:`CAR`,5012:`BAL`,5013:`CHI`,5022:`PHI`,5038:`DAL`,5045:`DEN`,5046:`DEN`,5052:`TB`,5068:`DET`,5107:`PIT`,5112:`DET`,5122:`PHI`,5170:`DEN`,5209:`MIN`,5347:`IND`,5844:`DET`,5846:`SEA`,5848:`BAL`,5849:`ARI`,5850:`OAK`,5857:`DEN`,5859:`TEN`,5870:`NYG`,5872:`SF`,5892:`CHI`,5917:`KC`,5927:`WAS`,5967:`DAL`,5980:`MIA`,5987:`MIN`,6083:`TB`,6130:`BUF`,6149:`NYG`,6151:`PHI`,6219:`CLE`,6311:`MIA`,6744:`PHI`,BAL:`BAL`,BUF:`BUF`,CAR:`CAR`,CHI:`CHI`,CLE:`CLE`,DEN:`DEN`,MIN:`MIN`,NE:`NE`,NO:`NO`,NYG:`NYG`,NYJ:`NYJ`,PHI:`PHI`,PIT:`PIT`,SEA:`SEA`,SF:`SF`,TEN:`TEN`},2020:{17:`DET`,96:`GB`,138:`PIT`,167:`TB`,184:`DET`,289:`NO`,331:`IND`,367:`NO`,503:`NYG`,515:`TB`,536:`TB`,538:`NO`,616:`CHI`,943:`MIN`,956:`BAL`,1049:`TEN`,1067:`DET`,1110:`IND`,1144:`BUF`,1166:`MIN`,1234:`SEA`,1264:`BAL`,1339:`PHI`,1348:`WAS`,1352:`LAR`,1386:`CIN`,1408:`KC`,1426:`ARI`,1466:`KC`,1476:`NO`,1479:`LAC`,1689:`MIN`,1825:`CLE`,1911:`BAL`,1992:`CHI`,2028:`LV`,2118:`PIT`,2133:`GB`,2152:`CAR`,2197:`HOU`,2216:`TB`,2251:`WAS`,2257:`SEA`,2309:`DAL`,2315:`ATL`,2320:`DEN`,2325:`LV`,2374:`SEA`,2382:`HOU`,2391:`HOU`,2410:`NYJ`,2431:`CAR`,2449:`BUF`,2505:`LV`,2588:`LAR`,2747:`SEA`,2749:`SF`,3163:`LAR`,3164:`DAL`,3198:`TEN`,3202:`CLE`,3214:`LAC`,3225:`CIN`,3242:`ARI`,3321:`KC`,3423:`CAR`,3664:`WAS`,3895:`CLE`,3969:`TB`,4017:`HOU`,4029:`MIN`,4034:`CAR`,4035:`NO`,4036:`TEN`,4037:`TB`,4039:`LAR`,4040:`PIT`,4046:`KC`,4066:`NYG`,4068:`LAC`,4082:`CAR`,4098:`CLE`,4137:`PIT`,4150:`NYG`,4175:`HOU`,4199:`GB`,4217:`SF`,4273:`SEA`,4381:`NO`,4454:`SF`,4602:`GB`,4622:`JAX`,4663:`LAC`,4666:`ATL`,4881:`BAL`,4892:`CLE`,4950:`ARI`,4973:`ATL`,4981:`ATL`,4983:`CAR`,4984:`BUF`,4988:`CLE`,4993:`MIA`,5e3:`ARI`,5004:`ATL`,5007:`HOU`,5012:`BAL`,5022:`PHI`,5026:`NO`,5052:`TB`,5095:`LV`,5110:`ATL`,5119:`MIA`,5185:`GB`,5248:`BAL`,5284:`SF`,5347:`IND`,5844:`DET`,5846:`SEA`,5848:`BAL`,5849:`ARI`,5850:`LV`,5857:`DEN`,5859:`TEN`,5890:`NE`,5892:`CHI`,5916:`LAR`,5927:`WAS`,5937:`PIT`,5955:`LV`,5967:`DAL`,5980:`MIA`,6059:`PHI`,6063:`LAC`,6083:`LAR`,6126:`MIN`,6130:`BUF`,6149:`NYG`,6151:`PHI`,6156:`PIT`,6528:`CAR`,6786:`DAL`,6790:`DET`,6794:`MIN`,6797:`LAC`,6801:`CIN`,6803:`SF`,6806:`BAL`,6813:`IND`,6819:`IND`,6820:`KC`,6826:`CHI`,6845:`BUF`,6886:`PIT`,6904:`PHI`,6909:`MIA`,6918:`MIA`,6943:`BUF`,6945:`WAS`,6955:`JAX`,7042:`BUF`,7062:`IND`,7090:`CHI`,ARI:`ARI`,BAL:`BAL`,BUF:`BUF`,CHI:`CHI`,CLE:`CLE`,GB:`GB`,HOU:`HOU`,IND:`IND`,LAC:`LAC`,LAR:`LAR`,MIA:`MIA`,NE:`NE`,NO:`NO`,PIT:`PIT`,SEA:`SEA`,WAS:`WAS`},2021:{17:`ARI`,59:`GB`,96:`GB`,138:`PIT`,167:`TB`,367:`LAC`,421:`LAR`,515:`TB`,536:`TB`,538:`BUF`,650:`NE`,956:`NO`,1049:`TEN`,1067:`JAX`,1144:`BUF`,1166:`MIN`,1264:`BAL`,1266:`DAL`,1339:`ARI`,1387:`HOU`,1408:`TB`,1466:`KC`,1479:`LAC`,1535:`ATL`,1825:`CLE`,1837:`SF`,1945:`PIT`,2028:`LV`,2133:`GB`,2168:`BAL`,2197:`HOU`,2216:`TB`,2309:`DAL`,2319:`MIA`,2320:`DEN`,2359:`CAR`,2374:`SEA`,2431:`ATL`,2449:`BUF`,2460:`CIN`,2505:`LV`,3161:`IND`,3163:`DET`,3164:`DAL`,3200:`NYG`,3214:`NE`,3271:`LAR`,3294:`DAL`,3306:`PHI`,3321:`KC`,3423:`CAR`,4018:`CIN`,4029:`MIN`,4035:`NO`,4039:`LAR`,4046:`KC`,4068:`LAC`,4089:`SEA`,4098:`CLE`,4111:`TEN`,4137:`ARI`,4147:`CIN`,4171:`DET`,4195:`PHI`,4197:`BUF`,4199:`GB`,4217:`SF`,4381:`NO`,4455:`BUF`,4663:`LAC`,4718:`JAX`,4866:`NYG`,4881:`BAL`,4950:`ARI`,4962:`LAR`,4983:`CAR`,4984:`BUF`,4985:`SEA`,4988:`CLE`,4993:`MIA`,5e3:`ARI`,5001:`DAL`,5012:`BAL`,5022:`PHI`,5038:`DAL`,5045:`DEN`,5046:`HOU`,5052:`TB`,5086:`GB`,5095:`LV`,5110:`ATL`,5122:`PHI`,5131:`LAC`,5133:`MIN`,5185:`GB`,5272:`MIN`,5284:`SF`,5536:`TEN`,5549:`KC`,5846:`SEA`,5848:`BAL`,5849:`ARI`,5850:`LV`,5857:`DEN`,5859:`TEN`,5872:`SF`,5890:`NE`,5892:`CHI`,5906:`BUF`,5916:`LAR`,5927:`WAS`,5937:`PIT`,5947:`NE`,5955:`LV`,5967:`DAL`,5980:`MIA`,6083:`LAR`,6130:`BUF`,6151:`PHI`,6659:`DET`,6768:`MIA`,6770:`CIN`,6783:`DEN`,6786:`DAL`,6790:`DET`,6794:`MIN`,6797:`LAC`,6801:`CIN`,6803:`SF`,6813:`IND`,6819:`IND`,6820:`KC`,6826:`CHI`,6828:`GB`,6853:`LAR`,6885:`TB`,6886:`PIT`,6904:`PHI`,6955:`JAX`,7042:`BUF`,7066:`MIN`,7083:`BAL`,7090:`CHI`,7525:`PHI`,7526:`MIA`,7527:`NE`,7528:`PIT`,7537:`WAS`,7547:`DET`,7553:`ATL`,7561:`SF`,7564:`CIN`,7588:`DEN`,7591:`CHI`,7594:`CAR`,7600:`PIT`,7601:`ARI`,7607:`NYJ`,7610:`SF`,7611:`NE`,7839:`CIN`,ARI:`ARI`,BUF:`BUF`,CHI:`CHI`,CLE:`CLE`,DAL:`DAL`,GB:`GB`,KC:`KC`,LAC:`LAC`,MIN:`MIN`,NE:`NE`,NO:`NO`,PHI:`PHI`,SF:`SF`,TB:`TB`,TEN:`TEN`},2022:{96:`GB`,167:`TB`,503:`NYG`,1166:`MIN`,1264:`BAL`,1373:`SEA`,1426:`ARI`,1466:`KC`,1476:`DEN`,1479:`LAC`,1535:`ATL`,1689:`MIN`,1992:`LAR`,2028:`LV`,2133:`LV`,2161:`KC`,2197:`HOU`,2216:`TB`,2309:`CLE`,2320:`KC`,2325:`NE`,2374:`SEA`,2449:`BUF`,2505:`LV`,2747:`SEA`,2749:`MIA`,3163:`DET`,3164:`DAL`,3198:`TEN`,3202:`TEN`,3225:`CIN`,3269:`HOU`,3271:`LAR`,3286:`BAL`,3294:`DAL`,3321:`MIA`,3969:`TB`,4017:`CLE`,4018:`CIN`,4029:`MIN`,4033:`CLE`,4034:`SF`,4035:`NO`,4036:`NYJ`,4037:`TB`,4039:`LAR`,4040:`KC`,4046:`KC`,4066:`JAX`,4068:`LAC`,4080:`JAX`,4089:`LAC`,4098:`CLE`,4137:`ARI`,4147:`CIN`,4149:`DET`,4195:`PHI`,4197:`BUF`,4199:`GB`,4217:`SF`,4227:`KC`,4381:`NO`,4455:`NYG`,4663:`LAC`,4666:`ATL`,4866:`NYG`,4881:`BAL`,4950:`JAX`,4951:`DET`,4958:`DAL`,4983:`CAR`,4984:`BUF`,4988:`CLE`,4993:`MIA`,5001:`DAL`,5012:`BAL`,5022:`PHI`,5045:`DEN`,5089:`NYJ`,5095:`LV`,5137:`NYG`,5185:`GB`,5230:`DET`,5248:`BAL`,5284:`MIA`,5844:`MIN`,5846:`SEA`,5848:`ARI`,5850:`LV`,5859:`PHI`,5870:`NYG`,5872:`SF`,5892:`CHI`,5906:`BUF`,5927:`WAS`,5937:`PIT`,5947:`NE`,5967:`DAL`,5985:`LV`,5987:`MIN`,6011:`PHI`,6130:`BUF`,6149:`NYG`,6151:`PHI`,6650:`IND`,6768:`MIA`,6770:`CIN`,6783:`DEN`,6786:`DAL`,6790:`DET`,6794:`MIN`,6797:`LAC`,6801:`CIN`,6803:`SF`,6806:`BAL`,6813:`IND`,6819:`IND`,6826:`CHI`,6828:`GB`,6845:`IND`,6853:`LAR`,6885:`TB`,6904:`PHI`,6938:`LAR`,6943:`BUF`,6945:`WAS`,6996:`JAX`,7002:`NO`,7042:`BUF`,7066:`MIN`,7523:`JAX`,7525:`PHI`,7526:`MIA`,7528:`PIT`,7543:`JAX`,7547:`DET`,7564:`CIN`,7591:`CHI`,7594:`CAR`,7600:`PIT`,7601:`ARI`,7606:`KC`,7608:`CHI`,7611:`NE`,7670:`LAC`,8112:`ATL`,8119:`WAS`,8122:`NYJ`,8123:`TEN`,8129:`HOU`,8132:`ATL`,8136:`TB`,8137:`PIT`,8138:`BUF`,8144:`NO`,8146:`NYJ`,8151:`SEA`,8154:`WAS`,8167:`GB`,8183:`SF`,8205:`KC`,8210:`TEN`,8259:`LAC`,8408:`SF`,BAL:`BAL`,BUF:`BUF`,CAR:`CAR`,CLE:`CLE`,DAL:`DAL`,DET:`DET`,IND:`IND`,JAX:`JAX`,KC:`KC`,LAC:`LAC`,MIA:`MIA`,NE:`NE`,NYG:`NYG`,NYJ:`NYJ`,PHI:`PHI`,PIT:`PIT`,SF:`SF`,TB:`TB`,WAS:`WAS`},2023:{19:`CLE`,96:`NYJ`,421:`LAR`,1264:`BAL`,1348:`CLE`,1373:`SEA`,1426:`TEN`,1433:`JAX`,1466:`KC`,1479:`LAC`,1689:`CAR`,2028:`NO`,2133:`LV`,2161:`KC`,2197:`DAL`,2216:`TB`,2251:`WAS`,2309:`CLE`,2374:`SEA`,2449:`BUF`,2505:`NYG`,2747:`SEA`,2749:`MIA`,3163:`DET`,3164:`NE`,3198:`TEN`,3199:`NO`,3286:`LAR`,3294:`DAL`,3321:`MIA`,3969:`BUF`,4018:`CIN`,4033:`CLE`,4034:`SF`,4035:`NO`,4037:`TB`,4039:`LAR`,4046:`KC`,4066:`JAX`,4082:`WAS`,4098:`CLE`,4137:`ARI`,4195:`PHI`,4199:`GB`,4217:`SF`,4227:`KC`,4234:`HOU`,4663:`LAC`,4666:`ATL`,4866:`NYG`,4881:`BAL`,4892:`TB`,4981:`JAX`,4983:`CHI`,4984:`BUF`,5001:`HOU`,5022:`PHI`,5045:`DEN`,5119:`MIA`,5248:`BAL`,5409:`CIN`,5844:`MIN`,5846:`SEA`,5849:`ARI`,5850:`LV`,5859:`PHI`,5872:`SF`,5892:`DET`,5927:`WAS`,5937:`PIT`,5947:`LV`,5967:`DAL`,5987:`MIN`,6011:`IND`,6083:`IND`,6111:`CIN`,6130:`HOU`,6650:`TB`,6768:`MIA`,6786:`DAL`,6790:`PHI`,6794:`MIN`,6801:`CIN`,6803:`SF`,6804:`GB`,6813:`IND`,6819:`IND`,6820:`KC`,6826:`CHI`,6845:`IND`,6904:`PHI`,6943:`BUF`,6945:`WAS`,6963:`GB`,7042:`BUF`,7066:`MIN`,7523:`JAX`,7525:`PHI`,7526:`MIA`,7528:`PIT`,7543:`JAX`,7547:`DET`,7553:`ATL`,7564:`CIN`,7567:`PHI`,7569:`HOU`,7588:`DEN`,7591:`CHI`,7594:`CAR`,7596:`CLE`,7611:`NE`,7670:`LAC`,8110:`DAL`,8111:`TB`,8112:`ATL`,8121:`GB`,8130:`ARI`,8131:`BAL`,8136:`TB`,8137:`PIT`,8138:`BUF`,8139:`LV`,8143:`CLE`,8144:`NO`,8146:`NYJ`,8150:`LAR`,8151:`SEA`,8154:`WAS`,8155:`NYJ`,8162:`WAS`,8167:`GB`,8183:`SF`,8205:`KC`,8228:`PIT`,8230:`MIN`,8676:`NO`,9221:`DET`,9224:`CIN`,9226:`MIA`,9228:`CAR`,9484:`GB`,9486:`GB`,9487:`JAX`,9488:`SEA`,9493:`LAR`,9501:`NE`,9508:`TEN`,9509:`ATL`,9753:`SEA`,9756:`MIN`,9758:`HOU`,9997:`BAL`,10222:`GB`,10229:`KC`,10235:`CHI`,10236:`BUF`,10859:`DET`,10937:`SF`,11292:`NYG`,11533:`DAL`,ATL:`ATL`,BUF:`BUF`,CHI:`CHI`,CIN:`CIN`,CLE:`CLE`,DAL:`DAL`,DEN:`DEN`,GB:`GB`,HOU:`HOU`,IND:`IND`,JAX:`JAX`,KC:`KC`,LV:`LV`,MIA:`MIA`,NE:`NE`,PHI:`PHI`,PIT:`PIT`,SEA:`SEA`,SF:`SF`},2024:{19:`IND`,96:`NYJ`,421:`LAR`,1264:`BAL`,1339:`WAS`,1433:`GB`,1466:`KC`,1479:`CHI`,1689:`CAR`,1945:`PIT`,2133:`NYJ`,2197:`DAL`,2216:`TB`,2309:`BUF`,2359:`LV`,2374:`SEA`,2749:`MIA`,3163:`DET`,3198:`BAL`,3200:`TB`,3214:`NE`,3321:`MIA`,3451:`HOU`,4018:`HOU`,4035:`NO`,4039:`LAR`,4137:`ARI`,4144:`MIA`,4195:`PHI`,4199:`MIN`,4217:`SF`,4227:`KC`,4574:`DAL`,4866:`PHI`,4881:`BAL`,4892:`TB`,4943:`MIN`,4972:`TEN`,4981:`TEN`,4983:`CHI`,4984:`BUF`,4988:`CLE`,5045:`DEN`,5119:`MIA`,5844:`MIN`,5846:`SEA`,5849:`ARI`,5850:`GB`,5854:`NYG`,5859:`PHI`,5872:`SF`,5906:`BUF`,5927:`WAS`,5947:`LV`,5967:`TEN`,5987:`LV`,5995:`BAL`,6039:`BUF`,6219:`WAS`,6271:`WAS`,6650:`TB`,6768:`MIA`,6770:`CIN`,6783:`CLE`,6794:`MIN`,6797:`LAC`,6801:`CIN`,6804:`GB`,6806:`LAC`,6813:`IND`,6819:`IND`,6904:`PHI`,6945:`NE`,7021:`DAL`,7042:`BUF`,7049:`SF`,7090:`ATL`,7525:`PHI`,7526:`MIA`,7527:`JAX`,7528:`PIT`,7543:`JAX`,7547:`DET`,7553:`ATL`,7564:`CIN`,7569:`HOU`,7588:`DEN`,7594:`CAR`,7600:`PIT`,7611:`NE`,7828:`KC`,8110:`DAL`,8112:`ATL`,8117:`DAL`,8121:`GB`,8125:`PIT`,8130:`ARI`,8134:`BUF`,8136:`TB`,8137:`PIT`,8138:`BUF`,8143:`CLE`,8144:`NO`,8146:`NYJ`,8148:`DET`,8150:`LAR`,8151:`SEA`,8154:`WAS`,8155:`NYJ`,8160:`PHI`,8183:`SF`,8228:`PIT`,8255:`CAR`,8259:`LAC`,8583:`LAC`,9221:`DET`,9224:`CIN`,9225:`JAX`,9226:`MIA`,9228:`CAR`,9229:`IND`,9480:`JAX`,9484:`GB`,9487:`JAX`,9488:`SEA`,9493:`LAR`,9500:`IND`,9502:`HOU`,9508:`TEN`,9509:`ATL`,9753:`SEA`,9754:`LAC`,9756:`MIN`,9757:`NO`,9758:`HOU`,9997:`BAL`,10213:`LV`,10222:`GB`,10226:`CIN`,10859:`DET`,10862:`CLE`,10866:`LV`,11439:`DEN`,11533:`DAL`,11539:`DET`,11559:`ATL`,11560:`CHI`,11562:`NO`,11563:`DEN`,11564:`NE`,11566:`WAS`,11571:`NYJ`,11575:`BUF`,11584:`TB`,11589:`ARI`,11604:`LV`,11618:`TB`,11620:`CHI`,11624:`KC`,11628:`ARI`,11631:`JAX`,11632:`NYG`,11635:`LAC`,11637:`BUF`,11651:`SF`,11655:`NYG`,11792:`MIN`,DAL:`DAL`,DEN:`DEN`,GB:`GB`,HOU:`HOU`,IND:`IND`,KC:`KC`,LAC:`LAC`,LAR:`LAR`,LV:`LV`,MIA:`MIA`,MIN:`MIN`,NO:`NO`,PHI:`PHI`,SEA:`SEA`,TB:`TB`},2025:{96:`PIT`,421:`LAR`,650:`NYJ`,1339:`WAS`,1466:`KC`,1479:`LAC`,1945:`PIT`,2133:`LAR`,2216:`TB`,2449:`NE`,2505:`MIA`,2747:`SEA`,3163:`DET`,3198:`BAL`,3214:`NE`,3257:`ARI`,3294:`DAL`,3451:`HOU`,4018:`HOU`,4034:`SF`,4037:`TB`,4046:`KC`,4066:`DEN`,4098:`KC`,4147:`CIN`,4177:`NE`,4199:`MIN`,4217:`SF`,4381:`NO`,4866:`PHI`,4881:`BAL`,4892:`TB`,4943:`SEA`,4983:`CHI`,4984:`BUF`,5001:`HOU`,5012:`BAL`,5022:`PHI`,5045:`DEN`,5189:`SF`,5844:`MIN`,5846:`PIT`,5850:`GB`,5859:`PHI`,5872:`WAS`,5892:`DET`,5906:`BUF`,5927:`WAS`,5947:`JAX`,5967:`TEN`,6039:`BUF`,6130:`NYG`,6650:`TB`,6770:`CIN`,6786:`DAL`,6790:`CHI`,6794:`MIN`,6797:`LAC`,6801:`CIN`,6813:`IND`,6819:`IND`,6865:`LAR`,6904:`PHI`,7002:`NO`,7021:`CAR`,7049:`SF`,7523:`JAX`,7525:`PHI`,7526:`MIA`,7543:`JAX`,7547:`DET`,7553:`ATL`,7564:`CIN`,7567:`PIT`,7569:`HOU`,7588:`DAL`,7594:`CAR`,7607:`ARI`,7611:`NE`,8112:`ATL`,8121:`GB`,8126:`NYG`,8130:`ARI`,8132:`ATL`,8134:`BUF`,8137:`DAL`,8138:`BUF`,8142:`IND`,8144:`NO`,8146:`NYJ`,8147:`NYJ`,8148:`DET`,8150:`LAR`,8151:`SEA`,8154:`SF`,8155:`NYJ`,8167:`GB`,8183:`SF`,8205:`KC`,8228:`PIT`,8259:`LAC`,8408:`MIN`,9220:`NO`,9221:`DET`,9224:`CIN`,9226:`MIA`,9479:`PIT`,9480:`JAX`,9487:`JAX`,9488:`SEA`,9493:`LAR`,9504:`NE`,9506:`TB`,9509:`ATL`,9753:`SEA`,9754:`LAC`,9756:`MIN`,9997:`BAL`,10213:`LV`,10219:`WAS`,10229:`KC`,10232:`ARI`,10236:`BUF`,11199:`ARI`,11435:`GB`,11533:`DAL`,11539:`DET`,11560:`CHI`,11563:`DEN`,11564:`NE`,11571:`NYJ`,11584:`TB`,11586:`LAR`,11597:`NYG`,11603:`SEA`,11604:`LV`,11620:`CHI`,11624:`KC`,11625:`NYJ`,11628:`ARI`,11631:`JAX`,11635:`LAC`,11638:`SF`,11643:`MIA`,11647:`LAC`,11655:`NYG`,11783:`DAL`,11786:`JAX`,11792:`MIN`,12484:`HOU`,12489:`DEN`,12506:`CLE`,12507:`LAC`,12514:`TB`,12517:`CHI`,12518:`IND`,12519:`CHI`,12526:`CAR`,12527:`LV`,12529:`NE`,12533:`WAS`,12534:`CHI`,12545:`NO`,12711:`BAL`,12713:`NE`,CHI:`CHI`,CIN:`CIN`,DEN:`DEN`,DET:`DET`,GB:`GB`,HOU:`HOU`,JAX:`JAX`,LAR:`LAR`,MIN:`MIN`,NE:`NE`,NO:`NO`,NYG:`NYG`,PHI:`PHI`,PIT:`PIT`,SEA:`SEA`,SF:`SF`,TB:`TB`}};function Ap(e,t){return kp[e]?.[t]??null}var jp={QB:0,RB:1,WR:2,TE:3,FLEX:4,K:5,DEF:6,DST:6,DL:7,LB:8,DB:9};function Mp(e){return jp[e.toUpperCase()]??50}function Np(e,t){let n=e.roster,r=e.season,i=n.starters??[],a=new Map(i.map((e,t)=>[e,t])),o=[];for(let e of n.players??[]){let n=t?.[e]?.position??`—`,i=Ap(r,e);o.push({id:e,name:t?Ds(e,t):e,pos:n,nfl:i??`—`,starter:a.has(e)})}return o.sort((e,t)=>{let n=a.get(e.id),r=a.get(t.id);if(n!==void 0&&r!==void 0)return n-r;if(n!==void 0)return-1;if(r!==void 0)return 1;let i=Mp(e.pos)-Mp(t.pos);return i===0?e.name.localeCompare(t.name):i}),o}function Pp(e){let t=new Map;for(let n of e){let e=t.get(n.season)??[];e.push(n),t.set(n.season,e)}return[...t.entries()].sort((e,t)=>Number(t[0])-Number(e[0]))}function Fp({label:e,value:t}){return(0,B.jsxs)(`div`,{className:`rounded-lg border border-[var(--gwb-border)] bg-[#0d1319] px-3 py-2 text-center`,children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:e}),(0,B.jsx)(`p`,{className:`mt-0.5 font-['Bebas_Neue'] text-xl leading-none tracking-wide text-[var(--gwb-accent)]`,children:t})]})}function Ip({title:e,assets:t}){return(0,B.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:e}),(0,B.jsx)(`ul`,{className:`mt-1 space-y-0.5 text-sm`,role:`list`,children:t.length?t.map(e=>(0,B.jsx)(`li`,{className:`text-[var(--gwb-text)]`,children:e.label},e.label+(e.playerId??``))):(0,B.jsx)(`li`,{className:`text-[var(--gwb-muted)]`,children:`—`})})]})}function Lp({rosterId:e,onRosterChange:t,teams:n,rosters:r,standings:i,trades:a,players:o,statusThroughWeek:s,leagueSeasonSummaries:c,currentSeason:l,tradePriorSeasonsFailed:u,tradeHistoryLoading:d=!1}){let f=(0,v.useMemo)(()=>[...n.keys()].sort((e,t)=>e-t),[n]),p=n.get(e),m=p?.userId??``,h=i.find(t=>t.rosterId===e),g=r.find(t=>t.roster_id===e),_=gu(e,s),y=Du(e,s),b=(0,v.useMemo)(()=>Dp(c,m),[c,m]),x=(0,v.useMemo)(()=>Op(c,m,l),[c,m,l]),[S,C]=(0,v.useState)(``),w=x.find(e=>e.season===S)??x[0]??null,T=$f(m),E=(0,v.useMemo)(()=>T?op(T):[],[T]),D=(0,v.useMemo)(()=>fp(m,b),[m,b]),O=(0,v.useMemo)(()=>mp(m,b,h?{wins:h.wins,losses:h.losses,ties:h.ties}:null),[m,b,h]),ee=cp(m),te=up(m,b),k=lp(m),ne=dp(m,b,E),re=a.filter(t=>t.sideA.rosterId===e||t.sideB.rosterId===e),A=(0,v.useMemo)(()=>Pp(re),[re]);function j(e,t,n){let r=c.find(t=>t.season===e);if(r)return r.byUserId.get(n)??r.byRosterId.get(t)}function ie(e){if(e===l)return Tp(l,h??null);let t=c.find(t=>t.season===e),n=t?.byUserId.get(m),r=[t?.leagueName??`unavailable`];return n&&r.push(`You: ${Ep(n)}`),t?.status===`complete`&&r.push(`Champion: ${t.championDisplayName}`),r.join(` · `)}return(0,B.jsxs)(`div`,{className:`space-y-8`,id:`manager-panel`,children:[(0,B.jsx)(yp,{leagueSeasonSummaries:c}),(0,B.jsxs)(`label`,{className:`block text-sm`,children:[(0,B.jsx)(`span`,{className:`text-[var(--gwb-muted)]`,children:`Pick a manager`}),(0,B.jsx)(`select`,{className:`mt-1 w-full rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2 text-base`,value:e,onChange:e=>t(Number(e.target.value)),"aria-label":`Select manager`,children:f.map(e=>{let t=n.get(e);return(0,B.jsx)(`option`,{value:e,children:Ss(e,t?.displayName??``,t?.userId)},e)})})]}),p&&(0,B.jsxs)(`section`,{id:`manager-hero`,className:`overflow-hidden rounded-xl border border-[var(--gwb-border)] bg-gradient-to-br from-[var(--gwb-surface)] to-[#0a0f14]`,"aria-labelledby":`manager-profile-heading`,children:[(0,B.jsxs)(`div`,{className:`border-b border-[var(--gwb-border)] bg-[#0d1319]/80 px-4 py-4`,children:[(0,B.jsx)(`p`,{id:`manager-profile-heading`,className:`text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--gwb-accent)]`,children:`Profile`}),(0,B.jsxs)(`div`,{className:`mt-2 flex items-start gap-3`,children:[(0,B.jsx)(Bd,{team:p,size:`md`}),(0,B.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,B.jsx)(`h4`,{className:`font-['Anton'] text-3xl uppercase leading-none tracking-wide sm:text-4xl`,children:Ss(e,p.displayName,p.userId)}),(0,B.jsx)(`p`,{className:`mt-1 font-['Bebas_Neue'] text-lg tracking-wide text-[var(--gwb-muted)]`,children:p.teamName})]})]}),(0,B.jsxs)(`div`,{className:`mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5`,children:[(0,B.jsx)(Fp,{label:`Career`,value:O}),(0,B.jsx)(Fp,{label:`Titles`,value:String(ee)}),(0,B.jsx)(Fp,{label:`Playoff trips`,value:String(te)}),(0,B.jsx)(Fp,{label:`Finals apps`,value:String(k)}),(0,B.jsx)(Fp,{label:`Best finish`,value:ne})]})]}),(0,B.jsxs)(`div`,{className:`space-y-4 px-4 py-4`,children:[h&&(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:Tp(l,h)}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:[`Mulligan (`,l,`)`]}),y.used?(0,B.jsxs)(`div`,{className:`mt-1 space-y-0.5 text-sm`,children:[(0,B.jsxs)(`p`,{children:[`Used Week `,y.week]}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:y.outLine}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:y.inLine}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:y.netLine})]}):(0,B.jsx)(`p`,{className:`mt-1 text-sm`,children:`Chip still in the holster.`}),_&&(0,B.jsx)(`p`,{className:`mt-2 text-xs text-[var(--gwb-muted)]`,children:Fu(_)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-muted)]`,children:`Current roster`}),g?.players?.length?(0,B.jsx)(`ul`,{className:`mt-2 grid gap-1 text-sm sm:grid-cols-2`,role:`list`,children:g.players.map(e=>(0,B.jsx)(`li`,{className:`truncate text-[var(--gwb-muted)]`,children:o?Ds(e,o):e},e))}):(0,B.jsx)(`p`,{className:`mt-1 text-sm text-[var(--gwb-muted)]`,children:`Roster not loaded.`})]})]})]}),(0,B.jsxs)(`section`,{id:`manager-seasons-section`,"aria-labelledby":`manager-seasons-heading`,children:[(0,B.jsx)(`h3`,{id:`manager-seasons-heading`,className:`font-['Bebas_Neue'] text-2xl tracking-wide text-[var(--gwb-accent)]`,children:`Season-by-season`}),(0,B.jsx)(`p`,{className:`mb-3 text-sm text-[var(--gwb-muted)]`,children:`Pre-2019 rows from the verified archive; 2019+ from Sleeper — seed, record, and playoff result.`}),h&&(0,B.jsxs)(`div`,{className:`mb-3 rounded-lg border border-[var(--gwb-accent)]/40 bg-[var(--gwb-accent)]/5 px-3 py-2`,children:[(0,B.jsx)(`p`,{className:`text-[10px] font-semibold uppercase tracking-wide text-[var(--gwb-accent)]`,children:`This season`}),(0,B.jsx)(`p`,{className:`text-sm font-medium`,children:Tp(l,h)})]}),D.length>0?(0,B.jsx)(`ul`,{className:`space-y-2`,role:`list`,children:D.map(e=>{if(e.kind===`archive`){let t=e.row,n=t.playoffResult===`Champion`,r=t.playoffResult===`Runner-up`;return(0,B.jsxs)(`li`,{className:`rounded-lg border px-3 py-2 text-sm ${n?`border-[var(--gwb-accent)] bg-[var(--gwb-accent)]/10`:r?`border-amber-500/50 bg-amber-500/5`:`border-[var(--gwb-border)] bg-[var(--gwb-surface)]`}`,children:[(0,B.jsxs)(`p`,{className:`font-medium`,children:[t.season,n&&(0,B.jsx)(`span`,{className:`ml-2 rounded bg-[var(--gwb-accent)] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#1a1200]`,children:`Champ`}),r&&(0,B.jsx)(`span`,{className:`ml-2 rounded border border-amber-500/60 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-200`,children:`Runner-up`}),(0,B.jsxs)(`span`,{className:`font-normal text-[var(--gwb-muted)]`,children:[` `,`· `,t.leagueName]}),(0,B.jsx)(`span`,{className:`ml-1 text-[10px] uppercase text-[var(--gwb-muted)]`,children:`archive`})]}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:hp(t)}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Champion: `,t.championDisplayName,t.runnerUpDisplayName&&` · Runner-up: ${t.runnerUpDisplayName}`]})]},`archive-${t.season}`)}let t=e.row,n=t.playoffResult===`Champion`,r=t.playoffResult===`Runner-up`;return(0,B.jsxs)(`li`,{className:`rounded-lg border px-3 py-2 text-sm ${n?`border-[var(--gwb-accent)] bg-[var(--gwb-accent)]/10`:r?`border-amber-500/50 bg-amber-500/5`:`border-[var(--gwb-border)] bg-[var(--gwb-surface)]`}`,children:[(0,B.jsxs)(`p`,{className:`font-medium`,children:[t.season,n&&(0,B.jsx)(`span`,{className:`ml-2 rounded bg-[var(--gwb-accent)] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#1a1200]`,children:`Champ`}),r&&(0,B.jsx)(`span`,{className:`ml-2 rounded border border-amber-500/60 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-200`,children:`Runner-up`}),(0,B.jsxs)(`span`,{className:`font-normal text-[var(--gwb-muted)]`,children:[` `,`· `,t.leagueName]})]}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:Ep(t)}),(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Champion: `,t.championDisplayName]})]},`sleeper-${t.season}`)})}):(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:`No completed seasons yet.`})]}),(0,B.jsxs)(`section`,{id:`manager-trades-section`,"aria-labelledby":`manager-trades-heading`,children:[(0,B.jsx)(`h3`,{id:`manager-trades-heading`,className:`font-['Bebas_Neue'] text-2xl tracking-wide text-[var(--gwb-accent)]`,children:`Trades`}),(0,B.jsx)(`p`,{className:`mb-3 text-sm text-[var(--gwb-muted)]`,children:`All-time receipts from Sleeper, tagged by season and NFL week.`}),d&&(0,B.jsx)(`p`,{className:`mb-2 text-sm text-[var(--gwb-muted)]`,children:`Loading trade history from prior seasons…`}),u&&(0,B.jsx)(`p`,{className:`mb-2 text-sm text-amber-400`,children:`Some prior-season trade data is unavailable.`}),re.length?(0,B.jsx)(`div`,{className:`space-y-5`,children:A.map(([t,n])=>(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`div`,{className:`mb-2 border-b border-[var(--gwb-border)] pb-2`,children:[(0,B.jsxs)(`p`,{className:`font-['Bebas_Neue'] text-xl tracking-wide`,children:[t,` season`]}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:ie(t)})]}),(0,B.jsx)(`ul`,{className:`space-y-3 text-sm`,role:`list`,children:n.map(n=>{let r=n.sideA.rosterId===e?n.sideA:n.sideB,i=n.sideA.rosterId===e?n.sideB:n.sideA,a=j(t,i.rosterId,i.userId),o=t!==l&&a?.playoffResult;return(0,B.jsxs)(`li`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-3`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,B.jsxs)(`span`,{className:`rounded-full bg-[var(--gwb-accent)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#1a1200]`,children:[t,` · Wk `,n.week]}),(0,B.jsx)(`span`,{className:`text-xs text-[var(--gwb-muted)]`,children:n.dateLabel})]}),(0,B.jsxs)(`p`,{className:`mt-2 font-medium`,children:[`vs `,i.managerName]}),o&&(0,B.jsxs)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:[`Their `,t,`: `,Ep(a)]}),(0,B.jsxs)(`div`,{className:`mt-3 flex flex-col gap-3 border-t border-[var(--gwb-border)] pt-3 sm:flex-row sm:gap-4`,children:[(0,B.jsx)(Ip,{title:`Got`,assets:r.received}),(0,B.jsx)(Ip,{title:`Sent`,assets:r.sent})]})]},n.transactionId)})})]},t))}):(0,B.jsx)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:`Clean trade sheet — no deals yet.`})]}),x.length>0&&(0,B.jsxs)(`section`,{id:`manager-past-rosters-section`,"aria-labelledby":`manager-past-rosters-heading`,children:[(0,B.jsx)(`h3`,{id:`manager-past-rosters-heading`,className:`font-['Bebas_Neue'] text-2xl tracking-wide text-[var(--gwb-accent)]`,children:`Past rosters`}),(0,B.jsx)(`p`,{className:`mb-3 text-sm text-[var(--gwb-muted)]`,children:`Final roster from each completed season.`}),(0,B.jsxs)(`label`,{className:`mb-3 block text-sm`,children:[(0,B.jsx)(`span`,{className:`text-[var(--gwb-muted)]`,children:`Season`}),(0,B.jsx)(`select`,{className:`mt-1 w-full rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2`,value:w?.season??``,onChange:e=>C(e.target.value),"aria-label":`Select past season roster`,children:x.map(e=>(0,B.jsxs)(`option`,{value:e.season,children:[e.season,` · `,Rp(e)]},e.season))})]}),w&&(0,B.jsxs)(`div`,{className:`rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-3`,children:[(0,B.jsx)(`p`,{className:`font-['Bebas_Neue'] text-lg tracking-wide`,children:w.season}),(0,B.jsx)(`p`,{className:`text-xs text-[var(--gwb-muted)]`,children:Ep(w)}),(0,B.jsx)(`ul`,{className:`mt-3 space-y-2 sm:hidden`,role:`list`,children:Np(w,o).map(e=>(0,B.jsxs)(`li`,{className:`rounded-lg border border-[var(--gwb-border)] bg-[#0d1319] px-3 py-2 text-sm`,children:[(0,B.jsx)(`p`,{className:`font-medium`,children:e.name}),(0,B.jsxs)(`p`,{className:`mt-0.5 text-xs text-[var(--gwb-muted)]`,children:[e.pos,` · `,e.nfl,` ·`,` `,e.starter?(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:`Start`}):(0,B.jsx)(`span`,{children:`Bench`})]})]},e.id))}),(0,B.jsx)(`div`,{className:`mt-3 hidden sm:block`,children:(0,B.jsxs)(`table`,{className:`w-full text-left text-sm`,children:[(0,B.jsx)(`thead`,{children:(0,B.jsxs)(`tr`,{className:`border-b border-[var(--gwb-border)] text-[10px] uppercase tracking-wide text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`th`,{className:`py-2 pr-2 font-semibold`,children:`Player`}),(0,B.jsx)(`th`,{className:`px-2 py-2 font-semibold`,children:`Pos`}),(0,B.jsx)(`th`,{className:`px-2 py-2 font-semibold`,children:`Team`}),(0,B.jsx)(`th`,{className:`py-2 pl-2 text-right font-semibold`,children:`Role`})]})}),(0,B.jsx)(`tbody`,{children:Np(w,o).map(e=>(0,B.jsxs)(`tr`,{className:`border-b border-[var(--gwb-border)]/60 last:border-0`,children:[(0,B.jsx)(`td`,{className:`max-w-[140px] truncate py-2 pr-2`,children:e.name}),(0,B.jsx)(`td`,{className:`px-2 py-2 text-[var(--gwb-muted)]`,children:e.pos}),(0,B.jsx)(`td`,{className:`px-2 py-2 text-[var(--gwb-muted)]`,children:e.nfl}),(0,B.jsx)(`td`,{className:`py-2 pl-2 text-right text-xs uppercase`,children:e.starter?(0,B.jsx)(`span`,{className:`text-[var(--gwb-accent)]`,children:`Start`}):(0,B.jsx)(`span`,{className:`text-[var(--gwb-muted)]`,children:`Bench`})})]},e.id))})]})})]})]})]})}function Rp(e){let t=e.ties?`-${e.ties}`:``;return`${e.wins}-${e.losses}${t} · ${e.playoffResult}`}function zp({week:e,maxWeek:t,onChange:n}){let r=Array.from({length:t},(e,t)=>t+1);return(0,B.jsxs)(`label`,{className:`flex flex-col gap-1 text-sm text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`span`,{className:`font-medium uppercase tracking-wide text-xs`,children:`NFL Week`}),(0,B.jsx)(`select`,{className:`rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-2.5 text-[var(--gwb-text)] text-base`,value:e,onChange:e=>n(Number(e.target.value)),children:r.map(e=>(0,B.jsxs)(`option`,{value:e,children:[`Week `,e]},e))})]})}var Bp=null,Vp=null;async function Hp(e){return Bp?.bundles.length?Bp:Vp||(Vp=Uc(e).then(e=>(Bp={bundles:e.bundles,priorSeasonsFailed:e.priorSeasonsFailed},Vp=null,Bp)),Vp)}function Up(e,t){return Ss(e,t.get(e)?.displayName??``)}function Wp(e,t,n){let r=null,i=null,a=null,o=null;for(let a of t){let t=a.points;if(t<=0)continue;let s=Up(a.roster_id,n);(!r||t>r.value)&&(r={week:e,rosterId:a.roster_id,managerName:s,value:t,detail:`${t.toFixed(2)} pts`}),(!i||t<i.value)&&(i={week:e,rosterId:a.roster_id,managerName:s,value:t,detail:`${t.toFixed(2)} pts`});let c=js(a);(!o||c>o.value)&&(o={week:e,rosterId:a.roster_id,managerName:s,value:c,detail:`${c.toFixed(2)} on bench`})}for(let{home:r,away:i}of Cs(t)){let t=Math.abs(r.points-i.points);if(t<=0)continue;let o=r.points>i.points?r:i,s=r.points>i.points?i:r;(!a||t<a.value)&&(a={week:e,rosterId:o.roster_id,managerName:Up(o.roster_id,n),value:t,detail:`${qo(t)} over ${Up(s.roster_id,n)}`})}return{week:e,highScore:r,lowScore:i,closestWin:a,mostBench:o}}function Gp(e,t,n,r){let i=[...e.keys()].sort((e,t)=>t-e),a=[];for(let o of i){if(!au(o,n,r))continue;let i=e.get(o);i?.length&&i.some(e=>e.points>0)&&a.push(Wp(o,i,t))}return a.sort((e,t)=>t.week-e.week)}function Kp(){let[e,t]=(0,v.useState)(`idle`),[n,r]=(0,v.useState)(null),[i,a]=(0,v.useState)(null),[o,s]=(0,v.useState)(!1),[c,l]=(0,v.useState)(null),[u,d]=(0,v.useState)(!1),[f,p]=(0,v.useState)(1),m=(0,v.useCallback)((e,t)=>{l(n=>{if(!n)return n;let r=new Map(n.matchupsByWeek);return r.set(e,t),{...n,matchupsByWeek:r}})},[]),h=(0,v.useCallback)(async()=>{t(`loading`),r(null);try{let[e,n,r,i]=await Promise.all([kc(),jc(),Mc(),Nc()]),a=tu(e),o=nu(n,e),s=Math.max(a,o),c=ec(n.settings.playoff_week_start??15),[u,d,f]=await Promise.all([Lc(s),s<c?Rc(s+1,c):Promise.resolve(new Map),Ic(s).then(e=>({transactions:e,waiverLoadError:null}),e=>({transactions:[],waiverLoadError:e instanceof Error?e.message:`Waiver moves did not load`}))]),m=new Map(u);for(let[e,t]of d)m.has(e)||m.set(e,t);let h=Us(r,i),g=Xs(i,h),_=g;p(a),l({league:n,nflState:e,rosters:i,matchupsByWeek:m,teams:h,standings:g,seasonStandings:_,transactions:f.transactions,waiverLoadError:f.waiverLoadError,tradeBundles:[],tradePriorSeasonsFailed:!1,tradeHistoryLoaded:!1}),t(`ready`)}catch(e){r(e instanceof Error?e.message:`Failed to load league`),t(`error`)}},[]);(0,v.useEffect)(()=>{h()},[h]);let g=(0,v.useCallback)(()=>{!c||c.tradeHistoryLoaded||u||(d(!0),Hp(c.league.league_id).then(({bundles:e,priorSeasonsFailed:t})=>{l(n=>n&&{...n,tradeBundles:e,tradePriorSeasonsFailed:t,tradeHistoryLoaded:!0})}).catch(()=>{l(e=>e&&{...e,tradePriorSeasonsFailed:!0,tradeHistoryLoaded:!0})}).finally(()=>d(!1)))},[c,u]),_=(0,v.useCallback)(()=>{i||o||(s(!0),cl().then(e=>a(e)).catch(()=>a({})).finally(()=>s(!1)))},[i,o]);return{state:e,error:n,data:(0,v.useMemo)(()=>{if(!c)return null;let{rosters:e,matchupsByWeek:t,teams:n,seasonStandings:r,league:a,nflState:s,transactions:l,waiverLoadError:d,tradeBundles:v,tradePriorSeasonsFailed:y}=c,b=nu(a,s),x=U(f,a,s),S=Ys(t,n,x),C=su(f,a,s),w=Pu(f,a,s,x),T=t.get(f),E=Ys(t,n,Math.max(0,f-1)),D=T&&Qo(T)&&i?Zo(T,n,i,{rosterPositions:a.roster_positions,preWeekStandings:E,isWeekFinal:au(f,a,s),week:f}):[],O=iu(f,a,s),ee=Nu(x,f),te=ou(f,a,s),k=Cl({transactions:l,matchupsByWeek:t,teams:n,rosters:e,scoringThrough:x,selectedWeek:f,selectedWeekComplete:!O}),ne=cu(f,a,s,`waiver scores`),re=[],A=[];for(let e of v){e.league.league_id!==a.league_id&&A.push(e.league.season);for(let t of e.transactions){let n=Tf(t,e.league,e.teams,i);n&&re.push(n)}}let j=Ef(re),ie=wp(v),M=Gp(t,n,a,s),N=ec(a.settings.playoff_week_start??15),ae=zf({standings:S,matchupsByWeek:t,throughWeek:x,playoffTeams:a.settings.playoff_teams??6,regularSeasonLastWeek:N}),oe=b,se=qf({matchupsByWeek:t,teams:n,throughWeek:oe});return{league:a,nflState:s,rosters:e,standings:S,seasonStandings:r,recaps:D,matchupsByWeek:t,players:i,playersLoading:o,ensurePlayers:_,teams:n,selectedWeek:f,setSelectedWeek:p,refresh:h,completedWeek:b,isSelectedWeekLive:O,weekLabel:te,standingsThroughWeek:x,mulliganStatusThroughWeek:ee,standingsDeferralNote:C,mulligansDeferralNote:w,waiverBoard:k,waiverLoadError:d,waiverDeferralNote:ne,updateWeekMatchups:m,tradeLog:j,tradePriorSeasonsIncluded:A,tradePriorSeasonsFailed:y,tradeHistoryLoading:u,ensureTradeHistory:g,leagueSeasonSummaries:ie,weeklyAwards:M,playoffOdds:ae,powerRankings:se,powerRankingsThroughWeek:oe,regularSeasonLastWeek:N}},[c,f,h,i,o,_,g,u,m]),refresh:h}}var qp=`gwb-sound`;function Jp(e,t=`/gwb-fe006a16/`){return`${t.endsWith(`/`)?t:`${t}/`}audio/${e.replace(/^\//,``)}`}var Yp={standings:Jp(`impact-loop.mp3`),powerrankings:Jp(`impact-loop.mp3`),bestgames:Jp(`impact-loop.mp3`),live:Jp(`impact-loop.mp3`),gallery:Jp(`impact-loop.mp3`),recaps:Jp(`impact-loop.mp3`),mulligans:Jp(`monkeys-loop.mp3`),frankie:Jp(`sneaky-loop.mp3`),waiver:Jp(`volatile-loop.mp3`),trades:Jp(`impact-loop.mp3`),awards:Jp(`impact-loop.mp3`),managers:Jp(`impact-loop.mp3`)},Xp={matchups:Jp(`sneaky-loop.mp3`),results:Jp(`impact-loop.mp3`),report:Jp(`volatile-loop.mp3`)},Zp=Jp(`click.mp3`),Qp=Jp(`buzzer.mp3`);function $p(){try{return localStorage.getItem(qp)===`off`}catch{return!1}}function em(e,t){let n=t.slice(t.lastIndexOf(`/`)+1);return e.src.endsWith(`/${n}`)||e.src.endsWith(n)}function tm(){let[e,t]=(0,v.useState)(()=>!$p()),[n,r]=(0,v.useState)(!1),[i,a]=(0,v.useState)(!1),o=(0,v.useRef)(null),s=(0,v.useRef)(null),c=(0,v.useRef)(Yp.standings),l=(0,v.useRef)(e),u=(0,v.useRef)(n);l.current=e,u.current=n;let d=(0,v.useCallback)(()=>(o.current||(o.current=new Audio,o.current.preload=`none`,o.current.loop=!0,o.current.volume=.35,o.current.addEventListener(`playing`,()=>a(!0)),o.current.addEventListener(`pause`,()=>a(!1))),s.current||(s.current=new Audio,s.current.preload=`none`,s.current.volume=.5),{bed:o.current,stinger:s.current}),[]),f=(0,v.useCallback)(()=>{let e=o.current;e&&(e.pause(),e.removeAttribute(`src`),e.load()),a(!1)},[]),p=(0,v.useCallback)(()=>{if(!l.current)return;let{bed:e}=d(),t=c.current;em(e,t)||(e.src=t),e.play().then(()=>{u.current=!0,r(!0),a(!0)},()=>{(!o.current||o.current.paused)&&(u.current=!1,r(!1))})},[d]),m=(0,v.useCallback)(e=>{l.current&&(c.current=e,u.current&&p())},[p]),h=(0,v.useCallback)(()=>{let e=!l.current;t(e),l.current=e;try{e?localStorage.removeItem(qp):localStorage.setItem(qp,`off`)}catch{}e?p():(u.current=!1,r(!1),f())},[p,f]),g=(0,v.useCallback)(()=>{l.current&&!u.current&&p()},[p]),_=(0,v.useCallback)(e=>{m(Yp[e])},[m]),y=(0,v.useCallback)(e=>{if(!e){_(`gallery`);return}m(Xp[e])},[m,_]),b=(0,v.useCallback)(e=>{if(!l.current||!u.current)return;let{stinger:t}=d();t.src=e,t.play().catch(()=>{})},[d]),x=(0,v.useCallback)(()=>{b(Zp)},[b]),S=(0,v.useCallback)(()=>{b(Qp)},[b]);return(0,v.useEffect)(()=>{e||(f(),u.current=!1,r(!1))},[e,f]),(0,v.useEffect)(()=>{if(!e||n)return;let t=()=>{if(!l.current||u.current)return;let{bed:e}=d(),t=c.current;em(e,t)||(e.src=t),e.play().then(()=>{u.current=!0,r(!0),a(!0)},()=>{(!o.current||o.current.paused)&&(u.current=!1,r(!1))})},i={capture:!0,passive:!0};return window.addEventListener(`pointerdown`,t,i),window.addEventListener(`keydown`,t,i),window.addEventListener(`touchstart`,t,i),window.addEventListener(`click`,t,i),()=>{window.removeEventListener(`pointerdown`,t,i),window.removeEventListener(`keydown`,t,i),window.removeEventListener(`touchstart`,t,i),window.removeEventListener(`click`,t,i)}},[e,n,d]),{armed:e,unlock:h,onUserGesture:g,setTabBed:_,setDeckBed:y,playClick:x,playBuzzer:S,label:e?`Sound on`:`Sound off`,pressed:e,showTapHint:e&&!i}}function nm(){return(0,B.jsxs)(`p`,{className:`mt-1 text-xs text-[var(--gwb-muted)] [&:has(#gwb-visitor-count:empty)]:hidden`,children:[(0,B.jsx)(`span`,{id:`gwb-visitor-count`}),` `,`site visits (privacy-friendly analytics)`]})}function rm(e){window.goatcounter?.count({path:`/gwb/${e}`})}var im={standings:{id:`standings`,label:`Standings`,cssVar:`--gwb-flow-standings`},powerrankings:{id:`powerrankings`,label:`Power`,cssVar:`--gwb-flow-powerrankings`},live:{id:`live`,label:`Live`,cssVar:`--gwb-flow-live`},gallery:{id:`gallery`,label:`Graphics`,cssVar:`--gwb-flow-gallery`},recaps:{id:`recaps`,label:`Recaps`,cssVar:`--gwb-flow-recaps`},mulligans:{id:`mulligans`,label:`Mulligans`,cssVar:`--gwb-flow-mulligans`},frankie:{id:`frankie`,label:`Frankie Zone`,cssVar:`--gwb-flow-frankie`},waiver:{id:`waiver`,label:`Waiver`,cssVar:`--gwb-flow-waiver`},bestgames:{id:`bestgames`,label:`Best Games`,cssVar:`--gwb-flow-bestgames`},trades:{id:`trades`,label:`Trades`,cssVar:`--gwb-flow-trades`},awards:{id:`awards`,label:`Awards`,cssVar:`--gwb-flow-awards`},managers:{id:`managers`,label:`Managers`,cssVar:`--gwb-flow-managers`}};function am(e){return im[e]}var om=[{id:`standings`,label:`Standings`},{id:`powerrankings`,label:`Power Rankings`},{id:`live`,label:`Live`},{id:`gallery`,label:`Graphics`},{id:`recaps`,label:`Recaps`},{id:`mulligans`,label:`Mulligans`},{id:`frankie`,label:`Frankie Zone`},{id:`waiver`,label:`Waiver Wire Champion`},{id:`bestgames`,label:`Best Games`},{id:`trades`,label:`Trades`},{id:`awards`,label:`Awards`},{id:`managers`,label:`Managers`}],sm=[`standings`,`powerrankings`,`live`,`gallery`,`recaps`,`mulligans`,`frankie`,`waiver`,`bestgames`,`trades`,`awards`,`managers`];function cm(){let{state:e,error:t,data:n,refresh:r}=Kp(),[i,a]=(0,v.useState)(`standings`),[o,s]=(0,v.useState)(null),[c,l]=(0,v.useState)(null),u=tm(),[d,f]=(0,v.useState)(null),[p,m]=(0,v.useState)(null),[h,g]=(0,v.useState)(1),_=(0,v.useRef)(null),y=(0,v.useRef)(!1),b=(0,v.useRef)(!0),x=(0,v.useCallback)((e,t)=>{n&&(n.setSelectedWeek(e),l(t),s(null),f(null),a(`recaps`))},[n]),S=(0,v.useMemo)(()=>{if(!n)return ic(`Frankie`);let e=nu(n.league,n.nflState);return Sc({teams:n.teams,matchupsByWeek:n.matchupsByWeek,scheduleByWeek:vc(n.matchupsByWeek),completedThroughWeek:e,selectedWeek:n.selectedWeek,weekInProgress:n.isSelectedWeekLive,players:n.players,nflWeekGames:null}).tabLabel},[n]),C=(0,v.useMemo)(()=>om.map(e=>e.id===`frankie`?{...e,label:S}:e),[S]),w=Math.max(n?.nflState.week??18,n?.league.settings.last_scored_leg??18),T=p??(n?ru(n.league,n.nflState):1);(0,v.useEffect)(()=>{if(!n)return;let e=new URLSearchParams(window.location.search),t=e.get(`week`),r=e.get(`tab`),i=e.get(`slide`),o=ru(n.league,n.nflState);if(r===`bestgames`){if(t===`all`)m(`all`);else if(t){let e=Number.parseInt(t,10);m(Number.isNaN(e)?o:e)}else m(o)}else if(p===null&&m(o),t){let e=Number.parseInt(t,10);Number.isNaN(e)||n.setSelectedWeek(e)}r&&sm.includes(r)&&a(r);let c=e.get(`manager`);if(c){let e=Number.parseInt(c,10);Number.isNaN(e)||g(e)}i&&s(i)},[n?.league.league_id]),(0,v.useEffect)(()=>{if(!n)return;let e=new URLSearchParams;i===`bestgames`?e.set(`week`,T===`all`?`all`:String(T)):e.set(`week`,String(n.selectedWeek)),e.set(`tab`,i),o&&e.set(`slide`,o),i===`managers`&&e.set(`manager`,String(h));let t=e.toString();window.history.replaceState(null,``,`${window.location.pathname}?${t}`)},[n?.selectedWeek,i,o,n,T,h]);let E=(0,v.useCallback)(e=>{let t=_.current;t&&t.querySelector(`.gwb-section-tab--active`)?.scrollIntoView({inline:`nearest`,block:`nearest`,behavior:e})},[]);(0,v.useEffect)(()=>{if(e!==`ready`||!n)return;let t=y.current?`smooth`:`instant`;y.current=!0,requestAnimationFrame(()=>E(t))},[i,e,n,E]),(0,v.useEffect)(()=>{if(b.current){b.current=!1;return}rm(i)},[i]),(0,v.useEffect)(()=>{(i===`recaps`||i===`waiver`||i===`live`||i===`bestgames`||i===`trades`||i===`managers`)&&n?.ensurePlayers(),(i===`trades`||i===`managers`)&&n?.ensureTradeHistory()},[i,n]),(0,v.useEffect)(()=>{if(u.armed){if(i===`gallery`&&d){u.setDeckBed(d);return}u.setTabBed(i)}},[i,d,u]);let D=e=>{if(u.playClick(),a(e),e!==`gallery`&&e!==`frankie`&&s(null),e!==`gallery`&&f(null),e===`bestgames`&&n){let e=new URLSearchParams(window.location.search).get(`week`);if(e===`all`)m(`all`);else if(e){let t=Number.parseInt(e,10);Number.isNaN(t)||m(t)}else m(ru(n.league,n.nflState))}},O=e=>{u.playClick(),n?.setSelectedWeek(e)},ee=i===`frankie`?o:null,te=i===`gallery`?o:null;return(0,B.jsxs)(`div`,{className:`mx-auto flex min-h-dvh w-full min-w-0 flex-col overflow-x-clip px-4 pb-8 pt-6 ${i===`gallery`||i===`waiver`?`max-w-6xl`:`max-w-3xl`}`,"data-active-workflow":e===`ready`?i:void 0,children:[(0,B.jsxs)(`header`,{className:`mb-6 flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`p`,{className:`text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gwb-accent)]`,children:`Command Center`}),(0,B.jsxs)(`h1`,{className:`mt-1 font-['Anton'] text-4xl uppercase leading-tight sm:text-5xl`,children:[`GWB`,` League`]}),(0,B.jsx)(`p`,{className:`mt-2 text-sm text-[var(--gwb-muted)]`,children:`REDRAFT · Sleeper public data · Privacy-friendly analytics`}),(0,B.jsx)(nm,{})]}),(0,B.jsx)(Bu,{label:u.label,pressed:u.pressed,showTapHint:u.showTapHint,onToggle:()=>u.unlock()})]}),e===`loading`&&(0,B.jsxs)(`div`,{className:`flex flex-1 flex-col items-center justify-center gap-3 py-20 text-[var(--gwb-muted)]`,children:[(0,B.jsx)(`div`,{className:`h-10 w-10 animate-spin rounded-full border-2 border-[var(--gwb-accent)] border-t-transparent`}),(0,B.jsx)(`p`,{children:`Loading GWB league data…`})]}),e===`error`&&(0,B.jsxs)(`div`,{className:`rounded-xl border border-red-900/50 bg-red-950/30 p-6 text-center`,children:[(0,B.jsx)(`p`,{className:`font-medium text-red-200`,children:`Could not load league`}),(0,B.jsx)(`p`,{className:`mt-2 text-sm text-red-300/80`,children:t}),(0,B.jsx)(`button`,{type:`button`,className:`mt-4 rounded-lg bg-[var(--gwb-accent)] px-4 py-2 font-semibold text-[#1a1200]`,onClick:()=>r(),children:`Retry`})]}),e===`ready`&&n&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`div`,{className:`mb-4 flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between`,children:[(0,B.jsx)(zp,{week:n.selectedWeek,maxWeek:w,onChange:O}),(0,B.jsxs)(`p`,{className:`text-sm text-[var(--gwb-muted)]`,children:[`Season `,n.league.season,` · NFL Week `,n.nflState.week,n.isSelectedWeekLive&&(0,B.jsx)(`span`,{className:`ml-2 rounded bg-amber-500/20 px-2 py-0.5 text-xs font-semibold uppercase text-amber-300`,children:`Live`})]})]}),(0,B.jsx)(`nav`,{ref:_,className:`gwb-section-tabs mb-6 flex w-full min-w-0 gap-1 rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-1.5`,"aria-label":`Sections`,children:C.map(e=>{let t=i===e.id;return(0,B.jsx)(`button`,{type:`button`,"data-workflow":e.id,title:am(e.id).label,className:t?`gwb-section-tab gwb-section-tab--active`:`gwb-section-tab`,"aria-current":t?`page`:void 0,onClick:()=>D(e.id),children:e.label},e.id)})}),i===`live`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`live`,children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Week `,n.selectedWeek,` scoreboard`,n.isSelectedWeekLive&&(0,B.jsx)(`span`,{className:`ml-2 text-sm font-normal text-amber-300`,children:`LIVE`})]}),(0,B.jsx)(vf,{week:n.selectedWeek,league:n.league,nflState:n.nflState,teams:n.teams,players:n.players,playersLoading:n.playersLoading,ensurePlayers:n.ensurePlayers,initialMatchups:n.matchupsByWeek.get(n.selectedWeek),onMatchupsUpdated:n.updateWeekMatchups,isActive:i===`live`})]}),i===`standings`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`standings`,children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Standings`,(0,B.jsxs)(`span`,{className:`ml-2 text-sm font-normal text-[var(--gwb-muted)]`,children:[`through Week `,n.standingsThroughWeek]})]}),(0,B.jsx)(`p`,{className:`mb-3 text-xs text-[var(--gwb-muted)]`,children:`Sorted by wins, then points for (Sleeper-style).`}),(0,B.jsx)(Wd,{rows:n.standings,deferralNote:n.standingsDeferralNote,teams:n.teams,playoffTeams:n.league.settings.playoff_teams??null,matchupsByWeek:n.matchupsByWeek,standingsThroughWeek:n.standingsThroughWeek}),(0,B.jsxs)(`div`,{className:`mt-8`,children:[(0,B.jsx)(`h3`,{className:`mb-3 text-base font-semibold`,children:`Playoff odds`}),(0,B.jsx)(Bf,{rows:n.playoffOdds})]})]}),i===`powerrankings`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`powerrankings`,children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Power Rankings`,(0,B.jsxs)(`span`,{className:`ml-2 text-sm font-normal text-[var(--gwb-muted)]`,children:[`through Week `,n.powerRankingsThroughWeek]})]}),(0,B.jsx)(Yf,{rows:n.powerRankings,teams:n.teams,throughWeek:n.powerRankingsThroughWeek})]}),i===`bestgames`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`bestgames`,children:[(0,B.jsx)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:`Best Games`}),(0,B.jsx)(uf,{matchupsByWeek:n.matchupsByWeek,league:n.league,nflState:n.nflState,maxWeek:w,ledger:mu,teams:n.teams,players:n.players,playersLoading:n.playersLoading,ensurePlayers:n.ensurePlayers,deferralNote:n.standingsDeferralNote,scope:T,onScopeChange:e=>{u.playClick(),m(e)}})]}),i===`gallery`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`gallery`,children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Week `,n.selectedWeek,` graphics`]}),(0,B.jsx)(Id,{week:n.selectedWeek,initialSlideId:te,onSlideUrlChange:s,onDeckKindChange:f,league:n.league,matchups:n.matchupsByWeek.get(n.selectedWeek),players:n.players,ensurePlayers:n.ensurePlayers,isActive:i===`gallery`})]}),i===`recaps`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full space-y-8`,"data-workflow":`recaps`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:`Commissioner's recaps`}),(0,B.jsx)(ds,{week:n.selectedWeek,focusRecapId:c,onFocusHandled:()=>l(null)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Week `,n.selectedWeek,` matchup recaps`,n.isSelectedWeekLive?` (live scores)`:``]}),(0,B.jsx)(fu,{recaps:n.recaps,week:n.selectedWeek,hasScores:Qo(n.matchupsByWeek.get(n.selectedWeek)),isLive:n.isSelectedWeekLive,weekMatchups:n.matchupsByWeek.get(n.selectedWeek),playersLoading:n.playersLoading,league:n.league,nflState:n.nflState,teams:n.teams,players:n.players,matchupsByWeek:n.matchupsByWeek,onMatchupsUpdated:n.updateWeekMatchups,recapsTabActive:i===`recaps`})]})]}),i===`mulligans`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`mulligans`,children:[(0,B.jsx)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:`Mulligans`}),(0,B.jsx)(Ru,{rows:n.standings,selectedWeek:n.selectedWeek,statusThroughWeek:n.mulliganStatusThroughWeek,deferralNote:n.mulligansDeferralNote,weekMatchups:n.matchupsByWeek.get(n.selectedWeek),onNegativeMulliganOpen:()=>u.playBuzzer()})]}),i===`frankie`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`frankie`,children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Frankie Zone`,(0,B.jsxs)(`span`,{className:`ml-2 text-sm font-normal text-[var(--gwb-muted)]`,children:[`through Week `,n.standingsThroughWeek]})]}),(0,B.jsx)(nl,{teams:n.teams,matchupsByWeek:n.matchupsByWeek,selectedWeek:n.selectedWeek,completedThroughWeek:n.standingsThroughWeek,weekInProgress:n.isSelectedWeekLive,nflState:n.nflState,players:n.players,ensurePlayers:n.ensurePlayers,deferralNote:cu(n.selectedWeek,n.league,n.nflState,`Frankie Zone`),playoffWeekStart:n.league.settings.playoff_week_start??15,onOpenRecap:x,initialSlideId:ee,onSlideUrlChange:s})]}),i===`trades`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`trades`,children:[(0,B.jsx)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:`Trade log`}),(0,B.jsx)(Of,{trades:n.tradeLog,priorSeasonsIncluded:n.tradePriorSeasonsIncluded,priorSeasonsFailed:n.tradePriorSeasonsFailed,playersLoading:n.tradeHistoryLoading||n.playersLoading||!n.players})]}),i===`awards`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`awards`,children:[(0,B.jsx)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:`Weekly awards`}),(0,B.jsx)(Af,{weeks:n.weeklyAwards})]}),i===`managers`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`managers`,children:[(0,B.jsx)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:`Managers`}),(0,B.jsx)(`p`,{className:`mb-4 text-sm text-[var(--gwb-muted)]`,children:`Profiles, history, trades, and archived rosters — one stop for league lore.`}),(0,B.jsx)(Lp,{rosterId:h,onRosterChange:e=>{u.playClick(),g(e)},teams:n.teams,rosters:n.rosters,standings:n.standings,trades:n.tradeLog,players:n.players,statusThroughWeek:n.mulliganStatusThroughWeek,leagueSeasonSummaries:n.leagueSeasonSummaries,currentSeason:n.league.season,tradePriorSeasonsFailed:n.tradePriorSeasonsFailed,tradeHistoryLoading:n.tradeHistoryLoading})]}),i===`waiver`&&(0,B.jsxs)(`section`,{className:`gwb-workflow-panel min-w-0 w-full`,"data-workflow":`waiver`,children:[(0,B.jsxs)(`h2`,{className:`gwb-workflow-heading mb-3 text-lg font-semibold`,children:[`Waiver Wire Champion`,(0,B.jsxs)(`span`,{className:`ml-2 text-sm font-normal text-[var(--gwb-muted)]`,children:[`through Week `,n.standingsThroughWeek]})]}),(0,B.jsx)(Il,{board:n.waiverBoard,players:n.players,deferralNote:n.waiverDeferralNote,loadError:n.waiverLoadError})]}),(0,B.jsx)(rl,{})]})]})}(0,y.createRoot)(document.getElementById(`root`)).render((0,B.jsx)(v.StrictMode,{children:(0,B.jsx)(cm,{})}));
>>>>>>>> c42a1e8b (Fix GWB graphics: HADY slides, preview jerseys, Week 12 previews):gwb-fe006a16/assets/index-irkor_bB.js
