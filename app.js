"use strict";(()=>{var Hk=Object.create;var ju=Object.defineProperty;var Kk=Object.getOwnPropertyDescriptor;var jk=Object.getOwnPropertyNames;var Vk=Object.getPrototypeOf,qk=Object.prototype.hasOwnProperty;var ii=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(n){throw i=[n],n}};var ui=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}},Za=(e,t)=>{for(var i in t)ju(e,i,{get:t[i],enumerable:!0})},Gk=(e,t,i,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of jk(t))!qk.call(e,a)&&a!==i&&ju(e,a,{get:()=>t[a],enumerable:!(n=Kk(t,a))||n.enumerable});return e};var Ke=(e,t,i)=>(i=e!=null?Hk(Vk(e)):{},Gk(t||!e||!e.__esModule?ju(i,"default",{value:e,enumerable:!0}):i,e));var Fc=ui(Ye=>{"use strict";function Xu(e,t){var i=e.length;e.push(t);e:for(;0<i;){var n=i-1>>>1,a=e[n];if(0<er(a,t))e[n]=t,e[i]=a,i=n;else break e}}function si(e){return e.length===0?null:e[0]}function ir(e){if(e.length===0)return null;var t=e[0],i=e.pop();if(i!==t){e[0]=i;e:for(var n=0,a=e.length,l=a>>>1;n<l;){var r=2*(n+1)-1,u=e[r],s=r+1,o=e[s];if(0>er(u,i))s<a&&0>er(o,u)?(e[n]=o,e[s]=i,n=s):(e[n]=u,e[r]=i,n=r);else if(s<a&&0>er(o,i))e[n]=o,e[s]=i,n=s;else break e}}return t}function er(e,t){var i=e.sortIndex-t.sortIndex;return i!==0?i:e.id-t.id}Ye.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(jc=performance,Ye.unstable_now=function(){return jc.now()}):(Vu=Date,Vc=Vu.now(),Ye.unstable_now=function(){return Vu.now()-Vc});var jc,Vu,Vc,vi=[],Gi=[],Xk=1,Vt=null,mt=3,Zu=!1,$a=!1,Qa=!1,$u=!1,Xc=typeof setTimeout=="function"?setTimeout:null,Zc=typeof clearTimeout=="function"?clearTimeout:null,qc=typeof setImmediate<"u"?setImmediate:null;function tr(e){for(var t=si(Gi);t!==null;){if(t.callback===null)ir(Gi);else if(t.startTime<=e)ir(Gi),t.sortIndex=t.expirationTime,Xu(vi,t);else break;t=si(Gi)}}function Qu(e){if(Qa=!1,tr(e),!$a)if(si(vi)!==null)$a=!0,Wn||(Wn=!0,Fn());else{var t=si(Gi);t!==null&&Ju(Qu,t.startTime-e)}}var Wn=!1,Ja=-1,$c=5,Qc=-1;function Jc(){return $u?!0:!(Ye.unstable_now()-Qc<$c)}function qu(){if($u=!1,Wn){var e=Ye.unstable_now();Qc=e;var t=!0;try{e:{$a=!1,Qa&&(Qa=!1,Zc(Ja),Ja=-1),Zu=!0;var i=mt;try{t:{for(tr(e),Vt=si(vi);Vt!==null&&!(Vt.expirationTime>e&&Jc());){var n=Vt.callback;if(typeof n=="function"){Vt.callback=null,mt=Vt.priorityLevel;var a=n(Vt.expirationTime<=e);if(e=Ye.unstable_now(),typeof a=="function"){Vt.callback=a,tr(e),t=!0;break t}Vt===si(vi)&&ir(vi),tr(e)}else ir(vi);Vt=si(vi)}if(Vt!==null)t=!0;else{var l=si(Gi);l!==null&&Ju(Qu,l.startTime-e),t=!1}}break e}finally{Vt=null,mt=i,Zu=!1}t=void 0}}finally{t?Fn():Wn=!1}}}var Fn;typeof qc=="function"?Fn=function(){qc(qu)}:typeof MessageChannel<"u"?(Gu=new MessageChannel,Gc=Gu.port2,Gu.port1.onmessage=qu,Fn=function(){Gc.postMessage(null)}):Fn=function(){Xc(qu,0)};var Gu,Gc;function Ju(e,t){Ja=Xc(function(){e(Ye.unstable_now())},t)}Ye.unstable_IdlePriority=5;Ye.unstable_ImmediatePriority=1;Ye.unstable_LowPriority=4;Ye.unstable_NormalPriority=3;Ye.unstable_Profiling=null;Ye.unstable_UserBlockingPriority=2;Ye.unstable_cancelCallback=function(e){e.callback=null};Ye.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$c=0<e?Math.floor(1e3/e):5};Ye.unstable_getCurrentPriorityLevel=function(){return mt};Ye.unstable_next=function(e){switch(mt){case 1:case 2:case 3:var t=3;break;default:t=mt}var i=mt;mt=t;try{return e()}finally{mt=i}};Ye.unstable_requestPaint=function(){$u=!0};Ye.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var i=mt;mt=e;try{return t()}finally{mt=i}};Ye.unstable_scheduleCallback=function(e,t,i){var n=Ye.unstable_now();switch(typeof i=="object"&&i!==null?(i=i.delay,i=typeof i=="number"&&0<i?n+i:n):i=n,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=i+a,e={id:Xk++,callback:t,priorityLevel:e,startTime:i,expirationTime:a,sortIndex:-1},i>n?(e.sortIndex=i,Xu(Gi,e),si(vi)===null&&e===si(Gi)&&(Qa?(Zc(Ja),Ja=-1):Qa=!0,Ju(Qu,i-n))):(e.sortIndex=a,Xu(vi,e),$a||Zu||($a=!0,Wn||(Wn=!0,Fn()))),e};Ye.unstable_shouldYield=Jc;Ye.unstable_wrapCallback=function(e){var t=mt;return function(){var i=mt;mt=t;try{return e.apply(this,arguments)}finally{mt=i}}}});var Ic=ui((nb,Wc)=>{"use strict";Wc.exports=Fc()});var od=ui(I=>{"use strict";var Iu=Symbol.for("react.transitional.element"),Zk=Symbol.for("react.portal"),$k=Symbol.for("react.fragment"),Qk=Symbol.for("react.strict_mode"),Jk=Symbol.for("react.profiler"),Fk=Symbol.for("react.consumer"),Wk=Symbol.for("react.context"),Ik=Symbol.for("react.forward_ref"),Pk=Symbol.for("react.suspense"),ey=Symbol.for("react.memo"),nd=Symbol.for("react.lazy"),ty=Symbol.for("react.activity"),Pc=Symbol.iterator;function iy(e){return e===null||typeof e!="object"?null:(e=Pc&&e[Pc]||e["@@iterator"],typeof e=="function"?e:null)}var ad={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ld=Object.assign,rd={};function Pn(e,t,i){this.props=e,this.context=t,this.refs=rd,this.updater=i||ad}Pn.prototype.isReactComponent={};Pn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Pn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ud(){}ud.prototype=Pn.prototype;function Pu(e,t,i){this.props=e,this.context=t,this.refs=rd,this.updater=i||ad}var es=Pu.prototype=new ud;es.constructor=Pu;ld(es,Pn.prototype);es.isPureReactComponent=!0;var ed=Array.isArray;function Wu(){}var Le={H:null,A:null,T:null,S:null},sd=Object.prototype.hasOwnProperty;function ts(e,t,i){var n=i.ref;return{$$typeof:Iu,type:e,key:t,ref:n!==void 0?n:null,props:i}}function ny(e,t){return ts(e.type,t,e.props)}function is(e){return typeof e=="object"&&e!==null&&e.$$typeof===Iu}function ay(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(i){return t[i]})}var td=/\/+/g;function Fu(e,t){return typeof e=="object"&&e!==null&&e.key!=null?ay(""+e.key):t.toString(36)}function ly(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Wu,Wu):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function In(e,t,i,n,a){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(l){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Iu:case Zk:r=!0;break;case nd:return r=e._init,In(r(e._payload),t,i,n,a)}}if(r)return a=a(e),r=n===""?"."+Fu(e,0):n,ed(a)?(i="",r!=null&&(i=r.replace(td,"$&/")+"/"),In(a,t,i,"",function(o){return o})):a!=null&&(is(a)&&(a=ny(a,i+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(td,"$&/")+"/")+r)),t.push(a)),1;r=0;var u=n===""?".":n+":";if(ed(e))for(var s=0;s<e.length;s++)n=e[s],l=u+Fu(n,s),r+=In(n,t,i,l,a);else if(s=iy(e),typeof s=="function")for(e=s.call(e),s=0;!(n=e.next()).done;)n=n.value,l=u+Fu(n,s++),r+=In(n,t,i,l,a);else if(l==="object"){if(typeof e.then=="function")return In(ly(e),t,i,n,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function nr(e,t,i){if(e==null)return e;var n=[],a=0;return In(e,n,"","",function(l){return t.call(i,l,a++)}),n}function ry(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i)},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var id=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},uy={map:nr,forEach:function(e,t,i){nr(e,function(){t.apply(this,arguments)},i)},count:function(e){var t=0;return nr(e,function(){t++}),t},toArray:function(e){return nr(e,function(t){return t})||[]},only:function(e){if(!is(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};I.Activity=ty;I.Children=uy;I.Component=Pn;I.Fragment=$k;I.Profiler=Jk;I.PureComponent=Pu;I.StrictMode=Qk;I.Suspense=Pk;I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Le;I.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Le.H.useMemoCache(e)}};I.cache=function(e){return function(){return e.apply(null,arguments)}};I.cacheSignal=function(){return null};I.cloneElement=function(e,t,i){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=ld({},e.props),a=e.key;if(t!=null)for(l in t.key!==void 0&&(a=""+t.key),t)!sd.call(t,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&t.ref===void 0||(n[l]=t[l]);var l=arguments.length-2;if(l===1)n.children=i;else if(1<l){for(var r=Array(l),u=0;u<l;u++)r[u]=arguments[u+2];n.children=r}return ts(e.type,a,n)};I.createContext=function(e){return e={$$typeof:Wk,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Fk,_context:e},e};I.createElement=function(e,t,i){var n,a={},l=null;if(t!=null)for(n in t.key!==void 0&&(l=""+t.key),t)sd.call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(a[n]=t[n]);var r=arguments.length-2;if(r===1)a.children=i;else if(1<r){for(var u=Array(r),s=0;s<r;s++)u[s]=arguments[s+2];a.children=u}if(e&&e.defaultProps)for(n in r=e.defaultProps,r)a[n]===void 0&&(a[n]=r[n]);return ts(e,l,a)};I.createRef=function(){return{current:null}};I.forwardRef=function(e){return{$$typeof:Ik,render:e}};I.isValidElement=is;I.lazy=function(e){return{$$typeof:nd,_payload:{_status:-1,_result:e},_init:ry}};I.memo=function(e,t){return{$$typeof:ey,type:e,compare:t===void 0?null:t}};I.startTransition=function(e){var t=Le.T,i={};Le.T=i;try{var n=e(),a=Le.S;a!==null&&a(i,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Wu,id)}catch(l){id(l)}finally{t!==null&&i.types!==null&&(t.types=i.types),Le.T=t}};I.unstable_useCacheRefresh=function(){return Le.H.useCacheRefresh()};I.use=function(e){return Le.H.use(e)};I.useActionState=function(e,t,i){return Le.H.useActionState(e,t,i)};I.useCallback=function(e,t){return Le.H.useCallback(e,t)};I.useContext=function(e){return Le.H.useContext(e)};I.useDebugValue=function(){};I.useDeferredValue=function(e,t){return Le.H.useDeferredValue(e,t)};I.useEffect=function(e,t){return Le.H.useEffect(e,t)};I.useEffectEvent=function(e){return Le.H.useEffectEvent(e)};I.useId=function(){return Le.H.useId()};I.useImperativeHandle=function(e,t,i){return Le.H.useImperativeHandle(e,t,i)};I.useInsertionEffect=function(e,t){return Le.H.useInsertionEffect(e,t)};I.useLayoutEffect=function(e,t){return Le.H.useLayoutEffect(e,t)};I.useMemo=function(e,t){return Le.H.useMemo(e,t)};I.useOptimistic=function(e,t){return Le.H.useOptimistic(e,t)};I.useReducer=function(e,t,i){return Le.H.useReducer(e,t,i)};I.useRef=function(e){return Le.H.useRef(e)};I.useState=function(e){return Le.H.useState(e)};I.useSyncExternalStore=function(e,t,i){return Le.H.useSyncExternalStore(e,t,i)};I.useTransition=function(){return Le.H.useTransition()};I.version="19.2.8"});var xi=ui((lb,cd)=>{"use strict";cd.exports=od()});var fd=ui(yt=>{"use strict";var sy=xi();function dd(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Xi(){}var kt={d:{f:Xi,r:function(){throw Error(dd(522))},D:Xi,C:Xi,L:Xi,m:Xi,X:Xi,S:Xi,M:Xi},p:0,findDOMNode:null},oy=Symbol.for("react.portal");function cy(e,t,i){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:oy,key:n==null?null:""+n,children:e,containerInfo:t,implementation:i}}var Fa=sy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ar(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}yt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=kt;yt.createPortal=function(e,t){var i=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(dd(299));return cy(e,t,null,i)};yt.flushSync=function(e){var t=Fa.T,i=kt.p;try{if(Fa.T=null,kt.p=2,e)return e()}finally{Fa.T=t,kt.p=i,kt.d.f()}};yt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,kt.d.C(e,t))};yt.prefetchDNS=function(e){typeof e=="string"&&kt.d.D(e)};yt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var i=t.as,n=ar(i,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,l=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;i==="style"?kt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:n,integrity:a,fetchPriority:l}):i==="script"&&kt.d.X(e,{crossOrigin:n,integrity:a,fetchPriority:l,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};yt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var i=ar(t.as,t.crossOrigin);kt.d.M(e,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&kt.d.M(e)};yt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var i=t.as,n=ar(i,t.crossOrigin);kt.d.L(e,i,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};yt.preloadModule=function(e,t){if(typeof e=="string")if(t){var i=ar(t.as,t.crossOrigin);kt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else kt.d.m(e)};yt.requestFormReset=function(e){kt.d.r(e)};yt.unstable_batchedUpdates=function(e,t){return e(t)};yt.useFormState=function(e,t,i){return Fa.H.useFormState(e,t,i)};yt.useFormStatus=function(){return Fa.H.useHostTransitionStatus()};yt.version="19.2.8"});var gd=ui((ub,pd)=>{"use strict";function md(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(md)}catch(e){console.error(e)}}md(),pd.exports=fd()});var Ng=ui(Mu=>{"use strict";var Ie=Ic(),Vf=xi(),dy=gd();function E(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function qf(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function _l(e){var t=e,i=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(i=t.return),e=t.return;while(e)}return t.tag===3?i:null}function Gf(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Xf(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function kd(e){if(_l(e)!==e)throw Error(E(188))}function fy(e){var t=e.alternate;if(!t){if(t=_l(e),t===null)throw Error(E(188));return t!==e?null:e}for(var i=e,n=t;;){var a=i.return;if(a===null)break;var l=a.alternate;if(l===null){if(n=a.return,n!==null){i=n;continue}break}if(a.child===l.child){for(l=a.child;l;){if(l===i)return kd(a),e;if(l===n)return kd(a),t;l=l.sibling}throw Error(E(188))}if(i.return!==n.return)i=a,n=l;else{for(var r=!1,u=a.child;u;){if(u===i){r=!0,i=a,n=l;break}if(u===n){r=!0,n=a,i=l;break}u=u.sibling}if(!r){for(u=l.child;u;){if(u===i){r=!0,i=l,n=a;break}if(u===n){r=!0,n=l,i=a;break}u=u.sibling}if(!r)throw Error(E(189))}}if(i.alternate!==n)throw Error(E(190))}if(i.tag!==3)throw Error(E(188));return i.stateNode.current===i?e:t}function Zf(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Zf(e),t!==null)return t;e=e.sibling}return null}var Re=Object.assign,my=Symbol.for("react.element"),lr=Symbol.for("react.transitional.element"),al=Symbol.for("react.portal"),la=Symbol.for("react.fragment"),$f=Symbol.for("react.strict_mode"),_s=Symbol.for("react.profiler"),Qf=Symbol.for("react.consumer"),Mi=Symbol.for("react.context"),Oo=Symbol.for("react.forward_ref"),Ys=Symbol.for("react.suspense"),Us=Symbol.for("react.suspense_list"),Co=Symbol.for("react.memo"),Zi=Symbol.for("react.lazy"),Hs=Symbol.for("react.activity"),py=Symbol.for("react.memo_cache_sentinel"),yd=Symbol.iterator;function Wa(e){return e===null||typeof e!="object"?null:(e=yd&&e[yd]||e["@@iterator"],typeof e=="function"?e:null)}var gy=Symbol.for("react.client.reference");function Ks(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===gy?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case la:return"Fragment";case _s:return"Profiler";case $f:return"StrictMode";case Ys:return"Suspense";case Us:return"SuspenseList";case Hs:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case al:return"Portal";case Mi:return e.displayName||"Context";case Qf:return(e._context.displayName||"Context")+".Consumer";case Oo:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Co:return t=e.displayName||null,t!==null?t:Ks(e.type)||"Memo";case Zi:t=e._payload,e=e._init;try{return Ks(e(t))}catch{}}return null}var ll=Array.isArray,Z=Vf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ye=dy.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wn={pending:!1,data:null,method:null,action:null},js=[],ra=-1;function mi(e){return{current:e}}function it(e){0>ra||(e.current=js[ra],js[ra]=null,ra--)}function Me(e,t){ra++,js[ra]=e.current,e.current=t}var fi=mi(null),Sl=mi(null),an=mi(null),Ur=mi(null);function Hr(e,t){switch(Me(an,t),Me(Sl,e),Me(fi,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?zf(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=zf(t),e=pg(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}it(fi),Me(fi,e)}function Ea(){it(fi),it(Sl),it(an)}function Vs(e){e.memoizedState!==null&&Me(Ur,e);var t=fi.current,i=pg(t,e.type);t!==i&&(Me(Sl,e),Me(fi,i))}function Kr(e){Sl.current===e&&(it(fi),it(Sl)),Ur.current===e&&(it(Ur),Cl._currentValue=wn)}var ns,hd;function An(e){if(ns===void 0)try{throw Error()}catch(i){var t=i.stack.trim().match(/\n( *(at )?)/);ns=t&&t[1]||"",hd=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ns+e+hd}var as=!1;function ls(e,t){if(!e||as)return"";as=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var y=function(){throw Error()};if(Object.defineProperty(y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(y,[])}catch(k){var g=k}Reflect.construct(e,[],y)}else{try{y.call()}catch(k){g=k}e.call(y.prototype)}}else{try{throw Error()}catch(k){g=k}(y=e())&&typeof y.catch=="function"&&y.catch(function(){})}}catch(k){if(k&&g&&typeof k.stack=="string")return[k.stack,g.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=n.DetermineComponentFrameRoot(),r=l[0],u=l[1];if(r&&u){var s=r.split(`
`),o=u.split(`
`);for(a=n=0;n<s.length&&!s[n].includes("DetermineComponentFrameRoot");)n++;for(;a<o.length&&!o[a].includes("DetermineComponentFrameRoot");)a++;if(n===s.length||a===o.length)for(n=s.length-1,a=o.length-1;1<=n&&0<=a&&s[n]!==o[a];)a--;for(;1<=n&&0<=a;n--,a--)if(s[n]!==o[a]){if(n!==1||a!==1)do if(n--,a--,0>a||s[n]!==o[a]){var d=`
`+s[n].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=n&&0<=a);break}}}finally{as=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?An(i):""}function ky(e,t){switch(e.tag){case 26:case 27:case 5:return An(e.type);case 16:return An("Lazy");case 13:return e.child!==t&&t!==null?An("Suspense Fallback"):An("Suspense");case 19:return An("SuspenseList");case 0:case 15:return ls(e.type,!1);case 11:return ls(e.type.render,!1);case 1:return ls(e.type,!0);case 31:return An("Activity");default:return""}}function bd(e){try{var t="",i=null;do t+=ky(e,i),i=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var qs=Object.prototype.hasOwnProperty,Ro=Ie.unstable_scheduleCallback,rs=Ie.unstable_cancelCallback,yy=Ie.unstable_shouldYield,hy=Ie.unstable_requestPaint,Lt=Ie.unstable_now,by=Ie.unstable_getCurrentPriorityLevel,Jf=Ie.unstable_ImmediatePriority,Ff=Ie.unstable_UserBlockingPriority,jr=Ie.unstable_NormalPriority,vy=Ie.unstable_LowPriority,Wf=Ie.unstable_IdlePriority,xy=Ie.log,Sy=Ie.unstable_setDisableYieldValue,Yl=null,Ot=null;function Ii(e){if(typeof xy=="function"&&Sy(e),Ot&&typeof Ot.setStrictMode=="function")try{Ot.setStrictMode(Yl,e)}catch{}}var Ct=Math.clz32?Math.clz32:zy,Dy=Math.log,Ey=Math.LN2;function zy(e){return e>>>=0,e===0?32:31-(Dy(e)/Ey|0)|0}var rr=256,ur=262144,sr=4194304;function Tn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function mu(e,t,i){var n=e.pendingLanes;if(n===0)return 0;var a=0,l=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var u=n&134217727;return u!==0?(n=u&~l,n!==0?a=Tn(n):(r&=u,r!==0?a=Tn(r):i||(i=u&~e,i!==0&&(a=Tn(i))))):(u=n&~l,u!==0?a=Tn(u):r!==0?a=Tn(r):i||(i=n&~e,i!==0&&(a=Tn(i)))),a===0?0:t!==0&&t!==a&&(t&l)===0&&(l=a&-a,i=t&-t,l>=i||l===32&&(i&4194048)!==0)?t:a}function Ul(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Ay(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function If(){var e=sr;return sr<<=1,(sr&62914560)===0&&(sr=4194304),e}function us(e){for(var t=[],i=0;31>i;i++)t.push(e);return t}function Hl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ty(e,t,i,n,a,l){var r=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var u=e.entanglements,s=e.expirationTimes,o=e.hiddenUpdates;for(i=r&~i;0<i;){var d=31-Ct(i),y=1<<d;u[d]=0,s[d]=-1;var g=o[d];if(g!==null)for(o[d]=null,d=0;d<g.length;d++){var k=g[d];k!==null&&(k.lane&=-536870913)}i&=~y}n!==0&&Pf(e,n,0),l!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=l&~(r&~t))}function Pf(e,t,i){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-Ct(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|i&261930}function em(e,t){var i=e.entangledLanes|=t;for(e=e.entanglements;i;){var n=31-Ct(i),a=1<<n;a&t|e[n]&t&&(e[n]|=t),i&=~a}}function tm(e,t){var i=t&-t;return i=(i&42)!==0?1:Bo(i),(i&(e.suspendedLanes|t))!==0?0:i}function Bo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function _o(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function im(){var e=ye.p;return e!==0?e:(e=window.event,e===void 0?32:zg(e.type))}function vd(e,t){var i=ye.p;try{return ye.p=e,t()}finally{ye.p=i}}var yn=Math.random().toString(36).slice(2),rt="__reactFiber$"+yn,Et="__reactProps$"+yn,Ba="__reactContainer$"+yn,Gs="__reactEvents$"+yn,Ny="__reactListeners$"+yn,My="__reactHandles$"+yn,xd="__reactResources$"+yn,Kl="__reactMarker$"+yn;function Yo(e){delete e[rt],delete e[Et],delete e[Gs],delete e[Ny],delete e[My]}function ua(e){var t=e[rt];if(t)return t;for(var i=e.parentNode;i;){if(t=i[Ba]||i[rt]){if(i=t.alternate,t.child!==null||i!==null&&i.child!==null)for(e=wf(e);e!==null;){if(i=e[rt])return i;e=wf(e)}return t}e=i,i=e.parentNode}return null}function _a(e){if(e=e[rt]||e[Ba]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function rl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(E(33))}function ya(e){var t=e[xd];return t||(t=e[xd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function tt(e){e[Kl]=!0}var nm=new Set,am={};function Kn(e,t){za(e,t),za(e+"Capture",t)}function za(e,t){for(am[e]=t,e=0;e<t.length;e++)nm.add(t[e])}var wy=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Sd={},Dd={};function Ly(e){return qs.call(Dd,e)?!0:qs.call(Sd,e)?!1:wy.test(e)?Dd[e]=!0:(Sd[e]=!0,!1)}function Dr(e,t,i){if(Ly(t))if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+i)}}function or(e,t,i){if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+i)}}function Si(e,t,i,n){if(n===null)e.removeAttribute(i);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(t,i,""+n)}}function Gt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function lm(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Oy(e,t,i){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(r){i=""+r,l.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(r){i=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Xs(e){if(!e._valueTracker){var t=lm(e)?"checked":"value";e._valueTracker=Oy(e,t,""+e[t])}}function rm(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var i=t.getValue(),n="";return e&&(n=lm(e)?e.checked?"true":"false":e.value),e=n,e!==i?(t.setValue(e),!0):!1}function Vr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Cy=/[\n"\\]/g;function $t(e){return e.replace(Cy,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Zs(e,t,i,n,a,l,r,u){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Gt(t)):e.value!==""+Gt(t)&&(e.value=""+Gt(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?$s(e,r,Gt(t)):i!=null?$s(e,r,Gt(i)):n!=null&&e.removeAttribute("value"),a==null&&l!=null&&(e.defaultChecked=!!l),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.name=""+Gt(u):e.removeAttribute("name")}function um(e,t,i,n,a,l,r,u){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||i!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){Xs(e);return}i=i!=null?""+Gt(i):"",t=t!=null?""+Gt(t):i,u||t===e.value||(e.value=t),e.defaultValue=t}n=n??a,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=u?e.checked:!!n,e.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Xs(e)}function $s(e,t,i){t==="number"&&Vr(e.ownerDocument)===e||e.defaultValue===""+i||(e.defaultValue=""+i)}function ha(e,t,i,n){if(e=e.options,t){t={};for(var a=0;a<i.length;a++)t["$"+i[a]]=!0;for(i=0;i<e.length;i++)a=t.hasOwnProperty("$"+e[i].value),e[i].selected!==a&&(e[i].selected=a),a&&n&&(e[i].defaultSelected=!0)}else{for(i=""+Gt(i),t=null,a=0;a<e.length;a++){if(e[a].value===i){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function sm(e,t,i){if(t!=null&&(t=""+Gt(t),t!==e.value&&(e.value=t),i==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=i!=null?""+Gt(i):""}function om(e,t,i,n){if(t==null){if(n!=null){if(i!=null)throw Error(E(92));if(ll(n)){if(1<n.length)throw Error(E(93));n=n[0]}i=n}i==null&&(i=""),t=i}i=Gt(t),e.defaultValue=i,n=e.textContent,n===i&&n!==""&&n!==null&&(e.value=n),Xs(e)}function Aa(e,t){if(t){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=t;return}}e.textContent=t}var Ry=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ed(e,t,i){var n=t.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,i):typeof i!="number"||i===0||Ry.has(t)?t==="float"?e.cssFloat=i:e[t]=(""+i).trim():e[t]=i+"px"}function cm(e,t,i){if(t!=null&&typeof t!="object")throw Error(E(62));if(e=e.style,i!=null){for(var n in i)!i.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var a in t)n=t[a],t.hasOwnProperty(a)&&i[a]!==n&&Ed(e,a,n)}else for(var l in t)t.hasOwnProperty(l)&&Ed(e,l,t[l])}function Uo(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var By=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),_y=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Er(e){return _y.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function wi(){}var Qs=null;function Ho(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var sa=null,ba=null;function zd(e){var t=_a(e);if(t&&(e=t.stateNode)){var i=e[Et]||null;e:switch(e=t.stateNode,t.type){case"input":if(Zs(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),t=i.name,i.type==="radio"&&t!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+$t(""+t)+'"][type="radio"]'),t=0;t<i.length;t++){var n=i[t];if(n!==e&&n.form===e.form){var a=n[Et]||null;if(!a)throw Error(E(90));Zs(n,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<i.length;t++)n=i[t],n.form===e.form&&rm(n)}break e;case"textarea":sm(e,i.value,i.defaultValue);break e;case"select":t=i.value,t!=null&&ha(e,!!i.multiple,t,!1)}}}var ss=!1;function dm(e,t,i){if(ss)return e(t,i);ss=!0;try{var n=e(t);return n}finally{if(ss=!1,(sa!==null||ba!==null)&&(zu(),sa&&(t=sa,e=ba,ba=sa=null,zd(t),e)))for(t=0;t<e.length;t++)zd(e[t])}}function Dl(e,t){var i=e.stateNode;if(i===null)return null;var n=i[Et]||null;if(n===null)return null;i=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(E(231,t,typeof i));return i}var Bi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Js=!1;if(Bi)try{ea={},Object.defineProperty(ea,"passive",{get:function(){Js=!0}}),window.addEventListener("test",ea,ea),window.removeEventListener("test",ea,ea)}catch{Js=!1}var ea,Pi=null,Ko=null,zr=null;function fm(){if(zr)return zr;var e,t=Ko,i=t.length,n,a="value"in Pi?Pi.value:Pi.textContent,l=a.length;for(e=0;e<i&&t[e]===a[e];e++);var r=i-e;for(n=1;n<=r&&t[i-n]===a[l-n];n++);return zr=a.slice(e,1<n?1-n:void 0)}function Ar(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function cr(){return!0}function Ad(){return!1}function zt(e){function t(i,n,a,l,r){this._reactName=i,this._targetInst=a,this.type=n,this.nativeEvent=l,this.target=r,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(i=e[u],this[u]=i?i(l):l[u]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?cr:Ad,this.isPropagationStopped=Ad,this}return Re(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=cr)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=cr)},persist:function(){},isPersistent:cr}),t}var jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pu=zt(jn),jl=Re({},jn,{view:0,detail:0}),Yy=zt(jl),os,cs,Ia,gu=Re({},jl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ia&&(Ia&&e.type==="mousemove"?(os=e.screenX-Ia.screenX,cs=e.screenY-Ia.screenY):cs=os=0,Ia=e),os)},movementY:function(e){return"movementY"in e?e.movementY:cs}}),Td=zt(gu),Uy=Re({},gu,{dataTransfer:0}),Hy=zt(Uy),Ky=Re({},jl,{relatedTarget:0}),ds=zt(Ky),jy=Re({},jn,{animationName:0,elapsedTime:0,pseudoElement:0}),Vy=zt(jy),qy=Re({},jn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Gy=zt(qy),Xy=Re({},jn,{data:0}),Nd=zt(Xy),Zy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$y={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Qy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Jy(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Qy[e])?!!t[e]:!1}function jo(){return Jy}var Fy=Re({},jl,{key:function(e){if(e.key){var t=Zy[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ar(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?$y[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jo,charCode:function(e){return e.type==="keypress"?Ar(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ar(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Wy=zt(Fy),Iy=Re({},gu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Md=zt(Iy),Py=Re({},jl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jo}),eh=zt(Py),th=Re({},jn,{propertyName:0,elapsedTime:0,pseudoElement:0}),ih=zt(th),nh=Re({},gu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ah=zt(nh),lh=Re({},jn,{newState:0,oldState:0}),rh=zt(lh),uh=[9,13,27,32],Vo=Bi&&"CompositionEvent"in window,ol=null;Bi&&"documentMode"in document&&(ol=document.documentMode);var sh=Bi&&"TextEvent"in window&&!ol,mm=Bi&&(!Vo||ol&&8<ol&&11>=ol),wd=" ",Ld=!1;function pm(e,t){switch(e){case"keyup":return uh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function gm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var oa=!1;function oh(e,t){switch(e){case"compositionend":return gm(t);case"keypress":return t.which!==32?null:(Ld=!0,wd);case"textInput":return e=t.data,e===wd&&Ld?null:e;default:return null}}function ch(e,t){if(oa)return e==="compositionend"||!Vo&&pm(e,t)?(e=fm(),zr=Ko=Pi=null,oa=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return mm&&t.locale!=="ko"?null:t.data;default:return null}}var dh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Od(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!dh[e.type]:t==="textarea"}function km(e,t,i,n){sa?ba?ba.push(n):ba=[n]:sa=n,t=ru(t,"onChange"),0<t.length&&(i=new pu("onChange","change",null,i,n),e.push({event:i,listeners:t}))}var cl=null,El=null;function fh(e){dg(e,0)}function ku(e){var t=rl(e);if(rm(t))return e}function Cd(e,t){if(e==="change")return t}var ym=!1;Bi&&(Bi?(fr="oninput"in document,fr||(fs=document.createElement("div"),fs.setAttribute("oninput","return;"),fr=typeof fs.oninput=="function"),dr=fr):dr=!1,ym=dr&&(!document.documentMode||9<document.documentMode));var dr,fr,fs;function Rd(){cl&&(cl.detachEvent("onpropertychange",hm),El=cl=null)}function hm(e){if(e.propertyName==="value"&&ku(El)){var t=[];km(t,El,e,Ho(e)),dm(fh,t)}}function mh(e,t,i){e==="focusin"?(Rd(),cl=t,El=i,cl.attachEvent("onpropertychange",hm)):e==="focusout"&&Rd()}function ph(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ku(El)}function gh(e,t){if(e==="click")return ku(t)}function kh(e,t){if(e==="input"||e==="change")return ku(t)}function yh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Bt=typeof Object.is=="function"?Object.is:yh;function zl(e,t){if(Bt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var i=Object.keys(e),n=Object.keys(t);if(i.length!==n.length)return!1;for(n=0;n<i.length;n++){var a=i[n];if(!qs.call(t,a)||!Bt(e[a],t[a]))return!1}return!0}function Bd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function _d(e,t){var i=Bd(e);e=0;for(var n;i;){if(i.nodeType===3){if(n=e+i.textContent.length,e<=t&&n>=t)return{node:i,offset:t-e};e=n}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=Bd(i)}}function bm(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?bm(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function vm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Vr(e.document);t instanceof e.HTMLIFrameElement;){try{var i=typeof t.contentWindow.location.href=="string"}catch{i=!1}if(i)e=t.contentWindow;else break;t=Vr(e.document)}return t}function qo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var hh=Bi&&"documentMode"in document&&11>=document.documentMode,ca=null,Fs=null,dl=null,Ws=!1;function Yd(e,t,i){var n=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Ws||ca==null||ca!==Vr(n)||(n=ca,"selectionStart"in n&&qo(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),dl&&zl(dl,n)||(dl=n,n=ru(Fs,"onSelect"),0<n.length&&(t=new pu("onSelect","select",null,t,i),e.push({event:t,listeners:n}),t.target=ca)))}function zn(e,t){var i={};return i[e.toLowerCase()]=t.toLowerCase(),i["Webkit"+e]="webkit"+t,i["Moz"+e]="moz"+t,i}var da={animationend:zn("Animation","AnimationEnd"),animationiteration:zn("Animation","AnimationIteration"),animationstart:zn("Animation","AnimationStart"),transitionrun:zn("Transition","TransitionRun"),transitionstart:zn("Transition","TransitionStart"),transitioncancel:zn("Transition","TransitionCancel"),transitionend:zn("Transition","TransitionEnd")},ms={},xm={};Bi&&(xm=document.createElement("div").style,"AnimationEvent"in window||(delete da.animationend.animation,delete da.animationiteration.animation,delete da.animationstart.animation),"TransitionEvent"in window||delete da.transitionend.transition);function Vn(e){if(ms[e])return ms[e];if(!da[e])return e;var t=da[e],i;for(i in t)if(t.hasOwnProperty(i)&&i in xm)return ms[e]=t[i];return e}var Sm=Vn("animationend"),Dm=Vn("animationiteration"),Em=Vn("animationstart"),bh=Vn("transitionrun"),vh=Vn("transitionstart"),xh=Vn("transitioncancel"),zm=Vn("transitionend"),Am=new Map,Is="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Is.push("scrollEnd");function li(e,t){Am.set(e,t),Kn(t,[e])}var qr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},qt=[],fa=0,Go=0;function yu(){for(var e=fa,t=Go=fa=0;t<e;){var i=qt[t];qt[t++]=null;var n=qt[t];qt[t++]=null;var a=qt[t];qt[t++]=null;var l=qt[t];if(qt[t++]=null,n!==null&&a!==null){var r=n.pending;r===null?a.next=a:(a.next=r.next,r.next=a),n.pending=a}l!==0&&Tm(i,a,l)}}function hu(e,t,i,n){qt[fa++]=e,qt[fa++]=t,qt[fa++]=i,qt[fa++]=n,Go|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Xo(e,t,i,n){return hu(e,t,i,n),Gr(e)}function qn(e,t){return hu(e,null,null,t),Gr(e)}function Tm(e,t,i){e.lanes|=i;var n=e.alternate;n!==null&&(n.lanes|=i);for(var a=!1,l=e.return;l!==null;)l.childLanes|=i,n=l.alternate,n!==null&&(n.childLanes|=i),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(a=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,a&&t!==null&&(a=31-Ct(i),e=l.hiddenUpdates,n=e[a],n===null?e[a]=[t]:n.push(t),t.lane=i|536870912),l):null}function Gr(e){if(50<vl)throw vl=0,vo=null,Error(E(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ma={};function Sh(e,t,i,n){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mt(e,t,i,n){return new Sh(e,t,i,n)}function Zo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Oi(e,t){var i=e.alternate;return i===null?(i=Mt(e.tag,t,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=t,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&65011712,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,t=e.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function Nm(e,t){e.flags&=65011714;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,t=i.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Tr(e,t,i,n,a,l){var r=0;if(n=e,typeof e=="function")Zo(e)&&(r=1);else if(typeof e=="string")r=z0(e,i,fi.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Hs:return e=Mt(31,i,t,a),e.elementType=Hs,e.lanes=l,e;case la:return Ln(i.children,a,l,t);case $f:r=8,a|=24;break;case _s:return e=Mt(12,i,t,a|2),e.elementType=_s,e.lanes=l,e;case Ys:return e=Mt(13,i,t,a),e.elementType=Ys,e.lanes=l,e;case Us:return e=Mt(19,i,t,a),e.elementType=Us,e.lanes=l,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Mi:r=10;break e;case Qf:r=9;break e;case Oo:r=11;break e;case Co:r=14;break e;case Zi:r=16,n=null;break e}r=29,i=Error(E(130,e===null?"null":typeof e,"")),n=null}return t=Mt(r,i,t,a),t.elementType=e,t.type=n,t.lanes=l,t}function Ln(e,t,i,n){return e=Mt(7,e,n,t),e.lanes=i,e}function ps(e,t,i){return e=Mt(6,e,null,t),e.lanes=i,e}function Mm(e){var t=Mt(18,null,null,0);return t.stateNode=e,t}function gs(e,t,i){return t=Mt(4,e.children!==null?e.children:[],e.key,t),t.lanes=i,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ud=new WeakMap;function Qt(e,t){if(typeof e=="object"&&e!==null){var i=Ud.get(e);return i!==void 0?i:(t={value:e,source:t,stack:bd(t)},Ud.set(e,t),t)}return{value:e,source:t,stack:bd(t)}}var pa=[],ga=0,Xr=null,Al=0,Xt=[],Zt=0,mn=null,oi=1,ci="";function Ti(e,t){pa[ga++]=Al,pa[ga++]=Xr,Xr=e,Al=t}function wm(e,t,i){Xt[Zt++]=oi,Xt[Zt++]=ci,Xt[Zt++]=mn,mn=e;var n=oi;e=ci;var a=32-Ct(n)-1;n&=~(1<<a),i+=1;var l=32-Ct(t)+a;if(30<l){var r=a-a%5;l=(n&(1<<r)-1).toString(32),n>>=r,a-=r,oi=1<<32-Ct(t)+a|i<<a|n,ci=l+e}else oi=1<<l|i<<a|n,ci=e}function $o(e){e.return!==null&&(Ti(e,1),wm(e,1,0))}function Qo(e){for(;e===Xr;)Xr=pa[--ga],pa[ga]=null,Al=pa[--ga],pa[ga]=null;for(;e===mn;)mn=Xt[--Zt],Xt[Zt]=null,ci=Xt[--Zt],Xt[Zt]=null,oi=Xt[--Zt],Xt[Zt]=null}function Lm(e,t){Xt[Zt++]=oi,Xt[Zt++]=ci,Xt[Zt++]=mn,oi=t.id,ci=t.overflow,mn=e}var ut=null,Ce=null,de=!1,ln=null,Jt=!1,Ps=Error(E(519));function pn(e){var t=Error(E(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Tl(Qt(t,e)),Ps}function Hd(e){var t=e.stateNode,i=e.type,n=e.memoizedProps;switch(t[rt]=e,t[Et]=n,i){case"dialog":ae("cancel",t),ae("close",t);break;case"iframe":case"object":case"embed":ae("load",t);break;case"video":case"audio":for(i=0;i<Ll.length;i++)ae(Ll[i],t);break;case"source":ae("error",t);break;case"img":case"image":case"link":ae("error",t),ae("load",t);break;case"details":ae("toggle",t);break;case"input":ae("invalid",t),um(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":ae("invalid",t);break;case"textarea":ae("invalid",t),om(t,n.value,n.defaultValue,n.children)}i=n.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||t.textContent===""+i||n.suppressHydrationWarning===!0||mg(t.textContent,i)?(n.popover!=null&&(ae("beforetoggle",t),ae("toggle",t)),n.onScroll!=null&&ae("scroll",t),n.onScrollEnd!=null&&ae("scrollend",t),n.onClick!=null&&(t.onclick=wi),t=!0):t=!1,t||pn(e,!0)}function Kd(e){for(ut=e.return;ut;)switch(ut.tag){case 5:case 31:case 13:Jt=!1;return;case 27:case 3:Jt=!0;return;default:ut=ut.return}}function ta(e){if(e!==ut)return!1;if(!de)return Kd(e),de=!0,!1;var t=e.tag,i;if((i=t!==3&&t!==27)&&((i=t===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||zo(e.type,e.memoizedProps)),i=!i),i&&Ce&&pn(e),Kd(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));Ce=Mf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));Ce=Mf(e)}else t===27?(t=Ce,hn(e.type)?(e=Mo,Mo=null,Ce=e):Ce=t):Ce=ut?Wt(e.stateNode.nextSibling):null;return!0}function Bn(){Ce=ut=null,de=!1}function ks(){var e=ln;return e!==null&&(St===null?St=e:St.push.apply(St,e),ln=null),e}function Tl(e){ln===null?ln=[e]:ln.push(e)}var eo=mi(null),Gn=null,Li=null;function Qi(e,t,i){Me(eo,t._currentValue),t._currentValue=i}function Ci(e){e._currentValue=eo.current,it(eo)}function to(e,t,i){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===i)break;e=e.return}}function io(e,t,i,n){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var l=a.dependencies;if(l!==null){var r=a.child;l=l.firstContext;e:for(;l!==null;){var u=l;l=a;for(var s=0;s<t.length;s++)if(u.context===t[s]){l.lanes|=i,u=l.alternate,u!==null&&(u.lanes|=i),to(l.return,i,e),n||(r=null);break e}l=u.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(E(341));r.lanes|=i,l=r.alternate,l!==null&&(l.lanes|=i),to(r,i,e),r=null}else r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===e){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function Ya(e,t,i,n){e=null;for(var a=t,l=!1;a!==null;){if(!l){if((a.flags&524288)!==0)l=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(E(387));if(r=r.memoizedProps,r!==null){var u=a.type;Bt(a.pendingProps.value,r.value)||(e!==null?e.push(u):e=[u])}}else if(a===Ur.current){if(r=a.alternate,r===null)throw Error(E(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(Cl):e=[Cl])}a=a.return}e!==null&&io(t,e,i,n),t.flags|=262144}function Zr(e){for(e=e.firstContext;e!==null;){if(!Bt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function _n(e){Gn=e,Li=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function st(e){return Om(Gn,e)}function mr(e,t){return Gn===null&&_n(e),Om(e,t)}function Om(e,t){var i=t._currentValue;if(t={context:t,memoizedValue:i,next:null},Li===null){if(e===null)throw Error(E(308));Li=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Li=Li.next=t;return i}var Dh=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(i,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(i){return i()})}},Eh=Ie.unstable_scheduleCallback,zh=Ie.unstable_NormalPriority,Qe={$$typeof:Mi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Jo(){return{controller:new Dh,data:new Map,refCount:0}}function Vl(e){e.refCount--,e.refCount===0&&Eh(zh,function(){e.controller.abort()})}var fl=null,no=0,Ta=0,va=null;function Ah(e,t){if(fl===null){var i=fl=[];no=0,Ta=vc(),va={status:"pending",value:void 0,then:function(n){i.push(n)}}}return no++,t.then(jd,jd),t}function jd(){if(--no===0&&fl!==null){va!==null&&(va.status="fulfilled");var e=fl;fl=null,Ta=0,va=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Th(e,t){var i=[],n={status:"pending",value:null,reason:null,then:function(a){i.push(a)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var a=0;a<i.length;a++)(0,i[a])(t)},function(a){for(n.status="rejected",n.reason=a,a=0;a<i.length;a++)(0,i[a])(void 0)}),n}var Vd=Z.S;Z.S=function(e,t){Zp=Lt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Ah(e,t),Vd!==null&&Vd(e,t)};var On=mi(null);function Fo(){var e=On.current;return e!==null?e:Ae.pooledCache}function Nr(e,t){t===null?Me(On,On.current):Me(On,t.pool)}function Cm(){var e=Fo();return e===null?null:{parent:Qe._currentValue,pool:e}}var Ua=Error(E(460)),Wo=Error(E(474)),bu=Error(E(542)),$r={then:function(){}};function qd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Rm(e,t,i){switch(i=e[i],i===void 0?e.push(t):i!==t&&(t.then(wi,wi),t=i),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Xd(e),e;default:if(typeof t.status=="string")t.then(wi,wi);else{if(e=Ae,e!==null&&100<e.shellSuspendCounter)throw Error(E(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=n}},function(n){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Xd(e),e}throw Cn=t,Ua}}function Nn(e){try{var t=e._init;return t(e._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Cn=i,Ua):i}}var Cn=null;function Gd(){if(Cn===null)throw Error(E(459));var e=Cn;return Cn=null,e}function Xd(e){if(e===Ua||e===bu)throw Error(E(483))}var xa=null,Nl=0;function pr(e){var t=Nl;return Nl+=1,xa===null&&(xa=[]),Rm(xa,e,t)}function Pa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function gr(e,t){throw t.$$typeof===my?Error(E(525)):(e=Object.prototype.toString.call(t),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Bm(e){function t(m,c){if(e){var f=m.deletions;f===null?(m.deletions=[c],m.flags|=16):f.push(c)}}function i(m,c){if(!e)return null;for(;c!==null;)t(m,c),c=c.sibling;return null}function n(m){for(var c=new Map;m!==null;)m.key!==null?c.set(m.key,m):c.set(m.index,m),m=m.sibling;return c}function a(m,c){return m=Oi(m,c),m.index=0,m.sibling=null,m}function l(m,c,f){return m.index=f,e?(f=m.alternate,f!==null?(f=f.index,f<c?(m.flags|=67108866,c):f):(m.flags|=67108866,c)):(m.flags|=1048576,c)}function r(m){return e&&m.alternate===null&&(m.flags|=67108866),m}function u(m,c,f,h){return c===null||c.tag!==6?(c=ps(f,m.mode,h),c.return=m,c):(c=a(c,f),c.return=m,c)}function s(m,c,f,h){var T=f.type;return T===la?d(m,c,f.props.children,h,f.key):c!==null&&(c.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Zi&&Nn(T)===c.type)?(c=a(c,f.props),Pa(c,f),c.return=m,c):(c=Tr(f.type,f.key,f.props,null,m.mode,h),Pa(c,f),c.return=m,c)}function o(m,c,f,h){return c===null||c.tag!==4||c.stateNode.containerInfo!==f.containerInfo||c.stateNode.implementation!==f.implementation?(c=gs(f,m.mode,h),c.return=m,c):(c=a(c,f.children||[]),c.return=m,c)}function d(m,c,f,h,T){return c===null||c.tag!==7?(c=Ln(f,m.mode,h,T),c.return=m,c):(c=a(c,f),c.return=m,c)}function y(m,c,f){if(typeof c=="string"&&c!==""||typeof c=="number"||typeof c=="bigint")return c=ps(""+c,m.mode,f),c.return=m,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case lr:return f=Tr(c.type,c.key,c.props,null,m.mode,f),Pa(f,c),f.return=m,f;case al:return c=gs(c,m.mode,f),c.return=m,c;case Zi:return c=Nn(c),y(m,c,f)}if(ll(c)||Wa(c))return c=Ln(c,m.mode,f,null),c.return=m,c;if(typeof c.then=="function")return y(m,pr(c),f);if(c.$$typeof===Mi)return y(m,mr(m,c),f);gr(m,c)}return null}function g(m,c,f,h){var T=c!==null?c.key:null;if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return T!==null?null:u(m,c,""+f,h);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case lr:return f.key===T?s(m,c,f,h):null;case al:return f.key===T?o(m,c,f,h):null;case Zi:return f=Nn(f),g(m,c,f,h)}if(ll(f)||Wa(f))return T!==null?null:d(m,c,f,h,null);if(typeof f.then=="function")return g(m,c,pr(f),h);if(f.$$typeof===Mi)return g(m,c,mr(m,f),h);gr(m,f)}return null}function k(m,c,f,h,T){if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return m=m.get(f)||null,u(c,m,""+h,T);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case lr:return m=m.get(h.key===null?f:h.key)||null,s(c,m,h,T);case al:return m=m.get(h.key===null?f:h.key)||null,o(c,m,h,T);case Zi:return h=Nn(h),k(m,c,f,h,T)}if(ll(h)||Wa(h))return m=m.get(f)||null,d(c,m,h,T,null);if(typeof h.then=="function")return k(m,c,f,pr(h),T);if(h.$$typeof===Mi)return k(m,c,f,mr(c,h),T);gr(c,h)}return null}function b(m,c,f,h){for(var T=null,D=null,z=c,O=c=0,x=null;z!==null&&O<f.length;O++){z.index>O?(x=z,z=null):x=z.sibling;var N=g(m,z,f[O],h);if(N===null){z===null&&(z=x);break}e&&z&&N.alternate===null&&t(m,z),c=l(N,c,O),D===null?T=N:D.sibling=N,D=N,z=x}if(O===f.length)return i(m,z),de&&Ti(m,O),T;if(z===null){for(;O<f.length;O++)z=y(m,f[O],h),z!==null&&(c=l(z,c,O),D===null?T=z:D.sibling=z,D=z);return de&&Ti(m,O),T}for(z=n(z);O<f.length;O++)x=k(z,m,O,f[O],h),x!==null&&(e&&x.alternate!==null&&z.delete(x.key===null?O:x.key),c=l(x,c,O),D===null?T=x:D.sibling=x,D=x);return e&&z.forEach(function(U){return t(m,U)}),de&&Ti(m,O),T}function w(m,c,f,h){if(f==null)throw Error(E(151));for(var T=null,D=null,z=c,O=c=0,x=null,N=f.next();z!==null&&!N.done;O++,N=f.next()){z.index>O?(x=z,z=null):x=z.sibling;var U=g(m,z,N.value,h);if(U===null){z===null&&(z=x);break}e&&z&&U.alternate===null&&t(m,z),c=l(U,c,O),D===null?T=U:D.sibling=U,D=U,z=x}if(N.done)return i(m,z),de&&Ti(m,O),T;if(z===null){for(;!N.done;O++,N=f.next())N=y(m,N.value,h),N!==null&&(c=l(N,c,O),D===null?T=N:D.sibling=N,D=N);return de&&Ti(m,O),T}for(z=n(z);!N.done;O++,N=f.next())N=k(z,m,O,N.value,h),N!==null&&(e&&N.alternate!==null&&z.delete(N.key===null?O:N.key),c=l(N,c,O),D===null?T=N:D.sibling=N,D=N);return e&&z.forEach(function(Y){return t(m,Y)}),de&&Ti(m,O),T}function R(m,c,f,h){if(typeof f=="object"&&f!==null&&f.type===la&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case lr:e:{for(var T=f.key;c!==null;){if(c.key===T){if(T=f.type,T===la){if(c.tag===7){i(m,c.sibling),h=a(c,f.props.children),h.return=m,m=h;break e}}else if(c.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Zi&&Nn(T)===c.type){i(m,c.sibling),h=a(c,f.props),Pa(h,f),h.return=m,m=h;break e}i(m,c);break}else t(m,c);c=c.sibling}f.type===la?(h=Ln(f.props.children,m.mode,h,f.key),h.return=m,m=h):(h=Tr(f.type,f.key,f.props,null,m.mode,h),Pa(h,f),h.return=m,m=h)}return r(m);case al:e:{for(T=f.key;c!==null;){if(c.key===T)if(c.tag===4&&c.stateNode.containerInfo===f.containerInfo&&c.stateNode.implementation===f.implementation){i(m,c.sibling),h=a(c,f.children||[]),h.return=m,m=h;break e}else{i(m,c);break}else t(m,c);c=c.sibling}h=gs(f,m.mode,h),h.return=m,m=h}return r(m);case Zi:return f=Nn(f),R(m,c,f,h)}if(ll(f))return b(m,c,f,h);if(Wa(f)){if(T=Wa(f),typeof T!="function")throw Error(E(150));return f=T.call(f),w(m,c,f,h)}if(typeof f.then=="function")return R(m,c,pr(f),h);if(f.$$typeof===Mi)return R(m,c,mr(m,f),h);gr(m,f)}return typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint"?(f=""+f,c!==null&&c.tag===6?(i(m,c.sibling),h=a(c,f),h.return=m,m=h):(i(m,c),h=ps(f,m.mode,h),h.return=m,m=h),r(m)):i(m,c)}return function(m,c,f,h){try{Nl=0;var T=R(m,c,f,h);return xa=null,T}catch(z){if(z===Ua||z===bu)throw z;var D=Mt(29,z,null,m.mode);return D.lanes=h,D.return=m,D}}}var Yn=Bm(!0),_m=Bm(!1),$i=!1;function Io(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ao(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function rn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function un(e,t,i){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(ke&2)!==0){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,t=Gr(e),Tm(e,null,i),t}return hu(e,n,t,i),Gr(e)}function ml(e,t,i){if(t=t.updateQueue,t!==null&&(t=t.shared,(i&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,i|=n,t.lanes=i,em(e,i)}}function ys(e,t){var i=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,i===n)){var a=null,l=null;if(i=i.firstBaseUpdate,i!==null){do{var r={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};l===null?a=l=r:l=l.next=r,i=i.next}while(i!==null);l===null?a=l=t:l=l.next=t}else a=l=t;i={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:l,shared:n.shared,callbacks:n.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=t:e.next=t,i.lastBaseUpdate=t}var lo=!1;function pl(){if(lo){var e=va;if(e!==null)throw e}}function gl(e,t,i,n){lo=!1;var a=e.updateQueue;$i=!1;var l=a.firstBaseUpdate,r=a.lastBaseUpdate,u=a.shared.pending;if(u!==null){a.shared.pending=null;var s=u,o=s.next;s.next=null,r===null?l=o:r.next=o,r=s;var d=e.alternate;d!==null&&(d=d.updateQueue,u=d.lastBaseUpdate,u!==r&&(u===null?d.firstBaseUpdate=o:u.next=o,d.lastBaseUpdate=s))}if(l!==null){var y=a.baseState;r=0,d=o=s=null,u=l;do{var g=u.lane&-536870913,k=g!==u.lane;if(k?(se&g)===g:(n&g)===g){g!==0&&g===Ta&&(lo=!0),d!==null&&(d=d.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});e:{var b=e,w=u;g=t;var R=i;switch(w.tag){case 1:if(b=w.payload,typeof b=="function"){y=b.call(R,y,g);break e}y=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=w.payload,g=typeof b=="function"?b.call(R,y,g):b,g==null)break e;y=Re({},y,g);break e;case 2:$i=!0}}g=u.callback,g!==null&&(e.flags|=64,k&&(e.flags|=8192),k=a.callbacks,k===null?a.callbacks=[g]:k.push(g))}else k={lane:g,tag:u.tag,payload:u.payload,callback:u.callback,next:null},d===null?(o=d=k,s=y):d=d.next=k,r|=g;if(u=u.next,u===null){if(u=a.shared.pending,u===null)break;k=u,u=k.next,k.next=null,a.lastBaseUpdate=k,a.shared.pending=null}}while(!0);d===null&&(s=y),a.baseState=s,a.firstBaseUpdate=o,a.lastBaseUpdate=d,l===null&&(a.shared.lanes=0),kn|=r,e.lanes=r,e.memoizedState=y}}function Ym(e,t){if(typeof e!="function")throw Error(E(191,e));e.call(t)}function Um(e,t){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)Ym(i[e],t)}var Na=mi(null),Qr=mi(0);function Zd(e,t){e=Hi,Me(Qr,e),Me(Na,t),Hi=e|t.baseLanes}function ro(){Me(Qr,Hi),Me(Na,Na.current)}function Po(){Hi=Qr.current,it(Na),it(Qr)}var _t=mi(null),Ft=null;function Ji(e){var t=e.alternate;Me(qe,qe.current&1),Me(_t,e),Ft===null&&(t===null||Na.current!==null||t.memoizedState!==null)&&(Ft=e)}function uo(e){Me(qe,qe.current),Me(_t,e),Ft===null&&(Ft=e)}function Hm(e){e.tag===22?(Me(qe,qe.current),Me(_t,e),Ft===null&&(Ft=e)):Fi(e)}function Fi(){Me(qe,qe.current),Me(_t,_t.current)}function Nt(e){it(_t),Ft===e&&(Ft=null),it(qe)}var qe=mi(0);function Jr(e){for(var t=e;t!==null;){if(t.tag===13){var i=t.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||To(i)||No(i)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var _i=0,P=null,Ee=null,Ze=null,Fr=!1,Sa=!1,Un=!1,Wr=0,Ml=0,Da=null,Nh=0;function je(){throw Error(E(321))}function ec(e,t){if(t===null)return!1;for(var i=0;i<t.length&&i<e.length;i++)if(!Bt(e[i],t[i]))return!1;return!0}function tc(e,t,i,n,a,l){return _i=l,P=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Z.H=e===null||e.memoizedState===null?kp:fc,Un=!1,l=i(n,a),Un=!1,Sa&&(l=jm(t,i,n,a)),Km(e),l}function Km(e){Z.H=wl;var t=Ee!==null&&Ee.next!==null;if(_i=0,Ze=Ee=P=null,Fr=!1,Ml=0,Da=null,t)throw Error(E(300));e===null||Je||(e=e.dependencies,e!==null&&Zr(e)&&(Je=!0))}function jm(e,t,i,n){P=e;var a=0;do{if(Sa&&(Da=null),Ml=0,Sa=!1,25<=a)throw Error(E(301));if(a+=1,Ze=Ee=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}Z.H=yp,l=t(i,n)}while(Sa);return l}function Mh(){var e=Z.H,t=e.useState()[0];return t=typeof t.then=="function"?ql(t):t,e=e.useState()[0],(Ee!==null?Ee.memoizedState:null)!==e&&(P.flags|=1024),t}function ic(){var e=Wr!==0;return Wr=0,e}function nc(e,t,i){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i}function ac(e){if(Fr){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Fr=!1}_i=0,Ze=Ee=P=null,Sa=!1,Ml=Wr=0,Da=null}function ht(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ze===null?P.memoizedState=Ze=e:Ze=Ze.next=e,Ze}function Ge(){if(Ee===null){var e=P.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var t=Ze===null?P.memoizedState:Ze.next;if(t!==null)Ze=t,Ee=e;else{if(e===null)throw P.alternate===null?Error(E(467)):Error(E(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},Ze===null?P.memoizedState=Ze=e:Ze=Ze.next=e}return Ze}function vu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ql(e){var t=Ml;return Ml+=1,Da===null&&(Da=[]),e=Rm(Da,e,t),t=P,(Ze===null?t.memoizedState:Ze.next)===null&&(t=t.alternate,Z.H=t===null||t.memoizedState===null?kp:fc),e}function xu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ql(e);if(e.$$typeof===Mi)return st(e)}throw Error(E(438,String(e)))}function lc(e){var t=null,i=P.updateQueue;if(i!==null&&(t=i.memoCache),t==null){var n=P.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),i===null&&(i=vu(),P.updateQueue=i),i.memoCache=t,i=t.data[t.index],i===void 0)for(i=t.data[t.index]=Array(e),n=0;n<e;n++)i[n]=py;return t.index++,i}function Yi(e,t){return typeof t=="function"?t(e):t}function Mr(e){var t=Ge();return rc(t,Ee,e)}function rc(e,t,i){var n=e.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=i;var a=e.baseQueue,l=n.pending;if(l!==null){if(a!==null){var r=a.next;a.next=l.next,l.next=r}t.baseQueue=a=l,n.pending=null}if(l=e.baseState,a===null)e.memoizedState=l;else{t=a.next;var u=r=null,s=null,o=t,d=!1;do{var y=o.lane&-536870913;if(y!==o.lane?(se&y)===y:(_i&y)===y){var g=o.revertLane;if(g===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null}),y===Ta&&(d=!0);else if((_i&g)===g){o=o.next,g===Ta&&(d=!0);continue}else y={lane:0,revertLane:o.revertLane,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},s===null?(u=s=y,r=l):s=s.next=y,P.lanes|=g,kn|=g;y=o.action,Un&&i(l,y),l=o.hasEagerState?o.eagerState:i(l,y)}else g={lane:y,revertLane:o.revertLane,gesture:o.gesture,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},s===null?(u=s=g,r=l):s=s.next=g,P.lanes|=y,kn|=y;o=o.next}while(o!==null&&o!==t);if(s===null?r=l:s.next=u,!Bt(l,e.memoizedState)&&(Je=!0,d&&(i=va,i!==null)))throw i;e.memoizedState=l,e.baseState=r,e.baseQueue=s,n.lastRenderedState=l}return a===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function hs(e){var t=Ge(),i=t.queue;if(i===null)throw Error(E(311));i.lastRenderedReducer=e;var n=i.dispatch,a=i.pending,l=t.memoizedState;if(a!==null){i.pending=null;var r=a=a.next;do l=e(l,r.action),r=r.next;while(r!==a);Bt(l,t.memoizedState)||(Je=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),i.lastRenderedState=l}return[l,n]}function Vm(e,t,i){var n=P,a=Ge(),l=de;if(l){if(i===void 0)throw Error(E(407));i=i()}else i=t();var r=!Bt((Ee||a).memoizedState,i);if(r&&(a.memoizedState=i,Je=!0),a=a.queue,uc(Xm.bind(null,n,a,e),[e]),a.getSnapshot!==t||r||Ze!==null&&Ze.memoizedState.tag&1){if(n.flags|=2048,Ma(9,{destroy:void 0},Gm.bind(null,n,a,i,t),null),Ae===null)throw Error(E(349));l||(_i&127)!==0||qm(n,t,i)}return i}function qm(e,t,i){e.flags|=16384,e={getSnapshot:t,value:i},t=P.updateQueue,t===null?(t=vu(),P.updateQueue=t,t.stores=[e]):(i=t.stores,i===null?t.stores=[e]:i.push(e))}function Gm(e,t,i,n){t.value=i,t.getSnapshot=n,Zm(t)&&$m(e)}function Xm(e,t,i){return i(function(){Zm(t)&&$m(e)})}function Zm(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!Bt(e,i)}catch{return!0}}function $m(e){var t=qn(e,2);t!==null&&Dt(t,e,2)}function so(e){var t=ht();if(typeof e=="function"){var i=e;if(e=i(),Un){Ii(!0);try{i()}finally{Ii(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yi,lastRenderedState:e},t}function Qm(e,t,i,n){return e.baseState=i,rc(e,Ee,typeof n=="function"?n:Yi)}function wh(e,t,i,n,a){if(Du(e))throw Error(E(485));if(e=t.action,e!==null){var l={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){l.listeners.push(r)}};Z.T!==null?i(!0):l.isTransition=!1,n(l),i=t.pending,i===null?(l.next=t.pending=l,Jm(t,l)):(l.next=i.next,t.pending=i.next=l)}}function Jm(e,t){var i=t.action,n=t.payload,a=e.state;if(t.isTransition){var l=Z.T,r={};Z.T=r;try{var u=i(a,n),s=Z.S;s!==null&&s(r,u),$d(e,t,u)}catch(o){oo(e,t,o)}finally{l!==null&&r.types!==null&&(l.types=r.types),Z.T=l}}else try{l=i(a,n),$d(e,t,l)}catch(o){oo(e,t,o)}}function $d(e,t,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(n){Qd(e,t,n)},function(n){return oo(e,t,n)}):Qd(e,t,i)}function Qd(e,t,i){t.status="fulfilled",t.value=i,Fm(t),e.state=i,t=e.pending,t!==null&&(i=t.next,i===t?e.pending=null:(i=i.next,t.next=i,Jm(e,i)))}function oo(e,t,i){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=i,Fm(t),t=t.next;while(t!==n)}e.action=null}function Fm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Wm(e,t){return t}function Jd(e,t){if(de){var i=Ae.formState;if(i!==null){e:{var n=P;if(de){if(Ce){t:{for(var a=Ce,l=Jt;a.nodeType!==8;){if(!l){a=null;break t}if(a=Wt(a.nextSibling),a===null){a=null;break t}}l=a.data,a=l==="F!"||l==="F"?a:null}if(a){Ce=Wt(a.nextSibling),n=a.data==="F!";break e}}pn(n)}n=!1}n&&(t=i[0])}}return i=ht(),i.memoizedState=i.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wm,lastRenderedState:t},i.queue=n,i=mp.bind(null,P,n),n.dispatch=i,n=so(!1),l=dc.bind(null,P,!1,n.queue),n=ht(),a={state:t,dispatch:null,action:e,pending:null},n.queue=a,i=wh.bind(null,P,a,l,i),a.dispatch=i,n.memoizedState=e,[t,i,!1]}function Fd(e){var t=Ge();return Im(t,Ee,e)}function Im(e,t,i){if(t=rc(e,t,Wm)[0],e=Mr(Yi)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=ql(t)}catch(r){throw r===Ua?bu:r}else n=t;t=Ge();var a=t.queue,l=a.dispatch;return i!==t.memoizedState&&(P.flags|=2048,Ma(9,{destroy:void 0},Lh.bind(null,a,i),null)),[n,l,e]}function Lh(e,t){e.action=t}function Wd(e){var t=Ge(),i=Ee;if(i!==null)return Im(t,i,e);Ge(),t=t.memoizedState,i=Ge();var n=i.queue.dispatch;return i.memoizedState=e,[t,n,!1]}function Ma(e,t,i,n){return e={tag:e,create:i,deps:n,inst:t,next:null},t=P.updateQueue,t===null&&(t=vu(),P.updateQueue=t),i=t.lastEffect,i===null?t.lastEffect=e.next=e:(n=i.next,i.next=e,e.next=n,t.lastEffect=e),e}function Pm(){return Ge().memoizedState}function wr(e,t,i,n){var a=ht();P.flags|=e,a.memoizedState=Ma(1|t,{destroy:void 0},i,n===void 0?null:n)}function Su(e,t,i,n){var a=Ge();n=n===void 0?null:n;var l=a.memoizedState.inst;Ee!==null&&n!==null&&ec(n,Ee.memoizedState.deps)?a.memoizedState=Ma(t,l,i,n):(P.flags|=e,a.memoizedState=Ma(1|t,l,i,n))}function Id(e,t){wr(8390656,8,e,t)}function uc(e,t){Su(2048,8,e,t)}function Oh(e){P.flags|=4;var t=P.updateQueue;if(t===null)t=vu(),P.updateQueue=t,t.events=[e];else{var i=t.events;i===null?t.events=[e]:i.push(e)}}function ep(e){var t=Ge().memoizedState;return Oh({ref:t,nextImpl:e}),function(){if((ke&2)!==0)throw Error(E(440));return t.impl.apply(void 0,arguments)}}function tp(e,t){return Su(4,2,e,t)}function ip(e,t){return Su(4,4,e,t)}function np(e,t){if(typeof t=="function"){e=e();var i=t(e);return function(){typeof i=="function"?i():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ap(e,t,i){i=i!=null?i.concat([e]):null,Su(4,4,np.bind(null,t,e),i)}function sc(){}function lp(e,t){var i=Ge();t=t===void 0?null:t;var n=i.memoizedState;return t!==null&&ec(t,n[1])?n[0]:(i.memoizedState=[e,t],e)}function rp(e,t){var i=Ge();t=t===void 0?null:t;var n=i.memoizedState;if(t!==null&&ec(t,n[1]))return n[0];if(n=e(),Un){Ii(!0);try{e()}finally{Ii(!1)}}return i.memoizedState=[n,t],n}function oc(e,t,i){return i===void 0||(_i&1073741824)!==0&&(se&261930)===0?e.memoizedState=t:(e.memoizedState=i,e=Qp(),P.lanes|=e,kn|=e,i)}function up(e,t,i,n){return Bt(i,t)?i:Na.current!==null?(e=oc(e,i,n),Bt(e,t)||(Je=!0),e):(_i&42)===0||(_i&1073741824)!==0&&(se&261930)===0?(Je=!0,e.memoizedState=i):(e=Qp(),P.lanes|=e,kn|=e,t)}function sp(e,t,i,n,a){var l=ye.p;ye.p=l!==0&&8>l?l:8;var r=Z.T,u={};Z.T=u,dc(e,!1,t,i);try{var s=a(),o=Z.S;if(o!==null&&o(u,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=Th(s,n);kl(e,t,d,Rt(e))}else kl(e,t,n,Rt(e))}catch(y){kl(e,t,{then:function(){},status:"rejected",reason:y},Rt())}finally{ye.p=l,r!==null&&u.types!==null&&(r.types=u.types),Z.T=r}}function Ch(){}function co(e,t,i,n){if(e.tag!==5)throw Error(E(476));var a=op(e).queue;sp(e,a,t,wn,i===null?Ch:function(){return cp(e),i(n)})}function op(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:wn,baseState:wn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yi,lastRenderedState:wn},next:null};var i={};return t.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yi,lastRenderedState:i},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function cp(e){var t=op(e);t.next===null&&(t=e.alternate.memoizedState),kl(e,t.next.queue,{},Rt())}function cc(){return st(Cl)}function dp(){return Ge().memoizedState}function fp(){return Ge().memoizedState}function Rh(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var i=Rt();e=rn(i);var n=un(t,e,i);n!==null&&(Dt(n,t,i),ml(n,t,i)),t={cache:Jo()},e.payload=t;return}t=t.return}}function Bh(e,t,i){var n=Rt();i={lane:n,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Du(e)?pp(t,i):(i=Xo(e,t,i,n),i!==null&&(Dt(i,e,n),gp(i,t,n)))}function mp(e,t,i){var n=Rt();kl(e,t,i,n)}function kl(e,t,i,n){var a={lane:n,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Du(e))pp(t,a);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var r=t.lastRenderedState,u=l(r,i);if(a.hasEagerState=!0,a.eagerState=u,Bt(u,r))return hu(e,t,a,0),Ae===null&&yu(),!1}catch{}if(i=Xo(e,t,a,n),i!==null)return Dt(i,e,n),gp(i,t,n),!0}return!1}function dc(e,t,i,n){if(n={lane:2,revertLane:vc(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Du(e)){if(t)throw Error(E(479))}else t=Xo(e,i,n,2),t!==null&&Dt(t,e,2)}function Du(e){var t=e.alternate;return e===P||t!==null&&t===P}function pp(e,t){Sa=Fr=!0;var i=e.pending;i===null?t.next=t:(t.next=i.next,i.next=t),e.pending=t}function gp(e,t,i){if((i&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,i|=n,t.lanes=i,em(e,i)}}var wl={readContext:st,use:xu,useCallback:je,useContext:je,useEffect:je,useImperativeHandle:je,useLayoutEffect:je,useInsertionEffect:je,useMemo:je,useReducer:je,useRef:je,useState:je,useDebugValue:je,useDeferredValue:je,useTransition:je,useSyncExternalStore:je,useId:je,useHostTransitionStatus:je,useFormState:je,useActionState:je,useOptimistic:je,useMemoCache:je,useCacheRefresh:je};wl.useEffectEvent=je;var kp={readContext:st,use:xu,useCallback:function(e,t){return ht().memoizedState=[e,t===void 0?null:t],e},useContext:st,useEffect:Id,useImperativeHandle:function(e,t,i){i=i!=null?i.concat([e]):null,wr(4194308,4,np.bind(null,t,e),i)},useLayoutEffect:function(e,t){return wr(4194308,4,e,t)},useInsertionEffect:function(e,t){wr(4,2,e,t)},useMemo:function(e,t){var i=ht();t=t===void 0?null:t;var n=e();if(Un){Ii(!0);try{e()}finally{Ii(!1)}}return i.memoizedState=[n,t],n},useReducer:function(e,t,i){var n=ht();if(i!==void 0){var a=i(t);if(Un){Ii(!0);try{i(t)}finally{Ii(!1)}}}else a=t;return n.memoizedState=n.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},n.queue=e,e=e.dispatch=Bh.bind(null,P,e),[n.memoizedState,e]},useRef:function(e){var t=ht();return e={current:e},t.memoizedState=e},useState:function(e){e=so(e);var t=e.queue,i=mp.bind(null,P,t);return t.dispatch=i,[e.memoizedState,i]},useDebugValue:sc,useDeferredValue:function(e,t){var i=ht();return oc(i,e,t)},useTransition:function(){var e=so(!1);return e=sp.bind(null,P,e.queue,!0,!1),ht().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,i){var n=P,a=ht();if(de){if(i===void 0)throw Error(E(407));i=i()}else{if(i=t(),Ae===null)throw Error(E(349));(se&127)!==0||qm(n,t,i)}a.memoizedState=i;var l={value:i,getSnapshot:t};return a.queue=l,Id(Xm.bind(null,n,l,e),[e]),n.flags|=2048,Ma(9,{destroy:void 0},Gm.bind(null,n,l,i,t),null),i},useId:function(){var e=ht(),t=Ae.identifierPrefix;if(de){var i=ci,n=oi;i=(n&~(1<<32-Ct(n)-1)).toString(32)+i,t="_"+t+"R_"+i,i=Wr++,0<i&&(t+="H"+i.toString(32)),t+="_"}else i=Nh++,t="_"+t+"r_"+i.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:cc,useFormState:Jd,useActionState:Jd,useOptimistic:function(e){var t=ht();t.memoizedState=t.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=i,t=dc.bind(null,P,!0,i),i.dispatch=t,[e,t]},useMemoCache:lc,useCacheRefresh:function(){return ht().memoizedState=Rh.bind(null,P)},useEffectEvent:function(e){var t=ht(),i={impl:e};return t.memoizedState=i,function(){if((ke&2)!==0)throw Error(E(440));return i.impl.apply(void 0,arguments)}}},fc={readContext:st,use:xu,useCallback:lp,useContext:st,useEffect:uc,useImperativeHandle:ap,useInsertionEffect:tp,useLayoutEffect:ip,useMemo:rp,useReducer:Mr,useRef:Pm,useState:function(){return Mr(Yi)},useDebugValue:sc,useDeferredValue:function(e,t){var i=Ge();return up(i,Ee.memoizedState,e,t)},useTransition:function(){var e=Mr(Yi)[0],t=Ge().memoizedState;return[typeof e=="boolean"?e:ql(e),t]},useSyncExternalStore:Vm,useId:dp,useHostTransitionStatus:cc,useFormState:Fd,useActionState:Fd,useOptimistic:function(e,t){var i=Ge();return Qm(i,Ee,e,t)},useMemoCache:lc,useCacheRefresh:fp};fc.useEffectEvent=ep;var yp={readContext:st,use:xu,useCallback:lp,useContext:st,useEffect:uc,useImperativeHandle:ap,useInsertionEffect:tp,useLayoutEffect:ip,useMemo:rp,useReducer:hs,useRef:Pm,useState:function(){return hs(Yi)},useDebugValue:sc,useDeferredValue:function(e,t){var i=Ge();return Ee===null?oc(i,e,t):up(i,Ee.memoizedState,e,t)},useTransition:function(){var e=hs(Yi)[0],t=Ge().memoizedState;return[typeof e=="boolean"?e:ql(e),t]},useSyncExternalStore:Vm,useId:dp,useHostTransitionStatus:cc,useFormState:Wd,useActionState:Wd,useOptimistic:function(e,t){var i=Ge();return Ee!==null?Qm(i,Ee,e,t):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:lc,useCacheRefresh:fp};yp.useEffectEvent=ep;function bs(e,t,i,n){t=e.memoizedState,i=i(n,t),i=i==null?t:Re({},t,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var fo={enqueueSetState:function(e,t,i){e=e._reactInternals;var n=Rt(),a=rn(n);a.payload=t,i!=null&&(a.callback=i),t=un(e,a,n),t!==null&&(Dt(t,e,n),ml(t,e,n))},enqueueReplaceState:function(e,t,i){e=e._reactInternals;var n=Rt(),a=rn(n);a.tag=1,a.payload=t,i!=null&&(a.callback=i),t=un(e,a,n),t!==null&&(Dt(t,e,n),ml(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var i=Rt(),n=rn(i);n.tag=2,t!=null&&(n.callback=t),t=un(e,n,i),t!==null&&(Dt(t,e,i),ml(t,e,i))}};function Pd(e,t,i,n,a,l,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,r):t.prototype&&t.prototype.isPureReactComponent?!zl(i,n)||!zl(a,l):!0}function ef(e,t,i,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(i,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(i,n),t.state!==e&&fo.enqueueReplaceState(t,t.state,null)}function Hn(e,t){var i=t;if("ref"in t){i={};for(var n in t)n!=="ref"&&(i[n]=t[n])}if(e=e.defaultProps){i===t&&(i=Re({},i));for(var a in e)i[a]===void 0&&(i[a]=e[a])}return i}function hp(e){qr(e)}function bp(e){console.error(e)}function vp(e){qr(e)}function Ir(e,t){try{var i=e.onUncaughtError;i(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function tf(e,t,i){try{var n=e.onCaughtError;n(i.value,{componentStack:i.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function mo(e,t,i){return i=rn(i),i.tag=3,i.payload={element:null},i.callback=function(){Ir(e,t)},i}function xp(e){return e=rn(e),e.tag=3,e}function Sp(e,t,i,n){var a=i.type.getDerivedStateFromError;if(typeof a=="function"){var l=n.value;e.payload=function(){return a(l)},e.callback=function(){tf(t,i,n)}}var r=i.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){tf(t,i,n),typeof a!="function"&&(sn===null?sn=new Set([this]):sn.add(this));var u=n.stack;this.componentDidCatch(n.value,{componentStack:u!==null?u:""})})}function _h(e,t,i,n,a){if(i.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=i.alternate,t!==null&&Ya(t,i,a,!0),i=_t.current,i!==null){switch(i.tag){case 31:case 13:return Ft===null?nu():i.alternate===null&&Ve===0&&(Ve=3),i.flags&=-257,i.flags|=65536,i.lanes=a,n===$r?i.flags|=16384:(t=i.updateQueue,t===null?i.updateQueue=new Set([n]):t.add(n),ws(e,n,a)),!1;case 22:return i.flags|=65536,n===$r?i.flags|=16384:(t=i.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},i.updateQueue=t):(i=t.retryQueue,i===null?t.retryQueue=new Set([n]):i.add(n)),ws(e,n,a)),!1}throw Error(E(435,i.tag))}return ws(e,n,a),nu(),!1}if(de)return t=_t.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,n!==Ps&&(e=Error(E(422),{cause:n}),Tl(Qt(e,i)))):(n!==Ps&&(t=Error(E(423),{cause:n}),Tl(Qt(t,i))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,n=Qt(n,i),a=mo(e.stateNode,n,a),ys(e,a),Ve!==4&&(Ve=2)),!1;var l=Error(E(520),{cause:n});if(l=Qt(l,i),bl===null?bl=[l]:bl.push(l),Ve!==4&&(Ve=2),t===null)return!0;n=Qt(n,i),i=t;do{switch(i.tag){case 3:return i.flags|=65536,e=a&-a,i.lanes|=e,e=mo(i.stateNode,n,e),ys(i,e),!1;case 1:if(t=i.type,l=i.stateNode,(i.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(sn===null||!sn.has(l))))return i.flags|=65536,a&=-a,i.lanes|=a,a=xp(a),Sp(a,e,i,n),ys(i,a),!1}i=i.return}while(i!==null);return!1}var mc=Error(E(461)),Je=!1;function lt(e,t,i,n){t.child=e===null?_m(t,null,i,n):Yn(t,e.child,i,n)}function nf(e,t,i,n,a){i=i.render;var l=t.ref;if("ref"in n){var r={};for(var u in n)u!=="ref"&&(r[u]=n[u])}else r=n;return _n(t),n=tc(e,t,i,r,l,a),u=ic(),e!==null&&!Je?(nc(e,t,a),Ui(e,t,a)):(de&&u&&$o(t),t.flags|=1,lt(e,t,n,a),t.child)}function af(e,t,i,n,a){if(e===null){var l=i.type;return typeof l=="function"&&!Zo(l)&&l.defaultProps===void 0&&i.compare===null?(t.tag=15,t.type=l,Dp(e,t,l,n,a)):(e=Tr(i.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!pc(e,a)){var r=l.memoizedProps;if(i=i.compare,i=i!==null?i:zl,i(r,n)&&e.ref===t.ref)return Ui(e,t,a)}return t.flags|=1,e=Oi(l,n),e.ref=t.ref,e.return=t,t.child=e}function Dp(e,t,i,n,a){if(e!==null){var l=e.memoizedProps;if(zl(l,n)&&e.ref===t.ref)if(Je=!1,t.pendingProps=n=l,pc(e,a))(e.flags&131072)!==0&&(Je=!0);else return t.lanes=e.lanes,Ui(e,t,a)}return po(e,t,i,n,a)}function Ep(e,t,i,n){var a=n.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|i:i,e!==null){for(n=t.child=e.child,a=0;n!==null;)a=a|n.lanes|n.childLanes,n=n.sibling;n=a&~l}else n=0,t.child=null;return lf(e,t,l,i,n)}if((i&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Nr(t,l!==null?l.cachePool:null),l!==null?Zd(t,l):ro(),Hm(t);else return n=t.lanes=536870912,lf(e,t,l!==null?l.baseLanes|i:i,i,n)}else l!==null?(Nr(t,l.cachePool),Zd(t,l),Fi(t),t.memoizedState=null):(e!==null&&Nr(t,null),ro(),Fi(t));return lt(e,t,a,i),t.child}function ul(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function lf(e,t,i,n,a){var l=Fo();return l=l===null?null:{parent:Qe._currentValue,pool:l},t.memoizedState={baseLanes:i,cachePool:l},e!==null&&Nr(t,null),ro(),Hm(t),e!==null&&Ya(e,t,n,!0),t.childLanes=a,null}function Lr(e,t){return t=Pr({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function rf(e,t,i){return Yn(t,e.child,null,i),e=Lr(t,t.pendingProps),e.flags|=2,Nt(t),t.memoizedState=null,e}function Yh(e,t,i){var n=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(de){if(n.mode==="hidden")return e=Lr(t,n),t.lanes=536870912,ul(null,e);if(uo(t),(e=Ce)?(e=kg(e,Jt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:mn!==null?{id:oi,overflow:ci}:null,retryLane:536870912,hydrationErrors:null},i=Mm(e),i.return=t,t.child=i,ut=t,Ce=null)):e=null,e===null)throw pn(t);return t.lanes=536870912,null}return Lr(t,n)}var l=e.memoizedState;if(l!==null){var r=l.dehydrated;if(uo(t),a)if(t.flags&256)t.flags&=-257,t=rf(e,t,i);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(E(558));else if(Je||Ya(e,t,i,!1),a=(i&e.childLanes)!==0,Je||a){if(n=Ae,n!==null&&(r=tm(n,i),r!==0&&r!==l.retryLane))throw l.retryLane=r,qn(e,r),Dt(n,e,r),mc;nu(),t=rf(e,t,i)}else e=l.treeContext,Ce=Wt(r.nextSibling),ut=t,de=!0,ln=null,Jt=!1,e!==null&&Lm(t,e),t=Lr(t,n),t.flags|=4096;return t}return e=Oi(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Or(e,t){var i=t.ref;if(i===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(E(284));(e===null||e.ref!==i)&&(t.flags|=4194816)}}function po(e,t,i,n,a){return _n(t),i=tc(e,t,i,n,void 0,a),n=ic(),e!==null&&!Je?(nc(e,t,a),Ui(e,t,a)):(de&&n&&$o(t),t.flags|=1,lt(e,t,i,a),t.child)}function uf(e,t,i,n,a,l){return _n(t),t.updateQueue=null,i=jm(t,n,i,a),Km(e),n=ic(),e!==null&&!Je?(nc(e,t,l),Ui(e,t,l)):(de&&n&&$o(t),t.flags|=1,lt(e,t,i,l),t.child)}function sf(e,t,i,n,a){if(_n(t),t.stateNode===null){var l=ma,r=i.contextType;typeof r=="object"&&r!==null&&(l=st(r)),l=new i(n,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=fo,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=n,l.state=t.memoizedState,l.refs={},Io(t),r=i.contextType,l.context=typeof r=="object"&&r!==null?st(r):ma,l.state=t.memoizedState,r=i.getDerivedStateFromProps,typeof r=="function"&&(bs(t,i,r,n),l.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(r=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),r!==l.state&&fo.enqueueReplaceState(l,l.state,null),gl(t,n,l,a),pl(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){l=t.stateNode;var u=t.memoizedProps,s=Hn(i,u);l.props=s;var o=l.context,d=i.contextType;r=ma,typeof d=="object"&&d!==null&&(r=st(d));var y=i.getDerivedStateFromProps;d=typeof y=="function"||typeof l.getSnapshotBeforeUpdate=="function",u=t.pendingProps!==u,d||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u||o!==r)&&ef(t,l,n,r),$i=!1;var g=t.memoizedState;l.state=g,gl(t,n,l,a),pl(),o=t.memoizedState,u||g!==o||$i?(typeof y=="function"&&(bs(t,i,y,n),o=t.memoizedState),(s=$i||Pd(t,i,s,n,g,o,r))?(d||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=o),l.props=n,l.state=o,l.context=r,n=s):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,ao(e,t),r=t.memoizedProps,d=Hn(i,r),l.props=d,y=t.pendingProps,g=l.context,o=i.contextType,s=ma,typeof o=="object"&&o!==null&&(s=st(o)),u=i.getDerivedStateFromProps,(o=typeof u=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(r!==y||g!==s)&&ef(t,l,n,s),$i=!1,g=t.memoizedState,l.state=g,gl(t,n,l,a),pl();var k=t.memoizedState;r!==y||g!==k||$i||e!==null&&e.dependencies!==null&&Zr(e.dependencies)?(typeof u=="function"&&(bs(t,i,u,n),k=t.memoizedState),(d=$i||Pd(t,i,d,n,g,k,s)||e!==null&&e.dependencies!==null&&Zr(e.dependencies))?(o||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,k,s),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,k,s)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=k),l.props=n,l.state=k,l.context=s,n=d):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),n=!1)}return l=n,Or(e,t),n=(t.flags&128)!==0,l||n?(l=t.stateNode,i=n&&typeof i.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&n?(t.child=Yn(t,e.child,null,a),t.child=Yn(t,null,i,a)):lt(e,t,i,a),t.memoizedState=l.state,e=t.child):e=Ui(e,t,a),e}function of(e,t,i,n){return Bn(),t.flags|=256,lt(e,t,i,n),t.child}var vs={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xs(e){return{baseLanes:e,cachePool:Cm()}}function Ss(e,t,i){return e=e!==null?e.childLanes&~i:0,t&&(e|=wt),e}function zp(e,t,i){var n=t.pendingProps,a=!1,l=(t.flags&128)!==0,r;if((r=l)||(r=e!==null&&e.memoizedState===null?!1:(qe.current&2)!==0),r&&(a=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(de){if(a?Ji(t):Fi(t),(e=Ce)?(e=kg(e,Jt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:mn!==null?{id:oi,overflow:ci}:null,retryLane:536870912,hydrationErrors:null},i=Mm(e),i.return=t,t.child=i,ut=t,Ce=null)):e=null,e===null)throw pn(t);return No(e)?t.lanes=32:t.lanes=536870912,null}var u=n.children;return n=n.fallback,a?(Fi(t),a=t.mode,u=Pr({mode:"hidden",children:u},a),n=Ln(n,a,i,null),u.return=t,n.return=t,u.sibling=n,t.child=u,n=t.child,n.memoizedState=xs(i),n.childLanes=Ss(e,r,i),t.memoizedState=vs,ul(null,n)):(Ji(t),go(t,u))}var s=e.memoizedState;if(s!==null&&(u=s.dehydrated,u!==null)){if(l)t.flags&256?(Ji(t),t.flags&=-257,t=Ds(e,t,i)):t.memoizedState!==null?(Fi(t),t.child=e.child,t.flags|=128,t=null):(Fi(t),u=n.fallback,a=t.mode,n=Pr({mode:"visible",children:n.children},a),u=Ln(u,a,i,null),u.flags|=2,n.return=t,u.return=t,n.sibling=u,t.child=n,Yn(t,e.child,null,i),n=t.child,n.memoizedState=xs(i),n.childLanes=Ss(e,r,i),t.memoizedState=vs,t=ul(null,n));else if(Ji(t),No(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var o=r.dgst;r=o,n=Error(E(419)),n.stack="",n.digest=r,Tl({value:n,source:null,stack:null}),t=Ds(e,t,i)}else if(Je||Ya(e,t,i,!1),r=(i&e.childLanes)!==0,Je||r){if(r=Ae,r!==null&&(n=tm(r,i),n!==0&&n!==s.retryLane))throw s.retryLane=n,qn(e,n),Dt(r,e,n),mc;To(u)||nu(),t=Ds(e,t,i)}else To(u)?(t.flags|=192,t.child=e.child,t=null):(e=s.treeContext,Ce=Wt(u.nextSibling),ut=t,de=!0,ln=null,Jt=!1,e!==null&&Lm(t,e),t=go(t,n.children),t.flags|=4096);return t}return a?(Fi(t),u=n.fallback,a=t.mode,s=e.child,o=s.sibling,n=Oi(s,{mode:"hidden",children:n.children}),n.subtreeFlags=s.subtreeFlags&65011712,o!==null?u=Oi(o,u):(u=Ln(u,a,i,null),u.flags|=2),u.return=t,n.return=t,n.sibling=u,t.child=n,ul(null,n),n=t.child,u=e.child.memoizedState,u===null?u=xs(i):(a=u.cachePool,a!==null?(s=Qe._currentValue,a=a.parent!==s?{parent:s,pool:s}:a):a=Cm(),u={baseLanes:u.baseLanes|i,cachePool:a}),n.memoizedState=u,n.childLanes=Ss(e,r,i),t.memoizedState=vs,ul(e.child,n)):(Ji(t),i=e.child,e=i.sibling,i=Oi(i,{mode:"visible",children:n.children}),i.return=t,i.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=i,t.memoizedState=null,i)}function go(e,t){return t=Pr({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Pr(e,t){return e=Mt(22,e,null,t),e.lanes=0,e}function Ds(e,t,i){return Yn(t,e.child,null,i),e=go(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function cf(e,t,i){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),to(e.return,t,i)}function Es(e,t,i,n,a,l){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:i,tailMode:a,treeForkCount:l}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=i,r.tailMode=a,r.treeForkCount=l)}function Ap(e,t,i){var n=t.pendingProps,a=n.revealOrder,l=n.tail;n=n.children;var r=qe.current,u=(r&2)!==0;if(u?(r=r&1|2,t.flags|=128):r&=1,Me(qe,r),lt(e,t,n,i),n=de?Al:0,!u&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&cf(e,i,t);else if(e.tag===19)cf(e,i,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"forwards":for(i=t.child,a=null;i!==null;)e=i.alternate,e!==null&&Jr(e)===null&&(a=i),i=i.sibling;i=a,i===null?(a=t.child,t.child=null):(a=i.sibling,i.sibling=null),Es(t,!1,a,i,l,n);break;case"backwards":case"unstable_legacy-backwards":for(i=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Jr(e)===null){t.child=a;break}e=a.sibling,a.sibling=i,i=a,a=e}Es(t,!0,i,null,l,n);break;case"together":Es(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function Ui(e,t,i){if(e!==null&&(t.dependencies=e.dependencies),kn|=t.lanes,(i&t.childLanes)===0)if(e!==null){if(Ya(e,t,i,!1),(i&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(E(153));if(t.child!==null){for(e=t.child,i=Oi(e,e.pendingProps),t.child=i,i.return=t;e.sibling!==null;)e=e.sibling,i=i.sibling=Oi(e,e.pendingProps),i.return=t;i.sibling=null}return t.child}function pc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Zr(e)))}function Uh(e,t,i){switch(t.tag){case 3:Hr(t,t.stateNode.containerInfo),Qi(t,Qe,e.memoizedState.cache),Bn();break;case 27:case 5:Vs(t);break;case 4:Hr(t,t.stateNode.containerInfo);break;case 10:Qi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,uo(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(Ji(t),t.flags|=128,null):(i&t.child.childLanes)!==0?zp(e,t,i):(Ji(t),e=Ui(e,t,i),e!==null?e.sibling:null);Ji(t);break;case 19:var a=(e.flags&128)!==0;if(n=(i&t.childLanes)!==0,n||(Ya(e,t,i,!1),n=(i&t.childLanes)!==0),a){if(n)return Ap(e,t,i);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Me(qe,qe.current),n)break;return null;case 22:return t.lanes=0,Ep(e,t,i,t.pendingProps);case 24:Qi(t,Qe,e.memoizedState.cache)}return Ui(e,t,i)}function Tp(e,t,i){if(e!==null)if(e.memoizedProps!==t.pendingProps)Je=!0;else{if(!pc(e,i)&&(t.flags&128)===0)return Je=!1,Uh(e,t,i);Je=(e.flags&131072)!==0}else Je=!1,de&&(t.flags&1048576)!==0&&wm(t,Al,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Nn(t.elementType),t.type=e,typeof e=="function")Zo(e)?(n=Hn(e,n),t.tag=1,t=sf(null,t,e,n,i)):(t.tag=0,t=po(null,t,e,n,i));else{if(e!=null){var a=e.$$typeof;if(a===Oo){t.tag=11,t=nf(null,t,e,n,i);break e}else if(a===Co){t.tag=14,t=af(null,t,e,n,i);break e}}throw t=Ks(e)||e,Error(E(306,t,""))}}return t;case 0:return po(e,t,t.type,t.pendingProps,i);case 1:return n=t.type,a=Hn(n,t.pendingProps),sf(e,t,n,a,i);case 3:e:{if(Hr(t,t.stateNode.containerInfo),e===null)throw Error(E(387));n=t.pendingProps;var l=t.memoizedState;a=l.element,ao(e,t),gl(t,n,null,i);var r=t.memoizedState;if(n=r.cache,Qi(t,Qe,n),n!==l.cache&&io(t,[Qe],i,!0),pl(),n=r.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=of(e,t,n,i);break e}else if(n!==a){a=Qt(Error(E(424)),t),Tl(a),t=of(e,t,n,i);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ce=Wt(e.firstChild),ut=t,de=!0,ln=null,Jt=!0,i=_m(t,null,n,i),t.child=i;i;)i.flags=i.flags&-3|4096,i=i.sibling;else{if(Bn(),n===a){t=Ui(e,t,i);break e}lt(e,t,n,i)}t=t.child}return t;case 26:return Or(e,t),e===null?(i=Of(t.type,null,t.pendingProps,null))?t.memoizedState=i:de||(i=t.type,e=t.pendingProps,n=uu(an.current).createElement(i),n[rt]=t,n[Et]=e,ot(n,i,e),tt(n),t.stateNode=n):t.memoizedState=Of(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Vs(t),e===null&&de&&(n=t.stateNode=yg(t.type,t.pendingProps,an.current),ut=t,Jt=!0,a=Ce,hn(t.type)?(Mo=a,Ce=Wt(n.firstChild)):Ce=a),lt(e,t,t.pendingProps.children,i),Or(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&de&&((a=n=Ce)&&(n=f0(n,t.type,t.pendingProps,Jt),n!==null?(t.stateNode=n,ut=t,Ce=Wt(n.firstChild),Jt=!1,a=!0):a=!1),a||pn(t)),Vs(t),a=t.type,l=t.pendingProps,r=e!==null?e.memoizedProps:null,n=l.children,zo(a,l)?n=null:r!==null&&zo(a,r)&&(t.flags|=32),t.memoizedState!==null&&(a=tc(e,t,Mh,null,null,i),Cl._currentValue=a),Or(e,t),lt(e,t,n,i),t.child;case 6:return e===null&&de&&((e=i=Ce)&&(i=m0(i,t.pendingProps,Jt),i!==null?(t.stateNode=i,ut=t,Ce=null,e=!0):e=!1),e||pn(t)),null;case 13:return zp(e,t,i);case 4:return Hr(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Yn(t,null,n,i):lt(e,t,n,i),t.child;case 11:return nf(e,t,t.type,t.pendingProps,i);case 7:return lt(e,t,t.pendingProps,i),t.child;case 8:return lt(e,t,t.pendingProps.children,i),t.child;case 12:return lt(e,t,t.pendingProps.children,i),t.child;case 10:return n=t.pendingProps,Qi(t,t.type,n.value),lt(e,t,n.children,i),t.child;case 9:return a=t.type._context,n=t.pendingProps.children,_n(t),a=st(a),n=n(a),t.flags|=1,lt(e,t,n,i),t.child;case 14:return af(e,t,t.type,t.pendingProps,i);case 15:return Dp(e,t,t.type,t.pendingProps,i);case 19:return Ap(e,t,i);case 31:return Yh(e,t,i);case 22:return Ep(e,t,i,t.pendingProps);case 24:return _n(t),n=st(Qe),e===null?(a=Fo(),a===null&&(a=Ae,l=Jo(),a.pooledCache=l,l.refCount++,l!==null&&(a.pooledCacheLanes|=i),a=l),t.memoizedState={parent:n,cache:a},Io(t),Qi(t,Qe,a)):((e.lanes&i)!==0&&(ao(e,t),gl(t,null,null,i),pl()),a=e.memoizedState,l=t.memoizedState,a.parent!==n?(a={parent:n,cache:n},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Qi(t,Qe,n)):(n=l.cache,Qi(t,Qe,n),n!==a.cache&&io(t,[Qe],i,!0))),lt(e,t,t.pendingProps.children,i),t.child;case 29:throw t.pendingProps}throw Error(E(156,t.tag))}function Di(e){e.flags|=4}function zs(e,t,i,n,a){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(Wp())e.flags|=8192;else throw Cn=$r,Wo}else e.flags&=-16777217}function df(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!vg(t))if(Wp())e.flags|=8192;else throw Cn=$r,Wo}function kr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?If():536870912,e.lanes|=t,wa|=t)}function el(e,t){if(!de)switch(e.tailMode){case"hidden":t=e.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e.tail=null:i.sibling=null;break;case"collapsed":i=e.tail;for(var n=null;i!==null;)i.alternate!==null&&(n=i),i=i.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Oe(e){var t=e.alternate!==null&&e.alternate.child===e.child,i=0,n=0;if(t)for(var a=e.child;a!==null;)i|=a.lanes|a.childLanes,n|=a.subtreeFlags&65011712,n|=a.flags&65011712,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)i|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=i,t}function Hh(e,t,i){var n=t.pendingProps;switch(Qo(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oe(t),null;case 1:return Oe(t),null;case 3:return i=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ci(Qe),Ea(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(ta(t)?Di(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ks())),Oe(t),null;case 26:var a=t.type,l=t.memoizedState;return e===null?(Di(t),l!==null?(Oe(t),df(t,l)):(Oe(t),zs(t,a,null,n,i))):l?l!==e.memoizedState?(Di(t),Oe(t),df(t,l)):(Oe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&Di(t),Oe(t),zs(t,a,e,n,i)),null;case 27:if(Kr(t),i=an.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Di(t);else{if(!n){if(t.stateNode===null)throw Error(E(166));return Oe(t),null}e=fi.current,ta(t)?Hd(t,e):(e=yg(a,n,i),t.stateNode=e,Di(t))}return Oe(t),null;case 5:if(Kr(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Di(t);else{if(!n){if(t.stateNode===null)throw Error(E(166));return Oe(t),null}if(l=fi.current,ta(t))Hd(t,l);else{var r=uu(an.current);switch(l){case 1:l=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:l=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":l=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":l=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":l=r.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?l.multiple=!0:n.size&&(l.size=n.size);break;default:l=typeof n.is=="string"?r.createElement(a,{is:n.is}):r.createElement(a)}}l[rt]=t,l[Et]=n;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)l.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=l;e:switch(ot(l,a,n),a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Di(t)}}return Oe(t),zs(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,i),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&Di(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(E(166));if(e=an.current,ta(t)){if(e=t.stateNode,i=t.memoizedProps,n=null,a=ut,a!==null)switch(a.tag){case 27:case 5:n=a.memoizedProps}e[rt]=t,e=!!(e.nodeValue===i||n!==null&&n.suppressHydrationWarning===!0||mg(e.nodeValue,i)),e||pn(t,!0)}else e=uu(e).createTextNode(n),e[rt]=t,t.stateNode=e}return Oe(t),null;case 31:if(i=t.memoizedState,e===null||e.memoizedState!==null){if(n=ta(t),i!==null){if(e===null){if(!n)throw Error(E(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(557));e[rt]=t}else Bn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),e=!1}else i=ks(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),e=!0;if(!e)return t.flags&256?(Nt(t),t):(Nt(t),null);if((t.flags&128)!==0)throw Error(E(558))}return Oe(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ta(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(E(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(E(317));a[rt]=t}else Bn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),a=!1}else a=ks(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Nt(t),t):(Nt(t),null)}return Nt(t),(t.flags&128)!==0?(t.lanes=i,t):(i=n!==null,e=e!==null&&e.memoizedState!==null,i&&(n=t.child,a=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(a=n.alternate.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==a&&(n.flags|=2048)),i!==e&&i&&(t.child.flags|=8192),kr(t,t.updateQueue),Oe(t),null);case 4:return Ea(),e===null&&xc(t.stateNode.containerInfo),Oe(t),null;case 10:return Ci(t.type),Oe(t),null;case 19:if(it(qe),n=t.memoizedState,n===null)return Oe(t),null;if(a=(t.flags&128)!==0,l=n.rendering,l===null)if(a)el(n,!1);else{if(Ve!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=Jr(e),l!==null){for(t.flags|=128,el(n,!1),e=l.updateQueue,t.updateQueue=e,kr(t,e),t.subtreeFlags=0,e=i,i=t.child;i!==null;)Nm(i,e),i=i.sibling;return Me(qe,qe.current&1|2),de&&Ti(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Lt()>tu&&(t.flags|=128,a=!0,el(n,!1),t.lanes=4194304)}else{if(!a)if(e=Jr(l),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,kr(t,e),el(n,!0),n.tail===null&&n.tailMode==="hidden"&&!l.alternate&&!de)return Oe(t),null}else 2*Lt()-n.renderingStartTime>tu&&i!==536870912&&(t.flags|=128,a=!0,el(n,!1),t.lanes=4194304);n.isBackwards?(l.sibling=t.child,t.child=l):(e=n.last,e!==null?e.sibling=l:t.child=l,n.last=l)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Lt(),e.sibling=null,i=qe.current,Me(qe,a?i&1|2:i&1),de&&Ti(t,n.treeForkCount),e):(Oe(t),null);case 22:case 23:return Nt(t),Po(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(i&536870912)!==0&&(t.flags&128)===0&&(Oe(t),t.subtreeFlags&6&&(t.flags|=8192)):Oe(t),i=t.updateQueue,i!==null&&kr(t,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==i&&(t.flags|=2048),e!==null&&it(On),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Ci(Qe),Oe(t),null;case 25:return null;case 30:return null}throw Error(E(156,t.tag))}function Kh(e,t){switch(Qo(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ci(Qe),Ea(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Kr(t),null;case 31:if(t.memoizedState!==null){if(Nt(t),t.alternate===null)throw Error(E(340));Bn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Nt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(E(340));Bn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return it(qe),null;case 4:return Ea(),null;case 10:return Ci(t.type),null;case 22:case 23:return Nt(t),Po(),e!==null&&it(On),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ci(Qe),null;case 25:return null;default:return null}}function Np(e,t){switch(Qo(t),t.tag){case 3:Ci(Qe),Ea();break;case 26:case 27:case 5:Kr(t);break;case 4:Ea();break;case 31:t.memoizedState!==null&&Nt(t);break;case 13:Nt(t);break;case 19:it(qe);break;case 10:Ci(t.type);break;case 22:case 23:Nt(t),Po(),e!==null&&it(On);break;case 24:Ci(Qe)}}function Gl(e,t){try{var i=t.updateQueue,n=i!==null?i.lastEffect:null;if(n!==null){var a=n.next;i=a;do{if((i.tag&e)===e){n=void 0;var l=i.create,r=i.inst;n=l(),r.destroy=n}i=i.next}while(i!==a)}}catch(u){xe(t,t.return,u)}}function gn(e,t,i){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){var r=n.inst,u=r.destroy;if(u!==void 0){r.destroy=void 0,a=t;var s=i,o=u;try{o()}catch(d){xe(a,s,d)}}}n=n.next}while(n!==l)}}catch(d){xe(t,t.return,d)}}function Mp(e){var t=e.updateQueue;if(t!==null){var i=e.stateNode;try{Um(t,i)}catch(n){xe(e,e.return,n)}}}function wp(e,t,i){i.props=Hn(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(n){xe(e,t,n)}}function yl(e,t){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof i=="function"?e.refCleanup=i(n):i.current=n}}catch(a){xe(e,t,a)}}function di(e,t){var i=e.ref,n=e.refCleanup;if(i!==null)if(typeof n=="function")try{n()}catch(a){xe(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(a){xe(e,t,a)}else i.current=null}function Lp(e){var t=e.type,i=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":i.autoFocus&&n.focus();break e;case"img":i.src?n.src=i.src:i.srcSet&&(n.srcset=i.srcSet)}}catch(a){xe(e,e.return,a)}}function As(e,t,i){try{var n=e.stateNode;r0(n,e.type,i,t),n[Et]=t}catch(a){xe(e,e.return,a)}}function Op(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hn(e.type)||e.tag===4}function Ts(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Op(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ko(e,t,i){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(e,t):(t=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,t.appendChild(e),i=i._reactRootContainer,i!=null||t.onclick!==null||(t.onclick=wi));else if(n!==4&&(n===27&&hn(e.type)&&(i=e.stateNode,t=null),e=e.child,e!==null))for(ko(e,t,i),e=e.sibling;e!==null;)ko(e,t,i),e=e.sibling}function eu(e,t,i){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?i.insertBefore(e,t):i.appendChild(e);else if(n!==4&&(n===27&&hn(e.type)&&(i=e.stateNode),e=e.child,e!==null))for(eu(e,t,i),e=e.sibling;e!==null;)eu(e,t,i),e=e.sibling}function Cp(e){var t=e.stateNode,i=e.memoizedProps;try{for(var n=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);ot(t,n,i),t[rt]=e,t[Et]=i}catch(l){xe(e,e.return,l)}}var Ni=!1,$e=!1,Ns=!1,ff=typeof WeakSet=="function"?WeakSet:Set,et=null;function jh(e,t){if(e=e.containerInfo,Do=du,e=vm(e),qo(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var n=i.getSelection&&i.getSelection();if(n&&n.rangeCount!==0){i=n.anchorNode;var a=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{i.nodeType,l.nodeType}catch{i=null;break e}var r=0,u=-1,s=-1,o=0,d=0,y=e,g=null;t:for(;;){for(var k;y!==i||a!==0&&y.nodeType!==3||(u=r+a),y!==l||n!==0&&y.nodeType!==3||(s=r+n),y.nodeType===3&&(r+=y.nodeValue.length),(k=y.firstChild)!==null;)g=y,y=k;for(;;){if(y===e)break t;if(g===i&&++o===a&&(u=r),g===l&&++d===n&&(s=r),(k=y.nextSibling)!==null)break;y=g,g=y.parentNode}y=k}i=u===-1||s===-1?null:{start:u,end:s}}else i=null}i=i||{start:0,end:0}}else i=null;for(Eo={focusedElem:e,selectionRange:i},du=!1,et=t;et!==null;)if(t=et,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,et=e;else for(;et!==null;){switch(t=et,l=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(i=0;i<e.length;i++)a=e[i],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,i=t,a=l.memoizedProps,l=l.memoizedState,n=i.stateNode;try{var b=Hn(i.type,a);e=n.getSnapshotBeforeUpdate(b,l),n.__reactInternalSnapshotBeforeUpdate=e}catch(w){xe(i,i.return,w)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,i=e.nodeType,i===9)Ao(e);else if(i===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Ao(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(E(163))}if(e=t.sibling,e!==null){e.return=t.return,et=e;break}et=t.return}}function Rp(e,t,i){var n=i.flags;switch(i.tag){case 0:case 11:case 15:zi(e,i),n&4&&Gl(5,i);break;case 1:if(zi(e,i),n&4)if(e=i.stateNode,t===null)try{e.componentDidMount()}catch(r){xe(i,i.return,r)}else{var a=Hn(i.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){xe(i,i.return,r)}}n&64&&Mp(i),n&512&&yl(i,i.return);break;case 3:if(zi(e,i),n&64&&(e=i.updateQueue,e!==null)){if(t=null,i.child!==null)switch(i.child.tag){case 27:case 5:t=i.child.stateNode;break;case 1:t=i.child.stateNode}try{Um(e,t)}catch(r){xe(i,i.return,r)}}break;case 27:t===null&&n&4&&Cp(i);case 26:case 5:zi(e,i),t===null&&n&4&&Lp(i),n&512&&yl(i,i.return);break;case 12:zi(e,i);break;case 31:zi(e,i),n&4&&Yp(e,i);break;case 13:zi(e,i),n&4&&Up(e,i),n&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=Fh.bind(null,i),p0(e,i))));break;case 22:if(n=i.memoizedState!==null||Ni,!n){t=t!==null&&t.memoizedState!==null||$e,a=Ni;var l=$e;Ni=n,($e=t)&&!l?Ai(e,i,(i.subtreeFlags&8772)!==0):zi(e,i),Ni=a,$e=l}break;case 30:break;default:zi(e,i)}}function Bp(e){var t=e.alternate;t!==null&&(e.alternate=null,Bp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Yo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ue=null,xt=!1;function Ei(e,t,i){for(i=i.child;i!==null;)_p(e,t,i),i=i.sibling}function _p(e,t,i){if(Ot&&typeof Ot.onCommitFiberUnmount=="function")try{Ot.onCommitFiberUnmount(Yl,i)}catch{}switch(i.tag){case 26:$e||di(i,t),Ei(e,t,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:$e||di(i,t);var n=Ue,a=xt;hn(i.type)&&(Ue=i.stateNode,xt=!1),Ei(e,t,i),xl(i.stateNode),Ue=n,xt=a;break;case 5:$e||di(i,t);case 6:if(n=Ue,a=xt,Ue=null,Ei(e,t,i),Ue=n,xt=a,Ue!==null)if(xt)try{(Ue.nodeType===9?Ue.body:Ue.nodeName==="HTML"?Ue.ownerDocument.body:Ue).removeChild(i.stateNode)}catch(l){xe(i,t,l)}else try{Ue.removeChild(i.stateNode)}catch(l){xe(i,t,l)}break;case 18:Ue!==null&&(xt?(e=Ue,Tf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),Ra(e)):Tf(Ue,i.stateNode));break;case 4:n=Ue,a=xt,Ue=i.stateNode.containerInfo,xt=!0,Ei(e,t,i),Ue=n,xt=a;break;case 0:case 11:case 14:case 15:gn(2,i,t),$e||gn(4,i,t),Ei(e,t,i);break;case 1:$e||(di(i,t),n=i.stateNode,typeof n.componentWillUnmount=="function"&&wp(i,t,n)),Ei(e,t,i);break;case 21:Ei(e,t,i);break;case 22:$e=(n=$e)||i.memoizedState!==null,Ei(e,t,i),$e=n;break;default:Ei(e,t,i)}}function Yp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ra(e)}catch(i){xe(t,t.return,i)}}}function Up(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ra(e)}catch(i){xe(t,t.return,i)}}function Vh(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new ff),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new ff),t;default:throw Error(E(435,e.tag))}}function yr(e,t){var i=Vh(e);t.forEach(function(n){if(!i.has(n)){i.add(n);var a=Wh.bind(null,e,n);n.then(a,a)}})}function bt(e,t){var i=t.deletions;if(i!==null)for(var n=0;n<i.length;n++){var a=i[n],l=e,r=t,u=r;e:for(;u!==null;){switch(u.tag){case 27:if(hn(u.type)){Ue=u.stateNode,xt=!1;break e}break;case 5:Ue=u.stateNode,xt=!1;break e;case 3:case 4:Ue=u.stateNode.containerInfo,xt=!0;break e}u=u.return}if(Ue===null)throw Error(E(160));_p(l,r,a),Ue=null,xt=!1,l=a.alternate,l!==null&&(l.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Hp(t,e),t=t.sibling}var ai=null;function Hp(e,t){var i=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:bt(t,e),vt(e),n&4&&(gn(3,e,e.return),Gl(3,e),gn(5,e,e.return));break;case 1:bt(t,e),vt(e),n&512&&($e||i===null||di(i,i.return)),n&64&&Ni&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:var a=ai;if(bt(t,e),vt(e),n&512&&($e||i===null||di(i,i.return)),n&4){var l=i!==null?i.memoizedState:null;if(n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null){e:{n=e.type,i=e.memoizedProps,a=a.ownerDocument||a;t:switch(n){case"title":l=a.getElementsByTagName("title")[0],(!l||l[Kl]||l[rt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(n),a.head.insertBefore(l,a.querySelector("head > title"))),ot(l,n,i),l[rt]=e,tt(l),n=l;break e;case"link":var r=Rf("link","href",a).get(n+(i.href||""));if(r){for(var u=0;u<r.length;u++)if(l=r[u],l.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&l.getAttribute("rel")===(i.rel==null?null:i.rel)&&l.getAttribute("title")===(i.title==null?null:i.title)&&l.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){r.splice(u,1);break t}}l=a.createElement(n),ot(l,n,i),a.head.appendChild(l);break;case"meta":if(r=Rf("meta","content",a).get(n+(i.content||""))){for(u=0;u<r.length;u++)if(l=r[u],l.getAttribute("content")===(i.content==null?null:""+i.content)&&l.getAttribute("name")===(i.name==null?null:i.name)&&l.getAttribute("property")===(i.property==null?null:i.property)&&l.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&l.getAttribute("charset")===(i.charSet==null?null:i.charSet)){r.splice(u,1);break t}}l=a.createElement(n),ot(l,n,i),a.head.appendChild(l);break;default:throw Error(E(468,n))}l[rt]=e,tt(l),n=l}e.stateNode=n}else Bf(a,e.type,e.stateNode);else e.stateNode=Cf(a,n,e.memoizedProps);else l!==n?(l===null?i.stateNode!==null&&(i=i.stateNode,i.parentNode.removeChild(i)):l.count--,n===null?Bf(a,e.type,e.stateNode):Cf(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&As(e,e.memoizedProps,i.memoizedProps)}break;case 27:bt(t,e),vt(e),n&512&&($e||i===null||di(i,i.return)),i!==null&&n&4&&As(e,e.memoizedProps,i.memoizedProps);break;case 5:if(bt(t,e),vt(e),n&512&&($e||i===null||di(i,i.return)),e.flags&32){a=e.stateNode;try{Aa(a,"")}catch(b){xe(e,e.return,b)}}n&4&&e.stateNode!=null&&(a=e.memoizedProps,As(e,a,i!==null?i.memoizedProps:a)),n&1024&&(Ns=!0);break;case 6:if(bt(t,e),vt(e),n&4){if(e.stateNode===null)throw Error(E(162));n=e.memoizedProps,i=e.stateNode;try{i.nodeValue=n}catch(b){xe(e,e.return,b)}}break;case 3:if(Br=null,a=ai,ai=su(t.containerInfo),bt(t,e),ai=a,vt(e),n&4&&i!==null&&i.memoizedState.isDehydrated)try{Ra(t.containerInfo)}catch(b){xe(e,e.return,b)}Ns&&(Ns=!1,Kp(e));break;case 4:n=ai,ai=su(e.stateNode.containerInfo),bt(t,e),vt(e),ai=n;break;case 12:bt(t,e),vt(e);break;case 31:bt(t,e),vt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,yr(e,n)));break;case 13:bt(t,e),vt(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Eu=Lt()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,yr(e,n)));break;case 22:a=e.memoizedState!==null;var s=i!==null&&i.memoizedState!==null,o=Ni,d=$e;if(Ni=o||a,$e=d||s,bt(t,e),$e=d,Ni=o,vt(e),n&8192)e:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(i===null||s||Ni||$e||Mn(e)),i=null,t=e;;){if(t.tag===5||t.tag===26){if(i===null){s=i=t;try{if(l=s.stateNode,a)r=l.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{u=s.stateNode;var y=s.memoizedProps.style,g=y!=null&&y.hasOwnProperty("display")?y.display:null;u.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(b){xe(s,s.return,b)}}}else if(t.tag===6){if(i===null){s=t;try{s.stateNode.nodeValue=a?"":s.memoizedProps}catch(b){xe(s,s.return,b)}}}else if(t.tag===18){if(i===null){s=t;try{var k=s.stateNode;a?Nf(k,!0):Nf(s.stateNode,!1)}catch(b){xe(s,s.return,b)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;i===t&&(i=null),t=t.return}i===t&&(i=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,yr(e,i))));break;case 19:bt(t,e),vt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,yr(e,n)));break;case 30:break;case 21:break;default:bt(t,e),vt(e)}}function vt(e){var t=e.flags;if(t&2){try{for(var i,n=e.return;n!==null;){if(Op(n)){i=n;break}n=n.return}if(i==null)throw Error(E(160));switch(i.tag){case 27:var a=i.stateNode,l=Ts(e);eu(e,l,a);break;case 5:var r=i.stateNode;i.flags&32&&(Aa(r,""),i.flags&=-33);var u=Ts(e);eu(e,u,r);break;case 3:case 4:var s=i.stateNode.containerInfo,o=Ts(e);ko(e,o,s);break;default:throw Error(E(161))}}catch(d){xe(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Kp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Kp(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function zi(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Rp(e,t.alternate,t),t=t.sibling}function Mn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:gn(4,t,t.return),Mn(t);break;case 1:di(t,t.return);var i=t.stateNode;typeof i.componentWillUnmount=="function"&&wp(t,t.return,i),Mn(t);break;case 27:xl(t.stateNode);case 26:case 5:di(t,t.return),Mn(t);break;case 22:t.memoizedState===null&&Mn(t);break;case 30:Mn(t);break;default:Mn(t)}e=e.sibling}}function Ai(e,t,i){for(i=i&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,a=e,l=t,r=l.flags;switch(l.tag){case 0:case 11:case 15:Ai(a,l,i),Gl(4,l);break;case 1:if(Ai(a,l,i),n=l,a=n.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(o){xe(n,n.return,o)}if(n=l,a=n.updateQueue,a!==null){var u=n.stateNode;try{var s=a.shared.hiddenCallbacks;if(s!==null)for(a.shared.hiddenCallbacks=null,a=0;a<s.length;a++)Ym(s[a],u)}catch(o){xe(n,n.return,o)}}i&&r&64&&Mp(l),yl(l,l.return);break;case 27:Cp(l);case 26:case 5:Ai(a,l,i),i&&n===null&&r&4&&Lp(l),yl(l,l.return);break;case 12:Ai(a,l,i);break;case 31:Ai(a,l,i),i&&r&4&&Yp(a,l);break;case 13:Ai(a,l,i),i&&r&4&&Up(a,l);break;case 22:l.memoizedState===null&&Ai(a,l,i),yl(l,l.return);break;case 30:break;default:Ai(a,l,i)}t=t.sibling}}function gc(e,t){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&Vl(i))}function kc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Vl(e))}function ni(e,t,i,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)jp(e,t,i,n),t=t.sibling}function jp(e,t,i,n){var a=t.flags;switch(t.tag){case 0:case 11:case 15:ni(e,t,i,n),a&2048&&Gl(9,t);break;case 1:ni(e,t,i,n);break;case 3:ni(e,t,i,n),a&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Vl(e)));break;case 12:if(a&2048){ni(e,t,i,n),e=t.stateNode;try{var l=t.memoizedProps,r=l.id,u=l.onPostCommit;typeof u=="function"&&u(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(s){xe(t,t.return,s)}}else ni(e,t,i,n);break;case 31:ni(e,t,i,n);break;case 13:ni(e,t,i,n);break;case 23:break;case 22:l=t.stateNode,r=t.alternate,t.memoizedState!==null?l._visibility&2?ni(e,t,i,n):hl(e,t):l._visibility&2?ni(e,t,i,n):(l._visibility|=2,na(e,t,i,n,(t.subtreeFlags&10256)!==0||!1)),a&2048&&gc(r,t);break;case 24:ni(e,t,i,n),a&2048&&kc(t.alternate,t);break;default:ni(e,t,i,n)}}function na(e,t,i,n,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,r=t,u=i,s=n,o=r.flags;switch(r.tag){case 0:case 11:case 15:na(l,r,u,s,a),Gl(8,r);break;case 23:break;case 22:var d=r.stateNode;r.memoizedState!==null?d._visibility&2?na(l,r,u,s,a):hl(l,r):(d._visibility|=2,na(l,r,u,s,a)),a&&o&2048&&gc(r.alternate,r);break;case 24:na(l,r,u,s,a),a&&o&2048&&kc(r.alternate,r);break;default:na(l,r,u,s,a)}t=t.sibling}}function hl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var i=e,n=t,a=n.flags;switch(n.tag){case 22:hl(i,n),a&2048&&gc(n.alternate,n);break;case 24:hl(i,n),a&2048&&kc(n.alternate,n);break;default:hl(i,n)}t=t.sibling}}var sl=8192;function ia(e,t,i){if(e.subtreeFlags&sl)for(e=e.child;e!==null;)Vp(e,t,i),e=e.sibling}function Vp(e,t,i){switch(e.tag){case 26:ia(e,t,i),e.flags&sl&&e.memoizedState!==null&&A0(i,ai,e.memoizedState,e.memoizedProps);break;case 5:ia(e,t,i);break;case 3:case 4:var n=ai;ai=su(e.stateNode.containerInfo),ia(e,t,i),ai=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=sl,sl=16777216,ia(e,t,i),sl=n):ia(e,t,i));break;default:ia(e,t,i)}}function qp(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function tl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var n=t[i];et=n,Xp(n,e)}qp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Gp(e),e=e.sibling}function Gp(e){switch(e.tag){case 0:case 11:case 15:tl(e),e.flags&2048&&gn(9,e,e.return);break;case 3:tl(e);break;case 12:tl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Cr(e)):tl(e);break;default:tl(e)}}function Cr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var n=t[i];et=n,Xp(n,e)}qp(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:gn(8,t,t.return),Cr(t);break;case 22:i=t.stateNode,i._visibility&2&&(i._visibility&=-3,Cr(t));break;default:Cr(t)}e=e.sibling}}function Xp(e,t){for(;et!==null;){var i=et;switch(i.tag){case 0:case 11:case 15:gn(8,i,t);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var n=i.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Vl(i.memoizedState.cache)}if(n=i.child,n!==null)n.return=i,et=n;else e:for(i=e;et!==null;){n=et;var a=n.sibling,l=n.return;if(Bp(n),n===i){et=null;break e}if(a!==null){a.return=l,et=a;break e}et=l}}}var qh={getCacheForType:function(e){var t=st(Qe),i=t.data.get(e);return i===void 0&&(i=e(),t.data.set(e,i)),i},cacheSignal:function(){return st(Qe).controller.signal}},Gh=typeof WeakMap=="function"?WeakMap:Map,ke=0,Ae=null,le=null,se=0,ve=0,Tt=null,en=!1,Ha=!1,yc=!1,Hi=0,Ve=0,kn=0,Rn=0,hc=0,wt=0,wa=0,bl=null,St=null,yo=!1,Eu=0,Zp=0,tu=1/0,iu=null,sn=null,We=0,on=null,La=null,Ri=0,ho=0,bo=null,$p=null,vl=0,vo=null;function Rt(){return(ke&2)!==0&&se!==0?se&-se:Z.T!==null?vc():im()}function Qp(){if(wt===0)if((se&536870912)===0||de){var e=ur;ur<<=1,(ur&3932160)===0&&(ur=262144),wt=e}else wt=536870912;return e=_t.current,e!==null&&(e.flags|=32),wt}function Dt(e,t,i){(e===Ae&&(ve===2||ve===9)||e.cancelPendingCommit!==null)&&(Oa(e,0),tn(e,se,wt,!1)),Hl(e,i),((ke&2)===0||e!==Ae)&&(e===Ae&&((ke&2)===0&&(Rn|=i),Ve===4&&tn(e,se,wt,!1)),pi(e))}function Jp(e,t,i){if((ke&6)!==0)throw Error(E(327));var n=!i&&(t&127)===0&&(t&e.expiredLanes)===0||Ul(e,t),a=n?$h(e,t):Ms(e,t,!0),l=n;do{if(a===0){Ha&&!n&&tn(e,t,0,!1);break}else{if(i=e.current.alternate,l&&!Xh(i)){a=Ms(e,t,!1),l=!1;continue}if(a===2){if(l=t,e.errorRecoveryDisabledLanes&l)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var u=e;a=bl;var s=u.current.memoizedState.isDehydrated;if(s&&(Oa(u,r).flags|=256),r=Ms(u,r,!1),r!==2){if(yc&&!s){u.errorRecoveryDisabledLanes|=l,Rn|=l,a=4;break e}l=St,St=a,l!==null&&(St===null?St=l:St.push.apply(St,l))}a=r}if(l=!1,a!==2)continue}}if(a===1){Oa(e,0),tn(e,t,0,!0);break}e:{switch(n=e,l=a,l){case 0:case 1:throw Error(E(345));case 4:if((t&4194048)!==t)break;case 6:tn(n,t,wt,!en);break e;case 2:St=null;break;case 3:case 5:break;default:throw Error(E(329))}if((t&62914560)===t&&(a=Eu+300-Lt(),10<a)){if(tn(n,t,wt,!en),mu(n,0,!0)!==0)break e;Ri=t,n.timeoutHandle=gg(mf.bind(null,n,i,St,iu,yo,t,wt,Rn,wa,en,l,"Throttled",-0,0),a);break e}mf(n,i,St,iu,yo,t,wt,Rn,wa,en,l,null,-0,0)}}break}while(!0);pi(e)}function mf(e,t,i,n,a,l,r,u,s,o,d,y,g,k){if(e.timeoutHandle=-1,y=t.subtreeFlags,y&8192||(y&16785408)===16785408){y={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:wi},Vp(t,l,y);var b=(l&62914560)===l?Eu-Lt():(l&4194048)===l?Zp-Lt():0;if(b=T0(y,b),b!==null){Ri=l,e.cancelPendingCommit=b(gf.bind(null,e,t,l,i,n,a,r,u,s,d,y,null,g,k)),tn(e,l,r,!o);return}}gf(e,t,l,i,n,a,r,u,s)}function Xh(e){for(var t=e;;){var i=t.tag;if((i===0||i===11||i===15)&&t.flags&16384&&(i=t.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var n=0;n<i.length;n++){var a=i[n],l=a.getSnapshot;a=a.value;try{if(!Bt(l(),a))return!1}catch{return!1}}if(i=t.child,t.subtreeFlags&16384&&i!==null)i.return=t,t=i;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function tn(e,t,i,n){t&=~hc,t&=~Rn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var a=t;0<a;){var l=31-Ct(a),r=1<<l;n[l]=-1,a&=~r}i!==0&&Pf(e,i,t)}function zu(){return(ke&6)===0?(Xl(0,!1),!1):!0}function bc(){if(le!==null){if(ve===0)var e=le.return;else e=le,Li=Gn=null,ac(e),xa=null,Nl=0,e=le;for(;e!==null;)Np(e.alternate,e),e=e.return;le=null}}function Oa(e,t){var i=e.timeoutHandle;i!==-1&&(e.timeoutHandle=-1,o0(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),Ri=0,bc(),Ae=e,le=i=Oi(e.current,null),se=t,ve=0,Tt=null,en=!1,Ha=Ul(e,t),yc=!1,wa=wt=hc=Rn=kn=Ve=0,St=bl=null,yo=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Ct(n),l=1<<a;t|=e[a],n&=~l}return Hi=t,yu(),i}function Fp(e,t){P=null,Z.H=wl,t===Ua||t===bu?(t=Gd(),ve=3):t===Wo?(t=Gd(),ve=4):ve=t===mc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Tt=t,le===null&&(Ve=1,Ir(e,Qt(t,e.current)))}function Wp(){var e=_t.current;return e===null?!0:(se&4194048)===se?Ft===null:(se&62914560)===se||(se&536870912)!==0?e===Ft:!1}function Ip(){var e=Z.H;return Z.H=wl,e===null?wl:e}function Pp(){var e=Z.A;return Z.A=qh,e}function nu(){Ve=4,en||(se&4194048)!==se&&_t.current!==null||(Ha=!0),(kn&134217727)===0&&(Rn&134217727)===0||Ae===null||tn(Ae,se,wt,!1)}function Ms(e,t,i){var n=ke;ke|=2;var a=Ip(),l=Pp();(Ae!==e||se!==t)&&(iu=null,Oa(e,t)),t=!1;var r=Ve;e:do try{if(ve!==0&&le!==null){var u=le,s=Tt;switch(ve){case 8:bc(),r=6;break e;case 3:case 2:case 9:case 6:_t.current===null&&(t=!0);var o=ve;if(ve=0,Tt=null,ka(e,u,s,o),i&&Ha){r=0;break e}break;default:o=ve,ve=0,Tt=null,ka(e,u,s,o)}}Zh(),r=Ve;break}catch(d){Fp(e,d)}while(!0);return t&&e.shellSuspendCounter++,Li=Gn=null,ke=n,Z.H=a,Z.A=l,le===null&&(Ae=null,se=0,yu()),r}function Zh(){for(;le!==null;)eg(le)}function $h(e,t){var i=ke;ke|=2;var n=Ip(),a=Pp();Ae!==e||se!==t?(iu=null,tu=Lt()+500,Oa(e,t)):Ha=Ul(e,t);e:do try{if(ve!==0&&le!==null){t=le;var l=Tt;t:switch(ve){case 1:ve=0,Tt=null,ka(e,t,l,1);break;case 2:case 9:if(qd(l)){ve=0,Tt=null,pf(t);break}t=function(){ve!==2&&ve!==9||Ae!==e||(ve=7),pi(e)},l.then(t,t);break e;case 3:ve=7;break e;case 4:ve=5;break e;case 7:qd(l)?(ve=0,Tt=null,pf(t)):(ve=0,Tt=null,ka(e,t,l,7));break;case 5:var r=null;switch(le.tag){case 26:r=le.memoizedState;case 5:case 27:var u=le;if(r?vg(r):u.stateNode.complete){ve=0,Tt=null;var s=u.sibling;if(s!==null)le=s;else{var o=u.return;o!==null?(le=o,Au(o)):le=null}break t}}ve=0,Tt=null,ka(e,t,l,5);break;case 6:ve=0,Tt=null,ka(e,t,l,6);break;case 8:bc(),Ve=6;break e;default:throw Error(E(462))}}Qh();break}catch(d){Fp(e,d)}while(!0);return Li=Gn=null,Z.H=n,Z.A=a,ke=i,le!==null?0:(Ae=null,se=0,yu(),Ve)}function Qh(){for(;le!==null&&!yy();)eg(le)}function eg(e){var t=Tp(e.alternate,e,Hi);e.memoizedProps=e.pendingProps,t===null?Au(e):le=t}function pf(e){var t=e,i=t.alternate;switch(t.tag){case 15:case 0:t=uf(i,t,t.pendingProps,t.type,void 0,se);break;case 11:t=uf(i,t,t.pendingProps,t.type.render,t.ref,se);break;case 5:ac(t);default:Np(i,t),t=le=Nm(t,Hi),t=Tp(i,t,Hi)}e.memoizedProps=e.pendingProps,t===null?Au(e):le=t}function ka(e,t,i,n){Li=Gn=null,ac(t),xa=null,Nl=0;var a=t.return;try{if(_h(e,a,t,i,se)){Ve=1,Ir(e,Qt(i,e.current)),le=null;return}}catch(l){if(a!==null)throw le=a,l;Ve=1,Ir(e,Qt(i,e.current)),le=null;return}t.flags&32768?(de||n===1?e=!0:Ha||(se&536870912)!==0?e=!1:(en=e=!0,(n===2||n===9||n===3||n===6)&&(n=_t.current,n!==null&&n.tag===13&&(n.flags|=16384))),tg(t,e)):Au(t)}function Au(e){var t=e;do{if((t.flags&32768)!==0){tg(t,en);return}e=t.return;var i=Hh(t.alternate,t,Hi);if(i!==null){le=i;return}if(t=t.sibling,t!==null){le=t;return}le=t=e}while(t!==null);Ve===0&&(Ve=5)}function tg(e,t){do{var i=Kh(e.alternate,e);if(i!==null){i.flags&=32767,le=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!t&&(e=e.sibling,e!==null)){le=e;return}le=e=i}while(e!==null);Ve=6,le=null}function gf(e,t,i,n,a,l,r,u,s){e.cancelPendingCommit=null;do Tu();while(We!==0);if((ke&6)!==0)throw Error(E(327));if(t!==null){if(t===e.current)throw Error(E(177));if(l=t.lanes|t.childLanes,l|=Go,Ty(e,i,l,r,u,s),e===Ae&&(le=Ae=null,se=0),La=t,on=e,Ri=i,ho=l,bo=a,$p=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Ih(jr,function(){return rg(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=Z.T,Z.T=null,a=ye.p,ye.p=2,r=ke,ke|=4;try{jh(e,t,i)}finally{ke=r,ye.p=a,Z.T=n}}We=1,ig(),ng(),ag()}}function ig(){if(We===1){We=0;var e=on,t=La,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Z.T,Z.T=null;var n=ye.p;ye.p=2;var a=ke;ke|=4;try{Hp(t,e);var l=Eo,r=vm(e.containerInfo),u=l.focusedElem,s=l.selectionRange;if(r!==u&&u&&u.ownerDocument&&bm(u.ownerDocument.documentElement,u)){if(s!==null&&qo(u)){var o=s.start,d=s.end;if(d===void 0&&(d=o),"selectionStart"in u)u.selectionStart=o,u.selectionEnd=Math.min(d,u.value.length);else{var y=u.ownerDocument||document,g=y&&y.defaultView||window;if(g.getSelection){var k=g.getSelection(),b=u.textContent.length,w=Math.min(s.start,b),R=s.end===void 0?w:Math.min(s.end,b);!k.extend&&w>R&&(r=R,R=w,w=r);var m=_d(u,w),c=_d(u,R);if(m&&c&&(k.rangeCount!==1||k.anchorNode!==m.node||k.anchorOffset!==m.offset||k.focusNode!==c.node||k.focusOffset!==c.offset)){var f=y.createRange();f.setStart(m.node,m.offset),k.removeAllRanges(),w>R?(k.addRange(f),k.extend(c.node,c.offset)):(f.setEnd(c.node,c.offset),k.addRange(f))}}}}for(y=[],k=u;k=k.parentNode;)k.nodeType===1&&y.push({element:k,left:k.scrollLeft,top:k.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<y.length;u++){var h=y[u];h.element.scrollLeft=h.left,h.element.scrollTop=h.top}}du=!!Do,Eo=Do=null}finally{ke=a,ye.p=n,Z.T=i}}e.current=t,We=2}}function ng(){if(We===2){We=0;var e=on,t=La,i=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||i){i=Z.T,Z.T=null;var n=ye.p;ye.p=2;var a=ke;ke|=4;try{Rp(e,t.alternate,t)}finally{ke=a,ye.p=n,Z.T=i}}We=3}}function ag(){if(We===4||We===3){We=0,hy();var e=on,t=La,i=Ri,n=$p;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?We=5:(We=0,La=on=null,lg(e,e.pendingLanes));var a=e.pendingLanes;if(a===0&&(sn=null),_o(i),t=t.stateNode,Ot&&typeof Ot.onCommitFiberRoot=="function")try{Ot.onCommitFiberRoot(Yl,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=Z.T,a=ye.p,ye.p=2,Z.T=null;try{for(var l=e.onRecoverableError,r=0;r<n.length;r++){var u=n[r];l(u.value,{componentStack:u.stack})}}finally{Z.T=t,ye.p=a}}(Ri&3)!==0&&Tu(),pi(e),a=e.pendingLanes,(i&261930)!==0&&(a&42)!==0?e===vo?vl++:(vl=0,vo=e):vl=0,Xl(0,!1)}}function lg(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Vl(t)))}function Tu(){return ig(),ng(),ag(),rg()}function rg(){if(We!==5)return!1;var e=on,t=ho;ho=0;var i=_o(Ri),n=Z.T,a=ye.p;try{ye.p=32>i?32:i,Z.T=null,i=bo,bo=null;var l=on,r=Ri;if(We=0,La=on=null,Ri=0,(ke&6)!==0)throw Error(E(331));var u=ke;if(ke|=4,Gp(l.current),jp(l,l.current,r,i),ke=u,Xl(0,!1),Ot&&typeof Ot.onPostCommitFiberRoot=="function")try{Ot.onPostCommitFiberRoot(Yl,l)}catch{}return!0}finally{ye.p=a,Z.T=n,lg(e,t)}}function kf(e,t,i){t=Qt(i,t),t=mo(e.stateNode,t,2),e=un(e,t,2),e!==null&&(Hl(e,2),pi(e))}function xe(e,t,i){if(e.tag===3)kf(e,e,i);else for(;t!==null;){if(t.tag===3){kf(t,e,i);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(sn===null||!sn.has(n))){e=Qt(i,e),i=xp(2),n=un(t,i,2),n!==null&&(Sp(i,n,t,e),Hl(n,2),pi(n));break}}t=t.return}}function ws(e,t,i){var n=e.pingCache;if(n===null){n=e.pingCache=new Gh;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(i)||(yc=!0,a.add(i),e=Jh.bind(null,e,t,i),t.then(e,e))}function Jh(e,t,i){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,Ae===e&&(se&i)===i&&(Ve===4||Ve===3&&(se&62914560)===se&&300>Lt()-Eu?(ke&2)===0&&Oa(e,0):hc|=i,wa===se&&(wa=0)),pi(e)}function ug(e,t){t===0&&(t=If()),e=qn(e,t),e!==null&&(Hl(e,t),pi(e))}function Fh(e){var t=e.memoizedState,i=0;t!==null&&(i=t.retryLane),ug(e,i)}function Wh(e,t){var i=0;switch(e.tag){case 31:case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(i=a.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(E(314))}n!==null&&n.delete(t),ug(e,i)}function Ih(e,t){return Ro(e,t)}var au=null,aa=null,xo=!1,lu=!1,Ls=!1,nn=0;function pi(e){e!==aa&&e.next===null&&(aa===null?au=aa=e:aa=aa.next=e),lu=!0,xo||(xo=!0,e0())}function Xl(e,t){if(!Ls&&lu){Ls=!0;do for(var i=!1,n=au;n!==null;){if(!t)if(e!==0){var a=n.pendingLanes;if(a===0)var l=0;else{var r=n.suspendedLanes,u=n.pingedLanes;l=(1<<31-Ct(42|e)+1)-1,l&=a&~(r&~u),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(i=!0,yf(n,l))}else l=se,l=mu(n,n===Ae?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(l&3)===0||Ul(n,l)||(i=!0,yf(n,l));n=n.next}while(i);Ls=!1}}function Ph(){sg()}function sg(){lu=xo=!1;var e=0;nn!==0&&s0()&&(e=nn);for(var t=Lt(),i=null,n=au;n!==null;){var a=n.next,l=og(n,t);l===0?(n.next=null,i===null?au=a:i.next=a,a===null&&(aa=i)):(i=n,(e!==0||(l&3)!==0)&&(lu=!0)),n=a}We!==0&&We!==5||Xl(e,!1),nn!==0&&(nn=0)}function og(e,t){for(var i=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var r=31-Ct(l),u=1<<r,s=a[r];s===-1?((u&i)===0||(u&n)!==0)&&(a[r]=Ay(u,t)):s<=t&&(e.expiredLanes|=u),l&=~u}if(t=Ae,i=se,i=mu(e,e===t?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,i===0||e===t&&(ve===2||ve===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&rs(n),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||Ul(e,i)){if(t=i&-i,t===e.callbackPriority)return t;switch(n!==null&&rs(n),_o(i)){case 2:case 8:i=Ff;break;case 32:i=jr;break;case 268435456:i=Wf;break;default:i=jr}return n=cg.bind(null,e),i=Ro(i,n),e.callbackPriority=t,e.callbackNode=i,t}return n!==null&&n!==null&&rs(n),e.callbackPriority=2,e.callbackNode=null,2}function cg(e,t){if(We!==0&&We!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(Tu()&&e.callbackNode!==i)return null;var n=se;return n=mu(e,e===Ae?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Jp(e,n,t),og(e,Lt()),e.callbackNode!=null&&e.callbackNode===i?cg.bind(null,e):null)}function yf(e,t){if(Tu())return null;Jp(e,t,!0)}function e0(){c0(function(){(ke&6)!==0?Ro(Jf,Ph):sg()})}function vc(){if(nn===0){var e=Ta;e===0&&(e=rr,rr<<=1,(rr&261888)===0&&(rr=256)),nn=e}return nn}function hf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Er(""+e)}function bf(e,t){var i=t.ownerDocument.createElement("input");return i.name=t.name,i.value=t.value,e.id&&i.setAttribute("form",e.id),t.parentNode.insertBefore(i,t),e=new FormData(e),i.parentNode.removeChild(i),e}function t0(e,t,i,n,a){if(t==="submit"&&i&&i.stateNode===a){var l=hf((a[Et]||null).action),r=n.submitter;r&&(t=(t=r[Et]||null)?hf(t.formAction):r.getAttribute("formAction"),t!==null&&(l=t,r=null));var u=new pu("action","action",null,n,a);e.push({event:u,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(nn!==0){var s=r?bf(a,r):new FormData(a);co(i,{pending:!0,data:s,method:a.method,action:l},null,s)}}else typeof l=="function"&&(u.preventDefault(),s=r?bf(a,r):new FormData(a),co(i,{pending:!0,data:s,method:a.method,action:l},l,s))},currentTarget:a}]})}}for(hr=0;hr<Is.length;hr++)br=Is[hr],vf=br.toLowerCase(),xf=br[0].toUpperCase()+br.slice(1),li(vf,"on"+xf);var br,vf,xf,hr;li(Sm,"onAnimationEnd");li(Dm,"onAnimationIteration");li(Em,"onAnimationStart");li("dblclick","onDoubleClick");li("focusin","onFocus");li("focusout","onBlur");li(bh,"onTransitionRun");li(vh,"onTransitionStart");li(xh,"onTransitionCancel");li(zm,"onTransitionEnd");za("onMouseEnter",["mouseout","mouseover"]);za("onMouseLeave",["mouseout","mouseover"]);za("onPointerEnter",["pointerout","pointerover"]);za("onPointerLeave",["pointerout","pointerover"]);Kn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Kn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Kn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Kn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Kn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Kn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ll="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),i0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ll));function dg(e,t){t=(t&4)!==0;for(var i=0;i<e.length;i++){var n=e[i],a=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var r=n.length-1;0<=r;r--){var u=n[r],s=u.instance,o=u.currentTarget;if(u=u.listener,s!==l&&a.isPropagationStopped())break e;l=u,a.currentTarget=o;try{l(a)}catch(d){qr(d)}a.currentTarget=null,l=s}else for(r=0;r<n.length;r++){if(u=n[r],s=u.instance,o=u.currentTarget,u=u.listener,s!==l&&a.isPropagationStopped())break e;l=u,a.currentTarget=o;try{l(a)}catch(d){qr(d)}a.currentTarget=null,l=s}}}}function ae(e,t){var i=t[Gs];i===void 0&&(i=t[Gs]=new Set);var n=e+"__bubble";i.has(n)||(fg(t,e,2,!1),i.add(n))}function Os(e,t,i){var n=0;t&&(n|=4),fg(i,e,n,t)}var vr="_reactListening"+Math.random().toString(36).slice(2);function xc(e){if(!e[vr]){e[vr]=!0,nm.forEach(function(i){i!=="selectionchange"&&(i0.has(i)||Os(i,!1,e),Os(i,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[vr]||(t[vr]=!0,Os("selectionchange",!1,t))}}function fg(e,t,i,n){switch(zg(t)){case 2:var a=w0;break;case 8:a=L0;break;default:a=zc}i=a.bind(null,t,i,e),a=void 0,!Js||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,i,{capture:!0,passive:a}):e.addEventListener(t,i,!0):a!==void 0?e.addEventListener(t,i,{passive:a}):e.addEventListener(t,i,!1)}function Cs(e,t,i,n,a){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var u=n.stateNode.containerInfo;if(u===a)break;if(r===4)for(r=n.return;r!==null;){var s=r.tag;if((s===3||s===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;u!==null;){if(r=ua(u),r===null)return;if(s=r.tag,s===5||s===6||s===26||s===27){n=l=r;continue e}u=u.parentNode}}n=n.return}dm(function(){var o=l,d=Ho(i),y=[];e:{var g=Am.get(e);if(g!==void 0){var k=pu,b=e;switch(e){case"keypress":if(Ar(i)===0)break e;case"keydown":case"keyup":k=Wy;break;case"focusin":b="focus",k=ds;break;case"focusout":b="blur",k=ds;break;case"beforeblur":case"afterblur":k=ds;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=Td;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=Hy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=eh;break;case Sm:case Dm:case Em:k=Vy;break;case zm:k=ih;break;case"scroll":case"scrollend":k=Yy;break;case"wheel":k=ah;break;case"copy":case"cut":case"paste":k=Gy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=Md;break;case"toggle":case"beforetoggle":k=rh}var w=(t&4)!==0,R=!w&&(e==="scroll"||e==="scrollend"),m=w?g!==null?g+"Capture":null:g;w=[];for(var c=o,f;c!==null;){var h=c;if(f=h.stateNode,h=h.tag,h!==5&&h!==26&&h!==27||f===null||m===null||(h=Dl(c,m),h!=null&&w.push(Ol(c,h,f))),R)break;c=c.return}0<w.length&&(g=new k(g,b,null,i,d),y.push({event:g,listeners:w}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",g&&i!==Qs&&(b=i.relatedTarget||i.fromElement)&&(ua(b)||b[Ba]))break e;if((k||g)&&(g=d.window===d?d:(g=d.ownerDocument)?g.defaultView||g.parentWindow:window,k?(b=i.relatedTarget||i.toElement,k=o,b=b?ua(b):null,b!==null&&(R=_l(b),w=b.tag,b!==R||w!==5&&w!==27&&w!==6)&&(b=null)):(k=null,b=o),k!==b)){if(w=Td,h="onMouseLeave",m="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(w=Md,h="onPointerLeave",m="onPointerEnter",c="pointer"),R=k==null?g:rl(k),f=b==null?g:rl(b),g=new w(h,c+"leave",k,i,d),g.target=R,g.relatedTarget=f,h=null,ua(d)===o&&(w=new w(m,c+"enter",b,i,d),w.target=f,w.relatedTarget=R,h=w),R=h,k&&b)t:{for(w=n0,m=k,c=b,f=0,h=m;h;h=w(h))f++;h=0;for(var T=c;T;T=w(T))h++;for(;0<f-h;)m=w(m),f--;for(;0<h-f;)c=w(c),h--;for(;f--;){if(m===c||c!==null&&m===c.alternate){w=m;break t}m=w(m),c=w(c)}w=null}else w=null;k!==null&&Sf(y,g,k,w,!1),b!==null&&R!==null&&Sf(y,R,b,w,!0)}}e:{if(g=o?rl(o):window,k=g.nodeName&&g.nodeName.toLowerCase(),k==="select"||k==="input"&&g.type==="file")var D=Cd;else if(Od(g))if(ym)D=kh;else{D=ph;var z=mh}else k=g.nodeName,!k||k.toLowerCase()!=="input"||g.type!=="checkbox"&&g.type!=="radio"?o&&Uo(o.elementType)&&(D=Cd):D=gh;if(D&&(D=D(e,o))){km(y,D,i,d);break e}z&&z(e,g,o),e==="focusout"&&o&&g.type==="number"&&o.memoizedProps.value!=null&&$s(g,"number",g.value)}switch(z=o?rl(o):window,e){case"focusin":(Od(z)||z.contentEditable==="true")&&(ca=z,Fs=o,dl=null);break;case"focusout":dl=Fs=ca=null;break;case"mousedown":Ws=!0;break;case"contextmenu":case"mouseup":case"dragend":Ws=!1,Yd(y,i,d);break;case"selectionchange":if(hh)break;case"keydown":case"keyup":Yd(y,i,d)}var O;if(Vo)e:{switch(e){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else oa?pm(e,i)&&(x="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(x="onCompositionStart");x&&(mm&&i.locale!=="ko"&&(oa||x!=="onCompositionStart"?x==="onCompositionEnd"&&oa&&(O=fm()):(Pi=d,Ko="value"in Pi?Pi.value:Pi.textContent,oa=!0)),z=ru(o,x),0<z.length&&(x=new Nd(x,e,null,i,d),y.push({event:x,listeners:z}),O?x.data=O:(O=gm(i),O!==null&&(x.data=O)))),(O=sh?oh(e,i):ch(e,i))&&(x=ru(o,"onBeforeInput"),0<x.length&&(z=new Nd("onBeforeInput","beforeinput",null,i,d),y.push({event:z,listeners:x}),z.data=O)),t0(y,e,o,i,d)}dg(y,t)})}function Ol(e,t,i){return{instance:e,listener:t,currentTarget:i}}function ru(e,t){for(var i=t+"Capture",n=[];e!==null;){var a=e,l=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||l===null||(a=Dl(e,i),a!=null&&n.unshift(Ol(e,a,l)),a=Dl(e,t),a!=null&&n.push(Ol(e,a,l))),e.tag===3)return n;e=e.return}return[]}function n0(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Sf(e,t,i,n,a){for(var l=t._reactName,r=[];i!==null&&i!==n;){var u=i,s=u.alternate,o=u.stateNode;if(u=u.tag,s!==null&&s===n)break;u!==5&&u!==26&&u!==27||o===null||(s=o,a?(o=Dl(i,l),o!=null&&r.unshift(Ol(i,o,s))):a||(o=Dl(i,l),o!=null&&r.push(Ol(i,o,s)))),i=i.return}r.length!==0&&e.push({event:t,listeners:r})}var a0=/\r\n?/g,l0=/\u0000|\uFFFD/g;function Df(e){return(typeof e=="string"?e:""+e).replace(a0,`
`).replace(l0,"")}function mg(e,t){return t=Df(t),Df(e)===t}function De(e,t,i,n,a,l){switch(i){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||Aa(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&Aa(e,""+n);break;case"className":or(e,"class",n);break;case"tabIndex":or(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":or(e,i,n);break;case"style":cm(e,n,l);break;case"data":if(t!=="object"){or(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||i!=="href")){e.removeAttribute(i);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(i);break}n=Er(""+n),e.setAttribute(i,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(i==="formAction"?(t!=="input"&&De(e,t,"name",a.name,a,null),De(e,t,"formEncType",a.formEncType,a,null),De(e,t,"formMethod",a.formMethod,a,null),De(e,t,"formTarget",a.formTarget,a,null)):(De(e,t,"encType",a.encType,a,null),De(e,t,"method",a.method,a,null),De(e,t,"target",a.target,a,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(i);break}n=Er(""+n),e.setAttribute(i,n);break;case"onClick":n!=null&&(e.onclick=wi);break;case"onScroll":n!=null&&ae("scroll",e);break;case"onScrollEnd":n!=null&&ae("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(E(61));if(i=n.__html,i!=null){if(a.children!=null)throw Error(E(60));e.innerHTML=i}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}i=Er(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,""+n):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":n===!0?e.setAttribute(i,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,n):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(i,n):e.removeAttribute(i);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(i):e.setAttribute(i,n);break;case"popover":ae("beforetoggle",e),ae("toggle",e),Dr(e,"popover",n);break;case"xlinkActuate":Si(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Si(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Si(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Si(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Si(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Si(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Si(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Si(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Si(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Dr(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(i=By.get(i)||i,Dr(e,i,n))}}function So(e,t,i,n,a,l){switch(i){case"style":cm(e,n,l);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(E(61));if(i=n.__html,i!=null){if(a.children!=null)throw Error(E(60));e.innerHTML=i}}break;case"children":typeof n=="string"?Aa(e,n):(typeof n=="number"||typeof n=="bigint")&&Aa(e,""+n);break;case"onScroll":n!=null&&ae("scroll",e);break;case"onScrollEnd":n!=null&&ae("scrollend",e);break;case"onClick":n!=null&&(e.onclick=wi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!am.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(a=i.endsWith("Capture"),t=i.slice(2,a?i.length-7:void 0),l=e[Et]||null,l=l!=null?l[i]:null,typeof l=="function"&&e.removeEventListener(t,l,a),typeof n=="function")){typeof l!="function"&&l!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(t,n,a);break e}i in e?e[i]=n:n===!0?e.setAttribute(i,""):Dr(e,i,n)}}}function ot(e,t,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ae("error",e),ae("load",e);var n=!1,a=!1,l;for(l in i)if(i.hasOwnProperty(l)){var r=i[l];if(r!=null)switch(l){case"src":n=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(E(137,t));default:De(e,t,l,r,i,null)}}a&&De(e,t,"srcSet",i.srcSet,i,null),n&&De(e,t,"src",i.src,i,null);return;case"input":ae("invalid",e);var u=l=r=a=null,s=null,o=null;for(n in i)if(i.hasOwnProperty(n)){var d=i[n];if(d!=null)switch(n){case"name":a=d;break;case"type":r=d;break;case"checked":s=d;break;case"defaultChecked":o=d;break;case"value":l=d;break;case"defaultValue":u=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(E(137,t));break;default:De(e,t,n,d,i,null)}}um(e,l,u,s,o,r,a,!1);return;case"select":ae("invalid",e),n=r=l=null;for(a in i)if(i.hasOwnProperty(a)&&(u=i[a],u!=null))switch(a){case"value":l=u;break;case"defaultValue":r=u;break;case"multiple":n=u;default:De(e,t,a,u,i,null)}t=l,i=r,e.multiple=!!n,t!=null?ha(e,!!n,t,!1):i!=null&&ha(e,!!n,i,!0);return;case"textarea":ae("invalid",e),l=a=n=null;for(r in i)if(i.hasOwnProperty(r)&&(u=i[r],u!=null))switch(r){case"value":n=u;break;case"defaultValue":a=u;break;case"children":l=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(E(91));break;default:De(e,t,r,u,i,null)}om(e,n,a,l);return;case"option":for(s in i)i.hasOwnProperty(s)&&(n=i[s],n!=null)&&(s==="selected"?e.selected=n&&typeof n!="function"&&typeof n!="symbol":De(e,t,s,n,i,null));return;case"dialog":ae("beforetoggle",e),ae("toggle",e),ae("cancel",e),ae("close",e);break;case"iframe":case"object":ae("load",e);break;case"video":case"audio":for(n=0;n<Ll.length;n++)ae(Ll[n],e);break;case"image":ae("error",e),ae("load",e);break;case"details":ae("toggle",e);break;case"embed":case"source":case"link":ae("error",e),ae("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(o in i)if(i.hasOwnProperty(o)&&(n=i[o],n!=null))switch(o){case"children":case"dangerouslySetInnerHTML":throw Error(E(137,t));default:De(e,t,o,n,i,null)}return;default:if(Uo(t)){for(d in i)i.hasOwnProperty(d)&&(n=i[d],n!==void 0&&So(e,t,d,n,i,void 0));return}}for(u in i)i.hasOwnProperty(u)&&(n=i[u],n!=null&&De(e,t,u,n,i,null))}function r0(e,t,i,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,l=null,r=null,u=null,s=null,o=null,d=null;for(k in i){var y=i[k];if(i.hasOwnProperty(k)&&y!=null)switch(k){case"checked":break;case"value":break;case"defaultValue":s=y;default:n.hasOwnProperty(k)||De(e,t,k,null,n,y)}}for(var g in n){var k=n[g];if(y=i[g],n.hasOwnProperty(g)&&(k!=null||y!=null))switch(g){case"type":l=k;break;case"name":a=k;break;case"checked":o=k;break;case"defaultChecked":d=k;break;case"value":r=k;break;case"defaultValue":u=k;break;case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(E(137,t));break;default:k!==y&&De(e,t,g,k,n,y)}}Zs(e,r,u,s,o,d,l,a);return;case"select":k=r=u=g=null;for(l in i)if(s=i[l],i.hasOwnProperty(l)&&s!=null)switch(l){case"value":break;case"multiple":k=s;default:n.hasOwnProperty(l)||De(e,t,l,null,n,s)}for(a in n)if(l=n[a],s=i[a],n.hasOwnProperty(a)&&(l!=null||s!=null))switch(a){case"value":g=l;break;case"defaultValue":u=l;break;case"multiple":r=l;default:l!==s&&De(e,t,a,l,n,s)}t=u,i=r,n=k,g!=null?ha(e,!!i,g,!1):!!n!=!!i&&(t!=null?ha(e,!!i,t,!0):ha(e,!!i,i?[]:"",!1));return;case"textarea":k=g=null;for(u in i)if(a=i[u],i.hasOwnProperty(u)&&a!=null&&!n.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:De(e,t,u,null,n,a)}for(r in n)if(a=n[r],l=i[r],n.hasOwnProperty(r)&&(a!=null||l!=null))switch(r){case"value":g=a;break;case"defaultValue":k=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(E(91));break;default:a!==l&&De(e,t,r,a,n,l)}sm(e,g,k);return;case"option":for(var b in i)g=i[b],i.hasOwnProperty(b)&&g!=null&&!n.hasOwnProperty(b)&&(b==="selected"?e.selected=!1:De(e,t,b,null,n,g));for(s in n)g=n[s],k=i[s],n.hasOwnProperty(s)&&g!==k&&(g!=null||k!=null)&&(s==="selected"?e.selected=g&&typeof g!="function"&&typeof g!="symbol":De(e,t,s,g,n,k));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var w in i)g=i[w],i.hasOwnProperty(w)&&g!=null&&!n.hasOwnProperty(w)&&De(e,t,w,null,n,g);for(o in n)if(g=n[o],k=i[o],n.hasOwnProperty(o)&&g!==k&&(g!=null||k!=null))switch(o){case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(E(137,t));break;default:De(e,t,o,g,n,k)}return;default:if(Uo(t)){for(var R in i)g=i[R],i.hasOwnProperty(R)&&g!==void 0&&!n.hasOwnProperty(R)&&So(e,t,R,void 0,n,g);for(d in n)g=n[d],k=i[d],!n.hasOwnProperty(d)||g===k||g===void 0&&k===void 0||So(e,t,d,g,n,k);return}}for(var m in i)g=i[m],i.hasOwnProperty(m)&&g!=null&&!n.hasOwnProperty(m)&&De(e,t,m,null,n,g);for(y in n)g=n[y],k=i[y],!n.hasOwnProperty(y)||g===k||g==null&&k==null||De(e,t,y,g,n,k)}function Ef(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function u0(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,i=performance.getEntriesByType("resource"),n=0;n<i.length;n++){var a=i[n],l=a.transferSize,r=a.initiatorType,u=a.duration;if(l&&u&&Ef(r)){for(r=0,u=a.responseEnd,n+=1;n<i.length;n++){var s=i[n],o=s.startTime;if(o>u)break;var d=s.transferSize,y=s.initiatorType;d&&Ef(y)&&(s=s.responseEnd,r+=d*(s<u?1:(u-o)/(s-o)))}if(--n,t+=8*(l+r)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Do=null,Eo=null;function uu(e){return e.nodeType===9?e:e.ownerDocument}function zf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function pg(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function zo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Rs=null;function s0(){var e=window.event;return e&&e.type==="popstate"?e===Rs?!1:(Rs=e,!0):(Rs=null,!1)}var gg=typeof setTimeout=="function"?setTimeout:void 0,o0=typeof clearTimeout=="function"?clearTimeout:void 0,Af=typeof Promise=="function"?Promise:void 0,c0=typeof queueMicrotask=="function"?queueMicrotask:typeof Af<"u"?function(e){return Af.resolve(null).then(e).catch(d0)}:gg;function d0(e){setTimeout(function(){throw e})}function hn(e){return e==="head"}function Tf(e,t){var i=t,n=0;do{var a=i.nextSibling;if(e.removeChild(i),a&&a.nodeType===8)if(i=a.data,i==="/$"||i==="/&"){if(n===0){e.removeChild(a),Ra(t);return}n--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")n++;else if(i==="html")xl(e.ownerDocument.documentElement);else if(i==="head"){i=e.ownerDocument.head,xl(i);for(var l=i.firstChild;l;){var r=l.nextSibling,u=l.nodeName;l[Kl]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&l.rel.toLowerCase()==="stylesheet"||i.removeChild(l),l=r}}else i==="body"&&xl(e.ownerDocument.body);i=a}while(i);Ra(t)}function Nf(e,t){var i=e;e=0;do{var n=i.nextSibling;if(i.nodeType===1?t?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(t?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),n&&n.nodeType===8)if(i=n.data,i==="/$"){if(e===0)break;e--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||e++;i=n}while(i)}function Ao(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var i=t;switch(t=t.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Ao(i),Yo(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function f0(e,t,i,n){for(;e.nodeType===1;){var a=i;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Kl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=Wt(e.nextSibling),e===null)break}return null}function m0(e,t,i){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=Wt(e.nextSibling),e===null))return null;return e}function kg(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Wt(e.nextSibling),e===null))return null;return e}function To(e){return e.data==="$?"||e.data==="$~"}function No(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function p0(e,t){var i=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||i.readyState!=="loading")t();else{var n=function(){t(),i.removeEventListener("DOMContentLoaded",n)};i.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Wt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Mo=null;function Mf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"||i==="/&"){if(t===0)return Wt(e.nextSibling);t--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||t++}e=e.nextSibling}return null}function wf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(t===0)return e;t--}else i!=="/$"&&i!=="/&"||t++}e=e.previousSibling}return null}function yg(e,t,i){switch(t=uu(i),e){case"html":if(e=t.documentElement,!e)throw Error(E(452));return e;case"head":if(e=t.head,!e)throw Error(E(453));return e;case"body":if(e=t.body,!e)throw Error(E(454));return e;default:throw Error(E(451))}}function xl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Yo(e)}var It=new Map,Lf=new Set;function su(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Ki=ye.d;ye.d={f:g0,r:k0,D:y0,C:h0,L:b0,m:v0,X:S0,S:x0,M:D0};function g0(){var e=Ki.f(),t=zu();return e||t}function k0(e){var t=_a(e);t!==null&&t.tag===5&&t.type==="form"?cp(t):Ki.r(e)}var Ka=typeof document>"u"?null:document;function hg(e,t,i){var n=Ka;if(n&&typeof t=="string"&&t){var a=$t(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof i=="string"&&(a+='[crossorigin="'+i+'"]'),Lf.has(a)||(Lf.add(a),e={rel:e,crossOrigin:i,href:t},n.querySelector(a)===null&&(t=n.createElement("link"),ot(t,"link",e),tt(t),n.head.appendChild(t)))}}function y0(e){Ki.D(e),hg("dns-prefetch",e,null)}function h0(e,t){Ki.C(e,t),hg("preconnect",e,t)}function b0(e,t,i){Ki.L(e,t,i);var n=Ka;if(n&&e&&t){var a='link[rel="preload"][as="'+$t(t)+'"]';t==="image"&&i&&i.imageSrcSet?(a+='[imagesrcset="'+$t(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(a+='[imagesizes="'+$t(i.imageSizes)+'"]')):a+='[href="'+$t(e)+'"]';var l=a;switch(t){case"style":l=Ca(e);break;case"script":l=ja(e)}It.has(l)||(e=Re({rel:"preload",href:t==="image"&&i&&i.imageSrcSet?void 0:e,as:t},i),It.set(l,e),n.querySelector(a)!==null||t==="style"&&n.querySelector(Zl(l))||t==="script"&&n.querySelector($l(l))||(t=n.createElement("link"),ot(t,"link",e),tt(t),n.head.appendChild(t)))}}function v0(e,t){Ki.m(e,t);var i=Ka;if(i&&e){var n=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+$t(n)+'"][href="'+$t(e)+'"]',l=a;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=ja(e)}if(!It.has(l)&&(e=Re({rel:"modulepreload",href:e},t),It.set(l,e),i.querySelector(a)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector($l(l)))return}n=i.createElement("link"),ot(n,"link",e),tt(n),i.head.appendChild(n)}}}function x0(e,t,i){Ki.S(e,t,i);var n=Ka;if(n&&e){var a=ya(n).hoistableStyles,l=Ca(e);t=t||"default";var r=a.get(l);if(!r){var u={loading:0,preload:null};if(r=n.querySelector(Zl(l)))u.loading=5;else{e=Re({rel:"stylesheet",href:e,"data-precedence":t},i),(i=It.get(l))&&Sc(e,i);var s=r=n.createElement("link");tt(s),ot(s,"link",e),s._p=new Promise(function(o,d){s.onload=o,s.onerror=d}),s.addEventListener("load",function(){u.loading|=1}),s.addEventListener("error",function(){u.loading|=2}),u.loading|=4,Rr(r,t,n)}r={type:"stylesheet",instance:r,count:1,state:u},a.set(l,r)}}}function S0(e,t){Ki.X(e,t);var i=Ka;if(i&&e){var n=ya(i).hoistableScripts,a=ja(e),l=n.get(a);l||(l=i.querySelector($l(a)),l||(e=Re({src:e,async:!0},t),(t=It.get(a))&&Dc(e,t),l=i.createElement("script"),tt(l),ot(l,"link",e),i.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(a,l))}}function D0(e,t){Ki.M(e,t);var i=Ka;if(i&&e){var n=ya(i).hoistableScripts,a=ja(e),l=n.get(a);l||(l=i.querySelector($l(a)),l||(e=Re({src:e,async:!0,type:"module"},t),(t=It.get(a))&&Dc(e,t),l=i.createElement("script"),tt(l),ot(l,"link",e),i.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(a,l))}}function Of(e,t,i,n){var a=(a=an.current)?su(a):null;if(!a)throw Error(E(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(t=Ca(i.href),i=ya(a).hoistableStyles,n=i.get(t),n||(n={type:"style",instance:null,count:0,state:null},i.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=Ca(i.href);var l=ya(a).hoistableStyles,r=l.get(e);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,r),(l=a.querySelector(Zl(e)))&&!l._p&&(r.instance=l,r.state.loading=5),It.has(e)||(i={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},It.set(e,i),l||E0(a,e,i,r.state))),t&&n===null)throw Error(E(528,""));return r}if(t&&n!==null)throw Error(E(529,""));return null;case"script":return t=i.async,i=i.src,typeof i=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=ja(i),i=ya(a).hoistableScripts,n=i.get(t),n||(n={type:"script",instance:null,count:0,state:null},i.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(E(444,e))}}function Ca(e){return'href="'+$t(e)+'"'}function Zl(e){return'link[rel="stylesheet"]['+e+"]"}function bg(e){return Re({},e,{"data-precedence":e.precedence,precedence:null})}function E0(e,t,i,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),ot(t,"link",i),tt(t),e.head.appendChild(t))}function ja(e){return'[src="'+$t(e)+'"]'}function $l(e){return"script[async]"+e}function Cf(e,t,i){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+$t(i.href)+'"]');if(n)return t.instance=n,tt(n),n;var a=Re({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),tt(n),ot(n,"style",a),Rr(n,i.precedence,e),t.instance=n;case"stylesheet":a=Ca(i.href);var l=e.querySelector(Zl(a));if(l)return t.state.loading|=4,t.instance=l,tt(l),l;n=bg(i),(a=It.get(a))&&Sc(n,a),l=(e.ownerDocument||e).createElement("link"),tt(l);var r=l;return r._p=new Promise(function(u,s){r.onload=u,r.onerror=s}),ot(l,"link",n),t.state.loading|=4,Rr(l,i.precedence,e),t.instance=l;case"script":return l=ja(i.src),(a=e.querySelector($l(l)))?(t.instance=a,tt(a),a):(n=i,(a=It.get(l))&&(n=Re({},i),Dc(n,a)),e=e.ownerDocument||e,a=e.createElement("script"),tt(a),ot(a,"link",n),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(E(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,Rr(n,i.precedence,e));return t.instance}function Rr(e,t,i){for(var n=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=n.length?n[n.length-1]:null,l=a,r=0;r<n.length;r++){var u=n[r];if(u.dataset.precedence===t)l=u;else if(l!==a)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=i.nodeType===9?i.head:i,t.insertBefore(e,t.firstChild))}function Sc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Dc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Br=null;function Rf(e,t,i){if(Br===null){var n=new Map,a=Br=new Map;a.set(i,n)}else a=Br,n=a.get(i),n||(n=new Map,a.set(i,n));if(n.has(e))return n;for(n.set(e,null),i=i.getElementsByTagName(e),a=0;a<i.length;a++){var l=i[a];if(!(l[Kl]||l[rt]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var r=l.getAttribute(t)||"";r=e+r;var u=n.get(r);u?u.push(l):n.set(r,[l])}}return n}function Bf(e,t,i){e=e.ownerDocument||e,e.head.insertBefore(i,t==="title"?e.querySelector("head > title"):null)}function z0(e,t,i){if(i===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function vg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function A0(e,t,i,n){if(i.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var a=Ca(n.href),l=t.querySelector(Zl(a));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ou.bind(e),t.then(e,e)),i.state.loading|=4,i.instance=l,tt(l);return}l=t.ownerDocument||t,n=bg(n),(a=It.get(a))&&Sc(n,a),l=l.createElement("link"),tt(l);var r=l;r._p=new Promise(function(u,s){r.onload=u,r.onerror=s}),ot(l,"link",n),i.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(i,t),(t=i.state.preload)&&(i.state.loading&3)===0&&(e.count++,i=ou.bind(e),t.addEventListener("load",i),t.addEventListener("error",i))}}var Bs=0;function T0(e,t){return e.stylesheets&&e.count===0&&_r(e,e.stylesheets),0<e.count||0<e.imgCount?function(i){var n=setTimeout(function(){if(e.stylesheets&&_r(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&Bs===0&&(Bs=62500*u0());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&_r(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>Bs?50:800)+t);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(a)}}:null}function ou(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)_r(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var cu=null;function _r(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,cu=new Map,t.forEach(N0,e),cu=null,ou.call(e))}function N0(e,t){if(!(t.state.loading&4)){var i=cu.get(e);if(i)var n=i.get(null);else{i=new Map,cu.set(e,i);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<a.length;l++){var r=a[l];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(i.set(r.dataset.precedence,r),n=r)}n&&i.set(null,n)}a=t.instance,r=a.getAttribute("data-precedence"),l=i.get(r)||n,l===n&&i.set(null,a),i.set(r,a),this.count++,n=ou.bind(this),a.addEventListener("load",n),a.addEventListener("error",n),l?l.parentNode.insertBefore(a,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var Cl={$$typeof:Mi,Provider:null,Consumer:null,_currentValue:wn,_currentValue2:wn,_threadCount:0};function M0(e,t,i,n,a,l,r,u,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=us(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=us(0),this.hiddenUpdates=us(null),this.identifierPrefix=n,this.onUncaughtError=a,this.onCaughtError=l,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function xg(e,t,i,n,a,l,r,u,s,o,d,y){return e=new M0(e,t,i,r,s,o,d,y,u),t=1,l===!0&&(t|=24),l=Mt(3,null,null,t),e.current=l,l.stateNode=e,t=Jo(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:n,isDehydrated:i,cache:t},Io(l),e}function Sg(e){return e?(e=ma,e):ma}function Dg(e,t,i,n,a,l){a=Sg(a),n.context===null?n.context=a:n.pendingContext=a,n=rn(t),n.payload={element:i},l=l===void 0?null:l,l!==null&&(n.callback=l),i=un(e,n,t),i!==null&&(Dt(i,e,t),ml(i,e,t))}function _f(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<t?i:t}}function Ec(e,t){_f(e,t),(e=e.alternate)&&_f(e,t)}function Eg(e){if(e.tag===13||e.tag===31){var t=qn(e,67108864);t!==null&&Dt(t,e,67108864),Ec(e,67108864)}}function Yf(e){if(e.tag===13||e.tag===31){var t=Rt();t=Bo(t);var i=qn(e,t);i!==null&&Dt(i,e,t),Ec(e,t)}}var du=!0;function w0(e,t,i,n){var a=Z.T;Z.T=null;var l=ye.p;try{ye.p=2,zc(e,t,i,n)}finally{ye.p=l,Z.T=a}}function L0(e,t,i,n){var a=Z.T;Z.T=null;var l=ye.p;try{ye.p=8,zc(e,t,i,n)}finally{ye.p=l,Z.T=a}}function zc(e,t,i,n){if(du){var a=wo(n);if(a===null)Cs(e,t,n,fu,i),Uf(e,n);else if(C0(a,e,t,i,n))n.stopPropagation();else if(Uf(e,n),t&4&&-1<O0.indexOf(e)){for(;a!==null;){var l=_a(a);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var r=Tn(l.pendingLanes);if(r!==0){var u=l;for(u.pendingLanes|=2,u.entangledLanes|=2;r;){var s=1<<31-Ct(r);u.entanglements[1]|=s,r&=~s}pi(l),(ke&6)===0&&(tu=Lt()+500,Xl(0,!1))}}break;case 31:case 13:u=qn(l,2),u!==null&&Dt(u,l,2),zu(),Ec(l,2)}if(l=wo(n),l===null&&Cs(e,t,n,fu,i),l===a)break;a=l}a!==null&&n.stopPropagation()}else Cs(e,t,n,null,i)}}function wo(e){return e=Ho(e),Ac(e)}var fu=null;function Ac(e){if(fu=null,e=ua(e),e!==null){var t=_l(e);if(t===null)e=null;else{var i=t.tag;if(i===13){if(e=Gf(t),e!==null)return e;e=null}else if(i===31){if(e=Xf(t),e!==null)return e;e=null}else if(i===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fu=e,null}function zg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(by()){case Jf:return 2;case Ff:return 8;case jr:case vy:return 32;case Wf:return 268435456;default:return 32}default:return 32}}var Lo=!1,cn=null,dn=null,fn=null,Rl=new Map,Bl=new Map,Wi=[],O0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Uf(e,t){switch(e){case"focusin":case"focusout":cn=null;break;case"dragenter":case"dragleave":dn=null;break;case"mouseover":case"mouseout":fn=null;break;case"pointerover":case"pointerout":Rl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bl.delete(t.pointerId)}}function il(e,t,i,n,a,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:i,eventSystemFlags:n,nativeEvent:l,targetContainers:[a]},t!==null&&(t=_a(t),t!==null&&Eg(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function C0(e,t,i,n,a){switch(t){case"focusin":return cn=il(cn,e,t,i,n,a),!0;case"dragenter":return dn=il(dn,e,t,i,n,a),!0;case"mouseover":return fn=il(fn,e,t,i,n,a),!0;case"pointerover":var l=a.pointerId;return Rl.set(l,il(Rl.get(l)||null,e,t,i,n,a)),!0;case"gotpointercapture":return l=a.pointerId,Bl.set(l,il(Bl.get(l)||null,e,t,i,n,a)),!0}return!1}function Ag(e){var t=ua(e.target);if(t!==null){var i=_l(t);if(i!==null){if(t=i.tag,t===13){if(t=Gf(i),t!==null){e.blockedOn=t,vd(e.priority,function(){Yf(i)});return}}else if(t===31){if(t=Xf(i),t!==null){e.blockedOn=t,vd(e.priority,function(){Yf(i)});return}}else if(t===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Yr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var i=wo(e.nativeEvent);if(i===null){i=e.nativeEvent;var n=new i.constructor(i.type,i);Qs=n,i.target.dispatchEvent(n),Qs=null}else return t=_a(i),t!==null&&Eg(t),e.blockedOn=i,!1;t.shift()}return!0}function Hf(e,t,i){Yr(e)&&i.delete(t)}function R0(){Lo=!1,cn!==null&&Yr(cn)&&(cn=null),dn!==null&&Yr(dn)&&(dn=null),fn!==null&&Yr(fn)&&(fn=null),Rl.forEach(Hf),Bl.forEach(Hf)}function xr(e,t){e.blockedOn===t&&(e.blockedOn=null,Lo||(Lo=!0,Ie.unstable_scheduleCallback(Ie.unstable_NormalPriority,R0)))}var Sr=null;function Kf(e){Sr!==e&&(Sr=e,Ie.unstable_scheduleCallback(Ie.unstable_NormalPriority,function(){Sr===e&&(Sr=null);for(var t=0;t<e.length;t+=3){var i=e[t],n=e[t+1],a=e[t+2];if(typeof n!="function"){if(Ac(n||i)===null)continue;break}var l=_a(i);l!==null&&(e.splice(t,3),t-=3,co(l,{pending:!0,data:a,method:i.method,action:n},n,a))}}))}function Ra(e){function t(s){return xr(s,e)}cn!==null&&xr(cn,e),dn!==null&&xr(dn,e),fn!==null&&xr(fn,e),Rl.forEach(t),Bl.forEach(t);for(var i=0;i<Wi.length;i++){var n=Wi[i];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Wi.length&&(i=Wi[0],i.blockedOn===null);)Ag(i),i.blockedOn===null&&Wi.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(n=0;n<i.length;n+=3){var a=i[n],l=i[n+1],r=a[Et]||null;if(typeof l=="function")r||Kf(i);else if(r){var u=null;if(l&&l.hasAttribute("formAction")){if(a=l,r=l[Et]||null)u=r.formAction;else if(Ac(a)!==null)continue}else u=r.action;typeof u=="function"?i[n+1]=u:(i.splice(n,3),n-=3),Kf(i)}}}function Tg(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),n||setTimeout(i,20)}function i(){if(!n&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(i,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Tc(e){this._internalRoot=e}Nu.prototype.render=Tc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(E(409));var i=t.current,n=Rt();Dg(i,n,e,t,null,null)};Nu.prototype.unmount=Tc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Dg(e.current,2,null,e,null,null),zu(),t[Ba]=null}};function Nu(e){this._internalRoot=e}Nu.prototype.unstable_scheduleHydration=function(e){if(e){var t=im();e={blockedOn:null,target:e,priority:t};for(var i=0;i<Wi.length&&t!==0&&t<Wi[i].priority;i++);Wi.splice(i,0,e),i===0&&Ag(e)}};var jf=Vf.version;if(jf!=="19.2.8")throw Error(E(527,jf,"19.2.8"));ye.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=fy(t),e=e!==null?Zf(e):null,e=e===null?null:e.stateNode,e};var B0={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:Z,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(nl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!nl.isDisabled&&nl.supportsFiber))try{Yl=nl.inject(B0),Ot=nl}catch{}var nl;Mu.createRoot=function(e,t){if(!qf(e))throw Error(E(299));var i=!1,n="",a=hp,l=bp,r=vp;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=xg(e,1,!1,null,null,i,n,null,a,l,r,Tg),e[Ba]=t.current,xc(e),new Tc(t)};Mu.hydrateRoot=function(e,t,i){if(!qf(e))throw Error(E(299));var n=!1,a="",l=hp,r=bp,u=vp,s=null;return i!=null&&(i.unstable_strictMode===!0&&(n=!0),i.identifierPrefix!==void 0&&(a=i.identifierPrefix),i.onUncaughtError!==void 0&&(l=i.onUncaughtError),i.onCaughtError!==void 0&&(r=i.onCaughtError),i.onRecoverableError!==void 0&&(u=i.onRecoverableError),i.formState!==void 0&&(s=i.formState)),t=xg(e,1,!0,t,i??null,n,a,s,l,r,u,Tg),t.context=Sg(null),i=t.current,n=Rt(),n=Bo(n),a=rn(n),a.callback=null,un(i,a,n),i=n,t.current.lanes=i,Hl(t,i),pi(t),e[Ba]=t.current,xc(e),new Nu(t)};Mu.version="19.2.8"});var Lg=ui((ob,wg)=>{"use strict";function Mg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Mg)}catch(e){console.error(e)}}Mg(),wg.exports=Ng()});var vn,we,At,Te,Yt,Oc,Lu,Cc,Ga,Bg,_g,Yg,Ug,Ou,Cu,pb,Hg,Kg,jg,Vg,qg,Gg,Xg,Zg,Ru,$g,Qg,Jg,Fg,Wg,Ig,Pg,gb,kb,Fl=ii(()=>{"use strict";vn=Ke(xi()),we=e=>t=>vn.default.createElement("svg",{width:t?.size??16,height:t?.size??16,viewBox:"0 0 24 24",className:t?.className,style:t?.style,onClick:t?.onClick,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,xmlns:"http://www.w3.org/2000/svg"},e),At=e=>vn.default.createElement("path",{d:e,key:e}),Te=(e,t,i,n)=>vn.default.createElement("line",{x1:e,y1:t,x2:i,y2:n,key:`${e}${t}${i}${n}`}),Yt=e=>vn.default.createElement("polyline",{points:e,key:e}),Oc=e=>vn.default.createElement("polygon",{points:e,key:e}),Lu=(e,t,i,n,a=0)=>vn.default.createElement("rect",{x:e,y:t,width:i,height:n,rx:a,key:`r${e}${t}${i}${n}`}),Cc=(e,t,i)=>vn.default.createElement("circle",{cx:e,cy:t,r:i,key:`c${e}${t}${i}`}),Ga=we([Oc("6 3 20 12 6 21 6 3")]),Bg=we([Lu(6,4,4,16),Lu(14,4,4,16)]),_g=we([Oc("19 20 9 12 19 4 19 20"),Te(5,19,5,5)]),Yg=we([Oc("5 4 15 12 5 20 5 4"),Te(19,5,19,19)]),Ug=we([Lu(3,3,18,18,2)]),Ou=we([Yt("1 4 1 10 7 10"),At("M3.51 15a9 9 0 1 0 2.13-9.36L1 10")]),Cu=we([At("M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"),Te(12,9,12,13),Te(12,17,12.01,17)]),pb=we([Yt("4 17 10 11 4 5"),Te(12,19,20,19)]),Hg=we([Te(12,5,12,19),Te(5,12,19,12)]),Kg=we([At("M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z")]),jg=we([At("M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"),At("M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71")]),Vg=we([Cc(11,11,8),Te(21,21,16.65,16.65),Te(11,8,11,14),Te(8,11,14,11)]),qg=we([Cc(11,11,8),Te(21,21,16.65,16.65),Te(8,11,14,11)]),Gg=we([Yt("3 6 5 6 21 6"),At("M19 6l-1 14H6L5 6"),Te(10,11,10,17),Te(14,11,14,17)]),Xg=we([Yt("15 3 21 3 21 9"),Yt("9 21 3 21 3 15"),Te(21,3,14,10),Te(3,21,10,14)]),Zg=we([Te(18,6,6,18),Te(6,6,18,18)]),Ru=we([Yt("6 9 12 15 18 9")]),$g=we([Yt("9 18 15 12 9 6")]),Qg=we([Yt("18 16 22 12 18 8"),Yt("6 8 2 12 6 16"),Te(14,4,10,20)]),Jg=we([Yt("15 10 20 15 15 20"),At("M4 4v7a4 4 0 0 0 4 4h12")]),Fg=we([At("M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"),Yt("14 2 14 8 20 8"),Yt("10 13 8 15 10 17"),Yt("14 13 16 15 14 17")]),Wg=we([At("M22 10L12 5 2 10l10 5 10-5z"),At("M6 12v5c3 3 9 3 12 0v-5")]),Ig=we([Lu(3,11,18,11,2),At("M7 11V7a5 5 0 0 1 10 0v4")]),Pg=we([At("M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"),At("M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z")]),gb=we([At("M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z")]),kb=we([Cc(12,12,5),Te(12,1,12,3),Te(12,21,12,23),Te(4.22,4.22,5.64,5.64),Te(18.36,18.36,19.78,19.78),Te(1,12,3,12),Te(21,12,23,12),Te(4.22,19.78,5.64,18.36),Te(18.36,5.64,19.78,4.22)])});var tk=ui(Bu=>{"use strict";var X0=Symbol.for("react.transitional.element"),Z0=Symbol.for("react.fragment");function ek(e,t,i){var n=null;if(i!==void 0&&(n=""+i),t.key!==void 0&&(n=""+t.key),"key"in t){i={};for(var a in t)a!=="key"&&(i[a]=t[a])}else i=t;return t=i.ref,{$$typeof:X0,type:e,key:n,ref:t!==void 0?t:null,props:i}}Bu.Fragment=Z0;Bu.jsx=ek;Bu.jsxs=ek});var ct=ui((bb,ik)=>{"use strict";ik.exports=tk()});var nk,Ut,Wl,Bc=ii(()=>{"use strict";nk=["#f59e0b","#fb7185","#a78bfa","#34d399","#f472b6","#60a5fa","#fb923c","#a3e635","#e879f9"],Ut=e=>nk[Math.min(Math.max(e,0),nk.length-1)],Wl=(e,t)=>{let i=parseInt(e.slice(1),16);return`rgba(${i>>16&255}, ${i>>8&255}, ${i&255}, ${t})`}});function lk(e){let t=[];for(let i of e){let n=t.length;if(!(n>0&&t[n-1].x===i.x&&t[n-1].y===i.y)){if(n>1){let a=t[n-2],l=t[n-1];if(a.x===l.x&&l.x===i.x||a.y===l.y&&l.y===i.y){t[n-1]=i;continue}}t.push(i)}}return t}function rk(e,t){let i={};if(t.length===0)return i;let n=1/0,a=1/0,l=-1/0,r=-1/0,u=(D,z)=>{n=Math.min(n,D),a=Math.min(a,z),l=Math.max(l,D),r=Math.max(r,z)};e.forEach(D=>{u(D.x,D.y),u(D.x+D.w,D.y+D.h)}),t.forEach(D=>{u(D.sx,D.sy),u(D.tx,D.ty)});let s=110;n-=s,a-=s,l+=s,r+=s;let o=12;for(;(l-n)/o*((r-a)/o)>16e3;)o+=4;let d=Math.ceil((l-n)/o)+1,y=Math.ceil((r-a)/o)+1,g=d*y,k=(D,z)=>z*d+D,b=D=>Math.min(d-1,Math.max(0,Math.round((D-n)/o))),w=D=>Math.min(y-1,Math.max(0,Math.round((D-a)/o))),R=new Uint8Array(g);for(let D of e){let z=b(D.x-xn),O=b(D.x+D.w+xn),x=w(D.y-xn),N=w(D.y+D.h+xn);for(let U=x;U<=N;U++)for(let Y=z;Y<=O;Y++){let V=n+Y*o,$=a+U*o;V>D.x-xn&&V<D.x+D.w+xn&&$>D.y-xn&&$<D.y+D.h+xn&&(R[k(Y,U)]=1)}}let m=new Uint8Array(g),c=new Uint8Array(g),f=new Float32Array(g*4),h=new Int32Array(g*4),T=new Uint8Array(g*4);for(let D of t){let z=D.sx+_c[D.sdir]*Yu,O=D.sy+Yc[D.sdir]*Yu,x=D.tx-_c[D.tdir]*Yu,N=D.ty-Yc[D.tdir]*Yu,U=k(b(z),w(O)),Y=k(b(x),w(N)),V=R[U],$=R[Y];R[U]=0,R[Y]=0,f.fill(1/0),T.fill(0),h.fill(-1);let re=new Uc,ge=Y%d,Se=(Y-ge)/d,Xe=j=>{let ze=j%d,he=(j-ze)/d;return Math.abs(ze-ge)+Math.abs(he-Se)},Fe=U*4+D.sdir;f[Fe]=0,re.push(Xe(U),Fe);let He=-1,nt=0;for(;re.size>0&&nt<$0;){let j=re.pop();if(T[j])continue;T[j]=1,nt++;let ze=j/4|0,he=j%4;if(ze===Y){if(he===D.tdir){He=j;break}let ue=ze*4+D.tdir,Ht=f[j]+ak;Ht<f[ue]&&(f[ue]=Ht,h[ue]=j,re.push(Ht,ue))}let at=ze%d,Sn=(ze-at)/d;for(let ue=0;ue<4;ue++){if(ue===(he+2&3))continue;let Ht=at+_c[ue],Dn=Sn+Yc[ue];if(Ht<0||Dn<0||Ht>=d||Dn>=y)continue;let Kt=k(Ht,Dn);if(R[Kt])continue;let pt=ue===0||ue===2,Vi=1+(ue!==he?ak:0);Vi+=pt?m[Kt]*7+c[Kt]*2:c[Kt]*7+m[Kt]*2;let Pt=Kt*4+ue,ei=f[j]+Vi;ei<f[Pt]&&(f[Pt]=ei,h[Pt]=j,re.push(ei+Xe(Kt),Pt))}}if(R[U]=V,R[Y]=$,He<0){i[D.id]=null;continue}let H=[];for(let j=He;j!==-1;j=h[j])H.push(j/4|0);H.reverse();for(let j=1;j<H.length;j++){let ze=H[j-1],he=H[j];ze!==he&&(Math.abs(ze-he)===1?(m[ze]=Math.min(3,m[ze]+1),m[he]=Math.min(3,m[he]+1)):(c[ze]=Math.min(3,c[ze]+1),c[he]=Math.min(3,c[he]+1)))}let A=H.map(j=>{let ze=j%d,he=(j-ze)/d;return{x:n+ze*o,y:a+he*o}});A=lk(A);let C=D.sdir===0||D.sdir===2,B=D.tdir===0||D.tdir===2,F=A.every(j=>j.y===A[0].y),oe=A.every(j=>j.x===A[0].x);if(C&&B&&F&&Math.abs(O-N)>.5){let j=Math.round((z+x)/2);A=[{x:z,y:O},{x:j,y:O},{x:j,y:N},{x,y:N}]}else if(!C&&!B&&oe&&Math.abs(z-x)>.5){let j=Math.round((O+N)/2);A=[{x:z,y:O},{x:z,y:j},{x,y:j},{x,y:N}]}else if(A.length===1)A=[{x:z,y:O},{x,y:N}];else{let j={...A[0]};if(A[0].y===A[1].y===C){A[0]={x:z,y:O};for(let ue=1;ue<A.length;ue++)if(C&&A[ue].y===j.y)A[ue]={x:A[ue].x,y:O};else if(!C&&A[ue].x===j.x)A[ue]={x:z,y:A[ue].y};else break}else A[0]=C?{x:A[0].x,y:O}:{x:z,y:A[0].y},A.unshift({x:z,y:O});let he=A.length-1,at={...A[he]};if(A[he-1].y===A[he].y===B){A[he]={x,y:N};for(let ue=he-1;ue>=0;ue--)if(B&&A[ue].y===at.y)A[ue]={x:A[ue].x,y:N};else if(!B&&A[ue].x===at.x)A[ue]={x,y:A[ue].y};else break}else A[he]=B?{x:A[he].x,y:N}:{x,y:A[he].y},A.push({x,y:N})}i[D.id]=lk([{x:D.sx,y:D.sy},...A,{x:D.tx,y:D.ty}])}return i}function Hc(e,t=10){if(e.length<2)return"";let i=`M ${e[0].x} ${e[0].y}`;for(let a=1;a<e.length-1;a++){let l=e[a-1],r=e[a],u=e[a+1],s=Math.hypot(r.x-l.x,r.y-l.y),o=Math.hypot(u.x-r.x,u.y-r.y),d=Math.min(t,s/2,o/2),y=r.x-(r.x-l.x)/s*d,g=r.y-(r.y-l.y)/s*d,k=r.x+(u.x-r.x)/o*d,b=r.y+(u.y-r.y)/o*d;i+=` L ${y} ${g} Q ${r.x} ${r.y} ${k} ${b}`}let n=e[e.length-1];return i+=` L ${n.x} ${n.y}`,i}function uk(e){let t=0,i=0;for(let n=0;n<e.length-1;n++){let a=Math.hypot(e[n+1].x-e[n].x,e[n+1].y-e[n].y);a>t&&(t=a,i=n)}return{x:(e[i].x+e[i+1].x)/2,y:(e[i].y+e[i+1].y)/2}}var _c,Yc,Yu,xn,ak,$0,Uc,sk=ii(()=>{"use strict";_c=[1,0,-1,0],Yc=[0,1,0,-1],Yu=18,xn=10,ak=6,$0=9e4,Uc=class{constructor(){this.keys=[];this.vals=[]}get size(){return this.keys.length}push(t,i){let n=this.keys,a=this.vals,l=n.length;for(n.push(t),a.push(i);l>0;){let r=l-1>>1;if(n[r]<=t)break;n[l]=n[r],a[l]=a[r],l=r}n[l]=t,a[l]=i}pop(){let t=this.keys,i=this.vals,n=i[0],a=t.pop(),l=i.pop(),r=t.length;if(r>0){let u=0;for(;;){let s=2*u+1;if(s>=r||(s+1<r&&t[s+1]<t[s]&&s++,t[s]>=a))break;t[u]=t[s],i[u]=i[s],u=s}t[u]=a,i[u]=l}return n}}});var fk={};Za(fk,{default:()=>dk});function ck(e,t,i){return e==="none"||!t?"i\u015Faret":e==="addrdata"&&i!==void 0?`${t} (${i})`:t}function Hu(e){return e?.type==="struct_node"?Pe:ri}function Xa(e){if(e?.type==="struct_node"){let t=(e?.fields??[]).length;return $n+t*Qn+10}return Il}function Q0(e,t){if(!t||t==="__self")return $n/2;let n=(e?.fields??[]).findIndex(a=>a?.name===t);return n<0?Xa(e)/2:$n+n*Qn+Qn/2}function dk({nodes:e,edges:t,onNodeMove:i,onHover:n,hoveredInfo:a,resetSignal:l}){let r=(0,ne.useRef)(null),[u,s]=(0,ne.useState)({x:0,y:0,w:1200,h:700}),o=(0,ne.useRef)(u);o.current=u;let[d,y]=(0,ne.useState)(!1),[g,k]=(0,ne.useState)({x:0,y:0}),[b,w]=(0,ne.useState)(null),[R,m]=(0,ne.useState)({x:0,y:0}),[c,f]=(0,ne.useState)("addr"),[h,T]=(0,ne.useState)(null),[D,z]=(0,ne.useState)(null),[O,x]=(0,ne.useState)({}),[N,U]=(0,ne.useState)({}),[Y,V]=(0,ne.useState)({}),[$,re]=(0,ne.useState)(null),ge=(0,ne.useRef)(!1);(0,ne.useEffect)(()=>{x({}),U({}),V({}),T(null),z(null)},[l]);let Se=(0,ne.useCallback)(p=>O[p?.id??""]??p?.position??{x:0,y:0},[O]),Xe=(0,ne.useCallback)(()=>{if(!e.length)return null;let p=1/0,v=1/0,M=-1/0,L=-1/0;for(let K of e){let J=Se(K),te=Hu(K),W=Xa(K);p=Math.min(p,J.x),v=Math.min(v,J.y),M=Math.max(M,J.x+te),L=Math.max(L,J.y+W)}return{minX:p,minY:v,maxX:M,maxY:L}},[e,Se]),Fe=(0,ne.useCallback)(()=>{let p=Xe();if(!p)return;let v=r?.current?.getBoundingClientRect(),M=v&&v.width>0&&v.height>0?v.width/v.height:1200/700,L=70,K=p.maxX-p.minX+L*2,J=p.maxY-p.minY+L*2,te=Math.max(K,J*M),W=te/M;te=Math.min(Math.max(te,300),5e3),W=Math.min(Math.max(W,200),5e3);let _e=(p.minX+p.maxX)/2,be=(p.minY+p.maxY)/2;s({x:_e-te/2,y:be-W/2,w:te,h:W})},[Xe]),He=(0,ne.useRef)(Fe);He.current=Fe,(0,ne.useEffect)(()=>{let p=Xe();if(!p)return;(()=>{let M=o.current;return p.minX<M.x||p.minY<M.y||p.maxX>M.x+M.w||p.maxY>M.y+M.h})()&&He.current()},[e,Xe]);let nt=(0,ne.useCallback)((p,v)=>{let M=r?.current;if(!M)return{x:0,y:0};let L=M.getBoundingClientRect(),K=u.w/(L?.width??1),J=u.h/(L?.height??1);return{x:u.x+(p-(L?.left??0))*K,y:u.y+(v-(L?.top??0))*J}},[u]),H=(0,ne.useCallback)(p=>{b||(T(null),z(null),y(!0),k({x:p.clientX,y:p.clientY}))},[b]),A=(0,ne.useCallback)(p=>{if($){let v=nt(p.clientX,p.clientY);U(M=>{let L=[...M[$.edgeId]??[]];return L[$.idx]=v,{...M,[$.edgeId]:L}});return}if(d&&!b){let v=r?.current;if(!v)return;let M=v.getBoundingClientRect(),L=u.w/(M?.width??1),K=u.h/(M?.height??1),J=(p.clientX-g.x)*L,te=(p.clientY-g.y)*K;s(W=>({...W,x:W.x-J,y:W.y-te})),k({x:p.clientX,y:p.clientY})}if(b){let v=nt(p.clientX,p.clientY),M=v.x-R.x,L=v.y-R.y;ge.current=!0,x(K=>({...K,[b]:{x:M,y:L}})),i(b,M,L)}},[d,g,b,R,u,nt,i,$]),C=(0,ne.useCallback)(()=>{if(b&&!ge.current){let p=b;T(v=>v===p?null:p),z(null)}y(!1),w(null),re(null)},[b]);(0,ne.useEffect)(()=>{let p=r.current;if(!p)return;let v=M=>{M.preventDefault(),M.stopPropagation();let L=Math.max(-60,Math.min(60,M.deltaMode===1?M.deltaY*20:M.deltaY)),K=Math.exp(L*7e-4),J=p.getBoundingClientRect(),te=(M.clientX-J.left)/(J.width||1),W=(M.clientY-J.top)/(J.height||1);s(_e=>{let be=Math.max(200,Math.min(5e3,_e.w*K)),me=Math.max(200*(_e.h/_e.w),Math.min(5e3*(_e.h/_e.w),_e.h*(be/_e.w))),pe=_e.x+te*_e.w,dt=_e.y+W*_e.h;return{x:pe-te*be,y:dt-W*me,w:be,h:me}})};return p.addEventListener("wheel",v,{passive:!1}),()=>p.removeEventListener("wheel",v)},[u]),(0,ne.useEffect)(()=>{let p=v=>{let M=v?.detail;if(!M)return;if(M.direction==="fit"){He.current();return}if(M.direction==="reset"){s({x:0,y:0,w:1200,h:700});return}let L=M.direction==="in"?.85:1.15;s(K=>({x:K.x,y:K.y,w:Math.max(200,Math.min(5e3,K.w*L)),h:Math.max(200,Math.min(5e3,K.h*L))}))};return window.addEventListener("pointer-viz-zoom",p),()=>window.removeEventListener("pointer-viz-zoom",p)},[]);let B=(0,ne.useCallback)((p,v)=>{v.stopPropagation();let M=(e??[]).find(J=>J?.id===p);if(!M)return;let L=nt(v.clientX,v.clientY),K=Se(M);ge.current=!1,m({x:L.x-(K?.x??0),y:L.y-(K?.y??0)}),w(p)},[e,nt,Se]),F={},oe={};{let p={};(t??[]).forEach(v=>{let M=v?.targetId??"";p[M]=(p[M]??-1)+1,F[v?.id??""]=p[M]}),(t??[]).forEach(v=>{oe[v?.id??""]=(p[v?.targetId??""]??0)+1})}let j=(0,ne.useCallback)(p=>{let v=(e??[]).find(En=>En?.id===p?.sourceId),M=(e??[]).find(En=>En?.id===p?.targetId);if(!v||!M)return null;let L=Se(v),K=Se(M),J=Hu(v),te=Xa(v),W=Hu(M),_e=Xa(M),be=K.y>=L.y+te+20,me,pe,dt;v?.type==="struct_node"?(me=L.x+J,pe=L.y+Q0(v,p?.sourceField),dt=0):be?(me=L.x+J/2,pe=L.y+te,dt=1):(me=L.x+J,pe=L.y+te/2,dt=0);let X=F[p?.id??""]??0,ft=oe[p?.id??""]??1,Ne=(X-(ft-1)/2)*16,qi=L.y+te<=K.y+10,ti,bi,Ku;if(qi)ti=K.x+W/2+Math.max(-W/2+14,Math.min(W/2-14,Ne)),bi=K.y,Ku=1;else{let En=M?.type==="struct_node"?$n/2:_e/2;ti=K.x,bi=K.y+En+Math.max(-En+8,Math.min(En-8,Ne)),Ku=0}return{source:v,target:M,sp:L,tp:K,sw:J,sx:me,sy:pe,sdir:dt,tx:ti,ty:bi,tdir:Ku}},[e,Se,t]),ze=ne.default.useMemo(()=>{if(b||$)return null;let p=(e??[]).map(M=>{let L=Se(M);return{x:L.x,y:L.y,w:Hu(M),h:Xa(M)}}),v=[];(t??[]).forEach(M=>{if(N[M?.id??""]?.length||M?.selfLoop||M?.sourceId===M?.targetId)return;let L=j(M);L&&v.push({id:M.id,sx:L.sx,sy:L.sy,sdir:L.sdir,tx:L.tx,ty:L.ty,tdir:L.tdir})});try{return rk(p,v)}catch{return null}},[e,t,O,N,b,$]),he=(0,ne.useCallback)(p=>{let v=j(p);return v?{s:{x:v.sx,y:v.sy},t:{x:v.tx,y:v.ty}}:null},[j]),at=(0,ne.useCallback)(p=>{let v=j(p);if(!v)return"";let M=N[p?.id??""];if(M&&M.length)return Hc([{x:v.sx,y:v.sy},...M,{x:v.tx,y:v.ty}],8);if(p?.selfLoop||v.source?.id===v.target?.id){let te=v.sp.x+v.sw/2,W=v.sp.y;return`M ${v.sx} ${v.sy} C ${v.sx+80} ${v.sy-30}, ${te+50} ${W-60}, ${te} ${W-2}`}let L=ze?.[p?.id??""];if(L&&L.length>=2)return Hc(L,10);let K=v.tx-v.sx,J=Math.max(40,Math.abs(K)*.4);return`M ${v.sx} ${v.sy} C ${v.sx+J} ${v.sy}, ${v.tx-J} ${v.ty}, ${v.tx} ${v.ty}`},[j,N,ze]),Sn=(0,ne.useCallback)(p=>{let v=j(p);if(!v)return{x:0,y:0};let M=N[p?.id??""];if(M&&M.length){let K=[{x:v.sx,y:v.sy},...M,{x:v.tx,y:v.ty}],J=Math.floor((K.length-1)/2),te=K[J],W=K[J+1];return{x:(te.x+W.x)/2,y:(te.y+W.y)/2}}if(p?.selfLoop||v.source?.id===v.target?.id)return{x:v.sx+40,y:v.sy-45};let L=ze?.[p?.id??""];return L&&L.length>=2?uk(L):{x:(v.sx+v.tx)/2,y:(v.sy+v.ty)/2}},[j,N,ze]),ue=p=>p?.frame?.suspended&&(p?.type==="pointer"||p?.type==="double_pointer")?{bg:"#111827",border:Ut(p.frame.depth),text:Ut(p.frame.depth)}:p?.value==="NULL"||p?.isNull?{bg:"#7f1d1d",border:"#ef4444",text:"#fca5a5"}:p?.type==="struct_node"?{bg:"#134e4a",border:"#2dd4bf",text:"#99f6e4"}:p?.type==="double_pointer"?{bg:"#4a1d6e",border:"#a855f7",text:"#d8b4fe"}:p?.type==="pointer"?{bg:"#7c3a12",border:"#f59e0b",text:"#fde68a"}:{bg:"#1e3a5f",border:"#3b82f6",text:"#93c5fd"},Ht=p=>{let v=Y[p];return Uu.find(M=>M.hex===v)??Uu[0]},Dn=p=>a?.type==="node"&&a?.id===p,Kt=p=>a?.type==="edge"&&a?.id===p,pt=p=>!!(D&&p?.id===D||h&&(p?.sourceId===h||p?.targetId===h)),Vi=p=>{if(h&&h===p)return!0;if(D){let v=(t??[]).find(M=>M?.id===D);if(v&&(v.sourceId===p||v.targetId===p))return!0}return!1},Pt=(p,v)=>{if(b)return;let M=r?.current?.getBoundingClientRect();n({type:"node",id:p,position:{x:v.clientX-(M?.left??0),y:v.clientY-(M?.top??0)}})},ei=(p,v)=>{v.stopPropagation(),T(null),z(M=>M===p?null:p)},Q=(p,v,M)=>{M.stopPropagation(),V(L=>({...L,[p]:v})),z(null)},ce=(p,v,M,L=!1)=>{let K=N[p]??[],J=M!==void 0?M:K.length;U(te=>{let W=[...te[p]??[]];return W.splice(J,0,v),{...te,[p]:W}}),L&&re({edgeId:p,idx:J})},gt=(p,v)=>{U(M=>{let L=[...M[p]??[]];return L.splice(v,1),{...M,[p]:L}})},jt=(p,v)=>{v.stopPropagation(),U(M=>{let L={...M};return delete L[p],L})},hi=({cx:p,cy:v,color:M,edgeId:L})=>{let K=L&&D===L,te=(L?Y[L]:void 0)??M;return(0,S.jsxs)("g",{style:{cursor:L?"pointer":"default"},children:[K&&(0,S.jsx)("circle",{cx:p,cy:v,r:ok+5,fill:"none",stroke:"#fef08a",strokeWidth:"2"}),(0,S.jsx)("circle",{cx:p,cy:v,r:11,fill:"transparent",onMouseDown:L?W=>ei(L,W):void 0}),(0,S.jsx)("circle",{cx:p,cy:v,r:ok,fill:te,stroke:K?"#fef08a":"#fff",strokeWidth:K?2:1.5,pointerEvents:"none"})]})};return(0,S.jsxs)("div",{className:"relative w-full h-full bg-[#0a0f1a] overflow-hidden rounded-lg",children:[(0,S.jsxs)("svg",{ref:r,className:"w-full h-full cursor-grab active:cursor-grabbing",viewBox:`${u.x} ${u.y} ${u.w} ${u.h}`,onMouseDown:H,onMouseMove:A,onMouseUp:C,onMouseLeave:C,children:[(0,S.jsxs)("defs",{children:[(0,S.jsx)("pattern",{id:"gridSmall",width:"20",height:"20",patternUnits:"userSpaceOnUse",children:(0,S.jsx)("path",{d:"M 20 0 L 0 0 0 20",fill:"none",stroke:"#1a2332",strokeWidth:"0.5"})}),(0,S.jsxs)("pattern",{id:"gridLarge",width:"100",height:"100",patternUnits:"userSpaceOnUse",children:[(0,S.jsx)("rect",{width:"100",height:"100",fill:"url(#gridSmall)"}),(0,S.jsx)("path",{d:"M 100 0 L 0 0 0 100",fill:"none",stroke:"#1e293b",strokeWidth:"1"})]}),Uu.map(p=>(0,S.jsxs)(ne.default.Fragment,{children:[(0,S.jsx)("marker",{id:`arrowhead-${p.id}`,markerWidth:"12",markerHeight:"8",refX:"11",refY:"4",orient:"auto",markerUnits:"userSpaceOnUse",children:(0,S.jsx)("polygon",{points:"0 0, 12 4, 0 8",fill:p.hex})}),(0,S.jsx)("marker",{id:`arrowheadHover-${p.id}`,markerWidth:"14",markerHeight:"10",refX:"13",refY:"5",orient:"auto",markerUnits:"userSpaceOnUse",children:(0,S.jsx)("polygon",{points:"0 0, 14 5, 0 10",fill:p.activeHex})})]},p.id)),(0,S.jsx)("marker",{id:"arrowhead-deleting",markerWidth:"13",markerHeight:"9",refX:"12",refY:"4.5",orient:"auto",markerUnits:"userSpaceOnUse",children:(0,S.jsx)("polygon",{points:"0 0, 13 4.5, 0 9",fill:"#f43f5e"})}),(0,S.jsxs)("filter",{id:"glow",children:[(0,S.jsx)("feGaussianBlur",{stdDeviation:"3",result:"blur"}),(0,S.jsxs)("feMerge",{children:[(0,S.jsx)("feMergeNode",{in:"blur"}),(0,S.jsx)("feMergeNode",{in:"SourceGraphic"})]})]}),(0,S.jsxs)("linearGradient",{id:"sheen",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,S.jsx)("stop",{offset:"0",stopColor:"#ffffff",stopOpacity:"0.16"}),(0,S.jsx)("stop",{offset:"1",stopColor:"#ffffff",stopOpacity:"0"})]}),(0,S.jsx)("filter",{id:"softShadow",x:"-20%",y:"-20%",width:"140%",height:"150%",children:(0,S.jsx)("feDropShadow",{dx:"0",dy:"5",stdDeviation:"5",floodColor:"#000000",floodOpacity:"0.55"})}),(0,S.jsxs)("filter",{id:"nodeGlow",children:[(0,S.jsx)("feGaussianBlur",{stdDeviation:"4",result:"blur"}),(0,S.jsxs)("feMerge",{children:[(0,S.jsx)("feMergeNode",{in:"blur"}),(0,S.jsx)("feMergeNode",{in:"SourceGraphic"})]})]})]}),(0,S.jsx)("rect",{x:"-5000",y:"-5000",width:"10000",height:"10000",fill:"url(#gridLarge)"}),(t??[]).map(p=>{let v=at(p);if(!v)return null;let M=p?.id??"",L=Kt(M)||pt(p),K=Sn(p),J=p?.label&&p?.label!=="=",te=Ht(M),W=!!p?.willBeDeleted,_e=W?"#f43f5e":L?te.activeHex:te.hex,be=W?"url(#arrowhead-deleting)":L?`url(#arrowheadHover-${te.id})`:`url(#arrowhead-${te.id})`;return(0,S.jsxs)("g",{children:[(0,S.jsx)("path",{d:v,fill:"none",stroke:"transparent",strokeWidth:"18",style:{cursor:"pointer"},onMouseDown:me=>me.stopPropagation(),onClick:me=>ei(M,me),onDoubleClick:me=>{me.stopPropagation();let pe=nt(me.clientX,me.clientY);ce(M,pe),z(M)},onMouseEnter:me=>{let pe=r?.current?.getBoundingClientRect();n({type:"edge",id:M,position:{x:me.clientX-(pe?.left??0),y:me.clientY-(pe?.top??0)}})},onMouseLeave:()=>n(null)}),(0,S.jsx)("path",{d:v,fill:"none",stroke:_e,strokeWidth:W?2.8:L?3:2.2,strokeDasharray:W?"5 4":L?"none":"8 4",markerEnd:be,filter:L||W?"url(#glow)":"none",opacity:L||W?1:.9,className:"transition-all",pointerEvents:"none"}),J&&(0,S.jsxs)("g",{pointerEvents:"none",children:[(0,S.jsx)("rect",{x:K.x-p.label.length*3.4-4,y:K.y-9,width:p.label.length*6.8+8,height:"15",rx:"4",fill:"#0d1117",opacity:"0.88"}),(0,S.jsx)("text",{x:K.x,y:K.y+2,fill:W?"#fda4af":te.activeHex,fontSize:"10",fontFamily:"monospace",textAnchor:"middle",children:p.label})]}),W&&(0,S.jsxs)("g",{pointerEvents:"none",children:[(0,S.jsx)("rect",{x:K.x-36,y:K.y+(J?9:-8),width:"72",height:"15",rx:"4",fill:"#4c0519",stroke:"#f43f5e",strokeWidth:"1",opacity:"0.95"}),(0,S.jsx)("text",{x:K.x,y:K.y+(J?19.5:2.5),fill:"#fecdd3",fontSize:"8.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"\u2702 Silinecek"})]})]},M||"unknown")}),(e??[]).map(p=>{let v=ue(p),M=Dn(p?.id??""),L=Vi(p?.id??""),K=M||L,J=Se(p),te=J?.x??0,W=J?.y??0;if(p?.type==="struct_node"){let be=p?.fields??[],me=Xa(p);return(0,S.jsxs)("g",{transform:`translate(${te}, ${W})`,onMouseDown:pe=>B(p?.id??"",pe),onMouseEnter:pe=>Pt(p?.id??"",pe),onMouseLeave:()=>{b||n(null)},style:{cursor:b===p?.id?"grabbing":"pointer"},children:[(0,S.jsx)("rect",{width:Pe,height:me,rx:"12",ry:"12",fill:v.bg,stroke:K?"#fef08a":v.border,strokeWidth:K?3:2,filter:K?"url(#nodeGlow)":"url(#softShadow)"}),(0,S.jsx)("rect",{width:Pe,height:me,rx:"12",ry:"12",fill:"url(#sheen)",pointerEvents:"none"}),p?.willBeDeleted&&(0,S.jsx)("rect",{x:"-2",y:"-2",width:Pe+4,height:me+4,rx:"10",ry:"10",fill:"none",stroke:"#f43f5e",strokeWidth:"2.5",strokeDasharray:"6 3",pointerEvents:"none"}),p?.memRegion&&(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"0",y:"-18",width:"52",height:"15",rx:"4",fill:p.memRegion==="heap"?"#7c2d12":"#1e293b",stroke:p.memRegion==="heap"?"#f59e0b":"#64748b",strokeWidth:"1"}),(0,S.jsx)("text",{x:"26",y:"-7",fill:p.memRegion==="heap"?"#fbbf24":"#cbd5e1",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:p.memRegion==="heap"?"HEAP":"STACK"})]}),p?.willBeDeleted&&(0,S.jsxs)("g",{pointerEvents:"none",children:[(0,S.jsx)("rect",{x:Pe-86,y:"-18",width:"86",height:"15",rx:"4",fill:"#881337",stroke:"#f43f5e",strokeWidth:"1"}),(0,S.jsx)("text",{x:Pe-43,y:"-7",fill:"#fecdd3",fontSize:"8.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"\u{1F5D1} S\u0130L\u0130NECEK"})]}),(0,S.jsx)("path",{d:`M 0 ${$n} V 12 Q 0 0 12 0 H ${Pe-12} Q ${Pe} 0 ${Pe} 12 V ${$n} Z`,fill:v.border,opacity:"0.22"}),(0,S.jsx)("rect",{x:"10",y:"8",width:Math.max(34,(p?.dataType??"").length*7.2+14),height:"17",rx:"8.5",fill:v.border,opacity:"0.32"}),(0,S.jsx)("text",{x:10+Math.max(34,(p?.dataType??"").length*7.2+14)/2,y:"20",fill:v.text,fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:p?.dataType??""}),(0,S.jsx)("text",{x:Pe-12,y:"20",fill:v.text,fontSize:"10",fontFamily:"monospace",textAnchor:"end",opacity:"0.75",children:p?.address??""}),(0,S.jsxs)("text",{x:"12",y:"43",fill:"#fff",fontSize:"15",fontWeight:"bold",fontFamily:"monospace",children:[p?.name??"",p?.isNull?" = NULL":""]}),be.map((pe,dt)=>{let X=$n+dt*Qn,ft=pe?.isPointer&&pe?.pointsTo?(t??[]).find(ti=>ti?.sourceId===p?.id&&ti?.sourceField===pe?.name):null,Ne=pe?.isPointer?"":`${pe?.value??"?"}`,qi=Math.max(30,Ne.length*8+16);return(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"1",y:X,width:Pe-2,height:Qn,fill:dt%2===0?"#000000":"#ffffff",opacity:dt%2===0?.16:.04}),(0,S.jsx)("line",{x1:"0",y1:X,x2:Pe,y2:X,stroke:v.border,strokeWidth:"0.6",opacity:"0.35"}),pe?.isPointer?(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"9",y:X+7,width:"16",height:"16",rx:"4",fill:"#92400e",stroke:"#f59e0b",strokeWidth:"1"}),(0,S.jsx)("text",{x:"17",y:X+19,fill:"#fde68a",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"*"})]}):(0,S.jsx)("circle",{cx:"17",cy:X+Qn/2,r:"5",fill:"#3b82f6",stroke:"#93c5fd",strokeWidth:"1"}),(0,S.jsx)("text",{x:"32",y:X+20,fill:"#e2e8f0",fontSize:"13",fontFamily:"monospace",children:pe?.name??""}),pe?.isPointer?pe?.pointsTo?(0,S.jsxs)(S.Fragment,{children:[(()=>{let ti=ck(c,pe?.targetAddr,pe?.targetData),bi=Math.max(44,ti.length*6.8+14);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:Pe-18-bi,y:X+6,width:bi,height:"18",rx:"9",fill:"#164e63",stroke:"#22d3ee",strokeWidth:"1"}),(0,S.jsx)("text",{x:Pe-18-bi/2,y:X+19,fill:"#a5f3fc",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:ti})]})})(),(0,S.jsx)(hi,{cx:Pe,cy:X+Qn/2,color:v.border,edgeId:ft?.id??null})]}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:Pe-66,y:X+6,width:"54",height:"18",rx:"9",fill:"#7f1d1d",stroke:"#ef4444",strokeWidth:"1"}),(0,S.jsx)("text",{x:Pe-39,y:X+19,fill:"#fecaca",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"NULL \u2205"})]}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:Pe-qi-12,y:X+5,width:qi,height:"20",rx:"6",fill:"#0f172a",stroke:"#475569",strokeWidth:"1"}),(0,S.jsx)("text",{x:Pe-12-qi/2,y:X+20,fill:"#ffffff",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:Ne})]})]},dt)})]},p?.id??"unknown")}let _e=p?.type==="pointer"||p?.type==="double_pointer"?(t??[]).find(be=>be?.sourceId===p?.id):null;return(0,S.jsxs)("g",{transform:`translate(${te}, ${W})`,onMouseDown:be=>B(p?.id??"",be),onMouseEnter:be=>Pt(p?.id??"",be),onMouseLeave:()=>{b||n(null)},style:{cursor:b===p?.id?"grabbing":"pointer"},children:[(0,S.jsx)("rect",{width:ri,height:Il,rx:"12",ry:"12",fill:v.bg,stroke:K?"#fef08a":v.border,strokeWidth:K?3:2,filter:K?"url(#nodeGlow)":"url(#softShadow)"}),(0,S.jsx)("rect",{width:ri,height:Il,rx:"12",ry:"12",fill:"url(#sheen)",pointerEvents:"none"}),p?.willBeDeleted&&(0,S.jsx)("rect",{x:"-2",y:"-2",width:ri+4,height:Il+4,rx:"10",ry:"10",fill:"none",stroke:"#f43f5e",strokeWidth:"2.5",strokeDasharray:"6 3",pointerEvents:"none"}),p?.memRegion&&(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"0",y:"-18",width:"52",height:"15",rx:"4",fill:p.memRegion==="heap"?"#7c2d12":"#1e293b",stroke:p.memRegion==="heap"?"#f59e0b":"#64748b",strokeWidth:"1"}),(0,S.jsx)("text",{x:"26",y:"-7",fill:p.memRegion==="heap"?"#fbbf24":"#cbd5e1",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:p.memRegion==="heap"?"HEAP":"STACK"})]}),p?.willBeDeleted&&(0,S.jsxs)("g",{pointerEvents:"none",children:[(0,S.jsx)("rect",{x:ri-86,y:"-18",width:"86",height:"15",rx:"4",fill:"#881337",stroke:"#f43f5e",strokeWidth:"1"}),(0,S.jsx)("text",{x:ri-43,y:"-7",fill:"#fecdd3",fontSize:"8.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"\u{1F5D1} S\u0130L\u0130NECEK"})]}),(0,S.jsx)("path",{d:`M 0 26 V 12 Q 0 0 12 0 H ${ri-12} Q ${ri} 0 ${ri} 12 V 26 Z`,fill:v.border,opacity:"0.22"}),(0,S.jsx)("rect",{x:"10",y:"5",width:Math.max(30,(p?.dataType??"").length*7.2+14),height:"17",rx:"8.5",fill:v.border,opacity:"0.32"}),(0,S.jsx)("text",{x:10+Math.max(30,(p?.dataType??"").length*7.2+14)/2,y:"17",fill:v.text,fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:p?.dataType==="ptr"?"i\u015Faret\xE7i":p?.dataType??""}),(0,S.jsx)("text",{x:ri-12,y:"17",fill:v.text,fontSize:"10",fontFamily:"monospace",textAnchor:"end",opacity:"0.85",children:p?.frame?`${p.frame.label.replace("()","")}${p.frame.nth?" #"+p.frame.nth:""}${p.frame.suspended?" \u23F8":" \u25B6"}`:p?.address??""}),(0,S.jsx)("text",{x:"12",y:"50",fill:"#fff",fontSize:"16",fontWeight:"bold",fontFamily:"monospace",children:p?.name??""}),(()=>{let be=p?.value==="NULL",me=p?.type==="pointer"||p?.type==="double_pointer",pe=be?"NULL \u2205":me?c==="none"||!p?.targetAddr?"g\xF6steriyor \u2192":ck(c,p?.targetAddr,p?.targetData)+" \u2192":`${p?.value??"?"}`,dt=Math.max(48,pe.length*8+16);return(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"12",y:"58",width:dt,height:"18",rx:"9",fill:be?"#7f1d1d":me?"#164e63":"#0f172a",stroke:be?"#ef4444":me?"#22d3ee":"#475569",strokeWidth:"1"}),(0,S.jsx)("text",{x:12+dt/2,y:"71",fill:be?"#fecaca":me?"#a5f3fc":"#fff",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:pe})]})})(),(p?.type==="pointer"||p?.type==="double_pointer")&&p?.value!=="NULL"&&(()=>{let be=_e?j(_e):null;return(0,S.jsx)(hi,{cx:be?be.sx-te:ri,cy:be?be.sy-W:Il/2,color:v.border,edgeId:_e?.id??null})})()]},p?.id??"unknown")}),D&&(()=>{let p=(t??[]).find(X=>X?.id===D);if(!p)return null;let v=p.id,M=he(p);if(!M)return null;let L=Sn(p),K=N[v]??[],J=Ht(v),te=[M.s,...K,M.t],W=te.slice(0,-1).map((X,ft)=>{let Ne=te[ft+1];return{x:(X.x+Ne.x)/2,y:(X.y+Ne.y)/2,insertIdx:ft}}),_e=K.length>0,be=_e?216:144,me=30,pe=L.x-be/2,dt=L.y-44;return(0,S.jsxs)("g",{children:[W.map((X,ft)=>(0,S.jsxs)("g",{style:{cursor:"grab"},onMouseDown:Ne=>{Ne.button===0&&(Ne.stopPropagation(),ce(v,{x:X.x,y:X.y},X.insertIdx,!0))},children:[(0,S.jsx)("circle",{cx:X.x,cy:X.y,r:"7",fill:"#0f172a",stroke:J.activeHex,strokeWidth:"2",strokeDasharray:"2 2"}),(0,S.jsx)("text",{x:X.x,y:X.y+3.5,fill:J.activeHex,fontSize:"10",fontFamily:"monospace",textAnchor:"middle",pointerEvents:"none",children:"+"})]},`seg-add-${ft}`)),K.map((X,ft)=>(0,S.jsxs)("g",{children:[(0,S.jsx)("circle",{cx:X.x,cy:X.y,r:"6.5",fill:J.hex,stroke:"#0a0f1a",strokeWidth:"2",style:{cursor:"move"},onMouseDown:Ne=>{Ne.button===0&&(Ne.stopPropagation(),re({edgeId:v,idx:ft}))},onDoubleClick:Ne=>{Ne.stopPropagation(),gt(v,ft)},onContextMenu:Ne=>{Ne.preventDefault(),Ne.stopPropagation(),gt(v,ft)}}),(0,S.jsxs)("g",{style:{cursor:"pointer"},onMouseDown:Ne=>{Ne.stopPropagation(),gt(v,ft)},onClick:Ne=>{Ne.stopPropagation()},children:[(0,S.jsx)("circle",{cx:X.x+11,cy:X.y-11,r:"7",fill:"#7f1d1d",stroke:"#f87171",strokeWidth:"1.5"}),(0,S.jsx)("text",{x:X.x+11,y:X.y-7.5,fill:"#fecaca",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",pointerEvents:"none",children:"\xD7"})]})]},`wp-${ft}`)),(0,S.jsxs)("g",{transform:`translate(${pe}, ${dt})`,onMouseDown:X=>X.stopPropagation(),onClick:X=>X.stopPropagation(),children:[(0,S.jsx)("rect",{x:"0",y:"0",width:be,height:me,rx:"8",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5",opacity:"0.96"}),Uu.map((X,ft)=>{let Ne=18+ft*26,qi=me/2,ti=J.hex===X.hex;return(0,S.jsxs)("g",{style:{cursor:"pointer"},onClick:bi=>Q(v,X.hex,bi),children:[(0,S.jsx)("title",{children:X.label}),ti&&(0,S.jsx)("circle",{cx:Ne,cy:qi,r:"10.5",fill:"none",stroke:"#ffffff",strokeWidth:"1.8"}),(0,S.jsx)("circle",{cx:Ne,cy:qi,r:"7.5",fill:X.hex,stroke:"#0a0f1a",strokeWidth:"1.5"})]},X.id)}),_e&&(0,S.jsxs)("g",{style:{cursor:"pointer"},onClick:X=>jt(v,X),children:[(0,S.jsx)("line",{x1:"142",y1:"6",x2:"142",y2:me-6,stroke:"#334155",strokeWidth:"1"}),(0,S.jsx)("rect",{x:"148",y:"5",width:"62",height:me-10,rx:"5",fill:"#7f1d1d",stroke:"#ef4444",strokeWidth:"1"}),(0,S.jsx)("text",{x:"179",y:"18.5",fill:"#fecaca",fontSize:"9.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",pointerEvents:"none",children:"K\u0131r\u0131lma Sil"})]})]})]},`sel-overlay-${v}`)})()]}),(0,S.jsxs)("div",{className:"absolute bottom-3 right-3 max-w-[300px] text-[11px] text-slate-500 font-mono select-none text-right leading-snug bg-[#0a0f1a]/80 rounded px-2 py-1",children:["Tekerlek: Yak\u0131nla\u015Ft\u0131r \u2022 Bo\u015F alan\u0131 s\xFCr\xFCkle: Kayd\u0131r",(0,S.jsx)("br",{}),"Oka 1. t\u0131k: 5 renk se\xE7ene\u011Fi & k\u0131r\u0131lma noktas\u0131 d\xFCzenle \u2022 2. t\u0131k / renk se\xE7imi: se\xE7imi bitir",(0,S.jsx)("br",{}),"Se\xE7ili ok: + tutamac\u0131 \xE7ek = k\u0131r\u0131lma ekle \u2022 K\u0131r\u0131lma \xFCst\xFCndeki \xD7 / \xE7ift t\u0131k / sa\u011F t\u0131k = sil"]}),(0,S.jsxs)("div",{className:"absolute bottom-3 left-3 flex items-center gap-1 text-[11px] font-mono select-none bg-[#0a0f1a]/80 rounded px-2 py-1",title:"\u0130\u015Faret\xE7i alanlar\u0131nda hedefin ne g\xF6sterilece\u011Fi",children:[(0,S.jsx)("span",{className:"text-slate-400 mr-1",children:"\u0130\u015Faret de\u011Feri:"}),[["none","Kapal\u0131"],["addr","Adres"],["addrdata","Adres+veri"]].map(([p,v])=>(0,S.jsx)("button",{onClick:()=>f(p),className:`px-2 py-0.5 rounded border ${c===p?"bg-cyan-700 border-cyan-400 text-white":"bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700"}`,children:v},p))]}),(0,S.jsxs)("div",{className:"absolute top-3 left-3 flex flex-wrap items-center gap-3 text-[11px] font-mono select-none bg-[#0a0f1a]/80 rounded px-2 py-1",children:[(0,S.jsxs)("span",{className:"flex items-center gap-1",children:[(0,S.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm",style:{background:"#7c2d12",border:"1px solid #f59e0b"}}),(0,S.jsx)("span",{className:"text-amber-300",children:"HEAP (new ile)"})]}),(0,S.jsxs)("span",{className:"flex items-center gap-1",children:[(0,S.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm",style:{background:"#1e293b",border:"1px solid #64748b"}}),(0,S.jsx)("span",{className:"text-slate-300",children:"STACK (yerel/i\u015Faret\xE7i)"})]}),(0,S.jsxs)("span",{className:"flex items-center gap-1",children:[(0,S.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm",style:{background:"#881337",border:"1px dashed #f43f5e"}}),(0,S.jsx)("span",{className:"text-rose-300",children:"S\u0130L\u0130NECEK (sonraki ad\u0131mda kalkacak)"})]}),(0,S.jsxs)("span",{className:"flex items-center gap-1",title:"\xC7a\u011Fr\u0131 zincirinde bekleyen (\u23F8) fonksiyonlar\u0131n i\u015Faret\xE7ileri zincirdeki renklerinde g\xF6r\xFCn\xFCr; \u25B6 \u015Fu an \xE7al\u0131\u015Fan fonksiyon",children:[(0,S.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm",style:{background:"#111827",border:"1px solid #a78bfa"}}),(0,S.jsx)("span",{className:"text-violet-300",children:"\u23F8 bekleyen fonksiyonun i\u015Faret\xE7isi (zincir rengi)"})]})]})]})}var ne,S,ri,Il,Pe,$n,Qn,ok,Uu,mk=ii(()=>{"use strict";"use client";ne=Ke(xi());Bc();sk();S=Ke(ct()),ri=190,Il=80,Pe=220,$n=52,Qn=30,ok=6;Uu=[{id:"amber",label:"Alt\u0131n Sar\u0131s\u0131",hex:"#facc15",activeHex:"#fef08a"},{id:"cyan",label:"Camg\xF6be\u011Fi",hex:"#22d3ee",activeHex:"#a5f3fc"},{id:"emerald",label:"Z\xFCmr\xFCt Ye\u015Fili",hex:"#34d399",activeHex:"#a7f3d0"},{id:"rose",label:"Mercan Pembe",hex:"#fb7185",activeHex:"#fecdd3"},{id:"purple",label:"Eflatun Mor",hex:"#c084fc",activeHex:"#e9d5ff"}]});var pk,gk=ii(()=>{"use strict";pk=[{name:"\u25B6 Dairesel Liste-1 (\xC7al\u0131\u015Ft\u0131r)",description:"Dairesel liste: ekle/yazdir/cikar + destructor \u2014 \xC7al\u0131\u015Ft\u0131r",code:`#include <iostream>
using namespace std;

// D\xFC\u011F\xFCm Yap\u0131s\u0131 (Heap / \xD6bek bellekte yer alacak nesneler)
struct Dugum {
    int veri;
    Dugum* sonraki;

    // Sitedeki yorumlay\u0131c\u0131n\u0131n heap alan\u0131n\u0131 do\u011Fru doldurmas\u0131 i\xE7in
    // atama do\u011Frudan kurucu g\xF6vdesi (body) i\xE7inde yap\u0131lmal\u0131d\u0131r.
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

// Dairesel Ba\u011Fl\u0131 Liste S\u0131n\u0131f\u0131
class DaireselBagliListe {
private:
    Dugum* ilk;
    int dugumSayisi;

public:
    DaireselBagliListe() {
        ilk = nullptr;
        dugumSayisi = 0;
    }

    // PDF Slayt 3-10: Eleman Ekleme
    void ekle(int veri) {
        cout << ">> " << veri << " ekleniyor..." << endl;
        Dugum* yeni = new Dugum(veri);

        if (ilk == nullptr) {
            // Slayt 3: Hi\xE7 d\xFC\u011F\xFCm yoksa ilk d\xFC\u011F\xFCm kendini g\xF6sterir (dairesel ba\u011F)
            ilk = yeni;
            ilk->sonraki = ilk;
        } else {
            // Slayt 8-10: Son d\xFC\u011F\xFCm\xFC bulup yeni d\xFC\u011F\xFCm\xFC araya ekleme
            Dugum* gec = ilk;
            while (gec->sonraki != ilk) {
                gec = gec->sonraki;
            }
            yeni->sonraki = ilk; // Yeni d\xFC\u011F\xFCm ilk d\xFC\u011F\xFCm\xFC g\xF6sterir
            gec->sonraki = yeni; // Eski son d\xFC\u011F\xFCm yeni d\xFC\u011F\xFCm\xFC g\xF6sterir
        }
        dugumSayisi++;
    }

    // PDF Slayt 11: Yazd\u0131rma (do-while ile dairesel tur)
    void yazdir() {
        if (ilk == nullptr) {
            cout << "Liste bos!" << endl;
            return;
        }
        Dugum* gec = ilk;
        cout << "Liste: ";
        do {
            cout << gec->veri << " -> ";
            gec = gec->sonraki;
        } while (gec != ilk);
        cout << "(Basa donuyor: " << ilk->veri << ")" << endl;
    }

    // PDF Slayt 12-15: Sondan Eleman \xC7\u0131karma
    void cikar() {
        if (ilk == nullptr) {
            cout << "Liste bos, cikarilacak eleman yok!" << endl;
            return;
        }

        cout << ">> Sondan eleman cikariliyor..." << endl;

        if (ilk->sonraki == ilk) {
            // Slayt 13: Tek d\xFC\u011F\xFCm varsa
            delete ilk;
            ilk = nullptr;
        } else {
            // Slayt 14-15: Birden fazla d\xFC\u011F\xFCm varsa sondan bir \xF6nceki d\xFC\u011F\xFCm bulunur
            Dugum* gec = ilk;
            while (gec->sonraki->sonraki != ilk) {
                gec = gec->sonraki;
            }
            delete gec->sonraki; // Son d\xFC\u011F\xFCm Heap bellekten silinir
            gec->sonraki = ilk;   // Sondan bir \xF6nceki d\xFC\u011F\xFCm ba\u015Fa ba\u011Flan\u0131r
        }
        dugumSayisi--;
    }

    // Bellek s\u0131z\u0131nt\u0131s\u0131n\u0131 \xF6nleyen Destructor (Heap temizli\u011Fi)
    ~DaireselBagliListe() {
        while (ilk != nullptr) {
            this->cikar();
        }
    }
};

int main() {
    DaireselBagliListe liste;

    // 1. ADIM: Tek d\xFC\u011F\xFCml\xFC dairesel liste (15 -> 15)
    liste.ekle(15);
    liste.yazdir();

    // 2. ADIM: PDF'teki dizilimi olu\u015Fturma (15 -> 33 -> 44 -> 55 -> 15)
    liste.ekle(33);
    liste.ekle(44);
    liste.ekle(55);
    liste.yazdir();

    // 3. ADIM: Sondan eleman \xE7\u0131karma (55 silinir, 44 basa ba\u011Flan\u0131r)
    liste.cikar();
    liste.yazdir();

    return 0;
}`},{name:"\u25B6 Dairesel Liste-2 (\xC7al\u0131\u015Ft\u0131r)",description:"Dairesel liste: for d\xF6ng\xFCl\xFC destructor \u2014 \xC7al\u0131\u015Ft\u0131r",code:`#include <iostream>
using namespace std;

// D\xFC\u011F\xFCm Yap\u0131s\u0131 (Heap/\xD6bek bellekte olu\u015Facak kutucuklar)
struct Dugum {
    int veri;
    Dugum* sonraki;

    // Sitedeki g\xF6rselle\u015Ftiricinin kutulara de\u011Fer yazabilmesi i\xE7in
    // atama do\u011Frudan kurucu g\xF6vdesi i\xE7inde yap\u0131l\u0131r:
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

// Dairesel Ba\u011Fl\u0131 Liste S\u0131n\u0131f\u0131
class DaireselBagliListe {
private:
    Dugum* ilk;
    int dugumSayisi;

public:
    DaireselBagliListe() {
        ilk = nullptr;
        dugumSayisi = 0;
    }

    // =======================================================
    // SLAYTTAK\u0130 FOR D\xD6NG\xDCL\xDC YOK ED\u0130C\u0130 (DESTRUCTOR) YAKLA\u015EIMI
    // =======================================================
    ~DaireselBagliListe() {
        Dugum* gec = ilk;
        for (int i = 0; i < dugumSayisi; i++) {
            Dugum* sil = gec;      // 1. Silinecek d\xFC\u011F\xFCm i\u015Faretlenir
            gec = gec->sonraki;    // 2. Bir sonraki d\xFC\u011F\xFCm\xFCn adresi kurtar\u0131l\u0131r
            delete sil;            // 3. D\xFC\u011F\xFCm Heap bellekten silinir
        }
        ilk = nullptr;
        dugumSayisi = 0;
    }

    // PDF Slayt 3-10: Eleman Ekleme
    void ekle(int veri) {
        Dugum* yeni = new Dugum(veri);

        if (ilk == nullptr) {
            // Slayt 3: Hi\xE7 d\xFC\u011F\xFCm yoksa ilk d\xFC\u011F\xFCm kendini g\xF6sterir (dairesel ba\u015Flang\u0131\xE7)
            ilk = yeni;
            ilk->sonraki = ilk;
        } else {
            // Slayt 8-10: Son d\xFC\u011F\xFCm\xFC bulup yeni d\xFC\u011F\xFCm\xFC araya ekleme
            Dugum* gec = ilk;
            while (gec->sonraki != ilk) {
                gec = gec->sonraki;
            }
            yeni->sonraki = ilk; // yeni d\xFC\u011F\xFCm ilk d\xFC\u011F\xFCm\xFC g\xF6sterir
            gec->sonraki = yeni; // eski son d\xFC\u011F\xFCm yeni d\xFC\u011F\xFCm\xFC g\xF6sterir
        }
        dugumSayisi++;
    }

    // PDF Slayt 11: Yazd\u0131rma (do-while kullan\u0131m\u0131)
    void yazdir() {
        if (ilk == nullptr) {
            cout << "Liste bos!" << endl;
            return;
        }
        Dugum* gec = ilk;
        cout << "Liste Elemanlari: ";
        do {
            cout << gec->veri << " -> ";
            gec = gec->sonraki;
        } while (gec != ilk);
        cout << "(Basa donuyor: " << ilk->veri << ")" << endl;
    }

    // PDF Slayt 12-15: Sondan Eleman \xC7\u0131karma
    void cikar() {
        if (ilk == nullptr) return;

        if (ilk->sonraki == ilk) {
            // Slayt 13: Tek d\xFC\u011F\xFCm varsa
            delete ilk;
            ilk = nullptr;
        } else {
            // Slayt 14-15: Birden fazla d\xFC\u011F\xFCm varsa
            Dugum* gec = ilk;
            while (gec->sonraki->sonraki != ilk) {
                gec = gec->sonraki;
            }
            delete gec->sonraki; // Son d\xFC\u011F\xFCm bellekten silinir
            gec->sonraki = ilk;   // Sondan bir \xF6nceki d\xFC\u011F\xFCm ilk d\xFC\u011F\xFCme ba\u011Flan\u0131r
        }
        dugumSayisi--;
    }
};

int main() {
    DaireselBagliListe liste;

    // 1. ADIM: Hi\xE7 d\xFC\u011F\xFCm yokken ekleme (PDF Slayt 3)
    liste.ekle(15);
    liste.yazdir();

    // 2. ADIM: PDF'teki dizilimi olu\u015Fturma (15, 33, 44, 55 - Slayt 1 ve 2)
    liste.ekle(33);
    liste.ekle(44);
    liste.ekle(55);
    liste.yazdir();

    // 3. ADIM: Sondan eleman \xE7\u0131karma (55 silinir, 44 basa ba\u011Flan\u0131r - Slayt 14-15)
    liste.cikar();
    liste.yazdir();

    // 4. ADIM: main() fonksiyonu bitti\u011Fi an ~DaireselBagliListe() \xE7al\u0131\u015F\u0131r!
    // Slayttaki for d\xF6ng\xFCs\xFC devreye girer:
    // Kalan d\xFC\u011F\xFCmler (15 -> 33 -> 44) tek tek gezilerek 'delete' ile tamamen yok edilir.
    return 0;
}`},{name:"\u25B6 \u0130ki Y\xF6nl\xFC Liste (\xC7al\u0131\u015Ft\u0131r)",description:"\xC7ift y\xF6nl\xFC ba\u011Fl\u0131 liste: ekle/araya ekle/sil \u2014 \xC7al\u0131\u015Ft\u0131r",code:`#include <iostream>
using namespace std;

// ========================================================
// 1. \u0130K\u0130 Y\xD6NL\xDC D\xDC\u011E\xDCM SINIFI (Slayt 2 ve 3)
// ========================================================
class DDugum {
public:
    int veri;
    DDugum* onceki;
    DDugum* sonraki;

    // Sitedeki motorun heap alan\u0131na de\u011Feri yazabilmesi i\xE7in kurucu g\xF6vdesinde atama:
    DDugum(int veri) {
        this->veri = veri;
        onceki = nullptr;
        sonraki = nullptr;
    }
};

// ========================================================
// 2. \u0130K\u0130 Y\xD6NL\xDC BA\u011ELI L\u0130STE SINIFI (Slayt 4-23)
// ========================================================
class IkiYonluBagliListe {
private:
    DDugum* ilk;

public:
    IkiYonluBagliListe() {
        ilk = nullptr;
    }

    // Slayt 10-11: S\u0131raya G\xF6re D\xFC\u011F\xFCm Getir
    DDugum* dugumGetir(int sira) {
        int sayac = 0;
        DDugum* gec = ilk;
        while (gec != nullptr) {
            if (sayac == sira)
                return gec;
            gec = gec->sonraki;
            sayac++;
        }
        return nullptr;
    }

    // Slayt 4-6: Sona Eleman Ekleme
    void ekle(int sayi) {
        DDugum* yeni = new DDugum(sayi);
        if (ilk == nullptr) {
            ilk = yeni;
            return;
        }
        DDugum* gec = ilk;
        while (gec->sonraki != nullptr) {
            gec = gec->sonraki;
        }
        gec->sonraki = yeni;
        yeni->onceki = gec;
    }

    // Slayt 15-23: \u0130stenilen S\u0131raya / Araya Ekleme
    void sirayaEkle(int sira, int veri) {
        if (ilk == nullptr && sira == 0) {
            ilk = new DDugum(veri);
            return;
        }
        DDugum* dug = this->dugumGetir(sira);
        if (dug == nullptr) return;

        DDugum* yeni = new DDugum(veri);
        DDugum* onceki = dug->onceki;

        dug->onceki = yeni;
        yeni->sonraki = dug;
        yeni->onceki = onceki;

        if (onceki != nullptr)
            onceki->sonraki = yeni;
        else
            ilk = yeni; // E\u011Fer 0. s\u0131raya eklendiyse ilk d\xFC\u011F\xFCm g\xFCncellenir
    }

    // Slayt 8-9: Sondan Eleman \xC7\u0131karma (\u0130kinci y\xF6ntem: son d\xFC\u011F\xFCm \xFCzerinden)
    void cikar() {
        if (ilk == nullptr) return;
        if (ilk->sonraki == nullptr) {
            delete ilk;
            ilk = nullptr;
            return;
        }
        DDugum* gec = ilk;
        while (gec->sonraki != nullptr) {
            gec = gec->sonraki;
        }
        gec->onceki->sonraki = nullptr; // Sondan bir \xF6nceki d\xFC\u011F\xFCm\xFCn ba\u011F\u0131n\u0131 kopar
        delete gec;                     // Son d\xFC\u011F\xFCm\xFC bellekten sil
    }

    // Slayt 12-15: \u0130stenilen S\u0131radan Eleman \xC7\u0131karma
    void siradanCikar(int sira) {
        DDugum* sil = this->dugumGetir(sira);
        if (sil == nullptr) return;

        DDugum* onceki = sil->onceki;
        DDugum* sonraki = sil->sonraki;
        delete sil; // D\xFC\u011F\xFCm bellekten silinir

        if (sonraki != nullptr)
            sonraki->onceki = onceki; // Sonraki d\xFC\u011F\xFCm\xFCn \xF6nceki ba\u011F\u0131n\u0131 g\xFCncelle
        if (onceki != nullptr)
            onceki->sonraki = sonraki; // \xD6nceki d\xFC\u011F\xFCm\xFCn sonraki ba\u011F\u0131n\u0131 g\xFCncelle
        else
            ilk = sonraki; // Ba\u015F d\xFC\u011F\xFCm silindiyse ba\u015F\u0131 kayd\u0131r
    }

    // Ekrana Yazd\u0131rma Fonksiyonu
    void yazdir() {
        if (ilk == nullptr) {
            cout << "Liste bos!" << endl;
            return;
        }
        DDugum* gec = ilk;
        cout << "Liste: ";
        while (gec != nullptr) {
            cout << gec->veri << " <-> ";
            gec = gec->sonraki;
        }
        cout << "NULL" << endl;
    }

    // Slayt 4: Yok Edici (Destructor) - Liste yok edilirken t\xFCm heap belle\u011Fi temizler
    ~IkiYonluBagliListe() {
        DDugum* gec = ilk;
        while (gec != nullptr) {
            DDugum* sil = gec;
            gec = gec->sonraki;
            delete sil;
        }
        ilk = nullptr;
    }
};

// ========================================================
// 3. MAIN FONKS\u0130YONU (Slayttaki Senaryolar\u0131n Testi)
// ========================================================
int main() {
    IkiYonluBagliListe liste;

    // 1. Sona Ekleme (Slayt 4-6): 15, 33, 44, 55, 88 ekle (Slayttaki say\u0131lar)
    liste.ekle(15);
    liste.ekle(33);
    liste.ekle(44);
    liste.ekle(55);
    liste.ekle(88);
    liste.yazdir();

    // 2. \u0130stenilen S\u0131raya Ekleme (Slayt 17-23): 2. s\u0131raya 50 ekle
    liste.sirayaEkle(2, 50);
    liste.yazdir();

    // 3. \u0130stenilen S\u0131radan \xC7\u0131karma (Slayt 12-15): 3. s\u0131radaki eleman\u0131 \xE7\u0131kar
    liste.siradanCikar(3);
    liste.yazdir();

    // 4. Sondan \xC7\u0131karma (Slayt 8-9): En sondaki 88 eleman\u0131n\u0131 \xE7\u0131kar
    liste.cikar();
    liste.yazdir();

    // 5. main bitti\u011Finde ~IkiYonluBagliListe() \xE7al\u0131\u015Farak kalan d\xFC\u011F\xFCmleri siler
    return 0;
}`},{name:"\u25B6 Y\u0131\u011F\u0131n / Stack (\xC7al\u0131\u015Ft\u0131r)",description:"LIFO y\u0131\u011F\u0131n: push/pop/peek + destructor \u2014 \xC7al\u0131\u015Ft\u0131r",code:`#include <iostream>
using namespace std;

// ========================================================
// 1. D\xDC\u011E\xDCM YAPISI (Heap / \xD6bek Bellek D\xFC\u011F\xFCm\xFC)
// ========================================================
struct Dugum {
    int veri;
    Dugum* sonraki;

    // Sitedeki motorun de\u011Feri heap alan\u0131na do\u011Fru yazabilmesi i\xE7in:
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

// ========================================================
// 2. YI\u011EIN (STACK) SINIFI - LIFO PRENS\u0130B\u0130
// ========================================================
class Yigin {
private:
    Dugum* tepe;        // Y\u0131\u011F\u0131n\u0131n en \xFCst\xFCndeki d\xFC\u011F\xFCm\xFC (TOP) g\xF6steren i\u015Faret\xE7i
    int elemanSayisi;   // Y\u0131\u011F\u0131ndaki toplam eleman adedi

public:
    Yigin() {
        tepe = nullptr;
        elemanSayisi = 0;
    }

    // Y\u0131\u011F\u0131n Bo\u015F mu?
    bool bosMu() {
        return tepe == nullptr;
    }

    // PUSH: Y\u0131\u011F\u0131na Eleman Ekleme (Her yeni eleman tepeye gelir)
    void ekle(int veri) {
        cout << ">> PUSH (" << veri << ") ekleniyor..." << endl;
        Dugum* yeni = new Dugum(veri);

        // Yeni d\xFC\u011F\xFCm mevcut tepeyi g\xF6sterir, tepe art\u0131k yeni d\xFC\u011F\xFCm olur
        yeni->sonraki = tepe;
        tepe = yeni;
        elemanSayisi++;
    }

    // POP: Y\u0131\u011F\u0131ndan Eleman \xC7\u0131karma (En son giren tepe eleman\u0131 silinir)
    void cikar() {
        if (tepe == nullptr) {
            cout << "Yigin bos, cikarilacak eleman yok!" << endl;
            return;
        }

        cout << ">> POP (" << tepe->veri << ") cikariliyor..." << endl;
        Dugum* sil = tepe;       // 1. Silinecek tepe d\xFC\u011F\xFCm\xFC i\u015Faretlenir
        tepe = tepe->sonraki;    // 2. Tepe bir alt\u0131ndaki d\xFC\u011F\xFCme aktar\u0131l\u0131r
        delete sil;              // 3. Eski tepe d\xFC\u011F\xFCm\xFC Heap'ten silinir
        elemanSayisi--;
    }

    // PEEK / TOP: En \xDCstteki Eleman\u0131n De\u011Ferini Okuma (Silmeden)
    int tepeDegeri() {
        if (tepe == nullptr) {
            cout << "Yigin bos!" << endl;
            return -1;
        }
        return tepe->veri;
    }

    // Y\u0131\u011F\u0131n\u0131 Tepeden Tabana Do\u011Fru Yazd\u0131rma
    void yazdir() {
        if (tepe == nullptr) {
            cout << "Yigin Bos!" << endl;
            return;
        }

        Dugum* gec = tepe;
        cout << "Yigin (Tepe -> Taban, Eleman Sayisi: " << elemanSayisi << "): ";
        while (gec != nullptr) {
            cout << "[" << gec->veri << "] -> ";
            gec = gec->sonraki;
        }
        cout << "TABAN (NULL)" << endl;
    }

    // YOK ED\u0130C\u0130 (DESTRUCTOR): Kalan t\xFCm d\xFC\u011F\xFCmleri tek turda temizler
    ~Yigin() {
        Dugum* gec = tepe;
        while (gec != nullptr) {
            Dugum* sil = gec;
            gec = gec->sonraki;
            delete sil;
        }
        tepe = nullptr;
        elemanSayisi = 0;
    }
};

// ========================================================
// 3. MAIN FONKS\u0130YONU (LIFO Senaryosu Testi)
// ========================================================
int main() {
    Yigin yigin;

    // 1. ADIM: Y\u0131\u011F\u0131na Eleman Ekleme (Push: 10, 20, 30, 40)
    // S\u0131rayla eklenir; en son eklenen 40 en tepede (tepe) olur.
    yigin.ekle(10);
    yigin.ekle(20);
    yigin.ekle(30);
    yigin.ekle(40);
    yigin.yazdir();

    // 2. ADIM: En \xFCstteki eleman\u0131 kontrol etme (Peek / Top)
    cout << "En ustteki eleman (Top): " << yigin.tepeDegeri() << endl;

    // 3. ADIM: Eleman \xC7\u0131karma (Pop: \xD6nce 40, ard\u0131ndan 30 \xE7\u0131kar)
    yigin.cikar();
    yigin.yazdir();

    yigin.cikar();
    yigin.yazdir();

    // 4. ADIM: Araya yeni bir eleman ekleme (Push: 99)
    yigin.ekle(99);
    yigin.yazdir();

    // 5. ADIM: main() bitti\u011Finde ~Yigin() \xE7al\u0131\u015F\u0131r ve
    // Heap'te kalan (99, 20, 10) d\xFC\u011F\xFCmlerini bellekten temizler.
    return 0;
}`},{name:"\u25B6 \xD6zyineleme / Recursion (\xC7al\u0131\u015Ft\u0131r)",description:"\xD6zyinelemeli ba\u011Fl\u0131 liste + fakt\xF6riyel \u2014 \xC7al\u0131\u015Ft\u0131r",code:`#include <iostream>
using namespace std;

// ========================================================
// 1. D\xDC\u011E\xDCM YAPISI
// ========================================================
struct Dugum {
    int veri;
    Dugum* sonraki;

    // Sitedeki motorun heap alan\u0131na de\u011Feri yazabilmesi i\xE7in:
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

// ========================================================
// 2. BA\u011ELI L\u0130STE VE \xD6ZY\u0130NELEMEL\u0130 METOTLAR
// ========================================================
class BagliListe {
private:
    Dugum* ilk;

    // \xD6ZY\u0130NELEME 1: D\xFCz Yazd\u0131rma (\u0130leriye Do\u011Fru)
    // \xD6nce ekrana yazd\u0131r\u0131r, sonra bir sonrakine ge\xE7er.
    void ozyinelemeliDuzYazdir(Dugum* aktif) {
        if (aktif == nullptr) { // Taban Ko\u015Fulu (Base Case)
            return;
        }
        cout << "[" << aktif->veri << "] -> ";
        this->ozyinelemeliDuzYazdir(aktif->sonraki);
    }

    // \xD6ZY\u0130NELEME 2: Ters Yazd\u0131rma (Geriye Do\u011Fru - Call Stack Sihri)
    // \xD6nce sona kadar gider, D\xD6N\xDC\u015ETE (geri sararken) ekrana yazd\u0131r\u0131r!
    void ozyinelemeliTersYazdir(Dugum* aktif) {
        if (aktif == nullptr) { // Taban Ko\u015Fulu (Base Case)
            return;
        }
        // D\xFC\u011F\xFCm\xFCn bir sonrakini \xE7a\u011F\u0131r (derine in)
        this->ozyinelemeliTersYazdir(aktif->sonraki);
        // Fonksiyonlar y\u0131\u011F\u0131ndan geri d\xF6nerken sondan ba\u015Fa yazd\u0131r:
        cout << "[" << aktif->veri << "] <- ";
    }

    // \xD6ZY\u0130NELEME 3: D\xFC\u011F\xFCm Say\u0131s\u0131n\u0131 Bulma (Sayac kullanmadan)
    int ozyinelemeliSay(Dugum* aktif) {
        if (aktif == nullptr) { // Taban Ko\u015Fulu
            return 0;
        }
        return 1 + this->ozyinelemeliSay(aktif->sonraki);
    }

public:
    BagliListe() {
        ilk = nullptr;
    }

    // Sona Eleman Ekleme
    void ekle(int veri) {
        Dugum* yeni = new Dugum(veri);
        if (ilk == nullptr) {
            ilk = yeni;
            return;
        }
        Dugum* gec = ilk;
        while (gec->sonraki != nullptr) {
            gec = gec->sonraki;
        }
        gec->sonraki = yeni;
    }

    // D\u0131\u015Far\u0131dan \xE7a\u011Fr\u0131lan genel aray\xFCz metotlar\u0131:
    void duzYazdir() {
        cout << "Duz Liste (Bastan Sona): ";
        this->ozyinelemeliDuzYazdir(ilk);
        cout << "NULL" << endl;
    }

    void tersYazdir() {
        cout << "Ters Liste (Call Stack ile Sondan Basa): ";
        this->ozyinelemeliTersYazdir(ilk);
        cout << "BASLANGIC" << endl;
    }

    int elemanSayisi() {
        return this->ozyinelemeliSay(ilk);
    }

    // Y\u0131k\u0131c\u0131 (Destructor) - Heap belle\u011Fi temizler
    ~BagliListe() {
        Dugum* gec = ilk;
        while (gec != nullptr) {
            Dugum* sil = gec;
            gec = gec->sonraki;
            delete sil;
        }
        ilk = nullptr;
    }
};

// ========================================================
// 3. KLAS\u0130K SAYISAL \xD6ZY\u0130NELEME FONKS\u0130YONU (Fakt\xF6riyel)
// ========================================================
int faktoriyel(int n) {
    if (n <= 1) { // Taban Ko\u015Fulu
        return 1;
    }
    return n * faktoriyel(n - 1); // n * (n-1)!
}

// ========================================================
// 4. MAIN FONKS\u0130YONU
// ========================================================
int main() {
    BagliListe liste;

    // Listeye elemanlar\u0131 ekleyelim: 10 -> 20 -> 30 -> 40
    liste.ekle(10);
    liste.ekle(20);
    liste.ekle(30);
    liste.ekle(40);

    // 1. \xD6zyinelemeli D\xFCz Yazd\u0131rma
    cout << "--- 1. DUZ YAZDIRMA ---" << endl;
    liste.duzYazdir();

    // 2. \xD6zyinelemeli Ters Yazd\u0131rma (\xC7ift y\xF6nl\xFC liste olmadan sondan ba\u015Fa yazd\u0131rma!)
    cout << "--- 2. TERS YAZDIRMA (CALL STACK) ---" << endl;
    liste.tersYazdir();

    // 3. \xD6zyinelemeli D\xFC\u011F\xFCm Say\u0131m\u0131
    cout << "--- 3. OZYINELEMELI ELEMAN SAYISI ---" << endl;
    cout << "Toplam Dugum Sayisi: " << liste.elemanSayisi() << endl;

    // 4. Say\u0131sal \xD6zyineleme \xD6rne\u011Fi
    cout << "--- 4. KLASIK FAKTORIYEL CAGRISI ---" << endl;
    cout << "5! = " << faktoriyel(5) << endl;

    return 0;
}`},{name:"\u25B6 Kuyruk / Queue (\xC7al\u0131\u015Ft\u0131r)",description:"FIFO kuyruk: enqueue/dequeue/peek + destructor \u2014 \xC7al\u0131\u015Ft\u0131r",code:`#include <iostream>
using namespace std;

// ========================================================
// 1. D\xDC\u011E\xDCM YAPISI (Heap / \xD6bek Bellek D\xFC\u011F\xFCm\xFC)
// ========================================================
struct Dugum {
    int veri;
    Dugum* sonraki;

    // Sitedeki motorun d\xFC\u011F\xFCm alan\u0131na de\u011Feri do\u011Fru yazabilmesi i\xE7in:
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

// ========================================================
// 2. KUYRUK (QUEUE) SINIFI - FIFO PRENS\u0130B\u0130
// ========================================================
class Kuyruk {
private:
    Dugum* bas;         // Kuyru\u011Fun ba\u015F\u0131ndaki (ilk \xE7\u0131kacak) eleman\u0131 g\xF6steren i\u015Faret\xE7i (Front)
    Dugum* son;         // Kuyru\u011Fun sonundaki (yeni eklenen) eleman\u0131 g\xF6steren i\u015Faret\xE7i (Rear)
    int elemanSayisi;   // Kuyruktaki toplam eleman adedi

public:
    Kuyruk() {
        bas = nullptr;
        son = nullptr;
        elemanSayisi = 0;
    }

    // Kuyruk Bo\u015F mu?
    bool bosMu() {
        return bas == nullptr;
    }

    // ENQUEUE: Kuyru\u011Fa Eleman Ekleme (Her yeni eleman SON'a eklenir)
    void ekle(int veri) {
        cout << ">> ENQUEUE (" << veri << ") kuyruga ekleniyor..." << endl;
        Dugum* yeni = new Dugum(veri);

        if (bas == nullptr) {
            // Kuyruk bo\u015Fsa yeni eleman hem ba\u015F hem de sondur
            bas = yeni;
            son = yeni;
        } else {
            // Kuyrukta eleman varsa eski sonun arkas\u0131na ba\u011Flan\u0131r ve son g\xFCncellenir
            son->sonraki = yeni;
            son = yeni;
        }
        elemanSayisi++;
    }

    // DEQUEUE: Kuyruktan Eleman \xC7\u0131karma (Her zaman BA\u015ETAK\u0130 eleman \xE7\u0131kar)
    void cikar() {
        if (bas == nullptr) {
            cout << "Kuyruk bos, cikarilacak eleman yok!" << endl;
            return;
        }

        cout << ">> DEQUEUE (" << bas->veri << ") kuyruktan cikariliyor..." << endl;
        Dugum* sil = bas;       // 1. Silinecek ba\u015F d\xFC\u011F\xFCm i\u015Faretlenir
        bas = bas->sonraki;    // 2. Ba\u015F bir sonraki d\xFC\u011F\xFCme kayd\u0131r\u0131l\u0131r
        delete sil;            // 3. Eski ba\u015F d\xFC\u011F\xFCm Heap'ten silinir
        elemanSayisi--;

        // E\u011Fer kuyruk tamamen bo\u015Fald\u0131ysa son i\u015Faret\xE7isi de s\u0131f\u0131rlan\u0131r
        if (bas == nullptr) {
            son = nullptr;
        }
    }

    // FRONT / PEEK: Kuyru\u011Fun Ba\u015F\u0131ndaki Eleman\u0131 Okuma (Silmeden)
    int basDegeri() {
        if (bas == nullptr) {
            cout << "Kuyruk bos!" << endl;
            return -1;
        }
        return bas->veri;
    }

    // Kuyru\u011Fu Ba\u015Ftan Sona Yazd\u0131rma
    void yazdir() {
        if (bas == nullptr) {
            cout << "Kuyruk Bos!" << endl;
            return;
        }

        Dugum* gec = bas;
        cout << "Kuyruk (Bas -> Son, Eleman Sayisi: " << elemanSayisi << "): ";
        while (gec != nullptr) {
            cout << "[" << gec->veri << "] -> ";
            gec = gec->sonraki;
        }
        cout << "NULL" << endl;
    }

    // YOK ED\u0130C\u0130 (DESTRUCTOR) - Kuyrukta kalan t\xFCm d\xFC\u011F\xFCmleri tek turda temizler
    ~Kuyruk() {
        Dugum* gec = bas;
        while (gec != nullptr) {
            Dugum* sil = gec;
            gec = gec->sonraki;
            delete sil;
        }
        bas = nullptr;
        son = nullptr;
        elemanSayisi = 0;
    }
};

// ========================================================
// 3. MAIN FONKS\u0130YONU (FIFO Senaryosu Testi)
// ========================================================
int main() {
    Kuyruk kuyruk;

    // 1. ADIM: Kuyru\u011Fa Eleman Ekleme (Enqueue: 10, 20, 30, 40)
    // \u0130lk giren 10 'bas'ta durur, en son giren 40 'son'da durur.
    kuyruk.ekle(10);
    kuyruk.ekle(20);
    kuyruk.ekle(30);
    kuyruk.ekle(40);
    kuyruk.yazdir();

    // 2. ADIM: Kuyru\u011Fun en ba\u015F\u0131ndaki eleman\u0131 kontrol etme (Front)
    cout << "Kuyruk Basindaki Eleman (Front): " << kuyruk.basDegeri() << endl;

    // 3. ADIM: Eleman \xC7\u0131karma (Dequeue: FIFO kural\u0131 gere\u011Fi \u0130LK G\u0130REN 10 \xE7\u0131kar!)
    kuyruk.cikar();
    kuyruk.yazdir();

    // 4. ADIM: Bir eleman daha \xE7\u0131karma (S\u0131radaki 20 \xE7\u0131kar)
    kuyruk.cikar();
    kuyruk.yazdir();

    // 5. ADIM: Araya yeni eleman ekleme (Enqueue: 99 kuyru\u011Fun en sonuna ba\u011Flan\u0131r)
    kuyruk.ekle(99);
    kuyruk.yazdir();

    // 6. ADIM: main() bitti\u011Finde ~Kuyruk() \xE7al\u0131\u015F\u0131r ve
    // Heap'te kalan (30, 40, 99) d\xFC\u011F\xFCmlerini bellekten temizler.
    return 0;
}`},{name:"\u25B6 Ba\u011Fl\u0131 Liste (\xC7al\u0131\u015Ft\u0131r)",description:"D\xFCz (tek y\xF6nl\xFC) liste, while d\xF6ng\xFCs\xFC \u2014 \xC7al\u0131\u015Ft\u0131r",code:`// Tek y\xF6nl\xFC ba\u011Fl\u0131 liste \u2014 ye\u015Fil "Kodu Ad\u0131m Ad\u0131m \xC7al\u0131\u015Ft\u0131r" butonuna bas\u0131n
struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v){ veri = v; sonraki = 0; }
};

class Liste {
public:
    Liste(){ bas = 0; }

    void ekle(int sayi){           // sona ekle
        Dugum* yeni = new Dugum(sayi);
        if (bas == 0){ bas = yeni; return; }
        Dugum* gec = bas;
        while (gec->sonraki != 0){
            gec = gec->sonraki;
        }
        gec->sonraki = yeni;
    }

    void yazdir(){
        Dugum* gec = bas;
        while (gec != 0){
            cout << gec->veri << " -> ";
            gec = gec->sonraki;
        }
    }

    ~Liste(){
        Dugum* gec = bas;
        while (gec != 0){
            Dugum* sil = gec;
            gec = gec->sonraki;
            delete sil;
        }
        bas = 0;
    }
private:
    Dugum* bas;
};

int main(){
    Liste l;
    l.ekle(10);
    l.ekle(20);
    l.ekle(30);
    l.yazdir();
    return 0;
}`},{name:"Temel Pointer",description:"Bir de\u011Fi\u015Fken ve ona i\u015Faret eden bir pointer",code:`int x = 42;
int *p = &x;`},{name:"Dereference",description:"Pointer ile de\u011Fer de\u011Fi\u015Ftirme",code:`int a = 10;
int *ptr = &a;
*ptr = 25;`},{name:"\xC7ift Pointer",description:"\u0130ki seviyeli pointer zinciri",code:`int x = 7;
int *p = &x;
int **pp = &p;`},{name:"NULL Pointer",description:"Bo\u015F (NULL) pointer \xF6rne\u011Fi",code:`int x = 5;
int *p = NULL;`},{name:"Birden Fazla De\u011Fi\u015Fken",description:"Birden fazla de\u011Fi\u015Fken ve pointer",code:`int a = 10;
int b = 20;
int *p = &a;
int *q = &b;`},{name:"Pointer Yeniden Atama",description:"Pointer'\u0131n ba\u015Fka bir de\u011Fi\u015Fkeni g\xF6stermesi",code:`int x = 5;
int y = 15;
int *p = &x;
p = &y;`},{name:"Ba\u011Fl\u0131 Liste (Linked List)",description:"struct + new + -> ile d\xFC\u011F\xFCm zinciri",code:`struct Dugum {
    int veri;
    Dugum* sonraki;
};

Dugum* a = new Dugum(10);
Dugum* b = new Dugum(20);
Dugum* c = new Dugum(30);

a->sonraki = b;
b->sonraki = c;
c->sonraki = nullptr;`},{name:"Dairesel Ba\u011Fl\u0131 Liste",description:"Son d\xFC\u011F\xFCm ba\u015F\u0131 g\xF6sterir (circular)",code:`struct Dugum {
    int veri;
    Dugum* sonraki;
};

Dugum* a = new Dugum(5);
Dugum* b = new Dugum(15);
Dugum* c = new Dugum(25);

a->sonraki = b;
b->sonraki = c;
c->sonraki = a;`},{name:"\xC7ift Y\xF6nl\xFC Liste (Doubly)",description:"onceki ve sonraki alanlar\u0131",code:`struct Dugum {
    int veri;
    Dugum* onceki;
    Dugum* sonraki;
};

Dugum* a = new Dugum(1);
Dugum* b = new Dugum(2);

a->sonraki = b;
b->onceki = a;
a->onceki = nullptr;
b->sonraki = nullptr;`}]});var yk={};Za(yk,{default:()=>kk});function kk({code:e,onCodeChange:t,errors:i,highlightLine:n,callerLines:a,callStack:l,readOnly:r,closing:u}){let[s,o]=(0,ki.useState)(!1),[d,y]=(0,ki.useState)(0),g=(0,ki.useRef)(null),k=(0,ki.useCallback)(f=>{t(f?.code??""),o(!1)},[t]),b=(i??[]).map(f=>f?.line??0),w=(e??"").split(`
`),R=a??[],m=l&&l.length>0?l[l.length-1]:null,c=(0,ki.useCallback)(f=>{if(!f||!g.current)return;let h=g.current,T=(f-1)*Pl;h.scrollTop=Math.max(0,T-h.clientHeight/2),y(h.scrollTop)},[]);return(0,ki.useEffect)(()=>{if(!n||!g.current)return;let f=g.current,h=(n-1)*Pl,T=f.scrollTop,D=T+f.clientHeight;(h<T+Pl||h>D-Pl*2)&&(f.scrollTop=Math.max(0,h-f.clientHeight/2),y(f.scrollTop))},[n]),(0,G.jsxs)("div",{className:"flex flex-col h-full bg-[#0d1117] border-r border-slate-800",children:[(0,G.jsxs)("div",{className:"flex items-center justify-between px-3 py-2 bg-[#161b22] border-b border-slate-800",children:[(0,G.jsxs)("div",{className:"flex items-center gap-2",children:[(0,G.jsx)(Qg,{className:"w-4 h-4 text-cyan-400"}),(0,G.jsx)("span",{className:"text-sm font-semibold text-slate-200",children:"Kod Edit\xF6r\xFC"}),r&&(0,G.jsxs)("span",{className:"flex items-center gap-1 text-[10px] text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded",children:[(0,G.jsx)(Ig,{className:"w-3 h-3"})," \xC7al\u0131\u015Fma modu"]})]}),(0,G.jsxs)("div",{className:"relative",children:[(0,G.jsxs)("button",{onClick:()=>o(!s),className:"flex items-center gap-1 px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors",children:[(0,G.jsx)(Fg,{className:"w-3 h-3"}),"\xD6rnekler",(0,G.jsx)(Ru,{className:"w-3 h-3"})]}),s&&(0,G.jsx)("div",{className:"absolute right-0 top-full mt-1 w-60 max-h-80 overflow-auto bg-[#1c2333] border border-slate-700 rounded-lg shadow-xl z-50",children:(pk??[]).map((f,h)=>(0,G.jsxs)("button",{onClick:()=>k(f),className:"block w-full text-left px-3 py-2 hover:bg-slate-700/50 transition-colors first:rounded-t-lg last:rounded-b-lg",children:[(0,G.jsx)("div",{className:"text-sm text-slate-200 font-medium",children:f?.name??""}),(0,G.jsx)("div",{className:"text-xs text-slate-500",children:f?.description??""})]},h))})]})]}),r&&m&&m.line!==n&&(0,G.jsxs)("div",{className:"px-2.5 py-1.5 bg-amber-950/35 border-b border-amber-700/40 flex flex-col gap-1",children:[(0,G.jsxs)("div",{className:"flex items-center justify-between gap-1 flex-wrap",children:[(0,G.jsxs)("button",{type:"button",onClick:()=>c(m.line),className:"flex items-center gap-1 text-[11px] font-mono hover:brightness-125 transition text-left",style:{color:Ut(l.length-1)},title:"Ayr\u0131ld\u0131\u011F\u0131 sat\u0131ra gitmek i\xE7in t\u0131klay\u0131n",children:[(0,G.jsx)(Jg,{className:"w-3 h-3 flex-shrink-0"}),(0,G.jsxs)("span",{children:[u?"Kapat\u0131l\u0131yor \u2014 d\xF6n\xFClecek sat\u0131r: ":"Ayr\u0131ld\u0131\u011F\u0131 sat\u0131r: ",(0,G.jsxs)("strong",{className:"underline",children:["Sat\u0131r ",m.line]})," (",m.fromFunc," \u2192 ",m.targetFunc,")",u?" \u23CE kapat\u0131l\u0131yor":""]})]}),n&&(0,G.jsxs)("button",{type:"button",onClick:()=>c(n),className:"text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25 transition-colors flex-shrink-0",title:"Aktif sat\u0131ra d\xF6n",children:["Aktif: S.",n]})]}),l&&l.length>1&&(0,G.jsxs)("div",{className:"flex flex-col text-[10px] font-mono text-slate-400 max-h-32 overflow-y-auto pr-1",children:[(0,G.jsx)("span",{className:"text-slate-500 mb-0.5",children:"\xC7a\u011Fr\u0131 zinciri (en \xFCstte ilk \xE7a\u011F\u0131ran):"}),l.map((f,h)=>(0,G.jsxs)("button",{type:"button",onClick:()=>c(f.line),className:"flex items-center gap-1 text-left hover:brightness-125 rounded px-1 py-[1px] border-l-2",style:{marginLeft:h*14,borderLeftColor:Ut(h),backgroundColor:Wl(Ut(h),.1)},title:`${f.fromFunc} i\xE7inde sat\u0131r ${f.line}: ${f.reason??f.targetFunc}`,children:[h>0&&(0,G.jsx)("span",{style:{color:Ut(h-1)},children:"\u21B3"}),(0,G.jsx)("span",{className:"font-bold",style:{color:Ut(h)},children:f.fromFunc}),(0,G.jsxs)("span",{className:"whitespace-nowrap",style:{color:Ut(h)},children:["sat\u0131r ",f.line]}),(0,G.jsx)("span",{className:"truncate max-w-[160px]",style:{color:Wl(Ut(h),.85)},children:f.reason??""}),(0,G.jsx)("span",{className:"whitespace-nowrap flex-shrink-0 font-bold",style:{color:Ut(h)},children:u&&h===l.length-1?"\u23CE kapat\u0131l\u0131yor":"\u2193"})]},h)),(0,G.jsxs)("button",{type:"button",onClick:()=>n&&c(n),className:"flex items-center gap-1 text-left rounded px-1 py-[1px] bg-cyan-500/10",style:{marginLeft:l.length*14},children:[(0,G.jsx)("span",{className:"text-cyan-400",children:"\u21B3"}),(0,G.jsx)("span",{className:"text-cyan-300 font-bold",children:l[l.length-1].targetFunc}),(0,G.jsxs)("span",{className:"text-slate-400",children:["\u015Fu an sat\u0131r ",n]})]})]})]}),(0,G.jsxs)("div",{className:"flex-1 relative overflow-hidden",children:[(0,G.jsx)("div",{className:"absolute left-0 top-0 right-0 p-2 pointer-events-none select-none",style:{transform:`translateY(${-d}px)`},children:w.map((f,h)=>{let T=h+1,D=b.includes(T),z=n===T,O=!z&&R.includes(T),x=O?(l??[]).reduce((V,$,re)=>$.line===T?re:V,-1):-1,N=x>=0?(l??[])[x]:null,U=O&&m?.line===T,Y=x>=0?Ut(x):"#f59e0b";return(0,G.jsxs)("div",{className:"flex items-center",style:{height:Pl},children:[(0,G.jsx)("div",{className:`text-right pr-2 text-xs leading-6 w-8 flex-shrink-0 bg-[#0d1117] ${z?"text-cyan-300 font-bold":O?"font-bold":"text-slate-600"}`,style:!z&&O?{color:Y}:void 0,children:T}),(0,G.jsx)("div",{className:`flex-1 h-6 rounded-sm flex items-center justify-end pr-2 ${z?"bg-cyan-500/20 border-l-2 border-cyan-400":O?"border-l-2":D?"bg-red-900/30 border-l-2 border-red-500":""}`,style:!z&&O?{backgroundColor:Wl(Y,U?.22:.12),borderLeftColor:Y}:void 0,children:O&&N&&(0,G.jsx)("span",{className:"text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0d1117]/90 border shadow-sm",style:{color:Y,borderColor:Wl(Y,.6)},children:U&&u?`\u23CE ${x+1}. \xE7a\u011Fr\u0131 kapat\u0131l\u0131yor`:`\u21B3 ${x+1}. \xE7a\u011Fr\u0131 \u2014 ${U?`Buradan ayr\u0131ld\u0131 \u2192 ${N.targetFunc}`:`\u2192 ${N.targetFunc}`}`})})]},h)})}),(0,G.jsx)("textarea",{ref:g,value:e??"",onChange:f=>t(f?.target?.value??""),onScroll:f=>y(f.target.scrollTop),readOnly:r,wrap:"off",className:`w-full h-full p-2 pl-10 bg-transparent text-slate-300 caret-cyan-400 font-mono text-sm leading-6 resize-none outline-none relative whitespace-pre overflow-auto ${r?"cursor-default":""}`,spellCheck:!1,placeholder:`// C/C++ pointer kodu yaz\u0131n...
// \xD6rnek:
int x = 5;
int *p = &x;`})]}),(i??[]).length>0&&(0,G.jsxs)("div",{className:"border-t border-slate-800 bg-red-950/30 max-h-32 overflow-auto",children:[(0,G.jsxs)("div",{className:"flex items-center gap-1 px-3 py-1 text-xs text-red-400",children:[(0,G.jsx)(Cu,{className:"w-3 h-3"}),"Hatalar (",(i??[]).length,")"]}),(i??[]).map((f,h)=>(0,G.jsxs)("div",{className:"px-3 py-1 text-xs text-red-300 font-mono",children:[(0,G.jsxs)("span",{className:"text-red-500",children:["Sat\u0131r ",f?.line??"?",":"]})," ",f?.message??"",(0,G.jsx)("span",{className:"text-red-700 ml-2",children:f?.code??""})]},h))]})]})}var ki,G,Pl,hk=ii(()=>{"use strict";"use client";ki=Ke(xi());gk();Bc();Fl();G=Ke(ct()),Pl=24});var bk,vk=ii(()=>{"use strict";bk=[{topic:"diziler",title:"Dizi parametresi: diziArttir(int* p, int boyut)",description:'Dizi fonksiyona verilirken kopyalanmaz; fonksiyon ilk eleman\u0131n adresini (p) al\u0131r. Bu y\xFCzden p[i]++ ana programdaki diziyi de\u011Fi\u015Ftirir. \xC7a\u011Fr\u0131 ad\u0131m\u0131nda "arg\xFCmanlar" sat\u0131r\u0131na ve dizi kutusunun de\u011Fi\u015Fen h\xFCcrelerine bak\u0131n.',expect:`Once: 2 3 4
Sonra: 3 4 5
`,code:`#include <iostream>
using namespace std;

void diziArttir(int* p, int boyut) {
    for (int i = 0; i < boyut; i++) {
        p[i]++;
    }
}

int main() {
    int dizi[] = {2, 3, 4};
    cout << "Once: " << dizi[0] << " " << dizi[1] << " " << dizi[2] << endl;
    diziArttir(dizi, 3);
    cout << "Sonra: " << dizi[0] << " " << dizi[1] << " " << dizi[2] << endl;
    return 0;
}`},{topic:"diziler",title:"\u0130\u015Faret\xE7i aritmeti\u011Fi: p+1, *(p+1), p++",description:"Bir dizi i\u015Faret\xE7isine 1 eklemek bir SONRAK\u0130 ELEMANA ge\xE7mek demektir (adres 4 byte artar). *(p+1) ile dizi[1] ayn\u0131 de\u011Ferdir. De\u011Fi\u015Fken tablosunda p adresinin her p++ ile nas\u0131l 4 artt\u0131\u011F\u0131n\u0131 izleyin.",expect:`20 20 30
30
`,code:`#include <iostream>
using namespace std;

int main() {
    int dizi[] = {10, 20, 30, 40};
    int* p = dizi;

    cout << *(p + 1) << " " << dizi[1] << " " << *(p + 2) << endl;

    p++;
    p++;
    cout << *p << endl;
    return 0;
}`},{topic:"diziler",title:"\u0130\u015Faret\xE7i dizisi: int* dizi[5], new int(15), new int[]{...}",description:"Dizinin her h\xFCcresi bir i\u015Faret\xE7idir. H\xFCcre 0 tek bir int, h\xFCcre 2 ise \xFC\xE7 elemanl\u0131 bir dizi g\xF6sterir; h\xFCcre 1 ve 3 bo\u015F (NULL) kal\u0131r. delete ile tek de\u011Fer, delete[] ile dizi silinir. Hangi okun hangi kutuya gitti\u011Fine bak\u0131n.",expect:`15 2
`,code:`#include <iostream>
using namespace std;

int main() {
    int* dizi[4];
    for (int i = 0; i < 4; i++) {
        dizi[i] = nullptr;
    }

    dizi[0] = new int(15);
    dizi[2] = new int[3]{1, 2, 3};

    cout << *dizi[0] << " " << dizi[2][1] << endl;

    delete dizi[0];
    delete[] dizi[2];
    return 0;
}`},{topic:"diziler",title:"Nesne dizisi: new Sayi[3], p->yazdir(), p[2].yazdir()",description:"new Sayi[3] \xFC\xE7 ayr\u0131 nesne \xFCretir ve her biri i\xE7in kurucu \xE7al\u0131\u015F\u0131r. p->yazdir() ilk eleman\u0131, p[2].yazdir() \xFC\xE7\xFCnc\xFCy\xFC \xE7a\u011F\u0131r\u0131r. delete[] her eleman\u0131n y\u0131k\u0131c\u0131s\u0131n\u0131 da \xE7al\u0131\u015Ft\u0131r\u0131r.",expect:`10
30
`,code:`#include <iostream>
using namespace std;

int sayac = 0;

class Sayi {
public:
    Sayi() {
        sayac++;
        deger = sayac * 10;
    }
    void yazdir() {
        cout << deger << endl;
    }
private:
    int deger;
};

int main() {
    Sayi* p = new Sayi[3];
    p->yazdir();
    p[2].yazdir();
    delete[] p;
    return 0;
}`},{topic:"pointer",title:"De\u011Fer, adres ve referansla \xE7a\u011Fr\u0131: swap",description:"\xDC\xE7 swap yaz\u0131l\u0131\u015F\u0131 yan yana. (1) De\u011Ferle \xE7a\u011Fr\u0131: parametreler KOPYA oldu\u011Fu i\xE7in ana programdaki de\u011Fi\u015Fkenler de\u011Fi\u015Fmez. (2) Adresle \xE7a\u011Fr\u0131: &a g\xF6nderilir, *x ile as\u0131l de\u011Fi\u015Fken de\u011Fi\u015Fir. (3) Referansla \xE7a\u011Fr\u0131: int& parametre ayn\u0131 kutunun takma ad\u0131d\u0131r. Ad\u0131m ad\u0131m izlerken a ve b kutular\u0131n\u0131n ne zaman STACK'te belirdi\u011Fine bak\u0131n.",expect:`1 2
2 1
1 2
`,code:`#include <iostream>
using namespace std;

void swapDeger(int x, int y) {
    int gecici = x;
    x = y;
    y = gecici;
}

void swapAdres(int* x, int* y) {
    int gecici = *x;
    *x = *y;
    *y = gecici;
}

void swapReferans(int& x, int& y) {
    int gecici = x;
    x = y;
    y = gecici;
}

int main() {
    int a = 1;
    int b = 2;

    swapDeger(a, b);
    cout << a << " " << b << endl;

    swapAdres(&a, &b);
    cout << a << " " << b << endl;

    swapReferans(a, b);
    cout << a << " " << b << endl;
    return 0;
}`},{topic:"pointer",title:"& ve * : isaretci = &sayi",description:`&sayi de\u011Fi\u015Fkenin adresini verir; *isaretci o adresteki de\u011Fere ula\u015F\u0131r. isaretci kutusundan sayi kutusuna giden ok "bu adresi tutuyorum" demektir. *isaretci = 9 yaz\u0131nca sayi'n\u0131n de\u011Fi\u015Fti\u011Fini g\xF6r\xFCn.`,expect:`5 5
9
`,code:`#include <iostream>
using namespace std;

int main() {
    int sayi = 5;
    int* isaretci = &sayi;

    cout << sayi << " " << *isaretci << endl;

    *isaretci = 9;
    cout << sayi << endl;
    return 0;
}`},{topic:"pointer",title:"Adresle \xE7a\u011Fr\u0131: arttir(&x), (*x)++",description:"Fonksiyona de\u011Fi\u015Fkenin adresi verilir. Fonksiyon i\xE7inde (*x)++ ana programdaki x'i art\u0131r\u0131r. \xC7A\u011ERI ad\u0131m\u0131nda x kutusunun STACK'te olu\u015Ftu\u011Funu ve parametreden ona ok gitti\u011Fini g\xF6r\xFCn.",expect:`7
`,code:`#include <iostream>
using namespace std;

void arttir(int* x) {
    (*x)++;
}

int main() {
    int x = 5;
    arttir(&x);
    arttir(&x);
    cout << x << endl;
    return 0;
}`},{topic:"bellek",title:"Bellek s\u0131z\u0131nt\u0131s\u0131: delete unutulursa",description:"p \xF6nce 1 de\u011Ferli kutuyu, sonra 2 de\u011Ferli kutuyu g\xF6sterir. \u0130lk kutuya giden son ok koptu\u011Fu i\xE7in ona art\u0131k ula\u015F\u0131lamaz ama HEAP'ten silinmedi: bu bellek s\u0131z\u0131nt\u0131s\u0131d\u0131r (memory leak). Do\u011Frusu, p'yi de\u011Fi\u015Ftirmeden \xF6nce delete p yazmakt\u0131r.",expect:`2
`,code:`#include <iostream>
using namespace std;

int main() {
    int* p = new int(1);
    p = new int(2);
    cout << *p << endl;
    delete p;
    return 0;
}`},{topic:"bellek",title:"Referans: int& r = x (ayn\u0131 kutunun iki ad\u0131)",description:"r, x'in takma ad\u0131d\u0131r; ikisi ayn\u0131 kutuyu payla\u015F\u0131r. r \xFCzerinden yap\u0131lan de\u011Fi\u015Fiklik x'i de de\u011Fi\u015Ftirir. \u0130\u015Faret\xE7iden fark\u0131: r'nin kendine ait bir adresi/oku yoktur, hi\xE7 NULL olamaz.",expect:`8 8
`,code:`#include <iostream>
using namespace std;

int main() {
    int x = 5;
    int& r = x;
    r = 8;
    cout << x << " " << r << endl;
    return 0;
}`},{topic:"tek",title:"BagliListe s\u0131n\u0131f\u0131: ekle, yazdir, cikar, yok edici",description:"Slayttaki s\u0131n\u0131f\u0131n tamam\u0131. cikar() \xFC\xE7 durumu ay\u0131r\u0131r: liste bo\u015F, tek d\xFC\u011F\xFCm, birden \xE7ok d\xFC\u011F\xFCm. Birden \xE7ok d\xFC\u011F\xFCmde gec, sondan bir \xF6nceki d\xFC\u011F\xFCmde durur (gec->sonraki->sonraki != 0). Yok edici (~BagliListe) program bitince her d\xFC\u011F\xFCm\xFC sil/gec ikilisiyle tek tek siler.",expect:`15,33,44,
15,33,
`,code:`#include <iostream>
using namespace std;

class Dugum {
public:
    Dugum(int veri) {
        this->veri = veri;
        sonraki = NULL;
    }
    int veri;
    Dugum* sonraki;
};

class BagliListe {
public:
    BagliListe() {
        ilk = 0;
    }
    ~BagliListe() {
        Dugum* gec = ilk;
        while (gec != 0) {
            Dugum* sil = gec;
            gec = gec->sonraki;
            delete sil;
        }
    }
    void ekle(int sayi) {
        Dugum* yeni = new Dugum(sayi);
        if (ilk == 0) {
            ilk = yeni;
            return;
        }
        Dugum* gec = ilk;
        while (gec->sonraki != 0) {
            gec = gec->sonraki;
        }
        gec->sonraki = yeni;
    }
    void cikar() {
        if (ilk == 0) return;
        if (ilk->sonraki == 0) {
            delete ilk;
            ilk = 0;
            return;
        }
        Dugum* gec = ilk;
        while (gec->sonraki->sonraki != 0) {
            gec = gec->sonraki;
        }
        delete gec->sonraki;
        gec->sonraki = 0;
    }
    void yazdir() {
        Dugum* gec = ilk;
        while (gec != 0) {
            cout << gec->veri << ",";
            gec = gec->sonraki;
        }
        cout << endl;
    }
private:
    Dugum* ilk;
};

int main() {
    BagliListe liste;
    liste.ekle(15);
    liste.ekle(33);
    liste.ekle(44);
    liste.yazdir();
    liste.cikar();
    liste.yazdir();
    return 0;
}`},{topic:"sablon",title:"\u015Eablon fonksiyon: template<typename Tur> topla",description:"Ayn\u0131 g\xF6vdeli fonksiyonu her t\xFCr i\xE7in tekrar yazmak yerine t\xFCr bir parametre olur. topla<int>(2,5) ve topla<float>(5.0f, 9.0f) ayn\u0131 \u015Fablondan \xFCretilir. (Bu g\xF6rselle\u015Ftirici \u015Fablon t\xFCrlerini say\u0131 olarak i\u015Fler.)",expect:`7
14
`,code:`#include <iostream>
using namespace std;

template<typename Tur>
Tur topla(Tur s1, Tur s2) {
    return s1 + s2;
}

int main() {
    cout << topla<int>(2, 5) << endl;
    cout << topla<float>(5.0f, 9.0f) << endl;
    return 0;
}`},{topic:"sablon",title:"\u015Eablon s\u0131n\u0131f: Yigin<int> (sabit dizili)",description:"template<typename T> class Yigin s\u0131n\u0131f\u0131 her t\xFCr i\xE7in tek yaz\u0131l\u0131r; Yigin<int> y; ile int'lik y\u0131\u011F\u0131n olu\u015Fur. veriler dizisi s\u0131n\u0131f\u0131n i\xE7inde ayr\u0131 bir dizi kutusu olarak g\xF6r\xFCn\xFCr; tepe indeksi ekle/cikar ile hareket eder.",expect:`33 22
`,code:`#include <iostream>
using namespace std;

const int MAX = 5;

template<typename T>
class Yigin {
public:
    Yigin() {
        tepe = -1;
    }
    void ekle(T veri) {
        if (tepe < MAX - 1) {
            tepe++;
            veriler[tepe] = veri;
        }
    }
    void cikar() {
        if (tepe != -1) tepe--;
    }
    T getir() {
        return veriler[tepe];
    }
private:
    int tepe;
    T veriler[MAX];
};

int main() {
    Yigin<int> y;
    y.ekle(11);
    y.ekle(22);
    y.ekle(33);
    cout << y.getir() << " ";
    y.cikar();
    cout << y.getir() << endl;
    return 0;
}`},{topic:"cift",title:"Tek y\xF6nl\xFC dairesel liste: dugumSayisi ile gezme",description:'Son d\xFC\u011F\xFCm\xFCn sonraki i\u015Faret\xE7isi 0 de\u011Fil ilk d\xFC\u011F\xFCmd\xFCr. Bu y\xFCzden "sonraki != 0" d\xF6ng\xFCs\xFC hi\xE7 bitmez; d\xFC\u011F\xFCm say\u0131s\u0131 tutulur ve for ile o kadar d\xF6n\xFCl\xFCr. Eklemede yeni->sonraki = ilk ba\u011F\u0131n\u0131 ve son d\xFC\u011F\xFCm\xFCn yeni d\xFC\u011F\xFCme ba\u011Flanmas\u0131n\u0131 izleyin.',expect:`15,33,44,
15,33,
`,code:`#include <iostream>
using namespace std;

class Dugum {
public:
    Dugum(int veri) {
        this->veri = veri;
        sonraki = NULL;
    }
    int veri;
    Dugum* sonraki;
};

class DaireselBagliListe {
public:
    DaireselBagliListe() {
        ilk = 0;
        dugumSayisi = 0;
    }
    void ekle(int sayi) {
        Dugum* yeni = new Dugum(sayi);
        if (ilk == 0) {
            ilk = yeni;
            ilk->sonraki = ilk;
        } else {
            Dugum* gec = ilk;
            int tur = 0;
            while (tur != dugumSayisi - 1) {
                gec = gec->sonraki;
                tur++;
            }
            yeni->sonraki = gec->sonraki;
            gec->sonraki = yeni;
        }
        dugumSayisi++;
    }
    void cikar() {
        if (ilk == 0) return;
        if (ilk->sonraki == ilk) {
            delete ilk;
            ilk = 0;
        } else {
            Dugum* gec = ilk;
            while (gec->sonraki->sonraki != ilk) {
                gec = gec->sonraki;
            }
            delete gec->sonraki;
            gec->sonraki = ilk;
        }
        dugumSayisi--;
    }
    void yazdir() {
        Dugum* gec = ilk;
        for (int i = 0; i < dugumSayisi; i++) {
            cout << gec->veri << ",";
            gec = gec->sonraki;
        }
        cout << endl;
    }
private:
    Dugum* ilk;
    int dugumSayisi;
};

int main() {
    DaireselBagliListe liste;
    liste.ekle(15);
    liste.ekle(33);
    liste.ekle(44);
    liste.yazdir();
    liste.cikar();
    liste.yazdir();
    return 0;
}`},{topic:"cift",title:"\u0130ki y\xF6nl\xFC liste (slayt): DDugum, ekle ve cikar",description:"Her d\xFC\u011F\xFCmde hem sonraki hem onceki i\u015Faret\xE7isi vard\u0131r. Eklemede iki ba\u011F kurulur: gec->sonraki = yeni ve yeni->onceki = gec. \u0130ki y\xF6nl\xFC oldu\u011Fu i\xE7in sondan ba\u015Fa da gezilebilir (yazdirTers).",expect:`15,33,44,
44,33,15,
15,33,
`,code:`#include <iostream>
using namespace std;

class DDugum {
public:
    DDugum(int veri) {
        this->veri = veri;
        sonraki = onceki = 0;
    }
    int veri;
    DDugum* onceki;
    DDugum* sonraki;
};

class IkiYonluBagliListe {
public:
    IkiYonluBagliListe() {
        ilk = 0;
    }
    void ekle(int sayi) {
        DDugum* yeni = new DDugum(sayi);
        if (ilk == 0) {
            ilk = yeni;
            return;
        }
        DDugum* gec = ilk;
        while (gec->sonraki != 0) {
            gec = gec->sonraki;
        }
        gec->sonraki = yeni;
        yeni->onceki = gec;
    }
    void cikar() {
        if (ilk == 0) return;
        if (ilk->sonraki == 0) {
            delete ilk;
            ilk = 0;
            return;
        }
        DDugum* gec = ilk;
        while (gec->sonraki != 0) {
            gec = gec->sonraki;
        }
        gec->onceki->sonraki = 0;
        delete gec;
    }
    void yazdir() {
        DDugum* gec = ilk;
        while (gec != 0) {
            cout << gec->veri << ",";
            gec = gec->sonraki;
        }
        cout << endl;
    }
    void yazdirTers() {
        DDugum* gec = ilk;
        while (gec->sonraki != 0) {
            gec = gec->sonraki;
        }
        while (gec != 0) {
            cout << gec->veri << ",";
            gec = gec->onceki;
        }
        cout << endl;
    }
private:
    DDugum* ilk;
};

int main() {
    IkiYonluBagliListe liste;
    liste.ekle(15);
    liste.ekle(33);
    liste.ekle(44);
    liste.yazdir();
    liste.yazdirTers();
    liste.cikar();
    liste.yazdir();
    return 0;
}`},{topic:"cift",title:"Dairesel iki y\xF6nl\xFC liste: ilk->onceki = son",description:"Hem son->sonraki ilk'i, hem ilk->onceki son'u g\xF6sterir; liste iki y\xF6nde de halka olur. Ekleme d\xF6rt ba\u011F kurar: gec->sonraki, yeni->onceki, yeni->sonraki, ilk->onceki. dugumGetir(sira) ilk d\xFC\u011F\xFCmden sira kadar ilerleyerek istenen d\xFC\u011F\xFCm\xFC bulur.",expect:`88 44
`,code:`#include <iostream>
using namespace std;

class DDugum {
public:
    DDugum(int veri) {
        this->veri = veri;
        sonraki = onceki = 0;
    }
    int veri;
    DDugum* onceki;
    DDugum* sonraki;
};

class DaireselListe {
public:
    DaireselListe() {
        ilk = 0;
        dugumSayisi = 0;
    }
    void ekle(int sayi) {
        DDugum* yeni = new DDugum(sayi);
        if (ilk == 0) {
            ilk = yeni;
            ilk->sonraki = ilk;
            ilk->onceki = ilk;
        } else {
            DDugum* gec = ilk;
            while (gec->sonraki != ilk) {
                gec = gec->sonraki;
            }
            gec->sonraki = yeni;
            yeni->onceki = gec;
            yeni->sonraki = ilk;
            ilk->onceki = yeni;
        }
        dugumSayisi++;
    }
    DDugum* dugumGetir(int sira) {
        if (sira < 0 || sira >= dugumSayisi) return 0;
        DDugum* gec = ilk;
        for (int i = 0; i < sira; i++) {
            gec = gec->sonraki;
        }
        return gec;
    }
    int sonVeri() {
        return ilk->onceki->veri;
    }
private:
    DDugum* ilk;
    int dugumSayisi;
};

int main() {
    DaireselListe liste;
    liste.ekle(15);
    liste.ekle(33);
    liste.ekle(44);
    liste.ekle(88);
    DDugum* d = liste.dugumGetir(2);
    cout << liste.sonVeri() << " " << d->veri << endl;
    return 0;
}`},{topic:"yigit",title:"Sabit boyutlu Y\u0131\u011F\u0131n s\u0131n\u0131f\u0131 (dizi + tepe) ve istisna",description:"tepe ba\u015Flang\u0131\xE7ta -1 (bo\u015F). ekle: tepe++ sonra veriler[tepe] = veri. cikar: yaln\u0131zca tepe--. Bo\u015F y\u0131\u011F\u0131ndan getir() \xE7a\u011Fr\u0131l\u0131nca throw ile istisna f\u0131rlat\u0131l\u0131r, catch bunu yakalar. Metotlar s\u0131n\u0131f\u0131n d\u0131\u015F\u0131nda (Yigin::ekle) tan\u0131mland\u0131.",expect:`33
22
Hata: Yigin Bos
`,code:`#include <iostream>
using namespace std;

const int MAX = 5;

class Yigin {
public:
    Yigin();
    void ekle(int veri);
    void cikar();
    bool bosmu();
    int getir();
private:
    int tepe;
    int veriler[MAX];
};

Yigin::Yigin() {
    tepe = -1;
}

void Yigin::ekle(int veri) {
    if (tepe < MAX - 1) {
        tepe++;
        veriler[tepe] = veri;
    }
}

void Yigin::cikar() {
    if (tepe != -1) {
        tepe--;
    }
}

bool Yigin::bosmu() {
    return tepe == -1;
}

int Yigin::getir() {
    if (tepe != -1) return veriler[tepe];
    throw out_of_range("Yigin Bos");
}

int main() {
    Yigin y;
    y.ekle(11);
    y.ekle(22);
    y.ekle(33);
    cout << y.getir() << endl;
    y.cikar();
    cout << y.getir() << endl;
    y.cikar();
    y.cikar();
    try {
        y.getir();
    } catch (exception& e) {
        cout << "Hata: " << e.what() << endl;
    }
    return 0;
}`},{topic:"yigit",title:"Dinamik y\u0131\u011F\u0131n: genislet() ile kapasite art\u0131rma",description:"veriler heap'te bir dizi g\xF6steren i\u015Faret\xE7idir. Yer bitti\u011Finde genislet(): (1) daha b\xFCy\xFCk yeni alan al\u0131n\u0131r, (2) eski veriler kopyalan\u0131r, (3) eski alan delete[] ile silinir, (4) veriler yeni alan\u0131 g\xF6sterir. Dizi kutusunun b\xFCy\xFCmesini ve eski kutunun kaybolmas\u0131n\u0131 izleyin.",expect:`5 4 3
`,code:`#include <iostream>
using namespace std;

class Yigin {
public:
    Yigin() {
        tepe = -1;
        kapasite = 0;
        veriler = 0;
        genislet(2);
    }
    ~Yigin() {
        delete[] veriler;
    }
    void genislet(int boyut) {
        int* yeniAlan = new int[boyut + kapasite];
        for (int i = 0; i <= tepe; i++) {
            yeniAlan[i] = veriler[i];
        }
        if (veriler) {
            delete[] veriler;
        }
        veriler = yeniAlan;
        kapasite += boyut;
    }
    void ekle(int veri) {
        if (tepe == kapasite - 1) {
            genislet(kapasite);
        }
        tepe++;
        veriler[tepe] = veri;
    }
    int getir() {
        return veriler[tepe];
    }
    void cikar() {
        if (tepe != -1) tepe--;
    }
private:
    int tepe;
    int kapasite;
    int* veriler;
};

int main() {
    Yigin y;
    y.ekle(3);
    y.ekle(4);
    y.ekle(5);
    cout << y.getir() << " ";
    y.cikar();
    cout << y.getir() << " ";
    y.cikar();
    cout << y.getir() << endl;
    return 0;
}`},{topic:"yigit",title:"Ba\u011Fl\u0131 liste ile y\u0131\u011F\u0131n: tepe i\u015Faret\xE7isi",description:"Yeni d\xFC\u011F\xFCm listenin BA\u015EINA eklenir: yeni->sonraki = tepe; tepe = yeni. \xC7\u0131karmada tepe bir sonraki d\xFC\u011F\xFCme kayar, eski tepe silinir. Dizi s\u0131n\u0131r\u0131 yoktur; ekle/cikar O(1) \xE7al\u0131\u015F\u0131r.",expect:`33
22
`,code:`#include <iostream>
using namespace std;

class Dugum {
public:
    Dugum(int veri) {
        this->veri = veri;
        sonraki = 0;
    }
    int veri;
    Dugum* sonraki;
};

class Yigin {
public:
    Yigin() {
        tepe = 0;
    }
    void ekle(int veri) {
        Dugum* yeni = new Dugum(veri);
        if (tepe != 0) {
            yeni->sonraki = tepe;
        }
        tepe = yeni;
    }
    void cikar() {
        if (tepe != 0) {
            Dugum* silinecek = tepe;
            tepe = tepe->sonraki;
            delete silinecek;
        }
    }
    int getir() {
        if (tepe != 0) return tepe->veri;
        throw out_of_range("Yigin Bos");
    }
private:
    Dugum* tepe;
};

int main() {
    Yigin y;
    y.ekle(11);
    y.ekle(22);
    y.ekle(33);
    cout << y.getir() << endl;
    y.cikar();
    cout << y.getir() << endl;
    return 0;
}`},{topic:"yigit",title:"Taban d\xF6n\xFC\u015Ft\xFCrme: y\u0131\u011F\u0131n + string (123 \u2192 2'lik / 16'l\u0131k)",description:'sayi % taban ile elde edilen basamaklar SONDAN ba\u015Fa do\u011Fru bulunur; y\u0131\u011F\u0131na at\u0131l\u0131p \xE7\u0131kar\u0131l\u0131nca ters \xE7evrilmi\u015F (do\u011Fru) s\u0131ra elde edilir. Rakam, "0123456789ABCDEF" yaz\u0131s\u0131nda indeks olarak kullan\u0131larak karaktere \xE7evrilir.',expect:`1111011
7B
`,code:`#include <iostream>
using namespace std;

const int MAX = 20;

template<typename T>
class Yigin {
public:
    Yigin() {
        tepe = -1;
    }
    void ekle(T veri) {
        tepe++;
        veriler[tepe] = veri;
    }
    void cikar() {
        tepe--;
    }
    T getir() {
        return veriler[tepe];
    }
    bool bosmu() {
        return tepe == -1;
    }
private:
    int tepe;
    T veriler[MAX];
};

string yaziyaCevir(int sayi, int taban) {
    string chBasamaklar = "0123456789ABCDEF";
    string strSayi = "";
    Yigin<int> yigin;
    while (sayi != 0) {
        int basamak = sayi % taban;
        yigin.ekle(basamak);
        sayi = sayi / taban;
    }
    while (!yigin.bosmu()) {
        strSayi += chBasamaklar[yigin.getir()];
        yigin.cikar();
    }
    return strSayi;
}

int main() {
    cout << yaziyaCevir(123, 2) << endl;
    cout << yaziyaCevir(123, 16) << endl;
    return 0;
}`},{topic:"yigit",title:"Parantez kontrol\xFC: { ( ) [ ] } e\u015Fle\u015Fiyor mu?",description:"A\xE7an parantez y\u0131\u011F\u0131na konur; kapatan parantez gelince y\u0131\u011F\u0131n\u0131n tepesindeki a\xE7anla e\u015Fle\u015Fmesi gerekir. Yaz\u0131 bitince y\u0131\u011F\u0131n bo\u015Fsa ifade do\u011Frudur. \u0130kinci ifadede ( ile ] e\u015Fle\u015Fmedi\u011Fi i\xE7in hata bulunur.",expect:`dogru
yanlis
`,code:`#include <iostream>
using namespace std;

bool kontrol(string ifade) {
    char yigin[20];
    int tepe = -1;
    for (int i = 0; i < ifade.length(); i++) {
        char c = ifade[i];
        if (c == '(' || c == '[' || c == '{') {
            tepe++;
            yigin[tepe] = c;
        }
        if (c == ')' || c == ']' || c == '}') {
            if (tepe == -1) return false;
            char ac = yigin[tepe];
            tepe--;
            if (c == ')' && ac != '(') return false;
            if (c == ']' && ac != '[') return false;
            if (c == '}' && ac != '{') return false;
        }
    }
    return tepe == -1;
}

int main() {
    if (kontrol("{(a*b)+[c]}")) cout << "dogru" << endl; else cout << "yanlis" << endl;
    if (kontrol("(a+b]")) cout << "dogru" << endl; else cout << "yanlis" << endl;
    return 0;
}`},{topic:"kuyruk",title:"Dairesel kuyruk (dizi): ilk, son, veriSayisi, mod",description:"ilk ve son indeksleri dizinin sonuna gelince (indeks+1) % kapasite ile ba\u015Fa sarar; b\xF6ylece \xE7\u0131kar\u0131lan ba\u015Ftaki h\xFCcreler bo\u015Fa gitmez. Kapasite 4: 4 veri ekle, 2 tane \xE7\u0131kar, 2 tane daha ekle \u2014 son indeksinin ba\u015Fa d\xF6nmesini izleyin. veriSayisi, kuyru\u011Fun dolu mu bo\u015F mu oldu\u011Funu ay\u0131rt eder.",expect:`30 40 50 60
`,code:`#include <iostream>
using namespace std;

const int KAPASITE = 4;

class Kuyruk {
public:
    Kuyruk() {
        ilk = 0;
        son = -1;
        veriSayisi = 0;
    }
    void ekle(int veri) {
        if (veriSayisi == KAPASITE) return;
        son = (son + 1) % KAPASITE;
        veriler[son] = veri;
        veriSayisi++;
    }
    void cikar() {
        if (veriSayisi != 0) {
            ilk = (ilk + 1) % KAPASITE;
            veriSayisi--;
        }
    }
    int getir() {
        return veriler[ilk];
    }
    bool bosmu() {
        return veriSayisi == 0;
    }
private:
    int ilk;
    int son;
    int veriSayisi;
    int veriler[KAPASITE];
};

int main() {
    Kuyruk k;
    k.ekle(10);
    k.ekle(20);
    k.ekle(30);
    k.ekle(40);
    k.cikar();
    k.cikar();
    k.ekle(50);
    k.ekle(60);
    while (!k.bosmu()) {
        cout << k.getir();
        k.cikar();
        if (!k.bosmu()) cout << " ";
    }
    cout << endl;
    return 0;
}`},{topic:"kuyruk",title:"Ba\u011Fl\u0131 liste ile kuyruk: ilk ve son i\u015Faret\xE7ileri",description:"Ekleme SONDAN (son->sonraki = yeni; son = yeni), \xE7\u0131karma BA\u015ETAN (ilk bir sonraki d\xFC\u011F\xFCme kayar). Tek eleman \xE7\u0131k\u0131nca ilk ve son birlikte 0 olmal\u0131d\u0131r; aksi halde son silinmi\u015F d\xFC\u011F\xFCm\xFC g\xF6sterir.",expect:`10
20
`,code:`#include <iostream>
using namespace std;

class Dugum {
public:
    Dugum(int veri) {
        this->veri = veri;
        sonraki = 0;
    }
    int veri;
    Dugum* sonraki;
};

class Kuyruk {
public:
    Kuyruk() {
        ilk = son = 0;
    }
    void ekle(int veri) {
        Dugum* yeni = new Dugum(veri);
        if (ilk == 0) {
            ilk = yeni;
            son = ilk;
        } else {
            son->sonraki = yeni;
            son = yeni;
        }
    }
    void cikar() {
        if (ilk != 0) {
            Dugum* gec = ilk->sonraki;
            delete ilk;
            ilk = gec;
            if (ilk == 0) son = 0;
        }
    }
    int getir() {
        if (ilk != 0) return ilk->veri;
        throw out_of_range("Kuyruk Bos");
    }
private:
    Dugum* ilk;
    Dugum* son;
};

int main() {
    Kuyruk k;
    k.ekle(10);
    k.ekle(20);
    k.ekle(30);
    cout << k.getir() << endl;
    k.cikar();
    cout << k.getir() << endl;
    return 0;
}`},{topic:"agac",title:"\u0130fade a\u011Fac\u0131: x*y - z ve (a+b)*c de\u011Ferini hesaplama",description:"Yaprak d\xFC\u011F\xFCmler operand (say\u0131), di\u011Ferleri operat\xF6rd\xFCr. de\u011FerHesapla(): yaprak ise say\u0131s\u0131n\u0131 d\xF6nd\xFCr\xFCr; de\u011Filse \xF6nce sol ve sa\u011F alt a\u011Fac\u0131 hesaplar, sonra d\xFC\u011F\xFCmdeki i\u015Fleci uygular (son-s\u0131ra / postorder mant\u0131\u011F\u0131). A\u011Fa\xE7: (3*4) - 5.",expect:`7
`,code:`#include <iostream>
using namespace std;

class Dugum {
public:
    Dugum(char op, int deger) {
        this->op = op;
        this->deger = deger;
        sol = 0;
        sag = 0;
    }
    char op;
    int deger;
    Dugum* sol;
    Dugum* sag;
};

int hesapla(Dugum* d) {
    if (d->sol == 0 && d->sag == 0) return d->deger;
    int a = hesapla(d->sol);
    int b = hesapla(d->sag);
    if (d->op == '+') return a + b;
    if (d->op == '-') return a - b;
    return a * b;
}

int main() {
    Dugum* kok = new Dugum('-', 0);
    kok->sol = new Dugum('*', 0);
    kok->sag = new Dugum('n', 5);
    kok->sol->sol = new Dugum('n', 3);
    kok->sol->sag = new Dugum('n', 4);
    cout << hesapla(kok) << endl;
    return 0;
}`},{topic:"agac",title:"Dola\u015Fmalar: preorder, inorder, postorder, levelorder",description:"Slayttaki A..M a\u011Fac\u0131. Preorder: k\xF6k-sol-sa\u011F. Inorder: sol-k\xF6k-sa\u011F. Postorder: sol-sa\u011F-k\xF6k. Levelorder: seviye seviye (soldan sa\u011Fa), bir kuyruk dizisi kullan\u0131r. Her dola\u015Fmada k\xF6k d\xFC\u011F\xFCm\xFCn ne zaman i\u015Flendi\u011Fine bak\u0131n.",expect:`pre: ABCDEFHGJMK
in: CBEDFAGHMJK
post: CEFDBGMKJHA
level: ABHCDGJEFMK
`,code:`#include <iostream>
using namespace std;

class Dugum {
public:
    Dugum(char veri) {
        this->veri = veri;
        sol = 0;
        sag = 0;
    }
    char veri;
    Dugum* sol;
    Dugum* sag;
};

void preorder(Dugum* d) {
    if (d == 0) return;
    cout << d->veri;
    preorder(d->sol);
    preorder(d->sag);
}

void inorder(Dugum* d) {
    if (d == 0) return;
    inorder(d->sol);
    cout << d->veri;
    inorder(d->sag);
}

void postorder(Dugum* d) {
    if (d == 0) return;
    postorder(d->sol);
    postorder(d->sag);
    cout << d->veri;
}

void levelorder(Dugum* kok) {
    Dugum* kuyruk[12];
    int ilk = 0;
    int son = 0;
    kuyruk[son] = kok;
    son++;
    while (ilk < son) {
        Dugum* d = kuyruk[ilk];
        ilk++;
        cout << d->veri;
        if (d->sol != 0) {
            kuyruk[son] = d->sol;
            son++;
        }
        if (d->sag != 0) {
            kuyruk[son] = d->sag;
            son++;
        }
    }
}

int main() {
    Dugum* a = new Dugum('A');
    a->sol = new Dugum('B');
    a->sag = new Dugum('H');
    a->sol->sol = new Dugum('C');
    a->sol->sag = new Dugum('D');
    a->sol->sag->sol = new Dugum('E');
    a->sol->sag->sag = new Dugum('F');
    a->sag->sol = new Dugum('G');
    a->sag->sag = new Dugum('J');
    a->sag->sag->sol = new Dugum('M');
    a->sag->sag->sag = new Dugum('K');

    cout << "pre: "; preorder(a); cout << endl;
    cout << "in: "; inorder(a); cout << endl;
    cout << "post: "; postorder(a); cout << endl;
    cout << "level: "; levelorder(a); cout << endl;
    return 0;
}`},{topic:"bst",title:"BST: ekle(veri, aktifDugum) \xF6zyinelemeli + y\xFCkseklik",description:"Slayttaki ekleme: eklenecek veri aktif d\xFC\u011F\xFCmden k\xFC\xE7\xFCkse sola, b\xFCy\xFCkse sa\u011Fa devredilir; bo\u015F yer bulununca yeni d\xFC\u011F\xFCm orada olu\u015Fur. yukseklik(): d\xFC\u011F\xFCm yoksa -1, varsa 1 + max(sol, sa\u011F). 50,30,70,20,40,11 eklenir.",expect:`yukseklik: 3
`,code:`#include <iostream>
using namespace std;

class Dugum {
public:
    Dugum(int veri) {
        this->veri = veri;
        sol = 0;
        sag = 0;
    }
    int veri;
    Dugum* sol;
    Dugum* sag;
};

void ekle(int veri, Dugum* aktifDugum) {
    if (aktifDugum->veri > veri) {
        if (aktifDugum->sol)
            ekle(veri, aktifDugum->sol);
        else
            aktifDugum->sol = new Dugum(veri);
    } else if (aktifDugum->veri < veri) {
        if (aktifDugum->sag)
            ekle(veri, aktifDugum->sag);
        else
            aktifDugum->sag = new Dugum(veri);
    }
}

int yukseklik(Dugum* aktifDugum) {
    if (aktifDugum) {
        return 1 + max(yukseklik(aktifDugum->sol), yukseklik(aktifDugum->sag));
    }
    return -1;
}

int main() {
    Dugum* kok = new Dugum(50);
    ekle(30, kok);
    ekle(70, kok);
    ekle(20, kok);
    ekle(40, kok);
    ekle(11, kok);
    cout << "yukseklik: " << yukseklik(kok) << endl;
    return 0;
}`},{topic:"bst",title:"BST silme: yaprak, tek \xE7ocuk, iki \xE7ocuk",description:"sil() d\xFC\u011F\xFCm\xFC bulur, sonra \xFC\xE7 durumdan birini uygular: (1) yaprak \u2192 do\u011Frudan silinir, (2) tek \xE7ocuk \u2192 \xE7ocuk yukar\u0131 ba\u011Flan\u0131r, (3) iki \xE7ocuk \u2192 sa\u011F alt a\u011Fac\u0131n en k\xFC\xE7\xFC\u011F\xFC (ard\u0131l) d\xFC\u011F\xFCm\xFCn yerine ge\xE7er. Fonksiyon alt a\u011Fac\u0131n yeni k\xF6k\xFCn\xFC d\xF6nd\xFCr\xFCr; \xFCst d\xFC\u011F\xFCm bunu kendi sol/sa\u011F\u0131na atar.",expect:`20 30 40 50 60 70 
30 40 50 60 70 
40 50 60 70 
40 60 70 
`,code:`#include <iostream>
using namespace std;

class Dugum {
public:
    Dugum(int veri) {
        this->veri = veri;
        sol = 0;
        sag = 0;
    }
    int veri;
    Dugum* sol;
    Dugum* sag;
};

Dugum* ekle(Dugum* d, int veri) {
    if (d == 0) return new Dugum(veri);
    if (veri < d->veri) d->sol = ekle(d->sol, veri);
    else if (veri > d->veri) d->sag = ekle(d->sag, veri);
    return d;
}

Dugum* enKucuk(Dugum* d) {
    while (d->sol != 0) {
        d = d->sol;
    }
    return d;
}

Dugum* sil(Dugum* d, int veri) {
    if (d == 0) return 0;
    if (veri < d->veri) {
        d->sol = sil(d->sol, veri);
    } else if (veri > d->veri) {
        d->sag = sil(d->sag, veri);
    } else {
        if (d->sol == 0 && d->sag == 0) {
            delete d;
            return 0;
        }
        if (d->sol == 0) {
            Dugum* c = d->sag;
            delete d;
            return c;
        }
        if (d->sag == 0) {
            Dugum* c = d->sol;
            delete d;
            return c;
        }
        Dugum* ardil = enKucuk(d->sag);
        d->veri = ardil->veri;
        d->sag = sil(d->sag, ardil->veri);
    }
    return d;
}

void yazdir(Dugum* d) {
    if (d == 0) return;
    yazdir(d->sol);
    cout << d->veri << " ";
    yazdir(d->sag);
}

int main() {
    Dugum* kok = 0;
    kok = ekle(kok, 50);
    kok = ekle(kok, 30);
    kok = ekle(kok, 70);
    kok = ekle(kok, 20);
    kok = ekle(kok, 40);
    kok = ekle(kok, 60);
    yazdir(kok); cout << endl;

    kok = sil(kok, 20);
    yazdir(kok); cout << endl;
    kok = sil(kok, 30);
    yazdir(kok); cout << endl;
    kok = sil(kok, 50);
    yazdir(kok); cout << endl;
    return 0;
}`},{topic:"avl",title:"AVL ekleme: 4 dengesizlik t\xFCr\xFC ve d\xF6nd\xFCrmeler",description:"Her eklemeden sonra d\xFC\u011F\xFCm\xFCn sol/sa\u011F y\xFCkseklik fark\u0131 (denge) bak\u0131l\u0131r. Fark 2'ye \xE7\u0131karsa: sol-sol \u2192 sa\u011Fa d\xF6nd\xFCr, sa\u011F-sa\u011F \u2192 sola d\xF6nd\xFCr, sol-sa\u011F \u2192 \xF6nce \xE7ocu\u011Fu sola sonra d\xFC\u011F\xFCm\xFC sa\u011Fa, sa\u011F-sol \u2192 \xF6nce \xE7ocu\u011Fu sa\u011Fa sonra d\xFC\u011F\xFCm\xFC sola. 10,6,4 (LL) sonra 8 ve 9 (LR) eklenir; sonu\xE7 a\u011Fa\xE7 6 k\xF6k\xFCn\xFCn alt\u0131nda 4 ile 9(8,10) olur.",expect:`6 4 9 8 10 
`,code:`#include <iostream>
using namespace std;

class Dugum {
public:
    Dugum(int veri) {
        this->veri = veri;
        sol = 0;
        sag = 0;
    }
    int veri;
    Dugum* sol;
    Dugum* sag;
};

int yukseklik(Dugum* d) {
    if (d == 0) return -1;
    return 1 + max(yukseklik(d->sol), yukseklik(d->sag));
}

int dengesizlikYonu(Dugum* d) {
    if (d == 0) return 0;
    return yukseklik(d->sol) - yukseklik(d->sag);
}

Dugum* sagaDondur(Dugum* buyukEbeveyn) {
    Dugum* solCocuk = buyukEbeveyn->sol;
    buyukEbeveyn->sol = solCocuk->sag;
    solCocuk->sag = buyukEbeveyn;
    return solCocuk;
}

Dugum* solaDondur(Dugum* buyukEbeveyn) {
    Dugum* sagCocuk = buyukEbeveyn->sag;
    buyukEbeveyn->sag = sagCocuk->sol;
    sagCocuk->sol = buyukEbeveyn;
    return sagCocuk;
}

Dugum* ekle(Dugum* d, int veri) {
    if (d == 0) return new Dugum(veri);
    if (veri < d->veri) d->sol = ekle(d->sol, veri);
    else if (veri > d->veri) d->sag = ekle(d->sag, veri);
    else return d;

    int denge = dengesizlikYonu(d);
    if (denge > 1) {
        if (dengesizlikYonu(d->sol) < 0) {
            d->sol = solaDondur(d->sol);
        }
        return sagaDondur(d);
    }
    if (denge < -1) {
        if (dengesizlikYonu(d->sag) > 0) {
            d->sag = sagaDondur(d->sag);
        }
        return solaDondur(d);
    }
    return d;
}

void preorder(Dugum* d) {
    if (d == 0) return;
    cout << d->veri << " ";
    preorder(d->sol);
    preorder(d->sag);
}

int main() {
    Dugum* kok = 0;
    kok = ekle(kok, 10);
    kok = ekle(kok, 6);
    kok = ekle(kok, 4);
    kok = ekle(kok, 8);
    kok = ekle(kok, 9);
    preorder(kok);
    cout << endl;
    return 0;
}`},{topic:"heap",title:"Heap Sort: min-heap ile diziyi s\u0131ralama",description:"Her say\u0131 min-heap'e eklenir (HeapifyUp: ebeveynden k\xFC\xE7\xFCkse yer de\u011Fi\u015Ftir, ebeveyn = (i-1)/2). Sonra k\xF6k (en k\xFC\xE7\xFCk) tekrar tekrar al\u0131n\u0131r; son eleman k\xF6ke ta\u015F\u0131n\u0131p HeapifyDown ile yerine oturtulur (\xE7ocuklar 2i+1, 2i+2). \xC7\u0131kan s\u0131ra k\xFC\xE7\xFCkten b\xFCy\xFC\u011Fe s\u0131ral\u0131d\u0131r.",expect:`2 5 8 11 13 
`,code:`#include <iostream>
using namespace std;

const int MAX = 8;

class HeapSort {
public:
    HeapSort() {
        ES = 0;
    }
    void ekle(int e) {
        if (ES == MAX) return;
        veri[ES] = e;
        ES++;
        heapifyUp(ES - 1);
    }
    int getir() {
        return veri[0];
    }
    void cikar() {
        if (ES == 0) return;
        veri[0] = veri[ES - 1];
        ES--;
        heapifyDown(0);
    }
    bool bosmu() {
        return ES == 0;
    }
private:
    int ES;
    int veri[MAX];
    void heapifyUp(int i) {
        if (i == 0) return;
        int eb = (i - 1) / 2;
        if (veri[eb] > veri[i]) {
            int temp = veri[i];
            veri[i] = veri[eb];
            veri[eb] = temp;
            heapifyUp(eb);
        }
    }
    void heapifyDown(int i) {
        int sol = 2 * i + 1;
        int sag = 2 * i + 2;
        int kucuk = i;
        if (sol < ES && veri[sol] < veri[kucuk]) kucuk = sol;
        if (sag < ES && veri[sag] < veri[kucuk]) kucuk = sag;
        if (kucuk != i) {
            int temp = veri[i];
            veri[i] = veri[kucuk];
            veri[kucuk] = temp;
            heapifyDown(kucuk);
        }
    }
};

int main() {
    int dizi[] = {13, 5, 11, 2, 8};
    HeapSort h;
    for (int i = 0; i < 5; i++) {
        h.ekle(dizi[i]);
    }
    while (!h.bosmu()) {
        cout << h.getir() << " ";
        h.cikar();
    }
    cout << endl;
    return 0;
}`},{topic:"huffman",title:"Huffman: frekanslar\u0131 say, a\u011Fac\u0131 kur, kodlar\u0131 yazd\u0131r",description:"ABABCAABBBAADDCDABCDA yaz\u0131s\u0131nda A=8, B=6, C=3, D=4 kez ge\xE7er. En k\xFC\xE7\xFCk iki d\xFC\u011F\xFCm birle\u015Ftirilerek a\u011Fa\xE7 kurulur (3+4=7, 6+7=13, 8+13=21). Sola gitmek 0, sa\u011Fa gitmek 1: s\u0131k kullan\u0131lan A tek bit (0) al\u0131r. Bu \xF6rnek slayttaki ASCII dizisi yerine 4 harflik k\xFC\xE7\xFCk bir frekans dizisi kullan\u0131r.",expect:`A=0
B=10
C=110
D=111
`,code:`#include <iostream>
using namespace std;

class HuffmanDugum {
public:
    HuffmanDugum(char karakter, int frekans) {
        this->karakter = karakter;
        this->frekans = frekans;
        sol = 0;
        sag = 0;
    }
    char karakter;
    int frekans;
    HuffmanDugum* sol;
    HuffmanDugum* sag;
};

void kodlariYazdir(HuffmanDugum* aktif, string kod) {
    if (aktif->sol == 0 && aktif->sag == 0) {
        cout << aktif->karakter << "=" << kod << endl;
        return;
    }
    kodlariYazdir(aktif->sol, kod + '0');
    kodlariYazdir(aktif->sag, kod + '1');
}

int main() {
    string yazi = "ABABCAABBBAADDCDABCDA";
    int frekanslar[4];
    for (int i = 0; i < 4; i++) {
        frekanslar[i] = 0;
    }
    for (int i = 0; i < yazi.length(); i++) {
        frekanslar[yazi[i] - 'A']++;
    }

    HuffmanDugum* havuz[4];
    int adet = 4;
    for (int i = 0; i < 4; i++) {
        havuz[i] = new HuffmanDugum('A' + i, frekanslar[i]);
    }

    while (adet > 1) {
        int k1 = 0;
        for (int i = 1; i < adet; i++) {
            if (havuz[i]->frekans < havuz[k1]->frekans) k1 = i;
        }
        HuffmanDugum* a = havuz[k1];
        havuz[k1] = havuz[adet - 1];
        adet--;

        int k2 = 0;
        for (int i = 1; i < adet; i++) {
            if (havuz[i]->frekans < havuz[k2]->frekans) k2 = i;
        }
        HuffmanDugum* b = havuz[k2];

        HuffmanDugum* yeni = new HuffmanDugum('*', a->frekans + b->frekans);
        yeni->sol = a;
        yeni->sag = b;
        havuz[k2] = yeni;
    }

    kodlariYazdir(havuz[0], "");
    return 0;
}`},{topic:"hash",title:"HashTablosu s\u0131n\u0131f\u0131: ayr\u0131k zincirleme (ekle, bul, cikar)",description:"elemanlar[MAX] her h\xFCcresinde bir ba\u011Fl\u0131 listenin ba\u015F\u0131 durur. hashFonksiyonu(anahtar) = anahtar % MAX. 11, 14 ve 24 farkl\u0131 h\xFCcrelere; 14 ile 24 ayn\u0131 h\xFCcreye (4) d\xFC\u015Fer ve zincir olu\u015Fur (\xE7arp\u0131\u015Fma). cikar() zincirden d\xFC\u011F\xFCm\xFC bulup siler.",expect:`1 1 0
`,code:`#include <iostream>
using namespace std;

const int MAX = 5;

class Dugum {
public:
    Dugum(int veri) {
        this->veri = veri;
        sonraki = 0;
    }
    int veri;
    Dugum* sonraki;
};

class HashTablosu {
public:
    HashTablosu() {
        for (int i = 0; i < MAX; i++) {
            elemanlar[i] = 0;
        }
    }
    int hashFonksiyonu(int anahtar) {
        return anahtar % MAX;
    }
    bool bul(int veri) {
        Dugum* gec = elemanlar[hashFonksiyonu(veri)];
        while (gec != 0) {
            if (gec->veri == veri) return true;
            gec = gec->sonraki;
        }
        return false;
    }
    void ekle(int veri) {
        if (bul(veri)) return;
        int index = hashFonksiyonu(veri);
        Dugum* gec = elemanlar[index];
        if (gec) {
            while (gec->sonraki != 0) {
                gec = gec->sonraki;
            }
            gec->sonraki = new Dugum(veri);
        } else {
            elemanlar[index] = new Dugum(veri);
        }
    }
    void cikar(int veri) {
        int index = hashFonksiyonu(veri);
        Dugum* gec = elemanlar[index];
        if (gec == 0) return;
        if (gec->veri == veri) {
            Dugum* sil = gec;
            elemanlar[index] = gec->sonraki;
            delete sil;
            return;
        }
        while (gec->sonraki != 0) {
            if (gec->sonraki->veri == veri) {
                Dugum* sil = gec->sonraki;
                gec->sonraki = sil->sonraki;
                delete sil;
                return;
            }
            gec = gec->sonraki;
        }
    }
private:
    Dugum* elemanlar[MAX];
};

int main() {
    HashTablosu h;
    h.ekle(11);
    h.ekle(14);
    h.ekle(24);
    h.cikar(14);
    cout << h.bul(11) << " " << h.bul(24) << " " << h.bul(14) << endl;
    return 0;
}`},{topic:"hash",title:"Kapal\u0131 \xE7\u0131rp\u0131lama: do\u011Frusal s\u0131nama (linear probing)",description:"Veri do\u011Frudan dizide tutulur (-1 = bo\u015F h\xFCcre). H\xFCcre doluysa bo\u015F h\xFCcre bulunana kadar s\u0131radaki h\xFCcrelere bak\u0131l\u0131r: (index+1) % MAX. 9, 16 ve 23 hepsi 2. h\xFCcreye d\xFC\u015Fer (mod 7) ama 2, 3, 4. h\xFCcrelere yerle\u015Fir.",expect:`2:9 3:16 4:23 
`,code:`#include <iostream>
using namespace std;

const int MAX = 7;

int elemanlar[MAX];

void ekle(int veri) {
    int index = veri % MAX;
    int deneme = 0;
    while (elemanlar[index] != -1 && deneme < MAX) {
        index = (index + 1) % MAX;
        deneme++;
    }
    if (deneme < MAX) elemanlar[index] = veri;
}

int main() {
    for (int i = 0; i < MAX; i++) {
        elemanlar[i] = -1;
    }
    ekle(9);
    ekle(16);
    ekle(23);
    for (int i = 0; i < MAX; i++) {
        if (elemanlar[i] != -1) cout << i << ":" << elemanlar[i] << " ";
    }
    cout << endl;
    return 0;
}`},{topic:"hash",title:"\u0130kili \xE7\u0131rp\u0131lama (double hashing): hash2 ile ad\u0131m atma",description:"\xC7arp\u0131\u015Fmada s\u0131radaki h\xFCcreye de\u011Fil hash2(anahtar) = YAKIN - (anahtar % YAKIN) kadar ileri gidilir. MAX=7, YAKIN=5: 22 i\xE7in hash1=1 dolu, hash2=3 ad\u0131m \u2192 4. h\xFCcre. Sabit ad\u0131ml\u0131 do\u011Frusal s\u0131namaya g\xF6re k\xFCmelenme azal\u0131r.",expect:`1:8 4:22 
`,code:`#include <iostream>
using namespace std;

const int MAX = 7;
const int YAKIN = 5;

int elemanlar[MAX];

int hash1(int anahtar) {
    return anahtar % MAX;
}

int hash2(int anahtar) {
    return YAKIN - (anahtar % YAKIN);
}

void ekle(int veri) {
    int index = hash1(veri);
    int adim = hash2(veri);
    int deneme = 0;
    while (elemanlar[index] != -1 && deneme < MAX) {
        index = (index + adim) % MAX;
        deneme++;
    }
    if (deneme < MAX) elemanlar[index] = veri;
}

int main() {
    for (int i = 0; i < MAX; i++) {
        elemanlar[i] = -1;
    }
    ekle(8);
    ekle(22);
    for (int i = 0; i < MAX; i++) {
        if (elemanlar[i] != -1) cout << i << ":" << elemanlar[i] << " ";
    }
    cout << endl;
    return 0;
}`}]});function Sk(e){let t=e.toLocaleLowerCase("tr-TR");return t.includes("veri tipleri")?"veri":t.includes("bellek y\xF6netimi")?"bellek":t.includes("& ve *")?"pointer":t.includes("\xE7ift pointer")?"cift-pointer":t.includes("\xF6zyineleme")?"ozyineleme":t.includes("liste, statik")?"diziler":t.includes("tek y\xF6nl\xFC")?"tek":t.includes("\xE7ift y\xF6nl\xFC")?"cift":t.includes("y\u0131\u011F\u0131t")?"yigit":t.includes("kuyruk")?"kuyruk":t.includes("a\u011Fa\xE7 veri")?"agac":t.includes("ikili a\u011Fa\xE7")?"bst":t.includes("\xF6ncelikli")?"heap":t.includes("avl")?"avl":t.includes("genel a\u011Fa\xE7")?"huffman":t.includes("hash")?"hash":t.includes("\u015Fablon")?"sablon":null}var J0,xk,Dk=ii(()=>{"use strict";vk();J0=[{topic:"veri",title:"Dizide do\u011Frusal arama",description:"Dizinin her eleman\u0131 tek tek kontrol edilir. En k\xF6t\xFC durumda n kar\u015F\u0131la\u015Ft\u0131rma yap\u0131l\u0131r: O(n). Ad\u0131mlarda d\xF6ng\xFC de\u011Fi\u015Fkeninin (i) ve bulunan indeksin nas\u0131l ilerledi\u011Fine bak\u0131n.",code:`#include <iostream>
using namespace std;

int main() {
    int veri[] = {12, 7, 33, 4, 21, 9};
    int aranan = 21;
    int bulunan = -1;
    int karsilastirma = 0;

    for (int i = 0; i < 6; i++) {
        karsilastirma++;
        if (veri[i] == aranan) {
            bulunan = i;
            break;
        }
    }

    if (bulunan >= 0) {
        cout << "Bulundu, indeks: " << bulunan << endl;
    } else {
        cout << "Bulunamadi" << endl;
    }
    cout << "Karsilastirma sayisi: " << karsilastirma << endl;
    return 0;
}`},{topic:"veri",title:"O(n\xB2): i\xE7 i\xE7e d\xF6ng\xFCde i\u015Flem say\u0131s\u0131",description:"\u0130ki i\xE7 i\xE7e d\xF6ng\xFC n\xB2 kez \xE7al\u0131\u015F\u0131r. n=5 i\xE7in sayac\u0131n 25 oldu\u011Funu ad\u0131m ad\u0131m izleyin. Ayn\u0131 i\u015Fi tek d\xF6ng\xFCyle yapman\u0131n (O(n)) fark\u0131n\u0131 bir sonraki \xF6rnekte g\xF6r\xFCn.",code:`#include <iostream>
using namespace std;

int main() {
    int n = 5;
    int islem = 0;

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            islem++;
        }
    }
    cout << "n = " << n << ", islem = " << islem << endl;

    int tekDongu = 0;
    for (int k = 0; k < n; k++) {
        tekDongu++;
    }
    cout << "Tek dongu islemi = " << tekDongu << endl;
    return 0;
}`},{topic:"veri",title:"Dizide en b\xFCy\xFCk ve en k\xFC\xE7\xFCk de\u011Fer",description:"Tek ge\xE7i\u015Fte (O(n)) hem en b\xFCy\xFCk hem en k\xFC\xE7\xFCk de\u011Feri bulan klasik d\xF6ng\xFC. De\u011Fi\u015Fkenlerin her ad\u0131mda nas\u0131l g\xFCncellendi\u011Fini de\u011Fi\u015Fken tablosundan izleyin.",code:`#include <iostream>
using namespace std;

int main() {
    int sayilar[] = {34, -2, 78, 15, 0, 56, -40, 9};
    int n = 8;
    int enBuyuk = sayilar[0];
    int enKucuk = sayilar[0];

    for (int i = 1; i < n; i++) {
        if (sayilar[i] > enBuyuk) {
            enBuyuk = sayilar[i];
        }
        if (sayilar[i] < enKucuk) {
            enKucuk = sayilar[i];
        }
    }
    cout << "En buyuk: " << enBuyuk << endl;
    cout << "En kucuk: " << enKucuk << endl;
    return 0;
}`},{topic:"bellek",title:"Stack ve heap: de\u011Fi\u015Fken mi, nesne mi?",description:"x stack \xFCzerinde bir de\u011Ferdir. h ise bir i\u015Faret\xE7idir (stack) ve g\xF6sterdi\u011Fi int, heap \xFCzerinde ayr\u0131l\u0131r. delete ile heap belle\u011Fi serbest b\u0131rak\u0131l\u0131r.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

int main() {
    int x = 5;
    Dugum* h = new Dugum(99);
    cout << "x = " << x << endl;
    cout << "h->veri = " << h->veri << endl;
    delete h;
    cout << "heap bellek serbest birakildi" << endl;
    return 0;
}`},{topic:"bellek",title:"Dinamik dizi: new int[n] ve delete[]",description:"Boyutu \xE7al\u0131\u015Fma an\u0131nda belli olan dizi heap \xFCzerinde ayr\u0131l\u0131r. \u0130\u015Fi bitince delete[] ile geri verilir. Diziyi dolduran d\xF6ng\xFCy\xFC ve her eleman\u0131n HEAP kutusunda de\u011Fi\u015Fi\u015Fini izleyin.",code:`#include <iostream>
using namespace std;

int main() {
    int n = 6;
    int* dizi = new int[n];

    for (int i = 0; i < n; i++) {
        dizi[i] = (i + 1) * 10;
    }

    int toplam = 0;
    for (int i = 0; i < n; i++) {
        toplam += dizi[i];
    }
    cout << "Toplam: " << toplam << endl;

    delete[] dizi;
    cout << "Dizi serbest birakildi" << endl;
    return 0;
}`},{topic:"bellek",title:"Ayn\u0131 nesneye iki i\u015Faret\xE7i (takma ad)",description:"a ve b ayn\u0131 d\xFC\u011F\xFCm\xFC g\xF6sterir. b \xFCzerinden yap\u0131lan de\u011Fi\u015Fiklik a \xFCzerinden de g\xF6r\xFCn\xFCr. a silinince b as\u0131l\u0131 (dangling) kal\u0131r; C++ bunu tan\u0131ms\u0131z davran\u0131\u015F sayar. Bu ara\xE7, silinen nesneyi g\xF6steren i\u015Faret\xE7ileri NULL yaparak sonucu g\xF6sterir.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

int main() {
    Dugum* a = new Dugum(1);
    Dugum* b = a;
    b->veri = 9;
    cout << "a->veri = " << a->veri << endl;
    cout << "b->veri = " << b->veri << endl;
    delete a;
    if (b == nullptr) {
        cout << "b bos" << endl;
    } else {
        cout << "b hala bir adres tutuyor" << endl;
    }
    return 0;
}`},{topic:"pointer",title:"G\xF6stericiyle d\xFC\u011F\xFCm zincirinde gezinme",description:"p, zincirin her d\xFC\u011F\xFCm\xFCn\xFC s\u0131rayla g\xF6sterir: p = p->sonraki. * ve -> ayn\u0131 eri\u015Fimin iki yaz\u0131m\u0131d\u0131r: (*p).veri ile p->veri.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

int main() {
    Dugum* bas = new Dugum(3);
    bas->sonraki = new Dugum(6);
    bas->sonraki->sonraki = new Dugum(9);

    Dugum* p = bas;
    int toplam = 0;
    while (p != nullptr) {
        cout << "dugum: " << p->veri << endl;
        toplam = toplam + (*p).veri;
        p = p->sonraki;
    }
    cout << "toplam: " << toplam << endl;
    return 0;
}`},{topic:"pointer",title:"G\xF6stericiyi de\u011Fi\u015Ftirmek: hangi d\xFC\u011F\xFCm, hangi de\u011Fer",description:"p = q i\u015Faret\xE7inin hedefini de\u011Fi\u015Ftirir; *p = ... ise hedefin i\xE7eri\u011Fini de\u011Fi\u015Ftirir. Bu iki i\u015Flemin fark\u0131n\u0131 de\u011Fi\u015Fken tablosunda izleyin.",code:`#include <iostream>
using namespace std;

struct Kutu {
    int deger;
    Kutu(int d) {
        deger = d;
    }
};

int main() {
    Kutu* p = new Kutu(10);
    Kutu* q = new Kutu(20);

    cout << "once p = " << p->deger << ", q = " << q->deger << endl;

    p->deger = 77;
    cout << "icerik degisti: p = " << p->deger << endl;

    p = q;
    cout << "hedef degisti: p = " << p->deger << endl;

    delete p;
    return 0;
}`},{topic:"cift-pointer",title:"Ba\u015Fa eleman ekleyen fonksiyon (ba\u015F de\u011Fi\u015Fir)",description:"Ba\u015F\u0131 fonksiyon i\xE7inde de\u011Fi\u015Ftirmek i\xE7in ya \xE7ift pointer (Dugum**) ya da yeni ba\u015F\u0131 d\xF6nd\xFCren bir fonksiyon gerekir. Bu \xF6rnek ikinci yolu kullan\u0131r: ba\u015F = basaEkle(ba\u015F, v).",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

Dugum* basaEkle(Dugum* bas, int v) {
    Dugum* yeni = new Dugum(v);
    yeni->sonraki = bas;
    return yeni;
}

int main() {
    Dugum* bas = nullptr;
    bas = basaEkle(bas, 1);
    bas = basaEkle(bas, 2);
    bas = basaEkle(bas, 3);

    Dugum* p = bas;
    while (p != nullptr) {
        cout << p->veri << " ";
        p = p->sonraki;
    }
    cout << endl;
    return 0;
}`},{topic:"ozyineleme",title:"Fakt\xF6riyel ve Fibonacci",description:"Her \xF6zyineleme \xE7a\u011Fr\u0131s\u0131 yeni bir \xE7er\xE7eve a\xE7ar; \xE7a\u011Fr\u0131 y\u0131\u011F\u0131n\u0131 ad\u0131m ad\u0131m b\xFCy\xFCr ve k\xFC\xE7\xFCl\xFCr. Taban durumun (n <= 1) neden gerekli oldu\u011Funu g\xF6rmek i\xE7in bu k\u0131sm\u0131 silip denemek iyi bir al\u0131\u015Ft\u0131rmad\u0131r.",code:`#include <iostream>
using namespace std;

int faktoriyel(int n) {
    if (n <= 1) {
        return 1;
    }
    return n * faktoriyel(n - 1);
}

int fibonacci(int n) {
    if (n <= 1) {
        return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    cout << "5! = " << faktoriyel(5) << endl;
    cout << "Fibonacci(7) = " << fibonacci(7) << endl;
    return 0;
}`},{topic:"ozyineleme",title:"Ba\u011Fl\u0131 listeyi \xF6zyinelemeyle ters yazd\u0131rma",description:"\xD6nce kuyruk k\u0131sm\u0131 (sonraki d\xFC\u011F\xFCmler) yaz\u0131l\u0131r, sonra kendi de\u011Feri. B\xF6ylece liste sondan ba\u015Fa yazd\u0131r\u0131l\u0131r. \xC7a\u011Fr\u0131 y\u0131\u011F\u0131n\u0131nda her d\xFC\u011F\xFCm i\xE7in bir \xE7er\xE7evenin a\xE7\u0131l\u0131p kapand\u0131\u011F\u0131na dikkat edin.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

void tersYazdir(Dugum* d) {
    if (d == nullptr) {
        return;
    }
    tersYazdir(d->sonraki);
    cout << d->veri << " ";
}

int main() {
    Dugum* bas = new Dugum(1);
    bas->sonraki = new Dugum(2);
    bas->sonraki->sonraki = new Dugum(3);

    cout << "Ters: ";
    tersYazdir(bas);
    cout << endl;
    return 0;
}`},{topic:"diziler",title:"Dinamik dizi: boyutu iki kat\u0131na \xE7\u0131karma",description:"Dizi dolunca daha b\xFCy\xFC\u011F\xFC ayr\u0131l\u0131r, eski elemanlar kopyalan\u0131r ve eski bellek silinir. Bu, vekt\xF6r (ArrayList) i\u015Flemlerinin temel mant\u0131\u011F\u0131d\u0131r.",code:`#include <iostream>
using namespace std;

int main() {
    int kapasite = 2;
    int boyut = 0;
    int* dizi = new int[kapasite];

    for (int v = 1; v <= 5; v++) {
        if (boyut == kapasite) {
            int yeniKap = kapasite * 2;
            int* yeni = new int[yeniKap];
            for (int i = 0; i < boyut; i++) {
                yeni[i] = dizi[i];
            }
            delete[] dizi;
            dizi = yeni;
            kapasite = yeniKap;
            cout << "Kapasite " << kapasite << " oldu" << endl;
        }
        dizi[boyut] = v * v;
        boyut++;
    }

    for (int i = 0; i < boyut; i++) {
        cout << dizi[i] << " ";
    }
    cout << endl;
    delete[] dizi;
    return 0;
}`},{topic:"diziler",title:"Statik dizide ekleme ve silme (kayd\u0131rma)",description:"Araya eleman eklemek i\xE7in sa\u011Fdaki elemanlar bir kare sa\u011Fa kayd\u0131r\u0131l\u0131r; silmek i\xE7in sola. Her iki i\u015Flem de O(n) s\xFCrer. D\xF6ng\xFCn\xFCn s\u0131n\u0131rlar\u0131n\u0131 dikkatle izleyin.",code:`#include <iostream>
using namespace std;

int main() {
    int a[8] = {10, 20, 30, 40, 0, 0, 0, 0};
    int boyut = 4;

    // 25'i 2. indekse ekle
    int konum = 2;
    for (int i = boyut; i > konum; i--) {
        a[i] = a[i - 1];
    }
    a[konum] = 25;
    boyut++;

    // 30'u sil (art\u0131k 3. indekste)
    for (int i = 3; i < boyut - 1; i++) {
        a[i] = a[i + 1];
    }
    boyut--;

    for (int i = 0; i < boyut; i++) {
        cout << a[i] << " ";
    }
    cout << endl;
    return 0;
}`},{topic:"tek",title:"Liste s\u0131n\u0131f\u0131: ba\u015Fa, sona ekleme ve arama",description:"Liste s\u0131n\u0131f\u0131 bas i\u015Faret\xE7isini tutar. Sona eklemek i\xE7in listenin sonuna kadar y\xFCr\xFCn\xFCr. Yazdir ve bul metotlar\u0131 ayn\u0131 y\xFCr\xFCy\xFC\u015F mant\u0131\u011F\u0131n\u0131 kullan\u0131r.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

class Liste {
private:
    Dugum* bas;
public:
    Liste() {
        bas = nullptr;
    }

    void basaEkle(int v) {
        Dugum* yeni = new Dugum(v);
        yeni->sonraki = bas;
        bas = yeni;
    }

    void sonaEkle(int v) {
        Dugum* yeni = new Dugum(v);
        if (bas == nullptr) {
            bas = yeni;
            return;
        }
        Dugum* gec = bas;
        while (gec->sonraki != nullptr) {
            gec = gec->sonraki;
        }
        gec->sonraki = yeni;
    }

    bool bul(int v) {
        Dugum* gec = bas;
        while (gec != nullptr) {
            if (gec->veri == v) {
                return true;
            }
            gec = gec->sonraki;
        }
        return false;
    }

    void yazdir() {
        Dugum* gec = bas;
        while (gec != nullptr) {
            cout << gec->veri << " -> ";
            gec = gec->sonraki;
        }
        cout << "NULL" << endl;
    }
};

int main() {
    Liste l;
    l.sonaEkle(20);
    l.sonaEkle(30);
    l.basaEkle(10);
    l.yazdir();
    if (l.bul(30)) {
        cout << "30 listede var" << endl;
    }
    return 0;
}`},{topic:"tek",title:"S\u0131ral\u0131 ekleme: k\xFC\xE7\xFCkten b\xFCy\xFC\u011Fe ba\u011Fl\u0131 liste",description:"Yeni d\xFC\u011F\xFCm do\u011Fru yere, yani kendinden k\xFC\xE7\xFCk son d\xFC\u011F\xFCmden sonra eklenir. \xDC\xE7 durum vard\u0131r: liste bo\u015F, yeni de\u011Fer en ba\u015Fa gider, ya da ortaya girer. Her durumun ayr\u0131 ad\u0131mlar\u0131n\u0131 izleyin.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

Dugum* sirali(Dugum* bas, int v) {
    Dugum* yeni = new Dugum(v);
    if (bas == nullptr || v < bas->veri) {
        yeni->sonraki = bas;
        return yeni;
    }
    Dugum* gec = bas;
    while (gec->sonraki != nullptr && gec->sonraki->veri < v) {
        gec = gec->sonraki;
    }
    yeni->sonraki = gec->sonraki;
    gec->sonraki = yeni;
    return bas;
}

int main() {
    Dugum* bas = nullptr;
    bas = sirali(bas, 50);
    bas = sirali(bas, 10);
    bas = sirali(bas, 30);
    bas = sirali(bas, 70);
    bas = sirali(bas, 20);

    Dugum* p = bas;
    while (p != nullptr) {
        cout << p->veri << " ";
        p = p->sonraki;
    }
    cout << endl;
    return 0;
}`},{topic:"cift",title:"Dairesel liste: son d\xFC\u011F\xFCm ba\u015Fa ba\u011Flan\u0131r",description:"Dairesel listede son d\xFC\u011F\xFCm\xFCn sonraki i\u015Faret\xE7isi ba\u015Fa d\xF6ner. Yazd\u0131rma d\xF6ng\xFCs\xFC NULL yerine ba\u015Fa gelince durmal\u0131d\u0131r; bu y\xFCzden do-while kullan\u0131l\u0131r.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

int main() {
    Dugum* a = new Dugum(1);
    Dugum* b = new Dugum(2);
    Dugum* c = new Dugum(3);
    a->sonraki = b;
    b->sonraki = c;
    c->sonraki = a;

    Dugum* p = a;
    do {
        cout << p->veri << " ";
        p = p->sonraki;
    } while (p != a);
    cout << endl;
    return 0;
}`},{topic:"cift",title:"\xC7ift y\xF6nl\xFC liste: \xF6nceki i\u015Faret\xE7isiyle ekleme",description:"Her d\xFC\u011F\xFCm\xFCn hem sonraki hem onceki i\u015Faret\xE7isi vard\u0131r. Ortaya eklerken d\xF6rt i\u015Faret\xE7i birden g\xFCncellenir. S\u0131ray\u0131 bozmadan yeni d\xFC\u011F\xFCm\xFCn ba\u011Fland\u0131\u011F\u0131n\u0131 ad\u0131m ad\u0131m izleyin.",code:`#include <iostream>
using namespace std;

struct DDugum {
    int veri;
    DDugum* onceki;
    DDugum* sonraki;
    DDugum(int v) {
        veri = v;
        onceki = nullptr;
        sonraki = nullptr;
    }
};

int main() {
    DDugum* bas = new DDugum(1);
    DDugum* ikinci = new DDugum(3);
    bas->sonraki = ikinci;
    ikinci->onceki = bas;

    // 2 de\u011Ferini bas ile ikinci aras\u0131na ekle
    DDugum* ara = new DDugum(2);
    ara->onceki = bas;
    ara->sonraki = bas->sonraki;
    bas->sonraki->onceki = ara;
    bas->sonraki = ara;

    DDugum* p = bas;
    while (p != nullptr) {
        cout << p->veri << " ";
        p = p->sonraki;
    }
    cout << endl;

    p = ikinci;
    while (p != nullptr) {
        cout << p->veri << " ";
        p = p->onceki;
    }
    cout << endl;
    return 0;
}`},{topic:"yigit",title:"Y\u0131\u011F\u0131t s\u0131n\u0131f\u0131: push, pop, peek",description:"Y\u0131\u011F\u0131t tek ucundan \xE7al\u0131\u015F\u0131r (LIFO). Push ba\u015Fa, pop ba\u015Ftan \xE7\u0131kar\u0131r. Her iki i\u015Flem O(1) s\xFCrer. Pop i\u015Fleminde d\xFC\u011F\xFCm\xFCn silinmeden \xF6nce de\u011Ferinin al\u0131nd\u0131\u011F\u0131na dikkat edin.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

class Yigit {
private:
    Dugum* tepe;
public:
    Yigit() {
        tepe = nullptr;
    }
    void push(int v) {
        Dugum* yeni = new Dugum(v);
        yeni->sonraki = tepe;
        tepe = yeni;
    }
    int pop() {
        if (tepe == nullptr) {
            return -1;
        }
        Dugum* sil = tepe;
        int v = sil->veri;
        tepe = tepe->sonraki;
        delete sil;
        return v;
    }
    int peek() {
        if (tepe == nullptr) {
            return -1;
        }
        return tepe->veri;
    }
};

int main() {
    Yigit y;
    y.push(10);
    y.push(20);
    y.push(30);
    cout << "Tepe: " << y.peek() << endl;
    cout << "Cikan: " << y.pop() << endl;
    cout << "Cikan: " << y.pop() << endl;
    y.push(40);
    cout << "Cikan: " << y.pop() << endl;
    return 0;
}`},{topic:"yigit",title:"Y\u0131\u011F\u0131tla say\u0131y\u0131 ters \xE7evirme",description:"Basamaklar\u0131 y\u0131\u011F\u0131ta itip sonra \xE7\u0131kar\u0131rsan\u0131z say\u0131 tersine okunur. Bu, y\u0131\u011F\u0131t\u0131n LIFO \xF6zelli\u011Finin en sade uygulamas\u0131d\u0131r. 1234 i\xE7in \xE7\u0131kt\u0131n\u0131n 4321 oldu\u011Funu do\u011Frulay\u0131n.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

int main() {
    int sayi = 1234;
    Dugum* tepe = nullptr;

    while (sayi > 0) {
        int basamak = sayi % 10;
        Dugum* yeni = new Dugum(basamak);
        yeni->sonraki = tepe;
        tepe = yeni;
        sayi = sayi / 10;
    }

    int ters = 0;
    while (tepe != nullptr) {
        ters = ters * 10 + tepe->veri;
        Dugum* sil = tepe;
        tepe = tepe->sonraki;
        delete sil;
    }
    cout << "Ters sayi: " << ters << endl;
    return 0;
}`},{topic:"kuyruk",title:"Kuyruk s\u0131n\u0131f\u0131: enqueue ve dequeue",description:"Kuyruk bir u\xE7tan ekler (son) di\u011Fer u\xE7tan \xE7\u0131kar\u0131r (bas). Hem bas hem son i\u015Faret\xE7isi tutulur; b\xF6ylece ekleme O(1) olur.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) {
        veri = v;
        sonraki = nullptr;
    }
};

class Kuyruk {
private:
    Dugum* bas;
    Dugum* son;
public:
    Kuyruk() {
        bas = nullptr;
        son = nullptr;
    }
    void enqueue(int v) {
        Dugum* yeni = new Dugum(v);
        if (son == nullptr) {
            bas = yeni;
            son = yeni;
        } else {
            son->sonraki = yeni;
            son = yeni;
        }
    }
    int dequeue() {
        if (bas == nullptr) {
            return -1;
        }
        Dugum* sil = bas;
        int v = sil->veri;
        bas = bas->sonraki;
        if (bas == nullptr) {
            son = nullptr;
        }
        delete sil;
        return v;
    }
};

int main() {
    Kuyruk q;
    q.enqueue(5);
    q.enqueue(8);
    q.enqueue(13);
    cout << "Cikan: " << q.dequeue() << endl;
    q.enqueue(21);
    cout << "Cikan: " << q.dequeue() << endl;
    cout << "Cikan: " << q.dequeue() << endl;
    cout << "Cikan: " << q.dequeue() << endl;
    return 0;
}`},{topic:"kuyruk",title:"Round-robin zamanlama sim\xFClasyonu",description:'Her i\u015Flem bir "dilim" kadar \xE7al\u0131\u015F\u0131r; bitmediyse kuyru\u011Fun sonuna d\xF6ner. Kuyru\u011Fun FIFO davran\u0131\u015F\u0131n\u0131n i\u015Fletim sistemindeki kullan\u0131m\u0131n\u0131 g\xF6sterir.',code:`#include <iostream>
using namespace std;

struct Is {
    int kalan;
    int no;
    Is* sonraki;
    Is(int n, int k) {
        no = n;
        kalan = k;
        sonraki = nullptr;
    }
};

int main() {
    int dilim = 2;
    Is* bas = new Is(1, 5);
    Is* son = bas;
    son->sonraki = new Is(2, 3);
    son = son->sonraki;
    son->sonraki = new Is(3, 4);
    son = son->sonraki;

    int zaman = 0;
    while (bas != nullptr) {
        Is* aktif = bas;
        bas = bas->sonraki;
        int calis = aktif->kalan;
        if (calis > dilim) {
            calis = dilim;
        }
        zaman = zaman + calis;
        aktif->kalan = aktif->kalan - calis;
        cout << "Is " << aktif->no << " " << calis << " birim calisti, zaman " << zaman << endl;
        if (aktif->kalan > 0) {
            aktif->sonraki = nullptr;
            son->sonraki = aktif;
            son = aktif;
        } else {
            cout << "Is " << aktif->no << " bitti" << endl;
            delete aktif;
        }
    }
    return 0;
}`},{topic:"agac",title:"\u0130kili a\u011Fac\u0131 elle kurma ve y\xFCkseklik",description:"D\xFC\u011F\xFCmler sol ve sa\u011F i\u015Faret\xE7ileriyle ba\u011Flan\u0131r. A\u011Fa\xE7 g\xF6r\xFCn\xFCm\xFCnde k\xF6k \xFCstte, \xE7ocuklar altta yerle\u015Fir. Y\xFCkseklik, k\xF6kten en uzak yapra\u011Fa olan kenar say\u0131s\u0131d\u0131r.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sol;
    Dugum* sag;
    Dugum(int v) {
        veri = v;
        sol = nullptr;
        sag = nullptr;
    }
};

int yukseklik(Dugum* d) {
    if (d == nullptr) {
        return -1;
    }
    int l = yukseklik(d->sol);
    int r = yukseklik(d->sag);
    if (l > r) {
        return l + 1;
    }
    return r + 1;
}

int main() {
    Dugum* kok = new Dugum(1);
    kok->sol = new Dugum(2);
    kok->sag = new Dugum(3);
    kok->sol->sol = new Dugum(4);
    kok->sol->sag = new Dugum(5);
    kok->sag->sag = new Dugum(6);

    cout << "Kok: " << kok->veri << endl;
    cout << "Yukseklik: " << yukseklik(kok) << endl;
    return 0;
}`},{topic:"agac",title:"A\u011Fac\u0131 dola\u015Fma: \xF6nce, ara ve sonra s\u0131ras\u0131",description:"Ayn\u0131 a\u011Fac\u0131n \xFC\xE7 farkl\u0131 s\u0131rada yazd\u0131r\u0131lmas\u0131: k\xF6k \xF6nce (pre-order), k\xF6k ortada (in-order), k\xF6k sonda (post-order). Her dola\u015Fma yaln\u0131zca yazd\u0131rma sat\u0131r\u0131n\u0131n yerinde farkl\u0131l\u0131k g\xF6sterir.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sol;
    Dugum* sag;
    Dugum(int v) {
        veri = v;
        sol = nullptr;
        sag = nullptr;
    }
};

void onSira(Dugum* d) {
    if (d == nullptr) { return; }
    cout << d->veri << " ";
    onSira(d->sol);
    onSira(d->sag);
}

void araSira(Dugum* d) {
    if (d == nullptr) { return; }
    araSira(d->sol);
    cout << d->veri << " ";
    araSira(d->sag);
}

void sonSira(Dugum* d) {
    if (d == nullptr) { return; }
    sonSira(d->sol);
    sonSira(d->sag);
    cout << d->veri << " ";
}

int main() {
    Dugum* kok = new Dugum(4);
    kok->sol = new Dugum(2);
    kok->sag = new Dugum(6);
    kok->sol->sol = new Dugum(1);
    kok->sol->sag = new Dugum(3);
    kok->sag->sag = new Dugum(7);

    cout << "Onsira: ";
    onSira(kok);
    cout << endl;
    cout << "Arasira: ";
    araSira(kok);
    cout << endl;
    cout << "Sonsira: ";
    sonSira(kok);
    cout << endl;
    return 0;
}`},{topic:"bst",title:"BST ekleme ve in-order yazd\u0131rma",description:"Her de\u011Fer k\xF6kle kar\u015F\u0131la\u015Ft\u0131r\u0131l\u0131p k\xFC\xE7\xFCkse sola, b\xFCy\xFCkse sa\u011Fa gider. In-order dola\u015Fma de\u011Ferleri s\u0131ral\u0131 verir. A\u011Fac\u0131n yap\u0131s\u0131n\u0131n eklenme s\u0131ras\u0131na g\xF6re de\u011Fi\u015Fti\u011Fini g\xF6rmek i\xE7in s\u0131ray\u0131 de\u011Fi\u015Ftirip deneyin.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sol;
    Dugum* sag;
    Dugum(int v) {
        veri = v;
        sol = nullptr;
        sag = nullptr;
    }
};

Dugum* ekle(Dugum* d, int v) {
    if (d == nullptr) {
        return new Dugum(v);
    }
    if (v < d->veri) {
        d->sol = ekle(d->sol, v);
    } else if (v > d->veri) {
        d->sag = ekle(d->sag, v);
    }
    return d;
}

void araSira(Dugum* d) {
    if (d == nullptr) { return; }
    araSira(d->sol);
    cout << d->veri << " ";
    araSira(d->sag);
}

int main() {
    Dugum* kok = nullptr;
    kok = ekle(kok, 50);
    kok = ekle(kok, 30);
    kok = ekle(kok, 70);
    kok = ekle(kok, 20);
    kok = ekle(kok, 40);
    kok = ekle(kok, 60);

    araSira(kok);
    cout << endl;
    return 0;
}`},{topic:"bst",title:"BST arama ve en k\xFC\xE7\xFCk eleman",description:"Arama, her ad\u0131mda yar\u0131s\u0131n\u0131 (ortalama) eleyerek ilerler. En k\xFC\xE7\xFCk eleman ise en sol d\xFC\u011F\xFCmd\xFCr: sol i\u015Faret\xE7isi NULL olana kadar gidilir.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sol;
    Dugum* sag;
    Dugum(int v) {
        veri = v;
        sol = nullptr;
        sag = nullptr;
    }
};

Dugum* ekle(Dugum* d, int v) {
    if (d == nullptr) { return new Dugum(v); }
    if (v < d->veri) { d->sol = ekle(d->sol, v); }
    else if (v > d->veri) { d->sag = ekle(d->sag, v); }
    return d;
}

bool ara(Dugum* d, int v) {
    if (d == nullptr) { return false; }
    if (d->veri == v) { return true; }
    if (v < d->veri) { return ara(d->sol, v); }
    return ara(d->sag, v);
}

int enKucuk(Dugum* d) {
    Dugum* gec = d;
    while (gec->sol != nullptr) {
        gec = gec->sol;
    }
    return gec->veri;
}

int main() {
    Dugum* kok = nullptr;
    kok = ekle(kok, 40);
    kok = ekle(kok, 15);
    kok = ekle(kok, 60);
    kok = ekle(kok, 5);
    kok = ekle(kok, 25);

    cout << "En kucuk: " << enKucuk(kok) << endl;
    if (ara(kok, 25)) {
        cout << "25 bulundu" << endl;
    }
    if (!ara(kok, 99)) {
        cout << "99 yok" << endl;
    }
    return 0;
}`},{topic:"heap",title:"Min-heap: ekleme ve yukar\u0131 s\xFCzme",description:"Dizi tabanl\u0131 ikili y\u0131\u011F\u0131n: \xE7ocuklar 2i+1 ve 2i+2 indekslerindedir. Yeni eleman sona eklenir, sonra ebeveyniyle kar\u015F\u0131la\u015Ft\u0131r\u0131larak yukar\u0131 ta\u015F\u0131n\u0131r. Dizinin her ad\u0131mdaki h\xE2lini izleyin.",code:`#include <iostream>
using namespace std;

struct Yigin {
    int* veri;
    int boyut;
    Yigin() {
        veri = new int[10];
        boyut = 0;
    }
};

void ekle(Yigin* y, int v) {
    int i = y->boyut;
    y->veri[i] = v;
    y->boyut = y->boyut + 1;
    while (i > 0) {
        int ebeveyn = (i - 1) / 2;
        if (y->veri[ebeveyn] <= y->veri[i]) {
            break;
        }
        int gecici = y->veri[ebeveyn];
        y->veri[ebeveyn] = y->veri[i];
        y->veri[i] = gecici;
        i = ebeveyn;
    }
}

int main() {
    Yigin* h = new Yigin();
    ekle(h, 40);
    ekle(h, 15);
    ekle(h, 30);
    ekle(h, 5);

    for (int i = 0; i < h->boyut; i++) {
        cout << h->veri[i] << " ";
    }
    cout << endl;
    cout << "Min: " << h->veri[0] << endl;
    return 0;
}`},{topic:"heap",title:"Min-heap: en k\xFC\xE7\xFC\u011F\xFC \xE7\u0131karma (a\u015Fa\u011F\u0131 s\xFCzme)",description:"K\xF6k\xFC \xE7\u0131kar\u0131nca son eleman k\xF6ke ta\u015F\u0131n\u0131r ve k\xFC\xE7\xFCk \xE7ocukla yer de\u011Fi\u015Ftirerek a\u015Fa\u011F\u0131 s\xFCz\xFCl\xFCr. Her yer de\u011Fi\u015Fimi bir ad\u0131mda g\xF6r\xFCn\xFCr.",code:`#include <iostream>
using namespace std;

void asagiSuz(int* h, int boyut, int i) {
    while (true) {
        int en = i;
        int sol = 2 * i + 1;
        int sag = 2 * i + 2;
        if (sol < boyut && h[sol] < h[en]) {
            en = sol;
        }
        if (sag < boyut && h[sag] < h[en]) {
            en = sag;
        }
        if (en == i) {
            break;
        }
        int gecici = h[i];
        h[i] = h[en];
        h[en] = gecici;
        i = en;
    }
}

int main() {
    int h[] = {5, 9, 6, 12, 10, 8};
    int boyut = 6;

    cout << "Min cikarildi: " << h[0] << endl;
    h[0] = h[boyut - 1];
    boyut--;
    asagiSuz(h, boyut, 0);

    for (int i = 0; i < boyut; i++) {
        cout << h[i] << " ";
    }
    cout << endl;
    return 0;
}`},{topic:"avl",title:"Sa\u011Fa d\xF6nd\xFCrme (LL durumu)",description:"Sol taraf\u0131n \xE7ok derinle\u015Fti\u011Fi durumda k\xF6k sa\u011Fa d\xF6nd\xFCr\xFCl\xFCr. D\xF6nd\xFCrme sonras\u0131 yeni k\xF6k\xFCn y\xFCksekli\u011Fe g\xF6re dengelendi\u011Fine bak\u0131n. D\xF6nd\xFCrme yaln\u0131zca iki i\u015Faret\xE7iyi de\u011Fi\u015Ftirir.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sol;
    Dugum* sag;
    Dugum(int v) {
        veri = v;
        sol = nullptr;
        sag = nullptr;
    }
};

Dugum* sagaDondur(Dugum* y) {
    Dugum* x = y->sol;
    Dugum* t = x->sag;
    x->sag = y;
    y->sol = t;
    return x;
}

void araSira(Dugum* d) {
    if (d == nullptr) { return; }
    araSira(d->sol);
    cout << d->veri << " ";
    araSira(d->sag);
}

int main() {
    Dugum* kok = new Dugum(30);
    kok->sol = new Dugum(20);
    kok->sol->sol = new Dugum(10);

    cout << "Dondurme oncesi kok: " << kok->veri << endl;
    kok = sagaDondur(kok);
    cout << "Dondurme sonrasi kok: " << kok->veri << endl;
    araSira(kok);
    cout << endl;
    return 0;
}`},{topic:"avl",title:"Sola d\xF6nd\xFCrme (RR durumu)",description:"Sa\u011F tarafta biriken dengesizlik i\xE7in sola d\xF6nd\xFCrme. Sa\u011Fa d\xF6nd\xFCrmenin aynas\u0131d\u0131r; hangi i\u015Faret\xE7inin ta\u015F\u0131nd\u0131\u011F\u0131n\u0131 ayr\u0131 ayr\u0131 izleyin.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sol;
    Dugum* sag;
    Dugum(int v) {
        veri = v;
        sol = nullptr;
        sag = nullptr;
    }
};

Dugum* solaDondur(Dugum* x) {
    Dugum* y = x->sag;
    Dugum* t = y->sol;
    y->sol = x;
    x->sag = t;
    return y;
}

void araSira(Dugum* d) {
    if (d == nullptr) { return; }
    araSira(d->sol);
    cout << d->veri << " ";
    araSira(d->sag);
}

int main() {
    Dugum* kok = new Dugum(10);
    kok->sag = new Dugum(20);
    kok->sag->sag = new Dugum(30);

    kok = solaDondur(kok);
    cout << "Yeni kok: " << kok->veri << endl;
    araSira(kok);
    cout << endl;
    return 0;
}`},{topic:"huffman",title:"Huffman a\u011Fac\u0131n\u0131 birle\u015Ftirme mant\u0131\u011F\u0131",description:"En d\xFC\u015F\xFCk frekansl\u0131 iki d\xFC\u011F\xFCm birle\u015Ftirilip yeni bir ebeveyn olu\u015Fturulur; ebeveynin frekans\u0131 \xE7ocuklar\u0131n toplam\u0131d\u0131r. Bu \xF6rnek birle\u015Ftirme ad\u0131mlar\u0131n\u0131 elle s\u0131ralar; ger\xE7ek Huffman bir \xF6ncelikli kuyruk kullan\u0131r.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int frekans;
    char harf;
    Dugum* sol;
    Dugum* sag;
    Dugum(int f) {
        frekans = f;
        harf = ' ';
        sol = nullptr;
        sag = nullptr;
    }
};

Dugum* birlestir(Dugum* a, Dugum* b) {
    Dugum* ebeveyn = new Dugum(a->frekans + b->frekans);
    ebeveyn->sol = a;
    ebeveyn->sag = b;
    return ebeveyn;
}

int main() {
    Dugum* a = new Dugum(5);
    Dugum* b = new Dugum(9);
    Dugum* c = new Dugum(12);
    Dugum* d = new Dugum(13);

    Dugum* ab = birlestir(a, b);
    cout << "ab frekansi: " << ab->frekans << endl;
    Dugum* abc = birlestir(ab, c);
    cout << "abc frekansi: " << abc->frekans << endl;
    Dugum* kok = birlestir(abc, d);
    cout << "Kok frekansi: " << kok->frekans << endl;
    return 0;
}`},{topic:"hash",title:"Zincirlemeli hash tablosu (mod 7)",description:"h(k) = k % 7 ile anahtar\u0131n kovas\u0131 bulunur. Ayn\u0131 kovaya d\xFC\u015Fen de\u011Ferler ba\u011Fl\u0131 liste olarak zincirlenir (\xE7ak\u0131\u015Fma \xE7\xF6z\xFCm\xFC). Tablo bir dizi i\u015Faret\xE7idir.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int anahtar;
    Dugum* sonraki;
    Dugum(int k) {
        anahtar = k;
        sonraki = nullptr;
    }
};

int main() {
    Dugum* tablo[7];
    for (int i = 0; i < 7; i++) {
        tablo[i] = nullptr;
    }

    int degerler[] = {10, 3, 17, 24, 6, 14};
    for (int i = 0; i < 6; i++) {
        int k = degerler[i];
        int kova = k % 7;
        Dugum* yeni = new Dugum(k);
        yeni->sonraki = tablo[kova];
        tablo[kova] = yeni;
    }

    for (int i = 0; i < 7; i++) {
        cout << "Kova " << i << ":";
        Dugum* p = tablo[i];
        while (p != nullptr) {
            cout << " " << p->anahtar;
            p = p->sonraki;
        }
        cout << endl;
    }
    return 0;
}`},{topic:"hash",title:"Hash tablosunda arama",description:"Arama, anahtar\u0131n kovas\u0131na gidip zincirde taramakla yap\u0131l\u0131r. Ortalama durumda zincirler k\u0131sa kald\u0131\u011F\u0131 i\xE7in arama O(1)\u2019e yak\u0131nd\u0131r. Bulunamayan anahtar\u0131n kova sonuna kadar taranmas\u0131 gerekti\u011Fine dikkat edin.",code:`#include <iostream>
using namespace std;

struct Dugum {
    int anahtar;
    Dugum* sonraki;
    Dugum(int k) {
        anahtar = k;
        sonraki = nullptr;
    }
};

bool ara(Dugum** tablo, int k) {
    Dugum* p = tablo[k % 5];
    while (p != nullptr) {
        if (p->anahtar == k) {
            return true;
        }
        p = p->sonraki;
    }
    return false;
}

int main() {
    Dugum* tablo[5];
    for (int i = 0; i < 5; i++) {
        tablo[i] = nullptr;
    }
    int degerler[] = {12, 7, 22, 9};
    for (int i = 0; i < 4; i++) {
        int k = degerler[i];
        Dugum* yeni = new Dugum(k);
        yeni->sonraki = tablo[k % 5];
        tablo[k % 5] = yeni;
    }

    if (ara(tablo, 22)) {
        cout << "22 bulundu" << endl;
    }
    if (!ara(tablo, 8)) {
        cout << "8 bulunamadi" << endl;
    }
    return 0;
}`}],xk=[...J0,...bk]});var Ak={};Za(Ak,{default:()=>zk});function zk({isOpen:e,onToggle:t,onLoadExample:i}){let[n,a]=(0,Ek.useState)(0);return e?(0,fe.jsxs)("div",{className:"flex flex-col h-full bg-[#0d1117] border-l border-slate-800 w-full overflow-hidden",children:[(0,fe.jsxs)("div",{className:"flex items-center justify-between px-3 py-2 bg-[#161b22] border-b border-slate-800",children:[(0,fe.jsxs)("div",{className:"flex items-center gap-2",children:[(0,fe.jsx)(Wg,{className:"w-4 h-4 text-cyan-400"}),(0,fe.jsx)("span",{className:"text-sm font-semibold text-slate-200",children:"Pointer Rehberi"})]}),(0,fe.jsx)("button",{onClick:t,className:"p-1 hover:bg-slate-700 rounded transition-colors",children:(0,fe.jsx)(Zg,{className:"w-4 h-4 text-slate-400"})})]}),(0,fe.jsx)("div",{className:"flex-1 overflow-auto scrollbar-none",children:(F0??[]).map((l,r)=>{let u=n===r;return(0,fe.jsxs)("div",{className:"border-b border-slate-800/50",children:[(0,fe.jsxs)("button",{onClick:()=>a(u?null:r),className:"flex items-center gap-2 w-full px-3 py-2.5 hover:bg-slate-800/50 transition-colors text-left",children:[(0,fe.jsx)("span",{className:"text-base",children:l?.icon??""}),(0,fe.jsx)("span",{className:"flex-1 text-sm font-medium text-slate-200",children:l?.title??""}),u?(0,fe.jsx)(Ru,{className:"w-4 h-4 text-slate-500"}):(0,fe.jsx)($g,{className:"w-4 h-4 text-slate-500"})]}),u&&(0,fe.jsxs)("div",{className:"px-3 pb-3",children:[(0,fe.jsx)("div",{className:"text-[13px] text-slate-300 leading-relaxed whitespace-pre-line mb-3",children:l?.content??""}),(0,fe.jsxs)("div",{className:"bg-[#161b22] rounded-lg border border-slate-800 overflow-hidden",children:[(0,fe.jsx)("div",{className:"px-2 py-1 bg-slate-800/50 text-[11px] text-slate-500 font-mono",children:"\xD6rnek Kod"}),(0,fe.jsx)("pre",{className:"px-2 py-2 text-[13px] font-mono text-cyan-300 leading-6 whitespace-pre-wrap",children:l?.codeExample??""})]}),(()=>{let s=Sk(l?.title??""),o=s?xk.filter(d=>d.topic===s):[];return o.length===0?null:(0,fe.jsxs)("div",{className:"mt-3",children:[(0,fe.jsxs)("div",{className:"text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5",children:["\xC7al\u0131\u015Ft\u0131r\u0131labilir \xF6rnekler (",o.length,")"]}),(0,fe.jsx)("div",{className:"space-y-2",children:o.map((d,y)=>(0,fe.jsxs)("div",{className:"rounded-lg border border-slate-800 bg-[#0d1117] p-2",children:[(0,fe.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,fe.jsx)("span",{className:"text-[13px] font-medium text-slate-100",children:d.title}),(0,fe.jsxs)("button",{onClick:()=>i(d.code),className:"flex items-center gap-1 px-2 py-1 bg-emerald-900/30 hover:bg-emerald-900/50 text-emerald-300 text-[11px] rounded-md flex-shrink-0",title:"\xD6rne\u011Fi kod paneline y\xFCkle ve ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131r",children:[(0,fe.jsx)(Ga,{className:"w-3 h-3"})," Y\xFCkle ve \xE7al\u0131\u015Ft\u0131r"]})]}),(0,fe.jsx)("p",{className:"text-[12px] text-slate-400 leading-relaxed mt-1",children:d.description})]},y))})]})})(),l?.visual&&(0,fe.jsxs)("button",{onClick:()=>i(l?.codeExample??""),className:"flex items-center gap-1 mt-2 px-3 py-1.5 bg-cyan-900/30 hover:bg-cyan-900/50 text-cyan-400 text-xs rounded-md transition-colors w-full justify-center",children:[(0,fe.jsx)(Ga,{className:"w-3 h-3"}),"Canvas'ta G\xF6ster"]})]})]},r)})})]}):(0,fe.jsx)("button",{onClick:t,className:"absolute right-0 top-1/2 -translate-y-1/2 bg-[#161b22] border border-slate-700 border-r-0 rounded-l-lg px-1 py-6 hover:bg-slate-800 transition-colors z-30",title:"E\u011Fitim Paneli",children:(0,fe.jsx)(Pg,{className:"w-4 h-4 text-cyan-400"})})}var Ek,fe,F0,Tk=ii(()=>{"use strict";"use client";Ek=Ke(xi());Fl();Dk();fe=Ke(ct()),F0=[{title:"\u{1F4D6} Nas\u0131l Kullan\u0131l\u0131r & Kod Yaz\u0131m Kurallar\u0131 (BA\u015ELA)",icon:"\u{1F680}",visual:!0,content:`Bu ara\xE7 \u0130K\u0130 FARKLI MODDA \xE7al\u0131\u015F\u0131r. Kodunuzda main() olup olmad\u0131\u011F\u0131na g\xF6re modu otomatik se\xE7er:

\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
\u{1F170}\uFE0F MOD 1: ADIM ADIM \xC7ALI\u015ETIRMA MODU (Tam C++ Program\u0131)
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
Tetikleyici: Kod i\xE7inde "int main() { ... }" bulunmas\u0131.
Ye\u015Fil "\u25B6 Kodu Ad\u0131m Ad\u0131m \xC7al\u0131\u015Ft\u0131r" butonu aktifle\u015Fir ve ger\xE7ek C++ yorumlay\u0131c\u0131s\u0131 kodu sat\u0131r sat\u0131r y\xFCr\xFCt\xFCr.

\u2705 DESTEKLENEN C++ \xD6ZELL\u0130KLER\u0130 VE ZORUNLU KURALLAR:
1. Veri Tipleri: int, char, float, double, bool, void, long, short, unsigned, size_t, auto ve bunlar\u0131n pointer (*) tipleri.
2. D\xFC\u011F\xFCm (Node) Yap\u0131s\u0131: HEAP'te kutu olarak \xE7izilecek d\xFC\u011F\xFCmler struct veya class olarak tan\u0131mlanmal\u0131, i\xE7inde veri alanlar\u0131 (int veri;) ve pointer alanlar\u0131 (Dugum* sonraki; Dugum* onceki;) bulunmal\u0131d\u0131r.
3. Kurucu (Constructor) & Y\u0131k\u0131c\u0131 (Destructor):
   \u2022 Kurucuda \xFCye alanlara de\u011Fer atan\u0131rken alan isimleri parametre isimlerinden FARKLI olmal\u0131 (\xD6rn: Dugum(int v) { veri = v; sonraki = nullptr; }) veya this->veri = veri; kullan\u0131lmal\u0131d\u0131r.
   \u2022 Bellek temizli\u011Fi i\xE7in s\u0131n\u0131f i\xE7inde ~SinifAdi() { ... } y\u0131k\u0131c\u0131s\u0131 tan\u0131mlanabilir; kapsam (scope) bitti\u011Finde C++ kurallar\u0131na g\xF6re otomatik \xE7a\u011Fr\u0131l\u0131r.
4. Dinamik Bellek (HEAP):
   \u2022 D\xFC\u011F\xFCmler mutlaka "new TipAdi(arg1, ...)" ile olu\u015Fturulmal\u0131d\u0131r: Dugum* yeni = new Dugum(10);
   \u2022 Silme i\u015Flemi "delete ptr;" ile yap\u0131l\u0131r. Silinen d\xFC\u011F\xFCm\xFC g\xF6steren pointer'lar otomatik NULL olur; sonraki ad\u0131mda silinecek varl\u0131klar/oklar \u{1F5D1} S\u0130L\u0130NECEK olarak i\u015Faretlenir.
5. Kapsam (Scope) & Stack \xD6mr\xFC:
   \u2022 main() i\xE7inde olu\u015Fturulan y\xF6netici nesnelerin (\xD6rn: BagliListe liste;) pointer \xFCyeleri (ilk, bas, son, tepe) nesne yok edilene kadar STACK'te sabit kal\u0131r.
   \u2022 Yerel pointer'lar (Dugum* gec, Dugum* sil, Dugum* aktif) yaln\u0131zca tan\u0131mland\u0131klar\u0131 fonksiyon veya d\xF6ng\xFC kapsam\u0131 boyunca ya\u015Far; kapsam bitti\u011Finde otomatik silinir.
6. Ak\u0131\u015F Kontrol\xFC, D\xF6ng\xFCler ve \xD6zyineleme:
   \u2022 if / else if / else, while, for, do-while, break, continue, return tam desteklenir.
   \u2022 S\u0131n\u0131f i\xE7i metot \xE7a\u011Fr\u0131lar\u0131 (ekle(10) veya this->ekle(10)), nesne metot \xE7a\u011Fr\u0131lar\u0131 (liste.ekle(10)) ve \xF6zyinelemeli (recursive) fonksiyonlar tam desteklenir.
7. \xC7\u0131kt\u0131 ve Yerle\u015Fik Fonksiyonlar:
   \u2022 cout << ... << endl; ifadeleri alt \xE7\u0131kt\u0131 paneline yazd\u0131r\u0131l\u0131r.
   \u2022 rand(), srand(), time(), abs() yerle\u015Fik olarak desteklenir.
   \u2022 Saya\xE7 alanlar\u0131 (elemanSayisi, sayac, boyut, count, size, adet) otomatik alg\u0131lan\u0131p \xFCst panelde g\xF6sterilir.

\u274C KULLANILMAMASI GEREKENLER (K\u0131s\u0131tlamalar):
\u2022 STL konteynerleri (std::vector, std::stack, std::list, std::string nesnesi) yerine kendi struct/class d\xFC\u011F\xFCmlerinizi kullan\u0131n.
\u2022 Dizi indeksleme (dizi[i]) g\xF6rselle\u015Ftirilmez; y\u0131\u011F\u0131t, kuyruk ve listeleri ba\u011Fl\u0131 liste (pointer) tabanl\u0131 yaz\u0131n.
\u2022 \xC7oklu kal\u0131t\u0131m, \u015Fablon s\u0131n\u0131flar (template<typename T>), lambda ifadeleri ve try-catch bloklar\u0131 kullanmay\u0131n.
\u2022 Sonsuz d\xF6ng\xFC korumas\u0131 nedeniyle toplam ad\u0131m say\u0131s\u0131 1500 ad\u0131m\u0131 ge\xE7memelidir.

\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
\u{1F171}\uFE0F MOD 2: OTOMAT\u0130K (STAT\u0130K) \xC7\u0130Z\u0130M MODU
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
Tetikleyici: Kod i\xE7inde "main()" fonksiyonu OLMAMASI.
D\xF6ng\xFC veya s\u0131n\u0131f metodu olmadan d\xFCz yukar\u0131dan a\u015Fa\u011F\u0131ya yaz\u0131lan k\u0131sa pointer/struct komutlar\u0131 an\u0131nda \xE7izilir:
\u2022 int x = 5; int *p = &x; int **pp = &p; *p = 20;
\u2022 struct Dugum { int veri; Dugum* sonraki; };
\u2022 Dugum* a = new Dugum(10); Dugum* b = new Dugum(20);
\u2022 a->sonraki = b; delete b;`,codeExample:`int x = 42;
int *p = &x;
*p = 100;`},{title:"\u{1F916} Yapay Zeka (AI) \u0130\xE7in Tam Uyumlu Kod \xDCretim Promptu",icon:"\u{1F916}",visual:!0,content:`Herhangi bir yapay zekaya (ChatGPT, Claude, Gemini vb.) bu uygulamada %100 hatas\u0131z \xE7al\u0131\u015Facak C++ kodu yazd\u0131rmak i\xE7in a\u015Fa\u011F\u0131daki talimat \u015Fablonunu do\u011Frudan kopyalay\u0131p yap\u0131\u015Ft\u0131rabilirsiniz:

\u{1F4CB} KOPYALANACAK AI TAL\u0130MATI (PROMPT):
"Bana C/C++ Pointer G\xF6rselle\u015Ftirici uygulamas\u0131nda ad\u0131m ad\u0131m \xE7al\u0131\u015Facak bir C++ kodu yaz. Kod \u015Fu kurallara KES\u0130NL\u0130KLE uymal\u0131d\u0131r:
1. Sadece #include <iostream> ve using namespace std; kullan. STL (vector, list, stack, queue, string) KULLANMA.
2. T\xFCm veri yap\u0131lar\u0131n\u0131 (Ba\u011Fl\u0131 Liste, \xC7ift Y\xF6nl\xFC Liste, Dairesel Liste, Y\u0131\u011F\u0131t, Kuyruk vb.) pointer tabanl\u0131 bir 'struct Dugum' ve onu y\xF6neten bir 'class' ile yaz. Dizi (array[]) KULLANMA.
3. D\xFC\u011F\xFCm yap\u0131s\u0131nda veri alan\u0131 (int veri;) ve pointer alanlar\u0131 (Dugum* sonraki; gerekirse Dugum* onceki;) olsun. Kurucuda parametre ad\u0131 alan ad\u0131ndan farkl\u0131 olsun:
   Dugum(int v) { veri = v; sonraki = nullptr; }
4. S\u0131n\u0131f i\xE7inde ba\u015Flang\u0131\xE7 pointer'\u0131n\u0131 (Dugum* ilk; veya tepe/bas/son) tan\u0131mla ve kurucuda nullptr yap. \u0130ste\u011Fe ba\u011Fl\u0131 'int elemanSayisi;' alan\u0131 ekle.
5. Yeni d\xFC\u011F\xFCmleri mutlaka 'Dugum* yeni = new Dugum(deger);' \u015Feklinde olu\u015Ftur. Silme i\u015Flemlerinde 'delete sil;' kullan ve s\u0131n\u0131f\u0131n sonuna t\xFCm d\xFC\u011F\xFCmleri while d\xF6ng\xFCs\xFCyle silen bir y\u0131k\u0131c\u0131 (~SinifAdi) ekle.
6. Metot i\xE7inden ayn\u0131 s\u0131n\u0131f\u0131n ba\u015Fka bir metodunu (\xF6zellikle \xF6zyinelemeli metotlar\u0131) \xE7a\u011F\u0131r\u0131rken 'this->metotAdi(...)' veya do\u011Frudan 'metotAdi(...)' kullan.
7. Tek sat\u0131rl\u0131k if, while, for g\xF6vdelerini dahi her zaman s\xFCsl\xFC parantez { ... } i\xE7ine al.
8. Program\u0131 ba\u015Flatmak i\xE7in 'int main() { ... return 0; }' yaz ve i\u015Flemleri ad\u0131m ad\u0131m g\xF6rmek i\xE7in 3-5 eleman ekleyip metotlar\u0131 \xE7a\u011F\u0131r."`,codeExample:`#include <iostream>
using namespace std;

struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) { veri = v; sonraki = nullptr; }
};

class BagliListe {
private:
    Dugum* ilk;
    int elemanSayisi;
public:
    BagliListe() { ilk = nullptr; elemanSayisi = 0; }
    void ekle(int v) {
        Dugum* yeni = new Dugum(v);
        if (ilk == nullptr) { ilk = yeni; elemanSayisi++; return; }
        Dugum* gec = ilk;
        while (gec->sonraki != nullptr) { gec = gec->sonraki; }
        gec->sonraki = yeni;
        elemanSayisi++;
    }
    void bastanSil() {
        if (ilk == nullptr) { return; }
        Dugum* sil = ilk;
        ilk = ilk->sonraki;
        delete sil;
        elemanSayisi--;
    }
    ~BagliListe() {
        Dugum* gec = ilk;
        while (gec != nullptr) {
            Dugum* sil = gec;
            gec = gec->sonraki;
            delete sil;
        }
        ilk = nullptr;
    }
};

int main() {
    BagliListe liste;
    liste.ekle(10);
    liste.ekle(20);
    liste.ekle(30);
    liste.bastanSil();
    return 0;
}`},{title:" Veri Tipleri & Algoritma Analizi",icon:"\u{1F4CA}",content:`VER\u0130 & VER\u0130 T\u0130P\u0130: Veri, i\u015Flenecek ham bilgidir. Veri tipi ise o verinin bellekte nas\u0131l saklanaca\u011F\u0131n\u0131 ve hangi i\u015Flemlerin yap\u0131labilece\u011Fini belirler.
  int (tam say\u0131, ~4 byte), float/double (ondal\u0131k), char (karakter, 1 byte), bool (true/false).

ALGOR\u0130TMA: Bir problemi \xE7\xF6zen, sonlu ve belirli ad\u0131mlar dizisidir. Ayn\u0131 problem i\xE7in farkl\u0131 algoritmalar farkl\u0131 h\u0131zda \xE7al\u0131\u015F\u0131r.

ALGOR\u0130TMA ANAL\u0130Z\u0130 \u2014 B\xFCy\xFCk O (Big-O): Girdi boyutu n b\xFCy\xFCd\xFCk\xE7e \xE7al\u0131\u015Fma s\xFCresinin nas\u0131l artt\u0131\u011F\u0131n\u0131 g\xF6sterir:
  O(1)      \u2192 sabit (diziden tek eleman okuma)
  O(log n)  \u2192 logaritmik (ikili arama)
  O(n)      \u2192 do\u011Frusal (diziyi bir kez tarama)
  O(n log n)\u2192 h\u0131zl\u0131 s\u0131ralamalar (merge/quick sort)
  O(n^2)    \u2192 i\xE7 i\xE7e iki d\xF6ng\xFC (kabarc\u0131k s\u0131ralama)

En k\xF6t\xFC durum (worst case) analizi en \xE7ok kullan\u0131land\u0131r. Sabitler ve k\xFC\xE7\xFCk terimler at\u0131l\u0131r: 3n+5 \u2248 O(n).`,codeExample:`// O(n^2): i\xE7 i\xE7e iki d\xF6ng\xFC
for (int i = 0; i < n; i++)
  for (int j = 0; j < n; j++)
    islem();`},{title:" Bellek Y\xF6netimi, Heap & Stack",icon:"\u{1F9E0}",visual:!0,content:`Bir program \xE7al\u0131\u015F\u0131rken de\u011Fi\u015Fkenler iki bellek b\xF6lgesinde tutulur. Ad\u0131m ad\u0131m modda her d\xFC\u011F\xFCmde HEAP/STACK etiketi g\xF6r\xFCn\xFCr.

\u{1F7E7} HEAP (\xD6bek): new ile olu\u015Fturulur, program/delete'e kadar ya\u015Far. Ba\u011Fl\u0131 liste d\xFC\u011F\xFCmleri burada.
  Dugum* yeni = new Dugum(15);   // nesne HEAP'te
  delete yeni;                   // elle serbest b\u0131rak\u0131l\u0131r (yoksa bellek s\u0131z\u0131nt\u0131s\u0131)

\u2B1C STACK (Y\u0131\u011F\u0131n): yerel de\u011Fi\u015Fkenler ve i\u015Faret\xE7inin KEND\u0130S\u0130 burada; blok bitince otomatik silinir.
  int i;   Dugum* gec;   DaireselListe liste;

\u0130NCE AYRIM: Dugum* yeni = new Dugum(15); \u2192 'yeni' i\u015Faret\xE7isi STACK'te, g\xF6sterdi\u011Fi nesne HEAP'te. Yani STACK'teki bir i\u015Faret\xE7i HEAP'teki veriyi g\xF6sterir.

\u2014 DERS SLAYTLARINDAN EK: PROGRAM HAFIZASI \u2014
Bir program haf\u0131zada d\xF6rt b\xF6lgede ya\u015Far: TEXT (makine kodu), DATA (global/statik de\u011Fi\u015Fkenler), STACK (yerel de\u011Fi\u015Fkenler, fonksiyon \xE7a\u011Fr\u0131 \xE7er\xE7eveleri) ve HEAP (new ile al\u0131nan dinamik bellek).
BELLEK SIZINTISI: new ile al\u0131nan bellek delete edilmeden son i\u015Faret\xE7i kaybedilirse (p = new int(2); eski adres kaybolur) o kutu program\u0131n sonuna kadar HEAP'te kal\u0131r.
new int(15) tek bir int'lik HEAP kutusu a\xE7ar ve i\xE7ine 15 yazar; delete ile geri verilir.`,codeExample:`int x = 5;        // stack
int* p = &x;       // p stack, x'i gosterir
int* h = new int;  // h stack, nesne heap
*h = 99;
delete h;`},{title:"& ve * Operat\xF6rleri (G\xF6stericiler)",icon:"\u{1F4CD}",visual:!0,content:`& (adres operat\xF6r\xFC): bir de\u011Fi\u015Fkenin bellekteki adresini verir.
  int x = 5;  int* p = &x;   // p, x'in adresini tutar

* (dereference): bir pointer'\u0131n g\xF6sterdi\u011Fi adresteki DE\u011EERE eri\u015Fir.
  *p = 10;    // x art\u0131k 10

* ayr\u0131ca tan\u0131mlamada "bu bir pointer" demek i\xE7in kullan\u0131l\u0131r: int* p.

NULL pointer: hi\xE7bir yeri g\xF6stermez (int* p = nullptr;). Dereference edilirse program \xE7\xF6ker; kullanmadan \xF6nce if (p != nullptr) kontrol\xFC yap\u0131n.

\u2014 DERS SLAYTLARINDAN EK: \xC7A\u011ERI B\u0130\xC7\u0130MLER\u0130 \u2014
DE\u011EERLE \xC7A\u011ERI: void f(int x) \u2192 parametre KOPYADIR; ana programdaki de\u011Fi\u015Fken de\u011Fi\u015Fmez (swap b\xF6yle yaz\u0131l\u0131rsa \xE7al\u0131\u015Fmaz).
ADRESLE \xC7A\u011ERI: void f(int* x) \u2192 f(&a) ile adres gider, *x = ... ile as\u0131l de\u011Fi\u015Fken de\u011Fi\u015Fir; (*x)++ parantezi gerekir \xE7\xFCnk\xFC *x++ ba\u015Fka anlama gelir.
REFERANSLA \xC7A\u011ERI: void f(int& x) \u2192 x, \xE7a\u011F\u0131ran de\u011Fi\u015Fkenin takma ad\u0131d\u0131r; y\u0131ld\u0131z/ampersand yazmadan de\u011Fi\u015Fir.
SALLANAN \u0130\u015EARET\xC7\u0130 (dangling): delete p'den sonra p h\xE2l\xE2 eski adresi tutar; kullan\u0131l\u0131rsa tan\u0131ms\u0131z davran\u0131\u015F. \xC7\xF6z\xFCm: delete p; p = nullptr; (Bu g\xF6rselle\u015Ftirici g\xFCvenlik i\xE7in silinen d\xFC\u011F\xFCm\xFC g\xF6steren oklar\u0131 keser.)`,codeExample:`int x = 5;
int *p = &x;
*p = 10;`},{title:"\xC7ift Pointer (Pointer to Pointer)",icon:"\u{1F517}",visual:!0,content:`\xC7ift pointer, ba\u015Fka bir pointer'\u0131n adresini tutar (int** pp).
  int x = 7;
  int* p = &x;    // p, x'i g\xF6sterir
  int** pp = &p;  // pp, p'yi g\xF6sterir

  *pp  \u2192 p (yani x'in adresi)
  **pp \u2192 x'in de\u011Feri (7)

Dinamik bellek ve fonksiyonlara pointer ge\xE7irmede kullan\u0131l\u0131r.`,codeExample:`int x = 7;
int *p = &x;
int **pp = &p;`},{title:" \xD6zyineleme (Recursion)",icon:"\u267E\uFE0F",visual:!0,content:`\xD6zyineleme, bir fonksiyonun KEND\u0130S\u0130N\u0130 \xE7a\u011F\u0131rmas\u0131d\u0131r. \u0130ki par\xE7a \u015Fartt\u0131r:

1) TEMEL DURUM (base case): \xF6zyinelemeyi durduran ko\u015Ful. Yoksa sonsuz \xE7a\u011Fr\u0131 \u2192 y\u0131\u011F\u0131n ta\u015Fmas\u0131 (stack overflow).
2) \xD6ZY\u0130NELEMEL\u0130 DURUM: problemi k\xFC\xE7\xFClterek kendini \xE7a\u011F\u0131r\u0131r.

\xD6rnek \u2014 fakt\xF6riyel: n! = n \xD7 (n-1)!
  faktoriyel(5) = 5 \xD7 faktoriyel(4) = ... = 120

Her \xE7a\u011Fr\u0131 STACK'te yeni bir \xE7er\xE7eve (frame) a\xE7ar; temel duruma inilince geri sar\u0131l\u0131r. Ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131r\u0131nca her \xE7a\u011Fr\u0131n\u0131n ayr\u0131 ad\u0131m oldu\u011Funu ve de\u011Ferin nas\u0131l geri d\xF6nd\xFC\u011F\xFCn\xFC g\xF6r\xFCrs\xFCn\xFCz.`,codeExample:`#include <iostream>
using namespace std;
struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) { veri = v; sonraki = nullptr; }
};
class BagliListe {
private:
    Dugum* ilk;
    void ozyinelemeliDuzYazdir(Dugum* aktif) {
        if (aktif == nullptr) { return; }
        cout << "[" << aktif->veri << "] -> ";
        this->ozyinelemeliDuzYazdir(aktif->sonraki);
    }
    void ozyinelemeliTersYazdir(Dugum* aktif) {
        if (aktif == nullptr) { return; }
        this->ozyinelemeliTersYazdir(aktif->sonraki);
        cout << "[" << aktif->veri << "] <- ";
    }
    int ozyinelemeliSay(Dugum* aktif) {
        if (aktif == nullptr) { return 0; }
        return 1 + this->ozyinelemeliSay(aktif->sonraki);
    }
public:
    BagliListe() { ilk = nullptr; }
    void ekle(int veri) {
        Dugum* yeni = new Dugum(veri);
        if (ilk == nullptr) { ilk = yeni; return; }
        Dugum* gec = ilk;
        while (gec->sonraki != nullptr) { gec = gec->sonraki; }
        gec->sonraki = yeni;
    }
    void duzYazdir() {
        cout << "Duz: ";
        this->ozyinelemeliDuzYazdir(ilk);
        cout << "NULL" << endl;
    }
    void tersYazdir() {
        cout << "Ters: ";
        this->ozyinelemeliTersYazdir(ilk);
        cout << "BAS" << endl;
    }
    int elemanSayisi() { return this->ozyinelemeliSay(ilk); }
    ~BagliListe() {
        Dugum* gec = ilk;
        while (gec != nullptr) { Dugum* sil = gec; gec = gec->sonraki; delete sil; }
        ilk = nullptr;
    }
};
int faktoriyel(int n) {
    if (n <= 1) { return 1; }
    return n * faktoriyel(n - 1);
}
int main() {
    BagliListe liste;
    liste.ekle(10);
    liste.ekle(20);
    liste.ekle(30);
    liste.ekle(40);
    cout << "--- 1. DUZ YAZDIRMA ---" << endl;
    liste.duzYazdir();
    cout << "--- 2. TERS YAZDIRMA ---" << endl;
    liste.tersYazdir();
    cout << "--- 3. ELEMAN SAYISI ---" << endl;
    cout << "Toplam: " << liste.elemanSayisi() << endl;
    cout << "--- 4. FAKTORIYEL ---" << endl;
    cout << "5! = " << faktoriyel(5) << endl;
    return 0;
}`},{title:" Liste, Statik & Dinamik Diziler",icon:"\u{1F4DA}",content:`L\u0130STE (soyut veri tipi): s\u0131ral\u0131 eleman toplulu\u011Fu; ekle, sil, eri\u015F, ara i\u015Flemlerini sunar. \u0130ki temel ger\xE7ekle\u015Ftirimi vard\u0131r: dizi tabanl\u0131 ve ba\u011Fl\u0131 liste tabanl\u0131.

STAT\u0130K D\u0130Z\u0130: boyutu derleme zaman\u0131nda sabittir, STACK'te durur.
  int a[5];            // 5 elemanl\u0131, boyut de\u011Fi\u015Fmez
  Eri\u015Fim O(1) (a[i]), ama ekleme/silme pahal\u0131, boyut esnek de\u011Fil.

D\u0130NAM\u0130K D\u0130Z\u0130: boyut \xE7al\u0131\u015Fma zaman\u0131nda belirlenir, HEAP'te ayr\u0131l\u0131r.
  int* d = new int[n]; // n \xE7al\u0131\u015F\u0131rken belirlenir
  delete[] d;          // elle serbest b\u0131rak
Dolunca genelde 2 kat\u0131na b\xFCy\xFCt\xFCl\xFCp kopyalan\u0131r (vector mant\u0131\u011F\u0131).

Dizi vs Ba\u011Fl\u0131 Liste: dizide eri\u015Fim O(1) ama araya ekleme O(n); ba\u011Fl\u0131 listede araya ekleme O(1) ama eri\u015Fim O(n).

\u2014 DERS SLAYTLARINDAN EK \u2014
\u0130NDEKS: ilk eleman a[0]'d\u0131r; 5 elemanl\u0131 dizide son indeks 4't\xFCr. a[5] s\u0131n\u0131r d\u0131\u015F\u0131d\u0131r (C++ uyarmaz, bellek bozulur; bu g\xF6rselle\u015Ftirici hata verir).
BA\u015ELATICI L\u0130STE: int a[] = {2, 3, 4, 5, 7};  \u2192 boyut elemanlardan \xE7\u0131kar\u0131l\u0131r.
D\u0130Z\u0130 PARAMETRES\u0130: void art(int* p, int n) \u2014 dizi KOPYALANMAZ, ilk eleman\u0131n adresi ge\xE7er; p[i] ana dizideki h\xFCcreyi de\u011Fi\u015Ftirir.
\u0130\u015EARET\xC7\u0130 AR\u0130TMET\u0130\u011E\u0130: p + 1 bir sonraki ELEMANI g\xF6sterir (adres 4 byte artar). *(p+1) \u2261 p[1]. p++ i\u015Faret\xE7iyi bir h\xFCcre ilerletir.
\u0130\u015EARET\xC7\u0130 D\u0130Z\u0130S\u0130: int* d[5]; her h\xFCcre ayr\u0131 bir i\u015Faret\xE7i. d[0] = new int(15); d[2] = new int[3]{1,2,3}; delete d[0]; delete[] d[2];
NESNE D\u0130Z\u0130S\u0130: Sayi* p = new Sayi[5]; her eleman\u0131n kurucusu \xE7al\u0131\u015F\u0131r. p->yazdir() ilk eleman\u0131, p[2].yazdir() \xFC\xE7\xFCnc\xFCy\xFC \xE7a\u011F\u0131r\u0131r; delete[] p hepsini siler.`,codeExample:`int a[5];              // statik dizi (stack)
int n = 10;
int* d = new int[n];   // dinamik dizi (heap)
d[0] = 42;
delete[] d;`},{title:" Tek Y\xF6nl\xFC Ba\u011Fl\u0131 Liste",icon:"\u26D3\uFE0F",visual:!0,content:`Ba\u011Fl\u0131 liste, her biri bir sonrakini g\xF6steren d\xFC\u011F\xFCmlerden olu\u015Fur. Her d\xFC\u011F\xFCm = veri + sonraki pointer'\u0131.

Avantaj: boyut dinamik, araya ekleme/silme O(1) (pointer g\xFCncelleme). Dezavantaj: i. elemana eri\u015Fim i\xE7in ba\u015Ftan gezmek gerekir O(n).

YAPI:
  struct Dugum { int veri; Dugum* sonraki; };

SONA EKLEME: son d\xFC\u011F\xFCm\xFC bul (sonraki == nullptr), yeni d\xFC\u011F\xFCm\xFC ona ba\u011Fla.
BA\u015EA EKLEME: yeni->sonraki = bas; bas = yeni; (O(1)).

Ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131rmak i\xE7in '\xD6rnekler > \u25B6 Ba\u011Fl\u0131 Liste (\xC7al\u0131\u015Ft\u0131r)' \u015Fablonunu y\xFCkleyin; ekle(...) sat\u0131r\u0131 ekleyerek b\xFCy\xFCtebilirsiniz.`,codeExample:`struct Dugum {
    int veri;
    Dugum* sonraki;
};

Dugum* a = new Dugum(10);
Dugum* b = new Dugum(20);
Dugum* c = new Dugum(30);

a->sonraki = b;
b->sonraki = c;
c->sonraki = nullptr;`},{title:" \xC7ift Y\xF6nl\xFC & Dairesel Liste",icon:"\u{1F504}",visual:!0,content:`DA\u0130RESEL L\u0130STE: son d\xFC\u011F\xFCm\xFCn sonraki alan\u0131 tekrar ba\u015F\u0131 g\xF6sterir \u2192 halka olu\u015Fur.
  c->sonraki = a;      // son, ba\u015F\u0131 g\xF6sterir
  a->sonraki = a;      // tek d\xFC\u011F\xFCml\xFC dairesel
Daire sonsuz d\xF6nmesin diye dola\u015F\u0131m saya\xE7 veya "ba\u015Fa d\xF6nd\xFCk m\xFC?" kontrol\xFC ile yap\u0131l\u0131r.

\xC7\u0130FT Y\xD6NL\xDC L\u0130STE: her d\xFC\u011F\xFCmde hem sonraki hem onceki pointer'\u0131 \u2192 ileri/geri gezinebilirsiniz.
  a->sonraki = b;  b->onceki = a;

Ara\xE7 struct'a istedi\u011Finiz kadar pointer alan\u0131 destekler; her alan i\xE7in ayr\u0131 ok ve alan ad\u0131 etiketi \xE7izilir.

\u2014 DERS SLAYTLARINDAN EK \u2014
TEK Y\xD6NL\xDC DA\u0130RESEL: son->sonraki = ilk. "sonraki != 0" ile gezilemez (d\xF6ng\xFC hi\xE7 bitmez); dugumSayisi tutulur ve for ile o kadar d\xF6n\xFCl\xFCr veya do-while kullan\u0131l\u0131r.
\u0130K\u0130 Y\xD6NL\xDC: her d\xFC\u011F\xFCmde onceki ve sonraki vard\u0131r; eklemede iki ba\u011F kurulur (gec->sonraki = yeni; yeni->onceki = gec).
DA\u0130RESEL \u0130K\u0130 Y\xD6NL\xDC: ilk->onceki = son ve son->sonraki = ilk. dugumGetir(sira) i\xE7in ilk'ten sira kadar ilerlenir.
Kullan\u0131m: oyuncular aras\u0131nda d\xF6nen s\u0131ra, i\u015Flemci zaman payla\u015F\u0131m\u0131 (round-robin).`,codeExample:`#include <iostream>
using namespace std;
struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) { veri = v; sonraki = nullptr; }
};
class DaireselBagliListe {
private:
    Dugum* ilk;
    int dugumSayisi;
public:
    DaireselBagliListe() { ilk = nullptr; dugumSayisi = 0; }
    void ekle(int veri) {
        cout << ">> " << veri << " ekleniyor..." << endl;
        Dugum* yeni = new Dugum(veri);
        if (ilk == nullptr) {
            ilk = yeni;
            ilk->sonraki = ilk;
        } else {
            Dugum* gec = ilk;
            while (gec->sonraki != ilk) { gec = gec->sonraki; }
            yeni->sonraki = ilk;
            gec->sonraki = yeni;
        }
        dugumSayisi++;
    }
    void yazdir() {
        if (ilk == nullptr) { cout << "Liste bos!" << endl; return; }
        Dugum* gec = ilk;
        do {
            cout << gec->veri << " -> ";
            gec = gec->sonraki;
        } while (gec != ilk);
        cout << "(Basa donuyor: " << ilk->veri << ")" << endl;
    }
    void cikar() {
        if (ilk == nullptr) { cout << "Liste bos!" << endl; return; }
        cout << ">> Sondan cikariliyor..." << endl;
        if (ilk->sonraki == ilk) { delete ilk; ilk = nullptr; }
        else {
            Dugum* gec = ilk;
            while (gec->sonraki->sonraki != ilk) { gec = gec->sonraki; }
            delete gec->sonraki;
            gec->sonraki = ilk;
        }
        dugumSayisi--;
    }
    ~DaireselBagliListe() { while (ilk != nullptr) { this->cikar(); } }
};
int main() {
    DaireselBagliListe liste;
    liste.ekle(15);
    liste.yazdir();
    liste.ekle(33);
    liste.ekle(44);
    liste.ekle(55);
    liste.yazdir();
    liste.cikar();
    liste.yazdir();
    return 0;
}`},{title:" Y\u0131\u011F\u0131t (Stack)",icon:"\u{1F95E}",visual:!0,content:`Y\u0131\u011F\u0131t, LIFO (Last In First Out \u2014 son giren ilk \xE7\u0131kar) \xE7al\u0131\u015Fan bir veri yap\u0131s\u0131d\u0131r. Taba\u011Fa benzetin: en son koydu\u011Funuz taba\u011F\u0131 ilk al\u0131rs\u0131n\u0131z.

TEMEL \u0130\u015ELEMLER (hepsi O(1)):
  it / push  \u2192 tepeye eleman ekle
  cek / pop  \u2192 tepedeki eleman\u0131 \xE7\u0131kar
  tepe / top \u2192 tepedeki elemana bak (\xE7\u0131karmadan)
  bosMu      \u2192 y\u0131\u011F\u0131t bo\u015F mu?

UYGULAMALAR: fonksiyon \xE7a\u011Fr\u0131 y\u0131\u011F\u0131n\u0131, geri al (undo), parantez dengesi kontrol\xFC, ifade de\u011Ferlendirme, geri izleme (backtracking).

Ba\u011Fl\u0131 liste ile ger\xE7ekle\u015Ftirilir: her it() ba\u015Fa ekler, cek() ba\u015Ftan siler. '\xD6rnekler > \u25B6 Y\u0131\u011F\u0131t (Stack)' \u015Fablonunu \xE7al\u0131\u015Ft\u0131r\u0131n.

\u2014 DERS SLAYTLARINDAN EK \u2014
GER\xC7EKLE\u015ET\u0130R\u0130M: (1) sabit dizi + tepe indeksi (tepe = -1 bo\u015F), (2) dinamik dizi: dolunca genislet() ile yeni alan al \u2192 kopyala \u2192 eskiyi sil, (3) ba\u011Fl\u0131 liste: tepe son eklenen d\xFC\u011F\xFCm\xFC g\xF6sterir, her ekleme listenin ba\u015F\u0131na yap\u0131l\u0131r.
BO\u015E YI\u011EINDAN OKUMA: throw ile istisna f\u0131rlat\u0131l\u0131r (out_of_range); try / catch ile yakalan\u0131r.
UYGULAMA 1 \u2014 TABAN D\xD6N\xDC\u015ET\xDCRME: sayi % taban ile basamaklar sondan ba\u015Fa bulunur, y\u0131\u011F\u0131na at\u0131l\u0131p \xE7\u0131kar\u0131l\u0131nca do\u011Fru s\u0131ra \xE7\u0131kar; '0123456789ABCDEF'[basamak] ile karaktere \xE7evrilir.
UYGULAMA 2 \u2014 PARANTEZ KONTROL\xDC: a\xE7an parantez y\u0131\u011F\u0131na girer; kapatan gelince tepedeki ile e\u015Fle\u015Fmeli; sonunda y\u0131\u011F\u0131n bo\u015F olmal\u0131.`,codeExample:`#include <iostream>
using namespace std;
struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) { veri = v; sonraki = nullptr; }
};
class Yigin {
private:
    Dugum* tepe;
    int elemanSayisi;
public:
    Yigin() { tepe = nullptr; elemanSayisi = 0; }
    void ekle(int veri) {
        cout << ">> PUSH (" << veri << ")" << endl;
        Dugum* yeni = new Dugum(veri);
        yeni->sonraki = tepe;
        tepe = yeni;
        elemanSayisi++;
    }
    void cikar() {
        if (tepe == nullptr) { cout << "Yigin bos!" << endl; return; }
        cout << ">> POP (" << tepe->veri << ")" << endl;
        Dugum* sil = tepe;
        tepe = tepe->sonraki;
        delete sil;
        elemanSayisi--;
    }
    int tepeDegeri() {
        if (tepe == nullptr) { return -1; }
        return tepe->veri;
    }
    void yazdir() {
        if (tepe == nullptr) { cout << "Yigin Bos!" << endl; return; }
        Dugum* gec = tepe;
        cout << "Yigin: ";
        while (gec != nullptr) {
            cout << "[" << gec->veri << "] -> ";
            gec = gec->sonraki;
        }
        cout << "TABAN" << endl;
    }
    ~Yigin() {
        Dugum* gec = tepe;
        while (gec != nullptr) { Dugum* sil = gec; gec = gec->sonraki; delete sil; }
        tepe = nullptr; elemanSayisi = 0;
    }
};
int main() {
    Yigin yigin;
    yigin.ekle(10);
    yigin.ekle(20);
    yigin.ekle(30);
    yigin.ekle(40);
    yigin.yazdir();
    cout << "Top: " << yigin.tepeDegeri() << endl;
    yigin.cikar();
    yigin.yazdir();
    yigin.cikar();
    yigin.yazdir();
    yigin.ekle(99);
    yigin.yazdir();
    return 0;
}`},{title:" Kuyruk (Queue)",icon:"\u{1F3AB}",visual:!0,content:`Kuyruk, FIFO (First In First Out \u2014 ilk giren ilk \xE7\u0131kar) \xE7al\u0131\u015F\u0131r. Market s\u0131ras\u0131 gibi: ilk gelen ilk hizmet al\u0131r.

TEMEL \u0130\u015ELEMLER (O(1)):
  ekle / enqueue \u2192 arkaya (arka) eleman ekle
  cikar / dequeue\u2192 \xF6nden (on) eleman \xE7\u0131kar

DO\u011ERUSAL KUYRUK: dizi tabanl\u0131da \xF6nden \xE7\u0131k\u0131nca ba\u015Ftaki yerler bo\u015Fa gider.
DA\u0130RESEL KUYRUK: dizi sonuna gelince ba\u015Fa sar\u0131l\u0131r (mod i\u015Flemi ile) \u2192 bo\u015F yerler tekrar kullan\u0131l\u0131r, bellek israf\u0131 \xF6nlenir.

UYGULAMALAR: yaz\u0131c\u0131 s\u0131ras\u0131, i\u015Flemci g\xF6rev planlama, BFS (geni\u015Flik \xF6ncelikli arama), tampon (buffer).

'\xD6rnekler > \u25B6 Kuyruk (Queue)' \u015Fablonunu \xE7al\u0131\u015Ft\u0131r\u0131n.

\u2014 DERS SLAYTLARINDAN EK \u2014
DA\u0130RESEL KUYRUK (dizi): ilk ve son indeksleri dizinin sonunda ba\u015Fa sarar: son = (son + 1) % kapasite; ilk = (ilk + 1) % kapasite. veriSayisi ayr\u0131ca tutulur (dolu/bo\u015F ayr\u0131m\u0131 i\xE7in).
GEN\u0130\u015ELETME: yeni dizi al\u0131n\u0131r, ilk'ten ba\u015Flayarak veriSayisi eleman 0. h\xFCcreden itibaren kopyalan\u0131r; ilk = 0, son = veriSayisi - 1.
BA\u011ELI L\u0130STE \u0130LE KUYRUK: ilk ve son i\u015Faret\xE7ileri; ekleme sondan, \xE7\u0131karma ba\u015Ftan. Son eleman \xE7\u0131k\u0131nca ilk ve son birlikte 0 yap\u0131lmal\u0131d\u0131r.
\xD6NCEL\u0130KL\u0130 KUYRUK: ekleme \xF6nceli\u011Fe g\xF6re s\u0131ral\u0131 yap\u0131l\u0131r ya da heap kullan\u0131l\u0131r.`,codeExample:`#include <iostream>
using namespace std;
struct Dugum {
    int veri;
    Dugum* sonraki;
    Dugum(int v) { veri = v; sonraki = nullptr; }
};
class Kuyruk {
private:
    Dugum* bas;
    Dugum* son;
    int elemanSayisi;
public:
    Kuyruk() { bas = nullptr; son = nullptr; elemanSayisi = 0; }
    void ekle(int veri) {
        cout << ">> ENQUEUE (" << veri << ")" << endl;
        Dugum* yeni = new Dugum(veri);
        if (bas == nullptr) { bas = yeni; son = yeni; }
        else { son->sonraki = yeni; son = yeni; }
        elemanSayisi++;
    }
    void cikar() {
        if (bas == nullptr) { cout << "Kuyruk bos!" << endl; return; }
        cout << ">> DEQUEUE (" << bas->veri << ")" << endl;
        Dugum* sil = bas;
        bas = bas->sonraki;
        delete sil;
        elemanSayisi--;
        if (bas == nullptr) { son = nullptr; }
    }
    int basDegeri() {
        if (bas == nullptr) { return -1; }
        return bas->veri;
    }
    void yazdir() {
        if (bas == nullptr) { cout << "Kuyruk Bos!" << endl; return; }
        Dugum* gec = bas;
        cout << "Kuyruk: ";
        while (gec != nullptr) {
            cout << "[" << gec->veri << "] -> ";
            gec = gec->sonraki;
        }
        cout << "NULL" << endl;
    }
    ~Kuyruk() {
        Dugum* gec = bas;
        while (gec != nullptr) { Dugum* sil = gec; gec = gec->sonraki; delete sil; }
        bas = nullptr; son = nullptr; elemanSayisi = 0;
    }
};
int main() {
    Kuyruk kuyruk;
    kuyruk.ekle(10);
    kuyruk.ekle(20);
    kuyruk.ekle(30);
    kuyruk.ekle(40);
    kuyruk.yazdir();
    cout << "Front: " << kuyruk.basDegeri() << endl;
    kuyruk.cikar();
    kuyruk.yazdir();
    kuyruk.cikar();
    kuyruk.yazdir();
    kuyruk.ekle(99);
    kuyruk.yazdir();
    return 0;
}`},{title:" A\u011Fa\xE7 Veri Yap\u0131s\u0131",icon:"\u{1F333}",visual:!0,content:`A\u011Fa\xE7, hiyerar\u015Fik (dallanan) bir veri yap\u0131s\u0131d\u0131r. Ba\u011Fl\u0131 liste do\u011Frusald\u0131r; a\u011Fa\xE7ta bir d\xFC\u011F\xFCm\xFCn birden \xE7ok \xE7ocu\u011Fu olabilir.

TER\u0130MLER:
  K\xF6k (root): en \xFCstteki d\xFC\u011F\xFCm (ebeveyni yok).
  Yaprak (leaf): \xE7ocu\u011Fu olmayan d\xFC\u011F\xFCm.
  Ebeveyn / \xC7ocuk: \xFCst / alt d\xFC\u011F\xFCm.
  Derinlik: k\xF6kten o d\xFC\u011F\xFCme uzakl\u0131k. Y\xFCkseklik: en uzun yapra\u011Fa uzakl\u0131k.
  Alt a\u011Fa\xE7 (subtree): bir d\xFC\u011F\xFCm ve alt\u0131ndaki t\xFCm d\xFC\u011F\xFCmler.

\u0130K\u0130L\u0130 A\u011EA\xC7: her d\xFC\u011F\xFCm\xFCn en fazla 2 \xE7ocu\u011Fu (sol/sag) olur.
  struct Agac { int veri; Agac* sol; Agac* sag; };

(A\u015Fa\u011F\u0131daki \xF6rnek d\xFC\u011F\xFCmleri statik olarak \xE7izer; tam a\u011Fa\xE7 yerle\u015Fimli g\xF6rsel y\xFCr\xFCtme a\u015Famal\u0131 ekleniyor.)

\u2014 DERS SLAYTLARINDAN EK: DOLA\u015EMALAR \u2014
PREORDER: k\xF6k \u2192 sol \u2192 sa\u011F. INORDER: sol \u2192 k\xF6k \u2192 sa\u011F (BST'de s\u0131ral\u0131 \xE7\u0131kar). POSTORDER: sol \u2192 sa\u011F \u2192 k\xF6k. LEVELORDER: seviye seviye soldan sa\u011Fa, kuyrukla yap\u0131l\u0131r.
Slayt a\u011Fac\u0131 i\xE7in: Pre ABCDEFHGJMK \xB7 In CBEDFAGHMJK \xB7 Post CEFDBGMKJHA \xB7 Level ABHCDGJEFMK
\u0130FADE A\u011EACI: yapraklar operand, i\xE7 d\xFC\u011F\xFCmler operat\xF6rd\xFCr. x*y - z i\xE7in k\xF6k '-'d\u0131r; de\u011Fer son-s\u0131ra (postorder) mant\u0131\u011F\u0131yla hesaplan\u0131r.`,codeExample:`struct Agac {
    int veri;
    Agac* sol;
    Agac* sag;
};

Agac* kok = new Agac(50);
Agac* a = new Agac(30);
Agac* b = new Agac(70);

kok->sol = a;
kok->sag = b;`},{title:" \u0130kili A\u011Fa\xE7, \u0130fade A\u011Fac\u0131 & BST",icon:"\u{1F332}",content:`DOLA\u015EIMLAR (traversal):
  Inorder (sol-k\xF6k-sa\u011F): BST'de SIRALI \xE7\u0131kt\u0131 verir.
  Preorder (k\xF6k-sol-sa\u011F): a\u011Fac\u0131 kopyalama/\xF6nek.
  Postorder (sol-sa\u011F-k\xF6k): silme, sonek, ifade hesaplama.

\u0130K\u0130L\u0130 ARAMA A\u011EACI (BST): her d\xFC\u011F\xFCmde \u2192 sol alt a\u011Fa\xE7taki t\xFCm de\u011Ferler d\xFC\u011F\xFCmden K\xDC\xC7\xDCK, sa\u011Fdakiler B\xDCY\xDCK. Bu kural sayesinde arama/ekleme ortalama O(log n)'dir (dengeliyse). Dengesizse O(n)'e d\xFC\u015Fer \u2192 AVL (Hafta 12) bunu \xE7\xF6zer.

\u0130FADE A\u011EACI: aritmetik ifadeyi temsil eder; yapraklar operand, i\xE7 d\xFC\u011F\xFCmler operat\xF6rd\xFCr. Postorder dola\u015F\u0131m sonucu hesaplar.
  (3 + 5) * 2  \u2192  k\xF6k '*', sol '+' alt a\u011Fac\u0131, sa\u011F '2'.

\u2014 DERS SLAYTLARINDAN EK \u2014
EKLE: ekle(veri, aktifDugum) k\xFC\xE7\xFCkse sola, b\xFCy\xFCkse sa\u011Fa devreder; bo\u015F yer bulunca yeni d\xFC\u011F\xFCm\xFC orada olu\u015Fturur. Ayn\u0131 de\u011Fer eklenmez.
Y\xDCKSEKL\u0130K: yukseklik(d) = d yoksa -1, varsa 1 + max(sol, sa\u011F).
S\u0130L (3 durum): yaprak \u2192 do\u011Frudan silinir; tek \xE7ocuk \u2192 \xE7ocuk yukar\u0131 ba\u011Flan\u0131r; iki \xE7ocuk \u2192 sa\u011F alt a\u011Fac\u0131n en k\xFC\xE7\xFC\u011F\xFC (ard\u0131l) yerine ge\xE7er. Fonksiyon alt a\u011Fac\u0131n yeni k\xF6k\xFCn\xFC d\xF6nd\xFCr\xFCr, \xFCst d\xFC\u011F\xFCm bunu sol/sa\u011F'a atar.`,codeExample:`// BST'ye ekleme (ozyinelemeli)
Agac* ekle(Agac* kok, int v){
    if (kok == nullptr) return new Agac(v);
    if (v < kok->veri) kok->sol = ekle(kok->sol, v);
    else               kok->sag = ekle(kok->sag, v);
    return kok;
}`},{title:" \xD6ncelikli Kuyruk & Heap",icon:"\u26F0\uFE0F",content:`\xD6NCEL\u0130KL\u0130 KUYRUK: elemanlar ekleni\u015F s\u0131ras\u0131na de\u011Fil \xD6NCEL\u0130\u011E\u0130NE g\xF6re \xE7\u0131kar. En y\xFCksek (veya en d\xFC\u015F\xFCk) \xF6ncelikli eleman \xF6nce al\u0131n\u0131r.

HEAP (y\u0131\u011F\u0131n a\u011Fac\u0131): \xF6ncelikli kuyru\u011Fun verimli ger\xE7ekle\u015Ftirimi; TAM (complete) ikili a\u011Fa\xE7t\u0131r.
  Max-Heap: her ebeveyn \xE7ocuklar\u0131ndan B\xDCY\xDCK/e\u015Fit \u2192 k\xF6k en b\xFCy\xFCk.
  Min-Heap: her ebeveyn \xE7ocuklar\u0131ndan K\xDC\xC7\xDCK/e\u015Fit \u2192 k\xF6k en k\xFC\xE7\xFCk.

D\u0130Z\u0130 \u0130LE TEMS\u0130L: heap genelde dizide tutulur. i. d\xFC\u011F\xFCm i\xE7in:
  sol \xE7ocuk = 2i+1,  sa\u011F \xE7ocuk = 2i+2,  ebeveyn = (i-1)/2.

\u0130\u015ELEMLER (O(log n)): ekle \u2192 sona koy, yukar\u0131 kayd\u0131r (sift-up); \xE7\u0131kar \u2192 k\xF6k\xFC al, sonu k\xF6ke ta\u015F\u0131, a\u015Fa\u011F\u0131 kayd\u0131r (heapify/sift-down).
UYGULAMA: Heap Sort, Dijkstra, g\xF6rev planlama.

\u2014 DERS SLAYTLARINDAN EK: HEAP D\u0130Z\u0130 OLARAK \u2014
Heap tam ikili a\u011Fa\xE7t\u0131r ve bir dizide tutulur: i. d\xFC\u011F\xFCm\xFCn sol \xE7ocu\u011Fu 2i+1, sa\u011F \xE7ocu\u011Fu 2i+2, ebeveyni (i-1)/2.
HEAPIFYUP (ekleme): yeni eleman sona konur; ebeveyninden k\xFC\xE7\xFCkse yer de\u011Fi\u015Ftirip yukar\u0131 \xE7\u0131kar.
HEAPIFYDOWN (\xE7\u0131karma): k\xF6k al\u0131n\u0131r, son eleman k\xF6ke ta\u015F\u0131n\u0131r; \xE7ocuklardan k\xFC\xE7\xFCk olanla yer de\u011Fi\u015Ftirerek a\u015Fa\u011F\u0131 iner.
HEAP SORT: t\xFCm say\u0131lar\u0131 min-heap'e ekle, sonra k\xF6k\xFC tekrar tekrar \xE7\u0131kar \u2192 k\xFC\xE7\xFCkten b\xFCy\xFC\u011Fe s\u0131ral\u0131 \xE7\u0131kar. O(n log n).`,codeExample:`// Dizi tabanli max-heap indeks iliskisi
// dizi: [50, 30, 40, 10, 20]
// i=0 -> cocuklar 1 ve 2
// ebeveyn(i) = (i-1)/2
int sol(int i){ return 2*i + 1; }
int sag(int i){ return 2*i + 2; }`},{title:" AVL A\u011Fa\xE7lar\u0131",icon:"\u2696\uFE0F",content:`AVL a\u011Fac\u0131, kendini DENGELEYEN bir BST'dir (Adelson-Velsky & Landis). Ama\xE7: a\u011Fac\u0131n bir yana sark\u0131p O(n)'e d\xFC\u015Fmesini \xF6nlemek \u2192 arama/ekleme/silme garanti O(log n).

DENGE FAKT\xD6R\xDC (balance factor) = sol y\xFCkseklik \u2212 sa\u011F y\xFCkseklik. Her d\xFC\u011F\xFCmde -1, 0 veya +1 olmal\u0131. |BF| > 1 olursa D\xD6ND\xDCRME (rotation) yap\u0131l\u0131r:

  LL (sol-sol)  \u2192 tek sa\u011Fa d\xF6nd\xFCrme
  RR (sa\u011F-sa\u011F)  \u2192 tek sola d\xF6nd\xFCrme
  LR (sol-sa\u011F)  \u2192 \xF6nce sola, sonra sa\u011Fa (\xE7ift)
  RL (sa\u011F-sol)  \u2192 \xF6nce sa\u011Fa, sonra sola (\xE7ift)

Her eklemeden sonra k\xF6kten yukar\u0131 dengeler kontrol edilir ve gerekirse d\xF6nd\xFCrme uygulan\u0131r. D\xF6nd\xFCrme, d\xFC\u011F\xFCmleri yeniden ba\u011Flayan O(1) bir pointer i\u015Flemidir.

\u2014 DERS SLAYTLARINDAN EK \u2014
DENGE = y\xFCkseklik(sol) - y\xFCkseklik(sa\u011F). |denge| \u2264 1 ise a\u011Fa\xE7 AVL'dir. Ekleme/silme sonras\u0131 bozulursa 4 durum vard\u0131r:
\xB7 SOL-SOL (denge > 1, sol \xE7ocuk dengesi \u2265 0) \u2192 sa\u011FaD\xF6nd\xFCr(d\xFC\u011F\xFCm)
\xB7 SA\u011E-SA\u011E (denge < -1, sa\u011F \xE7ocuk dengesi \u2264 0) \u2192 solaD\xF6nd\xFCr(d\xFC\u011F\xFCm)
\xB7 SOL-SA\u011E \u2192 \xF6nce sol \xE7ocu\u011Fu solaD\xF6nd\xFCr, sonra d\xFC\u011F\xFCm\xFC sa\u011FaD\xF6nd\xFCr
\xB7 SA\u011E-SOL \u2192 \xF6nce sa\u011F \xE7ocu\u011Fu sa\u011FaD\xF6nd\xFCr, sonra d\xFC\u011F\xFCm\xFC solaD\xF6nd\xFCr
sagaDondur: solCocuk = ebeveyn->sol; ebeveyn->sol = solCocuk->sag; solCocuk->sag = ebeveyn; return solCocuk; (D\xF6nd\xFCrme fonksiyonu yeni alt a\u011Fa\xE7 k\xF6k\xFCn\xFC d\xF6nd\xFCr\xFCr.)`,codeExample:`// Denge faktoru ve saga dondurme (tek)
int bf(Agac* d){ return yukseklik(d->sol) - yukseklik(d->sag); }

Agac* sagaDondur(Agac* y){
    Agac* x = y->sol;
    y->sol = x->sag;
    x->sag = y;
    return x; // yeni kok
}`},{title:" Genel A\u011Fa\xE7, Huffman & Lempel-Ziv",icon:"\u{1F5DC}\uFE0F",content:`GENEL A\u011EA\xC7: bir d\xFC\u011F\xFCm\xFCn ikiden fazla \xE7ocu\u011Fu olabilir. S\u0131k kullan\u0131lan temsil: "ilk \xE7ocuk \u2014 sonraki karde\u015F" (left-child right-sibling) \u2192 her d\xFC\u011F\xFCmde iki pointer ile \xE7ok \xE7ocuklu a\u011Fa\xE7 tutulur.

HUFFMAN KODLAMA (kay\u0131ps\u0131z s\u0131k\u0131\u015Ft\u0131rma): karakterleri sabit de\u011Fil DE\u011E\u0130\u015EKEN uzunlukta kodlar. \xC7ok ge\xE7en karakter k\u0131sa kod, az ge\xE7en uzun kod al\u0131r.
  1) Her karakterin frekans\u0131n\u0131 say.
  2) En k\xFC\xE7\xFCk iki frekans\u0131 birle\u015Ftirerek bir min-heap ile a\u011Fa\xE7 kur (a\xE7g\xF6zl\xFC/greedy).
  3) Sol kenar=0, sa\u011F kenar=1 ile her yapra\u011F\u0131n kodunu oku.
Sonu\xE7: toplam bit say\u0131s\u0131 azal\u0131r.

LEMPEL-ZIV (LZ77/LZ78): tekrar eden dizileri, daha \xF6nce g\xF6r\xFClen konuma (uzakl\u0131k, uzunluk) referans\u0131yla de\u011Fi\u015Ftirir. Bir s\xF6zl\xFCk (dictionary) tutar. ZIP, GIF, PNG bunun t\xFCrevlerini kullan\u0131r.

\u2014 DERS SLAYTLARINDAN EK: HUFFMAN \u2014
1) Karakterlerin frekans\u0131n\u0131 say (ABABCAABBBAADDCDABCDA: A=8, B=6, D=4, C=3).
2) En k\xFC\xE7\xFCk iki d\xFC\u011F\xFCm\xFC birle\u015Ftir (3+4=7), sonu\xE7la tekrar s\u0131rala, tek d\xFC\u011F\xFCm kalana kadar s\xFCrd\xFCr (6+7=13, 8+13=21).
3) K\xF6ke g\xF6re kod \xFCret: sola gitmek 0, sa\u011Fa gitmek 1. S\u0131k karakter k\u0131sa kod al\u0131r: A=0, B=10, C=110, D=111.
S\u0131k\u0131\u015Ft\u0131rma: 21 karakter \xD7 8 bit = 168 bit yerine 41 bit.`,codeExample:`// Huffman: frekanslari min-heap'e koy,
// en kucuk iki dugumu birlestir, agac bitene kadar tekrarla.
// 'A':5 'B':2 'C':1 'D':1
// -> C+D=2, (C+D)+B=4, +A=9 (kok)
// sol=0 sag=1 ile kodlar: A=0, B=10, C=110, D=111`},{title:" Hash Tablolar\u0131",icon:"#\uFE0F\u20E3",content:`Hash tablosu, anahtar\u0131 bir HASH FONKS\u0130YONU ile dizi indeksine \xE7evirerek ortalama O(1) ekleme/arama sa\u011Flar.

  indeks = hash(anahtar) % tablo_boyutu

\u0130yi bir hash fonksiyonu de\u011Ferleri d\xFCzg\xFCn da\u011F\u0131t\u0131r. \u0130ki anahtar ayn\u0131 indekse d\xFC\u015Ferse \xC7AKI\u015EMA (collision) olur. \xC7\xF6z\xFCmler:

1) Z\u0130NC\u0130RLEME (chaining): her kova (bucket) bir ba\u011Fl\u0131 liste tutar; \xE7ak\u0131\u015Fanlar listeye eklenir.
2) A\xC7IK ADRESLEME (open addressing): \xE7ak\u0131\u015F\u0131nca ba\u015Fka bo\u015F g\xF6zeye bak\u0131l\u0131r:
   - Do\u011Frusal sondalama (linear probing): bir sonraki g\xF6zeye.
   - Karesel sondalama (quadratic probing).
   - \xC7ift hashleme (double hashing).

Y\xDCK FAKT\xD6R\xDC (load factor) = eleman / boyut. Y\xFCkseldik\xE7e \xE7ak\u0131\u015Fma artar; genelde 0.7'yi a\u015F\u0131nca tablo b\xFCy\xFCt\xFCl\xFCp yeniden hashlenir (rehash). Uygulama: s\xF6zl\xFCk/map, veritaban\u0131 indeksleri, \xF6nbellek.

\u2014 DERS SLAYTLARINDAN EK \u2014
A\xC7IK \xC7IRPILAMA (ayr\u0131k zincirleme): elemanlar[MAX] her h\xFCcresi bir ba\u011Fl\u0131 liste ba\u015F\u0131d\u0131r; hash = anahtar % MAX; \xE7arp\u0131\u015Fan d\xFC\u011F\xFCmler zincirin sonuna eklenir. Silmede aranan d\xFC\u011F\xFCmden \xD6NCEK\u0130 d\xFC\u011F\xFCm bulunup ba\u011F atlan\u0131r.
KAPALI \xC7IRPILAMA (a\xE7\u0131k adresleme): veri do\u011Frudan dizidedir (-1 = bo\u015F). \xC7arp\u0131\u015Fmada do\u011Frusal s\u0131nama: (index + 1) % MAX ile bo\u015F h\xFCcre aran\u0131r.
\u0130K\u0130L\u0130 \xC7IRPILAMA: ikinci fonksiyon ad\u0131m uzunlu\u011Funu belirler: hash2 = YAKIN - (anahtar % YAKIN); YAKIN, MAX'tan k\xFC\xE7\xFCk en b\xFCy\xFCk asal say\u0131d\u0131r (MAX=101 \u2192 97).`,codeExample:`// Basit hash + zincirleme fikri
int hashf(int anahtar, int boyut){
    return anahtar % boyut;
}
// 15, 11, 27 ve boyut=11 ->
// 15%11=4, 11%11=0, 27%11=5`},{title:" \u015Eablonlar (Template)",icon:"\u{1F9E9}",visual:!0,content:`Farkl\u0131 veri t\xFCrleri i\xE7in ayn\u0131 i\u015Flemi yapan kodu her t\xFCr i\xE7in ayr\u0131 yazmak yerine t\xFCr bir PARAMETRE yap\u0131l\u0131r; derleyici kullan\u0131lan her t\xFCr i\xE7in ayr\u0131 bir kopya \xFCretir.

  template<typename Tur>
  Tur topla(Tur s1, Tur s2) { return s1 + s2; }

  topla<int>(2, 5);          // int s\xFCr\xFCm\xFC
  topla<float>(5.0f, 9.0f);  // float s\xFCr\xFCm\xFC

\u015EABLON SINIF: template<typename T> class Yigin { ... T veriler[MAX]; ... };  ve  Yigin<int> y;  ile kullan\u0131l\u0131r. Ba\u011Fl\u0131 liste, y\u0131\u011F\u0131n, kuyruk gibi yap\u0131lar\u0131 tek kez yaz\u0131p her t\xFCr i\xE7in kullanman\u0131n yoludur.

Bu g\xF6rselle\u015Ftiricide \u015Fablon t\xFCrleri say\u0131 (int benzeri) olarak i\u015Flenir; mant\u0131\u011F\u0131 ve bellek yap\u0131s\u0131n\u0131 izlemek i\xE7in yeterlidir.`,codeExample:`template<typename Tur>
Tur topla(Tur a, Tur b) {
  return a + b;
}
// topla<int>(2,5) ve topla<float>(5.0f,9.0f)`}]});var Mk={};Za(Mk,{default:()=>Nk});function Nk({hoverInfo:e,nodes:t,edges:i}){if(!e)return null;let n=null;if(e.type==="node"){let a=(t??[]).find(l=>l?.id===e.id);if(!a)return null;if(a.type==="variable")n={title:`${a.dataType} ${a.name}`,description:`Bu bir ${a.dataType} de\u011Fi\u015Fkendir.`,details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,`Mevcut de\u011Feri: ${a.value}`,`Boyutu: ${a.dataType==="int"?"4":a.dataType==="char"?"1":"4"} byte`]};else if(a.type==="pointer"){let l=a.pointsTo?(t??[]).find(r=>r?.id===a.pointsTo):null;a.value==="NULL"?n={title:`${a.dataType} ${a.name}`,description:"Bu bir NULL pointer de\u011Fi\u015Fkenidir.",details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,"Hi\xE7bir ge\xE7erli adresi g\xF6stermez (NULL).","\u26A0\uFE0F Dereference edilmesi hataya neden olur!"]}:n={title:`${a.dataType} ${a.name}`,description:"Bu bir pointer de\u011Fi\u015Fkenidir.",details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,l?`${l.address} adresindeki ${l.name} de\u011Fi\u015Fkenini g\xF6sterir.`:"",`Dereference ile de\u011Ferine ula\u015Fmak i\xE7in *${(a.name??"").replace(/^\*+/,"")} kullan\u0131l\u0131r.`,l?`*${(a.name??"").replace(/^\*+/,"")} = ${l.value}`:""].filter(Boolean)}}else if(a.type==="struct_node"){let l=a.fields??[],r=l.filter(o=>!o.isPointer),u=l.filter(o=>o.isPointer),s=[`Bellekte ${a.address} adresinde saklanan bir \u201C${a.structType??"struct"}\u201D d\xFC\u011F\xFCm\xFCd\xFCr.`];a.isNull?s.push("Bu d\xFC\u011F\xFCm \u015Fu an NULL (bo\u015F) \u2014 hi\xE7bir veri tutmaz."):(r.forEach(o=>s.push(`Veri alan\u0131 \u201C${o.name}\u201D = ${o.value}`)),u.forEach(o=>{if(o.pointsTo){let d=(t??[]).find(y=>y?.id===o.pointsTo);s.push(`\u201C${o.name}\u201D alan\u0131 \u2192 ${d?.name??"?"} d\xFC\u011F\xFCm\xFCn\xFC g\xF6sterir${d?.id===a.id?" (kendisini)":""}.`)}else s.push(`\u201C${o.name}\u201D alan\u0131 = NULL (hi\xE7bir d\xFC\u011F\xFCm\xFC g\xF6stermiyor).`)})),s.push(`${a.name}->alan ile alanlar\u0131na eri\u015Filir.`),n={title:`${a.structType??"struct"}* ${a.name}`,description:"Bu bir ba\u011Fl\u0131 liste d\xFC\u011F\xFCm\xFCd\xFCr (heap\u2019te new ile olu\u015Fturulmu\u015F bir yap\u0131).",details:s}}else if(a.type==="double_pointer"){let l=a.pointsTo?(t??[]).find(r=>r?.id===a.pointsTo):null;n={title:`${a.dataType} ${a.name}`,description:"Bu bir \xE7ift pointer (pointer to pointer) de\u011Fi\u015Fkenidir.",details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,l?`${l.address} adresindeki ${l.name} pointer'\u0131n\u0131 g\xF6sterir.`:"","\u0130ki kez dereference edilerek as\u0131l de\u011Fere ula\u015F\u0131l\u0131r."].filter(Boolean)}}n&&a.willBeDeleted&&n.details.push(`\u{1F5D1} D\u0130KKAT: ${a.deleteReason??"Bu varl\u0131k bir sonraki ad\u0131mda silinerek ekrandan kalkacakt\u0131r."}`)}else if(e.type==="edge"){let a=(i??[]).find(o=>o?.id===e.id);if(!a)return null;let l=(t??[]).find(o=>o?.id===a.sourceId),r=(t??[]).find(o=>o?.id===a.targetId);if(!l||!r)return null;let u=(l.name??"").replace(/^\*+/,""),s=(r.name??"").replace(/^\*+/,"");if(a.label&&a.label!=="="&&l.type==="struct_node"){let o=l.id===r.id;n={title:`${u}->${a.label} \u2192 ${s}`,description:`Bu ok, ${u} d\xFC\u011F\xFCm\xFCn\xFCn \u201C${a.label}\u201D alan\u0131n\u0131n ${o?"kendisini":s+" d\xFC\u011F\xFCm\xFCn\xFC"} g\xF6sterdi\u011Fini belirtir.`,details:[`Yani ${u}->${a.label} = ${o?u:s} ili\u015Fkisidir.`,`\u201C${a.label}\u201D alan\u0131nda saklanan adres: ${r.address}`,o?"Bu, dairesel (circular) bir ba\u011Flant\u0131d\u0131r.":""].filter(Boolean)}}else n={title:`${u} \u2192 ${s}`,description:`Bu ok, ${u} pointer'\u0131n\u0131n ${s} de\u011Fi\u015Fkeninin adresini tuttu\u011Funu g\xF6sterir.`,details:[`Yani ${u} = &${s} ili\u015Fkisidir.`,`${u} i\xE7inde saklanan adres: ${r.address}`]};n&&a.willBeDeleted&&n.details.push(`\u2702 D\u0130KKAT: ${a.deleteReason??"Bu ba\u011Flant\u0131 oku bir sonraki ad\u0131mda kopacak veya silinecektir."}`)}return n?(0,ji.jsx)("div",{className:"absolute z-50 pointer-events-none",style:{left:Math.min((e?.position?.x??0)+12,typeof window<"u"?window.innerWidth-320:400),top:(e?.position?.y??0)+12},children:(0,ji.jsxs)("div",{className:"bg-[#1c2333] border border-slate-600 rounded-lg shadow-2xl p-3 max-w-[280px]",children:[(0,ji.jsx)("div",{className:"text-sm font-bold text-cyan-400 font-mono mb-1",children:n.title}),(0,ji.jsx)("div",{className:"text-xs text-slate-300 mb-2",children:n.description}),(n.details??[]).map((a,l)=>(0,ji.jsxs)("div",{className:"text-[11px] text-slate-400 leading-relaxed flex items-start gap-1",children:[(0,ji.jsx)("span",{className:"text-cyan-600 mt-0.5",children:"\u2022"}),(0,ji.jsx)("span",{children:a})]},l))]})}):null}var ji,wk=ii(()=>{"use strict";"use client";ji=Ke(ct())});var Ok={};Za(Ok,{default:()=>Lk});function Lk({onAddVariable:e,onAddPointer:t,onClear:i,onZoomIn:n,onZoomOut:a,onReset:l,onFit:r}){return(0,Jn.jsx)("div",{className:"flex items-center gap-1 px-2 py-1.5 bg-[#161b22] border-b border-slate-800",children:[{icon:Hg,label:"De\u011Fi\u015Fken Ekle",onClick:e,color:"text-blue-400 hover:bg-blue-900/30"},{icon:Kg,label:"Pointer Ekle",onClick:t,color:"text-amber-400 hover:bg-amber-900/30"},{icon:null,label:"sep1",onClick:()=>{},color:""},{icon:Vg,label:"Yak\u0131nla\u015Ft\u0131r",onClick:n,color:"text-slate-400 hover:bg-slate-700"},{icon:qg,label:"Uzakla\u015Ft\u0131r",onClick:a,color:"text-slate-400 hover:bg-slate-700"},{icon:Xg,label:"S\u0131\u011Fd\u0131r",onClick:r??(()=>{}),color:"text-emerald-400 hover:bg-emerald-900/30"},{icon:Ou,label:"G\xF6r\xFCn\xFCm\xFC S\u0131f\u0131rla",onClick:l,color:"text-slate-400 hover:bg-slate-700"},{icon:null,label:"sep2",onClick:()=>{},color:""},{icon:Gg,label:"Temizle",onClick:i,color:"text-red-400 hover:bg-red-900/30"}].map((s,o)=>{if(!s?.icon)return(0,Jn.jsx)("div",{className:"w-px h-5 bg-slate-700 mx-1"},s?.label??o);let d=s.icon;return(0,Jn.jsxs)("button",{onClick:s?.onClick,className:`flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-colors ${s?.color??""}`,title:s?.label??"",children:[(0,Jn.jsx)(d,{className:"w-3.5 h-3.5"}),(0,Jn.jsx)("span",{className:"hidden sm:inline",children:s?.label??""})]},s?.label??o)})})}var Jn,Ck=ii(()=>{"use strict";"use client";Fl();Jn=Ke(ct())});var Yk=Ke(Lg());var ee=Ke(xi());var Nc=4096;function bn(){let e="0x"+Nc.toString(16).toUpperCase();return Nc+=4,e}function _0(e){if(!e||e.startsWith("//")||e.startsWith("#")||e.startsWith("/*")||e.startsWith("*")||e==="{"||e==="}"||e==="};"||e===")"||e==="(")return!0;let t=["using ","return","class ","struct ","public","private","protected","for","while","if","else","switch","do","cout","cin","std::","srand","rand","printf","scanf","break","continue","template","typedef","namespace","void ","bool ","const "];for(let i of t)if(e.startsWith(i))return!0;return!!(/\{\s*$/.test(e)||/^[A-Za-z_][\w:.]*\s*\(.*\)\s*;?\s*$/.test(e)&&!e.includes("=")&&!e.includes("new "))}function Y0(e){let t="",i=0,n=e.length;for(;i<n;)if(e[i]==="/"&&e[i+1]==="/")for(;i<n&&e[i]!==`
`;)i++;else if(e[i]==="/"&&e[i+1]==="*"){for(i+=2;i<n&&!(e[i]==="*"&&e[i+1]==="/");)e[i]===`
`&&(t+=`
`),i++;i+=2}else t+=e[i],i++;return t}function U0(e){let t={},i=e.split(""),n=/struct\s+([A-Za-z_]\w*)\s*\{/g,a;for(;(a=n.exec(e))!==null;){let l=a[1]??"",r=n.lastIndex,u=1,s=r,o="";for(;s<e.length&&u>0;){let g=e[s]??"";if(g==="{")u++;else if(g==="}"&&(u--,u===0))break;o+=g,s++}let d=[];for(let g of o.split(/[\n;]/)){let k=g.trim();if(!k||k.includes("("))continue;let b=k.match(/^([A-Za-z_][\w:]*)\s*(\*?)\s*([A-Za-z_]\w*)$/);if(b){let w=b[1]??"",R=(b[2]??"")==="*",m=b[3]??"";d.push({name:m,isPointer:R,value:R?"":"?",pointsTo:null,structType:R?w:void 0})}}l&&(t[l]=d);let y=s;for(let g=a.index;g<=y&&g<i.length;g++)i[g]!==`
`&&(i[g]=" ")}return{schema:t,cleaned:i.join("")}}function H0(e){let t=e.split(""),i=/class\s+[A-Za-z_]\w*/g,n;for(;(n=i.exec(e))!==null;){let u=i.lastIndex;for(;u<e.length&&e[u]!=="{"&&e[u]!==";";)u++;if(e[u]!=="{")continue;let s=1,o=u+1;for(;o<e.length&&s>0;)e[o]==="{"?s++:e[o]==="}"&&s--,o++;for(let d=n.index;d<o&&d<t.length;d++)t[d]!==`
`&&(t[d]=" ")}let a=t.join(""),l=/\b(?:void|int|char|float|double|bool|long|short|auto|[A-Za-z_]\w*)\s*\**\s+([A-Za-z_]\w*)\s*\([^;{}]*\)\s*\{/g,r;for(;(r=l.exec(a))!==null;){let u=r[1]??"";if(u==="main"||u==="if"||u==="while"||u==="for"||u==="switch")continue;let s=l.lastIndex-1,o=1,d=s+1;for(;d<a.length&&o>0;)a[d]==="{"?o++:a[d]==="}"&&o--,d++;for(let y=r.index;y<d&&y<t.length;y++)t[y]!==`
`&&(t[y]=" ")}return t.join("")}function Og(e){Nc=4096;let t=[],i=[],n=[],a=Y0(e??""),l=H0(a),{schema:r,cleaned:u}=U0(l),s=u.split(`
`),o={},d=0,y=0,g=220,k=160,b=80,w=80,R=3;function m(){let T={x:b+d*g,y:w+y*k};return d++,d>=R&&(d=0,y++),T}let c=0;function f(){let T={x:60+c%4*300,y:120+Math.floor(c/4)*240};return c++,T}function h(T,D){for(let z=i.length-1;z>=0;z--){let O=i[z];O&&O.sourceId===T&&(D===void 0||O.sourceField===D)&&i.splice(z,1)}}for(let T=0;T<s.length;T++){let D=(s[T]??"").trim();if(_0(D))continue;let z=D.match(/^(?:delete(?:\s*\[\s*\])?\s+([A-Za-z_]\w*)|free\s*\(\s*([A-Za-z_]\w*)\s*\))\s*;\s*$/);if(z){let H=(z[1]??z[2]??"").trim(),A=o[H];if(A){let C=A.id;delete o[H];let B=t.findIndex(F=>F.id===C);B!==-1&&t.splice(B,1);for(let F=i.length-1;F>=0;F--){let oe=i[F];oe&&(oe.sourceId===C||oe.targetId===C)&&i.splice(F,1)}for(let F of t)if(F.pointsTo===C&&(F.pointsTo=null,F.value="NULL",F.isNull=!0),F.fields)for(let oe of F.fields)oe.pointsTo===C&&(oe.pointsTo=null,oe.value="")}continue}let O=D.match(/^([A-Za-z_]\w*)\s*\*?\s*([A-Za-z_]\w*)\s*=\s*new\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*;\s*$/),x=D.match(/^([A-Za-z_]\w*)\s*\*\s*([A-Za-z_]\w*)\s*=\s*(NULL|nullptr|0)\s*;\s*$/),N=D.match(/^([A-Za-z_]\w*)\s*->\s*([A-Za-z_]\w*)\s*=\s*(NULL|nullptr|0)\s*;\s*$/),U=D.match(/^([A-Za-z_]\w*)\s*->\s*([A-Za-z_]\w*)\s*=\s*([A-Za-z_]\w*)\s*;\s*$/),Y=D.match(/^([A-Za-z_]\w*)\s*->\s*([A-Za-z_]\w*)\s*=\s*(.+?)\s*;\s*$/),V=D.match(/^([A-Za-z_]\w*)\s*=\s*([A-Za-z_]\w*)\s*;\s*$/),$=D.match(/^(int|float|double|char|long|short|unsigned)\s+([a-zA-Z_]\w*)\s*=\s*(.+?)\s*;\s*$/),re=D.match(/^(int|float|double|char|long|short)\s+\*([a-zA-Z_]\w*)\s*=\s*&([a-zA-Z_]\w*)\s*;\s*$/),ge=D.match(/^(int|float|double|char|long|short)\s+\*([a-zA-Z_]\w*)\s*=\s*(NULL|nullptr|0)\s*;\s*$/),Se=D.match(/^(int|float|double|char|long|short)\s+\*\*([a-zA-Z_]\w*)\s*=\s*&([a-zA-Z_]\w*)\s*;\s*$/),Xe=D.match(/^\*([a-zA-Z_]\w*)\s*=\s*(.+?)\s*;\s*$/),Fe=D.match(/^([a-zA-Z_]\w*)\s*=\s*&([a-zA-Z_]\w*)\s*;\s*$/),He=D.match(/^(int|float|double|char|long|short)\s+([a-zA-Z_]\w*)\s*;\s*$/),nt=D.match(/^(int|float|double|char|long|short)\s+\*([a-zA-Z_]\w*)\s*;\s*$/);if(O&&r[O[3]??""]){let H=O[2]??"",A=O[3]??"",C=(O[4]??"").trim(),B=C?C.split(",").map(at=>at.trim()):[],oe=(r[A]??[]).map(at=>({...at,value:at.isPointer?"":"?",pointsTo:null})),j=0;for(let at of oe)!at.isPointer&&j<B.length&&(at.value=B[j]??"?",j++);let ze=bn(),he={id:`node_${H}`,name:H,type:"struct_node",dataType:`${A}*`,structType:A,value:"",address:ze,pointsTo:null,fields:oe,position:f()};t.push(he),o[H]=he;continue}if(x&&r[x[1]??""]){let H=x[1]??"",A=x[2]??"",B=(r[H]??[]).map(j=>({...j,value:j.isPointer?"":"?",pointsTo:null})),F=bn(),oe={id:`node_${A}`,name:A,type:"struct_node",dataType:`${H}*`,structType:H,value:"NULL",address:F,pointsTo:null,fields:B,isNull:!0,position:f()};t.push(oe),o[A]=oe;continue}if(N){let H=N[1]??"",A=N[2]??"",C=o[H];if(!C||!C.fields){n.push({line:T+1,message:`'${H}' tan\u0131ml\u0131 bir d\xFC\u011F\xFCm de\u011Fil`,code:D});continue}let B=C.fields.find(F=>F.name===A);B&&(B.pointsTo=null,B.value="",h(C.id,A));continue}if(U){let H=U[1]??"",A=U[2]??"",C=U[3]??"",B=o[H];if(!B||!B.fields){n.push({line:T+1,message:`'${H}' tan\u0131ml\u0131 bir d\xFC\u011F\xFCm de\u011Fil`,code:D});continue}let F=B.fields.find(j=>j.name===A);if(!F){n.push({line:T+1,message:`'${H}' d\xFC\u011F\xFCm\xFCnde '${A}' alan\u0131 yok`,code:D});continue}let oe=o[C];if(F.isPointer){if(!oe){n.push({line:T+1,message:`'${C}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}F.pointsTo=oe.id,h(B.id,A),i.push({id:`edge_${H}_${A}_${C}`,sourceId:B.id,targetId:oe.id,label:A,sourceField:A,selfLoop:oe.id===B.id})}else F.value=C;continue}if(Y){let H=Y[1]??"",A=Y[2]??"",C=(Y[3]??"").trim(),B=o[H];if(!B||!B.fields){n.push({line:T+1,message:`'${H}' tan\u0131ml\u0131 bir d\xFC\u011F\xFCm de\u011Fil`,code:D});continue}let F=B.fields.find(oe=>oe.name===A);F&&!F.isPointer&&(F.value=C);continue}if(Se){let[,H,A,C]=Se;if(!H||!A||!C)continue;let B=o[C];if(!B){n.push({line:T+1,message:`'${C}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}let F=bn(),oe={id:`node_${A}`,name:`**${A}`,type:"double_pointer",dataType:`${H}**`,value:B.address,address:F,pointsTo:B.id,position:m()};t.push(oe),o[A]=oe,i.push({id:`edge_${A}_${C}`,sourceId:oe.id,targetId:B.id});continue}if(ge){let[,H,A]=ge;if(!H||!A)continue;let C=bn(),B={id:`node_${A}`,name:`*${A}`,type:"pointer",dataType:`${H}*`,value:"NULL",address:C,pointsTo:null,position:m()};t.push(B),o[A]=B;continue}if(re){let[,H,A,C]=re;if(!H||!A||!C)continue;let B=o[C];if(!B){n.push({line:T+1,message:`'${C}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}let F=bn(),oe={id:`node_${A}`,name:`*${A}`,type:"pointer",dataType:`${H}*`,value:B.address,address:F,pointsTo:B.id,position:m()};t.push(oe),o[A]=oe,i.push({id:`edge_${A}_${C}`,sourceId:oe.id,targetId:B.id});continue}if($){let[,H,A,C]=$;if(!H||!A||C&&(C.includes("(")||/\bnew\b/.test(C)))continue;let B=bn(),F={id:`node_${A}`,name:A,type:"variable",dataType:H,value:C??"0",address:B,pointsTo:null,position:m()};t.push(F),o[A]=F;continue}if(He){let[,H,A]=He;if(!H||!A)continue;let C=bn(),B={id:`node_${A}`,name:A,type:"variable",dataType:H,value:"?",address:C,pointsTo:null,position:m()};t.push(B),o[A]=B;continue}if(nt){let[,H,A]=nt;if(!H||!A)continue;let C=bn(),B={id:`node_${A}`,name:`*${A}`,type:"pointer",dataType:`${H}*`,value:"?",address:C,pointsTo:null,position:m()};t.push(B),o[A]=B;continue}if(Xe){let[,H,A]=Xe;if(!H||!A)continue;let C=o[H];if(!C){n.push({line:T+1,message:`'${H}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}if(!C.pointsTo){n.push({line:T+1,message:`'${H}' hi\xE7bir yere i\u015Faret etmiyor`,code:D});continue}let B=t.find(F=>F.id===C.pointsTo);B&&(B.value=A.trim());continue}if(Fe){let[,H,A]=Fe;if(!H||!A)continue;let C=o[H];if(!C){n.push({line:T+1,message:`'${H}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}let B=o[A];if(!B){n.push({line:T+1,message:`'${A}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}h(C.id),C.pointsTo=B.id,C.value=B.address,i.push({id:`edge_${H}_${A}`,sourceId:C.id,targetId:B.id});continue}if(V){let H=V[1]??"",A=V[2]??"",C=o[H],B=o[A];if(C&&B&&C.type==="struct_node"){h(C.id,"__self"),C.pointsTo=B.id,i.push({id:`edge_${H}_head_${A}`,sourceId:C.id,targetId:B.id,label:"=",sourceField:"__self",selfLoop:B.id===C.id});continue}continue}}return{nodes:t,edges:i,errors:n}}function Mc(e,t){let i=[],n=new Set;for(let a of e??[])if(a?.type==="variable"){let l=a?.dataType??"int";i.push(`${l} ${a?.name??"x"} = ${a?.value??"0"};`),n.add(a?.id??"")}for(let a of e??[])if(a?.type==="pointer"&&!n.has(a?.id??"")){let l=(a?.dataType??"int*").replace("*",""),r=(a?.name??"*p").replace("*","");if(a?.value==="NULL"||!a?.pointsTo)i.push(`${l} *${r} = NULL;`);else{let u=(e??[]).find(s=>s?.id===a?.pointsTo);if(u){let s=(u?.name??"").replace(/^\*+/,"");i.push(`${l} *${r} = &${s};`)}}n.add(a?.id??"")}for(let a of e??[])if(a?.type==="double_pointer"&&!n.has(a?.id??"")){let l=(a?.dataType??"int**").replace("**",""),r=(a?.name??"**pp").replace(/^\*+/,""),u=(e??[]).find(s=>s?.id===a?.pointsTo);if(u){let s=(u?.name??"").replace(/^\*+/,"");i.push(`${l} **${r} = &${s};`)}n.add(a?.id??"")}return i.join(`
`)}function K0(e){let t="",i=0,n=e.length;for(;i<n;){let a=e[i],l=e[i+1];if(a==="/"&&l==="/")for(;i<n&&e[i]!==`
`;)t+=" ",i++;else if(a==="/"&&l==="*"){for(t+="  ",i+=2;i<n&&!(e[i]==="*"&&e[i+1]==="/");)t+=e[i]===`
`?`
`:" ",i++;i<n&&(t+="  ",i+=2)}else if(a==='"'||a==="'"){let r=a;for(t+=" ",i++;i<n&&e[i]!==r&&e[i]!==`
`;){if(e[i]==="\\"&&i+1<n){t+="  ",i+=2;continue}t+=" ",i++}i<n&&e[i]===r&&(t+=" ",i++)}else t+=a,i++}return t}function Cg(e){let t=[];return K0(e).split(`
`).forEach((n,a)=>{let l=a+1;if(/^\s*#/.test(n))return;let r=n.replace(/\bdelete\s*\[\s*\]/g,"         "),u=o=>t.push({line:l,message:o}),s=r.match(/\b(vector|list|stack|queue|deque|map|set|unordered_map|priority_queue|array)\s*</);s&&u(`STL konteyneri '${s[1]}' desteklenmiyor. Veri yap\u0131s\u0131n\u0131 struct/class ve pointer ile kurun.`),(/\bcin\s*>>/.test(r)||/\bgetline\s*\(/.test(r))&&u("'cin' (klavye girdisi) desteklenmiyor. De\u011Ferleri koda yaz\u0131n (\xF6r. int n = 5;)."),/\boperator\s*[^\s\w(]/.test(r)&&u("Operat\xF6r a\u015F\u0131r\u0131 y\xFCkleme ('operator<<', 'operator>' ...) desteklenmiyor. Ayn\u0131 i\u015Fi normal bir fonksiyonla yaz\u0131n."),/\bswitch\s*\(/.test(r)&&u("'switch' desteklenmiyor. if / else if kullan\u0131n."),/\bgoto\b/.test(r)&&u("'goto' desteklenmiyor."),/\b(class|struct)\s+\w+\s*:\s*(public|private|protected)\b/.test(r)&&u("Kal\u0131t\u0131m (inheritance) hen\xFCz desteklenmiyor. Her s\u0131n\u0131f\u0131 ba\u011F\u0131ms\u0131z yaz\u0131n.")}),t}function j0(e){let t=[],i=0,n=1,a=["->","==","!=","<=",">=","&&","||","++","--","<<",">>","::","+=","-=","*=","/=","%="];for(;i<e.length;){let l=e[i];if(l===`
`){n++,i++;continue}if(l===" "||l==="	"||l==="\r"){i++;continue}if(l==="/"&&e[i+1]==="/"){for(;i<e.length&&e[i]!==`
`;)i++;continue}if(l==="/"&&e[i+1]==="*"){for(i+=2;i<e.length&&!(e[i]==="*"&&e[i+1]==="/");)e[i]===`
`&&n++,i++;i+=2;continue}if(l==="#"){for(;i<e.length&&e[i]!==`
`;)i++;continue}if(l==='"'){let u="";for(i++;i<e.length&&e[i]!=='"';)e[i]==="\\"?(u+=e[i+1]==="n"?`
`:e[i+1]==="t"?"	":e[i+1],i+=2):(u+=e[i],i++);i++,t.push({type:"str",value:u,line:n});continue}if(l==="'"){let u="";for(i++;i<e.length&&e[i]!=="'";)e[i]==="\\"&&i+1<e.length?(u+={n:`
`,t:"	",0:"\0","\\":"\\","'":"'"}[e[i+1]]??e[i+1],i+=2):(u+=e[i],i++);i++,t.push({type:"num",value:String(u.charCodeAt(0)||0),line:n,chr:!0});continue}if(/[0-9]/.test(l)){let u="";for(;i<e.length&&/[0-9.]/.test(e[i]);)u+=e[i],i++;let s=u.includes(".");for(;i<e.length&&/[fFlLuU]/.test(e[i]);)i++;t.push({type:"num",value:u,line:n,flt:s});continue}if(/[A-Za-z_]/.test(l)){let u="";for(;i<e.length&&/[A-Za-z0-9_]/.test(e[i]);)u+=e[i],i++;t.push({type:"id",value:u,line:n});continue}let r=!1;for(let u of a)if(e.startsWith(u,i)){t.push({type:"op",value:u,line:n}),i+=u.length,r=!0;break}r||(t.push({type:"op",value:l,line:n}),i++)}return t.push({type:"op",value:"<EOF>",line:n}),t}var V0=new Set(["int","char","float","double","bool","void","long","short","unsigned","size_t","auto","string"]);function q0(e){let t=new Set,i=[];for(let a=0;a<e.length;a++){let l=e[a];if(l.type==="id"&&l.value==="template"&&e[a+1]?.value==="<"){let r=a+2;for(;r<e.length&&e[r].value!==">";)e[r].type==="id"&&e[r-1]&&(e[r-1].value==="typename"||e[r-1].value==="class")&&t.add(e[r].value),r++;a=r;continue}i.push(l)}let n=[];for(let a=0;a<i.length;a++){let l=i[a];if(l.type==="id"&&t.has(l.value)){n.push({...l,value:"int"});continue}if(l.type==="op"&&l.value==="<"&&n.length&&n[n.length-1].type==="id"){let r=i[a+1],u=i[a+2],s=i[a+3],o=d=>!!d&&d.type==="id"&&/^(int|char|float|double|bool|long|string|[A-Z]\w*)$/.test(d.value);if(o(r)&&u?.value===">"){a+=2;continue}if(o(r)&&u?.value==="*"&&s?.value===">"){a+=3;continue}}n.push(l)}return n}var wc=class{constructor(t){this.p=0;this.typeNames=new Set(V0);this.classes={};this.funcs={};this.globals=[];this.toks=q0(t),t=this.toks;for(let i=0;i<t.length-1;i++)t[i].type==="id"&&(t[i].value==="class"||t[i].value==="struct")&&t[i+1].type==="id"&&this.typeNames.add(t[i+1].value)}peek(t=0){return this.toks[Math.min(this.p+t,this.toks.length-1)]}nx(){return this.toks[this.p++]}is(t){let i=this.peek();return i.value!==t?!1:/^[A-Za-z_]/.test(t)?i.type==="id":i.type==="op"}isId(){return this.peek().type==="id"}eat(t){if(!this.is(t))throw{line:this.peek().line,message:`'${t}' bekleniyordu, '${this.peek().value}' bulundu`};return this.nx()}atEnd(){return this.peek().value==="<EOF>"}isType(t){return this.typeNames.has(t)}parseProgram(){for(;!this.atEnd();)this.parseTopLevel();return{classes:this.classes,funcs:this.funcs,globals:this.globals}}parseTopLevel(){let t=this.peek();if(t.value===";"){this.nx();return}if(t.value==="using"||t.value==="typedef"||t.value==="extern"){for(;!this.is(";")&&!this.atEnd();)this.nx();this.is(";")&&this.nx();return}if(t.value==="class"||t.value==="struct"){this.parseClass();return}this.parseFuncOrGlobal()}parseClass(){this.nx();let t=this.nx().value;this.typeNames.add(t),this.classes[t]||(this.classes[t]={name:t,fields:[],methods:{}});let i=this.classes[t];if(this.is(":"))for(;!this.is("{")&&!this.atEnd();)this.nx();for(this.eat("{");!this.is("}")&&!this.atEnd();){if(this.is("public")||this.is("private")||this.is("protected")){this.nx(),this.is(":")&&this.nx();continue}if(this.is(";")){this.nx();continue}if(this.is("~")){this.nx();let n=this.nx().value,a=this.parseFuncRest("~"+n,"void",!1);i.methods["~"+n]=a;continue}this.parseMember(i)}this.eat("}"),this.is(";")&&this.nx()}parseTypeSpec(){for(;this.is("const")||this.is("unsigned")||this.is("signed")||this.is("static")||this.is("virtual")||this.is("inline")||this.is("friend");)this.nx();this.is("std")&&this.peek(1).value==="::"&&(this.nx(),this.nx());let t=this.nx().value;for(;(t==="long"||t==="short")&&(this.is("long")||this.is("int")||this.is("double"));)this.nx();(t==="long"||t==="short")&&(t="int");let i=!1,n=!1;for(;this.is("*")||this.is("const");)this.is("*")&&(i=!0),this.nx();return this.is("&")&&(this.nx(),n=!0),{type:t,isPointer:i,isRef:n}}parseMember(t){let i=this.p,n=this.parseTypeSpec();if(n.type===t.name&&this.is("(")){let l=this.parseFuncRest(t.name,"void",!1);t.methods[t.name]=l;return}let a=this.nx().value;if(this.is("(")){let l=this.parseFuncRest(a,n.type,n.isPointer);t.methods[a]=l}else{let l=()=>{if(this.is("[")){this.nx();let u=this.parseExpr();return this.eat("]"),u}},r=(u,s)=>{let o=l();t.fields.push({name:u,isPointer:s||!!o,type:n.type,arr:o,elemPtr:s})};for(r(a,n.isPointer);this.is(",");){this.nx();let u=!1;for(;this.is("*");)u=!0,this.nx();let s=this.nx().value;r(s,u)}if(this.is("="))for(;!this.is(";")&&!this.atEnd();)this.nx();this.eat(";")}}parseFuncRest(t,i,n){this.eat("(");let a=[];for(;!this.is(")")&&!this.atEnd();){let u=this.parseTypeSpec(),s="";this.isId()&&(s=this.nx().value);let o=u.isPointer;for(;this.is("[");){for(this.nx();!this.is("]")&&!this.atEnd();)this.nx();this.eat("]"),o=!0}this.is("=")&&(this.nx(),this.parseAssign()),a.push({name:s,isPointer:o,type:u.type,isRef:u.isRef}),this.is(",")&&this.nx()}this.eat(")");let l;for(;this.is("const")||this.is(":");)if(this.is("const")&&this.nx(),this.is(":"))for(this.nx(),l=[];!this.is("{")&&!this.is(";")&&!this.atEnd();){let u=this.nx().value,s=[];if(this.is("(")){for(this.nx();!this.is(")")&&!this.atEnd();)s.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")")}l.push({name:u,args:s}),this.is(",")&&this.nx()}let r=null;return this.is("{")?r=this.parseBlock():this.is(";")&&this.nx(),{name:t,params:a,body:r,retType:i,inits:l}}parseFuncOrGlobal(){let t=this.parseTypeSpec();if(this.is("::")){this.nx();let a=t.type;if(this.classes[a]||(this.classes[a]={name:a,fields:[],methods:{}}),this.is("~")){this.nx();let r=this.nx().value;this.classes[a].methods["~"+r]=this.parseFuncRest("~"+r,"void",!1);return}let l=this.nx().value;this.classes[a].methods[l]=this.parseFuncRest(l,"void",!1);return}let i=this.nx().value,n=null;if(this.is("::")&&(this.nx(),n=i,i=this.nx().value),i==="~"){i=this.nx().value;let a=this.parseFuncRest("~"+i,"void",!1);n&&this.classes[n]&&(this.classes[n].methods["~"+i]=a);return}if(this.is("(")){let a=this.parseFuncRest(i,t.type,t.isPointer);n?(this.classes[n]||(this.classes[n]={name:n,fields:[],methods:{}}),this.classes[n].methods[i]=a):this.funcs[i]=a}else{let a,l;if(this.is("[")){this.nx();let r=null;this.is("]")||(r=this.parseExpr()),this.eat("]"),a={size:r}}if(this.is("="))if(this.nx(),this.is("{"))l=this.parseInitList();else{let r=this.parseAssign();for(this.globals.push({name:i,init:r,isPointer:t.isPointer,type:t.type,arr:a,initList:l});!this.is(";")&&!this.atEnd();)this.nx();this.is(";")&&this.nx();return}for(this.globals.push({name:i,init:null,isPointer:t.isPointer,type:t.type,arr:a,initList:l});!this.is(";")&&!this.atEnd();)this.nx();this.is(";")&&this.nx()}}parseBlock(){let t=this.peek().line;this.eat("{");let i=[];for(;!this.is("}")&&!this.atEnd();)i.push(this.parseStatement());return this.eat("}"),{t:"block",stmts:i,line:t}}looksLikeDecl(){let t=this.peek();if(t.type!=="id"||!this.isType(t.value))return!1;let i=1;for(;this.peek(i).value==="*"||this.peek(i).value==="&";)i++;return this.peek(i).type==="id"}parseStatement(){let t=this.peek(),i=t.line;if(t.value===";")return this.nx(),{t:"empty",line:i};if(t.value==="{")return this.parseBlock();if(t.value==="if")return this.parseIf();if(t.value==="while")return this.parseWhile();if(t.value==="for")return this.parseFor();if(t.value==="do")return this.parseDoWhile();if(t.value==="return"){this.nx();let a=null;return this.is(";")||(a=this.parseExpr()),this.is(";")&&this.nx(),{t:"return",e:a,line:i}}if(t.value==="break")return this.nx(),this.is(";")&&this.nx(),{t:"break",line:i};if(t.value==="continue")return this.nx(),this.is(";")&&this.nx(),{t:"continue",line:i};if(t.value==="delete"){this.nx();let a=!1;this.is("[")&&(this.nx(),this.eat("]"),a=!0);let l=this.parseExpr();return this.is(";")&&this.nx(),{t:"delete",e:l,line:i,arr:a}}if(t.value==="cout")return this.parseCout();if(t.value==="throw"){this.nx();let a=null;return this.is(";")||(a=this.parseExpr()),this.is(";")&&this.nx(),{t:"throw",e:a,line:i}}if(t.value==="try"){this.nx();let a=this.parseBlock(),l=[];for(;this.is("catch");){this.nx(),this.eat("(");let r="";for(;!this.is(")")&&!this.atEnd();){let u=this.nx();u.type==="id"&&this.is(")")&&(r=u.value)}this.eat(")"),l.push({name:r==="exception"||r==="int"||r==="string"||r==="out_of_range"?"":r,body:this.parseBlock()})}return{t:"try",body:a,catches:l,line:i}}if(this.looksLikeDecl())return this.parseVarDecl();let n=this.parseExpr();return this.is(";")&&this.nx(),{t:"exprstmt",e:n,line:i}}parseVarDecl(){let t=this.peek().line,i=this.parseTypeSpec(),n=[];for(;;){let a=i.isPointer;for(;this.is("*");)a=!0,this.nx();let l=this.nx().value,r=null,u=null,s=null,o=null;if(this.is("[")){this.nx();let d=null;this.is("]")||(d=this.parseExpr()),this.eat("]"),s={size:d}}if(this.is("="))this.nx(),this.is("{")?o=this.parseInitList():r=this.parseAssign();else if(this.is("(")){for(this.nx(),u=[];!this.is(")")&&!this.atEnd();)u.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")")}if(n.push({name:l,isPointer:a,init:r,ctorArgs:u,arr:s,initList:o,isRef:i.isRef}),this.is(",")){this.nx();continue}break}return this.is(";")&&this.nx(),{t:"vardecl",varType:i.type,decls:n,line:t}}parseInitList(){this.eat("{");let t=[];for(;!this.is("}")&&!this.atEnd();)t.push(this.parseAssign()),this.is(",")&&this.nx();return this.eat("}"),t}parseIf(){let t=this.peek().line;this.nx(),this.eat("(");let i=this.parseExpr();this.eat(")");let n=this.parseStatement(),a=null;return this.is("else")&&(this.nx(),a=this.parseStatement()),{t:"if",cond:i,then:n,els:a,line:t}}parseWhile(){let t=this.peek().line;this.nx(),this.eat("(");let i=this.parseExpr();this.eat(")");let n=this.parseStatement();return{t:"while",cond:i,body:n,line:t}}parseDoWhile(){let t=this.peek().line;this.nx();let i=this.parseStatement();this.eat("while"),this.eat("(");let n=this.parseExpr();return this.eat(")"),this.is(";")&&this.nx(),{t:"dowhile",body:i,cond:n,line:t}}parseFor(){let t=this.peek().line;this.nx(),this.eat("(");let i=null;this.is(";")||(this.looksLikeDecl()?i=this.parseVarDeclNoSemi():i={t:"exprstmt",e:this.parseExpr(),line:t}),this.eat(";");let n=null;this.is(";")||(n=this.parseExpr()),this.eat(";");let a=null;this.is(")")||(a=this.parseExpr()),this.eat(")");let l=this.parseStatement();return{t:"for",init:i,cond:n,update:a,body:l,line:t}}parseVarDeclNoSemi(){let t=this.peek().line,i=this.parseTypeSpec(),n=i.isPointer;for(;this.is("*");)n=!0,this.nx();let a=this.nx().value,l=null;return this.is("=")&&(this.nx(),l=this.parseAssign()),{t:"vardecl",varType:i.type,decls:[{name:a,isPointer:n,init:l,ctorArgs:null}],line:t}}parseCout(){let t=this.peek().line;this.nx();let i=[];for(;this.is("<<");)this.nx(),this.is("endl")?(this.nx(),i.push({t:"endl"})):i.push(this.parseAssign());return this.is(";")&&this.nx(),{t:"cout",parts:i,line:t}}parseExpr(){return this.parseAssign()}parseTernary(){let t=this.parseLogicOr();if(this.is("?")){this.nx();let i=this.parseAssign();this.eat(":");let n=this.parseAssign();return{t:"cond",c:t,a:i,b:n}}return t}parseAssign(){let t=this.parseTernary();if(["=","+=","-=","*=","/=","%="].includes(this.peek().value)){let i=this.nx().value,n=this.parseAssign();return{t:"assign",op:i,target:t,value:n}}return t}parseLogicOr(){let t=this.parseLogicAnd();for(;this.is("||");){this.nx();let i=this.parseLogicAnd();t={t:"bin",op:"||",l:t,r:i}}return t}parseLogicAnd(){let t=this.parseEquality();for(;this.is("&&");){this.nx();let i=this.parseEquality();t={t:"bin",op:"&&",l:t,r:i}}return t}parseEquality(){let t=this.parseRel();for(;this.is("==")||this.is("!=");){let i=this.nx().value,n=this.parseRel();t={t:"bin",op:i,l:t,r:n}}return t}parseRel(){let t=this.parseAdd();for(;this.is("<")||this.is(">")||this.is("<=")||this.is(">=");){let i=this.nx().value,n=this.parseAdd();t={t:"bin",op:i,l:t,r:n}}return t}parseAdd(){let t=this.parseMul();for(;this.is("+")||this.is("-");){let i=this.nx().value,n=this.parseMul();t={t:"bin",op:i,l:t,r:n}}return t}parseMul(){let t=this.parseUnary();for(;this.is("*")||this.is("/")||this.is("%");){let i=this.nx().value,n=this.parseUnary();t={t:"bin",op:i,l:t,r:n}}return t}parseUnary(){if(this.is("!")||this.is("-")||this.is("*")||this.is("&")){let t=this.nx().value,i=this.parseUnary();return{t:"unary",op:t,e:i,prefix:!0}}if(this.is("++")||this.is("--")){let t=this.nx().value,i=this.parseUnary();return{t:"incdec",op:t,e:i,prefix:!0}}return this.parsePostfix()}parsePostfix(){let t=this.parsePrimary();for(;;)if(this.is("->")||this.is(".")){let i=this.nx().value==="->",n=this.nx().value;t={t:"member",obj:t,arrow:i,name:n}}else if(this.is("(")){this.nx();let i=[];for(;!this.is(")")&&!this.atEnd();)i.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")"),t={t:"call",callee:t,args:i}}else if(this.is("[")){this.nx();let i=this.parseExpr();this.eat("]"),t={t:"index",obj:t,idx:i}}else if(this.is("++")||this.is("--"))t={t:"incdec",op:this.nx().value,e:t,prefix:!1};else break;return t}parsePrimary(){let t=this.peek();if(t.value==="("&&this.peek(1).type==="id"&&["int","char","double","float","bool","long"].includes(this.peek(1).value)&&this.peek(2).value===")"){this.nx();let i=this.nx().value;this.nx();let n=this.parseUnary();return{t:"cast",type:i,e:n}}if(t.value==="("){this.nx();let i=this.parseExpr();return this.eat(")"),i}if(t.type==="num")return this.nx(),{t:"num",v:parseFloat(t.value),c:!!t.chr,d:!!t.flt};if(t.type==="str")return this.nx(),{t:"str",v:t.value};if(t.value==="new"){for(this.nx();this.is("const")||this.is("unsigned");)this.nx();let i=this.nx().value,n=!1;for(;this.is("*");)this.nx(),n=!0;if(this.is("[")){this.nx();let l=null;this.is("]")||(l=this.parseExpr()),this.eat("]");let r=null;return this.is("{")&&(r=this.parseInitList()),{t:"newarr",typeName:i,size:l,initList:r,elemPtr:n}}let a=[];if(this.is("(")){for(this.nx();!this.is(")")&&!this.atEnd();)a.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")")}return{t:"new",typeName:i,args:a}}if(t.value==="nullptr"||t.value==="NULL")return this.nx(),{t:"null"};if(t.value==="true")return this.nx(),{t:"num",v:1};if(t.value==="false")return this.nx(),{t:"num",v:0};if(t.value==="this")return this.nx(),{t:"this"};if(t.type==="id")return this.nx(),t.value==="std"&&this.is("::")?(this.nx(),{t:"id",name:this.nx().value}):{t:"id",name:t.value};throw{line:t.line,message:`beklenmeyen ifade: '${t.value}'`}}},q=(e,t,i)=>t||i?{k:"int",v:e,...t?{c:!0}:{},...i?{d:!0}:{}}:{k:"int",v:e},Xn={k:"ptr",target:null};function gi(e){return e.k==="int"?e.v!==0:e.k==="str"?e.v.length>0:e.k==="ptr"?e.target!==null:e.k==="obj"}function Be(e){return e.k==="int"?e.v:e.k==="ptr"?e.target===null?0:e.target:0}var Ql=class{constructor(t){this.val=t}},Jl=class{constructor(t,i){this.val=t,this.line=i}},Va=class{},qa=class{},G0=1500,Lc=class{constructor(t,i,n=[]){this.heap={};this.globalScope={};this.objCounter=0;this.slotCount=0;this.scopeCounter=0;this.steps=[];this.output="";this.lastLine=1;this.curStmtLine=1;this.stack=[];this.globalDecls=[];this.classes=t,this.funcs=i,this.globalDecls=n}get frame(){return this.stack[this.stack.length-1]}newObj(t,i,n){let a=++this.objCounter,l="0x"+(4096+a*32).toString(16).toUpperCase(),r={id:a,typeName:t,fields:{},rendered:i,address:l,order:a,onHeap:n};i&&(r.slot=this.slotCount++);let u=this.classes[t];if(this.heap[a]=r,u)for(let s of u.fields)if(s.arr){let o=Be(this.evalExpr(s.arr)),d=this.newArrObj(s.type,o,!!s.elemPtr,n);r.fields[s.name]={k:"ptr",target:d.id},(r.owned??=[]).push(d.id)}else r.fields[s.name]=s.isPointer?{k:"ptr",target:null}:this.coerceType(s.type,q(0));return r}newArrObj(t,i,n,a){let l=this.newObj(`${t}${n?"*":""}[${i}]`,!0,a);l.isArr=!0;for(let r=0;r<i;r++)l.fields[String(r)]=n?{k:"ptr",target:null}:q(0);return l}clearRefsToDeletedObj(t){for(let i of Object.values(this.heap))for(let n of Object.keys(i.fields)){let a=i.fields[n];a&&a.k==="ptr"&&a.target===t&&(i.fields[n]=Xn)}for(let i of this.stack)for(let n of i.scopes)for(let a of Object.keys(n)){let l=n[a];l&&l.k==="ptr"&&l.target===t&&(n[a]=Xn)}}pushScope(){this.frame.scopes.push({}),this.frame.scopeIds.push(++this.scopeCounter)}popScope(){this.frame.scopes.pop(),this.frame.scopeIds.pop()}runScopeDestructors(t){if(!t)return;let i=Object.keys(t).reverse();for(let n of i){let a=t[n];if(a&&a.k==="alias"){let l=this.heap[a.box];l&&l.isBox&&l.ownerScope===t&&(delete this.heap[l.id],this.clearRefsToDeletedObj(l.id))}if(a&&a.k==="obj"){let l=this.heap[a.target];l&&l.ownerScope===t&&this.destroyObj(l,this.curStmtLine||this.lastLine,`~${l.typeName}() (${n} kapsam sonu y\u0131k\u0131c\u0131)`)}delete t[n]}}declareVar(t,i){this.frame.scopes[this.frame.scopes.length-1][t]=i}findVarScope(t){let i=this.frame;for(let n=i.scopes.length-1;n>=0;n--)if(t in i.scopes[n])return i.scopes[n];return null}getVar(t){let i=this.findVarScope(t);if(i){let a=i[t];return a.k==="alias"?this.aliasGet(a):a}let n=this.frame;if(n.thisId!==null){let a=this.heap[n.thisId];if(a&&t in a.fields)return a.fields[t]}if(t in this.globalScope){let a=this.globalScope[t];return a.k==="alias"?this.aliasGet(a):a}throw{line:this.curStmtLine,message:`tan\u0131ms\u0131z de\u011Fi\u015Fken: '${t}'`}}setVar(t,i){let n=this.findVarScope(t);if(n){let l=n[t];l.k==="alias"?this.aliasSet(l,i):n[t]=i;return}let a=this.frame;if(a.thisId!==null){let l=this.heap[a.thisId];if(l&&t in l.fields){l.fields[t]=i;return}}if(t in this.globalScope){let l=this.globalScope[t];l.k==="alias"?this.aliasSet(l,i):this.globalScope[t]=i;return}throw{line:0,message:`tan\u0131ms\u0131z de\u011Fi\u015Fken: '${t}'`}}step(t,i){if(this.steps.length>=G0)throw{line:t,message:"Ad\u0131m limiti a\u015F\u0131ld\u0131 \u2014 olas\u0131 sonsuz d\xF6ng\xFC. D\xF6ng\xFC ko\u015Fulunuzu kontrol edin."};this.frame&&(this.frame.hasOwnStepAtEnd=!0);let n=this.snapshot(),a="",l=null,r=this.frame;if(r&&r.thisId!==null&&(l=this.heap[r.thisId]??null),!l)for(let d=this.stack.length-1;d>=0;d--){let y=this.stack[d];for(let g=y.scopes.length-1;g>=0;g--){let k=y.scopes[g];for(let b of Object.keys(k)){let w=k[b];if(w&&w.k==="obj"&&this.heap[w.target]){l=this.heap[w.target];break}}if(l)break}if(l)break}if(l){for(let d of Object.keys(l.fields))if(/say|count|boyut|size|adet/i.test(d)){let y=l.fields[d];y&&y.k==="int"&&(a=`${d} = ${y.v}`)}}let u=[];for(let d=1;d<this.stack.length;d++){let y=this.stack[d].caller;y&&y.line>0&&u.push(y)}let s=Array.from(new Set(u.map(d=>d.line))),o=[];this.stack.forEach(d=>d.scopes.forEach(y=>Object.keys(y).forEach(g=>{let k=y[g];o.push({name:g,fn:d.funcLabel??"main()",type:this.typeOfVal(k),value:this.varDisplay(k)})}))),this.steps.push({line:t,description:i,nodes:n.nodes,edges:n.edges,output:this.output,counter:a,callerLines:s,callStack:u,vars:o}),this.lastLine=t,this.curStmtLine=t}tinfo(t){if(t.k!=="ptr"||t.target===null)return{};let i=this.heap[t.target];if(!i)return{};let n=this.addrStr(t),a;if(i.isBox)a=this.fieldDisplay(i.fields[Object.keys(i.fields)[0]]);else if(i.isArr){let l=i.fields[String(t.off??0)];l&&l.k!=="ptr"&&(a=this.fieldDisplay(l))}else for(let l of Object.keys(i.fields)){let r=i.fields[l];if(r.k!=="ptr"){a=this.fieldDisplay(r);break}}return{addr:n,data:a}}snapshot(){let t=[],i=[],n=Object.values(this.heap).filter(x=>x.rendered&&!x.pending).sort((x,N)=>x.order-N.order),a={};n.forEach(x=>{a[x.id]="obj_"+x.id});let l=300,r=250,u=320,s=70,o=4,d=["sol","izq","left"],y=["sag","der","right"],g=(x,N)=>{for(let U of N){let Y=x.fields[U];if(Y&&Y.k==="ptr"&&Y.target!==null){let V=this.heap[Y.target];if(V&&V.rendered)return V}}return null},k=n.filter(x=>[...d,...y].some(N=>N in x.fields)),b={};if(k.length){let x=new Set;k.forEach(V=>{[g(V,d),g(V,y)].forEach($=>{$&&x.add($.id)})});let N=new Set,U=0,Y=(V,$)=>{if(N.has(V.id))return;N.add(V.id);let re=g(V,d),ge=g(V,y);re&&Y(re,$+1),b[V.id]={x:70+U*250,y:320+$*190},U++,ge&&Y(ge,$+1)};k.filter(V=>!x.has(V.id)).forEach(V=>Y(V,0))}n.forEach((x,N)=>{let U=a[x.id],Y=this.classes[x.typeName],$=(Y?Y.fields.map(Fe=>Fe.name):Object.keys(x.fields)).map(Fe=>{let He=x.fields[Fe];if(He&&He.k==="ptr"){let nt=He.target!==null&&!!a[He.target];return{name:Fe,isPointer:!0,value:"",pointsTo:nt?a[He.target]:null,structType:x.typeName,...nt?{targetAddr:this.tinfo(He).addr,targetData:this.tinfo(He).data}:{}}}return{name:Fe,isPointer:!1,value:He?this.fieldDisplay(He):"0",pointsTo:null}}),re=x.slot??N,ge=re%o,Se=Math.floor(re/o),Xe=b[x.id]??{x:s+ge*l,y:u+Se*r};t.push({id:U,name:x.typeName+" @"+x.address,type:"struct_node",dataType:x.typeName,value:"",address:x.address,pointsTo:null,position:Xe,fields:$,structType:x.typeName,memRegion:x.onHeap?"heap":"stack"})}),n.forEach(x=>{let N=this.classes[x.typeName],U=N?N.fields.filter(Y=>Y.isPointer).map(Y=>Y.name):Object.keys(x.fields);for(let Y of U){let V=x.fields[Y];V&&V.k==="ptr"&&V.target!==null&&a[V.target]&&i.push({id:`e_${x.id}_${Y}`,sourceId:"obj_"+x.id,targetId:a[V.target],label:Y,sourceField:Y,selfLoop:V.target===x.id})}});let w=[],R=this.stack.length-1,m=x=>{let N=this.stack[x]?.funcLabel??"main()",U=0,Y=0;return this.stack.forEach((V,$)=>{(V.funcLabel??"main()")===N&&(Y++,$<=x&&U++)}),{label:N,depth:x,suspended:x<R,line:this.stack[x+1]?.caller?.line,nth:Y>1?U:void 0}},c=new Set;this.stack.forEach((x,N)=>{for(let U=0;U<x.scopes.length;U++){let Y=x.scopes[U];for(let V of Object.keys(Y)){let $=Y[V];if($&&$.k==="ptr"){let re=`ptr_${N}_${U}_${V}`,ge=$.target!==null&&a[$.target]?$.target:null;if(!c.has(re))c.add(re),w.push({id:re,rawName:V,name:V,target:ge,depth:N,isMember:!1,frame:m(N),...this.tinfo($)});else{let Se=w.findIndex(Xe=>Xe.id===re);Se!==-1&&(w[Se]={id:re,rawName:V,name:V,target:ge,depth:N,isMember:!1,frame:m(N),...this.tinfo($)})}}if($&&$.k==="obj"){let re=this.heap[$.target];if(re&&!re.rendered)for(let ge of Object.keys(re.fields)){let Se=re.fields[ge];if(Se&&Se.k==="ptr"){let Xe=`ptr_o${re.id}_${ge}`;if(!c.has(Xe)){c.add(Xe);let Fe=Se.target!==null&&a[Se.target]?Se.target:null;w.push({id:Xe,rawName:ge,name:ge,target:Fe,depth:N,isMember:!0,...this.tinfo(Se)})}}}}}}if(x.thisId!==null){let U=this.heap[x.thisId];if(U&&!U.rendered)for(let Y of Object.keys(U.fields)){let V=U.fields[Y];if(V&&V.k==="ptr"){let $=`ptr_o${U.id}_${Y}`;if(!c.has($)){c.add($);let re=V.target!==null&&a[V.target]?V.target:null;w.push({id:$,rawName:Y,name:Y,target:re,depth:N,isMember:!0,...this.tinfo(V)})}}}}});let f={};w.forEach((x,N)=>{x.isMember||(f[`${x.depth}|${x.rawName}`]=N)});let h=w.filter((x,N)=>x.isMember||f[`${x.depth}|${x.rawName}`]===N),T=190,D=16,z=h.map(x=>{let N=x.target!==null&&!!a[x.target],U=N?t.find(Y=>Y.id===a[x.target]):void 0;return{np:x,has:N,tx:U?U.position.x:1/0}});z.sort((x,N)=>x.has===N.has?x.tx-N.tx:x.has?-1:1);let O=s;return z.forEach(({np:x,has:N,tx:U})=>{let Y=N?Math.max(O,U):O;O=Y+T+D,t.push({id:x.id,name:x.name,type:"pointer",dataType:"ptr",value:N?"PTR":"NULL",address:"",pointsTo:N?a[x.target]:null,position:{x:Y,y:48},isNull:!N,memRegion:"stack",targetAddr:N?x.addr:void 0,targetData:N?x.data:void 0,frame:x.isMember?void 0:x.frame}),N&&i.push({id:`ep_${x.id}`,sourceId:x.id,targetId:a[x.target],label:x.name})}),{nodes:t,edges:i}}rawObj(t){return t.k==="ptr"&&t.target!==null?this.heap[t.target]??null:t.k==="obj"?this.heap[t.target]??null:t.k==="alias"?this.heap[t.box]??null:null}objOf(t){let i=this.rawObj(t);if(i&&i.isArr&&i.elemObjs){let n=t.k==="ptr"?t.off??0:0,a=i.fields[String(n)];return a&&a.k==="ptr"&&a.target!==null?this.heap[a.target]??null:null}return i}promoteVar(t){let i=this.findVarScope(t);if(!i){let r=this.globalScope;if(t in r){let s=r[t];if(s.k==="alias")return s;let o=this.newBox(t,s,void 0);return r[t]={k:"alias",box:o.id,key:t},r[t]}let u=this.frame;if(u.thisId!==null){let s=this.heap[u.thisId];if(s&&t in s.fields)return{k:"alias",box:s.id,key:t}}throw{line:this.curStmtLine,message:`tan\u0131ms\u0131z de\u011Fi\u015Fken: '${t}'`}}let n=i[t];if(n.k==="alias")return n;let l={k:"alias",box:this.newBox(t,n,i).id,key:t};return i[t]=l,l}newBox(t,i,n,a=!1){let l=this.newObj(this.typeOfVal(i)||"int",!0,a);return l.isBox=!0,l.fields[t]=i,l.ownerScope=n,l}aliasOf(t){if(t.t==="id")return this.promoteVar(t.name);if(t.t==="member"){let i=this.objOf(this.evalExpr(t.obj));if(!i)throw{line:this.curStmtLine,message:`NULL pointer \xFCzerinde '${t.name}' adresi al\u0131namaz`};return{k:"alias",box:i.id,key:t.name}}if(t.t==="index"){let i=this.asArrPtr(this.evalExpr(t.obj)),n=i?this.heap[i.target]:null,a=Be(this.evalExpr(t.idx))+(i?.off??0);if(!n||!n.isArr||!(String(a)in n.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${a}`};return{k:"alias",box:n.id,key:String(a)}}if(t.t==="unary"&&t.op==="*"){let i=this.evalExpr(t.e);return this.ptrToAlias(i)}throw{line:this.curStmtLine,message:"Bu ifadenin adresi/referans\u0131 al\u0131nam\u0131yor. Bir de\u011Fi\u015Fken, dizi eleman\u0131 ya da nesne alan\u0131 kullan\u0131n."}}ptrToAlias(t){let i=this.rawObj(t);if(!i)throw{line:this.curStmtLine,message:"NULL pointer g\xF6sterdi\u011Fi de\u011Fere eri\u015Filemez"};if(i.isBox)return{k:"alias",box:i.id,key:Object.keys(i.fields)[0]};if(t.k==="ptr"&&t.key!==void 0)return{k:"alias",box:i.id,key:t.key};if(i.isArr){let n=t.k==="ptr"?t.off??0:0;if(!(String(n)in i.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${n}`};return{k:"alias",box:i.id,key:String(n)}}return{k:"alias",box:i.id,key:""}}aliasGet(t){let i=this.heap[t.box];if(!i)throw{line:this.curStmtLine,message:"Bu de\u011Fi\u015Fken art\u0131k bellekte yok (kapsam\u0131 bitti ya da silindi)"};return t.key===""?{k:"obj",target:i.id}:i.fields[t.key]??q(0)}aliasSet(t,i){let n=this.heap[t.box];if(!n)throw{line:this.curStmtLine,message:"Bu de\u011Fi\u015Fken art\u0131k bellekte yok (kapsam\u0131 bitti ya da silindi)"};if(t.key===""){if(i.k==="obj"){let l=this.heap[i.target];if(l)for(let r of Object.keys(l.fields))n.fields[r]=l.fields[r]}return}let a=n.fields[t.key];n.fields[t.key]=this.coerceLike(a,i)}coerceLike(t,i){return t?t.k==="ptr"&&i.k==="int"?i.v===0?Xn:{k:"ptr",target:i.v}:t.k==="int"&&i.k==="int"?t.c?q(i.v,!0):t.d?q(i.v,!1,!0):i.d||i.c?q(Math.trunc(i.v)):i:i:i}coerceType(t,i,n=!1){return n?i.k==="int"&&i.v===0?Xn:i:i.k!=="int"?i:t==="char"?q(Math.trunc(i.v),!0):t==="float"||t==="double"?q(i.v,!1,!0):t==="bool"?q(i.v!==0?1:0):t==="int"?q(Math.trunc(i.v)):i}asArrPtr(t){if(t.k==="obj"){let i=this.heap[t.target];return i&&i.isArr?{k:"ptr",target:i.id,off:0}:null}if(t.k==="ptr"&&t.target!==null){let i=this.heap[t.target];return i&&i.isArr?t:null}return null}derefLoc(t){if(t.k==="ptr"&&t.target===null)throw{line:this.curStmtLine,message:"NULL pointer \xFCzerinden * (dereference) hatas\u0131"};if(t.k!=="ptr"&&t.k!=="obj")throw{line:this.curStmtLine,message:"* operat\xF6r\xFC yaln\u0131zca i\u015Faret\xE7ilere uygulanabilir"};let i=this.ptrToAlias(t);if(i.k!=="alias")throw{line:this.curStmtLine,message:"ge\xE7ersiz dereference"};return{get:()=>this.aliasGet(i),set:n=>this.aliasSet(i,n)}}ptrArith(t,i){let n=this.asArrPtr(t);if(!n)throw{line:this.curStmtLine,message:"\u0130\u015Faret\xE7i aritmeti\u011Fi (p+1, p++) yaln\u0131zca dizi i\u015Faret\xE7ilerinde desteklenir"};return{k:"ptr",target:n.target,off:(n.off??0)+i}}addrStr(t){if(t.k==="alias"&&(t=this.aliasGet(t)),t.k==="ptr"){if(t.target===null)return"NULL";let i=this.heap[t.target];return i?"0x"+(parseInt(i.address,16)+(t.off??0)*4).toString(16).toUpperCase():"0x?"}return t.k==="obj"?this.heap[t.target]?.address??"0x?":""}makeObjArray(t,i,n,a){let l=this.newArrObj(t,i,!0,n);l.typeName=`${t}[${i}]`,l.elemObjs=!0,l.owned=[];let r=this.classes[t]?.methods[t];for(let u=0;u<i;u++){let s=this.newObj(t,!0,n);l.fields[String(u)]={k:"ptr",target:s.id},l.owned.push(s.id),r&&r.body&&this.callFunc(r,[],s.id,t,`${t}[${u}] kurucusu`,a)}return l}destroyObj(t,i,n){if(!this.heap[t.id])return;let a=this.classes[t.typeName]?.methods["~"+t.typeName];a&&a.body&&this.callFunc(a,[],t.id,t.typeName,n,i);let l=t.owned??[];delete this.heap[t.id],this.clearRefsToDeletedObj(t.id);for(let r of l){let u=this.heap[r];u&&this.destroyObj(u,i,`~${u.typeName}() (eleman)`)}}evalArgs(t,i){return i.map((n,a)=>{let l=t?.params[a];return l&&l.isRef?this.aliasOf(n):this.evalExpr(n)})}evalExpr(t){switch(t.t){case"num":return q(t.v,t.c,t.d);case"str":return{k:"str",v:t.v};case"null":return Xn;case"this":return{k:"obj",target:this.frame.thisId??0};case"id":return this.getVar(t.name);case"cond":return gi(this.evalExpr(t.c))?this.evalExpr(t.a):this.evalExpr(t.b);case"cast":{let i=this.evalExpr(t.e);return this.coerceType(t.type,i.k==="int"&&t.type==="int"?q(Math.trunc(i.v)):i)}case"member":{let i=this.evalExpr(t.obj),n=this.objOf(i);if(!n)throw{line:this.curStmtLine,message:`NULL ya da ge\xE7ersiz pointer \xFCzerinde '${t.arrow?"->":"."}${t.name}' eri\u015Fimi`};return t.name in n.fields||(n.fields[t.name]=q(0)),n.fields[t.name]}case"new":{if(!this.classes[t.typeName]){let r=t.args.length?this.evalExpr(t.args[0]):q(0),u=this.newBox("de\u011Fer",this.coerceType(t.typeName,r),void 0,!0);return u.typeName=t.typeName,{k:"ptr",target:u.id}}let i=this.newObj(t.typeName,!0,!0),n=this.classes[t.typeName],a=n?.methods[t.typeName],l=t.args.map(r=>this.evalExpr(r));if(a&&a.body&&(i.pending=!0),a&&a.body)this.callFunc(a,l,i.id,t.typeName,`new ${t.typeName}(${t.args.map(r=>this.exprStr(r)).join(", ")})`,this.curStmtLine);else if(l.length&&n){delete i.pending;let r=n.fields.filter(u=>!u.isPointer);l.forEach((u,s)=>{r[s]&&(i.fields[r[s].name]=u)})}return{k:"ptr",target:i.id}}case"bin":return this.evalBin(t);case"unary":{if(t.op==="!")return q(gi(this.evalExpr(t.e))?0:1);if(t.op==="-"){let i=this.evalExpr(t.e);return i.k==="int"?q(-i.v,i.c,i.d):q(-Be(i))}if(t.op==="*")return this.derefLoc(this.evalExpr(t.e)).get();if(t.op==="&"){if(t.e.t==="id"){let n=this.getVar(t.e.name);if(n.k==="obj")return{k:"ptr",target:n.target}}if(t.e.t==="index"){let n=this.asArrPtr(this.evalExpr(t.e.obj));if(n){let a=(n.off??0)+Be(this.evalExpr(t.e.idx)),l=this.heap[n.target];if(!l||!(String(a)in l.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${a}`};return{k:"ptr",target:n.target,off:a}}}let i=this.aliasOf(t.e);if(i.k==="alias"){let n=this.heap[i.box];return n&&n.isBox?{k:"ptr",target:n.id}:n&&n.isArr?{k:"ptr",target:n.id,off:Number(i.key)}:{k:"ptr",target:i.box,key:i.key}}return i}return this.evalExpr(t.e)}case"incdec":{let i=this.getLval(t.e),n=i.get();if(n.k==="ptr"||n.k==="obj"){let u=this.ptrArith(n,t.op==="++"?1:-1);return i.set(u),t.prefix?u:n}let a=Be(n),l=t.op==="++"?a+1:a-1,r=n.k==="int"?q(l,n.c,n.d):q(l);return i.set(r),t.prefix?r:n}case"assign":return this.evalAssign(t);case"call":return this.evalCall(t);case"index":{let i=this.evalExpr(t.obj),n=Be(this.evalExpr(t.idx));if(i.k==="str"){if(n<0||n>=i.v.length)throw{line:this.curStmtLine,message:`string indeksi s\u0131n\u0131r d\u0131\u015F\u0131: ${n}`};return q(i.v.charCodeAt(n),!0)}let a=this.asArrPtr(i);if(!a)throw i.k==="ptr"&&i.target===null?{line:this.curStmtLine,message:"NULL pointer \xFCzerinden dizi eri\u015Fimi"}:{line:this.curStmtLine,message:`'${t.obj.name??"ifade"}' bir dizi de\u011Fil; [] yaln\u0131zca dizilerde kullan\u0131labilir`};let l=this.heap[a.target],r=n+(a.off??0);if(!l||!(String(r)in l.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${r}, eleman say\u0131s\u0131 ${l?Object.keys(l.fields).length:0}`};return l.fields[String(r)]}case"newarr":{let i=t.initList??[],n=t.size?Be(this.evalExpr(t.size)):i.length;if(n<0)throw{line:this.curStmtLine,message:"dizi boyutu negatif olamaz"};if(this.classes[t.typeName]&&!t.elemPtr)return{k:"ptr",target:this.makeObjArray(t.typeName,n,!0,this.curStmtLine).id};let a=this.newArrObj(t.typeName,n,!!t.elemPtr,!0);return i.forEach((l,r)=>{let u=this.evalExpr(l);u=this.coerceType(t.typeName,u,!!t.elemPtr),a.fields[String(r)]=u}),{k:"ptr",target:a.id}}default:return{k:"void"}}}evalBin(t){if(t.op==="&&")return q(gi(this.evalExpr(t.l))&&gi(this.evalExpr(t.r))?1:0);if(t.op==="||")return q(gi(this.evalExpr(t.l))||gi(this.evalExpr(t.r))?1:0);let i=this.evalExpr(t.l),n=this.evalExpr(t.r),a=o=>o.k==="ptr"||o.k==="obj";if(i.k==="str"||n.k==="str"){let o=d=>d.k==="str"?d.v:d.k==="int"?String.fromCharCode(d.v):"";if(t.op==="+")return{k:"str",v:o(i)+o(n)};if(t.op==="==")return q(o(i)===o(n)?1:0);if(t.op==="!=")return q(o(i)!==o(n)?1:0)}if(t.op==="=="||t.op==="!="){let o;if(a(i)||a(n)){let d=y=>y.k==="ptr"?y.target===null?"null":`${y.target}:${y.off??0}:${y.key??""}`:y.k==="obj"?`${y.target}:0:`:Be(y)===0?"null":String(Be(y));o=d(i)===d(n)}else o=Be(i)===Be(n);return q((t.op==="=="?o:!o)?1:0)}if((t.op==="+"||t.op==="-")&&(i.k==="ptr"||i.k==="obj")&&n.k==="int")return this.ptrArith(i,t.op==="+"?n.v:-n.v);if(t.op==="+"&&i.k==="int"&&(n.k==="ptr"||n.k==="obj"))return this.ptrArith(n,i.v);if(t.op==="-"&&(i.k==="ptr"||i.k==="obj")&&(n.k==="ptr"||n.k==="obj")){let o=this.asArrPtr(i),d=this.asArrPtr(n);if(o&&d&&o.target===d.target)return q((o.off??0)-(d.off??0))}let l=Be(i),r=Be(n),u=i.k==="int"&&!!i.d||n.k==="int"&&!!n.d,s=o=>q(o,!1,u);switch(t.op){case"+":return s(l+r);case"-":return s(l-r);case"*":return s(l*r);case"/":if(r===0)throw{line:this.curStmtLine,message:"S\u0131f\u0131ra b\xF6lme hatas\u0131"};return s(u?l/r:Math.trunc(l/r));case"%":if(r===0)throw{line:this.curStmtLine,message:"S\u0131f\u0131ra b\xF6lme hatas\u0131 (mod)"};return q(l%r);case"<":return q(l<r?1:0);case">":return q(l>r?1:0);case"<=":return q(l<=r?1:0);case">=":return q(l>=r?1:0)}return q(0)}getLval(t){if(t.t==="id")return{get:()=>this.getVar(t.name),set:i=>this.setVar(t.name,i)};if(t.t==="member"){let i=this.evalExpr(t.obj),n=this.objOf(i);if(!n)throw{line:this.curStmtLine,message:`NULL pointer \xFCzerinde '${t.name}' atamas\u0131`};return{get:()=>t.name in n.fields?n.fields[t.name]:q(0),set:a=>{n.fields[t.name]=this.coerceLike(n.fields[t.name],a)}}}if(t.t==="index"){let i=this.evalExpr(t.obj),n=this.asArrPtr(i),a=Be(this.evalExpr(t.idx))+(n?.off??0);if(!n)throw{line:this.curStmtLine,message:"dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131 veya ge\xE7ersiz dizi"};let l=this.heap[n.target];if(!l||!(String(a)in l.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${a}, eleman say\u0131s\u0131 ${l?Object.keys(l.fields).length:0}`};let r=String(a);return{get:()=>l.fields[r],set:u=>{l.fields[r]=this.coerceLike(l.fields[r],u)}}}if(t.t==="unary"&&t.op==="*")return this.derefLoc(this.evalExpr(t.e));throw{line:this.curStmtLine,message:"ge\xE7ersiz atama hedefi"}}evalAssign(t){let i=this.getLval(t.target),n=this.evalExpr(t.value);if(t.op!=="="){let l=i.get(),r=t.op.slice(0,-1);if(l.k==="str")n={k:"str",v:l.v+(n.k==="str"?n.v:n.k==="int"?String.fromCharCode(n.v):"")};else if((l.k==="ptr"||l.k==="obj")&&n.k==="int"&&(r==="+"||r==="-"))n=this.ptrArith(l,r==="+"?n.v:-n.v);else{let u=Be(l),s=Be(n),o=l.k==="int"&&!!l.d||n.k==="int"&&!!n.d;if((r==="/"||r==="%")&&s===0)throw{line:this.curStmtLine,message:"S\u0131f\u0131ra b\xF6lme hatas\u0131"};let d=r==="+"?u+s:r==="-"?u-s:r==="*"?u*s:r==="/"?o?u/s:Math.trunc(u/s):u%s;n=q(d,!1,o)}}let a=(()=>{try{return i.get()}catch{return null}})();return n=this.coerceLike(a,n),i.set(n),n}evalCall(t){let i=this.curStmtLine||this.lastLine;if(t.callee.t==="member"){let n=this.evalExpr(t.callee.obj),a=t.callee.name;if(n.k==="str"){if(a==="length"||a==="size")return q(n.v.length);if(a==="empty")return q(n.v.length===0?1:0);if(a==="what")return n}let l=this.objOf(n);if(!l)throw{line:i,message:`NULL nesne \xFCzerinde '${a}()' \xE7a\u011Fr\u0131s\u0131`};let u=this.classes[l.typeName]?.methods[a];if(!u||!u.body)throw{line:i,message:`'${l.typeName}' s\u0131n\u0131f\u0131nda '${a}()' metodu bulunamad\u0131 (tan\u0131ml\u0131 de\u011Fil ya da desteklenmiyor).`};let s=this.evalArgs(u,t.args);return this.callFunc(u,s,l.id,l.typeName,this.exprStr(t),i)}if(t.callee.t==="id"){let n=t.callee.name,a=this.frame;if(a&&a.thisId!==null){let u=this.heap[a.thisId],s=u&&this.classes[u.typeName]?.methods[n];if(s&&s.body)return this.callFunc(s,this.evalArgs(s,t.args),u.id,u.typeName,this.exprStr(t),i)}let l=this.funcs[n];if(l&&l.body)return this.callFunc(l,this.evalArgs(l,t.args),null,null,this.exprStr(t),i);if(n==="swap"&&t.args.length===2){let u=this.getLval(t.args[0]),s=this.getLval(t.args[1]),o=u.get(),d=s.get();return u.set(d),s.set(o),{k:"void"}}let r=t.args.map(u=>this.evalExpr(u));if(n==="rand")return q(Math.floor(Math.random()*32768));if(n==="abs")return q(Math.abs(Be(r[0]??q(0))));if(n==="max"||n==="min"){let u=Be(r[0]??q(0)),s=Be(r[1]??q(0)),o=r.some(d=>d.k==="int"&&d.d);return q(n==="max"?Math.max(u,s):Math.min(u,s),!1,o)}if(n==="pow")return q(Math.pow(Be(r[0]??q(0)),Be(r[1]??q(0))),!1,!0);if(n==="sqrt")return q(Math.sqrt(Be(r[0]??q(0))),!1,!0);if(n==="time"||n==="srand")return q(0);if(n==="setw"||n==="setfill"||n==="setprecision")return{k:"void"};if(["out_of_range","runtime_error","invalid_argument","logic_error","exception","overflow_error"].includes(n))return r[0]??{k:"str",v:n};throw{line:i,message:`Tan\u0131ms\u0131z fonksiyon '${n}()'. Tan\u0131mlamay\u0131 yaz\u0131n ya da desteklenen bir yerle\u015Fik fonksiyon kullan\u0131n.`}}return{k:"void"}}callFunc(t,i,n,a,l,r){let u=this.frame,s=u?.funcLabel??"main()",o=a?t.name===a?`${a}::${t.name} (Kurucu)`:t.name.startsWith("~")?`${a}::${t.name} (Y\u0131k\u0131c\u0131)`:`${a}::${t.name}()`:`${t.name}()`,d=r??this.curStmtLine??this.lastLine??1;if(u&&!t.name.startsWith("~")){let b=i.length?` \u2014 arg\xFCmanlar: ${i.map(w=>this.varDisplay(w)).join(", ")}`:"";this.step(d,`\u21AA \xC7A\u011ERI: ${l??o} \u2192 ${o} i\xE7ine giriliyor${b}`)}n!==null&&this.heap[n]?.pending&&delete this.heap[n].pending,u&&(u.hasOwnStepAtEnd=!1);let y={line:d,fromFunc:s,targetFunc:o,reason:l},g=++this.scopeCounter;if(this.stack.push({thisId:n,className:a,scopes:[{}],scopeIds:[g],funcLabel:o,caller:y,hasOwnStepAtEnd:!1}),t.params.forEach((b,w)=>{let R=i[w]??q(0);b.isRef||(R=this.coerceType(b.type,R,b.isPointer)),this.frame.scopes[0][b.name]=R}),t.inits&&n!==null){let b=this.heap[n];for(let w of t.inits)if(b&&w.name in b.fields&&w.args.length){let R=this.classes[b.typeName]?.fields.find(m=>m.name===w.name);b.fields[w.name]=this.coerceType(R?.type??"int",this.evalExpr(w.args[0]),!!R?.isPointer)}}let k={k:"void"};try{this.execStmt(t.body)}catch(b){if(b instanceof Ql)k=b.val;else throw this.cleanupCurrentFrame(),b}return this.cleanupCurrentFrame(),k.k==="int"&&(k=this.coerceType(t.retType,k)),k}cleanupCurrentFrame(){let t=this.stack[this.stack.length-1];if(t){for(;t.scopes.length>0;){let i=t.scopes[t.scopes.length-1];this.runScopeDestructors(i),t.scopes.pop(),t.scopeIds.pop()}this.stack.pop()}}exprHasCall(t){return t?t.t==="call"||t.t==="new"?!0:t.t==="bin"?this.exprHasCall(t.l)||this.exprHasCall(t.r):t.t==="unary"||t.t==="incdec"?this.exprHasCall(t.e):t.t==="assign"?this.exprHasCall(t.value):t.t==="member"?this.exprHasCall(t.obj):!1:!1}execScopedStmt(t){if(t){if(t.t==="block"){this.execStmt(t);return}this.pushScope();try{this.execStmt(t)}finally{this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope()}}}execStmt(t){switch(t&&typeof t.line=="number"&&t.line>0&&(this.curStmtLine=t.line),t.t){case"block":{this.pushScope();try{for(let i of t.stmts)this.execStmt(i)}finally{this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope()}return}case"empty":return;case"vardecl":return this.execVarDecl(t);case"exprstmt":{let i=t.e,n=this.frame?.thisId!==null?this.heap[this.frame.thisId]:null;if(i.t==="call"&&(i.callee.t==="member"||i.callee.t==="id"&&(!!(this.funcs[i.callee.name]&&this.funcs[i.callee.name].body)||!!(n&&this.classes[n.typeName]?.methods[i.callee.name]?.body)))){let l=i.callee.t==="member"?`${this.exprStr(i.callee.obj)}.${i.callee.name}`:i.callee.name;this.step(t.line,`${l}(${i.args.map(r=>this.exprStr(r)).join(", ")}) \xE7a\u011Fr\u0131l\u0131yor \u2014 metoda giriliyor`),this.curStmtLine=t.line,this.evalExpr(i)}else this.evalExpr(i),this.step(t.line,this.describeExpr(i));return}case"if":return this.execIf(t);case"while":return this.execWhile(t);case"dowhile":return this.execDoWhile(t);case"for":return this.execFor(t);case"return":{t.e&&this.exprHasCall(t.e)&&(this.step(t.line,`return ${this.exprStr(t.e)} \u2014 d\xF6n\xFC\u015F ifadesindeki fonksiyon \xE7a\u011Fr\u0131l\u0131yor`),this.curStmtLine=t.line);let i=t.e?this.evalExpr(t.e):{k:"void"};throw this.step(t.line,t.e?`return ${this.valStr(i)} \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor`:"return \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor"),new Ql(i)}case"break":throw new Va;case"continue":throw new qa;case"delete":{let i=this.evalExpr(t.e),n=this.rawObj(i);if(n){if(!n.onHeap)throw{line:t.line,message:"delete yaln\u0131zca new ile ayr\u0131lm\u0131\u015F (HEAP) belle\u011Fe uygulanabilir; bu de\u011Fi\u015Fken STACK'te."};!!t.arr!=!!n.isArr&&n.isBox,this.destroyObj(n,t.line,`delete ${this.exprStr(t.e)} (~${n.typeName} y\u0131k\u0131c\u0131)`)}this.step(t.line,`delete${t.arr?"[]":""} ${this.exprStr(t.e)} \u2014 ${n?.isArr?"dizi":n?.isBox?"de\u011Fer":"d\xFC\u011F\xFCm"} HEAP bellekten silindi`);return}case"cout":return this.execCout(t);case"throw":{let i=t.e?this.evalExpr(t.e):{k:"str",v:"istisna"};throw this.step(t.line,`throw ${t.e?this.exprStr(t.e):""} \u2014 istisna f\u0131rlat\u0131ld\u0131; \xE7a\u011Fr\u0131 zincirinde catch aran\u0131yor`),new Jl(i,t.line)}case"try":{try{this.execStmt(t.body)}catch(i){if(!(i instanceof Jl)||!t.catches.length)throw i;let n=t.catches[0];this.step(n.body.line||t.line,`catch \u2014 istisna yakaland\u0131: ${this.valStr(i.val)}`),this.pushScope();try{n.name&&this.declareVar(n.name,i.val),this.execStmt(n.body)}finally{this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope()}}return}default:return}}execVarDecl(t){let i=this.classes[t.varType];for(let n of t.decls){if(n.arr){let a=n.initList??[],l=n.arr.size?Be(this.evalExpr(n.arr.size)):a.length;if(n.initList&&a.length>l)throw{line:t.line,message:`ba\u015Flat\u0131c\u0131 ${a.length} eleman i\xE7eriyor ama dizi ${l} elemanl\u0131`};if(i&&!n.isPointer){let u=this.makeObjArray(t.varType,l,!1,t.line);u.ownerScope=this.frame.scopes[this.frame.scopes.length-1],this.declareVar(n.name,{k:"obj",target:u.id}),this.step(t.line,`${n.name}[${l}] \u2014 STACK'te ${l} adet ${t.varType} nesnesi olu\u015Fturuldu (her biri i\xE7in kurucu \xE7al\u0131\u015Ft\u0131)`);continue}let r=this.newArrObj(t.varType,l,!!n.isPointer,!1);r.ownerScope=this.frame.scopes[this.frame.scopes.length-1],a.forEach((u,s)=>{let o=this.evalExpr(u);o=this.coerceType(t.varType,o,!!n.isPointer),r.fields[String(s)]=o}),this.declareVar(n.name,{k:"obj",target:r.id}),this.step(t.line,`${n.name}[${l}] dizisi olu\u015Fturuldu \u2014 STACK'te ${l} elemanl\u0131 ${n.isPointer?"i\u015Faret\xE7i":"de\u011Fer"} dizisi${a.length?" (ba\u015Flat\u0131c\u0131 listesiyle dolduruldu)":" (elemanlar 0/NULL)"}`);continue}if(n.isRef&&n.init){let a=this.aliasOf(n.init);this.frame.scopes[this.frame.scopes.length-1][n.name]=a,this.step(t.line,`${n.name} \u2014 '${this.exprStr(n.init)}' i\xE7in takma ad (referans) olu\u015Fturuldu; ikisi AYNI kutuyu payla\u015F\u0131r`);continue}if(n.init)if(n.init.t==="new"&&this.classes[n.init.typeName]){let a=n.init,l=this.newObj(a.typeName,!0,!0),r=this.classes[a.typeName],u=r?.methods[a.typeName],s=a.args.map(o=>this.evalExpr(o));if(this.declareVar(n.name,{k:"ptr",target:l.id}),u&&u.body?l.pending=!0:this.step(t.line,`${n.name} = new ${a.typeName}(...) \u2014 HEAP (\xF6bek) bellekte d\xFC\u011F\xFCm ayr\u0131ld\u0131; '${n.name}' i\u015Faret\xE7isi STACK'te bu d\xFC\u011F\xFCm\xFC g\xF6steriyor.`),u&&u.body)this.callFunc(u,s,l.id,a.typeName,`${n.name} = new ${a.typeName}(${a.args.map(o=>this.exprStr(o)).join(", ")})`,t.line);else if(s.length&&r){let o=r.fields.filter(d=>!d.isPointer);s.forEach((d,y)=>{o[y]&&(l.fields[o[y].name]=d)}),this.step(t.line,`${n.name} d\xFC\u011F\xFCm\xFCn\xFCn alanlar\u0131 dolduruldu`)}}else{let a=this.evalExpr(n.init);a=this.coerceType(t.varType,a,!!n.isPointer),this.declareVar(n.name,a),this.step(t.line,`${n.name} = ${this.valStr(a)} \u2014 de\u011Fi\u015Fken olu\u015Fturuldu`)}else if(!n.isPointer&&i){this.step(t.line,`${n.name} nesnesi olu\u015Fturuluyor (${t.varType}) \u2014 STACK'te. \u015Eimdi kurucu (constructor) \xE7al\u0131\u015Facak.`);let a=this.newObj(t.varType,!1,!1);a.ownerScope=this.frame.scopes[this.frame.scopes.length-1],this.declareVar(n.name,{k:"obj",target:a.id});let l=i.methods[t.varType],r=(n.ctorArgs||[]).map(u=>this.evalExpr(u));l&&l.body&&this.callFunc(l,r,a.id,t.varType,`${t.varType} ${n.name}`,t.line)}else if(n.isPointer)this.declareVar(n.name,Xn),this.step(t.line,`${t.varType}* ${n.name} = NULL \u2014 bo\u015F pointer olu\u015Fturuldu`);else if(t.varType==="string")this.declareVar(n.name,{k:"str",v:""}),this.step(t.line,`string ${n.name} = "" \u2014 bo\u015F yaz\u0131 olu\u015Fturuldu`);else if(n.ctorArgs&&n.ctorArgs.length&&!i){let a=this.coerceType(t.varType,this.evalExpr(n.ctorArgs[0]));this.declareVar(n.name,a),this.step(t.line,`${n.name} = ${this.valStr(a)} \u2014 de\u011Fi\u015Fken olu\u015Fturuldu`)}else this.declareVar(n.name,this.coerceType(t.varType,q(0))),this.step(t.line,`${t.varType} ${n.name} = 0 \u2014 de\u011Fi\u015Fken olu\u015Fturuldu`)}}execIf(t){let i=gi(this.evalExpr(t.cond));this.step(t.line,`if (${this.exprStr(t.cond)}) \u2192 ${i?"DO\u011ERU":"YANLI\u015E"}`),i?this.execScopedStmt(t.then):t.els&&this.execScopedStmt(t.els)}execWhile(t){for(;;){let i=gi(this.evalExpr(t.cond));if(this.step(t.line,`while (${this.exprStr(t.cond)}) \u2192 ${i?"DO\u011ERU, d\xF6ng\xFCye giriliyor":"YANLI\u015E, d\xF6ng\xFC bitti"}`),!i)break;try{this.execScopedStmt(t.body)}catch(n){if(n instanceof Va)break;if(n instanceof qa)continue;throw n}}}execDoWhile(t){for(;;){try{this.execScopedStmt(t.body)}catch(n){if(n instanceof Va)break;if(!(n instanceof qa))throw n}let i=gi(this.evalExpr(t.cond));if(this.step(t.line,`do...while (${this.exprStr(t.cond)}) \u2192 ${i?"DO\u011ERU, tekrar":"YANLI\u015E, bitti"}`),!i)break}}execFor(t){this.pushScope();let i=!1;try{for(t.init&&this.execStmt(t.init.t?t.init:{t:"empty"});;){if(!(t.cond?gi(this.evalExpr(t.cond)):!0)){this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope(),i=!0,this.step(t.line,`for ko\u015Fulu (${t.cond?this.exprStr(t.cond):""}) \u2192 YANLI\u015E, d\xF6ng\xFC bitti`);break}this.step(t.line,`for ko\u015Fulu (${t.cond?this.exprStr(t.cond):""}) \u2192 DO\u011ERU`);try{this.execScopedStmt(t.body)}catch(a){if(a instanceof Va)break;if(!(a instanceof qa))throw a}t.update&&this.evalExpr(t.update)}}finally{i||(this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope())}}execCout(t){let i="";for(let n of t.parts)if(n.t==="endl")i+=`
`;else{let a=this.evalExpr(n);i+=this.coutStr(a)}this.output+=i,this.step(t.line,`cout \u2192 ekrana yazd\u0131r\u0131ld\u0131: "${i.replace(/\n/g,"\u21B5")}"`)}coutStr(t){return t.k==="void"?"":t.k==="str"?t.v:t.k==="ptr"?this.addrStr(t):t.k==="obj"?this.addrStr(t):t.k==="int"?t.c?String.fromCharCode(t.v):t.d?String(Number(t.v.toPrecision(6))):String(t.v):""}fieldDisplay(t){return t.k==="int"?t.c?`'${String.fromCharCode(t.v)}'`:t.d?String(Number(t.v.toPrecision(6))):String(t.v):t.k==="str"?'"'+t.v+'"':String(Be(t))}typeOfVal(t){if(t.k==="alias")return this.typeOfVal(this.aliasGet(t));if(t.k==="str")return"string";if(t.k==="int")return t.c?"char":t.d?"double":"int";if(t.k==="ptr"){let i=t.target!==null?this.heap[t.target]:void 0;return(i?i.typeName.replace(/\[.*$/,""):"void")+"*"}if(t.k==="obj"){let i=this.heap[t.target];return i?(i.isArr,i.typeName):"nesne"}return""}varDisplay(t){if(t.k==="alias")return this.varDisplay(this.aliasGet(t));if(t.k==="str")return'"'+t.v+'"';if(t.k==="int")return t.c?`'${String.fromCharCode(t.v)}' (${t.v})`:this.fieldDisplay(t);if(t.k==="ptr")return t.target===null?"NULL":this.addrStr(t);if(t.k==="obj"){let i=this.heap[t.target];if(!i)return"(yok)";if(i.isArr){let n=Object.keys(i.fields);return"{ "+n.slice(0,8).map(a=>this.valStrField(i.fields[a])).join(", ")+(n.length>8?", \u2026":"")+" }"}return i.typeName+" @"+i.address}return""}valStrField(t){return t.k==="ptr"?t.target===null?"NULL":"ptr":t.k==="int"?this.fieldDisplay(t):""}valStr(t){return t.k==="alias"?this.valStr(this.aliasGet(t)):t.k==="int"?t.c?`'${String.fromCharCode(t.v)}'`:this.fieldDisplay(t):t.k==="ptr"?t.target===null?"NULL":this.addrStr(t):t.k==="obj"?"nesne":t.k==="str"?'"'+t.v+'"':""}exprStr(t){if(!t)return"";switch(t.t){case"num":return t.c?`'${String.fromCharCode(t.v)}'`:String(t.v);case"str":return'"'+t.v+'"';case"null":return"NULL";case"this":return"this";case"id":return t.name;case"member":return this.exprStr(t.obj)+(t.arrow?"->":".")+t.name;case"bin":return this.exprStr(t.l)+" "+t.op+" "+this.exprStr(t.r);case"unary":return t.op+this.exprStr(t.e);case"incdec":return t.prefix?t.op+this.exprStr(t.e):this.exprStr(t.e)+t.op;case"assign":return this.exprStr(t.target)+" "+t.op+" "+this.exprStr(t.value);case"cond":return this.exprStr(t.c)+" ? "+this.exprStr(t.a)+" : "+this.exprStr(t.b);case"cast":return"("+t.type+")"+this.exprStr(t.e);case"new":return"new "+t.typeName+"("+t.args.map(i=>this.exprStr(i)).join(", ")+")";case"newarr":return"new "+t.typeName+"["+this.exprStr(t.size)+"]";case"index":return this.exprStr(t.obj)+"["+this.exprStr(t.idx)+"]";case"call":return this.exprStr(t.callee)+"("+t.args.map(i=>this.exprStr(i)).join(", ")+")";default:return""}}describeExpr(t){if(t.t==="assign"){let i=this.exprStr(t.target);return t.value.t==="new"?`${i} = new ${t.value.typeName}(...) \u2014 yeni d\xFC\u011F\xFCm olu\u015Fturulup ${i} ona ba\u011Fland\u0131`:t.value.t==="member"?`${i} = ${this.exprStr(t.value)} \u2014 pointer ta\u015F\u0131nd\u0131 (bir sonraki d\xFC\u011F\xFCme ge\xE7ildi)`:`${i} ${t.op} ${this.exprStr(t.value)}`}return t.t==="incdec"?`${this.exprStr(t.e)}${t.op} \u2014 say\u0131 g\xFCncellendi`:t.t==="call"?t.callee.t==="member"?`${this.exprStr(t.callee.obj)}.${t.callee.name}(${t.args.map(i=>this.exprStr(i)).join(", ")}) \u2014 fonksiyon \xE7a\u011Fr\u0131ld\u0131`:this.exprStr(t)+" \xE7a\u011Fr\u0131ld\u0131":this.exprStr(t)}markPendingDeletions(){for(let t=0;t<this.steps.length-1;t++){let i=this.steps[t],n=this.steps[t+1],a=new Set(n.nodes.map(r=>r.id)),l=new Map(n.edges.map(r=>[r.id,r]));for(let r of i.nodes)a.has(r.id)||(r.willBeDeleted=!0,r.deleteReason=r.memRegion==="heap"?"Sonraki ad\u0131mda delete ile HEAP bellekten silinecek":"Sonraki ad\u0131mda kapsam\u0131 (scope) bitti\u011Fi i\xE7in STACK'ten silinecek");for(let r of i.edges){let u=l.get(r.id);(!u||u.targetId!==r.targetId||u.sourceId!==r.sourceId)&&(r.willBeDeleted=!0,r.deleteReason=u?"Sonraki ad\u0131mda bu ok kopup yeni hedefe y\xF6nlenecek":"Sonraki ad\u0131mda bu ba\u011Flant\u0131 oku silinecek (ekrandan kalkacak)")}}}run(){let t=this.funcs.main;if(!t||!t.body)return{steps:[],error:{line:0,message:"main() fonksiyonu bulunamad\u0131. \xC7al\u0131\u015Ft\u0131rmak i\xE7in bir main() yaz\u0131n."},ok:!1};this.stack.push({thisId:null,className:null,scopes:[{}],scopeIds:[++this.scopeCounter],funcLabel:"main()",hasOwnStepAtEnd:!1});try{for(let i of this.globalDecls){if(i.arr){let a=i.initList??[],l=i.arr.size?Be(this.evalExpr(i.arr.size)):a.length,r=this.newArrObj(i.type,l,i.isPointer,!1);a.forEach((u,s)=>{r.fields[String(s)]=this.coerceType(i.type,this.evalExpr(u),i.isPointer)}),this.globalScope[i.name]={k:"obj",target:r.id};continue}let n=i.init?this.coerceType(i.type,this.evalExpr(i.init),i.isPointer):i.isPointer?Xn:this.coerceType(i.type,q(0));this.globalScope[i.name]=n}for(this.step(t.body.line||1,"Program ba\u015Flad\u0131: main() \xE7al\u0131\u015F\u0131yor"),this.execStmt(t.body);this.stack.length>0;)this.cleanupCurrentFrame();return this.step(this.lastLine||t.body.line||1,"Program sona erdi."),this.markPendingDeletions(),{steps:this.steps,error:null,ok:!0}}catch(i){if(i instanceof Ql){for(;this.stack.length>0;)this.cleanupCurrentFrame();return this.step(this.lastLine||1,"Program sona erdi."),this.markPendingDeletions(),{steps:this.steps,error:null,ok:!0}}i instanceof Jl&&(i={line:i.line,message:`Yakalanmayan istisna: ${this.valStr(i.val)} \u2014 try/catch ile yakalay\u0131n.`});let n=i?.line??0,a=i?.message??String(i);return this.markPendingDeletions(),{steps:this.steps,error:{line:n,message:a},ok:!1}}}};function Rg(e){let t=Cg(e);if(t.length)return{steps:[],error:{line:t[0].line,message:t[0].message},ok:!1,issues:t};try{let i=j0(e),n=new wc(i),{classes:a,funcs:l,globals:r}=n.parseProgram();return new Lc(a,l,r).run()}catch(i){return{steps:[],error:{line:i?.line??0,message:i?.message??String(i)},ok:!1}}}function wu(e){return/\bmain\s*\(/.test(e)&&/\{/.test(e)}Fl();var ie=Ke(ct());function Rc({current:e,stepIdx:t,total:i,finished:n,prev:a,next:l}){let r=e?.vars??[],u=(e?.nodes??[]).filter(b=>b?.willBeDeleted),s=(e?.edges??[]).filter(b=>b?.willBeDeleted),o=e?.callStack&&e.callStack.length>0?e.callStack[e.callStack.length-1]:null,d=o&&o.line!==e?.line,y=e?.callStack?.length??0,g=a?.callStack?.length??0,k=null;if(e&&a&&g>y){let b=a.callStack[y],w=l?l.line!==e.line?` Sonraki ad\u0131mda sat\u0131r ${l.line} \xE7al\u0131\u015Facak.`:"":" Program sona erecek.";k=e.line===b.line?{kind:"done",text:`\u2713 ${b.targetFunc.replace(/ \(.*\)$/,"")} bitti, \xE7\u0131k\u0131\u015F yap\u0131ld\u0131. Sat\u0131r ${e.line} tamamland\u0131.${w}`}:{kind:"done",text:`\u21A9 ${b.targetFunc.replace(/ \(.*\)$/,"")} bitti, \xE7\u0131k\u0131\u015F yap\u0131ld\u0131. ${b.fromFunc} i\xE7inde sat\u0131r ${b.line} tamamland\u0131; \u015Fimdi sat\u0131r ${e.line}.${w}`}}else e&&o&&/fonksiyondan çıkılıyor/.test(e.description)&&(k={kind:"exit",text:`\u23CE ${o.targetFunc} \xE7\u0131k\u0131\u015F yap\u0131yor \u2014 kontrol ${o.fromFunc} i\xE7inde sat\u0131r ${o.line}'a d\xF6necek.`});return(0,ie.jsxs)("div",{className:"h-full flex flex-col bg-[#0d1117] border-l border-slate-800 text-slate-200 overflow-hidden",children:[(0,ie.jsxs)("div",{className:"px-3 py-2 border-b border-slate-800 flex items-center justify-between",children:[(0,ie.jsx)("span",{className:"text-sm font-semibold text-cyan-300",children:"\xC7al\u0131\u015Fma Paneli"}),(0,ie.jsx)("span",{className:"text-[11px] font-mono text-slate-400",children:n?"Bitti":`Ad\u0131m ${t+1} / ${i}`})]}),k&&(0,ie.jsx)("div",{className:`px-3 py-1.5 text-[12px] font-mono border-b ${k.kind==="done"?"bg-emerald-950/40 border-emerald-800/50 text-emerald-300":"bg-amber-950/40 border-amber-800/50 text-amber-300"}`,children:k.text}),(0,ie.jsxs)("div",{className:"flex-1 overflow-y-auto",children:[(0,ie.jsxs)("section",{className:"px-3 py-2.5 border-b border-slate-800",children:[(0,ie.jsxs)("div",{className:"flex items-start gap-2",children:[(0,ie.jsxs)("span",{className:"text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded flex-shrink-0",children:["Sat\u0131r ",e?.line??"-"]}),(0,ie.jsx)("p",{className:"text-[13px] leading-snug text-slate-100",children:e?.description??"Program hen\xFCz ba\u015Flamad\u0131."})]}),d&&o&&(0,ie.jsxs)("div",{className:"mt-2 text-[11px] font-mono",children:[(0,ie.jsxs)("span",{className:"inline-block text-amber-300 bg-amber-500/15 border border-amber-500/30 px-1.5 py-0.5 rounded",children:["\u21AA Buraya gelme sebebi: Sat\u0131r ",o.line]}),(0,ie.jsxs)("div",{className:"text-slate-400 mt-1",children:[o.fromFunc," \u2192 ",(0,ie.jsx)("span",{className:"text-cyan-300",children:o.targetFunc}),o.reason?` \u2022 ${o.reason}`:""]})]}),e?.counter&&(0,ie.jsx)("p",{className:"text-[11px] text-amber-300 font-mono mt-2",children:e.counter}),(u.length>0||s.length>0)&&(0,ie.jsxs)("div",{className:"mt-2 text-[11px] font-mono rounded border border-rose-900/60 bg-rose-950/30 p-2",children:[(0,ie.jsx)("div",{className:"text-rose-300 font-semibold mb-1",children:"\u{1F5D1} Sonraki ad\u0131mda silinecek"}),u.length>0&&(0,ie.jsxs)("div",{className:"text-rose-200",children:["Varl\u0131klar: ",u.map(b=>b.name).join(", ")]}),s.length>0&&(0,ie.jsxs)("div",{className:"text-rose-200",children:["Oklar: ",s.map(b=>b.sourceField?`${b.sourceField} oku`:"ok").join(", ")]})]})]}),(0,ie.jsxs)("section",{className:"px-3 py-2.5 border-b border-slate-800",children:[(0,ie.jsx)("h3",{className:"text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5",children:"\xC7\u0131kt\u0131 (cout)"}),(0,ie.jsx)("pre",{className:"min-h-[2.5rem] max-h-40 overflow-auto rounded bg-black/40 border border-slate-800 p-2 text-[12px] font-mono text-emerald-300 whitespace-pre-wrap break-all",children:e?.output?e.output:(0,ie.jsx)("span",{className:"text-slate-600",children:"\u2014 hen\xFCz \xE7\u0131kt\u0131 yok \u2014"})})]}),(0,ie.jsxs)("section",{className:"px-3 py-2.5",children:[(0,ie.jsx)("h3",{className:"text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5",children:"De\u011Fi\u015Fkenler"}),r.length===0?(0,ie.jsx)("p",{className:"text-[12px] text-slate-600",children:"Bu ad\u0131mda kapsamda de\u011Fi\u015Fken yok."}):(0,ie.jsxs)("table",{className:"w-full text-[12px] font-mono",children:[(0,ie.jsx)("thead",{children:(0,ie.jsxs)("tr",{className:"text-slate-500 text-left",children:[(0,ie.jsx)("th",{className:"font-normal pb-1",children:"Ad"}),(0,ie.jsx)("th",{className:"font-normal pb-1",children:"T\xFCr"}),(0,ie.jsx)("th",{className:"font-normal pb-1",children:"De\u011Fer"})]})}),(0,ie.jsx)("tbody",{children:r.map((b,w)=>(0,ie.jsxs)("tr",{className:"border-t border-slate-800/70 align-top",children:[(0,ie.jsxs)("td",{className:"py-1 pr-2 text-cyan-300",children:[b.name,(0,ie.jsx)("div",{className:"text-[10px] text-slate-600",children:b.fn})]}),(0,ie.jsx)("td",{className:"py-1 pr-2 text-slate-400",children:b.type}),(0,ie.jsx)("td",{className:"py-1 text-slate-100 break-all",children:b.value})]},`${b.fn}-${b.name}-${w}`))})]})]})]})]})}var _u=Ke(xi());function Zn(e,t){return function(n){let[a,l]=_u.default.useState(null);return _u.default.useEffect(()=>{let r=!0;return e().then(u=>{r&&l(()=>u.default)}),()=>{r=!1}},[]),a?_u.default.createElement(a,n):t&&t.loading?t.loading():null}}var _=Ke(ct()),W0=Zn(()=>Promise.resolve().then(()=>(mk(),fk)),{ssr:!1,loading:()=>(0,_.jsx)("div",{className:"flex-1 bg-[#0a0f1a]"})}),I0=Zn(()=>Promise.resolve().then(()=>(hk(),yk)),{ssr:!1,loading:()=>(0,_.jsx)("div",{className:"w-80 bg-[#0d1117]"})}),Rk=Zn(()=>Promise.resolve().then(()=>(Tk(),Ak)),{ssr:!1,loading:()=>null}),P0=Zn(()=>Promise.resolve().then(()=>(wk(),Mk)),{ssr:!1,loading:()=>null}),eb=Zn(()=>Promise.resolve().then(()=>(Ck(),Ok)),{ssr:!1,loading:()=>null}),Bk=`// Pointer \xF6rne\u011Fi
int x = 42;
int *p = &x;`,_k=[{label:"Yava\u015F",ms:1300},{label:"Normal",ms:650},{label:"H\u0131zl\u0131",ms:280}],yi=0;function Kc(){let[e,t]=(0,ee.useState)(Bk),[i,n]=(0,ee.useState)([]),[a,l]=(0,ee.useState)([]),[r,u]=(0,ee.useState)([]),[s,o]=(0,ee.useState)(null),[d,y]=(0,ee.useState)(!0),[,g]=(0,ee.useState)("code"),k=(0,ee.useRef)(!1),[b,w]=(0,ee.useState)(!1),[R,m]=(0,ee.useState)([]),[c,f]=(0,ee.useState)(0),[h,T]=(0,ee.useState)(!1),[D,z]=(0,ee.useState)(null),[O,x]=(0,ee.useState)(1),[N,U]=(0,ee.useState)(0),[Y,V]=(0,ee.useState)(320),$=(0,ee.useRef)(!1),re=(0,ee.useCallback)(Q=>{Q.preventDefault(),$.current=!0,document.body.style.cursor="col-resize",document.body.style.userSelect="none";let ce=jt=>{$.current&&V(Math.min(760,Math.max(240,jt.clientX)))},gt=()=>{$.current=!1,document.body.style.cursor="",document.body.style.userSelect="",window.removeEventListener("mousemove",ce),window.removeEventListener("mouseup",gt)};window.addEventListener("mousemove",ce),window.addEventListener("mouseup",gt)},[]),ge=(0,ee.useCallback)(Q=>{if(!k.current){if(k.current=!0,t(Q),g("code"),wu(Q))n([]),l([]),u([]);else{let ce=Og(Q);n(ce?.nodes??[]),l(ce?.edges??[]),u(ce?.errors??[])}U(ce=>ce+1),setTimeout(()=>{k.current=!1},50)}},[]),Se=Q=>btoa(unescape(encodeURIComponent(Q))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Xe=Q=>{let ce=Q.replace(/-/g,"+").replace(/_/g,"/");for(;ce.length%4;)ce+="=";return decodeURIComponent(escape(atob(ce)))},[Fe,He]=(0,ee.useState)(""),nt=(0,ee.useCallback)(()=>{let Q=`${window.location.origin}${window.location.pathname}#code=${Se(e)}`,ce=()=>{He("Ba\u011Flant\u0131 kopyaland\u0131"),setTimeout(()=>He(""),2500)};navigator?.clipboard?.writeText?navigator.clipboard.writeText(Q).then(ce,()=>{window.prompt("Ba\u011Flant\u0131y\u0131 kopyalay\u0131n:",Q)}):window.prompt("Ba\u011Flant\u0131y\u0131 kopyalay\u0131n:",Q)},[e]);(0,ee.useEffect)(()=>{let Q=Bk;try{let ce=window.location.hash;ce.startsWith("#code=")&&(Q=Xe(ce.slice(6)))}catch{}ge(Q)},[ge]);let H=(0,ee.useCallback)(Q=>{b||(z(null),ge(Q))},[ge,b]),A=(0,ee.useCallback)(()=>{if(!wu(e)){z({line:0,message:"Ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131rmak i\xE7in main() fonksiyonu olan tam bir program gerekir (s\u0131n\u0131f/struct + d\xF6ng\xFCler). Basit pointer \xF6rnekleri otomatik \xE7izilir."});return}let Q=Rg(e);if(!Q.steps||Q.steps.length===0){z(Q.error??{line:0,message:"\xC7al\u0131\u015Ft\u0131r\u0131lamad\u0131."});return}m(Q.steps),f(0),z(Q.error??null),w(!0),T(!1),U(ce=>ce+1)},[e]),C=(0,ee.useCallback)(()=>{w(!1),T(!1),m([]),f(0),z(null),ge(e)},[e,ge]),B=(0,ee.useCallback)(Q=>{f(ce=>{let gt=R.length-1,jt=Math.max(0,Math.min(gt,Q));return jt===gt&&T(!1),jt})},[R.length]),F=(0,ee.useCallback)(()=>B(c+1),[B,c]),oe=(0,ee.useCallback)(()=>{T(!1),B(c-1)},[B,c]);(0,ee.useEffect)(()=>{if(!h||!b)return;if(c>=R.length-1){T(!1);return}let Q=setTimeout(()=>f(ce=>Math.min(R.length-1,ce+1)),_k[O].ms);return()=>clearTimeout(Q)},[h,b,c,R.length,O]);let j=(0,ee.useCallback)((Q,ce,gt)=>{b||n(jt=>(jt??[]).map(hi=>hi?.id===Q?{...hi??{},position:{x:ce,y:gt}}:hi))},[b]),ze=(0,ee.useCallback)(()=>{if(b)return;yi++;let Q=`var${yi}`,ce={id:`node_${Q}`,name:Q,type:"variable",dataType:"int",value:"0",address:"0x"+(8192+yi*4).toString(16).toUpperCase(),pointsTo:null,position:{x:100+yi%3*220,y:100+Math.floor(yi/3)*160}};g("canvas"),n(gt=>{let hi=[...gt??[],ce].filter((p,v,M)=>M.findIndex(L=>L?.id===p?.id)===v);return k.current||(k.current=!0,t(Mc(hi,a)),setTimeout(()=>{k.current=!1},50)),hi})},[a,b]),he=(0,ee.useCallback)(()=>{if(b)return;yi++;let Q=`ptr${yi}`,ce={id:`node_${Q}`,name:`*${Q}`,type:"pointer",dataType:"int*",value:"NULL",address:"0x"+(12288+yi*4).toString(16).toUpperCase(),pointsTo:null,position:{x:100+yi%3*220,y:100+Math.floor(yi/3)*160}};n(gt=>{let jt=[...gt??[],ce];return k.current||(k.current=!0,t(Mc(jt,a)),setTimeout(()=>{k.current=!1},50)),jt}),g("canvas")},[a,b]),at=(0,ee.useCallback)(()=>{b&&C(),n([]),l([]),t(""),u([]),z(null)},[b,C]),Sn=(0,ee.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"in"}}))},[]),ue=(0,ee.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"out"}}))},[]),Ht=(0,ee.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"reset"}}))},[]),Dn=(0,ee.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"fit"}}))},[]),Kt=(0,ee.useCallback)(Q=>{b&&C(),z(null),ge(Q)},[ge,b,C]),pt=b&&R[c]?R[c]:null,Vi=pt?pt.nodes:i,Pt=pt?pt.edges:a,ei=wu(e);return(0,_.jsxs)("div",{className:"flex flex-col h-screen bg-[#0a0f1a] text-slate-200 overflow-hidden",children:[(0,_.jsxs)("header",{className:"flex items-center justify-between px-4 py-2 bg-[#0d1117] border-b border-slate-800",children:[(0,_.jsxs)("div",{className:"flex items-center gap-3",children:[(0,_.jsx)("div",{className:"w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center",children:(0,_.jsx)("span",{className:"text-white text-lg font-bold",children:"\u2192"})}),(0,_.jsxs)("div",{children:[(0,_.jsx)("h1",{className:"text-base font-display font-bold text-white tracking-tight",children:"Pointer G\xF6rselle\u015Ftirici"}),(0,_.jsx)("p",{className:"text-[10px] text-slate-500",children:"\u0130nteraktif C/C++ Pointer \xD6\u011Frenme Arac\u0131"})]})]}),(0,_.jsx)("div",{className:"flex items-center gap-2",children:(0,_.jsxs)("span",{className:"text-[10px] font-mono text-slate-600",children:[(Vi??[]).length," d\xFC\u011F\xFCm \u2022 ",(Pt??[]).length," ba\u011Flant\u0131"]})})]}),(0,_.jsx)(eb,{onAddVariable:ze,onAddPointer:he,onClear:at,onZoomIn:Sn,onZoomOut:ue,onReset:Ht,onFit:Dn}),(0,_.jsx)("div",{className:"flex items-center gap-2 px-4 py-1.5 bg-[#0d1117] border-b border-slate-800 flex-wrap",children:b?(0,_.jsxs)(_.Fragment,{children:[(0,_.jsxs)("button",{onClick:C,className:"flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md bg-rose-600 hover:bg-rose-500 text-white transition-colors",title:"\xC7al\u0131\u015Fmay\u0131 durdur ve d\xFCzenlemeye d\xF6n",children:[(0,_.jsx)(Ug,{className:"w-3.5 h-3.5"})," Durdur"]}),(0,_.jsx)("div",{className:"h-5 w-px bg-slate-700"}),(0,_.jsx)("button",{onClick:()=>{T(!1),B(0)},className:"p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300",title:"Ba\u015Fa d\xF6n",children:(0,_.jsx)(Ou,{className:"w-3.5 h-3.5"})}),(0,_.jsx)("button",{onClick:oe,disabled:c===0,className:"p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40",title:"\xD6nceki ad\u0131m",children:(0,_.jsx)(_g,{className:"w-3.5 h-3.5"})}),h?(0,_.jsx)("button",{onClick:()=>T(!1),className:"p-1.5 rounded-md bg-amber-600 hover:bg-amber-500 text-white",title:"Duraklat",children:(0,_.jsx)(Bg,{className:"w-3.5 h-3.5"})}):(0,_.jsx)("button",{onClick:()=>{c>=R.length-1&&B(0),T(!0)},className:"p-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white",title:"Oynat",children:(0,_.jsx)(Ga,{className:"w-3.5 h-3.5"})}),(0,_.jsx)("button",{onClick:F,disabled:c>=R.length-1,className:"p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40",title:"Sonraki ad\u0131m",children:(0,_.jsx)(Yg,{className:"w-3.5 h-3.5"})}),(0,_.jsxs)("span",{className:"text-[11px] font-mono text-slate-400 ml-1",children:["Ad\u0131m ",c+1," / ",R.length]}),(0,_.jsx)("div",{className:"h-5 w-px bg-slate-700"}),(0,_.jsx)("span",{className:"text-[10px] text-slate-500",children:"H\u0131z:"}),_k.map((Q,ce)=>(0,_.jsx)("button",{onClick:()=>x(ce),className:`px-1.5 py-0.5 text-[10px] rounded ${O===ce?"bg-cyan-600 text-white":"bg-slate-800 text-slate-400 hover:bg-slate-700"}`,children:Q.label},ce))]}):(0,_.jsxs)(_.Fragment,{children:[(0,_.jsxs)("button",{onClick:A,className:`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${ei?"bg-emerald-600 hover:bg-emerald-500 text-white":"bg-slate-800 text-slate-400 hover:bg-slate-700"}`,title:ei?"Kodu ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131r":"main() i\xE7eren tam bir program gerekir",children:[(0,_.jsx)(Ga,{className:"w-3.5 h-3.5"})," Kodu Ad\u0131m Ad\u0131m \xC7al\u0131\u015Ft\u0131r"]}),(0,_.jsx)("span",{className:"text-[11px] text-slate-500",children:ei?"Ger\xE7ek d\xF6ng\xFCl\xFC kodu (while / for / do-while) \xE7al\u0131\u015Ft\u0131r\u0131p ad\u0131m ad\u0131m izleyin.":"Basit pointer \xF6rnekleri otomatik \xE7izilir \u2014 \xE7al\u0131\u015Ft\u0131rmak i\xE7in main() yaz\u0131n."}),(0,_.jsxs)("button",{onClick:nt,className:"ml-auto flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300",title:"Bu kodu i\xE7eren ba\u011Flant\u0131y\u0131 kopyala",children:[(0,_.jsx)(jg,{className:"w-3.5 h-3.5"})," Ba\u011Flant\u0131"]}),Fe&&(0,_.jsx)("span",{className:"text-[11px] text-emerald-400",children:Fe})]})}),D&&(0,_.jsxs)("div",{className:"flex items-start gap-2 px-4 py-1.5 bg-rose-950/40 border-b border-rose-900 text-xs text-rose-300",children:[(0,_.jsx)(Cu,{className:"w-3.5 h-3.5 mt-0.5 flex-shrink-0"}),(0,_.jsxs)("span",{children:[D.line?`Sat\u0131r ${D.line}: `:"",D.message]})]}),(0,_.jsxs)("div",{className:"flex flex-1 overflow-hidden relative",children:[(0,_.jsx)("div",{className:"flex-shrink-0",style:{width:Y},children:(0,_.jsx)(I0,{code:e,onCodeChange:H,errors:r,highlightLine:pt?pt.line:void 0,callerLines:pt?.callerLines,callStack:pt?.callStack,closing:!!pt&&/fonksiyondan çıkılıyor/.test(pt.description),readOnly:b})}),(0,_.jsx)("div",{onMouseDown:re,className:"group relative w-2 flex-shrink-0 cursor-col-resize bg-slate-800 hover:bg-cyan-600 active:bg-cyan-500 transition-colors flex items-center justify-center",title:"Kod panelini geni\u015Fletmek/daraltmak i\xE7in s\xFCr\xFCkleyin",children:(0,_.jsx)("div",{className:"h-8 w-0.5 rounded bg-slate-600 group-hover:bg-white/80"})}),(0,_.jsxs)("div",{className:"flex-1 relative",children:[(0,_.jsx)(W0,{nodes:Vi,edges:Pt,onNodeMove:j,onHover:o,hoveredInfo:s,resetSignal:N}),ei&&!b&&(0,_.jsx)("div",{className:"absolute inset-0 flex items-center justify-center pointer-events-none px-4",children:(0,_.jsxs)("div",{className:"bg-[#0d1117]/92 border border-emerald-800/60 rounded-xl px-6 py-5 text-center max-w-sm shadow-xl",children:[(0,_.jsx)("p",{className:"text-emerald-400 text-3xl mb-2",children:"\u25B6"}),(0,_.jsx)("p",{className:"text-slate-100 text-sm font-semibold mb-1.5",children:"Bu kod \xE7al\u0131\u015Ft\u0131r\u0131labilir bir programd\u0131r"}),(0,_.jsxs)("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Yukar\u0131daki ye\u015Fil ",(0,_.jsx)("span",{className:"text-emerald-400 font-semibold",children:"\u201CKodu Ad\u0131m Ad\u0131m \xC7al\u0131\u015Ft\u0131r\u201D"})," butonuna bas\u0131n. D\xFC\u011F\xFCmlerin olu\u015Fmas\u0131, pointer hareketleri ve her d\xFC\u011F\xFCm\xFCn HEAP / STACK b\xF6lgesi ad\u0131m ad\u0131m canland\u0131r\u0131lacak."]})]})}),(0,_.jsx)(P0,{hoverInfo:s,nodes:Vi,edges:Pt})]}),b?(0,_.jsx)("div",{className:"flex-shrink-0 w-80 lg:w-96",children:(0,_.jsx)(Rc,{current:pt,stepIdx:c,total:R.length,finished:c>=R.length-1,prev:R[c-1]??null,next:R[c+1]??null})}):(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)("div",{className:`flex-shrink-0 transition-all duration-300 ${d?"w-72 lg:w-80":"w-0"}`,children:(0,_.jsx)(Rk,{isOpen:d,onToggle:()=>y(Q=>!Q),onLoadExample:Kt})}),!d&&(0,_.jsx)(Rk,{isOpen:!1,onToggle:()=>y(!0),onLoadExample:Kt})]})]})]})}var Uk=Ke(ct());(0,Yk.createRoot)(document.getElementById("root")).render((0,Uk.jsx)(Kc,{}));})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
