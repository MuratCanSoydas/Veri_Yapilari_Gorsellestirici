"use strict";(()=>{var Ik=Object.create;var Qu=Object.defineProperty;var Pk=Object.getOwnPropertyDescriptor;var ey=Object.getOwnPropertyNames;var ty=Object.getPrototypeOf,iy=Object.prototype.hasOwnProperty;var Gt=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(n){throw i=[n],n}};var fi=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}},Ia=(e,t)=>{for(var i in t)Qu(e,i,{get:t[i],enumerable:!0})},ny=(e,t,i,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of ey(t))!iy.call(e,a)&&a!==i&&Qu(e,a,{get:()=>t[a],enumerable:!(n=Pk(t,a))||n.enumerable});return e};var Ve=(e,t,i)=>(i=e!=null?Ik(ty(e)):{},ny(t||!e||!e.__esModule?Qu(i,"default",{value:e,enumerable:!0}):i,e));var ud=fi(Ke=>{"use strict";function Iu(e,t){var i=e.length;e.push(t);e:for(;0<i;){var n=i-1>>>1,a=e[n];if(0<lr(a,t))e[n]=t,e[i]=a,i=n;else break e}}function mi(e){return e.length===0?null:e[0]}function ur(e){if(e.length===0)return null;var t=e[0],i=e.pop();if(i!==t){e[0]=i;e:for(var n=0,a=e.length,l=a>>>1;n<l;){var r=2*(n+1)-1,u=e[r],s=r+1,o=e[s];if(0>lr(u,i))s<a&&0>lr(o,u)?(e[n]=o,e[s]=i,n=s):(e[n]=u,e[r]=i,n=r);else if(s<a&&0>lr(o,i))e[n]=o,e[s]=i,n=s;else break e}}return t}function lr(e,t){var i=e.sortIndex-t.sortIndex;return i!==0?i:e.id-t.id}Ke.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Ic=performance,Ke.unstable_now=function(){return Ic.now()}):(Ju=Date,Pc=Ju.now(),Ke.unstable_now=function(){return Ju.now()-Pc});var Ic,Ju,Pc,Ei=[],Qi=[],ay=1,Xt=null,gt=3,Pu=!1,Pa=!1,el=!1,es=!1,id=typeof setTimeout=="function"?setTimeout:null,nd=typeof clearTimeout=="function"?clearTimeout:null,ed=typeof setImmediate<"u"?setImmediate:null;function rr(e){for(var t=mi(Qi);t!==null;){if(t.callback===null)ur(Qi);else if(t.startTime<=e)ur(Qi),t.sortIndex=t.expirationTime,Iu(Ei,t);else break;t=mi(Qi)}}function ts(e){if(el=!1,rr(e),!Pa)if(mi(Ei)!==null)Pa=!0,ta||(ta=!0,ea());else{var t=mi(Qi);t!==null&&is(ts,t.startTime-e)}}var ta=!1,tl=-1,ad=5,ld=-1;function rd(){return es?!0:!(Ke.unstable_now()-ld<ad)}function Fu(){if(es=!1,ta){var e=Ke.unstable_now();ld=e;var t=!0;try{e:{Pa=!1,el&&(el=!1,nd(tl),tl=-1),Pu=!0;var i=gt;try{t:{for(rr(e),Xt=mi(Ei);Xt!==null&&!(Xt.expirationTime>e&&rd());){var n=Xt.callback;if(typeof n=="function"){Xt.callback=null,gt=Xt.priorityLevel;var a=n(Xt.expirationTime<=e);if(e=Ke.unstable_now(),typeof a=="function"){Xt.callback=a,rr(e),t=!0;break t}Xt===mi(Ei)&&ur(Ei),rr(e)}else ur(Ei);Xt=mi(Ei)}if(Xt!==null)t=!0;else{var l=mi(Qi);l!==null&&is(ts,l.startTime-e),t=!1}}break e}finally{Xt=null,gt=i,Pu=!1}t=void 0}}finally{t?ea():ta=!1}}}var ea;typeof ed=="function"?ea=function(){ed(Fu)}:typeof MessageChannel<"u"?(Wu=new MessageChannel,td=Wu.port2,Wu.port1.onmessage=Fu,ea=function(){td.postMessage(null)}):ea=function(){id(Fu,0)};var Wu,td;function is(e,t){tl=id(function(){e(Ke.unstable_now())},t)}Ke.unstable_IdlePriority=5;Ke.unstable_ImmediatePriority=1;Ke.unstable_LowPriority=4;Ke.unstable_NormalPriority=3;Ke.unstable_Profiling=null;Ke.unstable_UserBlockingPriority=2;Ke.unstable_cancelCallback=function(e){e.callback=null};Ke.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ad=0<e?Math.floor(1e3/e):5};Ke.unstable_getCurrentPriorityLevel=function(){return gt};Ke.unstable_next=function(e){switch(gt){case 1:case 2:case 3:var t=3;break;default:t=gt}var i=gt;gt=t;try{return e()}finally{gt=i}};Ke.unstable_requestPaint=function(){es=!0};Ke.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var i=gt;gt=e;try{return t()}finally{gt=i}};Ke.unstable_scheduleCallback=function(e,t,i){var n=Ke.unstable_now();switch(typeof i=="object"&&i!==null?(i=i.delay,i=typeof i=="number"&&0<i?n+i:n):i=n,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=i+a,e={id:ay++,callback:t,priorityLevel:e,startTime:i,expirationTime:a,sortIndex:-1},i>n?(e.sortIndex=i,Iu(Qi,e),mi(Ei)===null&&e===mi(Qi)&&(el?(nd(tl),tl=-1):el=!0,is(ts,i-n))):(e.sortIndex=a,Iu(Ei,e),Pa||Pu||(Pa=!0,ta||(ta=!0,ea()))),e};Ke.unstable_shouldYield=rd;Ke.unstable_wrapCallback=function(e){var t=gt;return function(){var i=gt;gt=t;try{return e.apply(this,arguments)}finally{gt=i}}}});var od=fi((Sb,sd)=>{"use strict";sd.exports=ud()});var vd=fi(ne=>{"use strict";var ls=Symbol.for("react.transitional.element"),ly=Symbol.for("react.portal"),ry=Symbol.for("react.fragment"),uy=Symbol.for("react.strict_mode"),sy=Symbol.for("react.profiler"),oy=Symbol.for("react.consumer"),cy=Symbol.for("react.context"),dy=Symbol.for("react.forward_ref"),fy=Symbol.for("react.suspense"),my=Symbol.for("react.memo"),pd=Symbol.for("react.lazy"),py=Symbol.for("react.activity"),cd=Symbol.iterator;function gy(e){return e===null||typeof e!="object"?null:(e=cd&&e[cd]||e["@@iterator"],typeof e=="function"?e:null)}var gd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},kd=Object.assign,yd={};function na(e,t,i){this.props=e,this.context=t,this.refs=yd,this.updater=i||gd}na.prototype.isReactComponent={};na.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};na.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function hd(){}hd.prototype=na.prototype;function rs(e,t,i){this.props=e,this.context=t,this.refs=yd,this.updater=i||gd}var us=rs.prototype=new hd;us.constructor=rs;kd(us,na.prototype);us.isPureReactComponent=!0;var dd=Array.isArray;function as(){}var Be={H:null,A:null,T:null,S:null},bd=Object.prototype.hasOwnProperty;function ss(e,t,i){var n=i.ref;return{$$typeof:ls,type:e,key:t,ref:n!==void 0?n:null,props:i}}function ky(e,t){return ss(e.type,t,e.props)}function os(e){return typeof e=="object"&&e!==null&&e.$$typeof===ls}function yy(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(i){return t[i]})}var fd=/\/+/g;function ns(e,t){return typeof e=="object"&&e!==null&&e.key!=null?yy(""+e.key):t.toString(36)}function hy(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(as,as):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function ia(e,t,i,n,a){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(l){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case ls:case ly:r=!0;break;case pd:return r=e._init,ia(r(e._payload),t,i,n,a)}}if(r)return a=a(e),r=n===""?"."+ns(e,0):n,dd(a)?(i="",r!=null&&(i=r.replace(fd,"$&/")+"/"),ia(a,t,i,"",function(o){return o})):a!=null&&(os(a)&&(a=ky(a,i+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(fd,"$&/")+"/")+r)),t.push(a)),1;r=0;var u=n===""?".":n+":";if(dd(e))for(var s=0;s<e.length;s++)n=e[s],l=u+ns(n,s),r+=ia(n,t,i,l,a);else if(s=gy(e),typeof s=="function")for(e=s.call(e),s=0;!(n=e.next()).done;)n=n.value,l=u+ns(n,s++),r+=ia(n,t,i,l,a);else if(l==="object"){if(typeof e.then=="function")return ia(hy(e),t,i,n,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function sr(e,t,i){if(e==null)return e;var n=[],a=0;return ia(e,n,"","",function(l){return t.call(i,l,a++)}),n}function by(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i)},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var md=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},vy={map:sr,forEach:function(e,t,i){sr(e,function(){t.apply(this,arguments)},i)},count:function(e){var t=0;return sr(e,function(){t++}),t},toArray:function(e){return sr(e,function(t){return t})||[]},only:function(e){if(!os(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ne.Activity=py;ne.Children=vy;ne.Component=na;ne.Fragment=ry;ne.Profiler=sy;ne.PureComponent=rs;ne.StrictMode=uy;ne.Suspense=fy;ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Be;ne.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Be.H.useMemoCache(e)}};ne.cache=function(e){return function(){return e.apply(null,arguments)}};ne.cacheSignal=function(){return null};ne.cloneElement=function(e,t,i){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=kd({},e.props),a=e.key;if(t!=null)for(l in t.key!==void 0&&(a=""+t.key),t)!bd.call(t,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&t.ref===void 0||(n[l]=t[l]);var l=arguments.length-2;if(l===1)n.children=i;else if(1<l){for(var r=Array(l),u=0;u<l;u++)r[u]=arguments[u+2];n.children=r}return ss(e.type,a,n)};ne.createContext=function(e){return e={$$typeof:cy,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:oy,_context:e},e};ne.createElement=function(e,t,i){var n,a={},l=null;if(t!=null)for(n in t.key!==void 0&&(l=""+t.key),t)bd.call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(a[n]=t[n]);var r=arguments.length-2;if(r===1)a.children=i;else if(1<r){for(var u=Array(r),s=0;s<r;s++)u[s]=arguments[s+2];a.children=u}if(e&&e.defaultProps)for(n in r=e.defaultProps,r)a[n]===void 0&&(a[n]=r[n]);return ss(e,l,a)};ne.createRef=function(){return{current:null}};ne.forwardRef=function(e){return{$$typeof:dy,render:e}};ne.isValidElement=os;ne.lazy=function(e){return{$$typeof:pd,_payload:{_status:-1,_result:e},_init:by}};ne.memo=function(e,t){return{$$typeof:my,type:e,compare:t===void 0?null:t}};ne.startTransition=function(e){var t=Be.T,i={};Be.T=i;try{var n=e(),a=Be.S;a!==null&&a(i,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(as,md)}catch(l){md(l)}finally{t!==null&&i.types!==null&&(t.types=i.types),Be.T=t}};ne.unstable_useCacheRefresh=function(){return Be.H.useCacheRefresh()};ne.use=function(e){return Be.H.use(e)};ne.useActionState=function(e,t,i){return Be.H.useActionState(e,t,i)};ne.useCallback=function(e,t){return Be.H.useCallback(e,t)};ne.useContext=function(e){return Be.H.useContext(e)};ne.useDebugValue=function(){};ne.useDeferredValue=function(e,t){return Be.H.useDeferredValue(e,t)};ne.useEffect=function(e,t){return Be.H.useEffect(e,t)};ne.useEffectEvent=function(e){return Be.H.useEffectEvent(e)};ne.useId=function(){return Be.H.useId()};ne.useImperativeHandle=function(e,t,i){return Be.H.useImperativeHandle(e,t,i)};ne.useInsertionEffect=function(e,t){return Be.H.useInsertionEffect(e,t)};ne.useLayoutEffect=function(e,t){return Be.H.useLayoutEffect(e,t)};ne.useMemo=function(e,t){return Be.H.useMemo(e,t)};ne.useOptimistic=function(e,t){return Be.H.useOptimistic(e,t)};ne.useReducer=function(e,t,i){return Be.H.useReducer(e,t,i)};ne.useRef=function(e){return Be.H.useRef(e)};ne.useState=function(e){return Be.H.useState(e)};ne.useSyncExternalStore=function(e,t,i){return Be.H.useSyncExternalStore(e,t,i)};ne.useTransition=function(){return Be.H.useTransition()};ne.version="19.2.8"});var zi=fi((Eb,xd)=>{"use strict";xd.exports=vd()});var Dd=fi(yt=>{"use strict";var xy=zi();function Sd(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ji(){}var kt={d:{f:Ji,r:function(){throw Error(Sd(522))},D:Ji,C:Ji,L:Ji,m:Ji,X:Ji,S:Ji,M:Ji},p:0,findDOMNode:null},Sy=Symbol.for("react.portal");function Dy(e,t,i){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Sy,key:n==null?null:""+n,children:e,containerInfo:t,implementation:i}}var il=xy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function or(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}yt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=kt;yt.createPortal=function(e,t){var i=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Sd(299));return Dy(e,t,null,i)};yt.flushSync=function(e){var t=il.T,i=kt.p;try{if(il.T=null,kt.p=2,e)return e()}finally{il.T=t,kt.p=i,kt.d.f()}};yt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,kt.d.C(e,t))};yt.prefetchDNS=function(e){typeof e=="string"&&kt.d.D(e)};yt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var i=t.as,n=or(i,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,l=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;i==="style"?kt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:n,integrity:a,fetchPriority:l}):i==="script"&&kt.d.X(e,{crossOrigin:n,integrity:a,fetchPriority:l,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};yt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var i=or(t.as,t.crossOrigin);kt.d.M(e,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&kt.d.M(e)};yt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var i=t.as,n=or(i,t.crossOrigin);kt.d.L(e,i,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};yt.preloadModule=function(e,t){if(typeof e=="string")if(t){var i=or(t.as,t.crossOrigin);kt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else kt.d.m(e)};yt.requestFormReset=function(e){kt.d.r(e)};yt.unstable_batchedUpdates=function(e,t){return e(t)};yt.useFormState=function(e,t,i){return il.H.useFormState(e,t,i)};yt.useFormStatus=function(){return il.H.useHostTransitionStatus()};yt.version="19.2.8"});var Ad=fi((Ab,zd)=>{"use strict";function Ed(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ed)}catch(e){console.error(e)}}Ed(),zd.exports=Dd()});var Hg=fi(Ru=>{"use strict";var et=od(),Pf=zi(),Ey=Ad();function A(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function em(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Vl(e){var t=e,i=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(i=t.return),e=t.return;while(e)}return t.tag===3?i:null}function tm(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function im(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Td(e){if(Vl(e)!==e)throw Error(A(188))}function zy(e){var t=e.alternate;if(!t){if(t=Vl(e),t===null)throw Error(A(188));return t!==e?null:e}for(var i=e,n=t;;){var a=i.return;if(a===null)break;var l=a.alternate;if(l===null){if(n=a.return,n!==null){i=n;continue}break}if(a.child===l.child){for(l=a.child;l;){if(l===i)return Td(a),e;if(l===n)return Td(a),t;l=l.sibling}throw Error(A(188))}if(i.return!==n.return)i=a,n=l;else{for(var r=!1,u=a.child;u;){if(u===i){r=!0,i=a,n=l;break}if(u===n){r=!0,n=a,i=l;break}u=u.sibling}if(!r){for(u=l.child;u;){if(u===i){r=!0,i=l,n=a;break}if(u===n){r=!0,n=l,i=a;break}u=u.sibling}if(!r)throw Error(A(189))}}if(i.alternate!==n)throw Error(A(190))}if(i.tag!==3)throw Error(A(188));return i.stateNode.current===i?e:t}function nm(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=nm(e),t!==null)return t;e=e.sibling}return null}var Ue=Object.assign,Ay=Symbol.for("react.element"),cr=Symbol.for("react.transitional.element"),cl=Symbol.for("react.portal"),oa=Symbol.for("react.fragment"),am=Symbol.for("react.strict_mode"),qs=Symbol.for("react.profiler"),lm=Symbol.for("react.consumer"),Ci=Symbol.for("react.context"),Ho=Symbol.for("react.forward_ref"),Gs=Symbol.for("react.suspense"),Xs=Symbol.for("react.suspense_list"),Ko=Symbol.for("react.memo"),Fi=Symbol.for("react.lazy"),Zs=Symbol.for("react.activity"),Ty=Symbol.for("react.memo_cache_sentinel"),Nd=Symbol.iterator;function nl(e){return e===null||typeof e!="object"?null:(e=Nd&&e[Nd]||e["@@iterator"],typeof e=="function"?e:null)}var Ny=Symbol.for("react.client.reference");function $s(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ny?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case oa:return"Fragment";case qs:return"Profiler";case am:return"StrictMode";case Gs:return"Suspense";case Xs:return"SuspenseList";case Zs:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case cl:return"Portal";case Ci:return e.displayName||"Context";case lm:return(e._context.displayName||"Context")+".Consumer";case Ho:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ko:return t=e.displayName||null,t!==null?t:$s(e.type)||"Memo";case Fi:t=e._payload,e=e._init;try{return $s(e(t))}catch{}}return null}var dl=Array.isArray,F=Pf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Se=Ey.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Rn={pending:!1,data:null,method:null,action:null},Qs=[],ca=-1;function hi(e){return{current:e}}function lt(e){0>ca||(e.current=Qs[ca],Qs[ca]=null,ca--)}function Le(e,t){ca++,Qs[ca]=e.current,e.current=t}var yi=hi(null),Nl=hi(null),sn=hi(null),qr=hi(null);function Gr(e,t){switch(Le(sn,t),Le(Nl,e),Le(yi,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?_f(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=_f(t),e=zg(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}lt(yi),Le(yi,e)}function Na(){lt(yi),lt(Nl),lt(sn)}function Js(e){e.memoizedState!==null&&Le(qr,e);var t=yi.current,i=zg(t,e.type);t!==i&&(Le(Nl,e),Le(yi,i))}function Xr(e){Nl.current===e&&(lt(yi),lt(Nl)),qr.current===e&&(lt(qr),Hl._currentValue=Rn)}var cs,Md;function wn(e){if(cs===void 0)try{throw Error()}catch(i){var t=i.stack.trim().match(/\n( *(at )?)/);cs=t&&t[1]||"",Md=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+cs+e+Md}var ds=!1;function fs(e,t){if(!e||ds)return"";ds=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(g){var p=g}Reflect.construct(e,[],h)}else{try{h.call()}catch(g){p=g}e.call(h.prototype)}}else{try{throw Error()}catch(g){p=g}(h=e())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(g){if(g&&p&&typeof g.stack=="string")return[g.stack,p.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=n.DetermineComponentFrameRoot(),r=l[0],u=l[1];if(r&&u){var s=r.split(`
`),o=u.split(`
`);for(a=n=0;n<s.length&&!s[n].includes("DetermineComponentFrameRoot");)n++;for(;a<o.length&&!o[a].includes("DetermineComponentFrameRoot");)a++;if(n===s.length||a===o.length)for(n=s.length-1,a=o.length-1;1<=n&&0<=a&&s[n]!==o[a];)a--;for(;1<=n&&0<=a;n--,a--)if(s[n]!==o[a]){if(n!==1||a!==1)do if(n--,a--,0>a||s[n]!==o[a]){var d=`
`+s[n].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=n&&0<=a);break}}}finally{ds=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?wn(i):""}function My(e,t){switch(e.tag){case 26:case 27:case 5:return wn(e.type);case 16:return wn("Lazy");case 13:return e.child!==t&&t!==null?wn("Suspense Fallback"):wn("Suspense");case 19:return wn("SuspenseList");case 0:case 15:return fs(e.type,!1);case 11:return fs(e.type.render,!1);case 1:return fs(e.type,!0);case 31:return wn("Activity");default:return""}}function wd(e){try{var t="",i=null;do t+=My(e,i),i=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Fs=Object.prototype.hasOwnProperty,jo=et.unstable_scheduleCallback,ms=et.unstable_cancelCallback,wy=et.unstable_shouldYield,Ly=et.unstable_requestPaint,_t=et.unstable_now,Oy=et.unstable_getCurrentPriorityLevel,rm=et.unstable_ImmediatePriority,um=et.unstable_UserBlockingPriority,Zr=et.unstable_NormalPriority,Cy=et.unstable_LowPriority,sm=et.unstable_IdlePriority,Ry=et.log,By=et.unstable_setDisableYieldValue,ql=null,Yt=null;function nn(e){if(typeof Ry=="function"&&By(e),Yt&&typeof Yt.setStrictMode=="function")try{Yt.setStrictMode(ql,e)}catch{}}var Ut=Math.clz32?Math.clz32:Uy,_y=Math.log,Yy=Math.LN2;function Uy(e){return e>>>=0,e===0?32:31-(_y(e)/Yy|0)|0}var dr=256,fr=262144,mr=4194304;function Ln(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function hu(e,t,i){var n=e.pendingLanes;if(n===0)return 0;var a=0,l=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var u=n&134217727;return u!==0?(n=u&~l,n!==0?a=Ln(n):(r&=u,r!==0?a=Ln(r):i||(i=u&~e,i!==0&&(a=Ln(i))))):(u=n&~l,u!==0?a=Ln(u):r!==0?a=Ln(r):i||(i=n&~e,i!==0&&(a=Ln(i)))),a===0?0:t!==0&&t!==a&&(t&l)===0&&(l=a&-a,i=t&-t,l>=i||l===32&&(i&4194048)!==0)?t:a}function Gl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Hy(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function om(){var e=mr;return mr<<=1,(mr&62914560)===0&&(mr=4194304),e}function ps(e){for(var t=[],i=0;31>i;i++)t.push(e);return t}function Xl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ky(e,t,i,n,a,l){var r=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var u=e.entanglements,s=e.expirationTimes,o=e.hiddenUpdates;for(i=r&~i;0<i;){var d=31-Ut(i),h=1<<d;u[d]=0,s[d]=-1;var p=o[d];if(p!==null)for(o[d]=null,d=0;d<p.length;d++){var g=p[d];g!==null&&(g.lane&=-536870913)}i&=~h}n!==0&&cm(e,n,0),l!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=l&~(r&~t))}function cm(e,t,i){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-Ut(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|i&261930}function dm(e,t){var i=e.entangledLanes|=t;for(e=e.entanglements;i;){var n=31-Ut(i),a=1<<n;a&t|e[n]&t&&(e[n]|=t),i&=~a}}function fm(e,t){var i=t&-t;return i=(i&42)!==0?1:Vo(i),(i&(e.suspendedLanes|t))!==0?0:i}function Vo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function qo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function mm(){var e=Se.p;return e!==0?e:(e=window.event,e===void 0?32:_g(e.type))}function Ld(e,t){var i=Se.p;try{return Se.p=e,t()}finally{Se.p=i}}var xn=Math.random().toString(36).slice(2),ut="__reactFiber$"+xn,zt="__reactProps$"+xn,Ha="__reactContainer$"+xn,Ws="__reactEvents$"+xn,jy="__reactListeners$"+xn,Vy="__reactHandles$"+xn,Od="__reactResources$"+xn,Zl="__reactMarker$"+xn;function Go(e){delete e[ut],delete e[zt],delete e[Ws],delete e[jy],delete e[Vy]}function da(e){var t=e[ut];if(t)return t;for(var i=e.parentNode;i;){if(t=i[Ha]||i[ut]){if(i=t.alternate,t.child!==null||i!==null&&i.child!==null)for(e=jf(e);e!==null;){if(i=e[ut])return i;e=jf(e)}return t}e=i,i=e.parentNode}return null}function Ka(e){if(e=e[ut]||e[Ha]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function fl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(A(33))}function xa(e){var t=e[Od];return t||(t=e[Od]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function at(e){e[Zl]=!0}var pm=new Set,gm={};function Gn(e,t){Ma(e,t),Ma(e+"Capture",t)}function Ma(e,t){for(gm[e]=t,e=0;e<t.length;e++)pm.add(t[e])}var qy=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cd={},Rd={};function Gy(e){return Fs.call(Rd,e)?!0:Fs.call(Cd,e)?!1:qy.test(e)?Rd[e]=!0:(Cd[e]=!0,!1)}function Nr(e,t,i){if(Gy(t))if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+i)}}function pr(e,t,i){if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+i)}}function Ai(e,t,i,n){if(n===null)e.removeAttribute(i);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(t,i,""+n)}}function $t(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function km(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Xy(e,t,i){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(r){i=""+r,l.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(r){i=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Is(e){if(!e._valueTracker){var t=km(e)?"checked":"value";e._valueTracker=Xy(e,t,""+e[t])}}function ym(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var i=t.getValue(),n="";return e&&(n=km(e)?e.checked?"true":"false":e.value),e=n,e!==i?(t.setValue(e),!0):!1}function $r(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Zy=/[\n"\\]/g;function Ft(e){return e.replace(Zy,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ps(e,t,i,n,a,l,r,u){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+$t(t)):e.value!==""+$t(t)&&(e.value=""+$t(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?eo(e,r,$t(t)):i!=null?eo(e,r,$t(i)):n!=null&&e.removeAttribute("value"),a==null&&l!=null&&(e.defaultChecked=!!l),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.name=""+$t(u):e.removeAttribute("name")}function hm(e,t,i,n,a,l,r,u){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||i!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){Is(e);return}i=i!=null?""+$t(i):"",t=t!=null?""+$t(t):i,u||t===e.value||(e.value=t),e.defaultValue=t}n=n??a,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=u?e.checked:!!n,e.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Is(e)}function eo(e,t,i){t==="number"&&$r(e.ownerDocument)===e||e.defaultValue===""+i||(e.defaultValue=""+i)}function Sa(e,t,i,n){if(e=e.options,t){t={};for(var a=0;a<i.length;a++)t["$"+i[a]]=!0;for(i=0;i<e.length;i++)a=t.hasOwnProperty("$"+e[i].value),e[i].selected!==a&&(e[i].selected=a),a&&n&&(e[i].defaultSelected=!0)}else{for(i=""+$t(i),t=null,a=0;a<e.length;a++){if(e[a].value===i){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function bm(e,t,i){if(t!=null&&(t=""+$t(t),t!==e.value&&(e.value=t),i==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=i!=null?""+$t(i):""}function vm(e,t,i,n){if(t==null){if(n!=null){if(i!=null)throw Error(A(92));if(dl(n)){if(1<n.length)throw Error(A(93));n=n[0]}i=n}i==null&&(i=""),t=i}i=$t(t),e.defaultValue=i,n=e.textContent,n===i&&n!==""&&n!==null&&(e.value=n),Is(e)}function wa(e,t){if(t){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=t;return}}e.textContent=t}var $y=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Bd(e,t,i){var n=t.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,i):typeof i!="number"||i===0||$y.has(t)?t==="float"?e.cssFloat=i:e[t]=(""+i).trim():e[t]=i+"px"}function xm(e,t,i){if(t!=null&&typeof t!="object")throw Error(A(62));if(e=e.style,i!=null){for(var n in i)!i.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var a in t)n=t[a],t.hasOwnProperty(a)&&i[a]!==n&&Bd(e,a,n)}else for(var l in t)t.hasOwnProperty(l)&&Bd(e,l,t[l])}function Xo(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Qy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Jy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Mr(e){return Jy.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ri(){}var to=null;function Zo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fa=null,Da=null;function _d(e){var t=Ka(e);if(t&&(e=t.stateNode)){var i=e[zt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ps(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),t=i.name,i.type==="radio"&&t!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+Ft(""+t)+'"][type="radio"]'),t=0;t<i.length;t++){var n=i[t];if(n!==e&&n.form===e.form){var a=n[zt]||null;if(!a)throw Error(A(90));Ps(n,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<i.length;t++)n=i[t],n.form===e.form&&ym(n)}break e;case"textarea":bm(e,i.value,i.defaultValue);break e;case"select":t=i.value,t!=null&&Sa(e,!!i.multiple,t,!1)}}}var gs=!1;function Sm(e,t,i){if(gs)return e(t,i);gs=!0;try{var n=e(t);return n}finally{if(gs=!1,(fa!==null||Da!==null)&&(wu(),fa&&(t=fa,e=Da,Da=fa=null,_d(t),e)))for(t=0;t<e.length;t++)_d(e[t])}}function Ml(e,t){var i=e.stateNode;if(i===null)return null;var n=i[zt]||null;if(n===null)return null;i=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(A(231,t,typeof i));return i}var Hi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),io=!1;if(Hi)try{aa={},Object.defineProperty(aa,"passive",{get:function(){io=!0}}),window.addEventListener("test",aa,aa),window.removeEventListener("test",aa,aa)}catch{io=!1}var aa,an=null,$o=null,wr=null;function Dm(){if(wr)return wr;var e,t=$o,i=t.length,n,a="value"in an?an.value:an.textContent,l=a.length;for(e=0;e<i&&t[e]===a[e];e++);var r=i-e;for(n=1;n<=r&&t[i-n]===a[l-n];n++);return wr=a.slice(e,1<n?1-n:void 0)}function Lr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function gr(){return!0}function Yd(){return!1}function At(e){function t(i,n,a,l,r){this._reactName=i,this._targetInst=a,this.type=n,this.nativeEvent=l,this.target=r,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(i=e[u],this[u]=i?i(l):l[u]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?gr:Yd,this.isPropagationStopped=Yd,this}return Ue(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=gr)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=gr)},persist:function(){},isPersistent:gr}),t}var Xn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bu=At(Xn),$l=Ue({},Xn,{view:0,detail:0}),Fy=At($l),ks,ys,al,vu=Ue({},$l,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==al&&(al&&e.type==="mousemove"?(ks=e.screenX-al.screenX,ys=e.screenY-al.screenY):ys=ks=0,al=e),ks)},movementY:function(e){return"movementY"in e?e.movementY:ys}}),Ud=At(vu),Wy=Ue({},vu,{dataTransfer:0}),Iy=At(Wy),Py=Ue({},$l,{relatedTarget:0}),hs=At(Py),eh=Ue({},Xn,{animationName:0,elapsedTime:0,pseudoElement:0}),th=At(eh),ih=Ue({},Xn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),nh=At(ih),ah=Ue({},Xn,{data:0}),Hd=At(ah),lh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},rh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},uh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=uh[e])?!!t[e]:!1}function Qo(){return sh}var oh=Ue({},$l,{key:function(e){if(e.key){var t=lh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Lr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?rh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qo,charCode:function(e){return e.type==="keypress"?Lr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Lr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ch=At(oh),dh=Ue({},vu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Kd=At(dh),fh=Ue({},$l,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qo}),mh=At(fh),ph=Ue({},Xn,{propertyName:0,elapsedTime:0,pseudoElement:0}),gh=At(ph),kh=Ue({},vu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),yh=At(kh),hh=Ue({},Xn,{newState:0,oldState:0}),bh=At(hh),vh=[9,13,27,32],Jo=Hi&&"CompositionEvent"in window,gl=null;Hi&&"documentMode"in document&&(gl=document.documentMode);var xh=Hi&&"TextEvent"in window&&!gl,Em=Hi&&(!Jo||gl&&8<gl&&11>=gl),jd=" ",Vd=!1;function zm(e,t){switch(e){case"keyup":return vh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Am(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ma=!1;function Sh(e,t){switch(e){case"compositionend":return Am(t);case"keypress":return t.which!==32?null:(Vd=!0,jd);case"textInput":return e=t.data,e===jd&&Vd?null:e;default:return null}}function Dh(e,t){if(ma)return e==="compositionend"||!Jo&&zm(e,t)?(e=Dm(),wr=$o=an=null,ma=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Em&&t.locale!=="ko"?null:t.data;default:return null}}var Eh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Eh[e.type]:t==="textarea"}function Tm(e,t,i,n){fa?Da?Da.push(n):Da=[n]:fa=n,t=du(t,"onChange"),0<t.length&&(i=new bu("onChange","change",null,i,n),e.push({event:i,listeners:t}))}var kl=null,wl=null;function zh(e){Sg(e,0)}function xu(e){var t=fl(e);if(ym(t))return e}function Gd(e,t){if(e==="change")return t}var Nm=!1;Hi&&(Hi?(yr="oninput"in document,yr||(bs=document.createElement("div"),bs.setAttribute("oninput","return;"),yr=typeof bs.oninput=="function"),kr=yr):kr=!1,Nm=kr&&(!document.documentMode||9<document.documentMode));var kr,yr,bs;function Xd(){kl&&(kl.detachEvent("onpropertychange",Mm),wl=kl=null)}function Mm(e){if(e.propertyName==="value"&&xu(wl)){var t=[];Tm(t,wl,e,Zo(e)),Sm(zh,t)}}function Ah(e,t,i){e==="focusin"?(Xd(),kl=t,wl=i,kl.attachEvent("onpropertychange",Mm)):e==="focusout"&&Xd()}function Th(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return xu(wl)}function Nh(e,t){if(e==="click")return xu(t)}function Mh(e,t){if(e==="input"||e==="change")return xu(t)}function wh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Kt=typeof Object.is=="function"?Object.is:wh;function Ll(e,t){if(Kt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var i=Object.keys(e),n=Object.keys(t);if(i.length!==n.length)return!1;for(n=0;n<i.length;n++){var a=i[n];if(!Fs.call(t,a)||!Kt(e[a],t[a]))return!1}return!0}function Zd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $d(e,t){var i=Zd(e);e=0;for(var n;i;){if(i.nodeType===3){if(n=e+i.textContent.length,e<=t&&n>=t)return{node:i,offset:t-e};e=n}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=Zd(i)}}function wm(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?wm(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Lm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=$r(e.document);t instanceof e.HTMLIFrameElement;){try{var i=typeof t.contentWindow.location.href=="string"}catch{i=!1}if(i)e=t.contentWindow;else break;t=$r(e.document)}return t}function Fo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Lh=Hi&&"documentMode"in document&&11>=document.documentMode,pa=null,no=null,yl=null,ao=!1;function Qd(e,t,i){var n=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;ao||pa==null||pa!==$r(n)||(n=pa,"selectionStart"in n&&Fo(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),yl&&Ll(yl,n)||(yl=n,n=du(no,"onSelect"),0<n.length&&(t=new bu("onSelect","select",null,t,i),e.push({event:t,listeners:n}),t.target=pa)))}function Mn(e,t){var i={};return i[e.toLowerCase()]=t.toLowerCase(),i["Webkit"+e]="webkit"+t,i["Moz"+e]="moz"+t,i}var ga={animationend:Mn("Animation","AnimationEnd"),animationiteration:Mn("Animation","AnimationIteration"),animationstart:Mn("Animation","AnimationStart"),transitionrun:Mn("Transition","TransitionRun"),transitionstart:Mn("Transition","TransitionStart"),transitioncancel:Mn("Transition","TransitionCancel"),transitionend:Mn("Transition","TransitionEnd")},vs={},Om={};Hi&&(Om=document.createElement("div").style,"AnimationEvent"in window||(delete ga.animationend.animation,delete ga.animationiteration.animation,delete ga.animationstart.animation),"TransitionEvent"in window||delete ga.transitionend.transition);function Zn(e){if(vs[e])return vs[e];if(!ga[e])return e;var t=ga[e],i;for(i in t)if(t.hasOwnProperty(i)&&i in Om)return vs[e]=t[i];return e}var Cm=Zn("animationend"),Rm=Zn("animationiteration"),Bm=Zn("animationstart"),Oh=Zn("transitionrun"),Ch=Zn("transitionstart"),Rh=Zn("transitioncancel"),_m=Zn("transitionend"),Ym=new Map,lo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");lo.push("scrollEnd");function ui(e,t){Ym.set(e,t),Gn(t,[e])}var Qr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Zt=[],ka=0,Wo=0;function Su(){for(var e=ka,t=Wo=ka=0;t<e;){var i=Zt[t];Zt[t++]=null;var n=Zt[t];Zt[t++]=null;var a=Zt[t];Zt[t++]=null;var l=Zt[t];if(Zt[t++]=null,n!==null&&a!==null){var r=n.pending;r===null?a.next=a:(a.next=r.next,r.next=a),n.pending=a}l!==0&&Um(i,a,l)}}function Du(e,t,i,n){Zt[ka++]=e,Zt[ka++]=t,Zt[ka++]=i,Zt[ka++]=n,Wo|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Io(e,t,i,n){return Du(e,t,i,n),Jr(e)}function $n(e,t){return Du(e,null,null,t),Jr(e)}function Um(e,t,i){e.lanes|=i;var n=e.alternate;n!==null&&(n.lanes|=i);for(var a=!1,l=e.return;l!==null;)l.childLanes|=i,n=l.alternate,n!==null&&(n.childLanes|=i),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(a=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,a&&t!==null&&(a=31-Ut(i),e=l.hiddenUpdates,n=e[a],n===null?e[a]=[t]:n.push(t),t.lane=i|536870912),l):null}function Jr(e){if(50<Al)throw Al=0,To=null,Error(A(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ya={};function Bh(e,t,i,n){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Rt(e,t,i,n){return new Bh(e,t,i,n)}function Po(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _i(e,t){var i=e.alternate;return i===null?(i=Rt(e.tag,t,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=t,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&65011712,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,t=e.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function Hm(e,t){e.flags&=65011714;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,t=i.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Or(e,t,i,n,a,l){var r=0;if(n=e,typeof e=="function")Po(e)&&(r=1);else if(typeof e=="string")r=U0(e,i,yi.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Zs:return e=Rt(31,i,t,a),e.elementType=Zs,e.lanes=l,e;case oa:return Bn(i.children,a,l,t);case am:r=8,a|=24;break;case qs:return e=Rt(12,i,t,a|2),e.elementType=qs,e.lanes=l,e;case Gs:return e=Rt(13,i,t,a),e.elementType=Gs,e.lanes=l,e;case Xs:return e=Rt(19,i,t,a),e.elementType=Xs,e.lanes=l,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ci:r=10;break e;case lm:r=9;break e;case Ho:r=11;break e;case Ko:r=14;break e;case Fi:r=16,n=null;break e}r=29,i=Error(A(130,e===null?"null":typeof e,"")),n=null}return t=Rt(r,i,t,a),t.elementType=e,t.type=n,t.lanes=l,t}function Bn(e,t,i,n){return e=Rt(7,e,n,t),e.lanes=i,e}function xs(e,t,i){return e=Rt(6,e,null,t),e.lanes=i,e}function Km(e){var t=Rt(18,null,null,0);return t.stateNode=e,t}function Ss(e,t,i){return t=Rt(4,e.children!==null?e.children:[],e.key,t),t.lanes=i,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Jd=new WeakMap;function Wt(e,t){if(typeof e=="object"&&e!==null){var i=Jd.get(e);return i!==void 0?i:(t={value:e,source:t,stack:wd(t)},Jd.set(e,t),t)}return{value:e,source:t,stack:wd(t)}}var ha=[],ba=0,Fr=null,Ol=0,Qt=[],Jt=0,yn=null,pi=1,gi="";function Li(e,t){ha[ba++]=Ol,ha[ba++]=Fr,Fr=e,Ol=t}function jm(e,t,i){Qt[Jt++]=pi,Qt[Jt++]=gi,Qt[Jt++]=yn,yn=e;var n=pi;e=gi;var a=32-Ut(n)-1;n&=~(1<<a),i+=1;var l=32-Ut(t)+a;if(30<l){var r=a-a%5;l=(n&(1<<r)-1).toString(32),n>>=r,a-=r,pi=1<<32-Ut(t)+a|i<<a|n,gi=l+e}else pi=1<<l|i<<a|n,gi=e}function ec(e){e.return!==null&&(Li(e,1),jm(e,1,0))}function tc(e){for(;e===Fr;)Fr=ha[--ba],ha[ba]=null,Ol=ha[--ba],ha[ba]=null;for(;e===yn;)yn=Qt[--Jt],Qt[Jt]=null,gi=Qt[--Jt],Qt[Jt]=null,pi=Qt[--Jt],Qt[Jt]=null}function Vm(e,t){Qt[Jt++]=pi,Qt[Jt++]=gi,Qt[Jt++]=yn,pi=t.id,gi=t.overflow,yn=e}var st=null,Ye=null,ke=!1,on=null,It=!1,ro=Error(A(519));function hn(e){var t=Error(A(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Cl(Wt(t,e)),ro}function Fd(e){var t=e.stateNode,i=e.type,n=e.memoizedProps;switch(t[ut]=e,t[zt]=n,i){case"dialog":de("cancel",t),de("close",t);break;case"iframe":case"object":case"embed":de("load",t);break;case"video":case"audio":for(i=0;i<Yl.length;i++)de(Yl[i],t);break;case"source":de("error",t);break;case"img":case"image":case"link":de("error",t),de("load",t);break;case"details":de("toggle",t);break;case"input":de("invalid",t),hm(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":de("invalid",t);break;case"textarea":de("invalid",t),vm(t,n.value,n.defaultValue,n.children)}i=n.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||t.textContent===""+i||n.suppressHydrationWarning===!0||Eg(t.textContent,i)?(n.popover!=null&&(de("beforetoggle",t),de("toggle",t)),n.onScroll!=null&&de("scroll",t),n.onScrollEnd!=null&&de("scrollend",t),n.onClick!=null&&(t.onclick=Ri),t=!0):t=!1,t||hn(e,!0)}function Wd(e){for(st=e.return;st;)switch(st.tag){case 5:case 31:case 13:It=!1;return;case 27:case 3:It=!0;return;default:st=st.return}}function la(e){if(e!==st)return!1;if(!ke)return Wd(e),ke=!0,!1;var t=e.tag,i;if((i=t!==3&&t!==27)&&((i=t===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||Oo(e.type,e.memoizedProps)),i=!i),i&&Ye&&hn(e),Wd(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(317));Ye=Kf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(317));Ye=Kf(e)}else t===27?(t=Ye,Sn(e.type)?(e=_o,_o=null,Ye=e):Ye=t):Ye=st?ei(e.stateNode.nextSibling):null;return!0}function Hn(){Ye=st=null,ke=!1}function Ds(){var e=on;return e!==null&&(Dt===null?Dt=e:Dt.push.apply(Dt,e),on=null),e}function Cl(e){on===null?on=[e]:on.push(e)}var uo=hi(null),Qn=null,Bi=null;function Ii(e,t,i){Le(uo,t._currentValue),t._currentValue=i}function Yi(e){e._currentValue=uo.current,lt(uo)}function so(e,t,i){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===i)break;e=e.return}}function oo(e,t,i,n){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var l=a.dependencies;if(l!==null){var r=a.child;l=l.firstContext;e:for(;l!==null;){var u=l;l=a;for(var s=0;s<t.length;s++)if(u.context===t[s]){l.lanes|=i,u=l.alternate,u!==null&&(u.lanes|=i),so(l.return,i,e),n||(r=null);break e}l=u.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(A(341));r.lanes|=i,l=r.alternate,l!==null&&(l.lanes|=i),so(r,i,e),r=null}else r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===e){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function ja(e,t,i,n){e=null;for(var a=t,l=!1;a!==null;){if(!l){if((a.flags&524288)!==0)l=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(A(387));if(r=r.memoizedProps,r!==null){var u=a.type;Kt(a.pendingProps.value,r.value)||(e!==null?e.push(u):e=[u])}}else if(a===qr.current){if(r=a.alternate,r===null)throw Error(A(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(Hl):e=[Hl])}a=a.return}e!==null&&oo(t,e,i,n),t.flags|=262144}function Wr(e){for(e=e.firstContext;e!==null;){if(!Kt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Kn(e){Qn=e,Bi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ot(e){return qm(Qn,e)}function hr(e,t){return Qn===null&&Kn(e),qm(e,t)}function qm(e,t){var i=t._currentValue;if(t={context:t,memoizedValue:i,next:null},Bi===null){if(e===null)throw Error(A(308));Bi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Bi=Bi.next=t;return i}var _h=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(i,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(i){return i()})}},Yh=et.unstable_scheduleCallback,Uh=et.unstable_NormalPriority,Fe={$$typeof:Ci,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ic(){return{controller:new _h,data:new Map,refCount:0}}function Ql(e){e.refCount--,e.refCount===0&&Yh(Uh,function(){e.controller.abort()})}var hl=null,co=0,La=0,Ea=null;function Hh(e,t){if(hl===null){var i=hl=[];co=0,La=Tc(),Ea={status:"pending",value:void 0,then:function(n){i.push(n)}}}return co++,t.then(Id,Id),t}function Id(){if(--co===0&&hl!==null){Ea!==null&&(Ea.status="fulfilled");var e=hl;hl=null,La=0,Ea=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Kh(e,t){var i=[],n={status:"pending",value:null,reason:null,then:function(a){i.push(a)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var a=0;a<i.length;a++)(0,i[a])(t)},function(a){for(n.status="rejected",n.reason=a,a=0;a<i.length;a++)(0,i[a])(void 0)}),n}var Pd=F.S;F.S=function(e,t){ng=_t(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Hh(e,t),Pd!==null&&Pd(e,t)};var _n=hi(null);function nc(){var e=_n.current;return e!==null?e:Ne.pooledCache}function Cr(e,t){t===null?Le(_n,_n.current):Le(_n,t.pool)}function Gm(){var e=nc();return e===null?null:{parent:Fe._currentValue,pool:e}}var Va=Error(A(460)),ac=Error(A(474)),Eu=Error(A(542)),Ir={then:function(){}};function ef(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Xm(e,t,i){switch(i=e[i],i===void 0?e.push(t):i!==t&&(t.then(Ri,Ri),t=i),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,nf(e),e;default:if(typeof t.status=="string")t.then(Ri,Ri);else{if(e=Ne,e!==null&&100<e.shellSuspendCounter)throw Error(A(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=n}},function(n){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,nf(e),e}throw Yn=t,Va}}function On(e){try{var t=e._init;return t(e._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Yn=i,Va):i}}var Yn=null;function tf(){if(Yn===null)throw Error(A(459));var e=Yn;return Yn=null,e}function nf(e){if(e===Va||e===Eu)throw Error(A(483))}var za=null,Rl=0;function br(e){var t=Rl;return Rl+=1,za===null&&(za=[]),Xm(za,e,t)}function ll(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function vr(e,t){throw t.$$typeof===Ay?Error(A(525)):(e=Object.prototype.toString.call(t),Error(A(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Zm(e){function t(m,c){if(e){var k=m.deletions;k===null?(m.deletions=[c],m.flags|=16):k.push(c)}}function i(m,c){if(!e)return null;for(;c!==null;)t(m,c),c=c.sibling;return null}function n(m){for(var c=new Map;m!==null;)m.key!==null?c.set(m.key,m):c.set(m.index,m),m=m.sibling;return c}function a(m,c){return m=_i(m,c),m.index=0,m.sibling=null,m}function l(m,c,k){return m.index=k,e?(k=m.alternate,k!==null?(k=k.index,k<c?(m.flags|=67108866,c):k):(m.flags|=67108866,c)):(m.flags|=1048576,c)}function r(m){return e&&m.alternate===null&&(m.flags|=67108866),m}function u(m,c,k,y){return c===null||c.tag!==6?(c=xs(k,m.mode,y),c.return=m,c):(c=a(c,k),c.return=m,c)}function s(m,c,k,y){var E=k.type;return E===oa?d(m,c,k.props.children,y,k.key):c!==null&&(c.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Fi&&On(E)===c.type)?(c=a(c,k.props),ll(c,k),c.return=m,c):(c=Or(k.type,k.key,k.props,null,m.mode,y),ll(c,k),c.return=m,c)}function o(m,c,k,y){return c===null||c.tag!==4||c.stateNode.containerInfo!==k.containerInfo||c.stateNode.implementation!==k.implementation?(c=Ss(k,m.mode,y),c.return=m,c):(c=a(c,k.children||[]),c.return=m,c)}function d(m,c,k,y,E){return c===null||c.tag!==7?(c=Bn(k,m.mode,y,E),c.return=m,c):(c=a(c,k),c.return=m,c)}function h(m,c,k){if(typeof c=="string"&&c!==""||typeof c=="number"||typeof c=="bigint")return c=xs(""+c,m.mode,k),c.return=m,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case cr:return k=Or(c.type,c.key,c.props,null,m.mode,k),ll(k,c),k.return=m,k;case cl:return c=Ss(c,m.mode,k),c.return=m,c;case Fi:return c=On(c),h(m,c,k)}if(dl(c)||nl(c))return c=Bn(c,m.mode,k,null),c.return=m,c;if(typeof c.then=="function")return h(m,br(c),k);if(c.$$typeof===Ci)return h(m,hr(m,c),k);vr(m,c)}return null}function p(m,c,k,y){var E=c!==null?c.key:null;if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return E!==null?null:u(m,c,""+k,y);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case cr:return k.key===E?s(m,c,k,y):null;case cl:return k.key===E?o(m,c,k,y):null;case Fi:return k=On(k),p(m,c,k,y)}if(dl(k)||nl(k))return E!==null?null:d(m,c,k,y,null);if(typeof k.then=="function")return p(m,c,br(k),y);if(k.$$typeof===Ci)return p(m,c,hr(m,k),y);vr(m,k)}return null}function g(m,c,k,y,E){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return m=m.get(k)||null,u(c,m,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case cr:return m=m.get(y.key===null?k:y.key)||null,s(c,m,y,E);case cl:return m=m.get(y.key===null?k:y.key)||null,o(c,m,y,E);case Fi:return y=On(y),g(m,c,k,y,E)}if(dl(y)||nl(y))return m=m.get(k)||null,d(c,m,y,E,null);if(typeof y.then=="function")return g(m,c,k,br(y),E);if(y.$$typeof===Ci)return g(m,c,k,hr(c,y),E);vr(c,y)}return null}function b(m,c,k,y){for(var E=null,D=null,z=c,L=c=0,x=null;z!==null&&L<k.length;L++){z.index>L?(x=z,z=null):x=z.sibling;var N=p(m,z,k[L],y);if(N===null){z===null&&(z=x);break}e&&z&&N.alternate===null&&t(m,z),c=l(N,c,L),D===null?E=N:D.sibling=N,D=N,z=x}if(L===k.length)return i(m,z),ke&&Li(m,L),E;if(z===null){for(;L<k.length;L++)z=h(m,k[L],y),z!==null&&(c=l(z,c,L),D===null?E=z:D.sibling=z,D=z);return ke&&Li(m,L),E}for(z=n(z);L<k.length;L++)x=g(z,m,L,k[L],y),x!==null&&(e&&x.alternate!==null&&z.delete(x.key===null?L:x.key),c=l(x,c,L),D===null?E=x:D.sibling=x,D=x);return e&&z.forEach(function(Y){return t(m,Y)}),ke&&Li(m,L),E}function w(m,c,k,y){if(k==null)throw Error(A(151));for(var E=null,D=null,z=c,L=c=0,x=null,N=k.next();z!==null&&!N.done;L++,N=k.next()){z.index>L?(x=z,z=null):x=z.sibling;var Y=p(m,z,N.value,y);if(Y===null){z===null&&(z=x);break}e&&z&&Y.alternate===null&&t(m,z),c=l(Y,c,L),D===null?E=Y:D.sibling=Y,D=Y,z=x}if(N.done)return i(m,z),ke&&Li(m,L),E;if(z===null){for(;!N.done;L++,N=k.next())N=h(m,N.value,y),N!==null&&(c=l(N,c,L),D===null?E=N:D.sibling=N,D=N);return ke&&Li(m,L),E}for(z=n(z);!N.done;L++,N=k.next())N=g(z,m,L,N.value,y),N!==null&&(e&&N.alternate!==null&&z.delete(N.key===null?L:N.key),c=l(N,c,L),D===null?E=N:D.sibling=N,D=N);return e&&z.forEach(function(B){return t(m,B)}),ke&&Li(m,L),E}function R(m,c,k,y){if(typeof k=="object"&&k!==null&&k.type===oa&&k.key===null&&(k=k.props.children),typeof k=="object"&&k!==null){switch(k.$$typeof){case cr:e:{for(var E=k.key;c!==null;){if(c.key===E){if(E=k.type,E===oa){if(c.tag===7){i(m,c.sibling),y=a(c,k.props.children),y.return=m,m=y;break e}}else if(c.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Fi&&On(E)===c.type){i(m,c.sibling),y=a(c,k.props),ll(y,k),y.return=m,m=y;break e}i(m,c);break}else t(m,c);c=c.sibling}k.type===oa?(y=Bn(k.props.children,m.mode,y,k.key),y.return=m,m=y):(y=Or(k.type,k.key,k.props,null,m.mode,y),ll(y,k),y.return=m,m=y)}return r(m);case cl:e:{for(E=k.key;c!==null;){if(c.key===E)if(c.tag===4&&c.stateNode.containerInfo===k.containerInfo&&c.stateNode.implementation===k.implementation){i(m,c.sibling),y=a(c,k.children||[]),y.return=m,m=y;break e}else{i(m,c);break}else t(m,c);c=c.sibling}y=Ss(k,m.mode,y),y.return=m,m=y}return r(m);case Fi:return k=On(k),R(m,c,k,y)}if(dl(k))return b(m,c,k,y);if(nl(k)){if(E=nl(k),typeof E!="function")throw Error(A(150));return k=E.call(k),w(m,c,k,y)}if(typeof k.then=="function")return R(m,c,br(k),y);if(k.$$typeof===Ci)return R(m,c,hr(m,k),y);vr(m,k)}return typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint"?(k=""+k,c!==null&&c.tag===6?(i(m,c.sibling),y=a(c,k),y.return=m,m=y):(i(m,c),y=xs(k,m.mode,y),y.return=m,m=y),r(m)):i(m,c)}return function(m,c,k,y){try{Rl=0;var E=R(m,c,k,y);return za=null,E}catch(z){if(z===Va||z===Eu)throw z;var D=Rt(29,z,null,m.mode);return D.lanes=y,D.return=m,D}}}var jn=Zm(!0),$m=Zm(!1),Wi=!1;function lc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function fo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function cn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function dn(e,t,i){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(xe&2)!==0){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,t=Jr(e),Um(e,null,i),t}return Du(e,n,t,i),Jr(e)}function bl(e,t,i){if(t=t.updateQueue,t!==null&&(t=t.shared,(i&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,i|=n,t.lanes=i,dm(e,i)}}function Es(e,t){var i=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,i===n)){var a=null,l=null;if(i=i.firstBaseUpdate,i!==null){do{var r={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};l===null?a=l=r:l=l.next=r,i=i.next}while(i!==null);l===null?a=l=t:l=l.next=t}else a=l=t;i={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:l,shared:n.shared,callbacks:n.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=t:e.next=t,i.lastBaseUpdate=t}var mo=!1;function vl(){if(mo){var e=Ea;if(e!==null)throw e}}function xl(e,t,i,n){mo=!1;var a=e.updateQueue;Wi=!1;var l=a.firstBaseUpdate,r=a.lastBaseUpdate,u=a.shared.pending;if(u!==null){a.shared.pending=null;var s=u,o=s.next;s.next=null,r===null?l=o:r.next=o,r=s;var d=e.alternate;d!==null&&(d=d.updateQueue,u=d.lastBaseUpdate,u!==r&&(u===null?d.firstBaseUpdate=o:u.next=o,d.lastBaseUpdate=s))}if(l!==null){var h=a.baseState;r=0,d=o=s=null,u=l;do{var p=u.lane&-536870913,g=p!==u.lane;if(g?(pe&p)===p:(n&p)===p){p!==0&&p===La&&(mo=!0),d!==null&&(d=d.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});e:{var b=e,w=u;p=t;var R=i;switch(w.tag){case 1:if(b=w.payload,typeof b=="function"){h=b.call(R,h,p);break e}h=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=w.payload,p=typeof b=="function"?b.call(R,h,p):b,p==null)break e;h=Ue({},h,p);break e;case 2:Wi=!0}}p=u.callback,p!==null&&(e.flags|=64,g&&(e.flags|=8192),g=a.callbacks,g===null?a.callbacks=[p]:g.push(p))}else g={lane:p,tag:u.tag,payload:u.payload,callback:u.callback,next:null},d===null?(o=d=g,s=h):d=d.next=g,r|=p;if(u=u.next,u===null){if(u=a.shared.pending,u===null)break;g=u,u=g.next,g.next=null,a.lastBaseUpdate=g,a.shared.pending=null}}while(!0);d===null&&(s=h),a.baseState=s,a.firstBaseUpdate=o,a.lastBaseUpdate=d,l===null&&(a.shared.lanes=0),vn|=r,e.lanes=r,e.memoizedState=h}}function Qm(e,t){if(typeof e!="function")throw Error(A(191,e));e.call(t)}function Jm(e,t){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)Qm(i[e],t)}var Oa=hi(null),Pr=hi(0);function af(e,t){e=qi,Le(Pr,e),Le(Oa,t),qi=e|t.baseLanes}function po(){Le(Pr,qi),Le(Oa,Oa.current)}function rc(){qi=Pr.current,lt(Oa),lt(Pr)}var jt=hi(null),Pt=null;function Pi(e){var t=e.alternate;Le(Xe,Xe.current&1),Le(jt,e),Pt===null&&(t===null||Oa.current!==null||t.memoizedState!==null)&&(Pt=e)}function go(e){Le(Xe,Xe.current),Le(jt,e),Pt===null&&(Pt=e)}function Fm(e){e.tag===22?(Le(Xe,Xe.current),Le(jt,e),Pt===null&&(Pt=e)):en(e)}function en(){Le(Xe,Xe.current),Le(jt,jt.current)}function Ct(e){lt(jt),Pt===e&&(Pt=null),lt(Xe)}var Xe=hi(0);function eu(e){for(var t=e;t!==null;){if(t.tag===13){var i=t.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Ro(i)||Bo(i)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ki=0,ae=null,Te=null,Qe=null,tu=!1,Aa=!1,Vn=!1,iu=0,Bl=0,Ta=null,jh=0;function qe(){throw Error(A(321))}function uc(e,t){if(t===null)return!1;for(var i=0;i<t.length&&i<e.length;i++)if(!Kt(e[i],t[i]))return!1;return!0}function sc(e,t,i,n,a,l){return Ki=l,ae=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,F.H=e===null||e.memoizedState===null?Tp:bc,Vn=!1,l=i(n,a),Vn=!1,Aa&&(l=Im(t,i,n,a)),Wm(e),l}function Wm(e){F.H=_l;var t=Te!==null&&Te.next!==null;if(Ki=0,Qe=Te=ae=null,tu=!1,Bl=0,Ta=null,t)throw Error(A(300));e===null||We||(e=e.dependencies,e!==null&&Wr(e)&&(We=!0))}function Im(e,t,i,n){ae=e;var a=0;do{if(Aa&&(Ta=null),Bl=0,Aa=!1,25<=a)throw Error(A(301));if(a+=1,Qe=Te=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}F.H=Np,l=t(i,n)}while(Aa);return l}function Vh(){var e=F.H,t=e.useState()[0];return t=typeof t.then=="function"?Jl(t):t,e=e.useState()[0],(Te!==null?Te.memoizedState:null)!==e&&(ae.flags|=1024),t}function oc(){var e=iu!==0;return iu=0,e}function cc(e,t,i){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i}function dc(e){if(tu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}tu=!1}Ki=0,Qe=Te=ae=null,Aa=!1,Bl=iu=0,Ta=null}function ht(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qe===null?ae.memoizedState=Qe=e:Qe=Qe.next=e,Qe}function Ze(){if(Te===null){var e=ae.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=Qe===null?ae.memoizedState:Qe.next;if(t!==null)Qe=t,Te=e;else{if(e===null)throw ae.alternate===null?Error(A(467)):Error(A(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},Qe===null?ae.memoizedState=Qe=e:Qe=Qe.next=e}return Qe}function zu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Jl(e){var t=Bl;return Bl+=1,Ta===null&&(Ta=[]),e=Xm(Ta,e,t),t=ae,(Qe===null?t.memoizedState:Qe.next)===null&&(t=t.alternate,F.H=t===null||t.memoizedState===null?Tp:bc),e}function Au(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Jl(e);if(e.$$typeof===Ci)return ot(e)}throw Error(A(438,String(e)))}function fc(e){var t=null,i=ae.updateQueue;if(i!==null&&(t=i.memoCache),t==null){var n=ae.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),i===null&&(i=zu(),ae.updateQueue=i),i.memoCache=t,i=t.data[t.index],i===void 0)for(i=t.data[t.index]=Array(e),n=0;n<e;n++)i[n]=Ty;return t.index++,i}function ji(e,t){return typeof t=="function"?t(e):t}function Rr(e){var t=Ze();return mc(t,Te,e)}function mc(e,t,i){var n=e.queue;if(n===null)throw Error(A(311));n.lastRenderedReducer=i;var a=e.baseQueue,l=n.pending;if(l!==null){if(a!==null){var r=a.next;a.next=l.next,l.next=r}t.baseQueue=a=l,n.pending=null}if(l=e.baseState,a===null)e.memoizedState=l;else{t=a.next;var u=r=null,s=null,o=t,d=!1;do{var h=o.lane&-536870913;if(h!==o.lane?(pe&h)===h:(Ki&h)===h){var p=o.revertLane;if(p===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null}),h===La&&(d=!0);else if((Ki&p)===p){o=o.next,p===La&&(d=!0);continue}else h={lane:0,revertLane:o.revertLane,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},s===null?(u=s=h,r=l):s=s.next=h,ae.lanes|=p,vn|=p;h=o.action,Vn&&i(l,h),l=o.hasEagerState?o.eagerState:i(l,h)}else p={lane:h,revertLane:o.revertLane,gesture:o.gesture,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},s===null?(u=s=p,r=l):s=s.next=p,ae.lanes|=h,vn|=h;o=o.next}while(o!==null&&o!==t);if(s===null?r=l:s.next=u,!Kt(l,e.memoizedState)&&(We=!0,d&&(i=Ea,i!==null)))throw i;e.memoizedState=l,e.baseState=r,e.baseQueue=s,n.lastRenderedState=l}return a===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function zs(e){var t=Ze(),i=t.queue;if(i===null)throw Error(A(311));i.lastRenderedReducer=e;var n=i.dispatch,a=i.pending,l=t.memoizedState;if(a!==null){i.pending=null;var r=a=a.next;do l=e(l,r.action),r=r.next;while(r!==a);Kt(l,t.memoizedState)||(We=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),i.lastRenderedState=l}return[l,n]}function Pm(e,t,i){var n=ae,a=Ze(),l=ke;if(l){if(i===void 0)throw Error(A(407));i=i()}else i=t();var r=!Kt((Te||a).memoizedState,i);if(r&&(a.memoizedState=i,We=!0),a=a.queue,pc(ip.bind(null,n,a,e),[e]),a.getSnapshot!==t||r||Qe!==null&&Qe.memoizedState.tag&1){if(n.flags|=2048,Ca(9,{destroy:void 0},tp.bind(null,n,a,i,t),null),Ne===null)throw Error(A(349));l||(Ki&127)!==0||ep(n,t,i)}return i}function ep(e,t,i){e.flags|=16384,e={getSnapshot:t,value:i},t=ae.updateQueue,t===null?(t=zu(),ae.updateQueue=t,t.stores=[e]):(i=t.stores,i===null?t.stores=[e]:i.push(e))}function tp(e,t,i,n){t.value=i,t.getSnapshot=n,np(t)&&ap(e)}function ip(e,t,i){return i(function(){np(t)&&ap(e)})}function np(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!Kt(e,i)}catch{return!0}}function ap(e){var t=$n(e,2);t!==null&&Et(t,e,2)}function ko(e){var t=ht();if(typeof e=="function"){var i=e;if(e=i(),Vn){nn(!0);try{i()}finally{nn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:e},t}function lp(e,t,i,n){return e.baseState=i,mc(e,Te,typeof n=="function"?n:ji)}function qh(e,t,i,n,a){if(Nu(e))throw Error(A(485));if(e=t.action,e!==null){var l={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){l.listeners.push(r)}};F.T!==null?i(!0):l.isTransition=!1,n(l),i=t.pending,i===null?(l.next=t.pending=l,rp(t,l)):(l.next=i.next,t.pending=i.next=l)}}function rp(e,t){var i=t.action,n=t.payload,a=e.state;if(t.isTransition){var l=F.T,r={};F.T=r;try{var u=i(a,n),s=F.S;s!==null&&s(r,u),lf(e,t,u)}catch(o){yo(e,t,o)}finally{l!==null&&r.types!==null&&(l.types=r.types),F.T=l}}else try{l=i(a,n),lf(e,t,l)}catch(o){yo(e,t,o)}}function lf(e,t,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(n){rf(e,t,n)},function(n){return yo(e,t,n)}):rf(e,t,i)}function rf(e,t,i){t.status="fulfilled",t.value=i,up(t),e.state=i,t=e.pending,t!==null&&(i=t.next,i===t?e.pending=null:(i=i.next,t.next=i,rp(e,i)))}function yo(e,t,i){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=i,up(t),t=t.next;while(t!==n)}e.action=null}function up(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function sp(e,t){return t}function uf(e,t){if(ke){var i=Ne.formState;if(i!==null){e:{var n=ae;if(ke){if(Ye){t:{for(var a=Ye,l=It;a.nodeType!==8;){if(!l){a=null;break t}if(a=ei(a.nextSibling),a===null){a=null;break t}}l=a.data,a=l==="F!"||l==="F"?a:null}if(a){Ye=ei(a.nextSibling),n=a.data==="F!";break e}}hn(n)}n=!1}n&&(t=i[0])}}return i=ht(),i.memoizedState=i.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sp,lastRenderedState:t},i.queue=n,i=Ep.bind(null,ae,n),n.dispatch=i,n=ko(!1),l=hc.bind(null,ae,!1,n.queue),n=ht(),a={state:t,dispatch:null,action:e,pending:null},n.queue=a,i=qh.bind(null,ae,a,l,i),a.dispatch=i,n.memoizedState=e,[t,i,!1]}function sf(e){var t=Ze();return op(t,Te,e)}function op(e,t,i){if(t=mc(e,t,sp)[0],e=Rr(ji)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Jl(t)}catch(r){throw r===Va?Eu:r}else n=t;t=Ze();var a=t.queue,l=a.dispatch;return i!==t.memoizedState&&(ae.flags|=2048,Ca(9,{destroy:void 0},Gh.bind(null,a,i),null)),[n,l,e]}function Gh(e,t){e.action=t}function of(e){var t=Ze(),i=Te;if(i!==null)return op(t,i,e);Ze(),t=t.memoizedState,i=Ze();var n=i.queue.dispatch;return i.memoizedState=e,[t,n,!1]}function Ca(e,t,i,n){return e={tag:e,create:i,deps:n,inst:t,next:null},t=ae.updateQueue,t===null&&(t=zu(),ae.updateQueue=t),i=t.lastEffect,i===null?t.lastEffect=e.next=e:(n=i.next,i.next=e,e.next=n,t.lastEffect=e),e}function cp(){return Ze().memoizedState}function Br(e,t,i,n){var a=ht();ae.flags|=e,a.memoizedState=Ca(1|t,{destroy:void 0},i,n===void 0?null:n)}function Tu(e,t,i,n){var a=Ze();n=n===void 0?null:n;var l=a.memoizedState.inst;Te!==null&&n!==null&&uc(n,Te.memoizedState.deps)?a.memoizedState=Ca(t,l,i,n):(ae.flags|=e,a.memoizedState=Ca(1|t,l,i,n))}function cf(e,t){Br(8390656,8,e,t)}function pc(e,t){Tu(2048,8,e,t)}function Xh(e){ae.flags|=4;var t=ae.updateQueue;if(t===null)t=zu(),ae.updateQueue=t,t.events=[e];else{var i=t.events;i===null?t.events=[e]:i.push(e)}}function dp(e){var t=Ze().memoizedState;return Xh({ref:t,nextImpl:e}),function(){if((xe&2)!==0)throw Error(A(440));return t.impl.apply(void 0,arguments)}}function fp(e,t){return Tu(4,2,e,t)}function mp(e,t){return Tu(4,4,e,t)}function pp(e,t){if(typeof t=="function"){e=e();var i=t(e);return function(){typeof i=="function"?i():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function gp(e,t,i){i=i!=null?i.concat([e]):null,Tu(4,4,pp.bind(null,t,e),i)}function gc(){}function kp(e,t){var i=Ze();t=t===void 0?null:t;var n=i.memoizedState;return t!==null&&uc(t,n[1])?n[0]:(i.memoizedState=[e,t],e)}function yp(e,t){var i=Ze();t=t===void 0?null:t;var n=i.memoizedState;if(t!==null&&uc(t,n[1]))return n[0];if(n=e(),Vn){nn(!0);try{e()}finally{nn(!1)}}return i.memoizedState=[n,t],n}function kc(e,t,i){return i===void 0||(Ki&1073741824)!==0&&(pe&261930)===0?e.memoizedState=t:(e.memoizedState=i,e=lg(),ae.lanes|=e,vn|=e,i)}function hp(e,t,i,n){return Kt(i,t)?i:Oa.current!==null?(e=kc(e,i,n),Kt(e,t)||(We=!0),e):(Ki&42)===0||(Ki&1073741824)!==0&&(pe&261930)===0?(We=!0,e.memoizedState=i):(e=lg(),ae.lanes|=e,vn|=e,t)}function bp(e,t,i,n,a){var l=Se.p;Se.p=l!==0&&8>l?l:8;var r=F.T,u={};F.T=u,hc(e,!1,t,i);try{var s=a(),o=F.S;if(o!==null&&o(u,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=Kh(s,n);Sl(e,t,d,Ht(e))}else Sl(e,t,n,Ht(e))}catch(h){Sl(e,t,{then:function(){},status:"rejected",reason:h},Ht())}finally{Se.p=l,r!==null&&u.types!==null&&(r.types=u.types),F.T=r}}function Zh(){}function ho(e,t,i,n){if(e.tag!==5)throw Error(A(476));var a=vp(e).queue;bp(e,a,t,Rn,i===null?Zh:function(){return xp(e),i(n)})}function vp(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Rn,baseState:Rn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:Rn},next:null};var i={};return t.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:i},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function xp(e){var t=vp(e);t.next===null&&(t=e.alternate.memoizedState),Sl(e,t.next.queue,{},Ht())}function yc(){return ot(Hl)}function Sp(){return Ze().memoizedState}function Dp(){return Ze().memoizedState}function $h(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var i=Ht();e=cn(i);var n=dn(t,e,i);n!==null&&(Et(n,t,i),bl(n,t,i)),t={cache:ic()},e.payload=t;return}t=t.return}}function Qh(e,t,i){var n=Ht();i={lane:n,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Nu(e)?zp(t,i):(i=Io(e,t,i,n),i!==null&&(Et(i,e,n),Ap(i,t,n)))}function Ep(e,t,i){var n=Ht();Sl(e,t,i,n)}function Sl(e,t,i,n){var a={lane:n,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Nu(e))zp(t,a);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var r=t.lastRenderedState,u=l(r,i);if(a.hasEagerState=!0,a.eagerState=u,Kt(u,r))return Du(e,t,a,0),Ne===null&&Su(),!1}catch{}if(i=Io(e,t,a,n),i!==null)return Et(i,e,n),Ap(i,t,n),!0}return!1}function hc(e,t,i,n){if(n={lane:2,revertLane:Tc(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Nu(e)){if(t)throw Error(A(479))}else t=Io(e,i,n,2),t!==null&&Et(t,e,2)}function Nu(e){var t=e.alternate;return e===ae||t!==null&&t===ae}function zp(e,t){Aa=tu=!0;var i=e.pending;i===null?t.next=t:(t.next=i.next,i.next=t),e.pending=t}function Ap(e,t,i){if((i&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,i|=n,t.lanes=i,dm(e,i)}}var _l={readContext:ot,use:Au,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useLayoutEffect:qe,useInsertionEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useSyncExternalStore:qe,useId:qe,useHostTransitionStatus:qe,useFormState:qe,useActionState:qe,useOptimistic:qe,useMemoCache:qe,useCacheRefresh:qe};_l.useEffectEvent=qe;var Tp={readContext:ot,use:Au,useCallback:function(e,t){return ht().memoizedState=[e,t===void 0?null:t],e},useContext:ot,useEffect:cf,useImperativeHandle:function(e,t,i){i=i!=null?i.concat([e]):null,Br(4194308,4,pp.bind(null,t,e),i)},useLayoutEffect:function(e,t){return Br(4194308,4,e,t)},useInsertionEffect:function(e,t){Br(4,2,e,t)},useMemo:function(e,t){var i=ht();t=t===void 0?null:t;var n=e();if(Vn){nn(!0);try{e()}finally{nn(!1)}}return i.memoizedState=[n,t],n},useReducer:function(e,t,i){var n=ht();if(i!==void 0){var a=i(t);if(Vn){nn(!0);try{i(t)}finally{nn(!1)}}}else a=t;return n.memoizedState=n.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},n.queue=e,e=e.dispatch=Qh.bind(null,ae,e),[n.memoizedState,e]},useRef:function(e){var t=ht();return e={current:e},t.memoizedState=e},useState:function(e){e=ko(e);var t=e.queue,i=Ep.bind(null,ae,t);return t.dispatch=i,[e.memoizedState,i]},useDebugValue:gc,useDeferredValue:function(e,t){var i=ht();return kc(i,e,t)},useTransition:function(){var e=ko(!1);return e=bp.bind(null,ae,e.queue,!0,!1),ht().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,i){var n=ae,a=ht();if(ke){if(i===void 0)throw Error(A(407));i=i()}else{if(i=t(),Ne===null)throw Error(A(349));(pe&127)!==0||ep(n,t,i)}a.memoizedState=i;var l={value:i,getSnapshot:t};return a.queue=l,cf(ip.bind(null,n,l,e),[e]),n.flags|=2048,Ca(9,{destroy:void 0},tp.bind(null,n,l,i,t),null),i},useId:function(){var e=ht(),t=Ne.identifierPrefix;if(ke){var i=gi,n=pi;i=(n&~(1<<32-Ut(n)-1)).toString(32)+i,t="_"+t+"R_"+i,i=iu++,0<i&&(t+="H"+i.toString(32)),t+="_"}else i=jh++,t="_"+t+"r_"+i.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:yc,useFormState:uf,useActionState:uf,useOptimistic:function(e){var t=ht();t.memoizedState=t.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=i,t=hc.bind(null,ae,!0,i),i.dispatch=t,[e,t]},useMemoCache:fc,useCacheRefresh:function(){return ht().memoizedState=$h.bind(null,ae)},useEffectEvent:function(e){var t=ht(),i={impl:e};return t.memoizedState=i,function(){if((xe&2)!==0)throw Error(A(440));return i.impl.apply(void 0,arguments)}}},bc={readContext:ot,use:Au,useCallback:kp,useContext:ot,useEffect:pc,useImperativeHandle:gp,useInsertionEffect:fp,useLayoutEffect:mp,useMemo:yp,useReducer:Rr,useRef:cp,useState:function(){return Rr(ji)},useDebugValue:gc,useDeferredValue:function(e,t){var i=Ze();return hp(i,Te.memoizedState,e,t)},useTransition:function(){var e=Rr(ji)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:Jl(e),t]},useSyncExternalStore:Pm,useId:Sp,useHostTransitionStatus:yc,useFormState:sf,useActionState:sf,useOptimistic:function(e,t){var i=Ze();return lp(i,Te,e,t)},useMemoCache:fc,useCacheRefresh:Dp};bc.useEffectEvent=dp;var Np={readContext:ot,use:Au,useCallback:kp,useContext:ot,useEffect:pc,useImperativeHandle:gp,useInsertionEffect:fp,useLayoutEffect:mp,useMemo:yp,useReducer:zs,useRef:cp,useState:function(){return zs(ji)},useDebugValue:gc,useDeferredValue:function(e,t){var i=Ze();return Te===null?kc(i,e,t):hp(i,Te.memoizedState,e,t)},useTransition:function(){var e=zs(ji)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:Jl(e),t]},useSyncExternalStore:Pm,useId:Sp,useHostTransitionStatus:yc,useFormState:of,useActionState:of,useOptimistic:function(e,t){var i=Ze();return Te!==null?lp(i,Te,e,t):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:fc,useCacheRefresh:Dp};Np.useEffectEvent=dp;function As(e,t,i,n){t=e.memoizedState,i=i(n,t),i=i==null?t:Ue({},t,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var bo={enqueueSetState:function(e,t,i){e=e._reactInternals;var n=Ht(),a=cn(n);a.payload=t,i!=null&&(a.callback=i),t=dn(e,a,n),t!==null&&(Et(t,e,n),bl(t,e,n))},enqueueReplaceState:function(e,t,i){e=e._reactInternals;var n=Ht(),a=cn(n);a.tag=1,a.payload=t,i!=null&&(a.callback=i),t=dn(e,a,n),t!==null&&(Et(t,e,n),bl(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var i=Ht(),n=cn(i);n.tag=2,t!=null&&(n.callback=t),t=dn(e,n,i),t!==null&&(Et(t,e,i),bl(t,e,i))}};function df(e,t,i,n,a,l,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,r):t.prototype&&t.prototype.isPureReactComponent?!Ll(i,n)||!Ll(a,l):!0}function ff(e,t,i,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(i,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(i,n),t.state!==e&&bo.enqueueReplaceState(t,t.state,null)}function qn(e,t){var i=t;if("ref"in t){i={};for(var n in t)n!=="ref"&&(i[n]=t[n])}if(e=e.defaultProps){i===t&&(i=Ue({},i));for(var a in e)i[a]===void 0&&(i[a]=e[a])}return i}function Mp(e){Qr(e)}function wp(e){console.error(e)}function Lp(e){Qr(e)}function nu(e,t){try{var i=e.onUncaughtError;i(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function mf(e,t,i){try{var n=e.onCaughtError;n(i.value,{componentStack:i.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function vo(e,t,i){return i=cn(i),i.tag=3,i.payload={element:null},i.callback=function(){nu(e,t)},i}function Op(e){return e=cn(e),e.tag=3,e}function Cp(e,t,i,n){var a=i.type.getDerivedStateFromError;if(typeof a=="function"){var l=n.value;e.payload=function(){return a(l)},e.callback=function(){mf(t,i,n)}}var r=i.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){mf(t,i,n),typeof a!="function"&&(fn===null?fn=new Set([this]):fn.add(this));var u=n.stack;this.componentDidCatch(n.value,{componentStack:u!==null?u:""})})}function Jh(e,t,i,n,a){if(i.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=i.alternate,t!==null&&ja(t,i,a,!0),i=jt.current,i!==null){switch(i.tag){case 31:case 13:return Pt===null?su():i.alternate===null&&Ge===0&&(Ge=3),i.flags&=-257,i.flags|=65536,i.lanes=a,n===Ir?i.flags|=16384:(t=i.updateQueue,t===null?i.updateQueue=new Set([n]):t.add(n),Ys(e,n,a)),!1;case 22:return i.flags|=65536,n===Ir?i.flags|=16384:(t=i.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},i.updateQueue=t):(i=t.retryQueue,i===null?t.retryQueue=new Set([n]):i.add(n)),Ys(e,n,a)),!1}throw Error(A(435,i.tag))}return Ys(e,n,a),su(),!1}if(ke)return t=jt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,n!==ro&&(e=Error(A(422),{cause:n}),Cl(Wt(e,i)))):(n!==ro&&(t=Error(A(423),{cause:n}),Cl(Wt(t,i))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,n=Wt(n,i),a=vo(e.stateNode,n,a),Es(e,a),Ge!==4&&(Ge=2)),!1;var l=Error(A(520),{cause:n});if(l=Wt(l,i),zl===null?zl=[l]:zl.push(l),Ge!==4&&(Ge=2),t===null)return!0;n=Wt(n,i),i=t;do{switch(i.tag){case 3:return i.flags|=65536,e=a&-a,i.lanes|=e,e=vo(i.stateNode,n,e),Es(i,e),!1;case 1:if(t=i.type,l=i.stateNode,(i.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(fn===null||!fn.has(l))))return i.flags|=65536,a&=-a,i.lanes|=a,a=Op(a),Cp(a,e,i,n),Es(i,a),!1}i=i.return}while(i!==null);return!1}var vc=Error(A(461)),We=!1;function rt(e,t,i,n){t.child=e===null?$m(t,null,i,n):jn(t,e.child,i,n)}function pf(e,t,i,n,a){i=i.render;var l=t.ref;if("ref"in n){var r={};for(var u in n)u!=="ref"&&(r[u]=n[u])}else r=n;return Kn(t),n=sc(e,t,i,r,l,a),u=oc(),e!==null&&!We?(cc(e,t,a),Vi(e,t,a)):(ke&&u&&ec(t),t.flags|=1,rt(e,t,n,a),t.child)}function gf(e,t,i,n,a){if(e===null){var l=i.type;return typeof l=="function"&&!Po(l)&&l.defaultProps===void 0&&i.compare===null?(t.tag=15,t.type=l,Rp(e,t,l,n,a)):(e=Or(i.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!xc(e,a)){var r=l.memoizedProps;if(i=i.compare,i=i!==null?i:Ll,i(r,n)&&e.ref===t.ref)return Vi(e,t,a)}return t.flags|=1,e=_i(l,n),e.ref=t.ref,e.return=t,t.child=e}function Rp(e,t,i,n,a){if(e!==null){var l=e.memoizedProps;if(Ll(l,n)&&e.ref===t.ref)if(We=!1,t.pendingProps=n=l,xc(e,a))(e.flags&131072)!==0&&(We=!0);else return t.lanes=e.lanes,Vi(e,t,a)}return xo(e,t,i,n,a)}function Bp(e,t,i,n){var a=n.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|i:i,e!==null){for(n=t.child=e.child,a=0;n!==null;)a=a|n.lanes|n.childLanes,n=n.sibling;n=a&~l}else n=0,t.child=null;return kf(e,t,l,i,n)}if((i&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Cr(t,l!==null?l.cachePool:null),l!==null?af(t,l):po(),Fm(t);else return n=t.lanes=536870912,kf(e,t,l!==null?l.baseLanes|i:i,i,n)}else l!==null?(Cr(t,l.cachePool),af(t,l),en(t),t.memoizedState=null):(e!==null&&Cr(t,null),po(),en(t));return rt(e,t,a,i),t.child}function ml(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function kf(e,t,i,n,a){var l=nc();return l=l===null?null:{parent:Fe._currentValue,pool:l},t.memoizedState={baseLanes:i,cachePool:l},e!==null&&Cr(t,null),po(),Fm(t),e!==null&&ja(e,t,n,!0),t.childLanes=a,null}function _r(e,t){return t=au({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function yf(e,t,i){return jn(t,e.child,null,i),e=_r(t,t.pendingProps),e.flags|=2,Ct(t),t.memoizedState=null,e}function Fh(e,t,i){var n=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ke){if(n.mode==="hidden")return e=_r(t,n),t.lanes=536870912,ml(null,e);if(go(t),(e=Ye)?(e=Tg(e,It),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:yn!==null?{id:pi,overflow:gi}:null,retryLane:536870912,hydrationErrors:null},i=Km(e),i.return=t,t.child=i,st=t,Ye=null)):e=null,e===null)throw hn(t);return t.lanes=536870912,null}return _r(t,n)}var l=e.memoizedState;if(l!==null){var r=l.dehydrated;if(go(t),a)if(t.flags&256)t.flags&=-257,t=yf(e,t,i);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(A(558));else if(We||ja(e,t,i,!1),a=(i&e.childLanes)!==0,We||a){if(n=Ne,n!==null&&(r=fm(n,i),r!==0&&r!==l.retryLane))throw l.retryLane=r,$n(e,r),Et(n,e,r),vc;su(),t=yf(e,t,i)}else e=l.treeContext,Ye=ei(r.nextSibling),st=t,ke=!0,on=null,It=!1,e!==null&&Vm(t,e),t=_r(t,n),t.flags|=4096;return t}return e=_i(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Yr(e,t){var i=t.ref;if(i===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(A(284));(e===null||e.ref!==i)&&(t.flags|=4194816)}}function xo(e,t,i,n,a){return Kn(t),i=sc(e,t,i,n,void 0,a),n=oc(),e!==null&&!We?(cc(e,t,a),Vi(e,t,a)):(ke&&n&&ec(t),t.flags|=1,rt(e,t,i,a),t.child)}function hf(e,t,i,n,a,l){return Kn(t),t.updateQueue=null,i=Im(t,n,i,a),Wm(e),n=oc(),e!==null&&!We?(cc(e,t,l),Vi(e,t,l)):(ke&&n&&ec(t),t.flags|=1,rt(e,t,i,l),t.child)}function bf(e,t,i,n,a){if(Kn(t),t.stateNode===null){var l=ya,r=i.contextType;typeof r=="object"&&r!==null&&(l=ot(r)),l=new i(n,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=bo,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=n,l.state=t.memoizedState,l.refs={},lc(t),r=i.contextType,l.context=typeof r=="object"&&r!==null?ot(r):ya,l.state=t.memoizedState,r=i.getDerivedStateFromProps,typeof r=="function"&&(As(t,i,r,n),l.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(r=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),r!==l.state&&bo.enqueueReplaceState(l,l.state,null),xl(t,n,l,a),vl(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){l=t.stateNode;var u=t.memoizedProps,s=qn(i,u);l.props=s;var o=l.context,d=i.contextType;r=ya,typeof d=="object"&&d!==null&&(r=ot(d));var h=i.getDerivedStateFromProps;d=typeof h=="function"||typeof l.getSnapshotBeforeUpdate=="function",u=t.pendingProps!==u,d||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u||o!==r)&&ff(t,l,n,r),Wi=!1;var p=t.memoizedState;l.state=p,xl(t,n,l,a),vl(),o=t.memoizedState,u||p!==o||Wi?(typeof h=="function"&&(As(t,i,h,n),o=t.memoizedState),(s=Wi||df(t,i,s,n,p,o,r))?(d||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=o),l.props=n,l.state=o,l.context=r,n=s):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,fo(e,t),r=t.memoizedProps,d=qn(i,r),l.props=d,h=t.pendingProps,p=l.context,o=i.contextType,s=ya,typeof o=="object"&&o!==null&&(s=ot(o)),u=i.getDerivedStateFromProps,(o=typeof u=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(r!==h||p!==s)&&ff(t,l,n,s),Wi=!1,p=t.memoizedState,l.state=p,xl(t,n,l,a),vl();var g=t.memoizedState;r!==h||p!==g||Wi||e!==null&&e.dependencies!==null&&Wr(e.dependencies)?(typeof u=="function"&&(As(t,i,u,n),g=t.memoizedState),(d=Wi||df(t,i,d,n,p,g,s)||e!==null&&e.dependencies!==null&&Wr(e.dependencies))?(o||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,g,s),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,g,s)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=g),l.props=n,l.state=g,l.context=s,n=d):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),n=!1)}return l=n,Yr(e,t),n=(t.flags&128)!==0,l||n?(l=t.stateNode,i=n&&typeof i.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&n?(t.child=jn(t,e.child,null,a),t.child=jn(t,null,i,a)):rt(e,t,i,a),t.memoizedState=l.state,e=t.child):e=Vi(e,t,a),e}function vf(e,t,i,n){return Hn(),t.flags|=256,rt(e,t,i,n),t.child}var Ts={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ns(e){return{baseLanes:e,cachePool:Gm()}}function Ms(e,t,i){return e=e!==null?e.childLanes&~i:0,t&&(e|=Bt),e}function _p(e,t,i){var n=t.pendingProps,a=!1,l=(t.flags&128)!==0,r;if((r=l)||(r=e!==null&&e.memoizedState===null?!1:(Xe.current&2)!==0),r&&(a=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ke){if(a?Pi(t):en(t),(e=Ye)?(e=Tg(e,It),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:yn!==null?{id:pi,overflow:gi}:null,retryLane:536870912,hydrationErrors:null},i=Km(e),i.return=t,t.child=i,st=t,Ye=null)):e=null,e===null)throw hn(t);return Bo(e)?t.lanes=32:t.lanes=536870912,null}var u=n.children;return n=n.fallback,a?(en(t),a=t.mode,u=au({mode:"hidden",children:u},a),n=Bn(n,a,i,null),u.return=t,n.return=t,u.sibling=n,t.child=u,n=t.child,n.memoizedState=Ns(i),n.childLanes=Ms(e,r,i),t.memoizedState=Ts,ml(null,n)):(Pi(t),So(t,u))}var s=e.memoizedState;if(s!==null&&(u=s.dehydrated,u!==null)){if(l)t.flags&256?(Pi(t),t.flags&=-257,t=ws(e,t,i)):t.memoizedState!==null?(en(t),t.child=e.child,t.flags|=128,t=null):(en(t),u=n.fallback,a=t.mode,n=au({mode:"visible",children:n.children},a),u=Bn(u,a,i,null),u.flags|=2,n.return=t,u.return=t,n.sibling=u,t.child=n,jn(t,e.child,null,i),n=t.child,n.memoizedState=Ns(i),n.childLanes=Ms(e,r,i),t.memoizedState=Ts,t=ml(null,n));else if(Pi(t),Bo(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var o=r.dgst;r=o,n=Error(A(419)),n.stack="",n.digest=r,Cl({value:n,source:null,stack:null}),t=ws(e,t,i)}else if(We||ja(e,t,i,!1),r=(i&e.childLanes)!==0,We||r){if(r=Ne,r!==null&&(n=fm(r,i),n!==0&&n!==s.retryLane))throw s.retryLane=n,$n(e,n),Et(r,e,n),vc;Ro(u)||su(),t=ws(e,t,i)}else Ro(u)?(t.flags|=192,t.child=e.child,t=null):(e=s.treeContext,Ye=ei(u.nextSibling),st=t,ke=!0,on=null,It=!1,e!==null&&Vm(t,e),t=So(t,n.children),t.flags|=4096);return t}return a?(en(t),u=n.fallback,a=t.mode,s=e.child,o=s.sibling,n=_i(s,{mode:"hidden",children:n.children}),n.subtreeFlags=s.subtreeFlags&65011712,o!==null?u=_i(o,u):(u=Bn(u,a,i,null),u.flags|=2),u.return=t,n.return=t,n.sibling=u,t.child=n,ml(null,n),n=t.child,u=e.child.memoizedState,u===null?u=Ns(i):(a=u.cachePool,a!==null?(s=Fe._currentValue,a=a.parent!==s?{parent:s,pool:s}:a):a=Gm(),u={baseLanes:u.baseLanes|i,cachePool:a}),n.memoizedState=u,n.childLanes=Ms(e,r,i),t.memoizedState=Ts,ml(e.child,n)):(Pi(t),i=e.child,e=i.sibling,i=_i(i,{mode:"visible",children:n.children}),i.return=t,i.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=i,t.memoizedState=null,i)}function So(e,t){return t=au({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function au(e,t){return e=Rt(22,e,null,t),e.lanes=0,e}function ws(e,t,i){return jn(t,e.child,null,i),e=So(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function xf(e,t,i){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),so(e.return,t,i)}function Ls(e,t,i,n,a,l){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:i,tailMode:a,treeForkCount:l}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=i,r.tailMode=a,r.treeForkCount=l)}function Yp(e,t,i){var n=t.pendingProps,a=n.revealOrder,l=n.tail;n=n.children;var r=Xe.current,u=(r&2)!==0;if(u?(r=r&1|2,t.flags|=128):r&=1,Le(Xe,r),rt(e,t,n,i),n=ke?Ol:0,!u&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&xf(e,i,t);else if(e.tag===19)xf(e,i,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"forwards":for(i=t.child,a=null;i!==null;)e=i.alternate,e!==null&&eu(e)===null&&(a=i),i=i.sibling;i=a,i===null?(a=t.child,t.child=null):(a=i.sibling,i.sibling=null),Ls(t,!1,a,i,l,n);break;case"backwards":case"unstable_legacy-backwards":for(i=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&eu(e)===null){t.child=a;break}e=a.sibling,a.sibling=i,i=a,a=e}Ls(t,!0,i,null,l,n);break;case"together":Ls(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function Vi(e,t,i){if(e!==null&&(t.dependencies=e.dependencies),vn|=t.lanes,(i&t.childLanes)===0)if(e!==null){if(ja(e,t,i,!1),(i&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(A(153));if(t.child!==null){for(e=t.child,i=_i(e,e.pendingProps),t.child=i,i.return=t;e.sibling!==null;)e=e.sibling,i=i.sibling=_i(e,e.pendingProps),i.return=t;i.sibling=null}return t.child}function xc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Wr(e)))}function Wh(e,t,i){switch(t.tag){case 3:Gr(t,t.stateNode.containerInfo),Ii(t,Fe,e.memoizedState.cache),Hn();break;case 27:case 5:Js(t);break;case 4:Gr(t,t.stateNode.containerInfo);break;case 10:Ii(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,go(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(Pi(t),t.flags|=128,null):(i&t.child.childLanes)!==0?_p(e,t,i):(Pi(t),e=Vi(e,t,i),e!==null?e.sibling:null);Pi(t);break;case 19:var a=(e.flags&128)!==0;if(n=(i&t.childLanes)!==0,n||(ja(e,t,i,!1),n=(i&t.childLanes)!==0),a){if(n)return Yp(e,t,i);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Le(Xe,Xe.current),n)break;return null;case 22:return t.lanes=0,Bp(e,t,i,t.pendingProps);case 24:Ii(t,Fe,e.memoizedState.cache)}return Vi(e,t,i)}function Up(e,t,i){if(e!==null)if(e.memoizedProps!==t.pendingProps)We=!0;else{if(!xc(e,i)&&(t.flags&128)===0)return We=!1,Wh(e,t,i);We=(e.flags&131072)!==0}else We=!1,ke&&(t.flags&1048576)!==0&&jm(t,Ol,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=On(t.elementType),t.type=e,typeof e=="function")Po(e)?(n=qn(e,n),t.tag=1,t=bf(null,t,e,n,i)):(t.tag=0,t=xo(null,t,e,n,i));else{if(e!=null){var a=e.$$typeof;if(a===Ho){t.tag=11,t=pf(null,t,e,n,i);break e}else if(a===Ko){t.tag=14,t=gf(null,t,e,n,i);break e}}throw t=$s(e)||e,Error(A(306,t,""))}}return t;case 0:return xo(e,t,t.type,t.pendingProps,i);case 1:return n=t.type,a=qn(n,t.pendingProps),bf(e,t,n,a,i);case 3:e:{if(Gr(t,t.stateNode.containerInfo),e===null)throw Error(A(387));n=t.pendingProps;var l=t.memoizedState;a=l.element,fo(e,t),xl(t,n,null,i);var r=t.memoizedState;if(n=r.cache,Ii(t,Fe,n),n!==l.cache&&oo(t,[Fe],i,!0),vl(),n=r.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=vf(e,t,n,i);break e}else if(n!==a){a=Wt(Error(A(424)),t),Cl(a),t=vf(e,t,n,i);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ye=ei(e.firstChild),st=t,ke=!0,on=null,It=!0,i=$m(t,null,n,i),t.child=i;i;)i.flags=i.flags&-3|4096,i=i.sibling;else{if(Hn(),n===a){t=Vi(e,t,i);break e}rt(e,t,n,i)}t=t.child}return t;case 26:return Yr(e,t),e===null?(i=qf(t.type,null,t.pendingProps,null))?t.memoizedState=i:ke||(i=t.type,e=t.pendingProps,n=fu(sn.current).createElement(i),n[ut]=t,n[zt]=e,ct(n,i,e),at(n),t.stateNode=n):t.memoizedState=qf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Js(t),e===null&&ke&&(n=t.stateNode=Ng(t.type,t.pendingProps,sn.current),st=t,It=!0,a=Ye,Sn(t.type)?(_o=a,Ye=ei(n.firstChild)):Ye=a),rt(e,t,t.pendingProps.children,i),Yr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ke&&((a=n=Ye)&&(n=z0(n,t.type,t.pendingProps,It),n!==null?(t.stateNode=n,st=t,Ye=ei(n.firstChild),It=!1,a=!0):a=!1),a||hn(t)),Js(t),a=t.type,l=t.pendingProps,r=e!==null?e.memoizedProps:null,n=l.children,Oo(a,l)?n=null:r!==null&&Oo(a,r)&&(t.flags|=32),t.memoizedState!==null&&(a=sc(e,t,Vh,null,null,i),Hl._currentValue=a),Yr(e,t),rt(e,t,n,i),t.child;case 6:return e===null&&ke&&((e=i=Ye)&&(i=A0(i,t.pendingProps,It),i!==null?(t.stateNode=i,st=t,Ye=null,e=!0):e=!1),e||hn(t)),null;case 13:return _p(e,t,i);case 4:return Gr(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=jn(t,null,n,i):rt(e,t,n,i),t.child;case 11:return pf(e,t,t.type,t.pendingProps,i);case 7:return rt(e,t,t.pendingProps,i),t.child;case 8:return rt(e,t,t.pendingProps.children,i),t.child;case 12:return rt(e,t,t.pendingProps.children,i),t.child;case 10:return n=t.pendingProps,Ii(t,t.type,n.value),rt(e,t,n.children,i),t.child;case 9:return a=t.type._context,n=t.pendingProps.children,Kn(t),a=ot(a),n=n(a),t.flags|=1,rt(e,t,n,i),t.child;case 14:return gf(e,t,t.type,t.pendingProps,i);case 15:return Rp(e,t,t.type,t.pendingProps,i);case 19:return Yp(e,t,i);case 31:return Fh(e,t,i);case 22:return Bp(e,t,i,t.pendingProps);case 24:return Kn(t),n=ot(Fe),e===null?(a=nc(),a===null&&(a=Ne,l=ic(),a.pooledCache=l,l.refCount++,l!==null&&(a.pooledCacheLanes|=i),a=l),t.memoizedState={parent:n,cache:a},lc(t),Ii(t,Fe,a)):((e.lanes&i)!==0&&(fo(e,t),xl(t,null,null,i),vl()),a=e.memoizedState,l=t.memoizedState,a.parent!==n?(a={parent:n,cache:n},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ii(t,Fe,n)):(n=l.cache,Ii(t,Fe,n),n!==a.cache&&oo(t,[Fe],i,!0))),rt(e,t,t.pendingProps.children,i),t.child;case 29:throw t.pendingProps}throw Error(A(156,t.tag))}function Ti(e){e.flags|=4}function Os(e,t,i,n,a){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(sg())e.flags|=8192;else throw Yn=Ir,ac}else e.flags&=-16777217}function Sf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Lg(t))if(sg())e.flags|=8192;else throw Yn=Ir,ac}function xr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?om():536870912,e.lanes|=t,Ra|=t)}function rl(e,t){if(!ke)switch(e.tailMode){case"hidden":t=e.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e.tail=null:i.sibling=null;break;case"collapsed":i=e.tail;for(var n=null;i!==null;)i.alternate!==null&&(n=i),i=i.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function _e(e){var t=e.alternate!==null&&e.alternate.child===e.child,i=0,n=0;if(t)for(var a=e.child;a!==null;)i|=a.lanes|a.childLanes,n|=a.subtreeFlags&65011712,n|=a.flags&65011712,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)i|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=i,t}function Ih(e,t,i){var n=t.pendingProps;switch(tc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _e(t),null;case 1:return _e(t),null;case 3:return i=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Yi(Fe),Na(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(la(t)?Ti(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ds())),_e(t),null;case 26:var a=t.type,l=t.memoizedState;return e===null?(Ti(t),l!==null?(_e(t),Sf(t,l)):(_e(t),Os(t,a,null,n,i))):l?l!==e.memoizedState?(Ti(t),_e(t),Sf(t,l)):(_e(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&Ti(t),_e(t),Os(t,a,e,n,i)),null;case 27:if(Xr(t),i=sn.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Ti(t);else{if(!n){if(t.stateNode===null)throw Error(A(166));return _e(t),null}e=yi.current,la(t)?Fd(t,e):(e=Ng(a,n,i),t.stateNode=e,Ti(t))}return _e(t),null;case 5:if(Xr(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Ti(t);else{if(!n){if(t.stateNode===null)throw Error(A(166));return _e(t),null}if(l=yi.current,la(t))Fd(t,l);else{var r=fu(sn.current);switch(l){case 1:l=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:l=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":l=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":l=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":l=r.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?l.multiple=!0:n.size&&(l.size=n.size);break;default:l=typeof n.is=="string"?r.createElement(a,{is:n.is}):r.createElement(a)}}l[ut]=t,l[zt]=n;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)l.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=l;e:switch(ct(l,a,n),a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Ti(t)}}return _e(t),Os(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,i),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&Ti(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(A(166));if(e=sn.current,la(t)){if(e=t.stateNode,i=t.memoizedProps,n=null,a=st,a!==null)switch(a.tag){case 27:case 5:n=a.memoizedProps}e[ut]=t,e=!!(e.nodeValue===i||n!==null&&n.suppressHydrationWarning===!0||Eg(e.nodeValue,i)),e||hn(t,!0)}else e=fu(e).createTextNode(n),e[ut]=t,t.stateNode=e}return _e(t),null;case 31:if(i=t.memoizedState,e===null||e.memoizedState!==null){if(n=la(t),i!==null){if(e===null){if(!n)throw Error(A(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(557));e[ut]=t}else Hn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;_e(t),e=!1}else i=Ds(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),e=!0;if(!e)return t.flags&256?(Ct(t),t):(Ct(t),null);if((t.flags&128)!==0)throw Error(A(558))}return _e(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=la(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(A(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(A(317));a[ut]=t}else Hn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;_e(t),a=!1}else a=Ds(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Ct(t),t):(Ct(t),null)}return Ct(t),(t.flags&128)!==0?(t.lanes=i,t):(i=n!==null,e=e!==null&&e.memoizedState!==null,i&&(n=t.child,a=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(a=n.alternate.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==a&&(n.flags|=2048)),i!==e&&i&&(t.child.flags|=8192),xr(t,t.updateQueue),_e(t),null);case 4:return Na(),e===null&&Nc(t.stateNode.containerInfo),_e(t),null;case 10:return Yi(t.type),_e(t),null;case 19:if(lt(Xe),n=t.memoizedState,n===null)return _e(t),null;if(a=(t.flags&128)!==0,l=n.rendering,l===null)if(a)rl(n,!1);else{if(Ge!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=eu(e),l!==null){for(t.flags|=128,rl(n,!1),e=l.updateQueue,t.updateQueue=e,xr(t,e),t.subtreeFlags=0,e=i,i=t.child;i!==null;)Hm(i,e),i=i.sibling;return Le(Xe,Xe.current&1|2),ke&&Li(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&_t()>ru&&(t.flags|=128,a=!0,rl(n,!1),t.lanes=4194304)}else{if(!a)if(e=eu(l),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,xr(t,e),rl(n,!0),n.tail===null&&n.tailMode==="hidden"&&!l.alternate&&!ke)return _e(t),null}else 2*_t()-n.renderingStartTime>ru&&i!==536870912&&(t.flags|=128,a=!0,rl(n,!1),t.lanes=4194304);n.isBackwards?(l.sibling=t.child,t.child=l):(e=n.last,e!==null?e.sibling=l:t.child=l,n.last=l)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=_t(),e.sibling=null,i=Xe.current,Le(Xe,a?i&1|2:i&1),ke&&Li(t,n.treeForkCount),e):(_e(t),null);case 22:case 23:return Ct(t),rc(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(i&536870912)!==0&&(t.flags&128)===0&&(_e(t),t.subtreeFlags&6&&(t.flags|=8192)):_e(t),i=t.updateQueue,i!==null&&xr(t,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==i&&(t.flags|=2048),e!==null&&lt(_n),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Yi(Fe),_e(t),null;case 25:return null;case 30:return null}throw Error(A(156,t.tag))}function Ph(e,t){switch(tc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Yi(Fe),Na(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Xr(t),null;case 31:if(t.memoizedState!==null){if(Ct(t),t.alternate===null)throw Error(A(340));Hn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ct(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(A(340));Hn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return lt(Xe),null;case 4:return Na(),null;case 10:return Yi(t.type),null;case 22:case 23:return Ct(t),rc(),e!==null&&lt(_n),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Yi(Fe),null;case 25:return null;default:return null}}function Hp(e,t){switch(tc(t),t.tag){case 3:Yi(Fe),Na();break;case 26:case 27:case 5:Xr(t);break;case 4:Na();break;case 31:t.memoizedState!==null&&Ct(t);break;case 13:Ct(t);break;case 19:lt(Xe);break;case 10:Yi(t.type);break;case 22:case 23:Ct(t),rc(),e!==null&&lt(_n);break;case 24:Yi(Fe)}}function Fl(e,t){try{var i=t.updateQueue,n=i!==null?i.lastEffect:null;if(n!==null){var a=n.next;i=a;do{if((i.tag&e)===e){n=void 0;var l=i.create,r=i.inst;n=l(),r.destroy=n}i=i.next}while(i!==a)}}catch(u){ze(t,t.return,u)}}function bn(e,t,i){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){var r=n.inst,u=r.destroy;if(u!==void 0){r.destroy=void 0,a=t;var s=i,o=u;try{o()}catch(d){ze(a,s,d)}}}n=n.next}while(n!==l)}}catch(d){ze(t,t.return,d)}}function Kp(e){var t=e.updateQueue;if(t!==null){var i=e.stateNode;try{Jm(t,i)}catch(n){ze(e,e.return,n)}}}function jp(e,t,i){i.props=qn(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(n){ze(e,t,n)}}function Dl(e,t){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof i=="function"?e.refCleanup=i(n):i.current=n}}catch(a){ze(e,t,a)}}function ki(e,t){var i=e.ref,n=e.refCleanup;if(i!==null)if(typeof n=="function")try{n()}catch(a){ze(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(a){ze(e,t,a)}else i.current=null}function Vp(e){var t=e.type,i=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":i.autoFocus&&n.focus();break e;case"img":i.src?n.src=i.src:i.srcSet&&(n.srcset=i.srcSet)}}catch(a){ze(e,e.return,a)}}function Cs(e,t,i){try{var n=e.stateNode;b0(n,e.type,i,t),n[zt]=t}catch(a){ze(e,e.return,a)}}function qp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sn(e.type)||e.tag===4}function Rs(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||qp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Do(e,t,i){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(e,t):(t=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,t.appendChild(e),i=i._reactRootContainer,i!=null||t.onclick!==null||(t.onclick=Ri));else if(n!==4&&(n===27&&Sn(e.type)&&(i=e.stateNode,t=null),e=e.child,e!==null))for(Do(e,t,i),e=e.sibling;e!==null;)Do(e,t,i),e=e.sibling}function lu(e,t,i){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?i.insertBefore(e,t):i.appendChild(e);else if(n!==4&&(n===27&&Sn(e.type)&&(i=e.stateNode),e=e.child,e!==null))for(lu(e,t,i),e=e.sibling;e!==null;)lu(e,t,i),e=e.sibling}function Gp(e){var t=e.stateNode,i=e.memoizedProps;try{for(var n=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);ct(t,n,i),t[ut]=e,t[zt]=i}catch(l){ze(e,e.return,l)}}var Oi=!1,Je=!1,Bs=!1,Df=typeof WeakSet=="function"?WeakSet:Set,nt=null;function e0(e,t){if(e=e.containerInfo,wo=ku,e=Lm(e),Fo(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var n=i.getSelection&&i.getSelection();if(n&&n.rangeCount!==0){i=n.anchorNode;var a=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{i.nodeType,l.nodeType}catch{i=null;break e}var r=0,u=-1,s=-1,o=0,d=0,h=e,p=null;t:for(;;){for(var g;h!==i||a!==0&&h.nodeType!==3||(u=r+a),h!==l||n!==0&&h.nodeType!==3||(s=r+n),h.nodeType===3&&(r+=h.nodeValue.length),(g=h.firstChild)!==null;)p=h,h=g;for(;;){if(h===e)break t;if(p===i&&++o===a&&(u=r),p===l&&++d===n&&(s=r),(g=h.nextSibling)!==null)break;h=p,p=h.parentNode}h=g}i=u===-1||s===-1?null:{start:u,end:s}}else i=null}i=i||{start:0,end:0}}else i=null;for(Lo={focusedElem:e,selectionRange:i},ku=!1,nt=t;nt!==null;)if(t=nt,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,nt=e;else for(;nt!==null;){switch(t=nt,l=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(i=0;i<e.length;i++)a=e[i],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,i=t,a=l.memoizedProps,l=l.memoizedState,n=i.stateNode;try{var b=qn(i.type,a);e=n.getSnapshotBeforeUpdate(b,l),n.__reactInternalSnapshotBeforeUpdate=e}catch(w){ze(i,i.return,w)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,i=e.nodeType,i===9)Co(e);else if(i===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Co(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(A(163))}if(e=t.sibling,e!==null){e.return=t.return,nt=e;break}nt=t.return}}function Xp(e,t,i){var n=i.flags;switch(i.tag){case 0:case 11:case 15:Mi(e,i),n&4&&Fl(5,i);break;case 1:if(Mi(e,i),n&4)if(e=i.stateNode,t===null)try{e.componentDidMount()}catch(r){ze(i,i.return,r)}else{var a=qn(i.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){ze(i,i.return,r)}}n&64&&Kp(i),n&512&&Dl(i,i.return);break;case 3:if(Mi(e,i),n&64&&(e=i.updateQueue,e!==null)){if(t=null,i.child!==null)switch(i.child.tag){case 27:case 5:t=i.child.stateNode;break;case 1:t=i.child.stateNode}try{Jm(e,t)}catch(r){ze(i,i.return,r)}}break;case 27:t===null&&n&4&&Gp(i);case 26:case 5:Mi(e,i),t===null&&n&4&&Vp(i),n&512&&Dl(i,i.return);break;case 12:Mi(e,i);break;case 31:Mi(e,i),n&4&&Qp(e,i);break;case 13:Mi(e,i),n&4&&Jp(e,i),n&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=o0.bind(null,i),T0(e,i))));break;case 22:if(n=i.memoizedState!==null||Oi,!n){t=t!==null&&t.memoizedState!==null||Je,a=Oi;var l=Je;Oi=n,(Je=t)&&!l?wi(e,i,(i.subtreeFlags&8772)!==0):Mi(e,i),Oi=a,Je=l}break;case 30:break;default:Mi(e,i)}}function Zp(e){var t=e.alternate;t!==null&&(e.alternate=null,Zp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Go(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var je=null,St=!1;function Ni(e,t,i){for(i=i.child;i!==null;)$p(e,t,i),i=i.sibling}function $p(e,t,i){if(Yt&&typeof Yt.onCommitFiberUnmount=="function")try{Yt.onCommitFiberUnmount(ql,i)}catch{}switch(i.tag){case 26:Je||ki(i,t),Ni(e,t,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Je||ki(i,t);var n=je,a=St;Sn(i.type)&&(je=i.stateNode,St=!1),Ni(e,t,i),Tl(i.stateNode),je=n,St=a;break;case 5:Je||ki(i,t);case 6:if(n=je,a=St,je=null,Ni(e,t,i),je=n,St=a,je!==null)if(St)try{(je.nodeType===9?je.body:je.nodeName==="HTML"?je.ownerDocument.body:je).removeChild(i.stateNode)}catch(l){ze(i,t,l)}else try{je.removeChild(i.stateNode)}catch(l){ze(i,t,l)}break;case 18:je!==null&&(St?(e=je,Uf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),Ua(e)):Uf(je,i.stateNode));break;case 4:n=je,a=St,je=i.stateNode.containerInfo,St=!0,Ni(e,t,i),je=n,St=a;break;case 0:case 11:case 14:case 15:bn(2,i,t),Je||bn(4,i,t),Ni(e,t,i);break;case 1:Je||(ki(i,t),n=i.stateNode,typeof n.componentWillUnmount=="function"&&jp(i,t,n)),Ni(e,t,i);break;case 21:Ni(e,t,i);break;case 22:Je=(n=Je)||i.memoizedState!==null,Ni(e,t,i),Je=n;break;default:Ni(e,t,i)}}function Qp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ua(e)}catch(i){ze(t,t.return,i)}}}function Jp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ua(e)}catch(i){ze(t,t.return,i)}}function t0(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Df),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Df),t;default:throw Error(A(435,e.tag))}}function Sr(e,t){var i=t0(e);t.forEach(function(n){if(!i.has(n)){i.add(n);var a=c0.bind(null,e,n);n.then(a,a)}})}function vt(e,t){var i=t.deletions;if(i!==null)for(var n=0;n<i.length;n++){var a=i[n],l=e,r=t,u=r;e:for(;u!==null;){switch(u.tag){case 27:if(Sn(u.type)){je=u.stateNode,St=!1;break e}break;case 5:je=u.stateNode,St=!1;break e;case 3:case 4:je=u.stateNode.containerInfo,St=!0;break e}u=u.return}if(je===null)throw Error(A(160));$p(l,r,a),je=null,St=!1,l=a.alternate,l!==null&&(l.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Fp(t,e),t=t.sibling}var ri=null;function Fp(e,t){var i=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:vt(t,e),xt(e),n&4&&(bn(3,e,e.return),Fl(3,e),bn(5,e,e.return));break;case 1:vt(t,e),xt(e),n&512&&(Je||i===null||ki(i,i.return)),n&64&&Oi&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:var a=ri;if(vt(t,e),xt(e),n&512&&(Je||i===null||ki(i,i.return)),n&4){var l=i!==null?i.memoizedState:null;if(n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null){e:{n=e.type,i=e.memoizedProps,a=a.ownerDocument||a;t:switch(n){case"title":l=a.getElementsByTagName("title")[0],(!l||l[Zl]||l[ut]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(n),a.head.insertBefore(l,a.querySelector("head > title"))),ct(l,n,i),l[ut]=e,at(l),n=l;break e;case"link":var r=Xf("link","href",a).get(n+(i.href||""));if(r){for(var u=0;u<r.length;u++)if(l=r[u],l.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&l.getAttribute("rel")===(i.rel==null?null:i.rel)&&l.getAttribute("title")===(i.title==null?null:i.title)&&l.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){r.splice(u,1);break t}}l=a.createElement(n),ct(l,n,i),a.head.appendChild(l);break;case"meta":if(r=Xf("meta","content",a).get(n+(i.content||""))){for(u=0;u<r.length;u++)if(l=r[u],l.getAttribute("content")===(i.content==null?null:""+i.content)&&l.getAttribute("name")===(i.name==null?null:i.name)&&l.getAttribute("property")===(i.property==null?null:i.property)&&l.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&l.getAttribute("charset")===(i.charSet==null?null:i.charSet)){r.splice(u,1);break t}}l=a.createElement(n),ct(l,n,i),a.head.appendChild(l);break;default:throw Error(A(468,n))}l[ut]=e,at(l),n=l}e.stateNode=n}else Zf(a,e.type,e.stateNode);else e.stateNode=Gf(a,n,e.memoizedProps);else l!==n?(l===null?i.stateNode!==null&&(i=i.stateNode,i.parentNode.removeChild(i)):l.count--,n===null?Zf(a,e.type,e.stateNode):Gf(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Cs(e,e.memoizedProps,i.memoizedProps)}break;case 27:vt(t,e),xt(e),n&512&&(Je||i===null||ki(i,i.return)),i!==null&&n&4&&Cs(e,e.memoizedProps,i.memoizedProps);break;case 5:if(vt(t,e),xt(e),n&512&&(Je||i===null||ki(i,i.return)),e.flags&32){a=e.stateNode;try{wa(a,"")}catch(b){ze(e,e.return,b)}}n&4&&e.stateNode!=null&&(a=e.memoizedProps,Cs(e,a,i!==null?i.memoizedProps:a)),n&1024&&(Bs=!0);break;case 6:if(vt(t,e),xt(e),n&4){if(e.stateNode===null)throw Error(A(162));n=e.memoizedProps,i=e.stateNode;try{i.nodeValue=n}catch(b){ze(e,e.return,b)}}break;case 3:if(Kr=null,a=ri,ri=mu(t.containerInfo),vt(t,e),ri=a,xt(e),n&4&&i!==null&&i.memoizedState.isDehydrated)try{Ua(t.containerInfo)}catch(b){ze(e,e.return,b)}Bs&&(Bs=!1,Wp(e));break;case 4:n=ri,ri=mu(e.stateNode.containerInfo),vt(t,e),xt(e),ri=n;break;case 12:vt(t,e),xt(e);break;case 31:vt(t,e),xt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Sr(e,n)));break;case 13:vt(t,e),xt(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Mu=_t()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Sr(e,n)));break;case 22:a=e.memoizedState!==null;var s=i!==null&&i.memoizedState!==null,o=Oi,d=Je;if(Oi=o||a,Je=d||s,vt(t,e),Je=d,Oi=o,xt(e),n&8192)e:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(i===null||s||Oi||Je||Cn(e)),i=null,t=e;;){if(t.tag===5||t.tag===26){if(i===null){s=i=t;try{if(l=s.stateNode,a)r=l.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{u=s.stateNode;var h=s.memoizedProps.style,p=h!=null&&h.hasOwnProperty("display")?h.display:null;u.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(b){ze(s,s.return,b)}}}else if(t.tag===6){if(i===null){s=t;try{s.stateNode.nodeValue=a?"":s.memoizedProps}catch(b){ze(s,s.return,b)}}}else if(t.tag===18){if(i===null){s=t;try{var g=s.stateNode;a?Hf(g,!0):Hf(s.stateNode,!1)}catch(b){ze(s,s.return,b)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;i===t&&(i=null),t=t.return}i===t&&(i=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,Sr(e,i))));break;case 19:vt(t,e),xt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Sr(e,n)));break;case 30:break;case 21:break;default:vt(t,e),xt(e)}}function xt(e){var t=e.flags;if(t&2){try{for(var i,n=e.return;n!==null;){if(qp(n)){i=n;break}n=n.return}if(i==null)throw Error(A(160));switch(i.tag){case 27:var a=i.stateNode,l=Rs(e);lu(e,l,a);break;case 5:var r=i.stateNode;i.flags&32&&(wa(r,""),i.flags&=-33);var u=Rs(e);lu(e,u,r);break;case 3:case 4:var s=i.stateNode.containerInfo,o=Rs(e);Do(e,o,s);break;default:throw Error(A(161))}}catch(d){ze(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Wp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Wp(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Mi(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Xp(e,t.alternate,t),t=t.sibling}function Cn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:bn(4,t,t.return),Cn(t);break;case 1:ki(t,t.return);var i=t.stateNode;typeof i.componentWillUnmount=="function"&&jp(t,t.return,i),Cn(t);break;case 27:Tl(t.stateNode);case 26:case 5:ki(t,t.return),Cn(t);break;case 22:t.memoizedState===null&&Cn(t);break;case 30:Cn(t);break;default:Cn(t)}e=e.sibling}}function wi(e,t,i){for(i=i&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,a=e,l=t,r=l.flags;switch(l.tag){case 0:case 11:case 15:wi(a,l,i),Fl(4,l);break;case 1:if(wi(a,l,i),n=l,a=n.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(o){ze(n,n.return,o)}if(n=l,a=n.updateQueue,a!==null){var u=n.stateNode;try{var s=a.shared.hiddenCallbacks;if(s!==null)for(a.shared.hiddenCallbacks=null,a=0;a<s.length;a++)Qm(s[a],u)}catch(o){ze(n,n.return,o)}}i&&r&64&&Kp(l),Dl(l,l.return);break;case 27:Gp(l);case 26:case 5:wi(a,l,i),i&&n===null&&r&4&&Vp(l),Dl(l,l.return);break;case 12:wi(a,l,i);break;case 31:wi(a,l,i),i&&r&4&&Qp(a,l);break;case 13:wi(a,l,i),i&&r&4&&Jp(a,l);break;case 22:l.memoizedState===null&&wi(a,l,i),Dl(l,l.return);break;case 30:break;default:wi(a,l,i)}t=t.sibling}}function Sc(e,t){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&Ql(i))}function Dc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ql(e))}function li(e,t,i,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ip(e,t,i,n),t=t.sibling}function Ip(e,t,i,n){var a=t.flags;switch(t.tag){case 0:case 11:case 15:li(e,t,i,n),a&2048&&Fl(9,t);break;case 1:li(e,t,i,n);break;case 3:li(e,t,i,n),a&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ql(e)));break;case 12:if(a&2048){li(e,t,i,n),e=t.stateNode;try{var l=t.memoizedProps,r=l.id,u=l.onPostCommit;typeof u=="function"&&u(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(s){ze(t,t.return,s)}}else li(e,t,i,n);break;case 31:li(e,t,i,n);break;case 13:li(e,t,i,n);break;case 23:break;case 22:l=t.stateNode,r=t.alternate,t.memoizedState!==null?l._visibility&2?li(e,t,i,n):El(e,t):l._visibility&2?li(e,t,i,n):(l._visibility|=2,ua(e,t,i,n,(t.subtreeFlags&10256)!==0||!1)),a&2048&&Sc(r,t);break;case 24:li(e,t,i,n),a&2048&&Dc(t.alternate,t);break;default:li(e,t,i,n)}}function ua(e,t,i,n,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,r=t,u=i,s=n,o=r.flags;switch(r.tag){case 0:case 11:case 15:ua(l,r,u,s,a),Fl(8,r);break;case 23:break;case 22:var d=r.stateNode;r.memoizedState!==null?d._visibility&2?ua(l,r,u,s,a):El(l,r):(d._visibility|=2,ua(l,r,u,s,a)),a&&o&2048&&Sc(r.alternate,r);break;case 24:ua(l,r,u,s,a),a&&o&2048&&Dc(r.alternate,r);break;default:ua(l,r,u,s,a)}t=t.sibling}}function El(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var i=e,n=t,a=n.flags;switch(n.tag){case 22:El(i,n),a&2048&&Sc(n.alternate,n);break;case 24:El(i,n),a&2048&&Dc(n.alternate,n);break;default:El(i,n)}t=t.sibling}}var pl=8192;function ra(e,t,i){if(e.subtreeFlags&pl)for(e=e.child;e!==null;)Pp(e,t,i),e=e.sibling}function Pp(e,t,i){switch(e.tag){case 26:ra(e,t,i),e.flags&pl&&e.memoizedState!==null&&H0(i,ri,e.memoizedState,e.memoizedProps);break;case 5:ra(e,t,i);break;case 3:case 4:var n=ri;ri=mu(e.stateNode.containerInfo),ra(e,t,i),ri=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=pl,pl=16777216,ra(e,t,i),pl=n):ra(e,t,i));break;default:ra(e,t,i)}}function eg(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ul(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var n=t[i];nt=n,ig(n,e)}eg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)tg(e),e=e.sibling}function tg(e){switch(e.tag){case 0:case 11:case 15:ul(e),e.flags&2048&&bn(9,e,e.return);break;case 3:ul(e);break;case 12:ul(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ur(e)):ul(e);break;default:ul(e)}}function Ur(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var n=t[i];nt=n,ig(n,e)}eg(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:bn(8,t,t.return),Ur(t);break;case 22:i=t.stateNode,i._visibility&2&&(i._visibility&=-3,Ur(t));break;default:Ur(t)}e=e.sibling}}function ig(e,t){for(;nt!==null;){var i=nt;switch(i.tag){case 0:case 11:case 15:bn(8,i,t);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var n=i.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Ql(i.memoizedState.cache)}if(n=i.child,n!==null)n.return=i,nt=n;else e:for(i=e;nt!==null;){n=nt;var a=n.sibling,l=n.return;if(Zp(n),n===i){nt=null;break e}if(a!==null){a.return=l,nt=a;break e}nt=l}}}var i0={getCacheForType:function(e){var t=ot(Fe),i=t.data.get(e);return i===void 0&&(i=e(),t.data.set(e,i)),i},cacheSignal:function(){return ot(Fe).controller.signal}},n0=typeof WeakMap=="function"?WeakMap:Map,xe=0,Ne=null,fe=null,pe=0,Ee=0,Ot=null,ln=!1,qa=!1,Ec=!1,qi=0,Ge=0,vn=0,Un=0,zc=0,Bt=0,Ra=0,zl=null,Dt=null,Eo=!1,Mu=0,ng=0,ru=1/0,uu=null,fn=null,Pe=0,mn=null,Ba=null,Ui=0,zo=0,Ao=null,ag=null,Al=0,To=null;function Ht(){return(xe&2)!==0&&pe!==0?pe&-pe:F.T!==null?Tc():mm()}function lg(){if(Bt===0)if((pe&536870912)===0||ke){var e=fr;fr<<=1,(fr&3932160)===0&&(fr=262144),Bt=e}else Bt=536870912;return e=jt.current,e!==null&&(e.flags|=32),Bt}function Et(e,t,i){(e===Ne&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)&&(_a(e,0),rn(e,pe,Bt,!1)),Xl(e,i),((xe&2)===0||e!==Ne)&&(e===Ne&&((xe&2)===0&&(Un|=i),Ge===4&&rn(e,pe,Bt,!1)),bi(e))}function rg(e,t,i){if((xe&6)!==0)throw Error(A(327));var n=!i&&(t&127)===0&&(t&e.expiredLanes)===0||Gl(e,t),a=n?r0(e,t):_s(e,t,!0),l=n;do{if(a===0){qa&&!n&&rn(e,t,0,!1);break}else{if(i=e.current.alternate,l&&!a0(i)){a=_s(e,t,!1),l=!1;continue}if(a===2){if(l=t,e.errorRecoveryDisabledLanes&l)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var u=e;a=zl;var s=u.current.memoizedState.isDehydrated;if(s&&(_a(u,r).flags|=256),r=_s(u,r,!1),r!==2){if(Ec&&!s){u.errorRecoveryDisabledLanes|=l,Un|=l,a=4;break e}l=Dt,Dt=a,l!==null&&(Dt===null?Dt=l:Dt.push.apply(Dt,l))}a=r}if(l=!1,a!==2)continue}}if(a===1){_a(e,0),rn(e,t,0,!0);break}e:{switch(n=e,l=a,l){case 0:case 1:throw Error(A(345));case 4:if((t&4194048)!==t)break;case 6:rn(n,t,Bt,!ln);break e;case 2:Dt=null;break;case 3:case 5:break;default:throw Error(A(329))}if((t&62914560)===t&&(a=Mu+300-_t(),10<a)){if(rn(n,t,Bt,!ln),hu(n,0,!0)!==0)break e;Ui=t,n.timeoutHandle=Ag(Ef.bind(null,n,i,Dt,uu,Eo,t,Bt,Un,Ra,ln,l,"Throttled",-0,0),a);break e}Ef(n,i,Dt,uu,Eo,t,Bt,Un,Ra,ln,l,null,-0,0)}}break}while(!0);bi(e)}function Ef(e,t,i,n,a,l,r,u,s,o,d,h,p,g){if(e.timeoutHandle=-1,h=t.subtreeFlags,h&8192||(h&16785408)===16785408){h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ri},Pp(t,l,h);var b=(l&62914560)===l?Mu-_t():(l&4194048)===l?ng-_t():0;if(b=K0(h,b),b!==null){Ui=l,e.cancelPendingCommit=b(Af.bind(null,e,t,l,i,n,a,r,u,s,d,h,null,p,g)),rn(e,l,r,!o);return}}Af(e,t,l,i,n,a,r,u,s)}function a0(e){for(var t=e;;){var i=t.tag;if((i===0||i===11||i===15)&&t.flags&16384&&(i=t.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var n=0;n<i.length;n++){var a=i[n],l=a.getSnapshot;a=a.value;try{if(!Kt(l(),a))return!1}catch{return!1}}if(i=t.child,t.subtreeFlags&16384&&i!==null)i.return=t,t=i;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function rn(e,t,i,n){t&=~zc,t&=~Un,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var a=t;0<a;){var l=31-Ut(a),r=1<<l;n[l]=-1,a&=~r}i!==0&&cm(e,i,t)}function wu(){return(xe&6)===0?(Wl(0,!1),!1):!0}function Ac(){if(fe!==null){if(Ee===0)var e=fe.return;else e=fe,Bi=Qn=null,dc(e),za=null,Rl=0,e=fe;for(;e!==null;)Hp(e.alternate,e),e=e.return;fe=null}}function _a(e,t){var i=e.timeoutHandle;i!==-1&&(e.timeoutHandle=-1,S0(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),Ui=0,Ac(),Ne=e,fe=i=_i(e.current,null),pe=t,Ee=0,Ot=null,ln=!1,qa=Gl(e,t),Ec=!1,Ra=Bt=zc=Un=vn=Ge=0,Dt=zl=null,Eo=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Ut(n),l=1<<a;t|=e[a],n&=~l}return qi=t,Su(),i}function ug(e,t){ae=null,F.H=_l,t===Va||t===Eu?(t=tf(),Ee=3):t===ac?(t=tf(),Ee=4):Ee=t===vc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Ot=t,fe===null&&(Ge=1,nu(e,Wt(t,e.current)))}function sg(){var e=jt.current;return e===null?!0:(pe&4194048)===pe?Pt===null:(pe&62914560)===pe||(pe&536870912)!==0?e===Pt:!1}function og(){var e=F.H;return F.H=_l,e===null?_l:e}function cg(){var e=F.A;return F.A=i0,e}function su(){Ge=4,ln||(pe&4194048)!==pe&&jt.current!==null||(qa=!0),(vn&134217727)===0&&(Un&134217727)===0||Ne===null||rn(Ne,pe,Bt,!1)}function _s(e,t,i){var n=xe;xe|=2;var a=og(),l=cg();(Ne!==e||pe!==t)&&(uu=null,_a(e,t)),t=!1;var r=Ge;e:do try{if(Ee!==0&&fe!==null){var u=fe,s=Ot;switch(Ee){case 8:Ac(),r=6;break e;case 3:case 2:case 9:case 6:jt.current===null&&(t=!0);var o=Ee;if(Ee=0,Ot=null,va(e,u,s,o),i&&qa){r=0;break e}break;default:o=Ee,Ee=0,Ot=null,va(e,u,s,o)}}l0(),r=Ge;break}catch(d){ug(e,d)}while(!0);return t&&e.shellSuspendCounter++,Bi=Qn=null,xe=n,F.H=a,F.A=l,fe===null&&(Ne=null,pe=0,Su()),r}function l0(){for(;fe!==null;)dg(fe)}function r0(e,t){var i=xe;xe|=2;var n=og(),a=cg();Ne!==e||pe!==t?(uu=null,ru=_t()+500,_a(e,t)):qa=Gl(e,t);e:do try{if(Ee!==0&&fe!==null){t=fe;var l=Ot;t:switch(Ee){case 1:Ee=0,Ot=null,va(e,t,l,1);break;case 2:case 9:if(ef(l)){Ee=0,Ot=null,zf(t);break}t=function(){Ee!==2&&Ee!==9||Ne!==e||(Ee=7),bi(e)},l.then(t,t);break e;case 3:Ee=7;break e;case 4:Ee=5;break e;case 7:ef(l)?(Ee=0,Ot=null,zf(t)):(Ee=0,Ot=null,va(e,t,l,7));break;case 5:var r=null;switch(fe.tag){case 26:r=fe.memoizedState;case 5:case 27:var u=fe;if(r?Lg(r):u.stateNode.complete){Ee=0,Ot=null;var s=u.sibling;if(s!==null)fe=s;else{var o=u.return;o!==null?(fe=o,Lu(o)):fe=null}break t}}Ee=0,Ot=null,va(e,t,l,5);break;case 6:Ee=0,Ot=null,va(e,t,l,6);break;case 8:Ac(),Ge=6;break e;default:throw Error(A(462))}}u0();break}catch(d){ug(e,d)}while(!0);return Bi=Qn=null,F.H=n,F.A=a,xe=i,fe!==null?0:(Ne=null,pe=0,Su(),Ge)}function u0(){for(;fe!==null&&!wy();)dg(fe)}function dg(e){var t=Up(e.alternate,e,qi);e.memoizedProps=e.pendingProps,t===null?Lu(e):fe=t}function zf(e){var t=e,i=t.alternate;switch(t.tag){case 15:case 0:t=hf(i,t,t.pendingProps,t.type,void 0,pe);break;case 11:t=hf(i,t,t.pendingProps,t.type.render,t.ref,pe);break;case 5:dc(t);default:Hp(i,t),t=fe=Hm(t,qi),t=Up(i,t,qi)}e.memoizedProps=e.pendingProps,t===null?Lu(e):fe=t}function va(e,t,i,n){Bi=Qn=null,dc(t),za=null,Rl=0;var a=t.return;try{if(Jh(e,a,t,i,pe)){Ge=1,nu(e,Wt(i,e.current)),fe=null;return}}catch(l){if(a!==null)throw fe=a,l;Ge=1,nu(e,Wt(i,e.current)),fe=null;return}t.flags&32768?(ke||n===1?e=!0:qa||(pe&536870912)!==0?e=!1:(ln=e=!0,(n===2||n===9||n===3||n===6)&&(n=jt.current,n!==null&&n.tag===13&&(n.flags|=16384))),fg(t,e)):Lu(t)}function Lu(e){var t=e;do{if((t.flags&32768)!==0){fg(t,ln);return}e=t.return;var i=Ih(t.alternate,t,qi);if(i!==null){fe=i;return}if(t=t.sibling,t!==null){fe=t;return}fe=t=e}while(t!==null);Ge===0&&(Ge=5)}function fg(e,t){do{var i=Ph(e.alternate,e);if(i!==null){i.flags&=32767,fe=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!t&&(e=e.sibling,e!==null)){fe=e;return}fe=e=i}while(e!==null);Ge=6,fe=null}function Af(e,t,i,n,a,l,r,u,s){e.cancelPendingCommit=null;do Ou();while(Pe!==0);if((xe&6)!==0)throw Error(A(327));if(t!==null){if(t===e.current)throw Error(A(177));if(l=t.lanes|t.childLanes,l|=Wo,Ky(e,i,l,r,u,s),e===Ne&&(fe=Ne=null,pe=0),Ba=t,mn=e,Ui=i,zo=l,Ao=a,ag=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,d0(Zr,function(){return yg(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=F.T,F.T=null,a=Se.p,Se.p=2,r=xe,xe|=4;try{e0(e,t,i)}finally{xe=r,Se.p=a,F.T=n}}Pe=1,mg(),pg(),gg()}}function mg(){if(Pe===1){Pe=0;var e=mn,t=Ba,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=F.T,F.T=null;var n=Se.p;Se.p=2;var a=xe;xe|=4;try{Fp(t,e);var l=Lo,r=Lm(e.containerInfo),u=l.focusedElem,s=l.selectionRange;if(r!==u&&u&&u.ownerDocument&&wm(u.ownerDocument.documentElement,u)){if(s!==null&&Fo(u)){var o=s.start,d=s.end;if(d===void 0&&(d=o),"selectionStart"in u)u.selectionStart=o,u.selectionEnd=Math.min(d,u.value.length);else{var h=u.ownerDocument||document,p=h&&h.defaultView||window;if(p.getSelection){var g=p.getSelection(),b=u.textContent.length,w=Math.min(s.start,b),R=s.end===void 0?w:Math.min(s.end,b);!g.extend&&w>R&&(r=R,R=w,w=r);var m=$d(u,w),c=$d(u,R);if(m&&c&&(g.rangeCount!==1||g.anchorNode!==m.node||g.anchorOffset!==m.offset||g.focusNode!==c.node||g.focusOffset!==c.offset)){var k=h.createRange();k.setStart(m.node,m.offset),g.removeAllRanges(),w>R?(g.addRange(k),g.extend(c.node,c.offset)):(k.setEnd(c.node,c.offset),g.addRange(k))}}}}for(h=[],g=u;g=g.parentNode;)g.nodeType===1&&h.push({element:g,left:g.scrollLeft,top:g.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<h.length;u++){var y=h[u];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}ku=!!wo,Lo=wo=null}finally{xe=a,Se.p=n,F.T=i}}e.current=t,Pe=2}}function pg(){if(Pe===2){Pe=0;var e=mn,t=Ba,i=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||i){i=F.T,F.T=null;var n=Se.p;Se.p=2;var a=xe;xe|=4;try{Xp(e,t.alternate,t)}finally{xe=a,Se.p=n,F.T=i}}Pe=3}}function gg(){if(Pe===4||Pe===3){Pe=0,Ly();var e=mn,t=Ba,i=Ui,n=ag;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Pe=5:(Pe=0,Ba=mn=null,kg(e,e.pendingLanes));var a=e.pendingLanes;if(a===0&&(fn=null),qo(i),t=t.stateNode,Yt&&typeof Yt.onCommitFiberRoot=="function")try{Yt.onCommitFiberRoot(ql,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=F.T,a=Se.p,Se.p=2,F.T=null;try{for(var l=e.onRecoverableError,r=0;r<n.length;r++){var u=n[r];l(u.value,{componentStack:u.stack})}}finally{F.T=t,Se.p=a}}(Ui&3)!==0&&Ou(),bi(e),a=e.pendingLanes,(i&261930)!==0&&(a&42)!==0?e===To?Al++:(Al=0,To=e):Al=0,Wl(0,!1)}}function kg(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ql(t)))}function Ou(){return mg(),pg(),gg(),yg()}function yg(){if(Pe!==5)return!1;var e=mn,t=zo;zo=0;var i=qo(Ui),n=F.T,a=Se.p;try{Se.p=32>i?32:i,F.T=null,i=Ao,Ao=null;var l=mn,r=Ui;if(Pe=0,Ba=mn=null,Ui=0,(xe&6)!==0)throw Error(A(331));var u=xe;if(xe|=4,tg(l.current),Ip(l,l.current,r,i),xe=u,Wl(0,!1),Yt&&typeof Yt.onPostCommitFiberRoot=="function")try{Yt.onPostCommitFiberRoot(ql,l)}catch{}return!0}finally{Se.p=a,F.T=n,kg(e,t)}}function Tf(e,t,i){t=Wt(i,t),t=vo(e.stateNode,t,2),e=dn(e,t,2),e!==null&&(Xl(e,2),bi(e))}function ze(e,t,i){if(e.tag===3)Tf(e,e,i);else for(;t!==null;){if(t.tag===3){Tf(t,e,i);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(fn===null||!fn.has(n))){e=Wt(i,e),i=Op(2),n=dn(t,i,2),n!==null&&(Cp(i,n,t,e),Xl(n,2),bi(n));break}}t=t.return}}function Ys(e,t,i){var n=e.pingCache;if(n===null){n=e.pingCache=new n0;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(i)||(Ec=!0,a.add(i),e=s0.bind(null,e,t,i),t.then(e,e))}function s0(e,t,i){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,Ne===e&&(pe&i)===i&&(Ge===4||Ge===3&&(pe&62914560)===pe&&300>_t()-Mu?(xe&2)===0&&_a(e,0):zc|=i,Ra===pe&&(Ra=0)),bi(e)}function hg(e,t){t===0&&(t=om()),e=$n(e,t),e!==null&&(Xl(e,t),bi(e))}function o0(e){var t=e.memoizedState,i=0;t!==null&&(i=t.retryLane),hg(e,i)}function c0(e,t){var i=0;switch(e.tag){case 31:case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(i=a.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(A(314))}n!==null&&n.delete(t),hg(e,i)}function d0(e,t){return jo(e,t)}var ou=null,sa=null,No=!1,cu=!1,Us=!1,un=0;function bi(e){e!==sa&&e.next===null&&(sa===null?ou=sa=e:sa=sa.next=e),cu=!0,No||(No=!0,m0())}function Wl(e,t){if(!Us&&cu){Us=!0;do for(var i=!1,n=ou;n!==null;){if(!t)if(e!==0){var a=n.pendingLanes;if(a===0)var l=0;else{var r=n.suspendedLanes,u=n.pingedLanes;l=(1<<31-Ut(42|e)+1)-1,l&=a&~(r&~u),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(i=!0,Nf(n,l))}else l=pe,l=hu(n,n===Ne?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(l&3)===0||Gl(n,l)||(i=!0,Nf(n,l));n=n.next}while(i);Us=!1}}function f0(){bg()}function bg(){cu=No=!1;var e=0;un!==0&&x0()&&(e=un);for(var t=_t(),i=null,n=ou;n!==null;){var a=n.next,l=vg(n,t);l===0?(n.next=null,i===null?ou=a:i.next=a,a===null&&(sa=i)):(i=n,(e!==0||(l&3)!==0)&&(cu=!0)),n=a}Pe!==0&&Pe!==5||Wl(e,!1),un!==0&&(un=0)}function vg(e,t){for(var i=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var r=31-Ut(l),u=1<<r,s=a[r];s===-1?((u&i)===0||(u&n)!==0)&&(a[r]=Hy(u,t)):s<=t&&(e.expiredLanes|=u),l&=~u}if(t=Ne,i=pe,i=hu(e,e===t?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,i===0||e===t&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&ms(n),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||Gl(e,i)){if(t=i&-i,t===e.callbackPriority)return t;switch(n!==null&&ms(n),qo(i)){case 2:case 8:i=um;break;case 32:i=Zr;break;case 268435456:i=sm;break;default:i=Zr}return n=xg.bind(null,e),i=jo(i,n),e.callbackPriority=t,e.callbackNode=i,t}return n!==null&&n!==null&&ms(n),e.callbackPriority=2,e.callbackNode=null,2}function xg(e,t){if(Pe!==0&&Pe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(Ou()&&e.callbackNode!==i)return null;var n=pe;return n=hu(e,e===Ne?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(rg(e,n,t),vg(e,_t()),e.callbackNode!=null&&e.callbackNode===i?xg.bind(null,e):null)}function Nf(e,t){if(Ou())return null;rg(e,t,!0)}function m0(){D0(function(){(xe&6)!==0?jo(rm,f0):bg()})}function Tc(){if(un===0){var e=La;e===0&&(e=dr,dr<<=1,(dr&261888)===0&&(dr=256)),un=e}return un}function Mf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Mr(""+e)}function wf(e,t){var i=t.ownerDocument.createElement("input");return i.name=t.name,i.value=t.value,e.id&&i.setAttribute("form",e.id),t.parentNode.insertBefore(i,t),e=new FormData(e),i.parentNode.removeChild(i),e}function p0(e,t,i,n,a){if(t==="submit"&&i&&i.stateNode===a){var l=Mf((a[zt]||null).action),r=n.submitter;r&&(t=(t=r[zt]||null)?Mf(t.formAction):r.getAttribute("formAction"),t!==null&&(l=t,r=null));var u=new bu("action","action",null,n,a);e.push({event:u,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(un!==0){var s=r?wf(a,r):new FormData(a);ho(i,{pending:!0,data:s,method:a.method,action:l},null,s)}}else typeof l=="function"&&(u.preventDefault(),s=r?wf(a,r):new FormData(a),ho(i,{pending:!0,data:s,method:a.method,action:l},l,s))},currentTarget:a}]})}}for(Dr=0;Dr<lo.length;Dr++)Er=lo[Dr],Lf=Er.toLowerCase(),Of=Er[0].toUpperCase()+Er.slice(1),ui(Lf,"on"+Of);var Er,Lf,Of,Dr;ui(Cm,"onAnimationEnd");ui(Rm,"onAnimationIteration");ui(Bm,"onAnimationStart");ui("dblclick","onDoubleClick");ui("focusin","onFocus");ui("focusout","onBlur");ui(Oh,"onTransitionRun");ui(Ch,"onTransitionStart");ui(Rh,"onTransitionCancel");ui(_m,"onTransitionEnd");Ma("onMouseEnter",["mouseout","mouseover"]);Ma("onMouseLeave",["mouseout","mouseover"]);Ma("onPointerEnter",["pointerout","pointerover"]);Ma("onPointerLeave",["pointerout","pointerover"]);Gn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Gn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Gn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Gn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Gn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Gn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Yl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),g0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Yl));function Sg(e,t){t=(t&4)!==0;for(var i=0;i<e.length;i++){var n=e[i],a=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var r=n.length-1;0<=r;r--){var u=n[r],s=u.instance,o=u.currentTarget;if(u=u.listener,s!==l&&a.isPropagationStopped())break e;l=u,a.currentTarget=o;try{l(a)}catch(d){Qr(d)}a.currentTarget=null,l=s}else for(r=0;r<n.length;r++){if(u=n[r],s=u.instance,o=u.currentTarget,u=u.listener,s!==l&&a.isPropagationStopped())break e;l=u,a.currentTarget=o;try{l(a)}catch(d){Qr(d)}a.currentTarget=null,l=s}}}}function de(e,t){var i=t[Ws];i===void 0&&(i=t[Ws]=new Set);var n=e+"__bubble";i.has(n)||(Dg(t,e,2,!1),i.add(n))}function Hs(e,t,i){var n=0;t&&(n|=4),Dg(i,e,n,t)}var zr="_reactListening"+Math.random().toString(36).slice(2);function Nc(e){if(!e[zr]){e[zr]=!0,pm.forEach(function(i){i!=="selectionchange"&&(g0.has(i)||Hs(i,!1,e),Hs(i,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[zr]||(t[zr]=!0,Hs("selectionchange",!1,t))}}function Dg(e,t,i,n){switch(_g(t)){case 2:var a=q0;break;case 8:a=G0;break;default:a=Oc}i=a.bind(null,t,i,e),a=void 0,!io||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,i,{capture:!0,passive:a}):e.addEventListener(t,i,!0):a!==void 0?e.addEventListener(t,i,{passive:a}):e.addEventListener(t,i,!1)}function Ks(e,t,i,n,a){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var u=n.stateNode.containerInfo;if(u===a)break;if(r===4)for(r=n.return;r!==null;){var s=r.tag;if((s===3||s===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;u!==null;){if(r=da(u),r===null)return;if(s=r.tag,s===5||s===6||s===26||s===27){n=l=r;continue e}u=u.parentNode}}n=n.return}Sm(function(){var o=l,d=Zo(i),h=[];e:{var p=Ym.get(e);if(p!==void 0){var g=bu,b=e;switch(e){case"keypress":if(Lr(i)===0)break e;case"keydown":case"keyup":g=ch;break;case"focusin":b="focus",g=hs;break;case"focusout":b="blur",g=hs;break;case"beforeblur":case"afterblur":g=hs;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=Ud;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=Iy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=mh;break;case Cm:case Rm:case Bm:g=th;break;case _m:g=gh;break;case"scroll":case"scrollend":g=Fy;break;case"wheel":g=yh;break;case"copy":case"cut":case"paste":g=nh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Kd;break;case"toggle":case"beforetoggle":g=bh}var w=(t&4)!==0,R=!w&&(e==="scroll"||e==="scrollend"),m=w?p!==null?p+"Capture":null:p;w=[];for(var c=o,k;c!==null;){var y=c;if(k=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||k===null||m===null||(y=Ml(c,m),y!=null&&w.push(Ul(c,y,k))),R)break;c=c.return}0<w.length&&(p=new g(p,b,null,i,d),h.push({event:p,listeners:w}))}}if((t&7)===0){e:{if(p=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",p&&i!==to&&(b=i.relatedTarget||i.fromElement)&&(da(b)||b[Ha]))break e;if((g||p)&&(p=d.window===d?d:(p=d.ownerDocument)?p.defaultView||p.parentWindow:window,g?(b=i.relatedTarget||i.toElement,g=o,b=b?da(b):null,b!==null&&(R=Vl(b),w=b.tag,b!==R||w!==5&&w!==27&&w!==6)&&(b=null)):(g=null,b=o),g!==b)){if(w=Ud,y="onMouseLeave",m="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(w=Kd,y="onPointerLeave",m="onPointerEnter",c="pointer"),R=g==null?p:fl(g),k=b==null?p:fl(b),p=new w(y,c+"leave",g,i,d),p.target=R,p.relatedTarget=k,y=null,da(d)===o&&(w=new w(m,c+"enter",b,i,d),w.target=k,w.relatedTarget=R,y=w),R=y,g&&b)t:{for(w=k0,m=g,c=b,k=0,y=m;y;y=w(y))k++;y=0;for(var E=c;E;E=w(E))y++;for(;0<k-y;)m=w(m),k--;for(;0<y-k;)c=w(c),y--;for(;k--;){if(m===c||c!==null&&m===c.alternate){w=m;break t}m=w(m),c=w(c)}w=null}else w=null;g!==null&&Cf(h,p,g,w,!1),b!==null&&R!==null&&Cf(h,R,b,w,!0)}}e:{if(p=o?fl(o):window,g=p.nodeName&&p.nodeName.toLowerCase(),g==="select"||g==="input"&&p.type==="file")var D=Gd;else if(qd(p))if(Nm)D=Mh;else{D=Th;var z=Ah}else g=p.nodeName,!g||g.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?o&&Xo(o.elementType)&&(D=Gd):D=Nh;if(D&&(D=D(e,o))){Tm(h,D,i,d);break e}z&&z(e,p,o),e==="focusout"&&o&&p.type==="number"&&o.memoizedProps.value!=null&&eo(p,"number",p.value)}switch(z=o?fl(o):window,e){case"focusin":(qd(z)||z.contentEditable==="true")&&(pa=z,no=o,yl=null);break;case"focusout":yl=no=pa=null;break;case"mousedown":ao=!0;break;case"contextmenu":case"mouseup":case"dragend":ao=!1,Qd(h,i,d);break;case"selectionchange":if(Lh)break;case"keydown":case"keyup":Qd(h,i,d)}var L;if(Jo)e:{switch(e){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else ma?zm(e,i)&&(x="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(x="onCompositionStart");x&&(Em&&i.locale!=="ko"&&(ma||x!=="onCompositionStart"?x==="onCompositionEnd"&&ma&&(L=Dm()):(an=d,$o="value"in an?an.value:an.textContent,ma=!0)),z=du(o,x),0<z.length&&(x=new Hd(x,e,null,i,d),h.push({event:x,listeners:z}),L?x.data=L:(L=Am(i),L!==null&&(x.data=L)))),(L=xh?Sh(e,i):Dh(e,i))&&(x=du(o,"onBeforeInput"),0<x.length&&(z=new Hd("onBeforeInput","beforeinput",null,i,d),h.push({event:z,listeners:x}),z.data=L)),p0(h,e,o,i,d)}Sg(h,t)})}function Ul(e,t,i){return{instance:e,listener:t,currentTarget:i}}function du(e,t){for(var i=t+"Capture",n=[];e!==null;){var a=e,l=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||l===null||(a=Ml(e,i),a!=null&&n.unshift(Ul(e,a,l)),a=Ml(e,t),a!=null&&n.push(Ul(e,a,l))),e.tag===3)return n;e=e.return}return[]}function k0(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Cf(e,t,i,n,a){for(var l=t._reactName,r=[];i!==null&&i!==n;){var u=i,s=u.alternate,o=u.stateNode;if(u=u.tag,s!==null&&s===n)break;u!==5&&u!==26&&u!==27||o===null||(s=o,a?(o=Ml(i,l),o!=null&&r.unshift(Ul(i,o,s))):a||(o=Ml(i,l),o!=null&&r.push(Ul(i,o,s)))),i=i.return}r.length!==0&&e.push({event:t,listeners:r})}var y0=/\r\n?/g,h0=/\u0000|\uFFFD/g;function Rf(e){return(typeof e=="string"?e:""+e).replace(y0,`
`).replace(h0,"")}function Eg(e,t){return t=Rf(t),Rf(e)===t}function Ae(e,t,i,n,a,l){switch(i){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||wa(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&wa(e,""+n);break;case"className":pr(e,"class",n);break;case"tabIndex":pr(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":pr(e,i,n);break;case"style":xm(e,n,l);break;case"data":if(t!=="object"){pr(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||i!=="href")){e.removeAttribute(i);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(i);break}n=Mr(""+n),e.setAttribute(i,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(i==="formAction"?(t!=="input"&&Ae(e,t,"name",a.name,a,null),Ae(e,t,"formEncType",a.formEncType,a,null),Ae(e,t,"formMethod",a.formMethod,a,null),Ae(e,t,"formTarget",a.formTarget,a,null)):(Ae(e,t,"encType",a.encType,a,null),Ae(e,t,"method",a.method,a,null),Ae(e,t,"target",a.target,a,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(i);break}n=Mr(""+n),e.setAttribute(i,n);break;case"onClick":n!=null&&(e.onclick=Ri);break;case"onScroll":n!=null&&de("scroll",e);break;case"onScrollEnd":n!=null&&de("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(A(61));if(i=n.__html,i!=null){if(a.children!=null)throw Error(A(60));e.innerHTML=i}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}i=Mr(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,""+n):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":n===!0?e.setAttribute(i,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,n):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(i,n):e.removeAttribute(i);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(i):e.setAttribute(i,n);break;case"popover":de("beforetoggle",e),de("toggle",e),Nr(e,"popover",n);break;case"xlinkActuate":Ai(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Ai(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Ai(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Ai(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Ai(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Ai(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Ai(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Ai(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Ai(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Nr(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(i=Qy.get(i)||i,Nr(e,i,n))}}function Mo(e,t,i,n,a,l){switch(i){case"style":xm(e,n,l);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(A(61));if(i=n.__html,i!=null){if(a.children!=null)throw Error(A(60));e.innerHTML=i}}break;case"children":typeof n=="string"?wa(e,n):(typeof n=="number"||typeof n=="bigint")&&wa(e,""+n);break;case"onScroll":n!=null&&de("scroll",e);break;case"onScrollEnd":n!=null&&de("scrollend",e);break;case"onClick":n!=null&&(e.onclick=Ri);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!gm.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(a=i.endsWith("Capture"),t=i.slice(2,a?i.length-7:void 0),l=e[zt]||null,l=l!=null?l[i]:null,typeof l=="function"&&e.removeEventListener(t,l,a),typeof n=="function")){typeof l!="function"&&l!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(t,n,a);break e}i in e?e[i]=n:n===!0?e.setAttribute(i,""):Nr(e,i,n)}}}function ct(e,t,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",e),de("load",e);var n=!1,a=!1,l;for(l in i)if(i.hasOwnProperty(l)){var r=i[l];if(r!=null)switch(l){case"src":n=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(A(137,t));default:Ae(e,t,l,r,i,null)}}a&&Ae(e,t,"srcSet",i.srcSet,i,null),n&&Ae(e,t,"src",i.src,i,null);return;case"input":de("invalid",e);var u=l=r=a=null,s=null,o=null;for(n in i)if(i.hasOwnProperty(n)){var d=i[n];if(d!=null)switch(n){case"name":a=d;break;case"type":r=d;break;case"checked":s=d;break;case"defaultChecked":o=d;break;case"value":l=d;break;case"defaultValue":u=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(A(137,t));break;default:Ae(e,t,n,d,i,null)}}hm(e,l,u,s,o,r,a,!1);return;case"select":de("invalid",e),n=r=l=null;for(a in i)if(i.hasOwnProperty(a)&&(u=i[a],u!=null))switch(a){case"value":l=u;break;case"defaultValue":r=u;break;case"multiple":n=u;default:Ae(e,t,a,u,i,null)}t=l,i=r,e.multiple=!!n,t!=null?Sa(e,!!n,t,!1):i!=null&&Sa(e,!!n,i,!0);return;case"textarea":de("invalid",e),l=a=n=null;for(r in i)if(i.hasOwnProperty(r)&&(u=i[r],u!=null))switch(r){case"value":n=u;break;case"defaultValue":a=u;break;case"children":l=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(A(91));break;default:Ae(e,t,r,u,i,null)}vm(e,n,a,l);return;case"option":for(s in i)i.hasOwnProperty(s)&&(n=i[s],n!=null)&&(s==="selected"?e.selected=n&&typeof n!="function"&&typeof n!="symbol":Ae(e,t,s,n,i,null));return;case"dialog":de("beforetoggle",e),de("toggle",e),de("cancel",e),de("close",e);break;case"iframe":case"object":de("load",e);break;case"video":case"audio":for(n=0;n<Yl.length;n++)de(Yl[n],e);break;case"image":de("error",e),de("load",e);break;case"details":de("toggle",e);break;case"embed":case"source":case"link":de("error",e),de("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(o in i)if(i.hasOwnProperty(o)&&(n=i[o],n!=null))switch(o){case"children":case"dangerouslySetInnerHTML":throw Error(A(137,t));default:Ae(e,t,o,n,i,null)}return;default:if(Xo(t)){for(d in i)i.hasOwnProperty(d)&&(n=i[d],n!==void 0&&Mo(e,t,d,n,i,void 0));return}}for(u in i)i.hasOwnProperty(u)&&(n=i[u],n!=null&&Ae(e,t,u,n,i,null))}function b0(e,t,i,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,l=null,r=null,u=null,s=null,o=null,d=null;for(g in i){var h=i[g];if(i.hasOwnProperty(g)&&h!=null)switch(g){case"checked":break;case"value":break;case"defaultValue":s=h;default:n.hasOwnProperty(g)||Ae(e,t,g,null,n,h)}}for(var p in n){var g=n[p];if(h=i[p],n.hasOwnProperty(p)&&(g!=null||h!=null))switch(p){case"type":l=g;break;case"name":a=g;break;case"checked":o=g;break;case"defaultChecked":d=g;break;case"value":r=g;break;case"defaultValue":u=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(A(137,t));break;default:g!==h&&Ae(e,t,p,g,n,h)}}Ps(e,r,u,s,o,d,l,a);return;case"select":g=r=u=p=null;for(l in i)if(s=i[l],i.hasOwnProperty(l)&&s!=null)switch(l){case"value":break;case"multiple":g=s;default:n.hasOwnProperty(l)||Ae(e,t,l,null,n,s)}for(a in n)if(l=n[a],s=i[a],n.hasOwnProperty(a)&&(l!=null||s!=null))switch(a){case"value":p=l;break;case"defaultValue":u=l;break;case"multiple":r=l;default:l!==s&&Ae(e,t,a,l,n,s)}t=u,i=r,n=g,p!=null?Sa(e,!!i,p,!1):!!n!=!!i&&(t!=null?Sa(e,!!i,t,!0):Sa(e,!!i,i?[]:"",!1));return;case"textarea":g=p=null;for(u in i)if(a=i[u],i.hasOwnProperty(u)&&a!=null&&!n.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:Ae(e,t,u,null,n,a)}for(r in n)if(a=n[r],l=i[r],n.hasOwnProperty(r)&&(a!=null||l!=null))switch(r){case"value":p=a;break;case"defaultValue":g=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(A(91));break;default:a!==l&&Ae(e,t,r,a,n,l)}bm(e,p,g);return;case"option":for(var b in i)p=i[b],i.hasOwnProperty(b)&&p!=null&&!n.hasOwnProperty(b)&&(b==="selected"?e.selected=!1:Ae(e,t,b,null,n,p));for(s in n)p=n[s],g=i[s],n.hasOwnProperty(s)&&p!==g&&(p!=null||g!=null)&&(s==="selected"?e.selected=p&&typeof p!="function"&&typeof p!="symbol":Ae(e,t,s,p,n,g));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var w in i)p=i[w],i.hasOwnProperty(w)&&p!=null&&!n.hasOwnProperty(w)&&Ae(e,t,w,null,n,p);for(o in n)if(p=n[o],g=i[o],n.hasOwnProperty(o)&&p!==g&&(p!=null||g!=null))switch(o){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(A(137,t));break;default:Ae(e,t,o,p,n,g)}return;default:if(Xo(t)){for(var R in i)p=i[R],i.hasOwnProperty(R)&&p!==void 0&&!n.hasOwnProperty(R)&&Mo(e,t,R,void 0,n,p);for(d in n)p=n[d],g=i[d],!n.hasOwnProperty(d)||p===g||p===void 0&&g===void 0||Mo(e,t,d,p,n,g);return}}for(var m in i)p=i[m],i.hasOwnProperty(m)&&p!=null&&!n.hasOwnProperty(m)&&Ae(e,t,m,null,n,p);for(h in n)p=n[h],g=i[h],!n.hasOwnProperty(h)||p===g||p==null&&g==null||Ae(e,t,h,p,n,g)}function Bf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function v0(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,i=performance.getEntriesByType("resource"),n=0;n<i.length;n++){var a=i[n],l=a.transferSize,r=a.initiatorType,u=a.duration;if(l&&u&&Bf(r)){for(r=0,u=a.responseEnd,n+=1;n<i.length;n++){var s=i[n],o=s.startTime;if(o>u)break;var d=s.transferSize,h=s.initiatorType;d&&Bf(h)&&(s=s.responseEnd,r+=d*(s<u?1:(u-o)/(s-o)))}if(--n,t+=8*(l+r)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var wo=null,Lo=null;function fu(e){return e.nodeType===9?e:e.ownerDocument}function _f(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function zg(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Oo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var js=null;function x0(){var e=window.event;return e&&e.type==="popstate"?e===js?!1:(js=e,!0):(js=null,!1)}var Ag=typeof setTimeout=="function"?setTimeout:void 0,S0=typeof clearTimeout=="function"?clearTimeout:void 0,Yf=typeof Promise=="function"?Promise:void 0,D0=typeof queueMicrotask=="function"?queueMicrotask:typeof Yf<"u"?function(e){return Yf.resolve(null).then(e).catch(E0)}:Ag;function E0(e){setTimeout(function(){throw e})}function Sn(e){return e==="head"}function Uf(e,t){var i=t,n=0;do{var a=i.nextSibling;if(e.removeChild(i),a&&a.nodeType===8)if(i=a.data,i==="/$"||i==="/&"){if(n===0){e.removeChild(a),Ua(t);return}n--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")n++;else if(i==="html")Tl(e.ownerDocument.documentElement);else if(i==="head"){i=e.ownerDocument.head,Tl(i);for(var l=i.firstChild;l;){var r=l.nextSibling,u=l.nodeName;l[Zl]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&l.rel.toLowerCase()==="stylesheet"||i.removeChild(l),l=r}}else i==="body"&&Tl(e.ownerDocument.body);i=a}while(i);Ua(t)}function Hf(e,t){var i=e;e=0;do{var n=i.nextSibling;if(i.nodeType===1?t?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(t?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),n&&n.nodeType===8)if(i=n.data,i==="/$"){if(e===0)break;e--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||e++;i=n}while(i)}function Co(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var i=t;switch(t=t.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Co(i),Go(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function z0(e,t,i,n){for(;e.nodeType===1;){var a=i;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Zl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=ei(e.nextSibling),e===null)break}return null}function A0(e,t,i){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=ei(e.nextSibling),e===null))return null;return e}function Tg(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ei(e.nextSibling),e===null))return null;return e}function Ro(e){return e.data==="$?"||e.data==="$~"}function Bo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function T0(e,t){var i=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||i.readyState!=="loading")t();else{var n=function(){t(),i.removeEventListener("DOMContentLoaded",n)};i.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function ei(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var _o=null;function Kf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"||i==="/&"){if(t===0)return ei(e.nextSibling);t--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||t++}e=e.nextSibling}return null}function jf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(t===0)return e;t--}else i!=="/$"&&i!=="/&"||t++}e=e.previousSibling}return null}function Ng(e,t,i){switch(t=fu(i),e){case"html":if(e=t.documentElement,!e)throw Error(A(452));return e;case"head":if(e=t.head,!e)throw Error(A(453));return e;case"body":if(e=t.body,!e)throw Error(A(454));return e;default:throw Error(A(451))}}function Tl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Go(e)}var ti=new Map,Vf=new Set;function mu(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Gi=Se.d;Se.d={f:N0,r:M0,D:w0,C:L0,L:O0,m:C0,X:B0,S:R0,M:_0};function N0(){var e=Gi.f(),t=wu();return e||t}function M0(e){var t=Ka(e);t!==null&&t.tag===5&&t.type==="form"?xp(t):Gi.r(e)}var Ga=typeof document>"u"?null:document;function Mg(e,t,i){var n=Ga;if(n&&typeof t=="string"&&t){var a=Ft(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof i=="string"&&(a+='[crossorigin="'+i+'"]'),Vf.has(a)||(Vf.add(a),e={rel:e,crossOrigin:i,href:t},n.querySelector(a)===null&&(t=n.createElement("link"),ct(t,"link",e),at(t),n.head.appendChild(t)))}}function w0(e){Gi.D(e),Mg("dns-prefetch",e,null)}function L0(e,t){Gi.C(e,t),Mg("preconnect",e,t)}function O0(e,t,i){Gi.L(e,t,i);var n=Ga;if(n&&e&&t){var a='link[rel="preload"][as="'+Ft(t)+'"]';t==="image"&&i&&i.imageSrcSet?(a+='[imagesrcset="'+Ft(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(a+='[imagesizes="'+Ft(i.imageSizes)+'"]')):a+='[href="'+Ft(e)+'"]';var l=a;switch(t){case"style":l=Ya(e);break;case"script":l=Xa(e)}ti.has(l)||(e=Ue({rel:"preload",href:t==="image"&&i&&i.imageSrcSet?void 0:e,as:t},i),ti.set(l,e),n.querySelector(a)!==null||t==="style"&&n.querySelector(Il(l))||t==="script"&&n.querySelector(Pl(l))||(t=n.createElement("link"),ct(t,"link",e),at(t),n.head.appendChild(t)))}}function C0(e,t){Gi.m(e,t);var i=Ga;if(i&&e){var n=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Ft(n)+'"][href="'+Ft(e)+'"]',l=a;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=Xa(e)}if(!ti.has(l)&&(e=Ue({rel:"modulepreload",href:e},t),ti.set(l,e),i.querySelector(a)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Pl(l)))return}n=i.createElement("link"),ct(n,"link",e),at(n),i.head.appendChild(n)}}}function R0(e,t,i){Gi.S(e,t,i);var n=Ga;if(n&&e){var a=xa(n).hoistableStyles,l=Ya(e);t=t||"default";var r=a.get(l);if(!r){var u={loading:0,preload:null};if(r=n.querySelector(Il(l)))u.loading=5;else{e=Ue({rel:"stylesheet",href:e,"data-precedence":t},i),(i=ti.get(l))&&Mc(e,i);var s=r=n.createElement("link");at(s),ct(s,"link",e),s._p=new Promise(function(o,d){s.onload=o,s.onerror=d}),s.addEventListener("load",function(){u.loading|=1}),s.addEventListener("error",function(){u.loading|=2}),u.loading|=4,Hr(r,t,n)}r={type:"stylesheet",instance:r,count:1,state:u},a.set(l,r)}}}function B0(e,t){Gi.X(e,t);var i=Ga;if(i&&e){var n=xa(i).hoistableScripts,a=Xa(e),l=n.get(a);l||(l=i.querySelector(Pl(a)),l||(e=Ue({src:e,async:!0},t),(t=ti.get(a))&&wc(e,t),l=i.createElement("script"),at(l),ct(l,"link",e),i.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(a,l))}}function _0(e,t){Gi.M(e,t);var i=Ga;if(i&&e){var n=xa(i).hoistableScripts,a=Xa(e),l=n.get(a);l||(l=i.querySelector(Pl(a)),l||(e=Ue({src:e,async:!0,type:"module"},t),(t=ti.get(a))&&wc(e,t),l=i.createElement("script"),at(l),ct(l,"link",e),i.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(a,l))}}function qf(e,t,i,n){var a=(a=sn.current)?mu(a):null;if(!a)throw Error(A(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(t=Ya(i.href),i=xa(a).hoistableStyles,n=i.get(t),n||(n={type:"style",instance:null,count:0,state:null},i.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=Ya(i.href);var l=xa(a).hoistableStyles,r=l.get(e);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,r),(l=a.querySelector(Il(e)))&&!l._p&&(r.instance=l,r.state.loading=5),ti.has(e)||(i={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},ti.set(e,i),l||Y0(a,e,i,r.state))),t&&n===null)throw Error(A(528,""));return r}if(t&&n!==null)throw Error(A(529,""));return null;case"script":return t=i.async,i=i.src,typeof i=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Xa(i),i=xa(a).hoistableScripts,n=i.get(t),n||(n={type:"script",instance:null,count:0,state:null},i.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(A(444,e))}}function Ya(e){return'href="'+Ft(e)+'"'}function Il(e){return'link[rel="stylesheet"]['+e+"]"}function wg(e){return Ue({},e,{"data-precedence":e.precedence,precedence:null})}function Y0(e,t,i,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),ct(t,"link",i),at(t),e.head.appendChild(t))}function Xa(e){return'[src="'+Ft(e)+'"]'}function Pl(e){return"script[async]"+e}function Gf(e,t,i){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Ft(i.href)+'"]');if(n)return t.instance=n,at(n),n;var a=Ue({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),at(n),ct(n,"style",a),Hr(n,i.precedence,e),t.instance=n;case"stylesheet":a=Ya(i.href);var l=e.querySelector(Il(a));if(l)return t.state.loading|=4,t.instance=l,at(l),l;n=wg(i),(a=ti.get(a))&&Mc(n,a),l=(e.ownerDocument||e).createElement("link"),at(l);var r=l;return r._p=new Promise(function(u,s){r.onload=u,r.onerror=s}),ct(l,"link",n),t.state.loading|=4,Hr(l,i.precedence,e),t.instance=l;case"script":return l=Xa(i.src),(a=e.querySelector(Pl(l)))?(t.instance=a,at(a),a):(n=i,(a=ti.get(l))&&(n=Ue({},i),wc(n,a)),e=e.ownerDocument||e,a=e.createElement("script"),at(a),ct(a,"link",n),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(A(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,Hr(n,i.precedence,e));return t.instance}function Hr(e,t,i){for(var n=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=n.length?n[n.length-1]:null,l=a,r=0;r<n.length;r++){var u=n[r];if(u.dataset.precedence===t)l=u;else if(l!==a)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=i.nodeType===9?i.head:i,t.insertBefore(e,t.firstChild))}function Mc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function wc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Kr=null;function Xf(e,t,i){if(Kr===null){var n=new Map,a=Kr=new Map;a.set(i,n)}else a=Kr,n=a.get(i),n||(n=new Map,a.set(i,n));if(n.has(e))return n;for(n.set(e,null),i=i.getElementsByTagName(e),a=0;a<i.length;a++){var l=i[a];if(!(l[Zl]||l[ut]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var r=l.getAttribute(t)||"";r=e+r;var u=n.get(r);u?u.push(l):n.set(r,[l])}}return n}function Zf(e,t,i){e=e.ownerDocument||e,e.head.insertBefore(i,t==="title"?e.querySelector("head > title"):null)}function U0(e,t,i){if(i===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Lg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function H0(e,t,i,n){if(i.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var a=Ya(n.href),l=t.querySelector(Il(a));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=pu.bind(e),t.then(e,e)),i.state.loading|=4,i.instance=l,at(l);return}l=t.ownerDocument||t,n=wg(n),(a=ti.get(a))&&Mc(n,a),l=l.createElement("link"),at(l);var r=l;r._p=new Promise(function(u,s){r.onload=u,r.onerror=s}),ct(l,"link",n),i.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(i,t),(t=i.state.preload)&&(i.state.loading&3)===0&&(e.count++,i=pu.bind(e),t.addEventListener("load",i),t.addEventListener("error",i))}}var Vs=0;function K0(e,t){return e.stylesheets&&e.count===0&&jr(e,e.stylesheets),0<e.count||0<e.imgCount?function(i){var n=setTimeout(function(){if(e.stylesheets&&jr(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&Vs===0&&(Vs=62500*v0());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&jr(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>Vs?50:800)+t);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(a)}}:null}function pu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)jr(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var gu=null;function jr(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,gu=new Map,t.forEach(j0,e),gu=null,pu.call(e))}function j0(e,t){if(!(t.state.loading&4)){var i=gu.get(e);if(i)var n=i.get(null);else{i=new Map,gu.set(e,i);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<a.length;l++){var r=a[l];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(i.set(r.dataset.precedence,r),n=r)}n&&i.set(null,n)}a=t.instance,r=a.getAttribute("data-precedence"),l=i.get(r)||n,l===n&&i.set(null,a),i.set(r,a),this.count++,n=pu.bind(this),a.addEventListener("load",n),a.addEventListener("error",n),l?l.parentNode.insertBefore(a,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var Hl={$$typeof:Ci,Provider:null,Consumer:null,_currentValue:Rn,_currentValue2:Rn,_threadCount:0};function V0(e,t,i,n,a,l,r,u,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ps(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ps(0),this.hiddenUpdates=ps(null),this.identifierPrefix=n,this.onUncaughtError=a,this.onCaughtError=l,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function Og(e,t,i,n,a,l,r,u,s,o,d,h){return e=new V0(e,t,i,r,s,o,d,h,u),t=1,l===!0&&(t|=24),l=Rt(3,null,null,t),e.current=l,l.stateNode=e,t=ic(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:n,isDehydrated:i,cache:t},lc(l),e}function Cg(e){return e?(e=ya,e):ya}function Rg(e,t,i,n,a,l){a=Cg(a),n.context===null?n.context=a:n.pendingContext=a,n=cn(t),n.payload={element:i},l=l===void 0?null:l,l!==null&&(n.callback=l),i=dn(e,n,t),i!==null&&(Et(i,e,t),bl(i,e,t))}function $f(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<t?i:t}}function Lc(e,t){$f(e,t),(e=e.alternate)&&$f(e,t)}function Bg(e){if(e.tag===13||e.tag===31){var t=$n(e,67108864);t!==null&&Et(t,e,67108864),Lc(e,67108864)}}function Qf(e){if(e.tag===13||e.tag===31){var t=Ht();t=Vo(t);var i=$n(e,t);i!==null&&Et(i,e,t),Lc(e,t)}}var ku=!0;function q0(e,t,i,n){var a=F.T;F.T=null;var l=Se.p;try{Se.p=2,Oc(e,t,i,n)}finally{Se.p=l,F.T=a}}function G0(e,t,i,n){var a=F.T;F.T=null;var l=Se.p;try{Se.p=8,Oc(e,t,i,n)}finally{Se.p=l,F.T=a}}function Oc(e,t,i,n){if(ku){var a=Yo(n);if(a===null)Ks(e,t,n,yu,i),Jf(e,n);else if(Z0(a,e,t,i,n))n.stopPropagation();else if(Jf(e,n),t&4&&-1<X0.indexOf(e)){for(;a!==null;){var l=Ka(a);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var r=Ln(l.pendingLanes);if(r!==0){var u=l;for(u.pendingLanes|=2,u.entangledLanes|=2;r;){var s=1<<31-Ut(r);u.entanglements[1]|=s,r&=~s}bi(l),(xe&6)===0&&(ru=_t()+500,Wl(0,!1))}}break;case 31:case 13:u=$n(l,2),u!==null&&Et(u,l,2),wu(),Lc(l,2)}if(l=Yo(n),l===null&&Ks(e,t,n,yu,i),l===a)break;a=l}a!==null&&n.stopPropagation()}else Ks(e,t,n,null,i)}}function Yo(e){return e=Zo(e),Cc(e)}var yu=null;function Cc(e){if(yu=null,e=da(e),e!==null){var t=Vl(e);if(t===null)e=null;else{var i=t.tag;if(i===13){if(e=tm(t),e!==null)return e;e=null}else if(i===31){if(e=im(t),e!==null)return e;e=null}else if(i===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return yu=e,null}function _g(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Oy()){case rm:return 2;case um:return 8;case Zr:case Cy:return 32;case sm:return 268435456;default:return 32}default:return 32}}var Uo=!1,pn=null,gn=null,kn=null,Kl=new Map,jl=new Map,tn=[],X0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Jf(e,t){switch(e){case"focusin":case"focusout":pn=null;break;case"dragenter":case"dragleave":gn=null;break;case"mouseover":case"mouseout":kn=null;break;case"pointerover":case"pointerout":Kl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":jl.delete(t.pointerId)}}function sl(e,t,i,n,a,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:i,eventSystemFlags:n,nativeEvent:l,targetContainers:[a]},t!==null&&(t=Ka(t),t!==null&&Bg(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function Z0(e,t,i,n,a){switch(t){case"focusin":return pn=sl(pn,e,t,i,n,a),!0;case"dragenter":return gn=sl(gn,e,t,i,n,a),!0;case"mouseover":return kn=sl(kn,e,t,i,n,a),!0;case"pointerover":var l=a.pointerId;return Kl.set(l,sl(Kl.get(l)||null,e,t,i,n,a)),!0;case"gotpointercapture":return l=a.pointerId,jl.set(l,sl(jl.get(l)||null,e,t,i,n,a)),!0}return!1}function Yg(e){var t=da(e.target);if(t!==null){var i=Vl(t);if(i!==null){if(t=i.tag,t===13){if(t=tm(i),t!==null){e.blockedOn=t,Ld(e.priority,function(){Qf(i)});return}}else if(t===31){if(t=im(i),t!==null){e.blockedOn=t,Ld(e.priority,function(){Qf(i)});return}}else if(t===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Vr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var i=Yo(e.nativeEvent);if(i===null){i=e.nativeEvent;var n=new i.constructor(i.type,i);to=n,i.target.dispatchEvent(n),to=null}else return t=Ka(i),t!==null&&Bg(t),e.blockedOn=i,!1;t.shift()}return!0}function Ff(e,t,i){Vr(e)&&i.delete(t)}function $0(){Uo=!1,pn!==null&&Vr(pn)&&(pn=null),gn!==null&&Vr(gn)&&(gn=null),kn!==null&&Vr(kn)&&(kn=null),Kl.forEach(Ff),jl.forEach(Ff)}function Ar(e,t){e.blockedOn===t&&(e.blockedOn=null,Uo||(Uo=!0,et.unstable_scheduleCallback(et.unstable_NormalPriority,$0)))}var Tr=null;function Wf(e){Tr!==e&&(Tr=e,et.unstable_scheduleCallback(et.unstable_NormalPriority,function(){Tr===e&&(Tr=null);for(var t=0;t<e.length;t+=3){var i=e[t],n=e[t+1],a=e[t+2];if(typeof n!="function"){if(Cc(n||i)===null)continue;break}var l=Ka(i);l!==null&&(e.splice(t,3),t-=3,ho(l,{pending:!0,data:a,method:i.method,action:n},n,a))}}))}function Ua(e){function t(s){return Ar(s,e)}pn!==null&&Ar(pn,e),gn!==null&&Ar(gn,e),kn!==null&&Ar(kn,e),Kl.forEach(t),jl.forEach(t);for(var i=0;i<tn.length;i++){var n=tn[i];n.blockedOn===e&&(n.blockedOn=null)}for(;0<tn.length&&(i=tn[0],i.blockedOn===null);)Yg(i),i.blockedOn===null&&tn.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(n=0;n<i.length;n+=3){var a=i[n],l=i[n+1],r=a[zt]||null;if(typeof l=="function")r||Wf(i);else if(r){var u=null;if(l&&l.hasAttribute("formAction")){if(a=l,r=l[zt]||null)u=r.formAction;else if(Cc(a)!==null)continue}else u=r.action;typeof u=="function"?i[n+1]=u:(i.splice(n,3),n-=3),Wf(i)}}}function Ug(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),n||setTimeout(i,20)}function i(){if(!n&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(i,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Rc(e){this._internalRoot=e}Cu.prototype.render=Rc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(A(409));var i=t.current,n=Ht();Rg(i,n,e,t,null,null)};Cu.prototype.unmount=Rc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Rg(e.current,2,null,e,null,null),wu(),t[Ha]=null}};function Cu(e){this._internalRoot=e}Cu.prototype.unstable_scheduleHydration=function(e){if(e){var t=mm();e={blockedOn:null,target:e,priority:t};for(var i=0;i<tn.length&&t!==0&&t<tn[i].priority;i++);tn.splice(i,0,e),i===0&&Yg(e)}};var If=Pf.version;if(If!=="19.2.8")throw Error(A(527,If,"19.2.8"));Se.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(A(188)):(e=Object.keys(e).join(","),Error(A(268,e)));return e=zy(t),e=e!==null?nm(e):null,e=e===null?null:e.stateNode,e};var Q0={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:F,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ol=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ol.isDisabled&&ol.supportsFiber))try{ql=ol.inject(Q0),Yt=ol}catch{}var ol;Ru.createRoot=function(e,t){if(!em(e))throw Error(A(299));var i=!1,n="",a=Mp,l=wp,r=Lp;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=Og(e,1,!1,null,null,i,n,null,a,l,r,Ug),e[Ha]=t.current,Nc(e),new Rc(t)};Ru.hydrateRoot=function(e,t,i){if(!em(e))throw Error(A(299));var n=!1,a="",l=Mp,r=wp,u=Lp,s=null;return i!=null&&(i.unstable_strictMode===!0&&(n=!0),i.identifierPrefix!==void 0&&(a=i.identifierPrefix),i.onUncaughtError!==void 0&&(l=i.onUncaughtError),i.onCaughtError!==void 0&&(r=i.onCaughtError),i.onRecoverableError!==void 0&&(u=i.onRecoverableError),i.formState!==void 0&&(s=i.formState)),t=Og(e,1,!0,t,i??null,n,a,s,l,r,u,Ug),t.context=Cg(null),i=t.current,n=Ht(),n=Vo(n),a=cn(n),a.callback=null,dn(i,a,n),i=n,t.current.lanes=i,Xl(t,i),bi(t),e[Ha]=t.current,Nc(e),new Cu(t)};Ru.version="19.2.8"});var Vg=fi((Nb,jg)=>{"use strict";function Kg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Kg)}catch(e){console.error(e)}}Kg(),jg.exports=Hg()});var En,Oe,Tt,Me,Vt,Kc,_u,jc,Ja,Qg,Jg,Fg,Wg,Yu,Uu,Rb,Ig,Pg,ek,tk,ik,nk,ak,lk,Hu,rk,uk,sk,ok,ck,dk,fk,Bb,_b,tr=Gt(()=>{"use strict";En=Ve(zi()),Oe=e=>t=>En.default.createElement("svg",{width:t?.size??16,height:t?.size??16,viewBox:"0 0 24 24",className:t?.className,style:t?.style,onClick:t?.onClick,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,xmlns:"http://www.w3.org/2000/svg"},e),Tt=e=>En.default.createElement("path",{d:e,key:e}),Me=(e,t,i,n)=>En.default.createElement("line",{x1:e,y1:t,x2:i,y2:n,key:`${e}${t}${i}${n}`}),Vt=e=>En.default.createElement("polyline",{points:e,key:e}),Kc=e=>En.default.createElement("polygon",{points:e,key:e}),_u=(e,t,i,n,a=0)=>En.default.createElement("rect",{x:e,y:t,width:i,height:n,rx:a,key:`r${e}${t}${i}${n}`}),jc=(e,t,i)=>En.default.createElement("circle",{cx:e,cy:t,r:i,key:`c${e}${t}${i}`}),Ja=Oe([Kc("6 3 20 12 6 21 6 3")]),Qg=Oe([_u(6,4,4,16),_u(14,4,4,16)]),Jg=Oe([Kc("19 20 9 12 19 4 19 20"),Me(5,19,5,5)]),Fg=Oe([Kc("5 4 15 12 5 20 5 4"),Me(19,5,19,19)]),Wg=Oe([_u(3,3,18,18,2)]),Yu=Oe([Vt("1 4 1 10 7 10"),Tt("M3.51 15a9 9 0 1 0 2.13-9.36L1 10")]),Uu=Oe([Tt("M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"),Me(12,9,12,13),Me(12,17,12.01,17)]),Rb=Oe([Vt("4 17 10 11 4 5"),Me(12,19,20,19)]),Ig=Oe([Me(12,5,12,19),Me(5,12,19,12)]),Pg=Oe([Tt("M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z")]),ek=Oe([Tt("M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"),Tt("M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71")]),tk=Oe([jc(11,11,8),Me(21,21,16.65,16.65),Me(11,8,11,14),Me(8,11,14,11)]),ik=Oe([jc(11,11,8),Me(21,21,16.65,16.65),Me(8,11,14,11)]),nk=Oe([Vt("3 6 5 6 21 6"),Tt("M19 6l-1 14H6L5 6"),Me(10,11,10,17),Me(14,11,14,17)]),ak=Oe([Vt("15 3 21 3 21 9"),Vt("9 21 3 21 3 15"),Me(21,3,14,10),Me(3,21,10,14)]),lk=Oe([Me(18,6,6,18),Me(6,6,18,18)]),Hu=Oe([Vt("6 9 12 15 18 9")]),rk=Oe([Vt("9 18 15 12 9 6")]),uk=Oe([Vt("18 16 22 12 18 8"),Vt("6 8 2 12 6 16"),Me(14,4,10,20)]),sk=Oe([Vt("15 10 20 15 15 20"),Tt("M4 4v7a4 4 0 0 0 4 4h12")]),ok=Oe([Tt("M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"),Vt("14 2 14 8 20 8"),Vt("10 13 8 15 10 17"),Vt("14 13 16 15 14 17")]),ck=Oe([Tt("M22 10L12 5 2 10l10 5 10-5z"),Tt("M6 12v5c3 3 9 3 12 0v-5")]),dk=Oe([_u(3,11,18,11,2),Tt("M7 11V7a5 5 0 0 1 10 0v4")]),fk=Oe([Tt("M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"),Tt("M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z")]),Bb=Oe([Tt("M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z")]),_b=Oe([jc(12,12,5),Me(12,1,12,3),Me(12,21,12,23),Me(4.22,4.22,5.64,5.64),Me(18.36,18.36,19.78,19.78),Me(1,12,3,12),Me(21,12,23,12),Me(4.22,19.78,5.64,18.36),Me(18.36,5.64,19.78,4.22)])});var pk=fi(Ku=>{"use strict";var ab=Symbol.for("react.transitional.element"),lb=Symbol.for("react.fragment");function mk(e,t,i){var n=null;if(i!==void 0&&(n=""+i),t.key!==void 0&&(n=""+t.key),"key"in t){i={};for(var a in t)a!=="key"&&(i[a]=t[a])}else i=t;return t=i.ref,{$$typeof:ab,type:e,key:n,ref:t!==void 0?t:null,props:i}}Ku.Fragment=lb;Ku.jsx=mk;Ku.jsxs=mk});var dt=fi((Hb,gk)=>{"use strict";gk.exports=pk()});var kk,Nt,Xi,qc=Gt(()=>{"use strict";kk=["#f59e0b","#fb7185","#a78bfa","#34d399","#f472b6","#60a5fa","#fb923c","#a3e635","#e879f9"],Nt=e=>kk[Math.min(Math.max(e,0),kk.length-1)],Xi=(e,t)=>{let i=parseInt(e.slice(1),16);return`rgba(${i>>16&255}, ${i>>8&255}, ${i&255}, ${t})`}});function hk(e){let t=[];for(let i of e){let n=t.length;if(!(n>0&&t[n-1].x===i.x&&t[n-1].y===i.y)){if(n>1){let a=t[n-2],l=t[n-1];if(a.x===l.x&&l.x===i.x||a.y===l.y&&l.y===i.y){t[n-1]=i;continue}}t.push(i)}}return t}function bk(e,t){let i={};if(t.length===0)return i;let n=1/0,a=1/0,l=-1/0,r=-1/0,u=(D,z)=>{n=Math.min(n,D),a=Math.min(a,z),l=Math.max(l,D),r=Math.max(r,z)};e.forEach(D=>{u(D.x,D.y),u(D.x+D.w,D.y+D.h)}),t.forEach(D=>{u(D.sx,D.sy),u(D.tx,D.ty)});let s=110;n-=s,a-=s,l+=s,r+=s;let o=12;for(;(l-n)/o*((r-a)/o)>16e3;)o+=4;let d=Math.ceil((l-n)/o)+1,h=Math.ceil((r-a)/o)+1,p=d*h,g=(D,z)=>z*d+D,b=D=>Math.min(d-1,Math.max(0,Math.round((D-n)/o))),w=D=>Math.min(h-1,Math.max(0,Math.round((D-a)/o))),R=new Uint8Array(p);for(let D of e){let z=b(D.x-zn),L=b(D.x+D.w+zn),x=w(D.y-zn),N=w(D.y+D.h+zn);for(let Y=x;Y<=N;Y++)for(let B=z;B<=L;B++){let K=n+B*o,W=a+Y*o;K>D.x-zn&&K<D.x+D.w+zn&&W>D.y-zn&&W<D.y+D.h+zn&&(R[g(B,Y)]=1)}}let m=new Uint8Array(p),c=new Uint8Array(p),k=new Float32Array(p*4),y=new Int32Array(p*4),E=new Uint8Array(p*4);for(let D of t){let z=D.sx+Gc[D.sdir]*Vu,L=D.sy+Xc[D.sdir]*Vu,x=D.tx-Gc[D.tdir]*Vu,N=D.ty-Xc[D.tdir]*Vu,Y=g(b(z),w(L)),B=g(b(x),w(N)),K=R[Y],W=R[B];R[Y]=0,R[B]=0,k.fill(1/0),E.fill(0),y.fill(-1);let oe=new Zc,ye=B%d,we=(B-ye)/d,Ie=Z=>{let Re=Z%d,ve=(Z-Re)/d;return Math.abs(Re-ye)+Math.abs(ve-we)},$e=Y*4+D.sdir;k[$e]=0,oe.push(Ie(Y),$e);let Ce=-1,Mt=0;for(;oe.size>0&&Mt<rb;){let Z=oe.pop();if(E[Z])continue;E[Z]=1,Mt++;let Re=Z/4|0,ve=Z%4;if(Re===B){if(ve===D.tdir){Ce=Z;break}let ie=Re*4+D.tdir,bt=k[Z]+yk;bt<k[ie]&&(k[ie]=bt,y[ie]=Z,oe.push(bt,ie))}let it=Re%d,Tn=(Re-it)/d;for(let ie=0;ie<4;ie++){if(ie===(ve+2&3))continue;let bt=it+Gc[ie],Nn=Tn+Xc[ie];if(bt<0||Nn<0||bt>=d||Nn>=h)continue;let qt=g(bt,Nn);if(R[qt])continue;let ft=ie===0||ie===2,$i=1+(ie!==ve?yk:0);$i+=ft?m[qt]*7+c[qt]*2:c[qt]*7+m[qt]*2;let ni=qt*4+ie,oi=k[Z]+$i;oi<k[ni]&&(k[ni]=oi,y[ni]=Z,oe.push(oi+Ie(qt),ni))}}if(R[Y]=K,R[B]=W,Ce<0){i[D.id]=null;continue}let U=[];for(let Z=Ce;Z!==-1;Z=y[Z])U.push(Z/4|0);U.reverse();for(let Z=1;Z<U.length;Z++){let Re=U[Z-1],ve=U[Z];Re!==ve&&(Math.abs(Re-ve)===1?(m[Re]=Math.min(3,m[Re]+1),m[ve]=Math.min(3,m[ve]+1)):(c[Re]=Math.min(3,c[Re]+1),c[ve]=Math.min(3,c[ve]+1)))}let T=U.map(Z=>{let Re=Z%d,ve=(Z-Re)/d;return{x:n+Re*o,y:a+ve*o}});T=hk(T);let C=D.sdir===0||D.sdir===2,_=D.tdir===0||D.tdir===2,I=T.every(Z=>Z.y===T[0].y),he=T.every(Z=>Z.x===T[0].x);if(C&&_&&I&&Math.abs(L-N)>.5){let Z=Math.round((z+x)/2);T=[{x:z,y:L},{x:Z,y:L},{x:Z,y:N},{x,y:N}]}else if(!C&&!_&&he&&Math.abs(z-x)>.5){let Z=Math.round((L+N)/2);T=[{x:z,y:L},{x:z,y:Z},{x,y:Z},{x,y:N}]}else if(T.length===1)T=[{x:z,y:L},{x,y:N}];else{let Z={...T[0]};if(T[0].y===T[1].y===C){T[0]={x:z,y:L};for(let ie=1;ie<T.length;ie++)if(C&&T[ie].y===Z.y)T[ie]={x:T[ie].x,y:L};else if(!C&&T[ie].x===Z.x)T[ie]={x:z,y:T[ie].y};else break}else T[0]=C?{x:T[0].x,y:L}:{x:z,y:T[0].y},T.unshift({x:z,y:L});let ve=T.length-1,it={...T[ve]};if(T[ve-1].y===T[ve].y===_){T[ve]={x,y:N};for(let ie=ve-1;ie>=0;ie--)if(_&&T[ie].y===it.y)T[ie]={x:T[ie].x,y:N};else if(!_&&T[ie].x===it.x)T[ie]={x,y:T[ie].y};else break}else T[ve]=_?{x:T[ve].x,y:N}:{x,y:T[ve].y},T.push({x,y:N})}i[D.id]=hk([{x:D.sx,y:D.sy},...T,{x:D.tx,y:D.ty}])}return i}function $c(e,t=10){if(e.length<2)return"";let i=`M ${e[0].x} ${e[0].y}`;for(let a=1;a<e.length-1;a++){let l=e[a-1],r=e[a],u=e[a+1],s=Math.hypot(r.x-l.x,r.y-l.y),o=Math.hypot(u.x-r.x,u.y-r.y),d=Math.min(t,s/2,o/2),h=r.x-(r.x-l.x)/s*d,p=r.y-(r.y-l.y)/s*d,g=r.x+(u.x-r.x)/o*d,b=r.y+(u.y-r.y)/o*d;i+=` L ${h} ${p} Q ${r.x} ${r.y} ${g} ${b}`}let n=e[e.length-1];return i+=` L ${n.x} ${n.y}`,i}function vk(e){let t=0,i=0;for(let n=0;n<e.length-1;n++){let a=Math.hypot(e[n+1].x-e[n].x,e[n+1].y-e[n].y);a>t&&(t=a,i=n)}return{x:(e[i].x+e[i+1].x)/2,y:(e[i].y+e[i+1].y)/2}}var Gc,Xc,Vu,zn,yk,rb,Zc,xk=Gt(()=>{"use strict";Gc=[1,0,-1,0],Xc=[0,1,0,-1],Vu=18,zn=10,yk=6,rb=9e4,Zc=class{constructor(){this.keys=[];this.vals=[]}get size(){return this.keys.length}push(t,i){let n=this.keys,a=this.vals,l=n.length;for(n.push(t),a.push(i);l>0;){let r=l-1>>1;if(n[r]<=t)break;n[l]=n[r],a[l]=a[r],l=r}n[l]=t,a[l]=i}pop(){let t=this.keys,i=this.vals,n=i[0],a=t.pop(),l=i.pop(),r=t.length;if(r>0){let u=0;for(;;){let s=2*u+1;if(s>=r||(s+1<r&&t[s+1]<t[s]&&s++,t[s]>=a))break;t[u]=t[s],i[u]=i[s],u=s}t[u]=a,i[u]=l}return n}}});var zk={};Ia(zk,{default:()=>Ek});function Dk(e,t,i){return e==="none"||!t?"i\u015Faret":e==="addrdata"&&i!==void 0?`${t} (${i})`:t}function Fa(e){return e?.type==="struct_node"?tt:si}function An(e){if(e?.type==="struct_node"){let t=(e?.fields??[]).length;return Wn+t*In+10}return ir}function ub(e,t){if(!t||t==="__self")return Wn/2;let n=(e?.fields??[]).findIndex(a=>a?.name===t);return n<0?An(e)/2:Wn+n*In+In/2}function Ek({nodes:e,edges:t,onNodeMove:i,onHover:n,hoveredInfo:a,resetSignal:l}){let r=(0,te.useRef)(null),[u,s]=(0,te.useState)({x:0,y:0,w:1200,h:700}),o=(0,te.useRef)(u);o.current=u;let[d,h]=(0,te.useState)(!1),[p,g]=(0,te.useState)({x:0,y:0}),[b,w]=(0,te.useState)(null),[R,m]=(0,te.useState)({x:0,y:0}),[c,k]=(0,te.useState)("addr"),[y,E]=(0,te.useState)(!1);(0,te.useEffect)(()=>{try{localStorage.getItem("pv-info-open")==="1"&&E(!0)}catch{}},[]);let D=f=>E(v=>{let M=f(v);try{localStorage.setItem("pv-info-open",M?"1":"0")}catch{}return M}),[z,L]=(0,te.useState)(null),[x,N]=(0,te.useState)(null),[Y,B]=(0,te.useState)({}),[K,W]=(0,te.useState)({}),[oe,ye]=(0,te.useState)({}),[we,Ie]=(0,te.useState)(null),$e=(0,te.useRef)(!1),Ce=(0,te.useRef)(new Set);(0,te.useEffect)(()=>{B({}),Ce.current=new Set,W({}),ye({}),L(null),N(null)},[l]);let Mt=(0,te.useMemo)(()=>{let f=G=>G?.position??{x:0,y:0},v={},M={};e.forEach(G=>{M[G.id]=G}),e.forEach(G=>{Y[G.id]&&(v[G.id]=Y[G.id])});let O=G=>!Y[G.id]&&G.memRegion==="heap"&&Ce.current.size>0&&!Ce.current.has(G.id),j=!0,ee=0;for(;j&&ee++<e.length+2;){j=!1;for(let G of e){if(v[G.id]||!O(G))continue;let ue=[...t.filter(ce=>ce.targetId===G.id&&ce.sourceId!==G.id).map(ce=>ce.sourceId),...t.filter(ce=>ce.sourceId===G.id&&ce.targetId!==G.id).map(ce=>ce.targetId)].find(ce=>v[ce]&&M[ce]);if(!ue)continue;let $=f(M[ue]),De=v[ue],q=f(G);v[G.id]={x:q.x+(De.x-$.x),y:q.y+(De.y-$.y)},j=!0}}let J=14,P=e.filter(G=>v[G.id]&&!Y[G.id]&&O(G));if(P.length){let G=new Set(P.map($=>$.id)),ge=[];e.forEach($=>{if(!G.has($.id)){let De=v[$.id]??f($);ge.push({x:De.x,y:De.y,w:Fa($),h:An($)})}});let ue=($,De,q,ce)=>ge.some(se=>$<se.x+se.w+J&&$+q+J>se.x&&De<se.y+se.h+J&&De+ce+J>se.y);for(let $ of P){let De=Fa($),q=An($),{x:ce,y:se}=v[$.id];if(ue(ce,se,De,q)){let ai=!1;for(let mt=1;mt<=8&&!ai;mt++){let pt=(De+J)*mt,ci=(q+J)*mt;for(let[di,Wc]of[[0,ci],[pt,0],[-pt,0],[pt,ci],[-pt,ci],[0,-ci],[pt,-ci],[-pt,-ci]])if(!ue(ce+di,se+Wc,De,q)){ce+=di,se+=Wc,ai=!0;break}}v[$.id]={x:ce,y:se}}ge.push({x:ce,y:se,w:De,h:q})}}return v},[e,t,Y]),U=(0,te.useCallback)(f=>Mt[f?.id??""]??f?.position??{x:0,y:0},[Mt]),T=(0,te.useCallback)(()=>{if(!e.length)return null;let f=1/0,v=1/0,M=-1/0,O=-1/0;for(let j of e){let ee=U(j),J=Fa(j),P=An(j);f=Math.min(f,ee.x),v=Math.min(v,ee.y),M=Math.max(M,ee.x+J),O=Math.max(O,ee.y+P)}return{minX:f,minY:v,maxX:M,maxY:O}},[e,U]),C=(0,te.useCallback)(()=>{let f=T();if(!f)return;let v=r?.current?.getBoundingClientRect(),M=v&&v.width>0&&v.height>0?v.width/v.height:1200/700,O=70,j=f.maxX-f.minX+O*2,ee=f.maxY-f.minY+O*2,J=Math.max(j,ee*M),P=J/M;J=Math.min(Math.max(J,300),5e3),P=Math.min(Math.max(P,200),5e3);let G=(f.minX+f.maxX)/2,ge=(f.minY+f.maxY)/2;s({x:G-J/2,y:ge-P/2,w:J,h:P})},[T]),_=(0,te.useRef)(C);_.current=C,(0,te.useEffect)(()=>{let f=T();if(!f)return;(()=>{let M=o.current;return f.minX<M.x||f.minY<M.y||f.maxX>M.x+M.w||f.maxY>M.y+M.h})()&&_.current()},[e,T]);let I=(0,te.useCallback)((f,v)=>{let M=r?.current;if(!M)return{x:0,y:0};let O=M.getBoundingClientRect(),j=u.w/(O?.width??1),ee=u.h/(O?.height??1);return{x:u.x+(f-(O?.left??0))*j,y:u.y+(v-(O?.top??0))*ee}},[u]),he=(0,te.useCallback)(f=>{b||(L(null),N(null),h(!0),g({x:f.clientX,y:f.clientY}))},[b]),Z=(0,te.useCallback)(f=>{if(we){let v=I(f.clientX,f.clientY);W(M=>{let O=[...M[we.edgeId]??[]];return O[we.idx]=v,{...M,[we.edgeId]:O}});return}if(d&&!b){let v=r?.current;if(!v)return;let M=v.getBoundingClientRect(),O=u.w/(M?.width??1),j=u.h/(M?.height??1),ee=(f.clientX-p.x)*O,J=(f.clientY-p.y)*j;s(P=>({...P,x:P.x-ee,y:P.y-J})),g({x:f.clientX,y:f.clientY})}if(b){let v=I(f.clientX,f.clientY),M=v.x-R.x,O=v.y-R.y;$e.current=!0,e.forEach(j=>Ce.current.add(j.id)),B(j=>({...j,[b]:{x:M,y:O}})),i(b,M,O)}},[d,p,b,R,u,I,i,we,e]),Re=(0,te.useCallback)(()=>{if(b&&!$e.current){let f=b;L(v=>v===f?null:f),N(null)}h(!1),w(null),Ie(null)},[b]);(0,te.useEffect)(()=>{let f=r.current;if(!f)return;let v=M=>{M.preventDefault(),M.stopPropagation();let O=Math.max(-60,Math.min(60,M.deltaMode===1?M.deltaY*20:M.deltaY)),j=Math.exp(O*7e-4),ee=f.getBoundingClientRect(),J=(M.clientX-ee.left)/(ee.width||1),P=(M.clientY-ee.top)/(ee.height||1);s(G=>{let ge=Math.max(200,Math.min(5e3,G.w*j)),ue=Math.max(200*(G.h/G.w),Math.min(5e3*(G.h/G.w),G.h*(ge/G.w))),$=G.x+J*G.w,De=G.y+P*G.h;return{x:$-J*ge,y:De-P*ue,w:ge,h:ue}})};return f.addEventListener("wheel",v,{passive:!1}),()=>f.removeEventListener("wheel",v)},[u]),(0,te.useEffect)(()=>{let f=v=>{let M=v?.detail;if(!M)return;if(M.direction==="fit"){_.current();return}if(M.direction==="reset"){s({x:0,y:0,w:1200,h:700});return}let O=M.direction==="in"?.85:1.15;s(j=>({x:j.x,y:j.y,w:Math.max(200,Math.min(5e3,j.w*O)),h:Math.max(200,Math.min(5e3,j.h*O))}))};return window.addEventListener("pointer-viz-zoom",f),()=>window.removeEventListener("pointer-viz-zoom",f)},[]);let ve=(0,te.useCallback)((f,v)=>{v.stopPropagation();let M=(e??[]).find(ee=>ee?.id===f);if(!M)return;let O=I(v.clientX,v.clientY),j=U(M);$e.current=!1,m({x:O.x-(j?.x??0),y:O.y-(j?.y??0)}),w(f)},[e,I,U]),it={},Tn={};{let f={};(t??[]).forEach(v=>{let M=v?.targetId??"";f[M]=(f[M]??-1)+1,it[v?.id??""]=f[M]}),(t??[]).forEach(v=>{Tn[v?.id??""]=(f[v?.targetId??""]??0)+1})}let ie=(0,te.useCallback)(f=>{let v=(e??[]).find(di=>di?.id===f?.sourceId),M=(e??[]).find(di=>di?.id===f?.targetId);if(!v||!M)return null;let O=U(v),j=U(M),ee=Fa(v),J=An(v),P=Fa(M),G=An(M),ge=j.y>=O.y+J+20,ue,$,De;v?.type==="struct_node"?(ue=O.x+ee,$=O.y+ub(v,f?.sourceField),De=0):ge?(ue=O.x+ee/2,$=O.y+J,De=1):(ue=O.x+ee,$=O.y+J/2,De=0);let q=it[f?.id??""]??0,ce=Tn[f?.id??""]??1,se=(q-(ce-1)/2)*16,ai=O.y+J<=j.y+10,mt,pt,ci;if(ai)mt=j.x+P/2+Math.max(-P/2+14,Math.min(P/2-14,se)),pt=j.y,ci=1;else{let di=M?.type==="struct_node"?Wn/2:G/2;mt=j.x,pt=j.y+di+Math.max(-di+8,Math.min(di-8,se)),ci=0}return{source:v,target:M,sp:O,tp:j,sw:ee,sx:ue,sy:$,sdir:De,tx:mt,ty:pt,tdir:ci}},[e,U,t]),bt=te.default.useMemo(()=>{if(b||we)return null;let f=(e??[]).map(M=>{let O=U(M);return{x:O.x,y:O.y,w:Fa(M),h:An(M)}}),v=[];(t??[]).forEach(M=>{if(K[M?.id??""]?.length||M?.selfLoop||M?.sourceId===M?.targetId)return;let O=ie(M);O&&v.push({id:M.id,sx:O.sx,sy:O.sy,sdir:O.sdir,tx:O.tx,ty:O.ty,tdir:O.tdir})});try{return bk(f,v)}catch{return null}},[e,t,Y,K,b,we]),Nn=(0,te.useCallback)(f=>{let v=ie(f);return v?{s:{x:v.sx,y:v.sy},t:{x:v.tx,y:v.ty}}:null},[ie]),qt=(0,te.useCallback)(f=>{let v=ie(f);if(!v)return"";let M=K[f?.id??""];if(M&&M.length)return $c([{x:v.sx,y:v.sy},...M,{x:v.tx,y:v.ty}],8);if(f?.selfLoop||v.source?.id===v.target?.id){let J=v.sp.x+v.sw/2,P=v.sp.y;return`M ${v.sx} ${v.sy} C ${v.sx+80} ${v.sy-30}, ${J+50} ${P-60}, ${J} ${P-2}`}let O=bt?.[f?.id??""];if(O&&O.length>=2)return $c(O,10);let j=v.tx-v.sx,ee=Math.max(40,Math.abs(j)*.4);return`M ${v.sx} ${v.sy} C ${v.sx+ee} ${v.sy}, ${v.tx-ee} ${v.ty}, ${v.tx} ${v.ty}`},[ie,K,bt]),ft=(0,te.useCallback)(f=>{let v=ie(f);if(!v)return{x:0,y:0};let M=K[f?.id??""];if(M&&M.length){let j=[{x:v.sx,y:v.sy},...M,{x:v.tx,y:v.ty}],ee=Math.floor((j.length-1)/2),J=j[ee],P=j[ee+1];return{x:(J.x+P.x)/2,y:(J.y+P.y)/2}}if(f?.selfLoop||v.source?.id===v.target?.id)return{x:v.sx+40,y:v.sy-45};let O=bt?.[f?.id??""];return O&&O.length>=2?vk(O):{x:(v.sx+v.tx)/2,y:(v.sy+v.ty)/2}},[ie,K,bt]),$i=f=>f?.frame?.suspended&&(f?.type==="pointer"||f?.type==="double_pointer")?{bg:"#111827",border:Nt(f.frame.depth),text:Nt(f.frame.depth)}:f?.value==="NULL"||f?.isNull?{bg:"#7f1d1d",border:"#ef4444",text:"#fca5a5"}:f?.type==="struct_node"?{bg:"#134e4a",border:"#2dd4bf",text:"#99f6e4"}:f?.type==="double_pointer"?{bg:"#4a1d6e",border:"#a855f7",text:"#d8b4fe"}:f?.type==="pointer"?{bg:"#7c3a12",border:"#f59e0b",text:"#fde68a"}:{bg:"#1e3a5f",border:"#3b82f6",text:"#93c5fd"},ni=f=>{let v=oe[f];return qu.find(M=>M.hex===v)??qu[0]},oi=f=>a?.type==="node"&&a?.id===f,Q=f=>a?.type==="edge"&&a?.id===f,me=f=>!!(x&&f?.id===x||z&&(f?.sourceId===z||f?.targetId===z)),wt=f=>{if(z&&z===f)return!0;if(x){let v=(t??[]).find(M=>M?.id===x);if(v&&(v.sourceId===f||v.targetId===f))return!0}return!1},Lt=(f,v)=>{if(b)return;let M=r?.current?.getBoundingClientRect();n({type:"node",id:f,position:{x:v.clientX-(M?.left??0),y:v.clientY-(M?.top??0)}})},Di=(f,v)=>{v.stopPropagation(),L(null),N(M=>M===f?null:f)},Zu=(f,v,M)=>{M.stopPropagation(),ye(O=>({...O,[f]:v})),N(null)},ar=(f,v,M,O=!1)=>{let j=K[f]??[],ee=M!==void 0?M:j.length;W(J=>{let P=[...J[f]??[]];return P.splice(ee,0,v),{...J,[f]:P}}),O&&Ie({edgeId:f,idx:ee})},Wa=(f,v)=>{W(M=>{let O=[...M[f]??[]];return O.splice(v,1),{...M,[f]:O}})},$u=(f,v)=>{v.stopPropagation(),W(M=>{let O={...M};return delete O[f],O})},Fc=({cx:f,cy:v,color:M,edgeId:O})=>{let j=O&&x===O,J=(O?oe[O]:void 0)??M;return(0,S.jsxs)("g",{style:{cursor:O?"pointer":"default"},children:[j&&(0,S.jsx)("circle",{cx:f,cy:v,r:Sk+5,fill:"none",stroke:"#fef08a",strokeWidth:"2"}),(0,S.jsx)("circle",{cx:f,cy:v,r:11,fill:"transparent",onMouseDown:O?P=>Di(O,P):void 0}),(0,S.jsx)("circle",{cx:f,cy:v,r:Sk,fill:J,stroke:j?"#fef08a":"#fff",strokeWidth:j?2:1.5,pointerEvents:"none"})]})};return(0,S.jsxs)("div",{className:"relative w-full h-full bg-[#0a0f1a] overflow-hidden rounded-lg",children:[(0,S.jsxs)("svg",{ref:r,className:"w-full h-full cursor-grab active:cursor-grabbing",viewBox:`${u.x} ${u.y} ${u.w} ${u.h}`,onMouseDown:he,onMouseMove:Z,onMouseUp:Re,onMouseLeave:Re,children:[(0,S.jsxs)("defs",{children:[(0,S.jsx)("pattern",{id:"gridSmall",width:"20",height:"20",patternUnits:"userSpaceOnUse",children:(0,S.jsx)("path",{d:"M 20 0 L 0 0 0 20",fill:"none",stroke:"#1a2332",strokeWidth:"0.5"})}),(0,S.jsxs)("pattern",{id:"gridLarge",width:"100",height:"100",patternUnits:"userSpaceOnUse",children:[(0,S.jsx)("rect",{width:"100",height:"100",fill:"url(#gridSmall)"}),(0,S.jsx)("path",{d:"M 100 0 L 0 0 0 100",fill:"none",stroke:"#1e293b",strokeWidth:"1"})]}),qu.map(f=>(0,S.jsxs)(te.default.Fragment,{children:[(0,S.jsx)("marker",{id:`arrowhead-${f.id}`,markerWidth:"12",markerHeight:"8",refX:"11",refY:"4",orient:"auto",markerUnits:"userSpaceOnUse",children:(0,S.jsx)("polygon",{points:"0 0, 12 4, 0 8",fill:f.hex})}),(0,S.jsx)("marker",{id:`arrowheadHover-${f.id}`,markerWidth:"14",markerHeight:"10",refX:"13",refY:"5",orient:"auto",markerUnits:"userSpaceOnUse",children:(0,S.jsx)("polygon",{points:"0 0, 14 5, 0 10",fill:f.activeHex})})]},f.id)),(0,S.jsx)("marker",{id:"arrowhead-deleting",markerWidth:"13",markerHeight:"9",refX:"12",refY:"4.5",orient:"auto",markerUnits:"userSpaceOnUse",children:(0,S.jsx)("polygon",{points:"0 0, 13 4.5, 0 9",fill:"#f43f5e"})}),(0,S.jsxs)("filter",{id:"glow",children:[(0,S.jsx)("feGaussianBlur",{stdDeviation:"3",result:"blur"}),(0,S.jsxs)("feMerge",{children:[(0,S.jsx)("feMergeNode",{in:"blur"}),(0,S.jsx)("feMergeNode",{in:"SourceGraphic"})]})]}),(0,S.jsxs)("linearGradient",{id:"sheen",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,S.jsx)("stop",{offset:"0",stopColor:"#ffffff",stopOpacity:"0.16"}),(0,S.jsx)("stop",{offset:"1",stopColor:"#ffffff",stopOpacity:"0"})]}),(0,S.jsx)("filter",{id:"softShadow",x:"-20%",y:"-20%",width:"140%",height:"150%",children:(0,S.jsx)("feDropShadow",{dx:"0",dy:"5",stdDeviation:"5",floodColor:"#000000",floodOpacity:"0.55"})}),(0,S.jsxs)("filter",{id:"nodeGlow",children:[(0,S.jsx)("feGaussianBlur",{stdDeviation:"4",result:"blur"}),(0,S.jsxs)("feMerge",{children:[(0,S.jsx)("feMergeNode",{in:"blur"}),(0,S.jsx)("feMergeNode",{in:"SourceGraphic"})]})]})]}),(0,S.jsx)("rect",{x:"-5000",y:"-5000",width:"10000",height:"10000",fill:"url(#gridLarge)"}),(t??[]).map(f=>{let v=qt(f);if(!v)return null;let M=f?.id??"",O=Q(M)||me(f),j=ft(f),ee=f?.label&&f?.label!=="=",J=ni(M),P=!!f?.willBeDeleted,G=P?"#f43f5e":O?J.activeHex:J.hex,ge=P?"url(#arrowhead-deleting)":O?`url(#arrowheadHover-${J.id})`:`url(#arrowhead-${J.id})`;return(0,S.jsxs)("g",{children:[(0,S.jsx)("path",{d:v,fill:"none",stroke:"transparent",strokeWidth:"18",style:{cursor:"pointer"},onMouseDown:ue=>ue.stopPropagation(),onClick:ue=>Di(M,ue),onDoubleClick:ue=>{ue.stopPropagation();let $=I(ue.clientX,ue.clientY);ar(M,$),N(M)},onMouseEnter:ue=>{let $=r?.current?.getBoundingClientRect();n({type:"edge",id:M,position:{x:ue.clientX-($?.left??0),y:ue.clientY-($?.top??0)}})},onMouseLeave:()=>n(null)}),(0,S.jsx)("path",{d:v,fill:"none",stroke:G,strokeWidth:P?2.8:O?3:2.2,strokeDasharray:P?"5 4":O?"none":"8 4",markerEnd:ge,filter:O||P?"url(#glow)":"none",opacity:O||P?1:.9,className:"transition-all",pointerEvents:"none"}),ee&&(0,S.jsxs)("g",{pointerEvents:"none",children:[(0,S.jsx)("rect",{x:j.x-f.label.length*3.4-4,y:j.y-9,width:f.label.length*6.8+8,height:"15",rx:"4",fill:"#0d1117",opacity:"0.88"}),(0,S.jsx)("text",{x:j.x,y:j.y+2,fill:P?"#fda4af":J.activeHex,fontSize:"10",fontFamily:"monospace",textAnchor:"middle",children:f.label})]}),P&&(0,S.jsxs)("g",{pointerEvents:"none",children:[(0,S.jsx)("rect",{x:j.x-36,y:j.y+(ee?9:-8),width:"72",height:"15",rx:"4",fill:"#4c0519",stroke:"#f43f5e",strokeWidth:"1",opacity:"0.95"}),(0,S.jsx)("text",{x:j.x,y:j.y+(ee?19.5:2.5),fill:"#fecdd3",fontSize:"8.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"\u2702 Silinecek"})]})]},M||"unknown")}),(e??[]).map(f=>{let v=$i(f),M=oi(f?.id??""),O=wt(f?.id??""),j=M||O,ee=U(f),J=ee?.x??0,P=ee?.y??0;if(f?.type==="struct_node"){let ge=f?.fields??[],ue=An(f);return(0,S.jsxs)("g",{transform:`translate(${J}, ${P})`,onMouseDown:$=>ve(f?.id??"",$),onMouseEnter:$=>Lt(f?.id??"",$),onMouseLeave:()=>{b||n(null)},style:{cursor:b===f?.id?"grabbing":"pointer"},children:[(0,S.jsx)("rect",{width:tt,height:ue,rx:"12",ry:"12",fill:v.bg,stroke:j?"#fef08a":v.border,strokeWidth:j?3:2,filter:j?"url(#nodeGlow)":"url(#softShadow)"}),(0,S.jsx)("rect",{width:tt,height:ue,rx:"12",ry:"12",fill:"url(#sheen)",pointerEvents:"none"}),f?.willBeDeleted&&(0,S.jsx)("rect",{x:"-2",y:"-2",width:tt+4,height:ue+4,rx:"10",ry:"10",fill:"none",stroke:"#f43f5e",strokeWidth:"2.5",strokeDasharray:"6 3",pointerEvents:"none"}),f?.memRegion&&(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"0",y:"-18",width:"52",height:"15",rx:"4",fill:f.memRegion==="heap"?"#7c2d12":"#1e293b",stroke:f.memRegion==="heap"?"#f59e0b":"#64748b",strokeWidth:"1"}),(0,S.jsx)("text",{x:"26",y:"-7",fill:f.memRegion==="heap"?"#fbbf24":"#cbd5e1",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:f.memRegion==="heap"?"HEAP":"STACK"})]}),f?.willBeDeleted&&(0,S.jsxs)("g",{pointerEvents:"none",children:[(0,S.jsx)("rect",{x:tt-86,y:"-18",width:"86",height:"15",rx:"4",fill:"#881337",stroke:"#f43f5e",strokeWidth:"1"}),(0,S.jsx)("text",{x:tt-43,y:"-7",fill:"#fecdd3",fontSize:"8.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"\u{1F5D1} S\u0130L\u0130NECEK"})]}),(0,S.jsx)("path",{d:`M 0 ${Wn} V 12 Q 0 0 12 0 H ${tt-12} Q ${tt} 0 ${tt} 12 V ${Wn} Z`,fill:v.border,opacity:"0.22"}),(0,S.jsx)("rect",{x:"10",y:"8",width:Math.max(34,(f?.dataType??"").length*7.2+14),height:"17",rx:"8.5",fill:v.border,opacity:"0.32"}),(0,S.jsx)("text",{x:10+Math.max(34,(f?.dataType??"").length*7.2+14)/2,y:"20",fill:v.text,fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:f?.dataType??""}),(0,S.jsx)("text",{x:tt-12,y:"20",fill:v.text,fontSize:"10",fontFamily:"monospace",textAnchor:"end",opacity:"0.75",children:f?.address??""}),(0,S.jsxs)("text",{x:"12",y:"43",fill:"#fff",fontSize:"15",fontWeight:"bold",fontFamily:"monospace",children:[f?.name??"",f?.isNull?" = NULL":""]}),ge.map(($,De)=>{let q=Wn+De*In,ce=$?.isPointer&&$?.pointsTo?(t??[]).find(mt=>mt?.sourceId===f?.id&&mt?.sourceField===$?.name):null,se=$?.isPointer?"":`${$?.value??"?"}`,ai=Math.max(30,se.length*8+16);return(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"1",y:q,width:tt-2,height:In,fill:De%2===0?"#000000":"#ffffff",opacity:De%2===0?.16:.04}),(0,S.jsx)("line",{x1:"0",y1:q,x2:tt,y2:q,stroke:v.border,strokeWidth:"0.6",opacity:"0.35"}),$?.isPointer?(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"9",y:q+7,width:"16",height:"16",rx:"4",fill:"#92400e",stroke:"#f59e0b",strokeWidth:"1"}),(0,S.jsx)("text",{x:"17",y:q+19,fill:"#fde68a",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"*"})]}):(0,S.jsx)("circle",{cx:"17",cy:q+In/2,r:"5",fill:"#3b82f6",stroke:"#93c5fd",strokeWidth:"1"}),(0,S.jsx)("text",{x:"32",y:q+20,fill:"#e2e8f0",fontSize:"13",fontFamily:"monospace",children:$?.name??""}),$?.isPointer?$?.pointsTo?(0,S.jsxs)(S.Fragment,{children:[(()=>{let mt=Dk(c,$?.targetAddr,$?.targetData),pt=Math.max(44,mt.length*6.8+14);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:tt-18-pt,y:q+6,width:pt,height:"18",rx:"9",fill:"#164e63",stroke:"#22d3ee",strokeWidth:"1"}),(0,S.jsx)("text",{x:tt-18-pt/2,y:q+19,fill:"#a5f3fc",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:mt})]})})(),(0,S.jsx)(Fc,{cx:tt,cy:q+In/2,color:v.border,edgeId:ce?.id??null})]}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:tt-66,y:q+6,width:"54",height:"18",rx:"9",fill:"#7f1d1d",stroke:"#ef4444",strokeWidth:"1"}),(0,S.jsx)("text",{x:tt-39,y:q+19,fill:"#fecaca",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"NULL \u2205"})]}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:tt-ai-12,y:q+5,width:ai,height:"20",rx:"6",fill:"#0f172a",stroke:"#475569",strokeWidth:"1"}),(0,S.jsx)("text",{x:tt-12-ai/2,y:q+20,fill:"#ffffff",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:se})]})]},De)})]},f?.id??"unknown")}let G=f?.type==="pointer"||f?.type==="double_pointer"?(t??[]).find(ge=>ge?.sourceId===f?.id):null;return(0,S.jsxs)("g",{transform:`translate(${J}, ${P})`,onMouseDown:ge=>ve(f?.id??"",ge),onMouseEnter:ge=>Lt(f?.id??"",ge),onMouseLeave:()=>{b||n(null)},style:{cursor:b===f?.id?"grabbing":"pointer"},children:[(0,S.jsx)("rect",{width:si,height:ir,rx:"12",ry:"12",fill:v.bg,stroke:j?"#fef08a":v.border,strokeWidth:j?3:2,filter:j?"url(#nodeGlow)":"url(#softShadow)"}),(0,S.jsx)("rect",{width:si,height:ir,rx:"12",ry:"12",fill:"url(#sheen)",pointerEvents:"none"}),f?.willBeDeleted&&(0,S.jsx)("rect",{x:"-2",y:"-2",width:si+4,height:ir+4,rx:"10",ry:"10",fill:"none",stroke:"#f43f5e",strokeWidth:"2.5",strokeDasharray:"6 3",pointerEvents:"none"}),f?.memRegion&&(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"0",y:"-18",width:"52",height:"15",rx:"4",fill:f.memRegion==="heap"?"#7c2d12":"#1e293b",stroke:f.memRegion==="heap"?"#f59e0b":"#64748b",strokeWidth:"1"}),(0,S.jsx)("text",{x:"26",y:"-7",fill:f.memRegion==="heap"?"#fbbf24":"#cbd5e1",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:f.memRegion==="heap"?"HEAP":"STACK"})]}),f?.willBeDeleted&&(0,S.jsxs)("g",{pointerEvents:"none",children:[(0,S.jsx)("rect",{x:si-86,y:"-18",width:"86",height:"15",rx:"4",fill:"#881337",stroke:"#f43f5e",strokeWidth:"1"}),(0,S.jsx)("text",{x:si-43,y:"-7",fill:"#fecdd3",fontSize:"8.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"\u{1F5D1} S\u0130L\u0130NECEK"})]}),(0,S.jsx)("path",{d:`M 0 26 V 12 Q 0 0 12 0 H ${si-12} Q ${si} 0 ${si} 12 V 26 Z`,fill:v.border,opacity:"0.22"}),(0,S.jsx)("rect",{x:"10",y:"5",width:Math.max(30,(f?.dataType??"").length*7.2+14),height:"17",rx:"8.5",fill:v.border,opacity:"0.32"}),(0,S.jsx)("text",{x:10+Math.max(30,(f?.dataType??"").length*7.2+14)/2,y:"17",fill:v.text,fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:f?.dataType==="ptr"?"i\u015Faret\xE7i":f?.dataType??""}),(0,S.jsx)("text",{x:si-12,y:"17",fill:v.text,fontSize:"10",fontFamily:"monospace",textAnchor:"end",opacity:"0.85",children:f?.frame?`${f.frame.label.replace("()","")}${f.frame.nth?" #"+f.frame.nth:""}${f.frame.suspended?" \u23F8":" \u25B6"}`:f?.address??""}),(0,S.jsx)("text",{x:"12",y:"50",fill:"#fff",fontSize:"16",fontWeight:"bold",fontFamily:"monospace",children:f?.name??""}),(()=>{let ge=f?.value==="NULL",ue=f?.type==="pointer"||f?.type==="double_pointer",$=ge?"NULL \u2205":ue?c==="none"||!f?.targetAddr?"g\xF6steriyor \u2192":Dk(c,f?.targetAddr,f?.targetData)+" \u2192":`${f?.value??"?"}`,De=Math.max(48,$.length*8+16);return(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"12",y:"58",width:De,height:"18",rx:"9",fill:ge?"#7f1d1d":ue?"#164e63":"#0f172a",stroke:ge?"#ef4444":ue?"#22d3ee":"#475569",strokeWidth:"1"}),(0,S.jsx)("text",{x:12+De/2,y:"71",fill:ge?"#fecaca":ue?"#a5f3fc":"#fff",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:$})]})})(),(f?.type==="pointer"||f?.type==="double_pointer")&&f?.value!=="NULL"&&(()=>{let ge=G?ie(G):null;return(0,S.jsx)(Fc,{cx:ge?ge.sx-J:si,cy:ge?ge.sy-P:ir/2,color:v.border,edgeId:G?.id??null})})()]},f?.id??"unknown")}),x&&(()=>{let f=(t??[]).find(q=>q?.id===x);if(!f)return null;let v=f.id,M=Nn(f);if(!M)return null;let O=ft(f),j=K[v]??[],ee=ni(v),J=[M.s,...j,M.t],P=J.slice(0,-1).map((q,ce)=>{let se=J[ce+1];return{x:(q.x+se.x)/2,y:(q.y+se.y)/2,insertIdx:ce}}),G=j.length>0,ge=G?216:144,ue=30,$=O.x-ge/2,De=O.y-44;return(0,S.jsxs)("g",{children:[P.map((q,ce)=>(0,S.jsxs)("g",{style:{cursor:"grab"},onMouseDown:se=>{se.button===0&&(se.stopPropagation(),ar(v,{x:q.x,y:q.y},q.insertIdx,!0))},children:[(0,S.jsx)("circle",{cx:q.x,cy:q.y,r:"7",fill:"#0f172a",stroke:ee.activeHex,strokeWidth:"2",strokeDasharray:"2 2"}),(0,S.jsx)("text",{x:q.x,y:q.y+3.5,fill:ee.activeHex,fontSize:"10",fontFamily:"monospace",textAnchor:"middle",pointerEvents:"none",children:"+"})]},`seg-add-${ce}`)),j.map((q,ce)=>(0,S.jsxs)("g",{children:[(0,S.jsx)("circle",{cx:q.x,cy:q.y,r:"6.5",fill:ee.hex,stroke:"#0a0f1a",strokeWidth:"2",style:{cursor:"move"},onMouseDown:se=>{se.button===0&&(se.stopPropagation(),Ie({edgeId:v,idx:ce}))},onDoubleClick:se=>{se.stopPropagation(),Wa(v,ce)},onContextMenu:se=>{se.preventDefault(),se.stopPropagation(),Wa(v,ce)}}),(0,S.jsxs)("g",{style:{cursor:"pointer"},onMouseDown:se=>{se.stopPropagation(),Wa(v,ce)},onClick:se=>{se.stopPropagation()},children:[(0,S.jsx)("circle",{cx:q.x+11,cy:q.y-11,r:"7",fill:"#7f1d1d",stroke:"#f87171",strokeWidth:"1.5"}),(0,S.jsx)("text",{x:q.x+11,y:q.y-7.5,fill:"#fecaca",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",pointerEvents:"none",children:"\xD7"})]})]},`wp-${ce}`)),(0,S.jsxs)("g",{transform:`translate(${$}, ${De})`,onMouseDown:q=>q.stopPropagation(),onClick:q=>q.stopPropagation(),children:[(0,S.jsx)("rect",{x:"0",y:"0",width:ge,height:ue,rx:"8",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5",opacity:"0.96"}),qu.map((q,ce)=>{let se=18+ce*26,ai=ue/2,mt=ee.hex===q.hex;return(0,S.jsxs)("g",{style:{cursor:"pointer"},onClick:pt=>Zu(v,q.hex,pt),children:[(0,S.jsx)("title",{children:q.label}),mt&&(0,S.jsx)("circle",{cx:se,cy:ai,r:"10.5",fill:"none",stroke:"#ffffff",strokeWidth:"1.8"}),(0,S.jsx)("circle",{cx:se,cy:ai,r:"7.5",fill:q.hex,stroke:"#0a0f1a",strokeWidth:"1.5"})]},q.id)}),G&&(0,S.jsxs)("g",{style:{cursor:"pointer"},onClick:q=>$u(v,q),children:[(0,S.jsx)("line",{x1:"142",y1:"6",x2:"142",y2:ue-6,stroke:"#334155",strokeWidth:"1"}),(0,S.jsx)("rect",{x:"148",y:"5",width:"62",height:ue-10,rx:"5",fill:"#7f1d1d",stroke:"#ef4444",strokeWidth:"1"}),(0,S.jsx)("text",{x:"179",y:"18.5",fill:"#fecaca",fontSize:"9.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",pointerEvents:"none",children:"K\u0131r\u0131lma Sil"})]})]})]},`sel-overlay-${v}`)})()]}),Object.keys(Y).length>0&&(0,S.jsx)("button",{onClick:()=>{B({}),Ce.current=new Set},className:"absolute top-3 right-3 flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded border border-amber-500/60 bg-[#0a0f1a]/90 text-amber-300 hover:bg-amber-500/15 select-none",title:"Elle ta\u015F\u0131d\u0131\u011F\u0131n\u0131z kutular\u0131 program\u0131n planl\u0131 yerle\u015Fimine geri al\u0131r",children:"\u21BA Planl\u0131 d\xFCzene d\xF6n"}),(0,S.jsxs)("div",{className:"absolute top-3 left-3 max-w-[340px] text-[11px] font-mono select-none",children:[(0,S.jsxs)("button",{onClick:()=>D(f=>!f),className:"flex items-center gap-1.5 px-2 py-1 rounded border border-slate-700 bg-[#0a0f1a]/90 text-slate-300 hover:bg-slate-800",title:y?"Bilgi penceresini gizle":"Renkler, i\u015Faret de\u011Feri ve kontroller",children:[(0,S.jsx)("span",{children:y?"\u25BE":"\u25B8"}),(0,S.jsx)("span",{children:"\u2139 Bilgi ve ayarlar"})]}),y&&(0,S.jsxs)("div",{className:"mt-1 rounded border border-slate-700 bg-[#0a0f1a]/95 px-2.5 py-2 space-y-2.5 shadow-lg",children:[(0,S.jsxs)("div",{children:[(0,S.jsx)("div",{className:"text-slate-500 mb-1",children:"Renkler"}),(0,S.jsxs)("div",{className:"flex flex-col gap-1",children:[(0,S.jsxs)("span",{className:"flex items-center gap-1.5",children:[(0,S.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm flex-shrink-0",style:{background:"#7c2d12",border:"1px solid #f59e0b"}}),(0,S.jsx)("span",{className:"text-amber-300",children:"HEAP (new ile)"})]}),(0,S.jsxs)("span",{className:"flex items-center gap-1.5",children:[(0,S.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm flex-shrink-0",style:{background:"#1e293b",border:"1px solid #64748b"}}),(0,S.jsx)("span",{className:"text-slate-300",children:"STACK (yerel/i\u015Faret\xE7i)"})]}),(0,S.jsxs)("span",{className:"flex items-center gap-1.5",children:[(0,S.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm flex-shrink-0",style:{background:"#881337",border:"1px dashed #f43f5e"}}),(0,S.jsx)("span",{className:"text-rose-300",children:"S\u0130L\u0130NECEK (sonraki ad\u0131mda kalkacak)"})]}),(0,S.jsxs)("span",{className:"flex items-center gap-1.5",title:"\xC7a\u011Fr\u0131 zincirinde bekleyen (\u23F8) fonksiyonlar\u0131n i\u015Faret\xE7ileri zincirdeki renklerinde g\xF6r\xFCn\xFCr; \u25B6 \u015Fu an \xE7al\u0131\u015Fan fonksiyon",children:[(0,S.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm flex-shrink-0",style:{background:"#111827",border:"1px solid #a78bfa"}}),(0,S.jsx)("span",{className:"text-violet-300",children:"\u23F8 bekleyen fonksiyonun i\u015Faret\xE7isi (zincir rengi)"})]})]})]}),(0,S.jsxs)("div",{title:"\u0130\u015Faret\xE7i alanlar\u0131nda hedefin ne g\xF6sterilece\u011Fi",children:[(0,S.jsx)("div",{className:"text-slate-500 mb-1",children:"\u0130\u015Faret de\u011Feri"}),(0,S.jsx)("div",{className:"flex items-center gap-1",children:[["none","Kapal\u0131"],["addr","Adres"],["addrdata","Adres+veri"]].map(([f,v])=>(0,S.jsx)("button",{onClick:()=>k(f),className:`px-2 py-0.5 rounded border ${c===f?"bg-cyan-700 border-cyan-400 text-white":"bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700"}`,children:v},f))})]}),(0,S.jsxs)("div",{children:[(0,S.jsx)("div",{className:"text-slate-500 mb-1",children:"Kontroller"}),(0,S.jsxs)("div",{className:"text-slate-400 leading-snug space-y-0.5",children:[(0,S.jsx)("div",{children:"Tekerlek: Yak\u0131nla\u015Ft\u0131r \u2022 Bo\u015F alan\u0131 s\xFCr\xFCkle: Kayd\u0131r"}),(0,S.jsx)("div",{children:"Kutuyu s\xFCr\xFCkle: yerini de\u011Fi\u015Ftir (sa\u011F \xFCstte \u201CPlanl\u0131 d\xFCzene d\xF6n\u201D \xE7\u0131kar)"}),(0,S.jsx)("div",{children:"Oka 1. t\u0131k: 5 renk se\xE7ene\u011Fi & k\u0131r\u0131lma noktas\u0131 d\xFCzenle \u2022 2. t\u0131k / renk se\xE7imi: se\xE7imi bitir"}),(0,S.jsx)("div",{children:"Se\xE7ili ok: + tutamac\u0131 \xE7ek = k\u0131r\u0131lma ekle \u2022 K\u0131r\u0131lma \xFCst\xFCndeki \xD7 / \xE7ift t\u0131k / sa\u011F t\u0131k = sil"})]})]})]})]})]})}var te,S,si,ir,tt,Wn,In,Sk,qu,Ak=Gt(()=>{"use strict";"use client";te=Ve(zi());qc();xk();S=Ve(dt()),si=190,ir=80,tt=220,Wn=52,In=30,Sk=6;qu=[{id:"amber",label:"Alt\u0131n Sar\u0131s\u0131",hex:"#facc15",activeHex:"#fef08a"},{id:"cyan",label:"Camg\xF6be\u011Fi",hex:"#22d3ee",activeHex:"#a5f3fc"},{id:"emerald",label:"Z\xFCmr\xFCt Ye\u015Fili",hex:"#34d399",activeHex:"#a7f3d0"},{id:"rose",label:"Mercan Pembe",hex:"#fb7185",activeHex:"#fecdd3"},{id:"purple",label:"Eflatun Mor",hex:"#c084fc",activeHex:"#e9d5ff"}]});function Gu(e,t){let i=e[t],n=t+1;for(;n<e.length&&e[n]!==i;)e[n]==="\\"&&n++,n++;return n+1}function ob(e,t){let i=0;for(let n=t;n<e.length;){let a=e[n];if(a==='"'||a==="'"){n=Gu(e,n);continue}if(a==="{")i++;else if(a==="}"&&(i--,i===0))return n;n++}return-1}function cb(e,t){let i=t-1;for(;i>=0&&e[i]===" ";)i--;if(i<0)return!1;let n=e[i];return n===")"?!0:!(n==="="||n===","||n==="{"||n==="]"||n==="("||!e.slice(0,i+1).match(/([A-Za-z_][A-Za-z0-9_]*)$/))}function db(e){let t=[],i=0,n=0,a=0;for(let r=0;r<e.length;){let u=e[r];if(u==='"'||u==="'"){r=Gu(e,r);continue}if(u==="(")n++;else if(u===")")n--;else if(u==="{")a++;else if(u==="}"){if(a--,a===0&&n===0){let s=e.slice(r+1).trimStart();!/^(else|catch|while)\b/.test(s)&&!s.startsWith(";")&&(t.push(e.slice(i,r+1).trim()),i=r+1)}}else u===";"&&n===0&&a===0&&(t.push(e.slice(i,r+1).trim()),i=r+1);r++}let l=e.slice(i).trim();return l&&t.push(l),t.filter(Boolean)}function nr(e,t){e=e.trim();for(let i=0;i<e.length;){let n=e[i];if(n==='"'||n==="'"){i=Gu(e,i);continue}if(n==="{"){let a=ob(e,i);if(a<0)return[t+e];let l=e.slice(i+1,a).trim();if(cb(e,i)&&l.length>0){let r=e.slice(0,i).trimEnd(),u=e.slice(a+1).trim(),s=[t+r+" {"];for(let o of db(l))s.push(...nr(o,t+sb));if(u==="")s.push(t+"}");else if(u.startsWith(";")){s.push(t+"};");let o=u.slice(1).trim();o&&s.push(...nr(o,t))}else if(/^(else|catch|while)\b/.test(u)){let o=nr(u,t);s.push(t+"} "+o[0].trim(),...o.slice(1))}else s.push(t+"}",...nr(u,t));return s}i=a+1;continue}i++}return[t+e]}function fb(e){for(let t=0;t<e.length;){let i=e[t];if(i==='"'||i==="'"){t=Gu(e,t);continue}if(i==="/"&&e[t+1]==="/")return t;t++}return-1}function Xu(e){let t=[];for(let i of e.split(`
`)){let n=fb(i),a=n>=0?i.slice(0,n):i,l=n>=0?i.slice(n):"",r=(a.match(/^\s*/)??[""])[0],u=a.trim();if(!u.includes("{")||!u.includes("}")||u.startsWith("#")){t.push(i);continue}let s=nr(u,r);if(s.length===1){t.push(i);continue}l&&(s[s.length-1]+=" "+l),t.push(...s)}return t.join(`
`)}var sb,Qc=Gt(()=>{"use strict";sb="    "});var mb,Tk,Nk=Gt(()=>{"use strict";Qc();mb=[{name:"\u25B6 Dairesel Liste-1 (\xC7al\u0131\u015Ft\u0131r)",description:"Dairesel liste: ekle/yazdir/cikar + destructor \u2014 \xC7al\u0131\u015Ft\u0131r",code:`#include <iostream>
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
b->sonraki = nullptr;`}],Tk=mb.map(e=>({...e,code:Xu(e.code)}))});var wk={};Ia(wk,{default:()=>Mk});function Mk({code:e,onCodeChange:t,errors:i,highlightLine:n,callerLines:a,callStack:l,readOnly:r,closing:u}){let[s,o]=(0,ii.useState)(!1),[d,h]=(0,ii.useState)(0),p=(0,ii.useRef)(null),g=(0,ii.useRef)(null),b=(0,ii.useCallback)(y=>{t(y?.code??""),o(!1)},[t]),w=(i??[]).map(y=>y?.line??0),R=(e??"").split(`
`),m=a??[],c=l&&l.length>0?l[l.length-1]:null,k=(0,ii.useCallback)(y=>{if(!y||!p.current)return;let E=p.current,D=(y-1)*xi;E.scrollTop=Math.max(0,D-E.clientHeight/2),h(E.scrollTop)},[]);return(0,ii.useEffect)(()=>{if(!n||!p.current)return;let y=p.current,E=(n-1)*xi,D=y.scrollTop,z=D+y.clientHeight;(E<D+xi||E>z-xi*2)&&(y.scrollTop=Math.max(0,E-y.clientHeight/2),h(y.scrollTop))},[n]),(0,ii.useEffect)(()=>{if(!r||!n||!g.current)return;let y=g.current,E=y.querySelector(`[data-ln="${n}"]`);if(!E)return;let D=E.offsetTop,z=D+E.offsetHeight;(D<y.scrollTop+xi||z>y.scrollTop+y.clientHeight-xi*3)&&(y.scrollTop=Math.max(0,D-y.clientHeight/2))},[n,r,l]),(0,V.jsxs)("div",{className:"flex flex-col h-full bg-[#0d1117] border-r border-slate-800",children:[(0,V.jsxs)("div",{className:"flex items-center justify-between px-3 py-2 bg-[#161b22] border-b border-slate-800",children:[(0,V.jsxs)("div",{className:"flex items-center gap-2",children:[(0,V.jsx)(uk,{className:"w-4 h-4 text-cyan-400"}),(0,V.jsx)("span",{className:"text-sm font-semibold text-slate-200",children:"Kod Edit\xF6r\xFC"}),r&&(0,V.jsxs)("span",{className:"flex items-center gap-1 text-[10px] text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded",children:[(0,V.jsx)(dk,{className:"w-3 h-3"})," \xC7al\u0131\u015Fma modu"]})]}),(0,V.jsxs)("div",{className:"relative",children:[(0,V.jsxs)("button",{onClick:()=>o(!s),className:"flex items-center gap-1 px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors",children:[(0,V.jsx)(ok,{className:"w-3 h-3"}),"\xD6rnekler",(0,V.jsx)(Hu,{className:"w-3 h-3"})]}),s&&(0,V.jsx)("div",{className:"absolute right-0 top-full mt-1 w-60 max-h-80 overflow-auto bg-[#1c2333] border border-slate-700 rounded-lg shadow-xl z-50",children:(Tk??[]).map((y,E)=>(0,V.jsxs)("button",{onClick:()=>b(y),className:"block w-full text-left px-3 py-2 hover:bg-slate-700/50 transition-colors first:rounded-t-lg last:rounded-b-lg",children:[(0,V.jsx)("div",{className:"text-sm text-slate-200 font-medium",children:y?.name??""}),(0,V.jsx)("div",{className:"text-xs text-slate-500",children:y?.description??""})]},E))})]})]}),r&&c&&c.line!==n&&(0,V.jsxs)("div",{className:"px-2.5 py-1.5 bg-amber-950/35 border-b border-amber-700/40 flex flex-col gap-1",children:[(0,V.jsxs)("div",{className:"flex items-center justify-between gap-1 flex-wrap",children:[(0,V.jsxs)("button",{type:"button",onClick:()=>k(c.line),className:"flex items-center gap-1 text-[11px] font-mono hover:brightness-125 transition text-left",style:{color:Nt(l.length-1)},title:"Ayr\u0131ld\u0131\u011F\u0131 sat\u0131ra gitmek i\xE7in t\u0131klay\u0131n",children:[(0,V.jsx)(sk,{className:"w-3 h-3 flex-shrink-0"}),(0,V.jsxs)("span",{children:[u?"Kapat\u0131l\u0131yor \u2014 d\xF6n\xFClecek sat\u0131r: ":"Ayr\u0131ld\u0131\u011F\u0131 sat\u0131r: ",(0,V.jsxs)("strong",{className:"underline",children:["Sat\u0131r ",c.line]})," (",c.fromFunc," \u2192 ",c.targetFunc,")",u?" \u23CE kapat\u0131l\u0131yor":""]})]}),n&&(0,V.jsxs)("button",{type:"button",onClick:()=>k(n),className:"text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25 transition-colors flex-shrink-0",title:"Aktif sat\u0131ra d\xF6n",children:["Aktif: S.",n]})]}),l&&l.length>1&&(0,V.jsxs)("div",{className:"flex flex-col text-[10px] font-mono text-slate-400 max-h-32 overflow-y-auto pr-1",children:[(0,V.jsx)("span",{className:"text-slate-500 mb-0.5",children:"\xC7a\u011Fr\u0131 zinciri (en \xFCstte ilk \xE7a\u011F\u0131ran):"}),l.map((y,E)=>(0,V.jsxs)("button",{type:"button",onClick:()=>k(y.line),className:"flex items-center gap-1 text-left hover:brightness-125 rounded px-1 py-[1px] border-l-2",style:{marginLeft:E*14,borderLeftColor:Nt(E),backgroundColor:Xi(Nt(E),.1)},title:`${y.fromFunc} i\xE7inde sat\u0131r ${y.line}: ${y.reason??y.targetFunc}`,children:[E>0&&(0,V.jsx)("span",{style:{color:Nt(E-1)},children:"\u21B3"}),(0,V.jsx)("span",{className:"font-bold",style:{color:Nt(E)},children:y.fromFunc}),(0,V.jsxs)("span",{className:"whitespace-nowrap",style:{color:Nt(E)},children:["sat\u0131r ",y.line]}),(0,V.jsx)("span",{className:"truncate max-w-[160px]",style:{color:Xi(Nt(E),.85)},children:y.reason??""}),(0,V.jsx)("span",{className:"whitespace-nowrap flex-shrink-0 font-bold",style:{color:Nt(E)},children:u&&E===l.length-1?"\u23CE kapat\u0131l\u0131yor":"\u2193"})]},E)),(0,V.jsxs)("button",{type:"button",onClick:()=>n&&k(n),className:"flex items-center gap-1 text-left rounded px-1 py-[1px] bg-cyan-500/10",style:{marginLeft:l.length*14},children:[(0,V.jsx)("span",{className:"text-cyan-400",children:"\u21B3"}),(0,V.jsx)("span",{className:"text-cyan-300 font-bold",children:l[l.length-1].targetFunc}),(0,V.jsxs)("span",{className:"text-slate-400",children:["\u015Fu an sat\u0131r ",n]})]})]})]}),r?(0,V.jsx)("div",{ref:g,className:"flex-1 relative overflow-auto bg-transparent font-mono text-sm leading-6 py-2",children:R.map((y,E)=>{let D=E+1,z=n===D,L=!z&&m.includes(D),x=L?(l??[]).reduce((W,oe,ye)=>oe.line===D?ye:W,-1):-1,N=x>=0?(l??[])[x]:null,Y=L&&c?.line===D,B=x>=0?Nt(x):"#f59e0b",K=L&&N?Y&&u?`\u23CE ${x+1}. \xE7a\u011Fr\u0131 kapat\u0131l\u0131yor`:Y?`\u21B3 ${x+1}. \xE7a\u011Fr\u0131 \u2014 buradan ayr\u0131ld\u0131 \u2192 ${N.targetFunc}`:`\u21B3 ${x+1}. \xE7a\u011Fr\u0131 \u2192 ${N.targetFunc}`:null;return(0,V.jsxs)("div",{"data-ln":D,children:[(0,V.jsxs)("div",{className:"flex",style:{minHeight:xi},children:[(0,V.jsx)("div",{className:`text-right pr-2 text-xs w-10 flex-shrink-0 select-none ${z?"text-cyan-300 font-bold":L?"font-bold":"text-slate-600"}`,style:{lineHeight:`${xi}px`,...L?{color:B}:{}},children:D}),(0,V.jsx)("div",{className:`flex-1 whitespace-pre pl-2 pr-2 border-l-2 ${z?"bg-cyan-500/20 border-cyan-400 text-slate-100":L?"text-slate-200":"border-transparent text-slate-300"}`,style:{lineHeight:`${xi}px`,...L?{backgroundColor:Xi(B,Y?.22:.12),borderLeftColor:B}:{}},children:y||" "})]}),K&&(0,V.jsxs)("div",{className:"flex",style:{minHeight:22},children:[(0,V.jsx)("div",{className:"w-10 flex-shrink-0"}),(0,V.jsx)("div",{className:"flex-1 pl-2 border-l-2 flex items-center",style:{borderLeftColor:B,backgroundColor:Xi(B,.08)},children:(0,V.jsx)("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded-sm whitespace-nowrap",style:{color:B,background:Xi(B,.15),border:`1px solid ${Xi(B,.5)}`},children:K})})]})]},E)})}):(0,V.jsx)(V.Fragment,{children:(0,V.jsxs)("div",{className:"flex-1 relative overflow-hidden",children:[(0,V.jsx)("div",{className:"absolute left-0 top-0 right-0 p-2 pointer-events-none select-none",style:{transform:`translateY(${-d}px)`},children:R.map((y,E)=>{let D=E+1,z=w.includes(D),L=n===D,x=!L&&m.includes(D),N=x?(l??[]).reduce((W,oe,ye)=>oe.line===D?ye:W,-1):-1,Y=N>=0?(l??[])[N]:null,B=x&&c?.line===D,K=N>=0?Nt(N):"#f59e0b";return(0,V.jsxs)("div",{className:"flex items-center",style:{height:xi},children:[(0,V.jsx)("div",{className:`text-right pr-2 text-xs leading-6 w-8 flex-shrink-0 bg-[#0d1117] ${L?"text-cyan-300 font-bold":x?"font-bold":"text-slate-600"}`,style:!L&&x?{color:K}:void 0,children:D}),(0,V.jsx)("div",{className:`flex-1 h-6 rounded-sm flex items-center justify-end pr-2 ${L?"bg-cyan-500/20 border-l-2 border-cyan-400":x?"border-l-2":z?"bg-red-900/30 border-l-2 border-red-500":""}`,style:!L&&x?{backgroundColor:Xi(K,B?.22:.12),borderLeftColor:K}:void 0,children:x&&Y&&(0,V.jsx)("span",{className:"text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0d1117]/90 border shadow-sm",style:{color:K,borderColor:Xi(K,.6)},children:B&&u?`\u23CE ${N+1}. \xE7a\u011Fr\u0131 kapat\u0131l\u0131yor`:`\u21B3 ${N+1}. \xE7a\u011Fr\u0131 \u2014 ${B?`Buradan ayr\u0131ld\u0131 \u2192 ${Y.targetFunc}`:`\u2192 ${Y.targetFunc}`}`})})]},E)})}),(0,V.jsx)("textarea",{ref:p,value:e??"",onChange:y=>t(y?.target?.value??""),onScroll:y=>h(y.target.scrollTop),readOnly:r,wrap:"off",className:`w-full h-full p-2 pl-10 bg-transparent text-slate-300 caret-cyan-400 font-mono text-sm leading-6 resize-none outline-none relative whitespace-pre overflow-auto ${r?"cursor-default":""}`,spellCheck:!1,placeholder:`// C/C++ pointer kodu yaz\u0131n...
// \xD6rnek:
int x = 5;
int *p = &x;`})]})}),(i??[]).length>0&&(0,V.jsxs)("div",{className:"border-t border-slate-800 bg-red-950/30 max-h-32 overflow-auto",children:[(0,V.jsxs)("div",{className:"flex items-center gap-1 px-3 py-1 text-xs text-red-400",children:[(0,V.jsx)(Uu,{className:"w-3 h-3"}),"Hatalar (",(i??[]).length,")"]}),(i??[]).map((y,E)=>(0,V.jsxs)("div",{className:"px-3 py-1 text-xs text-red-300 font-mono",children:[(0,V.jsxs)("span",{className:"text-red-500",children:["Sat\u0131r ",y?.line??"?",":"]})," ",y?.message??"",(0,V.jsx)("span",{className:"text-red-700 ml-2",children:y?.code??""})]},E))]})]})}var ii,V,xi,Lk=Gt(()=>{"use strict";"use client";ii=Ve(zi());Nk();qc();tr();V=Ve(dt()),xi=24});var Ok,Ck=Gt(()=>{"use strict";Ok=[{topic:"diziler",title:"Dizi parametresi: diziArttir(int* p, int boyut)",description:'Dizi fonksiyona verilirken kopyalanmaz; fonksiyon ilk eleman\u0131n adresini (p) al\u0131r. Bu y\xFCzden p[i]++ ana programdaki diziyi de\u011Fi\u015Ftirir. \xC7a\u011Fr\u0131 ad\u0131m\u0131nda "arg\xFCmanlar" sat\u0131r\u0131na ve dizi kutusunun de\u011Fi\u015Fen h\xFCcrelerine bak\u0131n.',expect:`Once: 2 3 4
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
}`}]});function Bk(e){let t=e.toLocaleLowerCase("tr-TR");return t.includes("veri tipleri")?"veri":t.includes("bellek y\xF6netimi")?"bellek":t.includes("& ve *")?"pointer":t.includes("\xE7ift pointer")?"cift-pointer":t.includes("\xF6zyineleme")?"ozyineleme":t.includes("liste, statik")?"diziler":t.includes("tek y\xF6nl\xFC")?"tek":t.includes("\xE7ift y\xF6nl\xFC")?"cift":t.includes("y\u0131\u011F\u0131t")?"yigit":t.includes("kuyruk")?"kuyruk":t.includes("a\u011Fa\xE7 veri")?"agac":t.includes("ikili a\u011Fa\xE7")?"bst":t.includes("\xF6ncelikli")?"heap":t.includes("avl")?"avl":t.includes("genel a\u011Fa\xE7")?"huffman":t.includes("hash")?"hash":t.includes("\u015Fablon")?"sablon":null}var pb,Rk,_k=Gt(()=>{"use strict";Ck();Qc();pb=[{topic:"veri",title:"Dizide do\u011Frusal arama",description:"Dizinin her eleman\u0131 tek tek kontrol edilir. En k\xF6t\xFC durumda n kar\u015F\u0131la\u015Ft\u0131rma yap\u0131l\u0131r: O(n). Ad\u0131mlarda d\xF6ng\xFC de\u011Fi\u015Fkeninin (i) ve bulunan indeksin nas\u0131l ilerledi\u011Fine bak\u0131n.",code:`#include <iostream>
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
}`}],Rk=[...pb,...Ok].map(e=>({...e,code:Xu(e.code)}))});var Hk={};Ia(Hk,{default:()=>Uk});function Uk({isOpen:e,onToggle:t,onLoadExample:i}){let[n,a]=(0,Yk.useState)(0);return e?(0,be.jsxs)("div",{className:"flex flex-col h-full bg-[#0d1117] border-l border-slate-800 w-full overflow-hidden",children:[(0,be.jsxs)("div",{className:"flex items-center justify-between px-3 py-2 bg-[#161b22] border-b border-slate-800",children:[(0,be.jsxs)("div",{className:"flex items-center gap-2",children:[(0,be.jsx)(ck,{className:"w-4 h-4 text-cyan-400"}),(0,be.jsx)("span",{className:"text-sm font-semibold text-slate-200",children:"Pointer Rehberi"})]}),(0,be.jsx)("button",{onClick:t,className:"p-1 hover:bg-slate-700 rounded transition-colors",children:(0,be.jsx)(lk,{className:"w-4 h-4 text-slate-400"})})]}),(0,be.jsx)("div",{className:"flex-1 overflow-auto scrollbar-none",children:(gb??[]).map((l,r)=>{let u=n===r;return(0,be.jsxs)("div",{className:"border-b border-slate-800/50",children:[(0,be.jsxs)("button",{onClick:()=>a(u?null:r),className:"flex items-center gap-2 w-full px-3 py-2.5 hover:bg-slate-800/50 transition-colors text-left",children:[(0,be.jsx)("span",{className:"text-base",children:l?.icon??""}),(0,be.jsx)("span",{className:"flex-1 text-sm font-medium text-slate-200",children:l?.title??""}),u?(0,be.jsx)(Hu,{className:"w-4 h-4 text-slate-500"}):(0,be.jsx)(rk,{className:"w-4 h-4 text-slate-500"})]}),u&&(0,be.jsxs)("div",{className:"px-3 pb-3",children:[(0,be.jsx)("div",{className:"text-[13px] text-slate-300 leading-relaxed whitespace-pre-line mb-3",children:l?.content??""}),(0,be.jsxs)("div",{className:"bg-[#161b22] rounded-lg border border-slate-800 overflow-hidden",children:[(0,be.jsx)("div",{className:"px-2 py-1 bg-slate-800/50 text-[11px] text-slate-500 font-mono",children:"\xD6rnek Kod"}),(0,be.jsx)("pre",{className:"px-2 py-2 text-[13px] font-mono text-cyan-300 leading-6 whitespace-pre-wrap",children:l?.codeExample??""})]}),(()=>{let s=Bk(l?.title??""),o=s?Rk.filter(d=>d.topic===s):[];return o.length===0?null:(0,be.jsxs)("div",{className:"mt-3",children:[(0,be.jsxs)("div",{className:"text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5",children:["\xC7al\u0131\u015Ft\u0131r\u0131labilir \xF6rnekler (",o.length,")"]}),(0,be.jsx)("div",{className:"space-y-2",children:o.map((d,h)=>(0,be.jsxs)("div",{className:"rounded-lg border border-slate-800 bg-[#0d1117] p-2",children:[(0,be.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,be.jsx)("span",{className:"text-[13px] font-medium text-slate-100",children:d.title}),(0,be.jsxs)("button",{onClick:()=>i(d.code),className:"flex items-center gap-1 px-2 py-1 bg-emerald-900/30 hover:bg-emerald-900/50 text-emerald-300 text-[11px] rounded-md flex-shrink-0",title:"\xD6rne\u011Fi kod paneline y\xFCkle ve ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131r",children:[(0,be.jsx)(Ja,{className:"w-3 h-3"})," Y\xFCkle ve \xE7al\u0131\u015Ft\u0131r"]})]}),(0,be.jsx)("p",{className:"text-[12px] text-slate-400 leading-relaxed mt-1",children:d.description})]},h))})]})})(),l?.visual&&(0,be.jsxs)("button",{onClick:()=>i(l?.codeExample??""),className:"flex items-center gap-1 mt-2 px-3 py-1.5 bg-cyan-900/30 hover:bg-cyan-900/50 text-cyan-400 text-xs rounded-md transition-colors w-full justify-center",children:[(0,be.jsx)(Ja,{className:"w-3 h-3"}),"Canvas'ta G\xF6ster"]})]})]},r)})})]}):(0,be.jsx)("button",{onClick:t,className:"absolute right-0 top-1/2 -translate-y-1/2 bg-[#161b22] border border-slate-700 border-r-0 rounded-l-lg px-1 py-6 hover:bg-slate-800 transition-colors z-30",title:"E\u011Fitim Paneli",children:(0,be.jsx)(fk,{className:"w-4 h-4 text-cyan-400"})})}var Yk,be,gb,Kk=Gt(()=>{"use strict";"use client";Yk=Ve(zi());tr();_k();be=Ve(dt()),gb=[{title:"\u{1F4D6} Nas\u0131l Kullan\u0131l\u0131r & Kod Yaz\u0131m Kurallar\u0131 (BA\u015ELA)",icon:"\u{1F680}",visual:!0,content:`Bu ara\xE7 \u0130K\u0130 FARKLI MODDA \xE7al\u0131\u015F\u0131r. Kodunuzda main() olup olmad\u0131\u011F\u0131na g\xF6re modu otomatik se\xE7er:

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
// topla<int>(2,5) ve topla<float>(5.0f,9.0f)`}]});var Vk={};Ia(Vk,{default:()=>jk});function jk({hoverInfo:e,nodes:t,edges:i}){if(!e)return null;let n=null;if(e.type==="node"){let a=(t??[]).find(l=>l?.id===e.id);if(!a)return null;if(a.type==="variable")n={title:`${a.dataType} ${a.name}`,description:`Bu bir ${a.dataType} de\u011Fi\u015Fkendir.`,details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,`Mevcut de\u011Feri: ${a.value}`,`Boyutu: ${a.dataType==="int"?"4":a.dataType==="char"?"1":"4"} byte`]};else if(a.type==="pointer"){let l=a.pointsTo?(t??[]).find(r=>r?.id===a.pointsTo):null;a.value==="NULL"?n={title:`${a.dataType} ${a.name}`,description:"Bu bir NULL pointer de\u011Fi\u015Fkenidir.",details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,"Hi\xE7bir ge\xE7erli adresi g\xF6stermez (NULL).","\u26A0\uFE0F Dereference edilmesi hataya neden olur!"]}:n={title:`${a.dataType} ${a.name}`,description:"Bu bir pointer de\u011Fi\u015Fkenidir.",details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,l?`${l.address} adresindeki ${l.name} de\u011Fi\u015Fkenini g\xF6sterir.`:"",`Dereference ile de\u011Ferine ula\u015Fmak i\xE7in *${(a.name??"").replace(/^\*+/,"")} kullan\u0131l\u0131r.`,l?`*${(a.name??"").replace(/^\*+/,"")} = ${l.value}`:""].filter(Boolean)}}else if(a.type==="struct_node"){let l=a.fields??[],r=l.filter(o=>!o.isPointer),u=l.filter(o=>o.isPointer),s=[`Bellekte ${a.address} adresinde saklanan bir \u201C${a.structType??"struct"}\u201D d\xFC\u011F\xFCm\xFCd\xFCr.`];a.isNull?s.push("Bu d\xFC\u011F\xFCm \u015Fu an NULL (bo\u015F) \u2014 hi\xE7bir veri tutmaz."):(r.forEach(o=>s.push(`Veri alan\u0131 \u201C${o.name}\u201D = ${o.value}`)),u.forEach(o=>{if(o.pointsTo){let d=(t??[]).find(h=>h?.id===o.pointsTo);s.push(`\u201C${o.name}\u201D alan\u0131 \u2192 ${d?.name??"?"} d\xFC\u011F\xFCm\xFCn\xFC g\xF6sterir${d?.id===a.id?" (kendisini)":""}.`)}else s.push(`\u201C${o.name}\u201D alan\u0131 = NULL (hi\xE7bir d\xFC\u011F\xFCm\xFC g\xF6stermiyor).`)})),s.push(`${a.name}->alan ile alanlar\u0131na eri\u015Filir.`),n={title:`${a.structType??"struct"}* ${a.name}`,description:"Bu bir ba\u011Fl\u0131 liste d\xFC\u011F\xFCm\xFCd\xFCr (heap\u2019te new ile olu\u015Fturulmu\u015F bir yap\u0131).",details:s}}else if(a.type==="double_pointer"){let l=a.pointsTo?(t??[]).find(r=>r?.id===a.pointsTo):null;n={title:`${a.dataType} ${a.name}`,description:"Bu bir \xE7ift pointer (pointer to pointer) de\u011Fi\u015Fkenidir.",details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,l?`${l.address} adresindeki ${l.name} pointer'\u0131n\u0131 g\xF6sterir.`:"","\u0130ki kez dereference edilerek as\u0131l de\u011Fere ula\u015F\u0131l\u0131r."].filter(Boolean)}}n&&a.willBeDeleted&&n.details.push(`\u{1F5D1} D\u0130KKAT: ${a.deleteReason??"Bu varl\u0131k bir sonraki ad\u0131mda silinerek ekrandan kalkacakt\u0131r."}`)}else if(e.type==="edge"){let a=(i??[]).find(o=>o?.id===e.id);if(!a)return null;let l=(t??[]).find(o=>o?.id===a.sourceId),r=(t??[]).find(o=>o?.id===a.targetId);if(!l||!r)return null;let u=(l.name??"").replace(/^\*+/,""),s=(r.name??"").replace(/^\*+/,"");if(a.label&&a.label!=="="&&l.type==="struct_node"){let o=l.id===r.id;n={title:`${u}->${a.label} \u2192 ${s}`,description:`Bu ok, ${u} d\xFC\u011F\xFCm\xFCn\xFCn \u201C${a.label}\u201D alan\u0131n\u0131n ${o?"kendisini":s+" d\xFC\u011F\xFCm\xFCn\xFC"} g\xF6sterdi\u011Fini belirtir.`,details:[`Yani ${u}->${a.label} = ${o?u:s} ili\u015Fkisidir.`,`\u201C${a.label}\u201D alan\u0131nda saklanan adres: ${r.address}`,o?"Bu, dairesel (circular) bir ba\u011Flant\u0131d\u0131r.":""].filter(Boolean)}}else n={title:`${u} \u2192 ${s}`,description:`Bu ok, ${u} pointer'\u0131n\u0131n ${s} de\u011Fi\u015Fkeninin adresini tuttu\u011Funu g\xF6sterir.`,details:[`Yani ${u} = &${s} ili\u015Fkisidir.`,`${u} i\xE7inde saklanan adres: ${r.address}`]};n&&a.willBeDeleted&&n.details.push(`\u2702 D\u0130KKAT: ${a.deleteReason??"Bu ba\u011Flant\u0131 oku bir sonraki ad\u0131mda kopacak veya silinecektir."}`)}return n?(0,Zi.jsx)("div",{className:"absolute z-50 pointer-events-none",style:{left:Math.min((e?.position?.x??0)+12,typeof window<"u"?window.innerWidth-320:400),top:(e?.position?.y??0)+12},children:(0,Zi.jsxs)("div",{className:"bg-[#1c2333] border border-slate-600 rounded-lg shadow-2xl p-3 max-w-[280px]",children:[(0,Zi.jsx)("div",{className:"text-sm font-bold text-cyan-400 font-mono mb-1",children:n.title}),(0,Zi.jsx)("div",{className:"text-xs text-slate-300 mb-2",children:n.description}),(n.details??[]).map((a,l)=>(0,Zi.jsxs)("div",{className:"text-[11px] text-slate-400 leading-relaxed flex items-start gap-1",children:[(0,Zi.jsx)("span",{className:"text-cyan-600 mt-0.5",children:"\u2022"}),(0,Zi.jsx)("span",{children:a})]},l))]})}):null}var Zi,qk=Gt(()=>{"use strict";"use client";Zi=Ve(dt())});var Xk={};Ia(Xk,{default:()=>Gk});function Gk({onAddVariable:e,onAddPointer:t,onClear:i,onZoomIn:n,onZoomOut:a,onReset:l,onFit:r}){return(0,Pn.jsx)("div",{className:"flex items-center gap-1 px-2 py-1.5 bg-[#161b22] border-b border-slate-800",children:[{icon:Ig,label:"De\u011Fi\u015Fken Ekle",onClick:e,color:"text-blue-400 hover:bg-blue-900/30"},{icon:Pg,label:"Pointer Ekle",onClick:t,color:"text-amber-400 hover:bg-amber-900/30"},{icon:null,label:"sep1",onClick:()=>{},color:""},{icon:tk,label:"Yak\u0131nla\u015Ft\u0131r",onClick:n,color:"text-slate-400 hover:bg-slate-700"},{icon:ik,label:"Uzakla\u015Ft\u0131r",onClick:a,color:"text-slate-400 hover:bg-slate-700"},{icon:ak,label:"S\u0131\u011Fd\u0131r",onClick:r??(()=>{}),color:"text-emerald-400 hover:bg-emerald-900/30"},{icon:Yu,label:"G\xF6r\xFCn\xFCm\xFC S\u0131f\u0131rla",onClick:l,color:"text-slate-400 hover:bg-slate-700"},{icon:null,label:"sep2",onClick:()=>{},color:""},{icon:nk,label:"Temizle",onClick:i,color:"text-red-400 hover:bg-red-900/30"}].map((s,o)=>{if(!s?.icon)return(0,Pn.jsx)("div",{className:"w-px h-5 bg-slate-700 mx-1"},s?.label??o);let d=s.icon;return(0,Pn.jsxs)("button",{onClick:s?.onClick,className:`flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-colors ${s?.color??""}`,title:s?.label??"",children:[(0,Pn.jsx)(d,{className:"w-3.5 h-3.5"}),(0,Pn.jsx)("span",{className:"hidden sm:inline",children:s?.label??""})]},s?.label??o)})})}var Pn,Zk=Gt(()=>{"use strict";"use client";tr();Pn=Ve(dt())});var Fk=Ve(Vg());var le=Ve(zi());var Bc="1.2.0",qg="2026-12-05",Gg=[{v:"1.2.0",d:"2026-12-05",notes:["Renkler, i\u015Faret de\u011Feri ve kontroller tek birle\u015Fik, gizlenebilir \u201CBilgi ve ayarlar\u201D penceresinde","Kutular elle ta\u015F\u0131n\u0131nca \u201CPlanl\u0131 d\xFCzene d\xF6n\u201D d\xFC\u011Fmesi \xE7\u0131kar","S\xFCr\xFCm rozeti \xFCst men\xFCde"]},{v:"1.1.0",d:"2026-12-05",notes:["\xC7a\u011Fr\u0131 zinciri: her fonksiyon \xE7\u0131k\u0131\u015F\u0131 kendi ad\u0131m\u0131yla kapan\u0131r (hepsi birden de\u011Fil)","\xC7a\u011Fr\u0131 etiketi kodun alt\u0131nda ayr\u0131 \u015Ferit olarak g\xF6sterilir","\xD6rneklerde tek sat\u0131rl\u0131k bloklar alt alta yaz\u0131l\u0131r","Elle ta\u015F\u0131nan kutular\u0131n ba\u011Fl\u0131 yeni kutular\u0131, ta\u015F\u0131nan yere g\xF6re yerle\u015Fir","Koyu temal\u0131 kayd\u0131rma \xE7ubuklar\u0131"]},{v:"1.0.0",d:"2026-12-04",notes:["\u0130lk yay\u0131n: 68 haz\u0131r \xF6rnek, ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131rma, \xE7a\u011Fr\u0131 zinciri renkleri"]}];var _c=4096;function Dn(){let e="0x"+_c.toString(16).toUpperCase();return _c+=4,e}function J0(e){if(!e||e.startsWith("//")||e.startsWith("#")||e.startsWith("/*")||e.startsWith("*")||e==="{"||e==="}"||e==="};"||e===")"||e==="(")return!0;let t=["using ","return","class ","struct ","public","private","protected","for","while","if","else","switch","do","cout","cin","std::","srand","rand","printf","scanf","break","continue","template","typedef","namespace","void ","bool ","const "];for(let i of t)if(e.startsWith(i))return!0;return!!(/\{\s*$/.test(e)||/^[A-Za-z_][\w:.]*\s*\(.*\)\s*;?\s*$/.test(e)&&!e.includes("=")&&!e.includes("new "))}function F0(e){let t="",i=0,n=e.length;for(;i<n;)if(e[i]==="/"&&e[i+1]==="/")for(;i<n&&e[i]!==`
`;)i++;else if(e[i]==="/"&&e[i+1]==="*"){for(i+=2;i<n&&!(e[i]==="*"&&e[i+1]==="/");)e[i]===`
`&&(t+=`
`),i++;i+=2}else t+=e[i],i++;return t}function W0(e){let t={},i=e.split(""),n=/struct\s+([A-Za-z_]\w*)\s*\{/g,a;for(;(a=n.exec(e))!==null;){let l=a[1]??"",r=n.lastIndex,u=1,s=r,o="";for(;s<e.length&&u>0;){let p=e[s]??"";if(p==="{")u++;else if(p==="}"&&(u--,u===0))break;o+=p,s++}let d=[];for(let p of o.split(/[\n;]/)){let g=p.trim();if(!g||g.includes("("))continue;let b=g.match(/^([A-Za-z_][\w:]*)\s*(\*?)\s*([A-Za-z_]\w*)$/);if(b){let w=b[1]??"",R=(b[2]??"")==="*",m=b[3]??"";d.push({name:m,isPointer:R,value:R?"":"?",pointsTo:null,structType:R?w:void 0})}}l&&(t[l]=d);let h=s;for(let p=a.index;p<=h&&p<i.length;p++)i[p]!==`
`&&(i[p]=" ")}return{schema:t,cleaned:i.join("")}}function I0(e){let t=e.split(""),i=/class\s+[A-Za-z_]\w*/g,n;for(;(n=i.exec(e))!==null;){let u=i.lastIndex;for(;u<e.length&&e[u]!=="{"&&e[u]!==";";)u++;if(e[u]!=="{")continue;let s=1,o=u+1;for(;o<e.length&&s>0;)e[o]==="{"?s++:e[o]==="}"&&s--,o++;for(let d=n.index;d<o&&d<t.length;d++)t[d]!==`
`&&(t[d]=" ")}let a=t.join(""),l=/\b(?:void|int|char|float|double|bool|long|short|auto|[A-Za-z_]\w*)\s*\**\s+([A-Za-z_]\w*)\s*\([^;{}]*\)\s*\{/g,r;for(;(r=l.exec(a))!==null;){let u=r[1]??"";if(u==="main"||u==="if"||u==="while"||u==="for"||u==="switch")continue;let s=l.lastIndex-1,o=1,d=s+1;for(;d<a.length&&o>0;)a[d]==="{"?o++:a[d]==="}"&&o--,d++;for(let h=r.index;h<d&&h<t.length;h++)t[h]!==`
`&&(t[h]=" ")}return t.join("")}function Xg(e){_c=4096;let t=[],i=[],n=[],a=F0(e??""),l=I0(a),{schema:r,cleaned:u}=W0(l),s=u.split(`
`),o={},d=0,h=0,p=220,g=160,b=80,w=80,R=3;function m(){let E={x:b+d*p,y:w+h*g};return d++,d>=R&&(d=0,h++),E}let c=0;function k(){let E={x:60+c%4*300,y:120+Math.floor(c/4)*240};return c++,E}function y(E,D){for(let z=i.length-1;z>=0;z--){let L=i[z];L&&L.sourceId===E&&(D===void 0||L.sourceField===D)&&i.splice(z,1)}}for(let E=0;E<s.length;E++){let D=(s[E]??"").trim();if(J0(D))continue;let z=D.match(/^(?:delete(?:\s*\[\s*\])?\s+([A-Za-z_]\w*)|free\s*\(\s*([A-Za-z_]\w*)\s*\))\s*;\s*$/);if(z){let U=(z[1]??z[2]??"").trim(),T=o[U];if(T){let C=T.id;delete o[U];let _=t.findIndex(I=>I.id===C);_!==-1&&t.splice(_,1);for(let I=i.length-1;I>=0;I--){let he=i[I];he&&(he.sourceId===C||he.targetId===C)&&i.splice(I,1)}for(let I of t)if(I.pointsTo===C&&(I.pointsTo=null,I.value="NULL",I.isNull=!0),I.fields)for(let he of I.fields)he.pointsTo===C&&(he.pointsTo=null,he.value="")}continue}let L=D.match(/^([A-Za-z_]\w*)\s*\*?\s*([A-Za-z_]\w*)\s*=\s*new\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*;\s*$/),x=D.match(/^([A-Za-z_]\w*)\s*\*\s*([A-Za-z_]\w*)\s*=\s*(NULL|nullptr|0)\s*;\s*$/),N=D.match(/^([A-Za-z_]\w*)\s*->\s*([A-Za-z_]\w*)\s*=\s*(NULL|nullptr|0)\s*;\s*$/),Y=D.match(/^([A-Za-z_]\w*)\s*->\s*([A-Za-z_]\w*)\s*=\s*([A-Za-z_]\w*)\s*;\s*$/),B=D.match(/^([A-Za-z_]\w*)\s*->\s*([A-Za-z_]\w*)\s*=\s*(.+?)\s*;\s*$/),K=D.match(/^([A-Za-z_]\w*)\s*=\s*([A-Za-z_]\w*)\s*;\s*$/),W=D.match(/^(int|float|double|char|long|short|unsigned)\s+([a-zA-Z_]\w*)\s*=\s*(.+?)\s*;\s*$/),oe=D.match(/^(int|float|double|char|long|short)\s+\*([a-zA-Z_]\w*)\s*=\s*&([a-zA-Z_]\w*)\s*;\s*$/),ye=D.match(/^(int|float|double|char|long|short)\s+\*([a-zA-Z_]\w*)\s*=\s*(NULL|nullptr|0)\s*;\s*$/),we=D.match(/^(int|float|double|char|long|short)\s+\*\*([a-zA-Z_]\w*)\s*=\s*&([a-zA-Z_]\w*)\s*;\s*$/),Ie=D.match(/^\*([a-zA-Z_]\w*)\s*=\s*(.+?)\s*;\s*$/),$e=D.match(/^([a-zA-Z_]\w*)\s*=\s*&([a-zA-Z_]\w*)\s*;\s*$/),Ce=D.match(/^(int|float|double|char|long|short)\s+([a-zA-Z_]\w*)\s*;\s*$/),Mt=D.match(/^(int|float|double|char|long|short)\s+\*([a-zA-Z_]\w*)\s*;\s*$/);if(L&&r[L[3]??""]){let U=L[2]??"",T=L[3]??"",C=(L[4]??"").trim(),_=C?C.split(",").map(it=>it.trim()):[],he=(r[T]??[]).map(it=>({...it,value:it.isPointer?"":"?",pointsTo:null})),Z=0;for(let it of he)!it.isPointer&&Z<_.length&&(it.value=_[Z]??"?",Z++);let Re=Dn(),ve={id:`node_${U}`,name:U,type:"struct_node",dataType:`${T}*`,structType:T,value:"",address:Re,pointsTo:null,fields:he,position:k()};t.push(ve),o[U]=ve;continue}if(x&&r[x[1]??""]){let U=x[1]??"",T=x[2]??"",_=(r[U]??[]).map(Z=>({...Z,value:Z.isPointer?"":"?",pointsTo:null})),I=Dn(),he={id:`node_${T}`,name:T,type:"struct_node",dataType:`${U}*`,structType:U,value:"NULL",address:I,pointsTo:null,fields:_,isNull:!0,position:k()};t.push(he),o[T]=he;continue}if(N){let U=N[1]??"",T=N[2]??"",C=o[U];if(!C||!C.fields){n.push({line:E+1,message:`'${U}' tan\u0131ml\u0131 bir d\xFC\u011F\xFCm de\u011Fil`,code:D});continue}let _=C.fields.find(I=>I.name===T);_&&(_.pointsTo=null,_.value="",y(C.id,T));continue}if(Y){let U=Y[1]??"",T=Y[2]??"",C=Y[3]??"",_=o[U];if(!_||!_.fields){n.push({line:E+1,message:`'${U}' tan\u0131ml\u0131 bir d\xFC\u011F\xFCm de\u011Fil`,code:D});continue}let I=_.fields.find(Z=>Z.name===T);if(!I){n.push({line:E+1,message:`'${U}' d\xFC\u011F\xFCm\xFCnde '${T}' alan\u0131 yok`,code:D});continue}let he=o[C];if(I.isPointer){if(!he){n.push({line:E+1,message:`'${C}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}I.pointsTo=he.id,y(_.id,T),i.push({id:`edge_${U}_${T}_${C}`,sourceId:_.id,targetId:he.id,label:T,sourceField:T,selfLoop:he.id===_.id})}else I.value=C;continue}if(B){let U=B[1]??"",T=B[2]??"",C=(B[3]??"").trim(),_=o[U];if(!_||!_.fields){n.push({line:E+1,message:`'${U}' tan\u0131ml\u0131 bir d\xFC\u011F\xFCm de\u011Fil`,code:D});continue}let I=_.fields.find(he=>he.name===T);I&&!I.isPointer&&(I.value=C);continue}if(we){let[,U,T,C]=we;if(!U||!T||!C)continue;let _=o[C];if(!_){n.push({line:E+1,message:`'${C}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}let I=Dn(),he={id:`node_${T}`,name:`**${T}`,type:"double_pointer",dataType:`${U}**`,value:_.address,address:I,pointsTo:_.id,position:m()};t.push(he),o[T]=he,i.push({id:`edge_${T}_${C}`,sourceId:he.id,targetId:_.id});continue}if(ye){let[,U,T]=ye;if(!U||!T)continue;let C=Dn(),_={id:`node_${T}`,name:`*${T}`,type:"pointer",dataType:`${U}*`,value:"NULL",address:C,pointsTo:null,position:m()};t.push(_),o[T]=_;continue}if(oe){let[,U,T,C]=oe;if(!U||!T||!C)continue;let _=o[C];if(!_){n.push({line:E+1,message:`'${C}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}let I=Dn(),he={id:`node_${T}`,name:`*${T}`,type:"pointer",dataType:`${U}*`,value:_.address,address:I,pointsTo:_.id,position:m()};t.push(he),o[T]=he,i.push({id:`edge_${T}_${C}`,sourceId:he.id,targetId:_.id});continue}if(W){let[,U,T,C]=W;if(!U||!T||C&&(C.includes("(")||/\bnew\b/.test(C)))continue;let _=Dn(),I={id:`node_${T}`,name:T,type:"variable",dataType:U,value:C??"0",address:_,pointsTo:null,position:m()};t.push(I),o[T]=I;continue}if(Ce){let[,U,T]=Ce;if(!U||!T)continue;let C=Dn(),_={id:`node_${T}`,name:T,type:"variable",dataType:U,value:"?",address:C,pointsTo:null,position:m()};t.push(_),o[T]=_;continue}if(Mt){let[,U,T]=Mt;if(!U||!T)continue;let C=Dn(),_={id:`node_${T}`,name:`*${T}`,type:"pointer",dataType:`${U}*`,value:"?",address:C,pointsTo:null,position:m()};t.push(_),o[T]=_;continue}if(Ie){let[,U,T]=Ie;if(!U||!T)continue;let C=o[U];if(!C){n.push({line:E+1,message:`'${U}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}if(!C.pointsTo){n.push({line:E+1,message:`'${U}' hi\xE7bir yere i\u015Faret etmiyor`,code:D});continue}let _=t.find(I=>I.id===C.pointsTo);_&&(_.value=T.trim());continue}if($e){let[,U,T]=$e;if(!U||!T)continue;let C=o[U];if(!C){n.push({line:E+1,message:`'${U}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}let _=o[T];if(!_){n.push({line:E+1,message:`'${T}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}y(C.id),C.pointsTo=_.id,C.value=_.address,i.push({id:`edge_${U}_${T}`,sourceId:C.id,targetId:_.id});continue}if(K){let U=K[1]??"",T=K[2]??"",C=o[U],_=o[T];if(C&&_&&C.type==="struct_node"){y(C.id,"__self"),C.pointsTo=_.id,i.push({id:`edge_${U}_head_${T}`,sourceId:C.id,targetId:_.id,label:"=",sourceField:"__self",selfLoop:_.id===C.id});continue}continue}}return{nodes:t,edges:i,errors:n}}function Yc(e,t){let i=[],n=new Set;for(let a of e??[])if(a?.type==="variable"){let l=a?.dataType??"int";i.push(`${l} ${a?.name??"x"} = ${a?.value??"0"};`),n.add(a?.id??"")}for(let a of e??[])if(a?.type==="pointer"&&!n.has(a?.id??"")){let l=(a?.dataType??"int*").replace("*",""),r=(a?.name??"*p").replace("*","");if(a?.value==="NULL"||!a?.pointsTo)i.push(`${l} *${r} = NULL;`);else{let u=(e??[]).find(s=>s?.id===a?.pointsTo);if(u){let s=(u?.name??"").replace(/^\*+/,"");i.push(`${l} *${r} = &${s};`)}}n.add(a?.id??"")}for(let a of e??[])if(a?.type==="double_pointer"&&!n.has(a?.id??"")){let l=(a?.dataType??"int**").replace("**",""),r=(a?.name??"**pp").replace(/^\*+/,""),u=(e??[]).find(s=>s?.id===a?.pointsTo);if(u){let s=(u?.name??"").replace(/^\*+/,"");i.push(`${l} **${r} = &${s};`)}n.add(a?.id??"")}return i.join(`
`)}function P0(e){let t="",i=0,n=e.length;for(;i<n;){let a=e[i],l=e[i+1];if(a==="/"&&l==="/")for(;i<n&&e[i]!==`
`;)t+=" ",i++;else if(a==="/"&&l==="*"){for(t+="  ",i+=2;i<n&&!(e[i]==="*"&&e[i+1]==="/");)t+=e[i]===`
`?`
`:" ",i++;i<n&&(t+="  ",i+=2)}else if(a==='"'||a==="'"){let r=a;for(t+=" ",i++;i<n&&e[i]!==r&&e[i]!==`
`;){if(e[i]==="\\"&&i+1<n){t+="  ",i+=2;continue}t+=" ",i++}i<n&&e[i]===r&&(t+=" ",i++)}else t+=a,i++}return t}function Zg(e){let t=[];return P0(e).split(`
`).forEach((n,a)=>{let l=a+1;if(/^\s*#/.test(n))return;let r=n.replace(/\bdelete\s*\[\s*\]/g,"         "),u=o=>t.push({line:l,message:o}),s=r.match(/\b(vector|list|stack|queue|deque|map|set|unordered_map|priority_queue|array)\s*</);s&&u(`STL konteyneri '${s[1]}' desteklenmiyor. Veri yap\u0131s\u0131n\u0131 struct/class ve pointer ile kurun.`),(/\bcin\s*>>/.test(r)||/\bgetline\s*\(/.test(r))&&u("'cin' (klavye girdisi) desteklenmiyor. De\u011Ferleri koda yaz\u0131n (\xF6r. int n = 5;)."),/\boperator\s*[^\s\w(]/.test(r)&&u("Operat\xF6r a\u015F\u0131r\u0131 y\xFCkleme ('operator<<', 'operator>' ...) desteklenmiyor. Ayn\u0131 i\u015Fi normal bir fonksiyonla yaz\u0131n."),/\bswitch\s*\(/.test(r)&&u("'switch' desteklenmiyor. if / else if kullan\u0131n."),/\bgoto\b/.test(r)&&u("'goto' desteklenmiyor."),/\b(class|struct)\s+\w+\s*:\s*(public|private|protected)\b/.test(r)&&u("Kal\u0131t\u0131m (inheritance) hen\xFCz desteklenmiyor. Her s\u0131n\u0131f\u0131 ba\u011F\u0131ms\u0131z yaz\u0131n.")}),t}function eb(e){let t=[],i=0,n=1,a=["->","==","!=","<=",">=","&&","||","++","--","<<",">>","::","+=","-=","*=","/=","%="];for(;i<e.length;){let l=e[i];if(l===`
`){n++,i++;continue}if(l===" "||l==="	"||l==="\r"){i++;continue}if(l==="/"&&e[i+1]==="/"){for(;i<e.length&&e[i]!==`
`;)i++;continue}if(l==="/"&&e[i+1]==="*"){for(i+=2;i<e.length&&!(e[i]==="*"&&e[i+1]==="/");)e[i]===`
`&&n++,i++;i+=2;continue}if(l==="#"){for(;i<e.length&&e[i]!==`
`;)i++;continue}if(l==='"'){let u="";for(i++;i<e.length&&e[i]!=='"';)e[i]==="\\"?(u+=e[i+1]==="n"?`
`:e[i+1]==="t"?"	":e[i+1],i+=2):(u+=e[i],i++);i++,t.push({type:"str",value:u,line:n});continue}if(l==="'"){let u="";for(i++;i<e.length&&e[i]!=="'";)e[i]==="\\"&&i+1<e.length?(u+={n:`
`,t:"	",0:"\0","\\":"\\","'":"'"}[e[i+1]]??e[i+1],i+=2):(u+=e[i],i++);i++,t.push({type:"num",value:String(u.charCodeAt(0)||0),line:n,chr:!0});continue}if(/[0-9]/.test(l)){let u="";for(;i<e.length&&/[0-9.]/.test(e[i]);)u+=e[i],i++;let s=u.includes(".");for(;i<e.length&&/[fFlLuU]/.test(e[i]);)i++;t.push({type:"num",value:u,line:n,flt:s});continue}if(/[A-Za-z_]/.test(l)){let u="";for(;i<e.length&&/[A-Za-z0-9_]/.test(e[i]);)u+=e[i],i++;t.push({type:"id",value:u,line:n});continue}let r=!1;for(let u of a)if(e.startsWith(u,i)){t.push({type:"op",value:u,line:n}),i+=u.length,r=!0;break}r||(t.push({type:"op",value:l,line:n}),i++)}return t.push({type:"op",value:"<EOF>",line:n}),t}var tb=new Set(["int","char","float","double","bool","void","long","short","unsigned","size_t","auto","string"]);function ib(e){let t=new Set,i=[];for(let a=0;a<e.length;a++){let l=e[a];if(l.type==="id"&&l.value==="template"&&e[a+1]?.value==="<"){let r=a+2;for(;r<e.length&&e[r].value!==">";)e[r].type==="id"&&e[r-1]&&(e[r-1].value==="typename"||e[r-1].value==="class")&&t.add(e[r].value),r++;a=r;continue}i.push(l)}let n=[];for(let a=0;a<i.length;a++){let l=i[a];if(l.type==="id"&&t.has(l.value)){n.push({...l,value:"int"});continue}if(l.type==="op"&&l.value==="<"&&n.length&&n[n.length-1].type==="id"){let r=i[a+1],u=i[a+2],s=i[a+3],o=d=>!!d&&d.type==="id"&&/^(int|char|float|double|bool|long|string|[A-Z]\w*)$/.test(d.value);if(o(r)&&u?.value===">"){a+=2;continue}if(o(r)&&u?.value==="*"&&s?.value===">"){a+=3;continue}}n.push(l)}return n}var Uc=class{constructor(t){this.p=0;this.typeNames=new Set(tb);this.classes={};this.funcs={};this.globals=[];this.toks=ib(t),t=this.toks;for(let i=0;i<t.length-1;i++)t[i].type==="id"&&(t[i].value==="class"||t[i].value==="struct")&&t[i+1].type==="id"&&this.typeNames.add(t[i+1].value)}peek(t=0){return this.toks[Math.min(this.p+t,this.toks.length-1)]}nx(){return this.toks[this.p++]}is(t){let i=this.peek();return i.value!==t?!1:/^[A-Za-z_]/.test(t)?i.type==="id":i.type==="op"}isId(){return this.peek().type==="id"}eat(t){if(!this.is(t))throw{line:this.peek().line,message:`'${t}' bekleniyordu, '${this.peek().value}' bulundu`};return this.nx()}atEnd(){return this.peek().value==="<EOF>"}isType(t){return this.typeNames.has(t)}parseProgram(){for(;!this.atEnd();)this.parseTopLevel();return{classes:this.classes,funcs:this.funcs,globals:this.globals}}parseTopLevel(){let t=this.peek();if(t.value===";"){this.nx();return}if(t.value==="using"||t.value==="typedef"||t.value==="extern"){for(;!this.is(";")&&!this.atEnd();)this.nx();this.is(";")&&this.nx();return}if(t.value==="class"||t.value==="struct"){this.parseClass();return}this.parseFuncOrGlobal()}parseClass(){this.nx();let t=this.nx().value;this.typeNames.add(t),this.classes[t]||(this.classes[t]={name:t,fields:[],methods:{}});let i=this.classes[t];if(this.is(":"))for(;!this.is("{")&&!this.atEnd();)this.nx();for(this.eat("{");!this.is("}")&&!this.atEnd();){if(this.is("public")||this.is("private")||this.is("protected")){this.nx(),this.is(":")&&this.nx();continue}if(this.is(";")){this.nx();continue}if(this.is("~")){this.nx();let n=this.nx().value,a=this.parseFuncRest("~"+n,"void",!1);i.methods["~"+n]=a;continue}this.parseMember(i)}this.eat("}"),this.is(";")&&this.nx()}parseTypeSpec(){for(;this.is("const")||this.is("unsigned")||this.is("signed")||this.is("static")||this.is("virtual")||this.is("inline")||this.is("friend");)this.nx();this.is("std")&&this.peek(1).value==="::"&&(this.nx(),this.nx());let t=this.nx().value;for(;(t==="long"||t==="short")&&(this.is("long")||this.is("int")||this.is("double"));)this.nx();(t==="long"||t==="short")&&(t="int");let i=!1,n=!1;for(;this.is("*")||this.is("const");)this.is("*")&&(i=!0),this.nx();return this.is("&")&&(this.nx(),n=!0),{type:t,isPointer:i,isRef:n}}parseMember(t){let i=this.p,n=this.parseTypeSpec();if(n.type===t.name&&this.is("(")){let l=this.parseFuncRest(t.name,"void",!1);t.methods[t.name]=l;return}let a=this.nx().value;if(this.is("(")){let l=this.parseFuncRest(a,n.type,n.isPointer);t.methods[a]=l}else{let l=()=>{if(this.is("[")){this.nx();let u=this.parseExpr();return this.eat("]"),u}},r=(u,s)=>{let o=l();t.fields.push({name:u,isPointer:s||!!o,type:n.type,arr:o,elemPtr:s})};for(r(a,n.isPointer);this.is(",");){this.nx();let u=!1;for(;this.is("*");)u=!0,this.nx();let s=this.nx().value;r(s,u)}if(this.is("="))for(;!this.is(";")&&!this.atEnd();)this.nx();this.eat(";")}}parseFuncRest(t,i,n){this.eat("(");let a=[];for(;!this.is(")")&&!this.atEnd();){let u=this.parseTypeSpec(),s="";this.isId()&&(s=this.nx().value);let o=u.isPointer;for(;this.is("[");){for(this.nx();!this.is("]")&&!this.atEnd();)this.nx();this.eat("]"),o=!0}this.is("=")&&(this.nx(),this.parseAssign()),a.push({name:s,isPointer:o,type:u.type,isRef:u.isRef}),this.is(",")&&this.nx()}this.eat(")");let l;for(;this.is("const")||this.is(":");)if(this.is("const")&&this.nx(),this.is(":"))for(this.nx(),l=[];!this.is("{")&&!this.is(";")&&!this.atEnd();){let u=this.nx().value,s=[];if(this.is("(")){for(this.nx();!this.is(")")&&!this.atEnd();)s.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")")}l.push({name:u,args:s}),this.is(",")&&this.nx()}let r=null;return this.is("{")?r=this.parseBlock():this.is(";")&&this.nx(),{name:t,params:a,body:r,retType:i,inits:l}}parseFuncOrGlobal(){let t=this.parseTypeSpec();if(this.is("::")){this.nx();let a=t.type;if(this.classes[a]||(this.classes[a]={name:a,fields:[],methods:{}}),this.is("~")){this.nx();let r=this.nx().value;this.classes[a].methods["~"+r]=this.parseFuncRest("~"+r,"void",!1);return}let l=this.nx().value;this.classes[a].methods[l]=this.parseFuncRest(l,"void",!1);return}let i=this.nx().value,n=null;if(this.is("::")&&(this.nx(),n=i,i=this.nx().value),i==="~"){i=this.nx().value;let a=this.parseFuncRest("~"+i,"void",!1);n&&this.classes[n]&&(this.classes[n].methods["~"+i]=a);return}if(this.is("(")){let a=this.parseFuncRest(i,t.type,t.isPointer);n?(this.classes[n]||(this.classes[n]={name:n,fields:[],methods:{}}),this.classes[n].methods[i]=a):this.funcs[i]=a}else{let a,l;if(this.is("[")){this.nx();let r=null;this.is("]")||(r=this.parseExpr()),this.eat("]"),a={size:r}}if(this.is("="))if(this.nx(),this.is("{"))l=this.parseInitList();else{let r=this.parseAssign();for(this.globals.push({name:i,init:r,isPointer:t.isPointer,type:t.type,arr:a,initList:l});!this.is(";")&&!this.atEnd();)this.nx();this.is(";")&&this.nx();return}for(this.globals.push({name:i,init:null,isPointer:t.isPointer,type:t.type,arr:a,initList:l});!this.is(";")&&!this.atEnd();)this.nx();this.is(";")&&this.nx()}}parseBlock(){let t=this.peek().line;this.eat("{");let i=[];for(;!this.is("}")&&!this.atEnd();)i.push(this.parseStatement());let n=this.peek().line;return this.eat("}"),{t:"block",stmts:i,line:t,endLine:n}}looksLikeDecl(){let t=this.peek();if(t.type!=="id"||!this.isType(t.value))return!1;let i=1;for(;this.peek(i).value==="*"||this.peek(i).value==="&";)i++;return this.peek(i).type==="id"}parseStatement(){let t=this.peek(),i=t.line;if(t.value===";")return this.nx(),{t:"empty",line:i};if(t.value==="{")return this.parseBlock();if(t.value==="if")return this.parseIf();if(t.value==="while")return this.parseWhile();if(t.value==="for")return this.parseFor();if(t.value==="do")return this.parseDoWhile();if(t.value==="return"){this.nx();let a=null;return this.is(";")||(a=this.parseExpr()),this.is(";")&&this.nx(),{t:"return",e:a,line:i}}if(t.value==="break")return this.nx(),this.is(";")&&this.nx(),{t:"break",line:i};if(t.value==="continue")return this.nx(),this.is(";")&&this.nx(),{t:"continue",line:i};if(t.value==="delete"){this.nx();let a=!1;this.is("[")&&(this.nx(),this.eat("]"),a=!0);let l=this.parseExpr();return this.is(";")&&this.nx(),{t:"delete",e:l,line:i,arr:a}}if(t.value==="cout")return this.parseCout();if(t.value==="throw"){this.nx();let a=null;return this.is(";")||(a=this.parseExpr()),this.is(";")&&this.nx(),{t:"throw",e:a,line:i}}if(t.value==="try"){this.nx();let a=this.parseBlock(),l=[];for(;this.is("catch");){this.nx(),this.eat("(");let r="";for(;!this.is(")")&&!this.atEnd();){let u=this.nx();u.type==="id"&&this.is(")")&&(r=u.value)}this.eat(")"),l.push({name:r==="exception"||r==="int"||r==="string"||r==="out_of_range"?"":r,body:this.parseBlock()})}return{t:"try",body:a,catches:l,line:i}}if(this.looksLikeDecl())return this.parseVarDecl();let n=this.parseExpr();return this.is(";")&&this.nx(),{t:"exprstmt",e:n,line:i}}parseVarDecl(){let t=this.peek().line,i=this.parseTypeSpec(),n=[];for(;;){let a=i.isPointer;for(;this.is("*");)a=!0,this.nx();let l=this.nx().value,r=null,u=null,s=null,o=null;if(this.is("[")){this.nx();let d=null;this.is("]")||(d=this.parseExpr()),this.eat("]"),s={size:d}}if(this.is("="))this.nx(),this.is("{")?o=this.parseInitList():r=this.parseAssign();else if(this.is("(")){for(this.nx(),u=[];!this.is(")")&&!this.atEnd();)u.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")")}if(n.push({name:l,isPointer:a,init:r,ctorArgs:u,arr:s,initList:o,isRef:i.isRef}),this.is(",")){this.nx();continue}break}return this.is(";")&&this.nx(),{t:"vardecl",varType:i.type,decls:n,line:t}}parseInitList(){this.eat("{");let t=[];for(;!this.is("}")&&!this.atEnd();)t.push(this.parseAssign()),this.is(",")&&this.nx();return this.eat("}"),t}parseIf(){let t=this.peek().line;this.nx(),this.eat("(");let i=this.parseExpr();this.eat(")");let n=this.parseStatement(),a=null;return this.is("else")&&(this.nx(),a=this.parseStatement()),{t:"if",cond:i,then:n,els:a,line:t}}parseWhile(){let t=this.peek().line;this.nx(),this.eat("(");let i=this.parseExpr();this.eat(")");let n=this.parseStatement();return{t:"while",cond:i,body:n,line:t}}parseDoWhile(){let t=this.peek().line;this.nx();let i=this.parseStatement();this.eat("while"),this.eat("(");let n=this.parseExpr();return this.eat(")"),this.is(";")&&this.nx(),{t:"dowhile",body:i,cond:n,line:t}}parseFor(){let t=this.peek().line;this.nx(),this.eat("(");let i=null;this.is(";")||(this.looksLikeDecl()?i=this.parseVarDeclNoSemi():i={t:"exprstmt",e:this.parseExpr(),line:t}),this.eat(";");let n=null;this.is(";")||(n=this.parseExpr()),this.eat(";");let a=null;this.is(")")||(a=this.parseExpr()),this.eat(")");let l=this.parseStatement();return{t:"for",init:i,cond:n,update:a,body:l,line:t}}parseVarDeclNoSemi(){let t=this.peek().line,i=this.parseTypeSpec(),n=i.isPointer;for(;this.is("*");)n=!0,this.nx();let a=this.nx().value,l=null;return this.is("=")&&(this.nx(),l=this.parseAssign()),{t:"vardecl",varType:i.type,decls:[{name:a,isPointer:n,init:l,ctorArgs:null}],line:t}}parseCout(){let t=this.peek().line;this.nx();let i=[];for(;this.is("<<");)this.nx(),this.is("endl")?(this.nx(),i.push({t:"endl"})):i.push(this.parseAssign());return this.is(";")&&this.nx(),{t:"cout",parts:i,line:t}}parseExpr(){return this.parseAssign()}parseTernary(){let t=this.parseLogicOr();if(this.is("?")){this.nx();let i=this.parseAssign();this.eat(":");let n=this.parseAssign();return{t:"cond",c:t,a:i,b:n}}return t}parseAssign(){let t=this.parseTernary();if(["=","+=","-=","*=","/=","%="].includes(this.peek().value)){let i=this.nx().value,n=this.parseAssign();return{t:"assign",op:i,target:t,value:n}}return t}parseLogicOr(){let t=this.parseLogicAnd();for(;this.is("||");){this.nx();let i=this.parseLogicAnd();t={t:"bin",op:"||",l:t,r:i}}return t}parseLogicAnd(){let t=this.parseEquality();for(;this.is("&&");){this.nx();let i=this.parseEquality();t={t:"bin",op:"&&",l:t,r:i}}return t}parseEquality(){let t=this.parseRel();for(;this.is("==")||this.is("!=");){let i=this.nx().value,n=this.parseRel();t={t:"bin",op:i,l:t,r:n}}return t}parseRel(){let t=this.parseAdd();for(;this.is("<")||this.is(">")||this.is("<=")||this.is(">=");){let i=this.nx().value,n=this.parseAdd();t={t:"bin",op:i,l:t,r:n}}return t}parseAdd(){let t=this.parseMul();for(;this.is("+")||this.is("-");){let i=this.nx().value,n=this.parseMul();t={t:"bin",op:i,l:t,r:n}}return t}parseMul(){let t=this.parseUnary();for(;this.is("*")||this.is("/")||this.is("%");){let i=this.nx().value,n=this.parseUnary();t={t:"bin",op:i,l:t,r:n}}return t}parseUnary(){if(this.is("!")||this.is("-")||this.is("*")||this.is("&")){let t=this.nx().value,i=this.parseUnary();return{t:"unary",op:t,e:i,prefix:!0}}if(this.is("++")||this.is("--")){let t=this.nx().value,i=this.parseUnary();return{t:"incdec",op:t,e:i,prefix:!0}}return this.parsePostfix()}parsePostfix(){let t=this.parsePrimary();for(;;)if(this.is("->")||this.is(".")){let i=this.nx().value==="->",n=this.nx().value;t={t:"member",obj:t,arrow:i,name:n}}else if(this.is("(")){this.nx();let i=[];for(;!this.is(")")&&!this.atEnd();)i.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")"),t={t:"call",callee:t,args:i}}else if(this.is("[")){this.nx();let i=this.parseExpr();this.eat("]"),t={t:"index",obj:t,idx:i}}else if(this.is("++")||this.is("--"))t={t:"incdec",op:this.nx().value,e:t,prefix:!1};else break;return t}parsePrimary(){let t=this.peek();if(t.value==="("&&this.peek(1).type==="id"&&["int","char","double","float","bool","long"].includes(this.peek(1).value)&&this.peek(2).value===")"){this.nx();let i=this.nx().value;this.nx();let n=this.parseUnary();return{t:"cast",type:i,e:n}}if(t.value==="("){this.nx();let i=this.parseExpr();return this.eat(")"),i}if(t.type==="num")return this.nx(),{t:"num",v:parseFloat(t.value),c:!!t.chr,d:!!t.flt};if(t.type==="str")return this.nx(),{t:"str",v:t.value};if(t.value==="new"){for(this.nx();this.is("const")||this.is("unsigned");)this.nx();let i=this.nx().value,n=!1;for(;this.is("*");)this.nx(),n=!0;if(this.is("[")){this.nx();let l=null;this.is("]")||(l=this.parseExpr()),this.eat("]");let r=null;return this.is("{")&&(r=this.parseInitList()),{t:"newarr",typeName:i,size:l,initList:r,elemPtr:n}}let a=[];if(this.is("(")){for(this.nx();!this.is(")")&&!this.atEnd();)a.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")")}return{t:"new",typeName:i,args:a}}if(t.value==="nullptr"||t.value==="NULL")return this.nx(),{t:"null"};if(t.value==="true")return this.nx(),{t:"num",v:1};if(t.value==="false")return this.nx(),{t:"num",v:0};if(t.value==="this")return this.nx(),{t:"this"};if(t.type==="id")return this.nx(),t.value==="std"&&this.is("::")?(this.nx(),{t:"id",name:this.nx().value}):{t:"id",name:t.value};throw{line:t.line,message:`beklenmeyen ifade: '${t.value}'`}}},X=(e,t,i)=>t||i?{k:"int",v:e,...t?{c:!0}:{},...i?{d:!0}:{}}:{k:"int",v:e},Jn={k:"ptr",target:null};function vi(e){return e.k==="int"?e.v!==0:e.k==="str"?e.v.length>0:e.k==="ptr"?e.target!==null:e.k==="obj"}function He(e){return e.k==="int"?e.v:e.k==="ptr"?e.target===null?0:e.target:0}var er=class{constructor(t){this.val=t}},Za=class{constructor(t,i){this.val=t,this.line=i}},$a=class{},Qa=class{},nb=1500,Hc=class{constructor(t,i,n=[]){this.heap={};this.globalScope={};this.objCounter=0;this.slotCount=0;this.scopeCounter=0;this.steps=[];this.output="";this.lastLine=1;this.curStmtLine=1;this.stack=[];this.globalDecls=[];this.classes=t,this.funcs=i,this.globalDecls=n}get frame(){return this.stack[this.stack.length-1]}newObj(t,i,n){let a=++this.objCounter,l="0x"+(4096+a*32).toString(16).toUpperCase(),r={id:a,typeName:t,fields:{},rendered:i,address:l,order:a,onHeap:n};i&&(r.slot=this.slotCount++);let u=this.classes[t];if(this.heap[a]=r,u)for(let s of u.fields)if(s.arr){let o=He(this.evalExpr(s.arr)),d=this.newArrObj(s.type,o,!!s.elemPtr,n);r.fields[s.name]={k:"ptr",target:d.id},(r.owned??=[]).push(d.id)}else r.fields[s.name]=s.isPointer?{k:"ptr",target:null}:this.coerceType(s.type,X(0));return r}newArrObj(t,i,n,a){let l=this.newObj(`${t}${n?"*":""}[${i}]`,!0,a);l.isArr=!0;for(let r=0;r<i;r++)l.fields[String(r)]=n?{k:"ptr",target:null}:X(0);return l}clearRefsToDeletedObj(t){for(let i of Object.values(this.heap))for(let n of Object.keys(i.fields)){let a=i.fields[n];a&&a.k==="ptr"&&a.target===t&&(i.fields[n]=Jn)}for(let i of this.stack)for(let n of i.scopes)for(let a of Object.keys(n)){let l=n[a];l&&l.k==="ptr"&&l.target===t&&(n[a]=Jn)}}pushScope(){this.frame.scopes.push({}),this.frame.scopeIds.push(++this.scopeCounter)}popScope(){this.frame.scopes.pop(),this.frame.scopeIds.pop()}runScopeDestructors(t){if(!t)return;let i=Object.keys(t).reverse();for(let n of i){let a=t[n];if(a&&a.k==="alias"){let l=this.heap[a.box];l&&l.isBox&&l.ownerScope===t&&(delete this.heap[l.id],this.clearRefsToDeletedObj(l.id))}if(a&&a.k==="obj"){let l=this.heap[a.target];l&&l.ownerScope===t&&this.destroyObj(l,this.curStmtLine||this.lastLine,`~${l.typeName}() (${n} kapsam sonu y\u0131k\u0131c\u0131)`)}delete t[n]}}declareVar(t,i){this.frame.scopes[this.frame.scopes.length-1][t]=i}findVarScope(t){let i=this.frame;for(let n=i.scopes.length-1;n>=0;n--)if(t in i.scopes[n])return i.scopes[n];return null}getVar(t){let i=this.findVarScope(t);if(i){let a=i[t];return a.k==="alias"?this.aliasGet(a):a}let n=this.frame;if(n.thisId!==null){let a=this.heap[n.thisId];if(a&&t in a.fields)return a.fields[t]}if(t in this.globalScope){let a=this.globalScope[t];return a.k==="alias"?this.aliasGet(a):a}throw{line:this.curStmtLine,message:`tan\u0131ms\u0131z de\u011Fi\u015Fken: '${t}'`}}setVar(t,i){let n=this.findVarScope(t);if(n){let l=n[t];l.k==="alias"?this.aliasSet(l,i):n[t]=i;return}let a=this.frame;if(a.thisId!==null){let l=this.heap[a.thisId];if(l&&t in l.fields){l.fields[t]=i;return}}if(t in this.globalScope){let l=this.globalScope[t];l.k==="alias"?this.aliasSet(l,i):this.globalScope[t]=i;return}throw{line:0,message:`tan\u0131ms\u0131z de\u011Fi\u015Fken: '${t}'`}}step(t,i){if(this.steps.length>=nb)throw{line:t,message:"Ad\u0131m limiti a\u015F\u0131ld\u0131 \u2014 olas\u0131 sonsuz d\xF6ng\xFC. D\xF6ng\xFC ko\u015Fulunuzu kontrol edin."};this.frame&&(this.frame.hasOwnStepAtEnd=!0);let n=this.snapshot(),a="",l=null,r=this.frame;if(r&&r.thisId!==null&&(l=this.heap[r.thisId]??null),!l)for(let d=this.stack.length-1;d>=0;d--){let h=this.stack[d];for(let p=h.scopes.length-1;p>=0;p--){let g=h.scopes[p];for(let b of Object.keys(g)){let w=g[b];if(w&&w.k==="obj"&&this.heap[w.target]){l=this.heap[w.target];break}}if(l)break}if(l)break}if(l){for(let d of Object.keys(l.fields))if(/say|count|boyut|size|adet/i.test(d)){let h=l.fields[d];h&&h.k==="int"&&(a=`${d} = ${h.v}`)}}let u=[];for(let d=1;d<this.stack.length;d++){let h=this.stack[d].caller;h&&h.line>0&&u.push(h)}let s=Array.from(new Set(u.map(d=>d.line))),o=[];this.stack.forEach(d=>d.scopes.forEach(h=>Object.keys(h).forEach(p=>{let g=h[p];o.push({name:p,fn:d.funcLabel??"main()",type:this.typeOfVal(g),value:this.varDisplay(g)})}))),this.steps.push({line:t,description:i,nodes:n.nodes,edges:n.edges,output:this.output,counter:a,callerLines:s,callStack:u,vars:o}),this.lastLine=t,this.curStmtLine=t}tinfo(t){if(t.k!=="ptr"||t.target===null)return{};let i=this.heap[t.target];if(!i)return{};let n=this.addrStr(t),a;if(i.isBox)a=this.fieldDisplay(i.fields[Object.keys(i.fields)[0]]);else if(i.isArr){let l=i.fields[String(t.off??0)];l&&l.k!=="ptr"&&(a=this.fieldDisplay(l))}else for(let l of Object.keys(i.fields)){let r=i.fields[l];if(r.k!=="ptr"){a=this.fieldDisplay(r);break}}return{addr:n,data:a}}snapshot(){let t=[],i=[],n=Object.values(this.heap).filter(x=>x.rendered&&!x.pending).sort((x,N)=>x.order-N.order),a={};n.forEach(x=>{a[x.id]="obj_"+x.id});let l=300,r=250,u=320,s=70,o=4,d=["sol","izq","left"],h=["sag","der","right"],p=(x,N)=>{for(let Y of N){let B=x.fields[Y];if(B&&B.k==="ptr"&&B.target!==null){let K=this.heap[B.target];if(K&&K.rendered)return K}}return null},g=n.filter(x=>[...d,...h].some(N=>N in x.fields)),b={};if(g.length){let x=new Set;g.forEach(K=>{[p(K,d),p(K,h)].forEach(W=>{W&&x.add(W.id)})});let N=new Set,Y=0,B=(K,W)=>{if(N.has(K.id))return;N.add(K.id);let oe=p(K,d),ye=p(K,h);oe&&B(oe,W+1),b[K.id]={x:70+Y*250,y:320+W*190},Y++,ye&&B(ye,W+1)};g.filter(K=>!x.has(K.id)).forEach(K=>B(K,0))}n.forEach((x,N)=>{let Y=a[x.id],B=this.classes[x.typeName],W=(B?B.fields.map($e=>$e.name):Object.keys(x.fields)).map($e=>{let Ce=x.fields[$e];if(Ce&&Ce.k==="ptr"){let Mt=Ce.target!==null&&!!a[Ce.target];return{name:$e,isPointer:!0,value:"",pointsTo:Mt?a[Ce.target]:null,structType:x.typeName,...Mt?{targetAddr:this.tinfo(Ce).addr,targetData:this.tinfo(Ce).data}:{}}}return{name:$e,isPointer:!1,value:Ce?this.fieldDisplay(Ce):"0",pointsTo:null}}),oe=x.slot??N,ye=oe%o,we=Math.floor(oe/o),Ie=b[x.id]??{x:s+ye*l,y:u+we*r};t.push({id:Y,name:x.typeName+" @"+x.address,type:"struct_node",dataType:x.typeName,value:"",address:x.address,pointsTo:null,position:Ie,fields:W,structType:x.typeName,memRegion:x.onHeap?"heap":"stack"})}),n.forEach(x=>{let N=this.classes[x.typeName],Y=N?N.fields.filter(B=>B.isPointer).map(B=>B.name):Object.keys(x.fields);for(let B of Y){let K=x.fields[B];K&&K.k==="ptr"&&K.target!==null&&a[K.target]&&i.push({id:`e_${x.id}_${B}`,sourceId:"obj_"+x.id,targetId:a[K.target],label:B,sourceField:B,selfLoop:K.target===x.id})}});let w=[],R=this.stack.length-1,m=x=>{let N=this.stack[x]?.funcLabel??"main()",Y=0,B=0;return this.stack.forEach((K,W)=>{(K.funcLabel??"main()")===N&&(B++,W<=x&&Y++)}),{label:N,depth:x,suspended:x<R,line:this.stack[x+1]?.caller?.line,nth:B>1?Y:void 0}},c=new Set;this.stack.forEach((x,N)=>{for(let Y=0;Y<x.scopes.length;Y++){let B=x.scopes[Y];for(let K of Object.keys(B)){let W=B[K];if(W&&W.k==="ptr"){let oe=`ptr_${N}_${Y}_${K}`,ye=W.target!==null&&a[W.target]?W.target:null;if(!c.has(oe))c.add(oe),w.push({id:oe,rawName:K,name:K,target:ye,depth:N,isMember:!1,frame:m(N),...this.tinfo(W)});else{let we=w.findIndex(Ie=>Ie.id===oe);we!==-1&&(w[we]={id:oe,rawName:K,name:K,target:ye,depth:N,isMember:!1,frame:m(N),...this.tinfo(W)})}}if(W&&W.k==="obj"){let oe=this.heap[W.target];if(oe&&!oe.rendered)for(let ye of Object.keys(oe.fields)){let we=oe.fields[ye];if(we&&we.k==="ptr"){let Ie=`ptr_o${oe.id}_${ye}`;if(!c.has(Ie)){c.add(Ie);let $e=we.target!==null&&a[we.target]?we.target:null;w.push({id:Ie,rawName:ye,name:ye,target:$e,depth:N,isMember:!0,...this.tinfo(we)})}}}}}}if(x.thisId!==null){let Y=this.heap[x.thisId];if(Y&&!Y.rendered)for(let B of Object.keys(Y.fields)){let K=Y.fields[B];if(K&&K.k==="ptr"){let W=`ptr_o${Y.id}_${B}`;if(!c.has(W)){c.add(W);let oe=K.target!==null&&a[K.target]?K.target:null;w.push({id:W,rawName:B,name:B,target:oe,depth:N,isMember:!0,...this.tinfo(K)})}}}}});let k={};w.forEach((x,N)=>{x.isMember||(k[`${x.depth}|${x.rawName}`]=N)});let y=w.filter((x,N)=>x.isMember||k[`${x.depth}|${x.rawName}`]===N),E=190,D=16,z=y.map(x=>{let N=x.target!==null&&!!a[x.target],Y=N?t.find(B=>B.id===a[x.target]):void 0;return{np:x,has:N,tx:Y?Y.position.x:1/0}});z.sort((x,N)=>x.has===N.has?x.tx-N.tx:x.has?-1:1);let L=s;return z.forEach(({np:x,has:N,tx:Y})=>{let B=N?Math.max(L,Y):L;L=B+E+D,t.push({id:x.id,name:x.name,type:"pointer",dataType:"ptr",value:N?"PTR":"NULL",address:"",pointsTo:N?a[x.target]:null,position:{x:B,y:48},isNull:!N,memRegion:"stack",targetAddr:N?x.addr:void 0,targetData:N?x.data:void 0,frame:x.isMember?void 0:x.frame}),N&&i.push({id:`ep_${x.id}`,sourceId:x.id,targetId:a[x.target],label:x.name})}),{nodes:t,edges:i}}rawObj(t){return t.k==="ptr"&&t.target!==null?this.heap[t.target]??null:t.k==="obj"?this.heap[t.target]??null:t.k==="alias"?this.heap[t.box]??null:null}objOf(t){let i=this.rawObj(t);if(i&&i.isArr&&i.elemObjs){let n=t.k==="ptr"?t.off??0:0,a=i.fields[String(n)];return a&&a.k==="ptr"&&a.target!==null?this.heap[a.target]??null:null}return i}promoteVar(t){let i=this.findVarScope(t);if(!i){let r=this.globalScope;if(t in r){let s=r[t];if(s.k==="alias")return s;let o=this.newBox(t,s,void 0);return r[t]={k:"alias",box:o.id,key:t},r[t]}let u=this.frame;if(u.thisId!==null){let s=this.heap[u.thisId];if(s&&t in s.fields)return{k:"alias",box:s.id,key:t}}throw{line:this.curStmtLine,message:`tan\u0131ms\u0131z de\u011Fi\u015Fken: '${t}'`}}let n=i[t];if(n.k==="alias")return n;let l={k:"alias",box:this.newBox(t,n,i).id,key:t};return i[t]=l,l}newBox(t,i,n,a=!1){let l=this.newObj(this.typeOfVal(i)||"int",!0,a);return l.isBox=!0,l.fields[t]=i,l.ownerScope=n,l}aliasOf(t){if(t.t==="id")return this.promoteVar(t.name);if(t.t==="member"){let i=this.objOf(this.evalExpr(t.obj));if(!i)throw{line:this.curStmtLine,message:`NULL pointer \xFCzerinde '${t.name}' adresi al\u0131namaz`};return{k:"alias",box:i.id,key:t.name}}if(t.t==="index"){let i=this.asArrPtr(this.evalExpr(t.obj)),n=i?this.heap[i.target]:null,a=He(this.evalExpr(t.idx))+(i?.off??0);if(!n||!n.isArr||!(String(a)in n.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${a}`};return{k:"alias",box:n.id,key:String(a)}}if(t.t==="unary"&&t.op==="*"){let i=this.evalExpr(t.e);return this.ptrToAlias(i)}throw{line:this.curStmtLine,message:"Bu ifadenin adresi/referans\u0131 al\u0131nam\u0131yor. Bir de\u011Fi\u015Fken, dizi eleman\u0131 ya da nesne alan\u0131 kullan\u0131n."}}ptrToAlias(t){let i=this.rawObj(t);if(!i)throw{line:this.curStmtLine,message:"NULL pointer g\xF6sterdi\u011Fi de\u011Fere eri\u015Filemez"};if(i.isBox)return{k:"alias",box:i.id,key:Object.keys(i.fields)[0]};if(t.k==="ptr"&&t.key!==void 0)return{k:"alias",box:i.id,key:t.key};if(i.isArr){let n=t.k==="ptr"?t.off??0:0;if(!(String(n)in i.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${n}`};return{k:"alias",box:i.id,key:String(n)}}return{k:"alias",box:i.id,key:""}}aliasGet(t){let i=this.heap[t.box];if(!i)throw{line:this.curStmtLine,message:"Bu de\u011Fi\u015Fken art\u0131k bellekte yok (kapsam\u0131 bitti ya da silindi)"};return t.key===""?{k:"obj",target:i.id}:i.fields[t.key]??X(0)}aliasSet(t,i){let n=this.heap[t.box];if(!n)throw{line:this.curStmtLine,message:"Bu de\u011Fi\u015Fken art\u0131k bellekte yok (kapsam\u0131 bitti ya da silindi)"};if(t.key===""){if(i.k==="obj"){let l=this.heap[i.target];if(l)for(let r of Object.keys(l.fields))n.fields[r]=l.fields[r]}return}let a=n.fields[t.key];n.fields[t.key]=this.coerceLike(a,i)}coerceLike(t,i){return t?t.k==="ptr"&&i.k==="int"?i.v===0?Jn:{k:"ptr",target:i.v}:t.k==="int"&&i.k==="int"?t.c?X(i.v,!0):t.d?X(i.v,!1,!0):i.d||i.c?X(Math.trunc(i.v)):i:i:i}coerceType(t,i,n=!1){return n?i.k==="int"&&i.v===0?Jn:i:i.k!=="int"?i:t==="char"?X(Math.trunc(i.v),!0):t==="float"||t==="double"?X(i.v,!1,!0):t==="bool"?X(i.v!==0?1:0):t==="int"?X(Math.trunc(i.v)):i}asArrPtr(t){if(t.k==="obj"){let i=this.heap[t.target];return i&&i.isArr?{k:"ptr",target:i.id,off:0}:null}if(t.k==="ptr"&&t.target!==null){let i=this.heap[t.target];return i&&i.isArr?t:null}return null}derefLoc(t){if(t.k==="ptr"&&t.target===null)throw{line:this.curStmtLine,message:"NULL pointer \xFCzerinden * (dereference) hatas\u0131"};if(t.k!=="ptr"&&t.k!=="obj")throw{line:this.curStmtLine,message:"* operat\xF6r\xFC yaln\u0131zca i\u015Faret\xE7ilere uygulanabilir"};let i=this.ptrToAlias(t);if(i.k!=="alias")throw{line:this.curStmtLine,message:"ge\xE7ersiz dereference"};return{get:()=>this.aliasGet(i),set:n=>this.aliasSet(i,n)}}ptrArith(t,i){let n=this.asArrPtr(t);if(!n)throw{line:this.curStmtLine,message:"\u0130\u015Faret\xE7i aritmeti\u011Fi (p+1, p++) yaln\u0131zca dizi i\u015Faret\xE7ilerinde desteklenir"};return{k:"ptr",target:n.target,off:(n.off??0)+i}}addrStr(t){if(t.k==="alias"&&(t=this.aliasGet(t)),t.k==="ptr"){if(t.target===null)return"NULL";let i=this.heap[t.target];return i?"0x"+(parseInt(i.address,16)+(t.off??0)*4).toString(16).toUpperCase():"0x?"}return t.k==="obj"?this.heap[t.target]?.address??"0x?":""}makeObjArray(t,i,n,a){let l=this.newArrObj(t,i,!0,n);l.typeName=`${t}[${i}]`,l.elemObjs=!0,l.owned=[];let r=this.classes[t]?.methods[t];for(let u=0;u<i;u++){let s=this.newObj(t,!0,n);l.fields[String(u)]={k:"ptr",target:s.id},l.owned.push(s.id),r&&r.body&&this.callFunc(r,[],s.id,t,`${t}[${u}] kurucusu`,a)}return l}destroyObj(t,i,n){if(!this.heap[t.id])return;let a=this.classes[t.typeName]?.methods["~"+t.typeName];a&&a.body&&this.callFunc(a,[],t.id,t.typeName,n,i);let l=t.owned??[];delete this.heap[t.id],this.clearRefsToDeletedObj(t.id);for(let r of l){let u=this.heap[r];u&&this.destroyObj(u,i,`~${u.typeName}() (eleman)`)}}evalArgs(t,i){return i.map((n,a)=>{let l=t?.params[a];return l&&l.isRef?this.aliasOf(n):this.evalExpr(n)})}evalExpr(t){switch(t.t){case"num":return X(t.v,t.c,t.d);case"str":return{k:"str",v:t.v};case"null":return Jn;case"this":return{k:"obj",target:this.frame.thisId??0};case"id":return this.getVar(t.name);case"cond":return vi(this.evalExpr(t.c))?this.evalExpr(t.a):this.evalExpr(t.b);case"cast":{let i=this.evalExpr(t.e);return this.coerceType(t.type,i.k==="int"&&t.type==="int"?X(Math.trunc(i.v)):i)}case"member":{let i=this.evalExpr(t.obj),n=this.objOf(i);if(!n)throw{line:this.curStmtLine,message:`NULL ya da ge\xE7ersiz pointer \xFCzerinde '${t.arrow?"->":"."}${t.name}' eri\u015Fimi`};return t.name in n.fields||(n.fields[t.name]=X(0)),n.fields[t.name]}case"new":{if(!this.classes[t.typeName]){let r=t.args.length?this.evalExpr(t.args[0]):X(0),u=this.newBox("de\u011Fer",this.coerceType(t.typeName,r),void 0,!0);return u.typeName=t.typeName,{k:"ptr",target:u.id}}let i=this.newObj(t.typeName,!0,!0),n=this.classes[t.typeName],a=n?.methods[t.typeName],l=t.args.map(r=>this.evalExpr(r));if(a&&a.body&&(i.pending=!0),a&&a.body)this.callFunc(a,l,i.id,t.typeName,`new ${t.typeName}(${t.args.map(r=>this.exprStr(r)).join(", ")})`,this.curStmtLine);else if(l.length&&n){delete i.pending;let r=n.fields.filter(u=>!u.isPointer);l.forEach((u,s)=>{r[s]&&(i.fields[r[s].name]=u)})}return{k:"ptr",target:i.id}}case"bin":return this.evalBin(t);case"unary":{if(t.op==="!")return X(vi(this.evalExpr(t.e))?0:1);if(t.op==="-"){let i=this.evalExpr(t.e);return i.k==="int"?X(-i.v,i.c,i.d):X(-He(i))}if(t.op==="*")return this.derefLoc(this.evalExpr(t.e)).get();if(t.op==="&"){if(t.e.t==="id"){let n=this.getVar(t.e.name);if(n.k==="obj")return{k:"ptr",target:n.target}}if(t.e.t==="index"){let n=this.asArrPtr(this.evalExpr(t.e.obj));if(n){let a=(n.off??0)+He(this.evalExpr(t.e.idx)),l=this.heap[n.target];if(!l||!(String(a)in l.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${a}`};return{k:"ptr",target:n.target,off:a}}}let i=this.aliasOf(t.e);if(i.k==="alias"){let n=this.heap[i.box];return n&&n.isBox?{k:"ptr",target:n.id}:n&&n.isArr?{k:"ptr",target:n.id,off:Number(i.key)}:{k:"ptr",target:i.box,key:i.key}}return i}return this.evalExpr(t.e)}case"incdec":{let i=this.getLval(t.e),n=i.get();if(n.k==="ptr"||n.k==="obj"){let u=this.ptrArith(n,t.op==="++"?1:-1);return i.set(u),t.prefix?u:n}let a=He(n),l=t.op==="++"?a+1:a-1,r=n.k==="int"?X(l,n.c,n.d):X(l);return i.set(r),t.prefix?r:n}case"assign":return this.evalAssign(t);case"call":return this.evalCall(t);case"index":{let i=this.evalExpr(t.obj),n=He(this.evalExpr(t.idx));if(i.k==="str"){if(n<0||n>=i.v.length)throw{line:this.curStmtLine,message:`string indeksi s\u0131n\u0131r d\u0131\u015F\u0131: ${n}`};return X(i.v.charCodeAt(n),!0)}let a=this.asArrPtr(i);if(!a)throw i.k==="ptr"&&i.target===null?{line:this.curStmtLine,message:"NULL pointer \xFCzerinden dizi eri\u015Fimi"}:{line:this.curStmtLine,message:`'${t.obj.name??"ifade"}' bir dizi de\u011Fil; [] yaln\u0131zca dizilerde kullan\u0131labilir`};let l=this.heap[a.target],r=n+(a.off??0);if(!l||!(String(r)in l.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${r}, eleman say\u0131s\u0131 ${l?Object.keys(l.fields).length:0}`};return l.fields[String(r)]}case"newarr":{let i=t.initList??[],n=t.size?He(this.evalExpr(t.size)):i.length;if(n<0)throw{line:this.curStmtLine,message:"dizi boyutu negatif olamaz"};if(this.classes[t.typeName]&&!t.elemPtr)return{k:"ptr",target:this.makeObjArray(t.typeName,n,!0,this.curStmtLine).id};let a=this.newArrObj(t.typeName,n,!!t.elemPtr,!0);return i.forEach((l,r)=>{let u=this.evalExpr(l);u=this.coerceType(t.typeName,u,!!t.elemPtr),a.fields[String(r)]=u}),{k:"ptr",target:a.id}}default:return{k:"void"}}}evalBin(t){if(t.op==="&&")return X(vi(this.evalExpr(t.l))&&vi(this.evalExpr(t.r))?1:0);if(t.op==="||")return X(vi(this.evalExpr(t.l))||vi(this.evalExpr(t.r))?1:0);let i=this.evalExpr(t.l),n=this.evalExpr(t.r),a=o=>o.k==="ptr"||o.k==="obj";if(i.k==="str"||n.k==="str"){let o=d=>d.k==="str"?d.v:d.k==="int"?String.fromCharCode(d.v):"";if(t.op==="+")return{k:"str",v:o(i)+o(n)};if(t.op==="==")return X(o(i)===o(n)?1:0);if(t.op==="!=")return X(o(i)!==o(n)?1:0)}if(t.op==="=="||t.op==="!="){let o;if(a(i)||a(n)){let d=h=>h.k==="ptr"?h.target===null?"null":`${h.target}:${h.off??0}:${h.key??""}`:h.k==="obj"?`${h.target}:0:`:He(h)===0?"null":String(He(h));o=d(i)===d(n)}else o=He(i)===He(n);return X((t.op==="=="?o:!o)?1:0)}if((t.op==="+"||t.op==="-")&&(i.k==="ptr"||i.k==="obj")&&n.k==="int")return this.ptrArith(i,t.op==="+"?n.v:-n.v);if(t.op==="+"&&i.k==="int"&&(n.k==="ptr"||n.k==="obj"))return this.ptrArith(n,i.v);if(t.op==="-"&&(i.k==="ptr"||i.k==="obj")&&(n.k==="ptr"||n.k==="obj")){let o=this.asArrPtr(i),d=this.asArrPtr(n);if(o&&d&&o.target===d.target)return X((o.off??0)-(d.off??0))}let l=He(i),r=He(n),u=i.k==="int"&&!!i.d||n.k==="int"&&!!n.d,s=o=>X(o,!1,u);switch(t.op){case"+":return s(l+r);case"-":return s(l-r);case"*":return s(l*r);case"/":if(r===0)throw{line:this.curStmtLine,message:"S\u0131f\u0131ra b\xF6lme hatas\u0131"};return s(u?l/r:Math.trunc(l/r));case"%":if(r===0)throw{line:this.curStmtLine,message:"S\u0131f\u0131ra b\xF6lme hatas\u0131 (mod)"};return X(l%r);case"<":return X(l<r?1:0);case">":return X(l>r?1:0);case"<=":return X(l<=r?1:0);case">=":return X(l>=r?1:0)}return X(0)}getLval(t){if(t.t==="id")return{get:()=>this.getVar(t.name),set:i=>this.setVar(t.name,i)};if(t.t==="member"){let i=this.evalExpr(t.obj),n=this.objOf(i);if(!n)throw{line:this.curStmtLine,message:`NULL pointer \xFCzerinde '${t.name}' atamas\u0131`};return{get:()=>t.name in n.fields?n.fields[t.name]:X(0),set:a=>{n.fields[t.name]=this.coerceLike(n.fields[t.name],a)}}}if(t.t==="index"){let i=this.evalExpr(t.obj),n=this.asArrPtr(i),a=He(this.evalExpr(t.idx))+(n?.off??0);if(!n)throw{line:this.curStmtLine,message:"dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131 veya ge\xE7ersiz dizi"};let l=this.heap[n.target];if(!l||!(String(a)in l.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${a}, eleman say\u0131s\u0131 ${l?Object.keys(l.fields).length:0}`};let r=String(a);return{get:()=>l.fields[r],set:u=>{l.fields[r]=this.coerceLike(l.fields[r],u)}}}if(t.t==="unary"&&t.op==="*")return this.derefLoc(this.evalExpr(t.e));throw{line:this.curStmtLine,message:"ge\xE7ersiz atama hedefi"}}evalAssign(t){let i=this.getLval(t.target),n=this.evalExpr(t.value);if(t.op!=="="){let l=i.get(),r=t.op.slice(0,-1);if(l.k==="str")n={k:"str",v:l.v+(n.k==="str"?n.v:n.k==="int"?String.fromCharCode(n.v):"")};else if((l.k==="ptr"||l.k==="obj")&&n.k==="int"&&(r==="+"||r==="-"))n=this.ptrArith(l,r==="+"?n.v:-n.v);else{let u=He(l),s=He(n),o=l.k==="int"&&!!l.d||n.k==="int"&&!!n.d;if((r==="/"||r==="%")&&s===0)throw{line:this.curStmtLine,message:"S\u0131f\u0131ra b\xF6lme hatas\u0131"};let d=r==="+"?u+s:r==="-"?u-s:r==="*"?u*s:r==="/"?o?u/s:Math.trunc(u/s):u%s;n=X(d,!1,o)}}let a=(()=>{try{return i.get()}catch{return null}})();return n=this.coerceLike(a,n),i.set(n),n}evalCall(t){let i=this.curStmtLine||this.lastLine;if(t.callee.t==="member"){let n=this.evalExpr(t.callee.obj),a=t.callee.name;if(n.k==="str"){if(a==="length"||a==="size")return X(n.v.length);if(a==="empty")return X(n.v.length===0?1:0);if(a==="what")return n}let l=this.objOf(n);if(!l)throw{line:i,message:`NULL nesne \xFCzerinde '${a}()' \xE7a\u011Fr\u0131s\u0131`};let u=this.classes[l.typeName]?.methods[a];if(!u||!u.body)throw{line:i,message:`'${l.typeName}' s\u0131n\u0131f\u0131nda '${a}()' metodu bulunamad\u0131 (tan\u0131ml\u0131 de\u011Fil ya da desteklenmiyor).`};let s=this.evalArgs(u,t.args);return this.callFunc(u,s,l.id,l.typeName,this.exprStr(t),i)}if(t.callee.t==="id"){let n=t.callee.name,a=this.frame;if(a&&a.thisId!==null){let u=this.heap[a.thisId],s=u&&this.classes[u.typeName]?.methods[n];if(s&&s.body)return this.callFunc(s,this.evalArgs(s,t.args),u.id,u.typeName,this.exprStr(t),i)}let l=this.funcs[n];if(l&&l.body)return this.callFunc(l,this.evalArgs(l,t.args),null,null,this.exprStr(t),i);if(n==="swap"&&t.args.length===2){let u=this.getLval(t.args[0]),s=this.getLval(t.args[1]),o=u.get(),d=s.get();return u.set(d),s.set(o),{k:"void"}}let r=t.args.map(u=>this.evalExpr(u));if(n==="rand")return X(Math.floor(Math.random()*32768));if(n==="abs")return X(Math.abs(He(r[0]??X(0))));if(n==="max"||n==="min"){let u=He(r[0]??X(0)),s=He(r[1]??X(0)),o=r.some(d=>d.k==="int"&&d.d);return X(n==="max"?Math.max(u,s):Math.min(u,s),!1,o)}if(n==="pow")return X(Math.pow(He(r[0]??X(0)),He(r[1]??X(0))),!1,!0);if(n==="sqrt")return X(Math.sqrt(He(r[0]??X(0))),!1,!0);if(n==="time"||n==="srand")return X(0);if(n==="setw"||n==="setfill"||n==="setprecision")return{k:"void"};if(["out_of_range","runtime_error","invalid_argument","logic_error","exception","overflow_error"].includes(n))return r[0]??{k:"str",v:n};throw{line:i,message:`Tan\u0131ms\u0131z fonksiyon '${n}()'. Tan\u0131mlamay\u0131 yaz\u0131n ya da desteklenen bir yerle\u015Fik fonksiyon kullan\u0131n.`}}return{k:"void"}}callFunc(t,i,n,a,l,r){let u=this.frame,s=u?.funcLabel??"main()",o=a?t.name===a?`${a}::${t.name} (Kurucu)`:t.name.startsWith("~")?`${a}::${t.name} (Y\u0131k\u0131c\u0131)`:`${a}::${t.name}()`:`${t.name}()`,d=r??this.curStmtLine??this.lastLine??1;if(u&&!t.name.startsWith("~")){let b=i.length?` \u2014 arg\xFCmanlar: ${i.map(w=>this.varDisplay(w)).join(", ")}`:"";this.step(d,`\u21AA \xC7A\u011ERI: ${l??o} \u2192 ${o} i\xE7ine giriliyor${b}`)}n!==null&&this.heap[n]?.pending&&delete this.heap[n].pending,u&&(u.hasOwnStepAtEnd=!1);let h={line:d,fromFunc:s,targetFunc:o,reason:l},p=++this.scopeCounter;if(this.stack.push({thisId:n,className:a,scopes:[{}],scopeIds:[p],funcLabel:o,caller:h,hasOwnStepAtEnd:!1}),t.params.forEach((b,w)=>{let R=i[w]??X(0);b.isRef||(R=this.coerceType(b.type,R,b.isPointer)),this.frame.scopes[0][b.name]=R}),t.inits&&n!==null){let b=this.heap[n];for(let w of t.inits)if(b&&w.name in b.fields&&w.args.length){let R=this.classes[b.typeName]?.fields.find(m=>m.name===w.name);b.fields[w.name]=this.coerceType(R?.type??"int",this.evalExpr(w.args[0]),!!R?.isPointer)}}let g={k:"void"};try{if(this.execStmt(t.body),u){let b=t.body.endLine??this.lastLine??d;this.step(b,`${o} sona erdi \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor`)}}catch(b){if(b instanceof er)g=b.val;else throw b instanceof Za&&u&&this.step(this.lastLine??d,`${o} istisna nedeniyle sonland\u0131 \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor`),this.cleanupCurrentFrame(),b}return this.cleanupCurrentFrame(),g.k==="int"&&(g=this.coerceType(t.retType,g)),g}cleanupCurrentFrame(){let t=this.stack[this.stack.length-1];if(t){for(;t.scopes.length>0;){let i=t.scopes[t.scopes.length-1];this.runScopeDestructors(i),t.scopes.pop(),t.scopeIds.pop()}this.stack.pop()}}exprHasCall(t){return t?t.t==="call"||t.t==="new"?!0:t.t==="bin"?this.exprHasCall(t.l)||this.exprHasCall(t.r):t.t==="unary"||t.t==="incdec"?this.exprHasCall(t.e):t.t==="assign"?this.exprHasCall(t.value):t.t==="member"?this.exprHasCall(t.obj):!1:!1}execScopedStmt(t){if(t){if(t.t==="block"){this.execStmt(t);return}this.pushScope();try{this.execStmt(t)}finally{this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope()}}}execStmt(t){switch(t&&typeof t.line=="number"&&t.line>0&&(this.curStmtLine=t.line),t.t){case"block":{this.pushScope();try{for(let i of t.stmts)this.execStmt(i)}finally{this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope()}return}case"empty":return;case"vardecl":return this.execVarDecl(t);case"exprstmt":{let i=t.e,n=this.frame?.thisId!==null?this.heap[this.frame.thisId]:null;if(i.t==="call"&&(i.callee.t==="member"||i.callee.t==="id"&&(!!(this.funcs[i.callee.name]&&this.funcs[i.callee.name].body)||!!(n&&this.classes[n.typeName]?.methods[i.callee.name]?.body)))){let l=i.callee.t==="member"?`${this.exprStr(i.callee.obj)}.${i.callee.name}`:i.callee.name;this.step(t.line,`${l}(${i.args.map(r=>this.exprStr(r)).join(", ")}) \xE7a\u011Fr\u0131l\u0131yor \u2014 metoda giriliyor`),this.curStmtLine=t.line,this.evalExpr(i)}else this.evalExpr(i),this.step(t.line,this.describeExpr(i));return}case"if":return this.execIf(t);case"while":return this.execWhile(t);case"dowhile":return this.execDoWhile(t);case"for":return this.execFor(t);case"return":{t.e&&this.exprHasCall(t.e)&&(this.step(t.line,`return ${this.exprStr(t.e)} \u2014 d\xF6n\xFC\u015F ifadesindeki fonksiyon \xE7a\u011Fr\u0131l\u0131yor`),this.curStmtLine=t.line);let i=t.e?this.evalExpr(t.e):{k:"void"};throw this.step(t.line,t.e?`return ${this.valStr(i)} \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor`:"return \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor"),new er(i)}case"break":throw new $a;case"continue":throw new Qa;case"delete":{let i=this.evalExpr(t.e),n=this.rawObj(i);if(n){if(!n.onHeap)throw{line:t.line,message:"delete yaln\u0131zca new ile ayr\u0131lm\u0131\u015F (HEAP) belle\u011Fe uygulanabilir; bu de\u011Fi\u015Fken STACK'te."};!!t.arr!=!!n.isArr&&n.isBox,this.destroyObj(n,t.line,`delete ${this.exprStr(t.e)} (~${n.typeName} y\u0131k\u0131c\u0131)`)}this.step(t.line,`delete${t.arr?"[]":""} ${this.exprStr(t.e)} \u2014 ${n?.isArr?"dizi":n?.isBox?"de\u011Fer":"d\xFC\u011F\xFCm"} HEAP bellekten silindi`);return}case"cout":return this.execCout(t);case"throw":{let i=t.e?this.evalExpr(t.e):{k:"str",v:"istisna"};throw this.step(t.line,`throw ${t.e?this.exprStr(t.e):""} \u2014 istisna f\u0131rlat\u0131ld\u0131; \xE7a\u011Fr\u0131 zincirinde catch aran\u0131yor`),new Za(i,t.line)}case"try":{try{this.execStmt(t.body)}catch(i){if(!(i instanceof Za)||!t.catches.length)throw i;let n=t.catches[0];this.step(n.body.line||t.line,`catch \u2014 istisna yakaland\u0131: ${this.valStr(i.val)}`),this.pushScope();try{n.name&&this.declareVar(n.name,i.val),this.execStmt(n.body)}finally{this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope()}}return}default:return}}execVarDecl(t){let i=this.classes[t.varType];for(let n of t.decls){if(n.arr){let a=n.initList??[],l=n.arr.size?He(this.evalExpr(n.arr.size)):a.length;if(n.initList&&a.length>l)throw{line:t.line,message:`ba\u015Flat\u0131c\u0131 ${a.length} eleman i\xE7eriyor ama dizi ${l} elemanl\u0131`};if(i&&!n.isPointer){let u=this.makeObjArray(t.varType,l,!1,t.line);u.ownerScope=this.frame.scopes[this.frame.scopes.length-1],this.declareVar(n.name,{k:"obj",target:u.id}),this.step(t.line,`${n.name}[${l}] \u2014 STACK'te ${l} adet ${t.varType} nesnesi olu\u015Fturuldu (her biri i\xE7in kurucu \xE7al\u0131\u015Ft\u0131)`);continue}let r=this.newArrObj(t.varType,l,!!n.isPointer,!1);r.ownerScope=this.frame.scopes[this.frame.scopes.length-1],a.forEach((u,s)=>{let o=this.evalExpr(u);o=this.coerceType(t.varType,o,!!n.isPointer),r.fields[String(s)]=o}),this.declareVar(n.name,{k:"obj",target:r.id}),this.step(t.line,`${n.name}[${l}] dizisi olu\u015Fturuldu \u2014 STACK'te ${l} elemanl\u0131 ${n.isPointer?"i\u015Faret\xE7i":"de\u011Fer"} dizisi${a.length?" (ba\u015Flat\u0131c\u0131 listesiyle dolduruldu)":" (elemanlar 0/NULL)"}`);continue}if(n.isRef&&n.init){let a=this.aliasOf(n.init);this.frame.scopes[this.frame.scopes.length-1][n.name]=a,this.step(t.line,`${n.name} \u2014 '${this.exprStr(n.init)}' i\xE7in takma ad (referans) olu\u015Fturuldu; ikisi AYNI kutuyu payla\u015F\u0131r`);continue}if(n.init)if(n.init.t==="new"&&this.classes[n.init.typeName]){let a=n.init,l=this.newObj(a.typeName,!0,!0),r=this.classes[a.typeName],u=r?.methods[a.typeName],s=a.args.map(o=>this.evalExpr(o));if(this.declareVar(n.name,{k:"ptr",target:l.id}),u&&u.body?l.pending=!0:this.step(t.line,`${n.name} = new ${a.typeName}(...) \u2014 HEAP (\xF6bek) bellekte d\xFC\u011F\xFCm ayr\u0131ld\u0131; '${n.name}' i\u015Faret\xE7isi STACK'te bu d\xFC\u011F\xFCm\xFC g\xF6steriyor.`),u&&u.body)this.callFunc(u,s,l.id,a.typeName,`${n.name} = new ${a.typeName}(${a.args.map(o=>this.exprStr(o)).join(", ")})`,t.line);else if(s.length&&r){let o=r.fields.filter(d=>!d.isPointer);s.forEach((d,h)=>{o[h]&&(l.fields[o[h].name]=d)}),this.step(t.line,`${n.name} d\xFC\u011F\xFCm\xFCn\xFCn alanlar\u0131 dolduruldu`)}}else{let a=this.evalExpr(n.init);a=this.coerceType(t.varType,a,!!n.isPointer),this.declareVar(n.name,a),this.step(t.line,`${n.name} = ${this.valStr(a)} \u2014 de\u011Fi\u015Fken olu\u015Fturuldu`)}else if(!n.isPointer&&i){this.step(t.line,`${n.name} nesnesi olu\u015Fturuluyor (${t.varType}) \u2014 STACK'te. \u015Eimdi kurucu (constructor) \xE7al\u0131\u015Facak.`);let a=this.newObj(t.varType,!1,!1);a.ownerScope=this.frame.scopes[this.frame.scopes.length-1],this.declareVar(n.name,{k:"obj",target:a.id});let l=i.methods[t.varType],r=(n.ctorArgs||[]).map(u=>this.evalExpr(u));l&&l.body&&this.callFunc(l,r,a.id,t.varType,`${t.varType} ${n.name}`,t.line)}else if(n.isPointer)this.declareVar(n.name,Jn),this.step(t.line,`${t.varType}* ${n.name} = NULL \u2014 bo\u015F pointer olu\u015Fturuldu`);else if(t.varType==="string")this.declareVar(n.name,{k:"str",v:""}),this.step(t.line,`string ${n.name} = "" \u2014 bo\u015F yaz\u0131 olu\u015Fturuldu`);else if(n.ctorArgs&&n.ctorArgs.length&&!i){let a=this.coerceType(t.varType,this.evalExpr(n.ctorArgs[0]));this.declareVar(n.name,a),this.step(t.line,`${n.name} = ${this.valStr(a)} \u2014 de\u011Fi\u015Fken olu\u015Fturuldu`)}else this.declareVar(n.name,this.coerceType(t.varType,X(0))),this.step(t.line,`${t.varType} ${n.name} = 0 \u2014 de\u011Fi\u015Fken olu\u015Fturuldu`)}}execIf(t){let i=vi(this.evalExpr(t.cond));this.step(t.line,`if (${this.exprStr(t.cond)}) \u2192 ${i?"DO\u011ERU":"YANLI\u015E"}`),i?this.execScopedStmt(t.then):t.els&&this.execScopedStmt(t.els)}execWhile(t){for(;;){let i=vi(this.evalExpr(t.cond));if(this.step(t.line,`while (${this.exprStr(t.cond)}) \u2192 ${i?"DO\u011ERU, d\xF6ng\xFCye giriliyor":"YANLI\u015E, d\xF6ng\xFC bitti"}`),!i)break;try{this.execScopedStmt(t.body)}catch(n){if(n instanceof $a)break;if(n instanceof Qa)continue;throw n}}}execDoWhile(t){for(;;){try{this.execScopedStmt(t.body)}catch(n){if(n instanceof $a)break;if(!(n instanceof Qa))throw n}let i=vi(this.evalExpr(t.cond));if(this.step(t.line,`do...while (${this.exprStr(t.cond)}) \u2192 ${i?"DO\u011ERU, tekrar":"YANLI\u015E, bitti"}`),!i)break}}execFor(t){this.pushScope();let i=!1;try{for(t.init&&this.execStmt(t.init.t?t.init:{t:"empty"});;){if(!(t.cond?vi(this.evalExpr(t.cond)):!0)){this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope(),i=!0,this.step(t.line,`for ko\u015Fulu (${t.cond?this.exprStr(t.cond):""}) \u2192 YANLI\u015E, d\xF6ng\xFC bitti`);break}this.step(t.line,`for ko\u015Fulu (${t.cond?this.exprStr(t.cond):""}) \u2192 DO\u011ERU`);try{this.execScopedStmt(t.body)}catch(a){if(a instanceof $a)break;if(!(a instanceof Qa))throw a}t.update&&this.evalExpr(t.update)}}finally{i||(this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope())}}execCout(t){let i="";for(let n of t.parts)if(n.t==="endl")i+=`
`;else{let a=this.evalExpr(n);i+=this.coutStr(a)}this.output+=i,this.step(t.line,`cout \u2192 ekrana yazd\u0131r\u0131ld\u0131: "${i.replace(/\n/g,"\u21B5")}"`)}coutStr(t){return t.k==="void"?"":t.k==="str"?t.v:t.k==="ptr"?this.addrStr(t):t.k==="obj"?this.addrStr(t):t.k==="int"?t.c?String.fromCharCode(t.v):t.d?String(Number(t.v.toPrecision(6))):String(t.v):""}fieldDisplay(t){return t.k==="int"?t.c?`'${String.fromCharCode(t.v)}'`:t.d?String(Number(t.v.toPrecision(6))):String(t.v):t.k==="str"?'"'+t.v+'"':String(He(t))}typeOfVal(t){if(t.k==="alias")return this.typeOfVal(this.aliasGet(t));if(t.k==="str")return"string";if(t.k==="int")return t.c?"char":t.d?"double":"int";if(t.k==="ptr"){let i=t.target!==null?this.heap[t.target]:void 0;return(i?i.typeName.replace(/\[.*$/,""):"void")+"*"}if(t.k==="obj"){let i=this.heap[t.target];return i?(i.isArr,i.typeName):"nesne"}return""}varDisplay(t){if(t.k==="alias")return this.varDisplay(this.aliasGet(t));if(t.k==="str")return'"'+t.v+'"';if(t.k==="int")return t.c?`'${String.fromCharCode(t.v)}' (${t.v})`:this.fieldDisplay(t);if(t.k==="ptr")return t.target===null?"NULL":this.addrStr(t);if(t.k==="obj"){let i=this.heap[t.target];if(!i)return"(yok)";if(i.isArr){let n=Object.keys(i.fields);return"{ "+n.slice(0,8).map(a=>this.valStrField(i.fields[a])).join(", ")+(n.length>8?", \u2026":"")+" }"}return i.typeName+" @"+i.address}return""}valStrField(t){return t.k==="ptr"?t.target===null?"NULL":"ptr":t.k==="int"?this.fieldDisplay(t):""}valStr(t){return t.k==="alias"?this.valStr(this.aliasGet(t)):t.k==="int"?t.c?`'${String.fromCharCode(t.v)}'`:this.fieldDisplay(t):t.k==="ptr"?t.target===null?"NULL":this.addrStr(t):t.k==="obj"?"nesne":t.k==="str"?'"'+t.v+'"':""}exprStr(t){if(!t)return"";switch(t.t){case"num":return t.c?`'${String.fromCharCode(t.v)}'`:String(t.v);case"str":return'"'+t.v+'"';case"null":return"NULL";case"this":return"this";case"id":return t.name;case"member":return this.exprStr(t.obj)+(t.arrow?"->":".")+t.name;case"bin":return this.exprStr(t.l)+" "+t.op+" "+this.exprStr(t.r);case"unary":return t.op+this.exprStr(t.e);case"incdec":return t.prefix?t.op+this.exprStr(t.e):this.exprStr(t.e)+t.op;case"assign":return this.exprStr(t.target)+" "+t.op+" "+this.exprStr(t.value);case"cond":return this.exprStr(t.c)+" ? "+this.exprStr(t.a)+" : "+this.exprStr(t.b);case"cast":return"("+t.type+")"+this.exprStr(t.e);case"new":return"new "+t.typeName+"("+t.args.map(i=>this.exprStr(i)).join(", ")+")";case"newarr":return"new "+t.typeName+"["+this.exprStr(t.size)+"]";case"index":return this.exprStr(t.obj)+"["+this.exprStr(t.idx)+"]";case"call":return this.exprStr(t.callee)+"("+t.args.map(i=>this.exprStr(i)).join(", ")+")";default:return""}}describeExpr(t){if(t.t==="assign"){let i=this.exprStr(t.target);return t.value.t==="new"?`${i} = new ${t.value.typeName}(...) \u2014 yeni d\xFC\u011F\xFCm olu\u015Fturulup ${i} ona ba\u011Fland\u0131`:t.value.t==="member"?`${i} = ${this.exprStr(t.value)} \u2014 pointer ta\u015F\u0131nd\u0131 (bir sonraki d\xFC\u011F\xFCme ge\xE7ildi)`:`${i} ${t.op} ${this.exprStr(t.value)}`}return t.t==="incdec"?`${this.exprStr(t.e)}${t.op} \u2014 say\u0131 g\xFCncellendi`:t.t==="call"?t.callee.t==="member"?`${this.exprStr(t.callee.obj)}.${t.callee.name}(${t.args.map(i=>this.exprStr(i)).join(", ")}) \u2014 fonksiyon \xE7a\u011Fr\u0131ld\u0131`:this.exprStr(t)+" \xE7a\u011Fr\u0131ld\u0131":this.exprStr(t)}markPendingDeletions(){for(let t=0;t<this.steps.length-1;t++){let i=this.steps[t],n=this.steps[t+1],a=new Set(n.nodes.map(r=>r.id)),l=new Map(n.edges.map(r=>[r.id,r]));for(let r of i.nodes)a.has(r.id)||(r.willBeDeleted=!0,r.deleteReason=r.memRegion==="heap"?"Sonraki ad\u0131mda delete ile HEAP bellekten silinecek":"Sonraki ad\u0131mda kapsam\u0131 (scope) bitti\u011Fi i\xE7in STACK'ten silinecek");for(let r of i.edges){let u=l.get(r.id);(!u||u.targetId!==r.targetId||u.sourceId!==r.sourceId)&&(r.willBeDeleted=!0,r.deleteReason=u?"Sonraki ad\u0131mda bu ok kopup yeni hedefe y\xF6nlenecek":"Sonraki ad\u0131mda bu ba\u011Flant\u0131 oku silinecek (ekrandan kalkacak)")}}}run(){let t=this.funcs.main;if(!t||!t.body)return{steps:[],error:{line:0,message:"main() fonksiyonu bulunamad\u0131. \xC7al\u0131\u015Ft\u0131rmak i\xE7in bir main() yaz\u0131n."},ok:!1};this.stack.push({thisId:null,className:null,scopes:[{}],scopeIds:[++this.scopeCounter],funcLabel:"main()",hasOwnStepAtEnd:!1});try{for(let i of this.globalDecls){if(i.arr){let a=i.initList??[],l=i.arr.size?He(this.evalExpr(i.arr.size)):a.length,r=this.newArrObj(i.type,l,i.isPointer,!1);a.forEach((u,s)=>{r.fields[String(s)]=this.coerceType(i.type,this.evalExpr(u),i.isPointer)}),this.globalScope[i.name]={k:"obj",target:r.id};continue}let n=i.init?this.coerceType(i.type,this.evalExpr(i.init),i.isPointer):i.isPointer?Jn:this.coerceType(i.type,X(0));this.globalScope[i.name]=n}for(this.step(t.body.line||1,"Program ba\u015Flad\u0131: main() \xE7al\u0131\u015F\u0131yor"),this.execStmt(t.body);this.stack.length>0;)this.cleanupCurrentFrame();return this.step(this.lastLine||t.body.line||1,"Program sona erdi."),this.markPendingDeletions(),{steps:this.steps,error:null,ok:!0}}catch(i){if(i instanceof er){for(;this.stack.length>0;)this.cleanupCurrentFrame();return this.step(this.lastLine||1,"Program sona erdi."),this.markPendingDeletions(),{steps:this.steps,error:null,ok:!0}}i instanceof Za&&(i={line:i.line,message:`Yakalanmayan istisna: ${this.valStr(i.val)} \u2014 try/catch ile yakalay\u0131n.`});let n=i?.line??0,a=i?.message??String(i);return this.markPendingDeletions(),{steps:this.steps,error:{line:n,message:a},ok:!1}}}};function $g(e){let t=Zg(e);if(t.length)return{steps:[],error:{line:t[0].line,message:t[0].message},ok:!1,issues:t};try{let i=eb(e),n=new Uc(i),{classes:a,funcs:l,globals:r}=n.parseProgram();return new Hc(a,l,r).run()}catch(i){return{steps:[],error:{line:i?.line??0,message:i?.message??String(i)},ok:!1}}}function Bu(e){return/\bmain\s*\(/.test(e)&&/\{/.test(e)}tr();var re=Ve(dt());function Vc({current:e,stepIdx:t,total:i,finished:n,prev:a,next:l}){let r=e?.vars??[],u=(e?.nodes??[]).filter(b=>b?.willBeDeleted),s=(e?.edges??[]).filter(b=>b?.willBeDeleted),o=e?.callStack&&e.callStack.length>0?e.callStack[e.callStack.length-1]:null,d=o&&o.line!==e?.line,h=e?.callStack?.length??0,p=a?.callStack?.length??0,g=null;if(e&&a&&p>h){let b=a.callStack[h],w=l?l.line!==e.line?` Sonraki ad\u0131mda sat\u0131r ${l.line} \xE7al\u0131\u015Facak.`:"":" Program sona erecek.";g=e.line===b.line?{kind:"done",text:`\u2713 ${b.targetFunc.replace(/ \(.*\)$/,"")} bitti, \xE7\u0131k\u0131\u015F yap\u0131ld\u0131. Sat\u0131r ${e.line} tamamland\u0131.${w}`}:{kind:"done",text:`\u21A9 ${b.targetFunc.replace(/ \(.*\)$/,"")} bitti, \xE7\u0131k\u0131\u015F yap\u0131ld\u0131. ${b.fromFunc} i\xE7inde sat\u0131r ${b.line} tamamland\u0131; \u015Fimdi sat\u0131r ${e.line}.${w}`}}else e&&o&&/fonksiyondan çıkılıyor/.test(e.description)&&(g={kind:"exit",text:`\u23CE ${o.targetFunc} \xE7\u0131k\u0131\u015F yap\u0131yor \u2014 kontrol ${o.fromFunc} i\xE7inde sat\u0131r ${o.line}'a d\xF6necek.`});return(0,re.jsxs)("div",{className:"h-full flex flex-col bg-[#0d1117] border-l border-slate-800 text-slate-200 overflow-hidden",children:[(0,re.jsxs)("div",{className:"px-3 py-2 border-b border-slate-800 flex items-center justify-between",children:[(0,re.jsx)("span",{className:"text-sm font-semibold text-cyan-300",children:"\xC7al\u0131\u015Fma Paneli"}),(0,re.jsx)("span",{className:"text-[11px] font-mono text-slate-400",children:n?"Bitti":`Ad\u0131m ${t+1} / ${i}`})]}),g&&(0,re.jsx)("div",{className:`px-3 py-1.5 text-[12px] font-mono border-b ${g.kind==="done"?"bg-emerald-950/40 border-emerald-800/50 text-emerald-300":"bg-amber-950/40 border-amber-800/50 text-amber-300"}`,children:g.text}),(0,re.jsxs)("div",{className:"flex-1 overflow-y-auto",children:[(0,re.jsxs)("section",{className:"px-3 py-2.5 border-b border-slate-800",children:[(0,re.jsxs)("div",{className:"flex items-start gap-2",children:[(0,re.jsxs)("span",{className:"text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded flex-shrink-0",children:["Sat\u0131r ",e?.line??"-"]}),(0,re.jsx)("p",{className:"text-[13px] leading-snug text-slate-100",children:e?.description??"Program hen\xFCz ba\u015Flamad\u0131."})]}),d&&o&&(0,re.jsxs)("div",{className:"mt-2 text-[11px] font-mono",children:[(0,re.jsxs)("span",{className:"inline-block text-amber-300 bg-amber-500/15 border border-amber-500/30 px-1.5 py-0.5 rounded",children:["\u21AA Buraya gelme sebebi: Sat\u0131r ",o.line]}),(0,re.jsxs)("div",{className:"text-slate-400 mt-1",children:[o.fromFunc," \u2192 ",(0,re.jsx)("span",{className:"text-cyan-300",children:o.targetFunc}),o.reason?` \u2022 ${o.reason}`:""]})]}),e?.counter&&(0,re.jsx)("p",{className:"text-[11px] text-amber-300 font-mono mt-2",children:e.counter}),(u.length>0||s.length>0)&&(0,re.jsxs)("div",{className:"mt-2 text-[11px] font-mono rounded border border-rose-900/60 bg-rose-950/30 p-2",children:[(0,re.jsx)("div",{className:"text-rose-300 font-semibold mb-1",children:"\u{1F5D1} Sonraki ad\u0131mda silinecek"}),u.length>0&&(0,re.jsxs)("div",{className:"text-rose-200",children:["Varl\u0131klar: ",u.map(b=>b.name).join(", ")]}),s.length>0&&(0,re.jsxs)("div",{className:"text-rose-200",children:["Oklar: ",s.map(b=>b.sourceField?`${b.sourceField} oku`:"ok").join(", ")]})]})]}),(0,re.jsxs)("section",{className:"px-3 py-2.5 border-b border-slate-800",children:[(0,re.jsx)("h3",{className:"text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5",children:"\xC7\u0131kt\u0131 (cout)"}),(0,re.jsx)("pre",{className:"min-h-[2.5rem] max-h-40 overflow-auto rounded bg-black/40 border border-slate-800 p-2 text-[12px] font-mono text-emerald-300 whitespace-pre-wrap break-all",children:e?.output?e.output:(0,re.jsx)("span",{className:"text-slate-600",children:"\u2014 hen\xFCz \xE7\u0131kt\u0131 yok \u2014"})})]}),(0,re.jsxs)("section",{className:"px-3 py-2.5",children:[(0,re.jsx)("h3",{className:"text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5",children:"De\u011Fi\u015Fkenler"}),r.length===0?(0,re.jsx)("p",{className:"text-[12px] text-slate-600",children:"Bu ad\u0131mda kapsamda de\u011Fi\u015Fken yok."}):(0,re.jsxs)("table",{className:"w-full text-[12px] font-mono",children:[(0,re.jsx)("thead",{children:(0,re.jsxs)("tr",{className:"text-slate-500 text-left",children:[(0,re.jsx)("th",{className:"font-normal pb-1",children:"Ad"}),(0,re.jsx)("th",{className:"font-normal pb-1",children:"T\xFCr"}),(0,re.jsx)("th",{className:"font-normal pb-1",children:"De\u011Fer"})]})}),(0,re.jsx)("tbody",{children:r.map((b,w)=>(0,re.jsxs)("tr",{className:"border-t border-slate-800/70 align-top",children:[(0,re.jsxs)("td",{className:"py-1 pr-2 text-cyan-300",children:[b.name,(0,re.jsx)("div",{className:"text-[10px] text-slate-600",children:b.fn})]}),(0,re.jsx)("td",{className:"py-1 pr-2 text-slate-400",children:b.type}),(0,re.jsx)("td",{className:"py-1 text-slate-100 break-all",children:b.value})]},`${b.fn}-${b.name}-${w}`))})]})]})]})]})}var ju=Ve(zi());function Fn(e,t){return function(n){let[a,l]=ju.default.useState(null);return ju.default.useEffect(()=>{let r=!0;return e().then(u=>{r&&l(()=>u.default)}),()=>{r=!1}},[]),a?ju.default.createElement(a,n):t&&t.loading?t.loading():null}}var H=Ve(dt()),kb=Fn(()=>Promise.resolve().then(()=>(Ak(),zk)),{ssr:!1,loading:()=>(0,H.jsx)("div",{className:"flex-1 bg-[#0a0f1a]"})}),yb=Fn(()=>Promise.resolve().then(()=>(Lk(),wk)),{ssr:!1,loading:()=>(0,H.jsx)("div",{className:"w-80 bg-[#0d1117]"})}),$k=Fn(()=>Promise.resolve().then(()=>(Kk(),Hk)),{ssr:!1,loading:()=>null}),hb=Fn(()=>Promise.resolve().then(()=>(qk(),Vk)),{ssr:!1,loading:()=>null}),bb=Fn(()=>Promise.resolve().then(()=>(Zk(),Xk)),{ssr:!1,loading:()=>null}),Qk=`// Pointer \xF6rne\u011Fi
int x = 42;
int *p = &x;`,Jk=[{label:"Yava\u015F",ms:1300},{label:"Normal",ms:650},{label:"H\u0131zl\u0131",ms:280}],Si=0;function Jc(){let[e,t]=(0,le.useState)(Qk),[i,n]=(0,le.useState)([]),[a,l]=(0,le.useState)([]),[r,u]=(0,le.useState)([]),[s,o]=(0,le.useState)(null),[d,h]=(0,le.useState)(!0),[,p]=(0,le.useState)("code"),g=(0,le.useRef)(!1),[b,w]=(0,le.useState)(!1),[R,m]=(0,le.useState)([]),[c,k]=(0,le.useState)(0),[y,E]=(0,le.useState)(!1),[D,z]=(0,le.useState)(null),[L,x]=(0,le.useState)(1),[N,Y]=(0,le.useState)(0),[B,K]=(0,le.useState)(320),W=(0,le.useRef)(!1),oe=(0,le.useCallback)(Q=>{Q.preventDefault(),W.current=!0,document.body.style.cursor="col-resize",document.body.style.userSelect="none";let me=Lt=>{W.current&&K(Math.min(760,Math.max(240,Lt.clientX)))},wt=()=>{W.current=!1,document.body.style.cursor="",document.body.style.userSelect="",window.removeEventListener("mousemove",me),window.removeEventListener("mouseup",wt)};window.addEventListener("mousemove",me),window.addEventListener("mouseup",wt)},[]),ye=(0,le.useCallback)(Q=>{if(!g.current){if(g.current=!0,t(Q),p("code"),Bu(Q))n([]),l([]),u([]);else{let me=Xg(Q);n(me?.nodes??[]),l(me?.edges??[]),u(me?.errors??[])}Y(me=>me+1),setTimeout(()=>{g.current=!1},50)}},[]),we=Q=>btoa(unescape(encodeURIComponent(Q))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Ie=Q=>{let me=Q.replace(/-/g,"+").replace(/_/g,"/");for(;me.length%4;)me+="=";return decodeURIComponent(escape(atob(me)))},[$e,Ce]=(0,le.useState)(""),Mt=(0,le.useCallback)(()=>{let Q=`${window.location.origin}${window.location.pathname}#code=${we(e)}`,me=()=>{Ce("Ba\u011Flant\u0131 kopyaland\u0131"),setTimeout(()=>Ce(""),2500)};navigator?.clipboard?.writeText?navigator.clipboard.writeText(Q).then(me,()=>{window.prompt("Ba\u011Flant\u0131y\u0131 kopyalay\u0131n:",Q)}):window.prompt("Ba\u011Flant\u0131y\u0131 kopyalay\u0131n:",Q)},[e]);(0,le.useEffect)(()=>{let Q=Qk;try{let me=window.location.hash;me.startsWith("#code=")&&(Q=Ie(me.slice(6)))}catch{}ye(Q)},[ye]);let U=(0,le.useCallback)(Q=>{b||(z(null),ye(Q))},[ye,b]),T=(0,le.useCallback)(()=>{if(!Bu(e)){z({line:0,message:"Ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131rmak i\xE7in main() fonksiyonu olan tam bir program gerekir (s\u0131n\u0131f/struct + d\xF6ng\xFCler). Basit pointer \xF6rnekleri otomatik \xE7izilir."});return}let Q=$g(e);if(!Q.steps||Q.steps.length===0){z(Q.error??{line:0,message:"\xC7al\u0131\u015Ft\u0131r\u0131lamad\u0131."});return}m(Q.steps),k(0),z(Q.error??null),w(!0),E(!1),Y(me=>me+1)},[e]),C=(0,le.useCallback)(()=>{w(!1),E(!1),m([]),k(0),z(null),ye(e)},[e,ye]),_=(0,le.useCallback)(Q=>{k(me=>{let wt=R.length-1,Lt=Math.max(0,Math.min(wt,Q));return Lt===wt&&E(!1),Lt})},[R.length]),I=(0,le.useCallback)(()=>_(c+1),[_,c]),he=(0,le.useCallback)(()=>{E(!1),_(c-1)},[_,c]);(0,le.useEffect)(()=>{if(!y||!b)return;if(c>=R.length-1){E(!1);return}let Q=setTimeout(()=>k(me=>Math.min(R.length-1,me+1)),Jk[L].ms);return()=>clearTimeout(Q)},[y,b,c,R.length,L]);let Z=(0,le.useCallback)((Q,me,wt)=>{b||n(Lt=>(Lt??[]).map(Di=>Di?.id===Q?{...Di??{},position:{x:me,y:wt}}:Di))},[b]),Re=(0,le.useCallback)(()=>{if(b)return;Si++;let Q=`var${Si}`,me={id:`node_${Q}`,name:Q,type:"variable",dataType:"int",value:"0",address:"0x"+(8192+Si*4).toString(16).toUpperCase(),pointsTo:null,position:{x:100+Si%3*220,y:100+Math.floor(Si/3)*160}};p("canvas"),n(wt=>{let Di=[...wt??[],me].filter((Zu,ar,Wa)=>Wa.findIndex($u=>$u?.id===Zu?.id)===ar);return g.current||(g.current=!0,t(Yc(Di,a)),setTimeout(()=>{g.current=!1},50)),Di})},[a,b]),ve=(0,le.useCallback)(()=>{if(b)return;Si++;let Q=`ptr${Si}`,me={id:`node_${Q}`,name:`*${Q}`,type:"pointer",dataType:"int*",value:"NULL",address:"0x"+(12288+Si*4).toString(16).toUpperCase(),pointsTo:null,position:{x:100+Si%3*220,y:100+Math.floor(Si/3)*160}};n(wt=>{let Lt=[...wt??[],me];return g.current||(g.current=!0,t(Yc(Lt,a)),setTimeout(()=>{g.current=!1},50)),Lt}),p("canvas")},[a,b]),it=(0,le.useCallback)(()=>{b&&C(),n([]),l([]),t(""),u([]),z(null)},[b,C]),Tn=(0,le.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"in"}}))},[]),ie=(0,le.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"out"}}))},[]),bt=(0,le.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"reset"}}))},[]),Nn=(0,le.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"fit"}}))},[]),qt=(0,le.useCallback)(Q=>{b&&C(),z(null),ye(Q)},[ye,b,C]),ft=b&&R[c]?R[c]:null,$i=ft?ft.nodes:i,ni=ft?ft.edges:a,oi=Bu(e);return(0,H.jsxs)("div",{className:"flex flex-col h-screen bg-[#0a0f1a] text-slate-200 overflow-hidden",children:[(0,H.jsxs)("header",{className:"flex items-center justify-between px-4 py-2 bg-[#0d1117] border-b border-slate-800",children:[(0,H.jsxs)("div",{className:"flex items-center gap-3",children:[(0,H.jsx)("div",{className:"w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center",children:(0,H.jsx)("span",{className:"text-white text-lg font-bold",children:"\u2192"})}),(0,H.jsxs)("div",{children:[(0,H.jsxs)("h1",{className:"text-base font-display font-bold text-white tracking-tight flex items-center gap-2",children:["Pointer G\xF6rselle\u015Ftirici",(0,H.jsxs)("span",{className:"text-[10px] font-mono font-normal text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 rounded px-1.5 py-0.5 cursor-help",title:Gg.slice(0,2).map(Q=>`v${Q.v} (${Q.d})
`+Q.notes.map(me=>"\u2022 "+me).join(`
`)).join(`

`),children:["v",Bc]})]}),(0,H.jsx)("p",{className:"text-[10px] text-slate-500",children:"\u0130nteraktif C/C++ Pointer \xD6\u011Frenme Arac\u0131"})]})]}),(0,H.jsxs)("div",{className:"flex items-center gap-2",children:[(0,H.jsxs)("span",{className:"text-[10px] font-mono text-slate-600",children:[($i??[]).length," d\xFC\u011F\xFCm \u2022 ",(ni??[]).length," ba\u011Flant\u0131"]}),(0,H.jsxs)("span",{className:"text-[10px] font-mono text-slate-600",children:["\u2022 v",Bc," \xB7 ",qg]})]})]}),(0,H.jsx)(bb,{onAddVariable:Re,onAddPointer:ve,onClear:it,onZoomIn:Tn,onZoomOut:ie,onReset:bt,onFit:Nn}),(0,H.jsx)("div",{className:"flex items-center gap-2 px-4 py-1.5 bg-[#0d1117] border-b border-slate-800 flex-wrap",children:b?(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("button",{onClick:C,className:"flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md bg-rose-600 hover:bg-rose-500 text-white transition-colors",title:"\xC7al\u0131\u015Fmay\u0131 durdur ve d\xFCzenlemeye d\xF6n",children:[(0,H.jsx)(Wg,{className:"w-3.5 h-3.5"})," Durdur"]}),(0,H.jsx)("div",{className:"h-5 w-px bg-slate-700"}),(0,H.jsx)("button",{onClick:()=>{E(!1),_(0)},className:"p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300",title:"Ba\u015Fa d\xF6n",children:(0,H.jsx)(Yu,{className:"w-3.5 h-3.5"})}),(0,H.jsx)("button",{onClick:he,disabled:c===0,className:"p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40",title:"\xD6nceki ad\u0131m",children:(0,H.jsx)(Jg,{className:"w-3.5 h-3.5"})}),y?(0,H.jsx)("button",{onClick:()=>E(!1),className:"p-1.5 rounded-md bg-amber-600 hover:bg-amber-500 text-white",title:"Duraklat",children:(0,H.jsx)(Qg,{className:"w-3.5 h-3.5"})}):(0,H.jsx)("button",{onClick:()=>{c>=R.length-1&&_(0),E(!0)},className:"p-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white",title:"Oynat",children:(0,H.jsx)(Ja,{className:"w-3.5 h-3.5"})}),(0,H.jsx)("button",{onClick:I,disabled:c>=R.length-1,className:"p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40",title:"Sonraki ad\u0131m",children:(0,H.jsx)(Fg,{className:"w-3.5 h-3.5"})}),(0,H.jsxs)("span",{className:"text-[11px] font-mono text-slate-400 ml-1",children:["Ad\u0131m ",c+1," / ",R.length]}),(0,H.jsx)("div",{className:"h-5 w-px bg-slate-700"}),(0,H.jsx)("span",{className:"text-[10px] text-slate-500",children:"H\u0131z:"}),Jk.map((Q,me)=>(0,H.jsx)("button",{onClick:()=>x(me),className:`px-1.5 py-0.5 text-[10px] rounded ${L===me?"bg-cyan-600 text-white":"bg-slate-800 text-slate-400 hover:bg-slate-700"}`,children:Q.label},me))]}):(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("button",{onClick:T,className:`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${oi?"bg-emerald-600 hover:bg-emerald-500 text-white":"bg-slate-800 text-slate-400 hover:bg-slate-700"}`,title:oi?"Kodu ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131r":"main() i\xE7eren tam bir program gerekir",children:[(0,H.jsx)(Ja,{className:"w-3.5 h-3.5"})," Kodu Ad\u0131m Ad\u0131m \xC7al\u0131\u015Ft\u0131r"]}),(0,H.jsx)("span",{className:"text-[11px] text-slate-500",children:oi?"Ger\xE7ek d\xF6ng\xFCl\xFC kodu (while / for / do-while) \xE7al\u0131\u015Ft\u0131r\u0131p ad\u0131m ad\u0131m izleyin.":"Basit pointer \xF6rnekleri otomatik \xE7izilir \u2014 \xE7al\u0131\u015Ft\u0131rmak i\xE7in main() yaz\u0131n."}),(0,H.jsxs)("button",{onClick:Mt,className:"ml-auto flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300",title:"Bu kodu i\xE7eren ba\u011Flant\u0131y\u0131 kopyala",children:[(0,H.jsx)(ek,{className:"w-3.5 h-3.5"})," Ba\u011Flant\u0131"]}),$e&&(0,H.jsx)("span",{className:"text-[11px] text-emerald-400",children:$e})]})}),D&&(0,H.jsxs)("div",{className:"flex items-start gap-2 px-4 py-1.5 bg-rose-950/40 border-b border-rose-900 text-xs text-rose-300",children:[(0,H.jsx)(Uu,{className:"w-3.5 h-3.5 mt-0.5 flex-shrink-0"}),(0,H.jsxs)("span",{children:[D.line?`Sat\u0131r ${D.line}: `:"",D.message]})]}),(0,H.jsxs)("div",{className:"flex flex-1 overflow-hidden relative",children:[(0,H.jsx)("div",{className:"flex-shrink-0",style:{width:B},children:(0,H.jsx)(yb,{code:e,onCodeChange:U,errors:r,highlightLine:ft?ft.line:void 0,callerLines:ft?.callerLines,callStack:ft?.callStack,closing:!!ft&&/fonksiyondan çıkılıyor/.test(ft.description),readOnly:b})}),(0,H.jsx)("div",{onMouseDown:oe,className:"group relative w-2 flex-shrink-0 cursor-col-resize bg-slate-800 hover:bg-cyan-600 active:bg-cyan-500 transition-colors flex items-center justify-center",title:"Kod panelini geni\u015Fletmek/daraltmak i\xE7in s\xFCr\xFCkleyin",children:(0,H.jsx)("div",{className:"h-8 w-0.5 rounded bg-slate-600 group-hover:bg-white/80"})}),(0,H.jsxs)("div",{className:"flex-1 relative",children:[(0,H.jsx)(kb,{nodes:$i,edges:ni,onNodeMove:Z,onHover:o,hoveredInfo:s,resetSignal:N}),oi&&!b&&(0,H.jsx)("div",{className:"absolute inset-0 flex items-center justify-center pointer-events-none px-4",children:(0,H.jsxs)("div",{className:"bg-[#0d1117]/92 border border-emerald-800/60 rounded-xl px-6 py-5 text-center max-w-sm shadow-xl",children:[(0,H.jsx)("p",{className:"text-emerald-400 text-3xl mb-2",children:"\u25B6"}),(0,H.jsx)("p",{className:"text-slate-100 text-sm font-semibold mb-1.5",children:"Bu kod \xE7al\u0131\u015Ft\u0131r\u0131labilir bir programd\u0131r"}),(0,H.jsxs)("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Yukar\u0131daki ye\u015Fil ",(0,H.jsx)("span",{className:"text-emerald-400 font-semibold",children:"\u201CKodu Ad\u0131m Ad\u0131m \xC7al\u0131\u015Ft\u0131r\u201D"})," butonuna bas\u0131n. D\xFC\u011F\xFCmlerin olu\u015Fmas\u0131, pointer hareketleri ve her d\xFC\u011F\xFCm\xFCn HEAP / STACK b\xF6lgesi ad\u0131m ad\u0131m canland\u0131r\u0131lacak."]})]})}),(0,H.jsx)(hb,{hoverInfo:s,nodes:$i,edges:ni})]}),b?(0,H.jsx)("div",{className:"flex-shrink-0 w-80 lg:w-96",children:(0,H.jsx)(Vc,{current:ft,stepIdx:c,total:R.length,finished:c>=R.length-1,prev:R[c-1]??null,next:R[c+1]??null})}):(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)("div",{className:`flex-shrink-0 transition-all duration-300 ${d?"w-72 lg:w-80":"w-0"}`,children:(0,H.jsx)($k,{isOpen:d,onToggle:()=>h(Q=>!Q),onLoadExample:qt})}),!d&&(0,H.jsx)($k,{isOpen:!1,onToggle:()=>h(!0),onLoadExample:qt})]})]})]})}var Wk=Ve(dt());(0,Fk.createRoot)(document.getElementById("root")).render((0,Wk.jsx)(Jc,{}));})();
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
