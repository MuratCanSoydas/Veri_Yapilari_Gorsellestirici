"use strict";(()=>{var nk=Object.create;var Fs=Object.defineProperty;var ak=Object.getOwnPropertyDescriptor;var lk=Object.getOwnPropertyNames;var rk=Object.getPrototypeOf,sk=Object.prototype.hasOwnProperty;var $t=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(n){throw i=[n],n}};var ci=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}},tl=(e,t)=>{for(var i in t)Fs(e,i,{get:t[i],enumerable:!0})},uk=(e,t,i,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of lk(t))!sk.call(e,a)&&a!==i&&Fs(e,a,{get:()=>t[a],enumerable:!(n=ak(t,a))||n.enumerable});return e};var Ze=(e,t,i)=>(i=e!=null?nk(rk(e)):{},uk(t||!e||!e.__esModule?Fs(i,"default",{value:e,enumerable:!0}):i,e));var dd=ci(qe=>{"use strict";function eu(e,t){var i=e.length;e.push(t);e:for(;0<i;){var n=i-1>>>1,a=e[n];if(0<or(a,t))e[n]=t,e[i]=a,i=n;else break e}}function di(e){return e.length===0?null:e[0]}function dr(e){if(e.length===0)return null;var t=e[0],i=e.pop();if(i!==t){e[0]=i;e:for(var n=0,a=e.length,l=a>>>1;n<l;){var r=2*(n+1)-1,s=e[r],u=r+1,o=e[u];if(0>or(s,i))u<a&&0>or(o,s)?(e[n]=o,e[u]=i,n=u):(e[n]=s,e[r]=i,n=r);else if(u<a&&0>or(o,i))e[n]=o,e[u]=i,n=u;else break e}}return t}function or(e,t){var i=e.sortIndex-t.sortIndex;return i!==0?i:e.id-t.id}qe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(id=performance,qe.unstable_now=function(){return id.now()}):(Ws=Date,nd=Ws.now(),qe.unstable_now=function(){return Ws.now()-nd});var id,Ws,nd,Si=[],$i=[],ok=1,Qt=null,ht=3,tu=!1,il=!1,nl=!1,iu=!1,rd=typeof setTimeout=="function"?setTimeout:null,sd=typeof clearTimeout=="function"?clearTimeout:null,ad=typeof setImmediate<"u"?setImmediate:null;function cr(e){for(var t=di($i);t!==null;){if(t.callback===null)dr($i);else if(t.startTime<=e)dr($i),t.sortIndex=t.expirationTime,eu(Si,t);else break;t=di($i)}}function nu(e){if(nl=!1,cr(e),!il)if(di(Si)!==null)il=!0,na||(na=!0,ia());else{var t=di($i);t!==null&&au(nu,t.startTime-e)}}var na=!1,al=-1,ud=5,od=-1;function cd(){return iu?!0:!(qe.unstable_now()-od<ud)}function Is(){if(iu=!1,na){var e=qe.unstable_now();od=e;var t=!0;try{e:{il=!1,nl&&(nl=!1,sd(al),al=-1),tu=!0;var i=ht;try{t:{for(cr(e),Qt=di(Si);Qt!==null&&!(Qt.expirationTime>e&&cd());){var n=Qt.callback;if(typeof n=="function"){Qt.callback=null,ht=Qt.priorityLevel;var a=n(Qt.expirationTime<=e);if(e=qe.unstable_now(),typeof a=="function"){Qt.callback=a,cr(e),t=!0;break t}Qt===di(Si)&&dr(Si),cr(e)}else dr(Si);Qt=di(Si)}if(Qt!==null)t=!0;else{var l=di($i);l!==null&&au(nu,l.startTime-e),t=!1}}break e}finally{Qt=null,ht=i,tu=!1}t=void 0}}finally{t?ia():na=!1}}}var ia;typeof ad=="function"?ia=function(){ad(Is)}:typeof MessageChannel<"u"?(Ps=new MessageChannel,ld=Ps.port2,Ps.port1.onmessage=Is,ia=function(){ld.postMessage(null)}):ia=function(){rd(Is,0)};var Ps,ld;function au(e,t){al=rd(function(){e(qe.unstable_now())},t)}qe.unstable_IdlePriority=5;qe.unstable_ImmediatePriority=1;qe.unstable_LowPriority=4;qe.unstable_NormalPriority=3;qe.unstable_Profiling=null;qe.unstable_UserBlockingPriority=2;qe.unstable_cancelCallback=function(e){e.callback=null};qe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ud=0<e?Math.floor(1e3/e):5};qe.unstable_getCurrentPriorityLevel=function(){return ht};qe.unstable_next=function(e){switch(ht){case 1:case 2:case 3:var t=3;break;default:t=ht}var i=ht;ht=t;try{return e()}finally{ht=i}};qe.unstable_requestPaint=function(){iu=!0};qe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var i=ht;ht=e;try{return t()}finally{ht=i}};qe.unstable_scheduleCallback=function(e,t,i){var n=qe.unstable_now();switch(typeof i=="object"&&i!==null?(i=i.delay,i=typeof i=="number"&&0<i?n+i:n):i=n,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=i+a,e={id:ok++,callback:t,priorityLevel:e,startTime:i,expirationTime:a,sortIndex:-1},i>n?(e.sortIndex=i,eu($i,e),di(Si)===null&&e===di($i)&&(nl?(sd(al),al=-1):nl=!0,au(nu,i-n))):(e.sortIndex=a,eu(Si,e),il||tu||(il=!0,na||(na=!0,ia()))),e};qe.unstable_shouldYield=cd;qe.unstable_wrapCallback=function(e){var t=ht;return function(){var i=ht;ht=t;try{return e.apply(this,arguments)}finally{ht=i}}}});var md=ci((Nb,fd)=>{"use strict";fd.exports=dd()});var Ed=ci(ae=>{"use strict";var su=Symbol.for("react.transitional.element"),ck=Symbol.for("react.portal"),dk=Symbol.for("react.fragment"),fk=Symbol.for("react.strict_mode"),mk=Symbol.for("react.profiler"),pk=Symbol.for("react.consumer"),gk=Symbol.for("react.context"),hk=Symbol.for("react.forward_ref"),kk=Symbol.for("react.suspense"),yk=Symbol.for("react.memo"),yd=Symbol.for("react.lazy"),bk=Symbol.for("react.activity"),pd=Symbol.iterator;function vk(e){return e===null||typeof e!="object"?null:(e=pd&&e[pd]||e["@@iterator"],typeof e=="function"?e:null)}var bd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},vd=Object.assign,xd={};function la(e,t,i){this.props=e,this.context=t,this.refs=xd,this.updater=i||bd}la.prototype.isReactComponent={};la.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};la.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Sd(){}Sd.prototype=la.prototype;function uu(e,t,i){this.props=e,this.context=t,this.refs=xd,this.updater=i||bd}var ou=uu.prototype=new Sd;ou.constructor=uu;vd(ou,la.prototype);ou.isPureReactComponent=!0;var gd=Array.isArray;function ru(){}var Ye={H:null,A:null,T:null,S:null},Dd=Object.prototype.hasOwnProperty;function cu(e,t,i){var n=i.ref;return{$$typeof:su,type:e,key:t,ref:n!==void 0?n:null,props:i}}function xk(e,t){return cu(e.type,t,e.props)}function du(e){return typeof e=="object"&&e!==null&&e.$$typeof===su}function Sk(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(i){return t[i]})}var hd=/\/+/g;function lu(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Sk(""+e.key):t.toString(36)}function Dk(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(ru,ru):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function aa(e,t,i,n,a){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(l){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case su:case ck:r=!0;break;case yd:return r=e._init,aa(r(e._payload),t,i,n,a)}}if(r)return a=a(e),r=n===""?"."+lu(e,0):n,gd(a)?(i="",r!=null&&(i=r.replace(hd,"$&/")+"/"),aa(a,t,i,"",function(o){return o})):a!=null&&(du(a)&&(a=xk(a,i+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(hd,"$&/")+"/")+r)),t.push(a)),1;r=0;var s=n===""?".":n+":";if(gd(e))for(var u=0;u<e.length;u++)n=e[u],l=s+lu(n,u),r+=aa(n,t,i,l,a);else if(u=vk(e),typeof u=="function")for(e=u.call(e),u=0;!(n=e.next()).done;)n=n.value,l=s+lu(n,u++),r+=aa(n,t,i,l,a);else if(l==="object"){if(typeof e.then=="function")return aa(Dk(e),t,i,n,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function fr(e,t,i){if(e==null)return e;var n=[],a=0;return aa(e,n,"","",function(l){return t.call(i,l,a++)}),n}function Ek(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i)},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var kd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},zk={map:fr,forEach:function(e,t,i){fr(e,function(){t.apply(this,arguments)},i)},count:function(e){var t=0;return fr(e,function(){t++}),t},toArray:function(e){return fr(e,function(t){return t})||[]},only:function(e){if(!du(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ae.Activity=bk;ae.Children=zk;ae.Component=la;ae.Fragment=dk;ae.Profiler=mk;ae.PureComponent=uu;ae.StrictMode=fk;ae.Suspense=kk;ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ye;ae.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ye.H.useMemoCache(e)}};ae.cache=function(e){return function(){return e.apply(null,arguments)}};ae.cacheSignal=function(){return null};ae.cloneElement=function(e,t,i){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=vd({},e.props),a=e.key;if(t!=null)for(l in t.key!==void 0&&(a=""+t.key),t)!Dd.call(t,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&t.ref===void 0||(n[l]=t[l]);var l=arguments.length-2;if(l===1)n.children=i;else if(1<l){for(var r=Array(l),s=0;s<l;s++)r[s]=arguments[s+2];n.children=r}return cu(e.type,a,n)};ae.createContext=function(e){return e={$$typeof:gk,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:pk,_context:e},e};ae.createElement=function(e,t,i){var n,a={},l=null;if(t!=null)for(n in t.key!==void 0&&(l=""+t.key),t)Dd.call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(a[n]=t[n]);var r=arguments.length-2;if(r===1)a.children=i;else if(1<r){for(var s=Array(r),u=0;u<r;u++)s[u]=arguments[u+2];a.children=s}if(e&&e.defaultProps)for(n in r=e.defaultProps,r)a[n]===void 0&&(a[n]=r[n]);return cu(e,l,a)};ae.createRef=function(){return{current:null}};ae.forwardRef=function(e){return{$$typeof:hk,render:e}};ae.isValidElement=du;ae.lazy=function(e){return{$$typeof:yd,_payload:{_status:-1,_result:e},_init:Ek}};ae.memo=function(e,t){return{$$typeof:yk,type:e,compare:t===void 0?null:t}};ae.startTransition=function(e){var t=Ye.T,i={};Ye.T=i;try{var n=e(),a=Ye.S;a!==null&&a(i,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(ru,kd)}catch(l){kd(l)}finally{t!==null&&i.types!==null&&(t.types=i.types),Ye.T=t}};ae.unstable_useCacheRefresh=function(){return Ye.H.useCacheRefresh()};ae.use=function(e){return Ye.H.use(e)};ae.useActionState=function(e,t,i){return Ye.H.useActionState(e,t,i)};ae.useCallback=function(e,t){return Ye.H.useCallback(e,t)};ae.useContext=function(e){return Ye.H.useContext(e)};ae.useDebugValue=function(){};ae.useDeferredValue=function(e,t){return Ye.H.useDeferredValue(e,t)};ae.useEffect=function(e,t){return Ye.H.useEffect(e,t)};ae.useEffectEvent=function(e){return Ye.H.useEffectEvent(e)};ae.useId=function(){return Ye.H.useId()};ae.useImperativeHandle=function(e,t,i){return Ye.H.useImperativeHandle(e,t,i)};ae.useInsertionEffect=function(e,t){return Ye.H.useInsertionEffect(e,t)};ae.useLayoutEffect=function(e,t){return Ye.H.useLayoutEffect(e,t)};ae.useMemo=function(e,t){return Ye.H.useMemo(e,t)};ae.useOptimistic=function(e,t){return Ye.H.useOptimistic(e,t)};ae.useReducer=function(e,t,i){return Ye.H.useReducer(e,t,i)};ae.useRef=function(e){return Ye.H.useRef(e)};ae.useState=function(e){return Ye.H.useState(e)};ae.useSyncExternalStore=function(e,t,i){return Ye.H.useSyncExternalStore(e,t,i)};ae.useTransition=function(){return Ye.H.useTransition()};ae.version="19.2.8"});var Di=ci((wb,zd)=>{"use strict";zd.exports=Ed()});var Td=ci(bt=>{"use strict";var Ak=Di();function Ad(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Qi(){}var yt={d:{f:Qi,r:function(){throw Error(Ad(522))},D:Qi,C:Qi,L:Qi,m:Qi,X:Qi,S:Qi,M:Qi},p:0,findDOMNode:null},Tk=Symbol.for("react.portal");function Nk(e,t,i){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Tk,key:n==null?null:""+n,children:e,containerInfo:t,implementation:i}}var ll=Ak.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function mr(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}bt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=yt;bt.createPortal=function(e,t){var i=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Ad(299));return Nk(e,t,null,i)};bt.flushSync=function(e){var t=ll.T,i=yt.p;try{if(ll.T=null,yt.p=2,e)return e()}finally{ll.T=t,yt.p=i,yt.d.f()}};bt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,yt.d.C(e,t))};bt.prefetchDNS=function(e){typeof e=="string"&&yt.d.D(e)};bt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var i=t.as,n=mr(i,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,l=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;i==="style"?yt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:n,integrity:a,fetchPriority:l}):i==="script"&&yt.d.X(e,{crossOrigin:n,integrity:a,fetchPriority:l,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};bt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var i=mr(t.as,t.crossOrigin);yt.d.M(e,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&yt.d.M(e)};bt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var i=t.as,n=mr(i,t.crossOrigin);yt.d.L(e,i,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};bt.preloadModule=function(e,t){if(typeof e=="string")if(t){var i=mr(t.as,t.crossOrigin);yt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else yt.d.m(e)};bt.requestFormReset=function(e){yt.d.r(e)};bt.unstable_batchedUpdates=function(e,t){return e(t)};bt.useFormState=function(e,t,i){return ll.H.useFormState(e,t,i)};bt.useFormStatus=function(){return ll.H.useHostTransitionStatus()};bt.version="19.2.8"});var wd=ci((Ob,Md)=>{"use strict";function Nd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Nd)}catch(e){console.error(e)}}Nd(),Md.exports=Td()});var qg=ci(Us=>{"use strict";var it=md(),nm=Di(),Mk=wd();function z(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function am(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Xl(e){var t=e,i=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(i=t.return),e=t.return;while(e)}return t.tag===3?i:null}function lm(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function rm(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ld(e){if(Xl(e)!==e)throw Error(z(188))}function wk(e){var t=e.alternate;if(!t){if(t=Xl(e),t===null)throw Error(z(188));return t!==e?null:e}for(var i=e,n=t;;){var a=i.return;if(a===null)break;var l=a.alternate;if(l===null){if(n=a.return,n!==null){i=n;continue}break}if(a.child===l.child){for(l=a.child;l;){if(l===i)return Ld(a),e;if(l===n)return Ld(a),t;l=l.sibling}throw Error(z(188))}if(i.return!==n.return)i=a,n=l;else{for(var r=!1,s=a.child;s;){if(s===i){r=!0,i=a,n=l;break}if(s===n){r=!0,n=a,i=l;break}s=s.sibling}if(!r){for(s=l.child;s;){if(s===i){r=!0,i=l,n=a;break}if(s===n){r=!0,n=l,i=a;break}s=s.sibling}if(!r)throw Error(z(189))}}if(i.alternate!==n)throw Error(z(190))}if(i.tag!==3)throw Error(z(188));return i.stateNode.current===i?e:t}function sm(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=sm(e),t!==null)return t;e=e.sibling}return null}var Ke=Object.assign,Lk=Symbol.for("react.element"),pr=Symbol.for("react.transitional.element"),ml=Symbol.for("react.portal"),da=Symbol.for("react.fragment"),um=Symbol.for("react.strict_mode"),Xu=Symbol.for("react.profiler"),om=Symbol.for("react.consumer"),Li=Symbol.for("react.context"),jo=Symbol.for("react.forward_ref"),Zu=Symbol.for("react.suspense"),$u=Symbol.for("react.suspense_list"),Vo=Symbol.for("react.memo"),Ji=Symbol.for("react.lazy"),Qu=Symbol.for("react.activity"),Ok=Symbol.for("react.memo_cache_sentinel"),Od=Symbol.iterator;function rl(e){return e===null||typeof e!="object"?null:(e=Od&&e[Od]||e["@@iterator"],typeof e=="function"?e:null)}var Ck=Symbol.for("react.client.reference");function Ju(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ck?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case da:return"Fragment";case Xu:return"Profiler";case um:return"StrictMode";case Zu:return"Suspense";case $u:return"SuspenseList";case Qu:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case ml:return"Portal";case Li:return e.displayName||"Context";case om:return(e._context.displayName||"Context")+".Consumer";case jo:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Vo:return t=e.displayName||null,t!==null?t:Ju(e.type)||"Memo";case Ji:t=e._payload,e=e._init;try{return Ju(e(t))}catch{}}return null}var pl=Array.isArray,F=nm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De=Mk.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Cn={pending:!1,data:null,method:null,action:null},Fu=[],fa=-1;function hi(e){return{current:e}}function st(e){0>fa||(e.current=Fu[fa],Fu[fa]=null,fa--)}function Re(e,t){fa++,Fu[fa]=e.current,e.current=t}var gi=hi(null),Ll=hi(null),sn=hi(null),$r=hi(null);function Qr(e,t){switch(Re(sn,t),Re(Ll,e),Re(gi,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Kf(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Kf(t),e=Mg(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}st(gi),Re(gi,e)}function wa(){st(gi),st(Ll),st(sn)}function Wu(e){e.memoizedState!==null&&Re($r,e);var t=gi.current,i=Mg(t,e.type);t!==i&&(Re(Ll,e),Re(gi,i))}function Jr(e){Ll.current===e&&(st(gi),st(Ll)),$r.current===e&&(st($r),Vl._currentValue=Cn)}var fu,Cd;function Mn(e){if(fu===void 0)try{throw Error()}catch(i){var t=i.stack.trim().match(/\n( *(at )?)/);fu=t&&t[1]||"",Cd=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fu+e+Cd}var mu=!1;function pu(e,t){if(!e||mu)return"";mu=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(g){var m=g}Reflect.construct(e,[],h)}else{try{h.call()}catch(g){m=g}e.call(h.prototype)}}else{try{throw Error()}catch(g){m=g}(h=e())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(g){if(g&&m&&typeof g.stack=="string")return[g.stack,m.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=n.DetermineComponentFrameRoot(),r=l[0],s=l[1];if(r&&s){var u=r.split(`
`),o=s.split(`
`);for(a=n=0;n<u.length&&!u[n].includes("DetermineComponentFrameRoot");)n++;for(;a<o.length&&!o[a].includes("DetermineComponentFrameRoot");)a++;if(n===u.length||a===o.length)for(n=u.length-1,a=o.length-1;1<=n&&0<=a&&u[n]!==o[a];)a--;for(;1<=n&&0<=a;n--,a--)if(u[n]!==o[a]){if(n!==1||a!==1)do if(n--,a--,0>a||u[n]!==o[a]){var c=`
`+u[n].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=n&&0<=a);break}}}finally{mu=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?Mn(i):""}function Rk(e,t){switch(e.tag){case 26:case 27:case 5:return Mn(e.type);case 16:return Mn("Lazy");case 13:return e.child!==t&&t!==null?Mn("Suspense Fallback"):Mn("Suspense");case 19:return Mn("SuspenseList");case 0:case 15:return pu(e.type,!1);case 11:return pu(e.type.render,!1);case 1:return pu(e.type,!0);case 31:return Mn("Activity");default:return""}}function Rd(e){try{var t="",i=null;do t+=Rk(e,i),i=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Iu=Object.prototype.hasOwnProperty,qo=it.unstable_scheduleCallback,gu=it.unstable_cancelCallback,Bk=it.unstable_shouldYield,_k=it.unstable_requestPaint,Ut=it.unstable_now,Yk=it.unstable_getCurrentPriorityLevel,cm=it.unstable_ImmediatePriority,dm=it.unstable_UserBlockingPriority,Fr=it.unstable_NormalPriority,Uk=it.unstable_LowPriority,fm=it.unstable_IdlePriority,Hk=it.log,Kk=it.unstable_setDisableYieldValue,Zl=null,Ht=null;function tn(e){if(typeof Hk=="function"&&Kk(e),Ht&&typeof Ht.setStrictMode=="function")try{Ht.setStrictMode(Zl,e)}catch{}}var Kt=Math.clz32?Math.clz32:qk,jk=Math.log,Vk=Math.LN2;function qk(e){return e>>>=0,e===0?32:31-(jk(e)/Vk|0)|0}var gr=256,hr=262144,kr=4194304;function wn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ss(e,t,i){var n=e.pendingLanes;if(n===0)return 0;var a=0,l=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var s=n&134217727;return s!==0?(n=s&~l,n!==0?a=wn(n):(r&=s,r!==0?a=wn(r):i||(i=s&~e,i!==0&&(a=wn(i))))):(s=n&~l,s!==0?a=wn(s):r!==0?a=wn(r):i||(i=n&~e,i!==0&&(a=wn(i)))),a===0?0:t!==0&&t!==a&&(t&l)===0&&(l=a&-a,i=t&-t,l>=i||l===32&&(i&4194048)!==0)?t:a}function $l(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Gk(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function mm(){var e=kr;return kr<<=1,(kr&62914560)===0&&(kr=4194304),e}function hu(e){for(var t=[],i=0;31>i;i++)t.push(e);return t}function Ql(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Xk(e,t,i,n,a,l){var r=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var s=e.entanglements,u=e.expirationTimes,o=e.hiddenUpdates;for(i=r&~i;0<i;){var c=31-Kt(i),h=1<<c;s[c]=0,u[c]=-1;var m=o[c];if(m!==null)for(o[c]=null,c=0;c<m.length;c++){var g=m[c];g!==null&&(g.lane&=-536870913)}i&=~h}n!==0&&pm(e,n,0),l!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=l&~(r&~t))}function pm(e,t,i){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-Kt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|i&261930}function gm(e,t){var i=e.entangledLanes|=t;for(e=e.entanglements;i;){var n=31-Kt(i),a=1<<n;a&t|e[n]&t&&(e[n]|=t),i&=~a}}function hm(e,t){var i=t&-t;return i=(i&42)!==0?1:Go(i),(i&(e.suspendedLanes|t))!==0?0:i}function Go(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Xo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function km(){var e=De.p;return e!==0?e:(e=window.event,e===void 0?32:Kg(e.type))}function Bd(e,t){var i=De.p;try{return De.p=e,t()}finally{De.p=i}}var vn=Math.random().toString(36).slice(2),ct="__reactFiber$"+vn,Mt="__reactProps$"+vn,ja="__reactContainer$"+vn,Pu="__reactEvents$"+vn,Zk="__reactListeners$"+vn,$k="__reactHandles$"+vn,_d="__reactResources$"+vn,Jl="__reactMarker$"+vn;function Zo(e){delete e[ct],delete e[Mt],delete e[Pu],delete e[Zk],delete e[$k]}function ma(e){var t=e[ct];if(t)return t;for(var i=e.parentNode;i;){if(t=i[ja]||i[ct]){if(i=t.alternate,t.child!==null||i!==null&&i.child!==null)for(e=Xf(e);e!==null;){if(i=e[ct])return i;e=Xf(e)}return t}e=i,i=e.parentNode}return null}function Va(e){if(e=e[ct]||e[ja]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function gl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(z(33))}function Da(e){var t=e[_d];return t||(t=e[_d]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function rt(e){e[Jl]=!0}var ym=new Set,bm={};function qn(e,t){La(e,t),La(e+"Capture",t)}function La(e,t){for(bm[e]=t,e=0;e<t.length;e++)ym.add(t[e])}var Qk=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Yd={},Ud={};function Jk(e){return Iu.call(Ud,e)?!0:Iu.call(Yd,e)?!1:Qk.test(e)?Ud[e]=!0:(Yd[e]=!0,!1)}function Or(e,t,i){if(Jk(t))if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+i)}}function yr(e,t,i){if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+i)}}function Ei(e,t,i,n){if(n===null)e.removeAttribute(i);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(t,i,""+n)}}function Ft(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function vm(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Fk(e,t,i){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(r){i=""+r,l.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(r){i=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function eo(e){if(!e._valueTracker){var t=vm(e)?"checked":"value";e._valueTracker=Fk(e,t,""+e[t])}}function xm(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var i=t.getValue(),n="";return e&&(n=vm(e)?e.checked?"true":"false":e.value),e=n,e!==i?(t.setValue(e),!0):!1}function Wr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Wk=/[\n"\\]/g;function Pt(e){return e.replace(Wk,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function to(e,t,i,n,a,l,r,s){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Ft(t)):e.value!==""+Ft(t)&&(e.value=""+Ft(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?io(e,r,Ft(t)):i!=null?io(e,r,Ft(i)):n!=null&&e.removeAttribute("value"),a==null&&l!=null&&(e.defaultChecked=!!l),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+Ft(s):e.removeAttribute("name")}function Sm(e,t,i,n,a,l,r,s){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||i!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){eo(e);return}i=i!=null?""+Ft(i):"",t=t!=null?""+Ft(t):i,s||t===e.value||(e.value=t),e.defaultValue=t}n=n??a,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=s?e.checked:!!n,e.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),eo(e)}function io(e,t,i){t==="number"&&Wr(e.ownerDocument)===e||e.defaultValue===""+i||(e.defaultValue=""+i)}function Ea(e,t,i,n){if(e=e.options,t){t={};for(var a=0;a<i.length;a++)t["$"+i[a]]=!0;for(i=0;i<e.length;i++)a=t.hasOwnProperty("$"+e[i].value),e[i].selected!==a&&(e[i].selected=a),a&&n&&(e[i].defaultSelected=!0)}else{for(i=""+Ft(i),t=null,a=0;a<e.length;a++){if(e[a].value===i){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function Dm(e,t,i){if(t!=null&&(t=""+Ft(t),t!==e.value&&(e.value=t),i==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=i!=null?""+Ft(i):""}function Em(e,t,i,n){if(t==null){if(n!=null){if(i!=null)throw Error(z(92));if(pl(n)){if(1<n.length)throw Error(z(93));n=n[0]}i=n}i==null&&(i=""),t=i}i=Ft(t),e.defaultValue=i,n=e.textContent,n===i&&n!==""&&n!==null&&(e.value=n),eo(e)}function Oa(e,t){if(t){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=t;return}}e.textContent=t}var Ik=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Hd(e,t,i){var n=t.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,i):typeof i!="number"||i===0||Ik.has(t)?t==="float"?e.cssFloat=i:e[t]=(""+i).trim():e[t]=i+"px"}function zm(e,t,i){if(t!=null&&typeof t!="object")throw Error(z(62));if(e=e.style,i!=null){for(var n in i)!i.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var a in t)n=t[a],t.hasOwnProperty(a)&&i[a]!==n&&Hd(e,a,n)}else for(var l in t)t.hasOwnProperty(l)&&Hd(e,l,t[l])}function $o(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pk=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ey=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Cr(e){return ey.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Oi(){}var no=null;function Qo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var pa=null,za=null;function Kd(e){var t=Va(e);if(t&&(e=t.stateNode)){var i=e[Mt]||null;e:switch(e=t.stateNode,t.type){case"input":if(to(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),t=i.name,i.type==="radio"&&t!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+Pt(""+t)+'"][type="radio"]'),t=0;t<i.length;t++){var n=i[t];if(n!==e&&n.form===e.form){var a=n[Mt]||null;if(!a)throw Error(z(90));to(n,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<i.length;t++)n=i[t],n.form===e.form&&xm(n)}break e;case"textarea":Dm(e,i.value,i.defaultValue);break e;case"select":t=i.value,t!=null&&Ea(e,!!i.multiple,t,!1)}}}var ku=!1;function Am(e,t,i){if(ku)return e(t,i);ku=!0;try{var n=e(t);return n}finally{if(ku=!1,(pa!==null||za!==null)&&(Rs(),pa&&(t=pa,e=za,za=pa=null,Kd(t),e)))for(t=0;t<e.length;t++)Kd(e[t])}}function Ol(e,t){var i=e.stateNode;if(i===null)return null;var n=i[Mt]||null;if(n===null)return null;i=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(z(231,t,typeof i));return i}var Yi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ao=!1;if(Yi)try{ra={},Object.defineProperty(ra,"passive",{get:function(){ao=!0}}),window.addEventListener("test",ra,ra),window.removeEventListener("test",ra,ra)}catch{ao=!1}var ra,nn=null,Jo=null,Rr=null;function Tm(){if(Rr)return Rr;var e,t=Jo,i=t.length,n,a="value"in nn?nn.value:nn.textContent,l=a.length;for(e=0;e<i&&t[e]===a[e];e++);var r=i-e;for(n=1;n<=r&&t[i-n]===a[l-n];n++);return Rr=a.slice(e,1<n?1-n:void 0)}function Br(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function br(){return!0}function jd(){return!1}function wt(e){function t(i,n,a,l,r){this._reactName=i,this._targetInst=a,this.type=n,this.nativeEvent=l,this.target=r,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(i=e[s],this[s]=i?i(l):l[s]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?br:jd,this.isPropagationStopped=jd,this}return Ke(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=br)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=br)},persist:function(){},isPersistent:br}),t}var Gn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ds=wt(Gn),Fl=Ke({},Gn,{view:0,detail:0}),ty=wt(Fl),yu,bu,sl,Es=Ke({},Fl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==sl&&(sl&&e.type==="mousemove"?(yu=e.screenX-sl.screenX,bu=e.screenY-sl.screenY):bu=yu=0,sl=e),yu)},movementY:function(e){return"movementY"in e?e.movementY:bu}}),Vd=wt(Es),iy=Ke({},Es,{dataTransfer:0}),ny=wt(iy),ay=Ke({},Fl,{relatedTarget:0}),vu=wt(ay),ly=Ke({},Gn,{animationName:0,elapsedTime:0,pseudoElement:0}),ry=wt(ly),sy=Ke({},Gn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),uy=wt(sy),oy=Ke({},Gn,{data:0}),qd=wt(oy),cy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function my(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=fy[e])?!!t[e]:!1}function Fo(){return my}var py=Ke({},Fl,{key:function(e){if(e.key){var t=cy[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Br(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?dy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fo,charCode:function(e){return e.type==="keypress"?Br(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Br(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),gy=wt(py),hy=Ke({},Es,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gd=wt(hy),ky=Ke({},Fl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fo}),yy=wt(ky),by=Ke({},Gn,{propertyName:0,elapsedTime:0,pseudoElement:0}),vy=wt(by),xy=Ke({},Es,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Sy=wt(xy),Dy=Ke({},Gn,{newState:0,oldState:0}),Ey=wt(Dy),zy=[9,13,27,32],Wo=Yi&&"CompositionEvent"in window,yl=null;Yi&&"documentMode"in document&&(yl=document.documentMode);var Ay=Yi&&"TextEvent"in window&&!yl,Nm=Yi&&(!Wo||yl&&8<yl&&11>=yl),Xd=" ",Zd=!1;function Mm(e,t){switch(e){case"keyup":return zy.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ga=!1;function Ty(e,t){switch(e){case"compositionend":return wm(t);case"keypress":return t.which!==32?null:(Zd=!0,Xd);case"textInput":return e=t.data,e===Xd&&Zd?null:e;default:return null}}function Ny(e,t){if(ga)return e==="compositionend"||!Wo&&Mm(e,t)?(e=Tm(),Rr=Jo=nn=null,ga=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Nm&&t.locale!=="ko"?null:t.data;default:return null}}var My={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $d(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!My[e.type]:t==="textarea"}function Lm(e,t,i,n){pa?za?za.push(n):za=[n]:pa=n,t=gs(t,"onChange"),0<t.length&&(i=new Ds("onChange","change",null,i,n),e.push({event:i,listeners:t}))}var bl=null,Cl=null;function wy(e){Ag(e,0)}function zs(e){var t=gl(e);if(xm(t))return e}function Qd(e,t){if(e==="change")return t}var Om=!1;Yi&&(Yi?(xr="oninput"in document,xr||(xu=document.createElement("div"),xu.setAttribute("oninput","return;"),xr=typeof xu.oninput=="function"),vr=xr):vr=!1,Om=vr&&(!document.documentMode||9<document.documentMode));var vr,xr,xu;function Jd(){bl&&(bl.detachEvent("onpropertychange",Cm),Cl=bl=null)}function Cm(e){if(e.propertyName==="value"&&zs(Cl)){var t=[];Lm(t,Cl,e,Qo(e)),Am(wy,t)}}function Ly(e,t,i){e==="focusin"?(Jd(),bl=t,Cl=i,bl.attachEvent("onpropertychange",Cm)):e==="focusout"&&Jd()}function Oy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return zs(Cl)}function Cy(e,t){if(e==="click")return zs(t)}function Ry(e,t){if(e==="input"||e==="change")return zs(t)}function By(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Vt=typeof Object.is=="function"?Object.is:By;function Rl(e,t){if(Vt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var i=Object.keys(e),n=Object.keys(t);if(i.length!==n.length)return!1;for(n=0;n<i.length;n++){var a=i[n];if(!Iu.call(t,a)||!Vt(e[a],t[a]))return!1}return!0}function Fd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Wd(e,t){var i=Fd(e);e=0;for(var n;i;){if(i.nodeType===3){if(n=e+i.textContent.length,e<=t&&n>=t)return{node:i,offset:t-e};e=n}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=Fd(i)}}function Rm(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Rm(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Bm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Wr(e.document);t instanceof e.HTMLIFrameElement;){try{var i=typeof t.contentWindow.location.href=="string"}catch{i=!1}if(i)e=t.contentWindow;else break;t=Wr(e.document)}return t}function Io(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var _y=Yi&&"documentMode"in document&&11>=document.documentMode,ha=null,lo=null,vl=null,ro=!1;function Id(e,t,i){var n=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;ro||ha==null||ha!==Wr(n)||(n=ha,"selectionStart"in n&&Io(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),vl&&Rl(vl,n)||(vl=n,n=gs(lo,"onSelect"),0<n.length&&(t=new Ds("onSelect","select",null,t,i),e.push({event:t,listeners:n}),t.target=ha)))}function Nn(e,t){var i={};return i[e.toLowerCase()]=t.toLowerCase(),i["Webkit"+e]="webkit"+t,i["Moz"+e]="moz"+t,i}var ka={animationend:Nn("Animation","AnimationEnd"),animationiteration:Nn("Animation","AnimationIteration"),animationstart:Nn("Animation","AnimationStart"),transitionrun:Nn("Transition","TransitionRun"),transitionstart:Nn("Transition","TransitionStart"),transitioncancel:Nn("Transition","TransitionCancel"),transitionend:Nn("Transition","TransitionEnd")},Su={},_m={};Yi&&(_m=document.createElement("div").style,"AnimationEvent"in window||(delete ka.animationend.animation,delete ka.animationiteration.animation,delete ka.animationstart.animation),"TransitionEvent"in window||delete ka.transitionend.transition);function Xn(e){if(Su[e])return Su[e];if(!ka[e])return e;var t=ka[e],i;for(i in t)if(t.hasOwnProperty(i)&&i in _m)return Su[e]=t[i];return e}var Ym=Xn("animationend"),Um=Xn("animationiteration"),Hm=Xn("animationstart"),Yy=Xn("transitionrun"),Uy=Xn("transitionstart"),Hy=Xn("transitioncancel"),Km=Xn("transitionend"),jm=new Map,so="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");so.push("scrollEnd");function ui(e,t){jm.set(e,t),qn(t,[e])}var Ir=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Jt=[],ya=0,Po=0;function As(){for(var e=ya,t=Po=ya=0;t<e;){var i=Jt[t];Jt[t++]=null;var n=Jt[t];Jt[t++]=null;var a=Jt[t];Jt[t++]=null;var l=Jt[t];if(Jt[t++]=null,n!==null&&a!==null){var r=n.pending;r===null?a.next=a:(a.next=r.next,r.next=a),n.pending=a}l!==0&&Vm(i,a,l)}}function Ts(e,t,i,n){Jt[ya++]=e,Jt[ya++]=t,Jt[ya++]=i,Jt[ya++]=n,Po|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function ec(e,t,i,n){return Ts(e,t,i,n),Pr(e)}function Zn(e,t){return Ts(e,null,null,t),Pr(e)}function Vm(e,t,i){e.lanes|=i;var n=e.alternate;n!==null&&(n.lanes|=i);for(var a=!1,l=e.return;l!==null;)l.childLanes|=i,n=l.alternate,n!==null&&(n.childLanes|=i),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(a=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,a&&t!==null&&(a=31-Kt(i),e=l.hiddenUpdates,n=e[a],n===null?e[a]=[t]:n.push(t),t.lane=i|536870912),l):null}function Pr(e){if(50<Ml)throw Ml=0,Mo=null,Error(z(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ba={};function Ky(e,t,i,n){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _t(e,t,i,n){return new Ky(e,t,i,n)}function tc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ri(e,t){var i=e.alternate;return i===null?(i=_t(e.tag,t,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=t,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&65011712,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,t=e.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function qm(e,t){e.flags&=65011714;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,t=i.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function _r(e,t,i,n,a,l){var r=0;if(n=e,typeof e=="function")tc(e)&&(r=1);else if(typeof e=="string")r=q0(e,i,gi.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Qu:return e=_t(31,i,t,a),e.elementType=Qu,e.lanes=l,e;case da:return Rn(i.children,a,l,t);case um:r=8,a|=24;break;case Xu:return e=_t(12,i,t,a|2),e.elementType=Xu,e.lanes=l,e;case Zu:return e=_t(13,i,t,a),e.elementType=Zu,e.lanes=l,e;case $u:return e=_t(19,i,t,a),e.elementType=$u,e.lanes=l,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Li:r=10;break e;case om:r=9;break e;case jo:r=11;break e;case Vo:r=14;break e;case Ji:r=16,n=null;break e}r=29,i=Error(z(130,e===null?"null":typeof e,"")),n=null}return t=_t(r,i,t,a),t.elementType=e,t.type=n,t.lanes=l,t}function Rn(e,t,i,n){return e=_t(7,e,n,t),e.lanes=i,e}function Du(e,t,i){return e=_t(6,e,null,t),e.lanes=i,e}function Gm(e){var t=_t(18,null,null,0);return t.stateNode=e,t}function Eu(e,t,i){return t=_t(4,e.children!==null?e.children:[],e.key,t),t.lanes=i,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Pd=new WeakMap;function ei(e,t){if(typeof e=="object"&&e!==null){var i=Pd.get(e);return i!==void 0?i:(t={value:e,source:t,stack:Rd(t)},Pd.set(e,t),t)}return{value:e,source:t,stack:Rd(t)}}var va=[],xa=0,es=null,Bl=0,Wt=[],It=0,hn=null,fi=1,mi="";function Mi(e,t){va[xa++]=Bl,va[xa++]=es,es=e,Bl=t}function Xm(e,t,i){Wt[It++]=fi,Wt[It++]=mi,Wt[It++]=hn,hn=e;var n=fi;e=mi;var a=32-Kt(n)-1;n&=~(1<<a),i+=1;var l=32-Kt(t)+a;if(30<l){var r=a-a%5;l=(n&(1<<r)-1).toString(32),n>>=r,a-=r,fi=1<<32-Kt(t)+a|i<<a|n,mi=l+e}else fi=1<<l|i<<a|n,mi=e}function ic(e){e.return!==null&&(Mi(e,1),Xm(e,1,0))}function nc(e){for(;e===es;)es=va[--xa],va[xa]=null,Bl=va[--xa],va[xa]=null;for(;e===hn;)hn=Wt[--It],Wt[It]=null,mi=Wt[--It],Wt[It]=null,fi=Wt[--It],Wt[It]=null}function Zm(e,t){Wt[It++]=fi,Wt[It++]=mi,Wt[It++]=hn,fi=t.id,mi=t.overflow,hn=e}var dt=null,He=null,pe=!1,un=null,ti=!1,uo=Error(z(519));function kn(e){var t=Error(z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _l(ei(t,e)),uo}function ef(e){var t=e.stateNode,i=e.type,n=e.memoizedProps;switch(t[ct]=e,t[Mt]=n,i){case"dialog":ce("cancel",t),ce("close",t);break;case"iframe":case"object":case"embed":ce("load",t);break;case"video":case"audio":for(i=0;i<Kl.length;i++)ce(Kl[i],t);break;case"source":ce("error",t);break;case"img":case"image":case"link":ce("error",t),ce("load",t);break;case"details":ce("toggle",t);break;case"input":ce("invalid",t),Sm(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":ce("invalid",t);break;case"textarea":ce("invalid",t),Em(t,n.value,n.defaultValue,n.children)}i=n.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||t.textContent===""+i||n.suppressHydrationWarning===!0||Ng(t.textContent,i)?(n.popover!=null&&(ce("beforetoggle",t),ce("toggle",t)),n.onScroll!=null&&ce("scroll",t),n.onScrollEnd!=null&&ce("scrollend",t),n.onClick!=null&&(t.onclick=Oi),t=!0):t=!1,t||kn(e,!0)}function tf(e){for(dt=e.return;dt;)switch(dt.tag){case 5:case 31:case 13:ti=!1;return;case 27:case 3:ti=!0;return;default:dt=dt.return}}function sa(e){if(e!==dt)return!1;if(!pe)return tf(e),pe=!0,!1;var t=e.tag,i;if((i=t!==3&&t!==27)&&((i=t===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||Ro(e.type,e.memoizedProps)),i=!i),i&&He&&kn(e),tf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));He=Gf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));He=Gf(e)}else t===27?(t=He,xn(e.type)?(e=Uo,Uo=null,He=e):He=t):He=dt?ni(e.stateNode.nextSibling):null;return!0}function Un(){He=dt=null,pe=!1}function zu(){var e=un;return e!==null&&(Tt===null?Tt=e:Tt.push.apply(Tt,e),un=null),e}function _l(e){un===null?un=[e]:un.push(e)}var oo=hi(null),$n=null,Ci=null;function Wi(e,t,i){Re(oo,t._currentValue),t._currentValue=i}function Bi(e){e._currentValue=oo.current,st(oo)}function co(e,t,i){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===i)break;e=e.return}}function fo(e,t,i,n){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var l=a.dependencies;if(l!==null){var r=a.child;l=l.firstContext;e:for(;l!==null;){var s=l;l=a;for(var u=0;u<t.length;u++)if(s.context===t[u]){l.lanes|=i,s=l.alternate,s!==null&&(s.lanes|=i),co(l.return,i,e),n||(r=null);break e}l=s.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(z(341));r.lanes|=i,l=r.alternate,l!==null&&(l.lanes|=i),co(r,i,e),r=null}else r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===e){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function qa(e,t,i,n){e=null;for(var a=t,l=!1;a!==null;){if(!l){if((a.flags&524288)!==0)l=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(z(387));if(r=r.memoizedProps,r!==null){var s=a.type;Vt(a.pendingProps.value,r.value)||(e!==null?e.push(s):e=[s])}}else if(a===$r.current){if(r=a.alternate,r===null)throw Error(z(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(Vl):e=[Vl])}a=a.return}e!==null&&fo(t,e,i,n),t.flags|=262144}function ts(e){for(e=e.firstContext;e!==null;){if(!Vt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Hn(e){$n=e,Ci=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ft(e){return $m($n,e)}function Sr(e,t){return $n===null&&Hn(e),$m(e,t)}function $m(e,t){var i=t._currentValue;if(t={context:t,memoizedValue:i,next:null},Ci===null){if(e===null)throw Error(z(308));Ci=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ci=Ci.next=t;return i}var jy=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(i,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(i){return i()})}},Vy=it.unstable_scheduleCallback,qy=it.unstable_NormalPriority,Pe={$$typeof:Li,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ac(){return{controller:new jy,data:new Map,refCount:0}}function Wl(e){e.refCount--,e.refCount===0&&Vy(qy,function(){e.controller.abort()})}var xl=null,mo=0,Ca=0,Aa=null;function Gy(e,t){if(xl===null){var i=xl=[];mo=0,Ca=Mc(),Aa={status:"pending",value:void 0,then:function(n){i.push(n)}}}return mo++,t.then(nf,nf),t}function nf(){if(--mo===0&&xl!==null){Aa!==null&&(Aa.status="fulfilled");var e=xl;xl=null,Ca=0,Aa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Xy(e,t){var i=[],n={status:"pending",value:null,reason:null,then:function(a){i.push(a)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var a=0;a<i.length;a++)(0,i[a])(t)},function(a){for(n.status="rejected",n.reason=a,a=0;a<i.length;a++)(0,i[a])(void 0)}),n}var af=F.S;F.S=function(e,t){sg=Ut(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Gy(e,t),af!==null&&af(e,t)};var Bn=hi(null);function lc(){var e=Bn.current;return e!==null?e:Oe.pooledCache}function Yr(e,t){t===null?Re(Bn,Bn.current):Re(Bn,t.pool)}function Qm(){var e=lc();return e===null?null:{parent:Pe._currentValue,pool:e}}var Ga=Error(z(460)),rc=Error(z(474)),Ns=Error(z(542)),is={then:function(){}};function lf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Jm(e,t,i){switch(i=e[i],i===void 0?e.push(t):i!==t&&(t.then(Oi,Oi),t=i),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,sf(e),e;default:if(typeof t.status=="string")t.then(Oi,Oi);else{if(e=Oe,e!==null&&100<e.shellSuspendCounter)throw Error(z(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=n}},function(n){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,sf(e),e}throw _n=t,Ga}}function Ln(e){try{var t=e._init;return t(e._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(_n=i,Ga):i}}var _n=null;function rf(){if(_n===null)throw Error(z(459));var e=_n;return _n=null,e}function sf(e){if(e===Ga||e===Ns)throw Error(z(483))}var Ta=null,Yl=0;function Dr(e){var t=Yl;return Yl+=1,Ta===null&&(Ta=[]),Jm(Ta,e,t)}function ul(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Er(e,t){throw t.$$typeof===Lk?Error(z(525)):(e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Fm(e){function t(p,d){if(e){var k=p.deletions;k===null?(p.deletions=[d],p.flags|=16):k.push(d)}}function i(p,d){if(!e)return null;for(;d!==null;)t(p,d),d=d.sibling;return null}function n(p){for(var d=new Map;p!==null;)p.key!==null?d.set(p.key,p):d.set(p.index,p),p=p.sibling;return d}function a(p,d){return p=Ri(p,d),p.index=0,p.sibling=null,p}function l(p,d,k){return p.index=k,e?(k=p.alternate,k!==null?(k=k.index,k<d?(p.flags|=67108866,d):k):(p.flags|=67108866,d)):(p.flags|=1048576,d)}function r(p){return e&&p.alternate===null&&(p.flags|=67108866),p}function s(p,d,k,D){return d===null||d.tag!==6?(d=Du(k,p.mode,D),d.return=p,d):(d=a(d,k),d.return=p,d)}function u(p,d,k,D){var L=k.type;return L===da?c(p,d,k.props.children,D,k.key):d!==null&&(d.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Ji&&Ln(L)===d.type)?(d=a(d,k.props),ul(d,k),d.return=p,d):(d=_r(k.type,k.key,k.props,null,p.mode,D),ul(d,k),d.return=p,d)}function o(p,d,k,D){return d===null||d.tag!==4||d.stateNode.containerInfo!==k.containerInfo||d.stateNode.implementation!==k.implementation?(d=Eu(k,p.mode,D),d.return=p,d):(d=a(d,k.children||[]),d.return=p,d)}function c(p,d,k,D,L){return d===null||d.tag!==7?(d=Rn(k,p.mode,D,L),d.return=p,d):(d=a(d,k),d.return=p,d)}function h(p,d,k){if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return d=Du(""+d,p.mode,k),d.return=p,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case pr:return k=_r(d.type,d.key,d.props,null,p.mode,k),ul(k,d),k.return=p,k;case ml:return d=Eu(d,p.mode,k),d.return=p,d;case Ji:return d=Ln(d),h(p,d,k)}if(pl(d)||rl(d))return d=Rn(d,p.mode,k,null),d.return=p,d;if(typeof d.then=="function")return h(p,Dr(d),k);if(d.$$typeof===Li)return h(p,Sr(p,d),k);Er(p,d)}return null}function m(p,d,k,D){var L=d!==null?d.key:null;if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return L!==null?null:s(p,d,""+k,D);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case pr:return k.key===L?u(p,d,k,D):null;case ml:return k.key===L?o(p,d,k,D):null;case Ji:return k=Ln(k),m(p,d,k,D)}if(pl(k)||rl(k))return L!==null?null:c(p,d,k,D,null);if(typeof k.then=="function")return m(p,d,Dr(k),D);if(k.$$typeof===Li)return m(p,d,Sr(p,k),D);Er(p,k)}return null}function g(p,d,k,D,L){if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return p=p.get(k)||null,s(d,p,""+D,L);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case pr:return p=p.get(D.key===null?k:D.key)||null,u(d,p,D,L);case ml:return p=p.get(D.key===null?k:D.key)||null,o(d,p,D,L);case Ji:return D=Ln(D),g(p,d,k,D,L)}if(pl(D)||rl(D))return p=p.get(k)||null,c(d,p,D,L,null);if(typeof D.then=="function")return g(p,d,k,Dr(D),L);if(D.$$typeof===Li)return g(p,d,k,Sr(d,D),L);Er(d,D)}return null}function y(p,d,k,D){for(var L=null,E=null,N=d,C=d=0,S=null;N!==null&&C<k.length;C++){N.index>C?(S=N,N=null):S=N.sibling;var x=m(p,N,k[C],D);if(x===null){N===null&&(N=S);break}e&&N&&x.alternate===null&&t(p,N),d=l(x,d,C),E===null?L=x:E.sibling=x,E=x,N=S}if(C===k.length)return i(p,N),pe&&Mi(p,C),L;if(N===null){for(;C<k.length;C++)N=h(p,k[C],D),N!==null&&(d=l(N,d,C),E===null?L=N:E.sibling=N,E=N);return pe&&Mi(p,C),L}for(N=n(N);C<k.length;C++)S=g(N,p,C,k[C],D),S!==null&&(e&&S.alternate!==null&&N.delete(S.key===null?C:S.key),d=l(S,d,C),E===null?L=S:E.sibling=S,E=S);return e&&N.forEach(function(w){return t(p,w)}),pe&&Mi(p,C),L}function M(p,d,k,D){if(k==null)throw Error(z(151));for(var L=null,E=null,N=d,C=d=0,S=null,x=k.next();N!==null&&!x.done;C++,x=k.next()){N.index>C?(S=N,N=null):S=N.sibling;var w=m(p,N,x.value,D);if(w===null){N===null&&(N=S);break}e&&N&&w.alternate===null&&t(p,N),d=l(w,d,C),E===null?L=w:E.sibling=w,E=w,N=S}if(x.done)return i(p,N),pe&&Mi(p,C),L;if(N===null){for(;!x.done;C++,x=k.next())x=h(p,x.value,D),x!==null&&(d=l(x,d,C),E===null?L=x:E.sibling=x,E=x);return pe&&Mi(p,C),L}for(N=n(N);!x.done;C++,x=k.next())x=g(N,p,C,x.value,D),x!==null&&(e&&x.alternate!==null&&N.delete(x.key===null?C:x.key),d=l(x,d,C),E===null?L=x:E.sibling=x,E=x);return e&&N.forEach(function(R){return t(p,R)}),pe&&Mi(p,C),L}function B(p,d,k,D){if(typeof k=="object"&&k!==null&&k.type===da&&k.key===null&&(k=k.props.children),typeof k=="object"&&k!==null){switch(k.$$typeof){case pr:e:{for(var L=k.key;d!==null;){if(d.key===L){if(L=k.type,L===da){if(d.tag===7){i(p,d.sibling),D=a(d,k.props.children),D.return=p,p=D;break e}}else if(d.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Ji&&Ln(L)===d.type){i(p,d.sibling),D=a(d,k.props),ul(D,k),D.return=p,p=D;break e}i(p,d);break}else t(p,d);d=d.sibling}k.type===da?(D=Rn(k.props.children,p.mode,D,k.key),D.return=p,p=D):(D=_r(k.type,k.key,k.props,null,p.mode,D),ul(D,k),D.return=p,p=D)}return r(p);case ml:e:{for(L=k.key;d!==null;){if(d.key===L)if(d.tag===4&&d.stateNode.containerInfo===k.containerInfo&&d.stateNode.implementation===k.implementation){i(p,d.sibling),D=a(d,k.children||[]),D.return=p,p=D;break e}else{i(p,d);break}else t(p,d);d=d.sibling}D=Eu(k,p.mode,D),D.return=p,p=D}return r(p);case Ji:return k=Ln(k),B(p,d,k,D)}if(pl(k))return y(p,d,k,D);if(rl(k)){if(L=rl(k),typeof L!="function")throw Error(z(150));return k=L.call(k),M(p,d,k,D)}if(typeof k.then=="function")return B(p,d,Dr(k),D);if(k.$$typeof===Li)return B(p,d,Sr(p,k),D);Er(p,k)}return typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint"?(k=""+k,d!==null&&d.tag===6?(i(p,d.sibling),D=a(d,k),D.return=p,p=D):(i(p,d),D=Du(k,p.mode,D),D.return=p,p=D),r(p)):i(p,d)}return function(p,d,k,D){try{Yl=0;var L=B(p,d,k,D);return Ta=null,L}catch(N){if(N===Ga||N===Ns)throw N;var E=_t(29,N,null,p.mode);return E.lanes=D,E.return=p,E}}}var Kn=Fm(!0),Wm=Fm(!1),Fi=!1;function sc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function po(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function on(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function cn(e,t,i){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Se&2)!==0){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,t=Pr(e),Vm(e,null,i),t}return Ts(e,n,t,i),Pr(e)}function Sl(e,t,i){if(t=t.updateQueue,t!==null&&(t=t.shared,(i&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,i|=n,t.lanes=i,gm(e,i)}}function Au(e,t){var i=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,i===n)){var a=null,l=null;if(i=i.firstBaseUpdate,i!==null){do{var r={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};l===null?a=l=r:l=l.next=r,i=i.next}while(i!==null);l===null?a=l=t:l=l.next=t}else a=l=t;i={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:l,shared:n.shared,callbacks:n.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=t:e.next=t,i.lastBaseUpdate=t}var go=!1;function Dl(){if(go){var e=Aa;if(e!==null)throw e}}function El(e,t,i,n){go=!1;var a=e.updateQueue;Fi=!1;var l=a.firstBaseUpdate,r=a.lastBaseUpdate,s=a.shared.pending;if(s!==null){a.shared.pending=null;var u=s,o=u.next;u.next=null,r===null?l=o:r.next=o,r=u;var c=e.alternate;c!==null&&(c=c.updateQueue,s=c.lastBaseUpdate,s!==r&&(s===null?c.firstBaseUpdate=o:s.next=o,c.lastBaseUpdate=u))}if(l!==null){var h=a.baseState;r=0,c=o=u=null,s=l;do{var m=s.lane&-536870913,g=m!==s.lane;if(g?(me&m)===m:(n&m)===m){m!==0&&m===Ca&&(go=!0),c!==null&&(c=c.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var y=e,M=s;m=t;var B=i;switch(M.tag){case 1:if(y=M.payload,typeof y=="function"){h=y.call(B,h,m);break e}h=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=M.payload,m=typeof y=="function"?y.call(B,h,m):y,m==null)break e;h=Ke({},h,m);break e;case 2:Fi=!0}}m=s.callback,m!==null&&(e.flags|=64,g&&(e.flags|=8192),g=a.callbacks,g===null?a.callbacks=[m]:g.push(m))}else g={lane:m,tag:s.tag,payload:s.payload,callback:s.callback,next:null},c===null?(o=c=g,u=h):c=c.next=g,r|=m;if(s=s.next,s===null){if(s=a.shared.pending,s===null)break;g=s,s=g.next,g.next=null,a.lastBaseUpdate=g,a.shared.pending=null}}while(!0);c===null&&(u=h),a.baseState=u,a.firstBaseUpdate=o,a.lastBaseUpdate=c,l===null&&(a.shared.lanes=0),bn|=r,e.lanes=r,e.memoizedState=h}}function Im(e,t){if(typeof e!="function")throw Error(z(191,e));e.call(t)}function Pm(e,t){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)Im(i[e],t)}var Ra=hi(null),ns=hi(0);function uf(e,t){e=ji,Re(ns,e),Re(Ra,t),ji=e|t.baseLanes}function ho(){Re(ns,ji),Re(Ra,Ra.current)}function uc(){ji=ns.current,st(Ra),st(ns)}var qt=hi(null),ii=null;function Ii(e){var t=e.alternate;Re(Je,Je.current&1),Re(qt,e),ii===null&&(t===null||Ra.current!==null||t.memoizedState!==null)&&(ii=e)}function ko(e){Re(Je,Je.current),Re(qt,e),ii===null&&(ii=e)}function ep(e){e.tag===22?(Re(Je,Je.current),Re(qt,e),ii===null&&(ii=e)):Pi(e)}function Pi(){Re(Je,Je.current),Re(qt,qt.current)}function Bt(e){st(qt),ii===e&&(ii=null),st(Je)}var Je=hi(0);function as(e){for(var t=e;t!==null;){if(t.tag===13){var i=t.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||_o(i)||Yo(i)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ui=0,le=null,we=null,We=null,ls=!1,Na=!1,jn=!1,rs=0,Ul=0,Ma=null,Zy=0;function $e(){throw Error(z(321))}function oc(e,t){if(t===null)return!1;for(var i=0;i<t.length&&i<e.length;i++)if(!Vt(e[i],t[i]))return!1;return!0}function cc(e,t,i,n,a,l){return Ui=l,le=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,F.H=e===null||e.memoizedState===null?Lp:xc,jn=!1,l=i(n,a),jn=!1,Na&&(l=ip(t,i,n,a)),tp(e),l}function tp(e){F.H=Hl;var t=we!==null&&we.next!==null;if(Ui=0,We=we=le=null,ls=!1,Ul=0,Ma=null,t)throw Error(z(300));e===null||et||(e=e.dependencies,e!==null&&ts(e)&&(et=!0))}function ip(e,t,i,n){le=e;var a=0;do{if(Na&&(Ma=null),Ul=0,Na=!1,25<=a)throw Error(z(301));if(a+=1,We=we=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}F.H=Op,l=t(i,n)}while(Na);return l}function $y(){var e=F.H,t=e.useState()[0];return t=typeof t.then=="function"?Il(t):t,e=e.useState()[0],(we!==null?we.memoizedState:null)!==e&&(le.flags|=1024),t}function dc(){var e=rs!==0;return rs=0,e}function fc(e,t,i){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i}function mc(e){if(ls){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ls=!1}Ui=0,We=we=le=null,Na=!1,Ul=rs=0,Ma=null}function vt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return We===null?le.memoizedState=We=e:We=We.next=e,We}function Fe(){if(we===null){var e=le.alternate;e=e!==null?e.memoizedState:null}else e=we.next;var t=We===null?le.memoizedState:We.next;if(t!==null)We=t,we=e;else{if(e===null)throw le.alternate===null?Error(z(467)):Error(z(310));we=e,e={memoizedState:we.memoizedState,baseState:we.baseState,baseQueue:we.baseQueue,queue:we.queue,next:null},We===null?le.memoizedState=We=e:We=We.next=e}return We}function Ms(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Il(e){var t=Ul;return Ul+=1,Ma===null&&(Ma=[]),e=Jm(Ma,e,t),t=le,(We===null?t.memoizedState:We.next)===null&&(t=t.alternate,F.H=t===null||t.memoizedState===null?Lp:xc),e}function ws(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Il(e);if(e.$$typeof===Li)return ft(e)}throw Error(z(438,String(e)))}function pc(e){var t=null,i=le.updateQueue;if(i!==null&&(t=i.memoCache),t==null){var n=le.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),i===null&&(i=Ms(),le.updateQueue=i),i.memoCache=t,i=t.data[t.index],i===void 0)for(i=t.data[t.index]=Array(e),n=0;n<e;n++)i[n]=Ok;return t.index++,i}function Hi(e,t){return typeof t=="function"?t(e):t}function Ur(e){var t=Fe();return gc(t,we,e)}function gc(e,t,i){var n=e.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=i;var a=e.baseQueue,l=n.pending;if(l!==null){if(a!==null){var r=a.next;a.next=l.next,l.next=r}t.baseQueue=a=l,n.pending=null}if(l=e.baseState,a===null)e.memoizedState=l;else{t=a.next;var s=r=null,u=null,o=t,c=!1;do{var h=o.lane&-536870913;if(h!==o.lane?(me&h)===h:(Ui&h)===h){var m=o.revertLane;if(m===0)u!==null&&(u=u.next={lane:0,revertLane:0,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null}),h===Ca&&(c=!0);else if((Ui&m)===m){o=o.next,m===Ca&&(c=!0);continue}else h={lane:0,revertLane:o.revertLane,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},u===null?(s=u=h,r=l):u=u.next=h,le.lanes|=m,bn|=m;h=o.action,jn&&i(l,h),l=o.hasEagerState?o.eagerState:i(l,h)}else m={lane:h,revertLane:o.revertLane,gesture:o.gesture,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},u===null?(s=u=m,r=l):u=u.next=m,le.lanes|=h,bn|=h;o=o.next}while(o!==null&&o!==t);if(u===null?r=l:u.next=s,!Vt(l,e.memoizedState)&&(et=!0,c&&(i=Aa,i!==null)))throw i;e.memoizedState=l,e.baseState=r,e.baseQueue=u,n.lastRenderedState=l}return a===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Tu(e){var t=Fe(),i=t.queue;if(i===null)throw Error(z(311));i.lastRenderedReducer=e;var n=i.dispatch,a=i.pending,l=t.memoizedState;if(a!==null){i.pending=null;var r=a=a.next;do l=e(l,r.action),r=r.next;while(r!==a);Vt(l,t.memoizedState)||(et=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),i.lastRenderedState=l}return[l,n]}function np(e,t,i){var n=le,a=Fe(),l=pe;if(l){if(i===void 0)throw Error(z(407));i=i()}else i=t();var r=!Vt((we||a).memoizedState,i);if(r&&(a.memoizedState=i,et=!0),a=a.queue,hc(rp.bind(null,n,a,e),[e]),a.getSnapshot!==t||r||We!==null&&We.memoizedState.tag&1){if(n.flags|=2048,Ba(9,{destroy:void 0},lp.bind(null,n,a,i,t),null),Oe===null)throw Error(z(349));l||(Ui&127)!==0||ap(n,t,i)}return i}function ap(e,t,i){e.flags|=16384,e={getSnapshot:t,value:i},t=le.updateQueue,t===null?(t=Ms(),le.updateQueue=t,t.stores=[e]):(i=t.stores,i===null?t.stores=[e]:i.push(e))}function lp(e,t,i,n){t.value=i,t.getSnapshot=n,sp(t)&&up(e)}function rp(e,t,i){return i(function(){sp(t)&&up(e)})}function sp(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!Vt(e,i)}catch{return!0}}function up(e){var t=Zn(e,2);t!==null&&Nt(t,e,2)}function yo(e){var t=vt();if(typeof e=="function"){var i=e;if(e=i(),jn){tn(!0);try{i()}finally{tn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hi,lastRenderedState:e},t}function op(e,t,i,n){return e.baseState=i,gc(e,we,typeof n=="function"?n:Hi)}function Qy(e,t,i,n,a){if(Os(e))throw Error(z(485));if(e=t.action,e!==null){var l={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){l.listeners.push(r)}};F.T!==null?i(!0):l.isTransition=!1,n(l),i=t.pending,i===null?(l.next=t.pending=l,cp(t,l)):(l.next=i.next,t.pending=i.next=l)}}function cp(e,t){var i=t.action,n=t.payload,a=e.state;if(t.isTransition){var l=F.T,r={};F.T=r;try{var s=i(a,n),u=F.S;u!==null&&u(r,s),of(e,t,s)}catch(o){bo(e,t,o)}finally{l!==null&&r.types!==null&&(l.types=r.types),F.T=l}}else try{l=i(a,n),of(e,t,l)}catch(o){bo(e,t,o)}}function of(e,t,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(n){cf(e,t,n)},function(n){return bo(e,t,n)}):cf(e,t,i)}function cf(e,t,i){t.status="fulfilled",t.value=i,dp(t),e.state=i,t=e.pending,t!==null&&(i=t.next,i===t?e.pending=null:(i=i.next,t.next=i,cp(e,i)))}function bo(e,t,i){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=i,dp(t),t=t.next;while(t!==n)}e.action=null}function dp(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function fp(e,t){return t}function df(e,t){if(pe){var i=Oe.formState;if(i!==null){e:{var n=le;if(pe){if(He){t:{for(var a=He,l=ti;a.nodeType!==8;){if(!l){a=null;break t}if(a=ni(a.nextSibling),a===null){a=null;break t}}l=a.data,a=l==="F!"||l==="F"?a:null}if(a){He=ni(a.nextSibling),n=a.data==="F!";break e}}kn(n)}n=!1}n&&(t=i[0])}}return i=vt(),i.memoizedState=i.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fp,lastRenderedState:t},i.queue=n,i=Np.bind(null,le,n),n.dispatch=i,n=yo(!1),l=vc.bind(null,le,!1,n.queue),n=vt(),a={state:t,dispatch:null,action:e,pending:null},n.queue=a,i=Qy.bind(null,le,a,l,i),a.dispatch=i,n.memoizedState=e,[t,i,!1]}function ff(e){var t=Fe();return mp(t,we,e)}function mp(e,t,i){if(t=gc(e,t,fp)[0],e=Ur(Hi)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Il(t)}catch(r){throw r===Ga?Ns:r}else n=t;t=Fe();var a=t.queue,l=a.dispatch;return i!==t.memoizedState&&(le.flags|=2048,Ba(9,{destroy:void 0},Jy.bind(null,a,i),null)),[n,l,e]}function Jy(e,t){e.action=t}function mf(e){var t=Fe(),i=we;if(i!==null)return mp(t,i,e);Fe(),t=t.memoizedState,i=Fe();var n=i.queue.dispatch;return i.memoizedState=e,[t,n,!1]}function Ba(e,t,i,n){return e={tag:e,create:i,deps:n,inst:t,next:null},t=le.updateQueue,t===null&&(t=Ms(),le.updateQueue=t),i=t.lastEffect,i===null?t.lastEffect=e.next=e:(n=i.next,i.next=e,e.next=n,t.lastEffect=e),e}function pp(){return Fe().memoizedState}function Hr(e,t,i,n){var a=vt();le.flags|=e,a.memoizedState=Ba(1|t,{destroy:void 0},i,n===void 0?null:n)}function Ls(e,t,i,n){var a=Fe();n=n===void 0?null:n;var l=a.memoizedState.inst;we!==null&&n!==null&&oc(n,we.memoizedState.deps)?a.memoizedState=Ba(t,l,i,n):(le.flags|=e,a.memoizedState=Ba(1|t,l,i,n))}function pf(e,t){Hr(8390656,8,e,t)}function hc(e,t){Ls(2048,8,e,t)}function Fy(e){le.flags|=4;var t=le.updateQueue;if(t===null)t=Ms(),le.updateQueue=t,t.events=[e];else{var i=t.events;i===null?t.events=[e]:i.push(e)}}function gp(e){var t=Fe().memoizedState;return Fy({ref:t,nextImpl:e}),function(){if((Se&2)!==0)throw Error(z(440));return t.impl.apply(void 0,arguments)}}function hp(e,t){return Ls(4,2,e,t)}function kp(e,t){return Ls(4,4,e,t)}function yp(e,t){if(typeof t=="function"){e=e();var i=t(e);return function(){typeof i=="function"?i():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function bp(e,t,i){i=i!=null?i.concat([e]):null,Ls(4,4,yp.bind(null,t,e),i)}function kc(){}function vp(e,t){var i=Fe();t=t===void 0?null:t;var n=i.memoizedState;return t!==null&&oc(t,n[1])?n[0]:(i.memoizedState=[e,t],e)}function xp(e,t){var i=Fe();t=t===void 0?null:t;var n=i.memoizedState;if(t!==null&&oc(t,n[1]))return n[0];if(n=e(),jn){tn(!0);try{e()}finally{tn(!1)}}return i.memoizedState=[n,t],n}function yc(e,t,i){return i===void 0||(Ui&1073741824)!==0&&(me&261930)===0?e.memoizedState=t:(e.memoizedState=i,e=og(),le.lanes|=e,bn|=e,i)}function Sp(e,t,i,n){return Vt(i,t)?i:Ra.current!==null?(e=yc(e,i,n),Vt(e,t)||(et=!0),e):(Ui&42)===0||(Ui&1073741824)!==0&&(me&261930)===0?(et=!0,e.memoizedState=i):(e=og(),le.lanes|=e,bn|=e,t)}function Dp(e,t,i,n,a){var l=De.p;De.p=l!==0&&8>l?l:8;var r=F.T,s={};F.T=s,vc(e,!1,t,i);try{var u=a(),o=F.S;if(o!==null&&o(s,u),u!==null&&typeof u=="object"&&typeof u.then=="function"){var c=Xy(u,n);zl(e,t,c,jt(e))}else zl(e,t,n,jt(e))}catch(h){zl(e,t,{then:function(){},status:"rejected",reason:h},jt())}finally{De.p=l,r!==null&&s.types!==null&&(r.types=s.types),F.T=r}}function Wy(){}function vo(e,t,i,n){if(e.tag!==5)throw Error(z(476));var a=Ep(e).queue;Dp(e,a,t,Cn,i===null?Wy:function(){return zp(e),i(n)})}function Ep(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Cn,baseState:Cn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hi,lastRenderedState:Cn},next:null};var i={};return t.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hi,lastRenderedState:i},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function zp(e){var t=Ep(e);t.next===null&&(t=e.alternate.memoizedState),zl(e,t.next.queue,{},jt())}function bc(){return ft(Vl)}function Ap(){return Fe().memoizedState}function Tp(){return Fe().memoizedState}function Iy(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var i=jt();e=on(i);var n=cn(t,e,i);n!==null&&(Nt(n,t,i),Sl(n,t,i)),t={cache:ac()},e.payload=t;return}t=t.return}}function Py(e,t,i){var n=jt();i={lane:n,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Os(e)?Mp(t,i):(i=ec(e,t,i,n),i!==null&&(Nt(i,e,n),wp(i,t,n)))}function Np(e,t,i){var n=jt();zl(e,t,i,n)}function zl(e,t,i,n){var a={lane:n,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Os(e))Mp(t,a);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var r=t.lastRenderedState,s=l(r,i);if(a.hasEagerState=!0,a.eagerState=s,Vt(s,r))return Ts(e,t,a,0),Oe===null&&As(),!1}catch{}if(i=ec(e,t,a,n),i!==null)return Nt(i,e,n),wp(i,t,n),!0}return!1}function vc(e,t,i,n){if(n={lane:2,revertLane:Mc(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Os(e)){if(t)throw Error(z(479))}else t=ec(e,i,n,2),t!==null&&Nt(t,e,2)}function Os(e){var t=e.alternate;return e===le||t!==null&&t===le}function Mp(e,t){Na=ls=!0;var i=e.pending;i===null?t.next=t:(t.next=i.next,i.next=t),e.pending=t}function wp(e,t,i){if((i&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,i|=n,t.lanes=i,gm(e,i)}}var Hl={readContext:ft,use:ws,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useLayoutEffect:$e,useInsertionEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useSyncExternalStore:$e,useId:$e,useHostTransitionStatus:$e,useFormState:$e,useActionState:$e,useOptimistic:$e,useMemoCache:$e,useCacheRefresh:$e};Hl.useEffectEvent=$e;var Lp={readContext:ft,use:ws,useCallback:function(e,t){return vt().memoizedState=[e,t===void 0?null:t],e},useContext:ft,useEffect:pf,useImperativeHandle:function(e,t,i){i=i!=null?i.concat([e]):null,Hr(4194308,4,yp.bind(null,t,e),i)},useLayoutEffect:function(e,t){return Hr(4194308,4,e,t)},useInsertionEffect:function(e,t){Hr(4,2,e,t)},useMemo:function(e,t){var i=vt();t=t===void 0?null:t;var n=e();if(jn){tn(!0);try{e()}finally{tn(!1)}}return i.memoizedState=[n,t],n},useReducer:function(e,t,i){var n=vt();if(i!==void 0){var a=i(t);if(jn){tn(!0);try{i(t)}finally{tn(!1)}}}else a=t;return n.memoizedState=n.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},n.queue=e,e=e.dispatch=Py.bind(null,le,e),[n.memoizedState,e]},useRef:function(e){var t=vt();return e={current:e},t.memoizedState=e},useState:function(e){e=yo(e);var t=e.queue,i=Np.bind(null,le,t);return t.dispatch=i,[e.memoizedState,i]},useDebugValue:kc,useDeferredValue:function(e,t){var i=vt();return yc(i,e,t)},useTransition:function(){var e=yo(!1);return e=Dp.bind(null,le,e.queue,!0,!1),vt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,i){var n=le,a=vt();if(pe){if(i===void 0)throw Error(z(407));i=i()}else{if(i=t(),Oe===null)throw Error(z(349));(me&127)!==0||ap(n,t,i)}a.memoizedState=i;var l={value:i,getSnapshot:t};return a.queue=l,pf(rp.bind(null,n,l,e),[e]),n.flags|=2048,Ba(9,{destroy:void 0},lp.bind(null,n,l,i,t),null),i},useId:function(){var e=vt(),t=Oe.identifierPrefix;if(pe){var i=mi,n=fi;i=(n&~(1<<32-Kt(n)-1)).toString(32)+i,t="_"+t+"R_"+i,i=rs++,0<i&&(t+="H"+i.toString(32)),t+="_"}else i=Zy++,t="_"+t+"r_"+i.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:bc,useFormState:df,useActionState:df,useOptimistic:function(e){var t=vt();t.memoizedState=t.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=i,t=vc.bind(null,le,!0,i),i.dispatch=t,[e,t]},useMemoCache:pc,useCacheRefresh:function(){return vt().memoizedState=Iy.bind(null,le)},useEffectEvent:function(e){var t=vt(),i={impl:e};return t.memoizedState=i,function(){if((Se&2)!==0)throw Error(z(440));return i.impl.apply(void 0,arguments)}}},xc={readContext:ft,use:ws,useCallback:vp,useContext:ft,useEffect:hc,useImperativeHandle:bp,useInsertionEffect:hp,useLayoutEffect:kp,useMemo:xp,useReducer:Ur,useRef:pp,useState:function(){return Ur(Hi)},useDebugValue:kc,useDeferredValue:function(e,t){var i=Fe();return Sp(i,we.memoizedState,e,t)},useTransition:function(){var e=Ur(Hi)[0],t=Fe().memoizedState;return[typeof e=="boolean"?e:Il(e),t]},useSyncExternalStore:np,useId:Ap,useHostTransitionStatus:bc,useFormState:ff,useActionState:ff,useOptimistic:function(e,t){var i=Fe();return op(i,we,e,t)},useMemoCache:pc,useCacheRefresh:Tp};xc.useEffectEvent=gp;var Op={readContext:ft,use:ws,useCallback:vp,useContext:ft,useEffect:hc,useImperativeHandle:bp,useInsertionEffect:hp,useLayoutEffect:kp,useMemo:xp,useReducer:Tu,useRef:pp,useState:function(){return Tu(Hi)},useDebugValue:kc,useDeferredValue:function(e,t){var i=Fe();return we===null?yc(i,e,t):Sp(i,we.memoizedState,e,t)},useTransition:function(){var e=Tu(Hi)[0],t=Fe().memoizedState;return[typeof e=="boolean"?e:Il(e),t]},useSyncExternalStore:np,useId:Ap,useHostTransitionStatus:bc,useFormState:mf,useActionState:mf,useOptimistic:function(e,t){var i=Fe();return we!==null?op(i,we,e,t):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:pc,useCacheRefresh:Tp};Op.useEffectEvent=gp;function Nu(e,t,i,n){t=e.memoizedState,i=i(n,t),i=i==null?t:Ke({},t,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var xo={enqueueSetState:function(e,t,i){e=e._reactInternals;var n=jt(),a=on(n);a.payload=t,i!=null&&(a.callback=i),t=cn(e,a,n),t!==null&&(Nt(t,e,n),Sl(t,e,n))},enqueueReplaceState:function(e,t,i){e=e._reactInternals;var n=jt(),a=on(n);a.tag=1,a.payload=t,i!=null&&(a.callback=i),t=cn(e,a,n),t!==null&&(Nt(t,e,n),Sl(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var i=jt(),n=on(i);n.tag=2,t!=null&&(n.callback=t),t=cn(e,n,i),t!==null&&(Nt(t,e,i),Sl(t,e,i))}};function gf(e,t,i,n,a,l,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,r):t.prototype&&t.prototype.isPureReactComponent?!Rl(i,n)||!Rl(a,l):!0}function hf(e,t,i,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(i,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(i,n),t.state!==e&&xo.enqueueReplaceState(t,t.state,null)}function Vn(e,t){var i=t;if("ref"in t){i={};for(var n in t)n!=="ref"&&(i[n]=t[n])}if(e=e.defaultProps){i===t&&(i=Ke({},i));for(var a in e)i[a]===void 0&&(i[a]=e[a])}return i}function Cp(e){Ir(e)}function Rp(e){console.error(e)}function Bp(e){Ir(e)}function ss(e,t){try{var i=e.onUncaughtError;i(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function kf(e,t,i){try{var n=e.onCaughtError;n(i.value,{componentStack:i.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function So(e,t,i){return i=on(i),i.tag=3,i.payload={element:null},i.callback=function(){ss(e,t)},i}function _p(e){return e=on(e),e.tag=3,e}function Yp(e,t,i,n){var a=i.type.getDerivedStateFromError;if(typeof a=="function"){var l=n.value;e.payload=function(){return a(l)},e.callback=function(){kf(t,i,n)}}var r=i.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){kf(t,i,n),typeof a!="function"&&(dn===null?dn=new Set([this]):dn.add(this));var s=n.stack;this.componentDidCatch(n.value,{componentStack:s!==null?s:""})})}function e0(e,t,i,n,a){if(i.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=i.alternate,t!==null&&qa(t,i,a,!0),i=qt.current,i!==null){switch(i.tag){case 31:case 13:return ii===null?fs():i.alternate===null&&Qe===0&&(Qe=3),i.flags&=-257,i.flags|=65536,i.lanes=a,n===is?i.flags|=16384:(t=i.updateQueue,t===null?i.updateQueue=new Set([n]):t.add(n),Hu(e,n,a)),!1;case 22:return i.flags|=65536,n===is?i.flags|=16384:(t=i.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},i.updateQueue=t):(i=t.retryQueue,i===null?t.retryQueue=new Set([n]):i.add(n)),Hu(e,n,a)),!1}throw Error(z(435,i.tag))}return Hu(e,n,a),fs(),!1}if(pe)return t=qt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,n!==uo&&(e=Error(z(422),{cause:n}),_l(ei(e,i)))):(n!==uo&&(t=Error(z(423),{cause:n}),_l(ei(t,i))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,n=ei(n,i),a=So(e.stateNode,n,a),Au(e,a),Qe!==4&&(Qe=2)),!1;var l=Error(z(520),{cause:n});if(l=ei(l,i),Nl===null?Nl=[l]:Nl.push(l),Qe!==4&&(Qe=2),t===null)return!0;n=ei(n,i),i=t;do{switch(i.tag){case 3:return i.flags|=65536,e=a&-a,i.lanes|=e,e=So(i.stateNode,n,e),Au(i,e),!1;case 1:if(t=i.type,l=i.stateNode,(i.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(dn===null||!dn.has(l))))return i.flags|=65536,a&=-a,i.lanes|=a,a=_p(a),Yp(a,e,i,n),Au(i,a),!1}i=i.return}while(i!==null);return!1}var Sc=Error(z(461)),et=!1;function ot(e,t,i,n){t.child=e===null?Wm(t,null,i,n):Kn(t,e.child,i,n)}function yf(e,t,i,n,a){i=i.render;var l=t.ref;if("ref"in n){var r={};for(var s in n)s!=="ref"&&(r[s]=n[s])}else r=n;return Hn(t),n=cc(e,t,i,r,l,a),s=dc(),e!==null&&!et?(fc(e,t,a),Ki(e,t,a)):(pe&&s&&ic(t),t.flags|=1,ot(e,t,n,a),t.child)}function bf(e,t,i,n,a){if(e===null){var l=i.type;return typeof l=="function"&&!tc(l)&&l.defaultProps===void 0&&i.compare===null?(t.tag=15,t.type=l,Up(e,t,l,n,a)):(e=_r(i.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!Dc(e,a)){var r=l.memoizedProps;if(i=i.compare,i=i!==null?i:Rl,i(r,n)&&e.ref===t.ref)return Ki(e,t,a)}return t.flags|=1,e=Ri(l,n),e.ref=t.ref,e.return=t,t.child=e}function Up(e,t,i,n,a){if(e!==null){var l=e.memoizedProps;if(Rl(l,n)&&e.ref===t.ref)if(et=!1,t.pendingProps=n=l,Dc(e,a))(e.flags&131072)!==0&&(et=!0);else return t.lanes=e.lanes,Ki(e,t,a)}return Do(e,t,i,n,a)}function Hp(e,t,i,n){var a=n.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|i:i,e!==null){for(n=t.child=e.child,a=0;n!==null;)a=a|n.lanes|n.childLanes,n=n.sibling;n=a&~l}else n=0,t.child=null;return vf(e,t,l,i,n)}if((i&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Yr(t,l!==null?l.cachePool:null),l!==null?uf(t,l):ho(),ep(t);else return n=t.lanes=536870912,vf(e,t,l!==null?l.baseLanes|i:i,i,n)}else l!==null?(Yr(t,l.cachePool),uf(t,l),Pi(t),t.memoizedState=null):(e!==null&&Yr(t,null),ho(),Pi(t));return ot(e,t,a,i),t.child}function hl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function vf(e,t,i,n,a){var l=lc();return l=l===null?null:{parent:Pe._currentValue,pool:l},t.memoizedState={baseLanes:i,cachePool:l},e!==null&&Yr(t,null),ho(),ep(t),e!==null&&qa(e,t,n,!0),t.childLanes=a,null}function Kr(e,t){return t=us({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function xf(e,t,i){return Kn(t,e.child,null,i),e=Kr(t,t.pendingProps),e.flags|=2,Bt(t),t.memoizedState=null,e}function t0(e,t,i){var n=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(pe){if(n.mode==="hidden")return e=Kr(t,n),t.lanes=536870912,hl(null,e);if(ko(t),(e=He)?(e=Lg(e,ti),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:hn!==null?{id:fi,overflow:mi}:null,retryLane:536870912,hydrationErrors:null},i=Gm(e),i.return=t,t.child=i,dt=t,He=null)):e=null,e===null)throw kn(t);return t.lanes=536870912,null}return Kr(t,n)}var l=e.memoizedState;if(l!==null){var r=l.dehydrated;if(ko(t),a)if(t.flags&256)t.flags&=-257,t=xf(e,t,i);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(z(558));else if(et||qa(e,t,i,!1),a=(i&e.childLanes)!==0,et||a){if(n=Oe,n!==null&&(r=hm(n,i),r!==0&&r!==l.retryLane))throw l.retryLane=r,Zn(e,r),Nt(n,e,r),Sc;fs(),t=xf(e,t,i)}else e=l.treeContext,He=ni(r.nextSibling),dt=t,pe=!0,un=null,ti=!1,e!==null&&Zm(t,e),t=Kr(t,n),t.flags|=4096;return t}return e=Ri(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function jr(e,t){var i=t.ref;if(i===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(z(284));(e===null||e.ref!==i)&&(t.flags|=4194816)}}function Do(e,t,i,n,a){return Hn(t),i=cc(e,t,i,n,void 0,a),n=dc(),e!==null&&!et?(fc(e,t,a),Ki(e,t,a)):(pe&&n&&ic(t),t.flags|=1,ot(e,t,i,a),t.child)}function Sf(e,t,i,n,a,l){return Hn(t),t.updateQueue=null,i=ip(t,n,i,a),tp(e),n=dc(),e!==null&&!et?(fc(e,t,l),Ki(e,t,l)):(pe&&n&&ic(t),t.flags|=1,ot(e,t,i,l),t.child)}function Df(e,t,i,n,a){if(Hn(t),t.stateNode===null){var l=ba,r=i.contextType;typeof r=="object"&&r!==null&&(l=ft(r)),l=new i(n,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=xo,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=n,l.state=t.memoizedState,l.refs={},sc(t),r=i.contextType,l.context=typeof r=="object"&&r!==null?ft(r):ba,l.state=t.memoizedState,r=i.getDerivedStateFromProps,typeof r=="function"&&(Nu(t,i,r,n),l.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(r=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),r!==l.state&&xo.enqueueReplaceState(l,l.state,null),El(t,n,l,a),Dl(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){l=t.stateNode;var s=t.memoizedProps,u=Vn(i,s);l.props=u;var o=l.context,c=i.contextType;r=ba,typeof c=="object"&&c!==null&&(r=ft(c));var h=i.getDerivedStateFromProps;c=typeof h=="function"||typeof l.getSnapshotBeforeUpdate=="function",s=t.pendingProps!==s,c||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s||o!==r)&&hf(t,l,n,r),Fi=!1;var m=t.memoizedState;l.state=m,El(t,n,l,a),Dl(),o=t.memoizedState,s||m!==o||Fi?(typeof h=="function"&&(Nu(t,i,h,n),o=t.memoizedState),(u=Fi||gf(t,i,u,n,m,o,r))?(c||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=o),l.props=n,l.state=o,l.context=r,n=u):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,po(e,t),r=t.memoizedProps,c=Vn(i,r),l.props=c,h=t.pendingProps,m=l.context,o=i.contextType,u=ba,typeof o=="object"&&o!==null&&(u=ft(o)),s=i.getDerivedStateFromProps,(o=typeof s=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(r!==h||m!==u)&&hf(t,l,n,u),Fi=!1,m=t.memoizedState,l.state=m,El(t,n,l,a),Dl();var g=t.memoizedState;r!==h||m!==g||Fi||e!==null&&e.dependencies!==null&&ts(e.dependencies)?(typeof s=="function"&&(Nu(t,i,s,n),g=t.memoizedState),(c=Fi||gf(t,i,c,n,m,g,u)||e!==null&&e.dependencies!==null&&ts(e.dependencies))?(o||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,g,u),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,g,u)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=g),l.props=n,l.state=g,l.context=u,n=c):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),n=!1)}return l=n,jr(e,t),n=(t.flags&128)!==0,l||n?(l=t.stateNode,i=n&&typeof i.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&n?(t.child=Kn(t,e.child,null,a),t.child=Kn(t,null,i,a)):ot(e,t,i,a),t.memoizedState=l.state,e=t.child):e=Ki(e,t,a),e}function Ef(e,t,i,n){return Un(),t.flags|=256,ot(e,t,i,n),t.child}var Mu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wu(e){return{baseLanes:e,cachePool:Qm()}}function Lu(e,t,i){return e=e!==null?e.childLanes&~i:0,t&&(e|=Yt),e}function Kp(e,t,i){var n=t.pendingProps,a=!1,l=(t.flags&128)!==0,r;if((r=l)||(r=e!==null&&e.memoizedState===null?!1:(Je.current&2)!==0),r&&(a=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(pe){if(a?Ii(t):Pi(t),(e=He)?(e=Lg(e,ti),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:hn!==null?{id:fi,overflow:mi}:null,retryLane:536870912,hydrationErrors:null},i=Gm(e),i.return=t,t.child=i,dt=t,He=null)):e=null,e===null)throw kn(t);return Yo(e)?t.lanes=32:t.lanes=536870912,null}var s=n.children;return n=n.fallback,a?(Pi(t),a=t.mode,s=us({mode:"hidden",children:s},a),n=Rn(n,a,i,null),s.return=t,n.return=t,s.sibling=n,t.child=s,n=t.child,n.memoizedState=wu(i),n.childLanes=Lu(e,r,i),t.memoizedState=Mu,hl(null,n)):(Ii(t),Eo(t,s))}var u=e.memoizedState;if(u!==null&&(s=u.dehydrated,s!==null)){if(l)t.flags&256?(Ii(t),t.flags&=-257,t=Ou(e,t,i)):t.memoizedState!==null?(Pi(t),t.child=e.child,t.flags|=128,t=null):(Pi(t),s=n.fallback,a=t.mode,n=us({mode:"visible",children:n.children},a),s=Rn(s,a,i,null),s.flags|=2,n.return=t,s.return=t,n.sibling=s,t.child=n,Kn(t,e.child,null,i),n=t.child,n.memoizedState=wu(i),n.childLanes=Lu(e,r,i),t.memoizedState=Mu,t=hl(null,n));else if(Ii(t),Yo(s)){if(r=s.nextSibling&&s.nextSibling.dataset,r)var o=r.dgst;r=o,n=Error(z(419)),n.stack="",n.digest=r,_l({value:n,source:null,stack:null}),t=Ou(e,t,i)}else if(et||qa(e,t,i,!1),r=(i&e.childLanes)!==0,et||r){if(r=Oe,r!==null&&(n=hm(r,i),n!==0&&n!==u.retryLane))throw u.retryLane=n,Zn(e,n),Nt(r,e,n),Sc;_o(s)||fs(),t=Ou(e,t,i)}else _o(s)?(t.flags|=192,t.child=e.child,t=null):(e=u.treeContext,He=ni(s.nextSibling),dt=t,pe=!0,un=null,ti=!1,e!==null&&Zm(t,e),t=Eo(t,n.children),t.flags|=4096);return t}return a?(Pi(t),s=n.fallback,a=t.mode,u=e.child,o=u.sibling,n=Ri(u,{mode:"hidden",children:n.children}),n.subtreeFlags=u.subtreeFlags&65011712,o!==null?s=Ri(o,s):(s=Rn(s,a,i,null),s.flags|=2),s.return=t,n.return=t,n.sibling=s,t.child=n,hl(null,n),n=t.child,s=e.child.memoizedState,s===null?s=wu(i):(a=s.cachePool,a!==null?(u=Pe._currentValue,a=a.parent!==u?{parent:u,pool:u}:a):a=Qm(),s={baseLanes:s.baseLanes|i,cachePool:a}),n.memoizedState=s,n.childLanes=Lu(e,r,i),t.memoizedState=Mu,hl(e.child,n)):(Ii(t),i=e.child,e=i.sibling,i=Ri(i,{mode:"visible",children:n.children}),i.return=t,i.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=i,t.memoizedState=null,i)}function Eo(e,t){return t=us({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function us(e,t){return e=_t(22,e,null,t),e.lanes=0,e}function Ou(e,t,i){return Kn(t,e.child,null,i),e=Eo(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function zf(e,t,i){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),co(e.return,t,i)}function Cu(e,t,i,n,a,l){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:i,tailMode:a,treeForkCount:l}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=i,r.tailMode=a,r.treeForkCount=l)}function jp(e,t,i){var n=t.pendingProps,a=n.revealOrder,l=n.tail;n=n.children;var r=Je.current,s=(r&2)!==0;if(s?(r=r&1|2,t.flags|=128):r&=1,Re(Je,r),ot(e,t,n,i),n=pe?Bl:0,!s&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&zf(e,i,t);else if(e.tag===19)zf(e,i,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"forwards":for(i=t.child,a=null;i!==null;)e=i.alternate,e!==null&&as(e)===null&&(a=i),i=i.sibling;i=a,i===null?(a=t.child,t.child=null):(a=i.sibling,i.sibling=null),Cu(t,!1,a,i,l,n);break;case"backwards":case"unstable_legacy-backwards":for(i=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&as(e)===null){t.child=a;break}e=a.sibling,a.sibling=i,i=a,a=e}Cu(t,!0,i,null,l,n);break;case"together":Cu(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function Ki(e,t,i){if(e!==null&&(t.dependencies=e.dependencies),bn|=t.lanes,(i&t.childLanes)===0)if(e!==null){if(qa(e,t,i,!1),(i&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,i=Ri(e,e.pendingProps),t.child=i,i.return=t;e.sibling!==null;)e=e.sibling,i=i.sibling=Ri(e,e.pendingProps),i.return=t;i.sibling=null}return t.child}function Dc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ts(e)))}function i0(e,t,i){switch(t.tag){case 3:Qr(t,t.stateNode.containerInfo),Wi(t,Pe,e.memoizedState.cache),Un();break;case 27:case 5:Wu(t);break;case 4:Qr(t,t.stateNode.containerInfo);break;case 10:Wi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ko(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(Ii(t),t.flags|=128,null):(i&t.child.childLanes)!==0?Kp(e,t,i):(Ii(t),e=Ki(e,t,i),e!==null?e.sibling:null);Ii(t);break;case 19:var a=(e.flags&128)!==0;if(n=(i&t.childLanes)!==0,n||(qa(e,t,i,!1),n=(i&t.childLanes)!==0),a){if(n)return jp(e,t,i);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Re(Je,Je.current),n)break;return null;case 22:return t.lanes=0,Hp(e,t,i,t.pendingProps);case 24:Wi(t,Pe,e.memoizedState.cache)}return Ki(e,t,i)}function Vp(e,t,i){if(e!==null)if(e.memoizedProps!==t.pendingProps)et=!0;else{if(!Dc(e,i)&&(t.flags&128)===0)return et=!1,i0(e,t,i);et=(e.flags&131072)!==0}else et=!1,pe&&(t.flags&1048576)!==0&&Xm(t,Bl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Ln(t.elementType),t.type=e,typeof e=="function")tc(e)?(n=Vn(e,n),t.tag=1,t=Df(null,t,e,n,i)):(t.tag=0,t=Do(null,t,e,n,i));else{if(e!=null){var a=e.$$typeof;if(a===jo){t.tag=11,t=yf(null,t,e,n,i);break e}else if(a===Vo){t.tag=14,t=bf(null,t,e,n,i);break e}}throw t=Ju(e)||e,Error(z(306,t,""))}}return t;case 0:return Do(e,t,t.type,t.pendingProps,i);case 1:return n=t.type,a=Vn(n,t.pendingProps),Df(e,t,n,a,i);case 3:e:{if(Qr(t,t.stateNode.containerInfo),e===null)throw Error(z(387));n=t.pendingProps;var l=t.memoizedState;a=l.element,po(e,t),El(t,n,null,i);var r=t.memoizedState;if(n=r.cache,Wi(t,Pe,n),n!==l.cache&&fo(t,[Pe],i,!0),Dl(),n=r.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=Ef(e,t,n,i);break e}else if(n!==a){a=ei(Error(z(424)),t),_l(a),t=Ef(e,t,n,i);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,He=ni(e.firstChild),dt=t,pe=!0,un=null,ti=!0,i=Wm(t,null,n,i),t.child=i;i;)i.flags=i.flags&-3|4096,i=i.sibling;else{if(Un(),n===a){t=Ki(e,t,i);break e}ot(e,t,n,i)}t=t.child}return t;case 26:return jr(e,t),e===null?(i=$f(t.type,null,t.pendingProps,null))?t.memoizedState=i:pe||(i=t.type,e=t.pendingProps,n=hs(sn.current).createElement(i),n[ct]=t,n[Mt]=e,mt(n,i,e),rt(n),t.stateNode=n):t.memoizedState=$f(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Wu(t),e===null&&pe&&(n=t.stateNode=Og(t.type,t.pendingProps,sn.current),dt=t,ti=!0,a=He,xn(t.type)?(Uo=a,He=ni(n.firstChild)):He=a),ot(e,t,t.pendingProps.children,i),jr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&pe&&((a=n=He)&&(n=w0(n,t.type,t.pendingProps,ti),n!==null?(t.stateNode=n,dt=t,He=ni(n.firstChild),ti=!1,a=!0):a=!1),a||kn(t)),Wu(t),a=t.type,l=t.pendingProps,r=e!==null?e.memoizedProps:null,n=l.children,Ro(a,l)?n=null:r!==null&&Ro(a,r)&&(t.flags|=32),t.memoizedState!==null&&(a=cc(e,t,$y,null,null,i),Vl._currentValue=a),jr(e,t),ot(e,t,n,i),t.child;case 6:return e===null&&pe&&((e=i=He)&&(i=L0(i,t.pendingProps,ti),i!==null?(t.stateNode=i,dt=t,He=null,e=!0):e=!1),e||kn(t)),null;case 13:return Kp(e,t,i);case 4:return Qr(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Kn(t,null,n,i):ot(e,t,n,i),t.child;case 11:return yf(e,t,t.type,t.pendingProps,i);case 7:return ot(e,t,t.pendingProps,i),t.child;case 8:return ot(e,t,t.pendingProps.children,i),t.child;case 12:return ot(e,t,t.pendingProps.children,i),t.child;case 10:return n=t.pendingProps,Wi(t,t.type,n.value),ot(e,t,n.children,i),t.child;case 9:return a=t.type._context,n=t.pendingProps.children,Hn(t),a=ft(a),n=n(a),t.flags|=1,ot(e,t,n,i),t.child;case 14:return bf(e,t,t.type,t.pendingProps,i);case 15:return Up(e,t,t.type,t.pendingProps,i);case 19:return jp(e,t,i);case 31:return t0(e,t,i);case 22:return Hp(e,t,i,t.pendingProps);case 24:return Hn(t),n=ft(Pe),e===null?(a=lc(),a===null&&(a=Oe,l=ac(),a.pooledCache=l,l.refCount++,l!==null&&(a.pooledCacheLanes|=i),a=l),t.memoizedState={parent:n,cache:a},sc(t),Wi(t,Pe,a)):((e.lanes&i)!==0&&(po(e,t),El(t,null,null,i),Dl()),a=e.memoizedState,l=t.memoizedState,a.parent!==n?(a={parent:n,cache:n},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Wi(t,Pe,n)):(n=l.cache,Wi(t,Pe,n),n!==a.cache&&fo(t,[Pe],i,!0))),ot(e,t,t.pendingProps.children,i),t.child;case 29:throw t.pendingProps}throw Error(z(156,t.tag))}function zi(e){e.flags|=4}function Ru(e,t,i,n,a){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(fg())e.flags|=8192;else throw _n=is,rc}else e.flags&=-16777217}function Af(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Bg(t))if(fg())e.flags|=8192;else throw _n=is,rc}function zr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?mm():536870912,e.lanes|=t,_a|=t)}function ol(e,t){if(!pe)switch(e.tailMode){case"hidden":t=e.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e.tail=null:i.sibling=null;break;case"collapsed":i=e.tail;for(var n=null;i!==null;)i.alternate!==null&&(n=i),i=i.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,i=0,n=0;if(t)for(var a=e.child;a!==null;)i|=a.lanes|a.childLanes,n|=a.subtreeFlags&65011712,n|=a.flags&65011712,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)i|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=i,t}function n0(e,t,i){var n=t.pendingProps;switch(nc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(t),null;case 1:return Ue(t),null;case 3:return i=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Bi(Pe),wa(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(sa(t)?zi(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,zu())),Ue(t),null;case 26:var a=t.type,l=t.memoizedState;return e===null?(zi(t),l!==null?(Ue(t),Af(t,l)):(Ue(t),Ru(t,a,null,n,i))):l?l!==e.memoizedState?(zi(t),Ue(t),Af(t,l)):(Ue(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&zi(t),Ue(t),Ru(t,a,e,n,i)),null;case 27:if(Jr(t),i=sn.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&zi(t);else{if(!n){if(t.stateNode===null)throw Error(z(166));return Ue(t),null}e=gi.current,sa(t)?ef(t,e):(e=Og(a,n,i),t.stateNode=e,zi(t))}return Ue(t),null;case 5:if(Jr(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&zi(t);else{if(!n){if(t.stateNode===null)throw Error(z(166));return Ue(t),null}if(l=gi.current,sa(t))ef(t,l);else{var r=hs(sn.current);switch(l){case 1:l=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:l=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":l=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":l=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":l=r.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?l.multiple=!0:n.size&&(l.size=n.size);break;default:l=typeof n.is=="string"?r.createElement(a,{is:n.is}):r.createElement(a)}}l[ct]=t,l[Mt]=n;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)l.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=l;e:switch(mt(l,a,n),a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&zi(t)}}return Ue(t),Ru(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,i),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&zi(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(z(166));if(e=sn.current,sa(t)){if(e=t.stateNode,i=t.memoizedProps,n=null,a=dt,a!==null)switch(a.tag){case 27:case 5:n=a.memoizedProps}e[ct]=t,e=!!(e.nodeValue===i||n!==null&&n.suppressHydrationWarning===!0||Ng(e.nodeValue,i)),e||kn(t,!0)}else e=hs(e).createTextNode(n),e[ct]=t,t.stateNode=e}return Ue(t),null;case 31:if(i=t.memoizedState,e===null||e.memoizedState!==null){if(n=sa(t),i!==null){if(e===null){if(!n)throw Error(z(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(557));e[ct]=t}else Un(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),e=!1}else i=zu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),e=!0;if(!e)return t.flags&256?(Bt(t),t):(Bt(t),null);if((t.flags&128)!==0)throw Error(z(558))}return Ue(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=sa(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(z(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(z(317));a[ct]=t}else Un(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),a=!1}else a=zu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Bt(t),t):(Bt(t),null)}return Bt(t),(t.flags&128)!==0?(t.lanes=i,t):(i=n!==null,e=e!==null&&e.memoizedState!==null,i&&(n=t.child,a=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(a=n.alternate.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==a&&(n.flags|=2048)),i!==e&&i&&(t.child.flags|=8192),zr(t,t.updateQueue),Ue(t),null);case 4:return wa(),e===null&&wc(t.stateNode.containerInfo),Ue(t),null;case 10:return Bi(t.type),Ue(t),null;case 19:if(st(Je),n=t.memoizedState,n===null)return Ue(t),null;if(a=(t.flags&128)!==0,l=n.rendering,l===null)if(a)ol(n,!1);else{if(Qe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=as(e),l!==null){for(t.flags|=128,ol(n,!1),e=l.updateQueue,t.updateQueue=e,zr(t,e),t.subtreeFlags=0,e=i,i=t.child;i!==null;)qm(i,e),i=i.sibling;return Re(Je,Je.current&1|2),pe&&Mi(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Ut()>cs&&(t.flags|=128,a=!0,ol(n,!1),t.lanes=4194304)}else{if(!a)if(e=as(l),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,zr(t,e),ol(n,!0),n.tail===null&&n.tailMode==="hidden"&&!l.alternate&&!pe)return Ue(t),null}else 2*Ut()-n.renderingStartTime>cs&&i!==536870912&&(t.flags|=128,a=!0,ol(n,!1),t.lanes=4194304);n.isBackwards?(l.sibling=t.child,t.child=l):(e=n.last,e!==null?e.sibling=l:t.child=l,n.last=l)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Ut(),e.sibling=null,i=Je.current,Re(Je,a?i&1|2:i&1),pe&&Mi(t,n.treeForkCount),e):(Ue(t),null);case 22:case 23:return Bt(t),uc(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(i&536870912)!==0&&(t.flags&128)===0&&(Ue(t),t.subtreeFlags&6&&(t.flags|=8192)):Ue(t),i=t.updateQueue,i!==null&&zr(t,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==i&&(t.flags|=2048),e!==null&&st(Bn),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Bi(Pe),Ue(t),null;case 25:return null;case 30:return null}throw Error(z(156,t.tag))}function a0(e,t){switch(nc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Bi(Pe),wa(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Jr(t),null;case 31:if(t.memoizedState!==null){if(Bt(t),t.alternate===null)throw Error(z(340));Un()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Bt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));Un()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return st(Je),null;case 4:return wa(),null;case 10:return Bi(t.type),null;case 22:case 23:return Bt(t),uc(),e!==null&&st(Bn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Bi(Pe),null;case 25:return null;default:return null}}function qp(e,t){switch(nc(t),t.tag){case 3:Bi(Pe),wa();break;case 26:case 27:case 5:Jr(t);break;case 4:wa();break;case 31:t.memoizedState!==null&&Bt(t);break;case 13:Bt(t);break;case 19:st(Je);break;case 10:Bi(t.type);break;case 22:case 23:Bt(t),uc(),e!==null&&st(Bn);break;case 24:Bi(Pe)}}function Pl(e,t){try{var i=t.updateQueue,n=i!==null?i.lastEffect:null;if(n!==null){var a=n.next;i=a;do{if((i.tag&e)===e){n=void 0;var l=i.create,r=i.inst;n=l(),r.destroy=n}i=i.next}while(i!==a)}}catch(s){Ne(t,t.return,s)}}function yn(e,t,i){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){var r=n.inst,s=r.destroy;if(s!==void 0){r.destroy=void 0,a=t;var u=i,o=s;try{o()}catch(c){Ne(a,u,c)}}}n=n.next}while(n!==l)}}catch(c){Ne(t,t.return,c)}}function Gp(e){var t=e.updateQueue;if(t!==null){var i=e.stateNode;try{Pm(t,i)}catch(n){Ne(e,e.return,n)}}}function Xp(e,t,i){i.props=Vn(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(n){Ne(e,t,n)}}function Al(e,t){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof i=="function"?e.refCleanup=i(n):i.current=n}}catch(a){Ne(e,t,a)}}function pi(e,t){var i=e.ref,n=e.refCleanup;if(i!==null)if(typeof n=="function")try{n()}catch(a){Ne(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(a){Ne(e,t,a)}else i.current=null}function Zp(e){var t=e.type,i=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":i.autoFocus&&n.focus();break e;case"img":i.src?n.src=i.src:i.srcSet&&(n.srcset=i.srcSet)}}catch(a){Ne(e,e.return,a)}}function Bu(e,t,i){try{var n=e.stateNode;E0(n,e.type,i,t),n[Mt]=t}catch(a){Ne(e,e.return,a)}}function $p(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&xn(e.type)||e.tag===4}function _u(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||$p(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&xn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zo(e,t,i){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(e,t):(t=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,t.appendChild(e),i=i._reactRootContainer,i!=null||t.onclick!==null||(t.onclick=Oi));else if(n!==4&&(n===27&&xn(e.type)&&(i=e.stateNode,t=null),e=e.child,e!==null))for(zo(e,t,i),e=e.sibling;e!==null;)zo(e,t,i),e=e.sibling}function os(e,t,i){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?i.insertBefore(e,t):i.appendChild(e);else if(n!==4&&(n===27&&xn(e.type)&&(i=e.stateNode),e=e.child,e!==null))for(os(e,t,i),e=e.sibling;e!==null;)os(e,t,i),e=e.sibling}function Qp(e){var t=e.stateNode,i=e.memoizedProps;try{for(var n=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);mt(t,n,i),t[ct]=e,t[Mt]=i}catch(l){Ne(e,e.return,l)}}var wi=!1,Ie=!1,Yu=!1,Tf=typeof WeakSet=="function"?WeakSet:Set,lt=null;function l0(e,t){if(e=e.containerInfo,Oo=vs,e=Bm(e),Io(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var n=i.getSelection&&i.getSelection();if(n&&n.rangeCount!==0){i=n.anchorNode;var a=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{i.nodeType,l.nodeType}catch{i=null;break e}var r=0,s=-1,u=-1,o=0,c=0,h=e,m=null;t:for(;;){for(var g;h!==i||a!==0&&h.nodeType!==3||(s=r+a),h!==l||n!==0&&h.nodeType!==3||(u=r+n),h.nodeType===3&&(r+=h.nodeValue.length),(g=h.firstChild)!==null;)m=h,h=g;for(;;){if(h===e)break t;if(m===i&&++o===a&&(s=r),m===l&&++c===n&&(u=r),(g=h.nextSibling)!==null)break;h=m,m=h.parentNode}h=g}i=s===-1||u===-1?null:{start:s,end:u}}else i=null}i=i||{start:0,end:0}}else i=null;for(Co={focusedElem:e,selectionRange:i},vs=!1,lt=t;lt!==null;)if(t=lt,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,lt=e;else for(;lt!==null;){switch(t=lt,l=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(i=0;i<e.length;i++)a=e[i],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,i=t,a=l.memoizedProps,l=l.memoizedState,n=i.stateNode;try{var y=Vn(i.type,a);e=n.getSnapshotBeforeUpdate(y,l),n.__reactInternalSnapshotBeforeUpdate=e}catch(M){Ne(i,i.return,M)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,i=e.nodeType,i===9)Bo(e);else if(i===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Bo(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(z(163))}if(e=t.sibling,e!==null){e.return=t.return,lt=e;break}lt=t.return}}function Jp(e,t,i){var n=i.flags;switch(i.tag){case 0:case 11:case 15:Ti(e,i),n&4&&Pl(5,i);break;case 1:if(Ti(e,i),n&4)if(e=i.stateNode,t===null)try{e.componentDidMount()}catch(r){Ne(i,i.return,r)}else{var a=Vn(i.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Ne(i,i.return,r)}}n&64&&Gp(i),n&512&&Al(i,i.return);break;case 3:if(Ti(e,i),n&64&&(e=i.updateQueue,e!==null)){if(t=null,i.child!==null)switch(i.child.tag){case 27:case 5:t=i.child.stateNode;break;case 1:t=i.child.stateNode}try{Pm(e,t)}catch(r){Ne(i,i.return,r)}}break;case 27:t===null&&n&4&&Qp(i);case 26:case 5:Ti(e,i),t===null&&n&4&&Zp(i),n&512&&Al(i,i.return);break;case 12:Ti(e,i);break;case 31:Ti(e,i),n&4&&Ip(e,i);break;case 13:Ti(e,i),n&4&&Pp(e,i),n&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=p0.bind(null,i),O0(e,i))));break;case 22:if(n=i.memoizedState!==null||wi,!n){t=t!==null&&t.memoizedState!==null||Ie,a=wi;var l=Ie;wi=n,(Ie=t)&&!l?Ni(e,i,(i.subtreeFlags&8772)!==0):Ti(e,i),wi=a,Ie=l}break;case 30:break;default:Ti(e,i)}}function Fp(e){var t=e.alternate;t!==null&&(e.alternate=null,Fp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Zo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ge=null,At=!1;function Ai(e,t,i){for(i=i.child;i!==null;)Wp(e,t,i),i=i.sibling}function Wp(e,t,i){if(Ht&&typeof Ht.onCommitFiberUnmount=="function")try{Ht.onCommitFiberUnmount(Zl,i)}catch{}switch(i.tag){case 26:Ie||pi(i,t),Ai(e,t,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Ie||pi(i,t);var n=Ge,a=At;xn(i.type)&&(Ge=i.stateNode,At=!1),Ai(e,t,i),wl(i.stateNode),Ge=n,At=a;break;case 5:Ie||pi(i,t);case 6:if(n=Ge,a=At,Ge=null,Ai(e,t,i),Ge=n,At=a,Ge!==null)if(At)try{(Ge.nodeType===9?Ge.body:Ge.nodeName==="HTML"?Ge.ownerDocument.body:Ge).removeChild(i.stateNode)}catch(l){Ne(i,t,l)}else try{Ge.removeChild(i.stateNode)}catch(l){Ne(i,t,l)}break;case 18:Ge!==null&&(At?(e=Ge,Vf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),Ka(e)):Vf(Ge,i.stateNode));break;case 4:n=Ge,a=At,Ge=i.stateNode.containerInfo,At=!0,Ai(e,t,i),Ge=n,At=a;break;case 0:case 11:case 14:case 15:yn(2,i,t),Ie||yn(4,i,t),Ai(e,t,i);break;case 1:Ie||(pi(i,t),n=i.stateNode,typeof n.componentWillUnmount=="function"&&Xp(i,t,n)),Ai(e,t,i);break;case 21:Ai(e,t,i);break;case 22:Ie=(n=Ie)||i.memoizedState!==null,Ai(e,t,i),Ie=n;break;default:Ai(e,t,i)}}function Ip(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ka(e)}catch(i){Ne(t,t.return,i)}}}function Pp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ka(e)}catch(i){Ne(t,t.return,i)}}function r0(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Tf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Tf),t;default:throw Error(z(435,e.tag))}}function Ar(e,t){var i=r0(e);t.forEach(function(n){if(!i.has(n)){i.add(n);var a=g0.bind(null,e,n);n.then(a,a)}})}function Et(e,t){var i=t.deletions;if(i!==null)for(var n=0;n<i.length;n++){var a=i[n],l=e,r=t,s=r;e:for(;s!==null;){switch(s.tag){case 27:if(xn(s.type)){Ge=s.stateNode,At=!1;break e}break;case 5:Ge=s.stateNode,At=!1;break e;case 3:case 4:Ge=s.stateNode.containerInfo,At=!0;break e}s=s.return}if(Ge===null)throw Error(z(160));Wp(l,r,a),Ge=null,At=!1,l=a.alternate,l!==null&&(l.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)eg(t,e),t=t.sibling}var si=null;function eg(e,t){var i=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Et(t,e),zt(e),n&4&&(yn(3,e,e.return),Pl(3,e),yn(5,e,e.return));break;case 1:Et(t,e),zt(e),n&512&&(Ie||i===null||pi(i,i.return)),n&64&&wi&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:var a=si;if(Et(t,e),zt(e),n&512&&(Ie||i===null||pi(i,i.return)),n&4){var l=i!==null?i.memoizedState:null;if(n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null){e:{n=e.type,i=e.memoizedProps,a=a.ownerDocument||a;t:switch(n){case"title":l=a.getElementsByTagName("title")[0],(!l||l[Jl]||l[ct]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(n),a.head.insertBefore(l,a.querySelector("head > title"))),mt(l,n,i),l[ct]=e,rt(l),n=l;break e;case"link":var r=Jf("link","href",a).get(n+(i.href||""));if(r){for(var s=0;s<r.length;s++)if(l=r[s],l.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&l.getAttribute("rel")===(i.rel==null?null:i.rel)&&l.getAttribute("title")===(i.title==null?null:i.title)&&l.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){r.splice(s,1);break t}}l=a.createElement(n),mt(l,n,i),a.head.appendChild(l);break;case"meta":if(r=Jf("meta","content",a).get(n+(i.content||""))){for(s=0;s<r.length;s++)if(l=r[s],l.getAttribute("content")===(i.content==null?null:""+i.content)&&l.getAttribute("name")===(i.name==null?null:i.name)&&l.getAttribute("property")===(i.property==null?null:i.property)&&l.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&l.getAttribute("charset")===(i.charSet==null?null:i.charSet)){r.splice(s,1);break t}}l=a.createElement(n),mt(l,n,i),a.head.appendChild(l);break;default:throw Error(z(468,n))}l[ct]=e,rt(l),n=l}e.stateNode=n}else Ff(a,e.type,e.stateNode);else e.stateNode=Qf(a,n,e.memoizedProps);else l!==n?(l===null?i.stateNode!==null&&(i=i.stateNode,i.parentNode.removeChild(i)):l.count--,n===null?Ff(a,e.type,e.stateNode):Qf(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Bu(e,e.memoizedProps,i.memoizedProps)}break;case 27:Et(t,e),zt(e),n&512&&(Ie||i===null||pi(i,i.return)),i!==null&&n&4&&Bu(e,e.memoizedProps,i.memoizedProps);break;case 5:if(Et(t,e),zt(e),n&512&&(Ie||i===null||pi(i,i.return)),e.flags&32){a=e.stateNode;try{Oa(a,"")}catch(y){Ne(e,e.return,y)}}n&4&&e.stateNode!=null&&(a=e.memoizedProps,Bu(e,a,i!==null?i.memoizedProps:a)),n&1024&&(Yu=!0);break;case 6:if(Et(t,e),zt(e),n&4){if(e.stateNode===null)throw Error(z(162));n=e.memoizedProps,i=e.stateNode;try{i.nodeValue=n}catch(y){Ne(e,e.return,y)}}break;case 3:if(Gr=null,a=si,si=ks(t.containerInfo),Et(t,e),si=a,zt(e),n&4&&i!==null&&i.memoizedState.isDehydrated)try{Ka(t.containerInfo)}catch(y){Ne(e,e.return,y)}Yu&&(Yu=!1,tg(e));break;case 4:n=si,si=ks(e.stateNode.containerInfo),Et(t,e),zt(e),si=n;break;case 12:Et(t,e),zt(e);break;case 31:Et(t,e),zt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ar(e,n)));break;case 13:Et(t,e),zt(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Cs=Ut()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ar(e,n)));break;case 22:a=e.memoizedState!==null;var u=i!==null&&i.memoizedState!==null,o=wi,c=Ie;if(wi=o||a,Ie=c||u,Et(t,e),Ie=c,wi=o,zt(e),n&8192)e:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(i===null||u||wi||Ie||On(e)),i=null,t=e;;){if(t.tag===5||t.tag===26){if(i===null){u=i=t;try{if(l=u.stateNode,a)r=l.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{s=u.stateNode;var h=u.memoizedProps.style,m=h!=null&&h.hasOwnProperty("display")?h.display:null;s.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(y){Ne(u,u.return,y)}}}else if(t.tag===6){if(i===null){u=t;try{u.stateNode.nodeValue=a?"":u.memoizedProps}catch(y){Ne(u,u.return,y)}}}else if(t.tag===18){if(i===null){u=t;try{var g=u.stateNode;a?qf(g,!0):qf(u.stateNode,!1)}catch(y){Ne(u,u.return,y)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;i===t&&(i=null),t=t.return}i===t&&(i=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,Ar(e,i))));break;case 19:Et(t,e),zt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ar(e,n)));break;case 30:break;case 21:break;default:Et(t,e),zt(e)}}function zt(e){var t=e.flags;if(t&2){try{for(var i,n=e.return;n!==null;){if($p(n)){i=n;break}n=n.return}if(i==null)throw Error(z(160));switch(i.tag){case 27:var a=i.stateNode,l=_u(e);os(e,l,a);break;case 5:var r=i.stateNode;i.flags&32&&(Oa(r,""),i.flags&=-33);var s=_u(e);os(e,s,r);break;case 3:case 4:var u=i.stateNode.containerInfo,o=_u(e);zo(e,o,u);break;default:throw Error(z(161))}}catch(c){Ne(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function tg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;tg(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Ti(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Jp(e,t.alternate,t),t=t.sibling}function On(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:yn(4,t,t.return),On(t);break;case 1:pi(t,t.return);var i=t.stateNode;typeof i.componentWillUnmount=="function"&&Xp(t,t.return,i),On(t);break;case 27:wl(t.stateNode);case 26:case 5:pi(t,t.return),On(t);break;case 22:t.memoizedState===null&&On(t);break;case 30:On(t);break;default:On(t)}e=e.sibling}}function Ni(e,t,i){for(i=i&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,a=e,l=t,r=l.flags;switch(l.tag){case 0:case 11:case 15:Ni(a,l,i),Pl(4,l);break;case 1:if(Ni(a,l,i),n=l,a=n.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(o){Ne(n,n.return,o)}if(n=l,a=n.updateQueue,a!==null){var s=n.stateNode;try{var u=a.shared.hiddenCallbacks;if(u!==null)for(a.shared.hiddenCallbacks=null,a=0;a<u.length;a++)Im(u[a],s)}catch(o){Ne(n,n.return,o)}}i&&r&64&&Gp(l),Al(l,l.return);break;case 27:Qp(l);case 26:case 5:Ni(a,l,i),i&&n===null&&r&4&&Zp(l),Al(l,l.return);break;case 12:Ni(a,l,i);break;case 31:Ni(a,l,i),i&&r&4&&Ip(a,l);break;case 13:Ni(a,l,i),i&&r&4&&Pp(a,l);break;case 22:l.memoizedState===null&&Ni(a,l,i),Al(l,l.return);break;case 30:break;default:Ni(a,l,i)}t=t.sibling}}function Ec(e,t){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&Wl(i))}function zc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Wl(e))}function ri(e,t,i,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)ig(e,t,i,n),t=t.sibling}function ig(e,t,i,n){var a=t.flags;switch(t.tag){case 0:case 11:case 15:ri(e,t,i,n),a&2048&&Pl(9,t);break;case 1:ri(e,t,i,n);break;case 3:ri(e,t,i,n),a&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Wl(e)));break;case 12:if(a&2048){ri(e,t,i,n),e=t.stateNode;try{var l=t.memoizedProps,r=l.id,s=l.onPostCommit;typeof s=="function"&&s(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(u){Ne(t,t.return,u)}}else ri(e,t,i,n);break;case 31:ri(e,t,i,n);break;case 13:ri(e,t,i,n);break;case 23:break;case 22:l=t.stateNode,r=t.alternate,t.memoizedState!==null?l._visibility&2?ri(e,t,i,n):Tl(e,t):l._visibility&2?ri(e,t,i,n):(l._visibility|=2,oa(e,t,i,n,(t.subtreeFlags&10256)!==0||!1)),a&2048&&Ec(r,t);break;case 24:ri(e,t,i,n),a&2048&&zc(t.alternate,t);break;default:ri(e,t,i,n)}}function oa(e,t,i,n,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,r=t,s=i,u=n,o=r.flags;switch(r.tag){case 0:case 11:case 15:oa(l,r,s,u,a),Pl(8,r);break;case 23:break;case 22:var c=r.stateNode;r.memoizedState!==null?c._visibility&2?oa(l,r,s,u,a):Tl(l,r):(c._visibility|=2,oa(l,r,s,u,a)),a&&o&2048&&Ec(r.alternate,r);break;case 24:oa(l,r,s,u,a),a&&o&2048&&zc(r.alternate,r);break;default:oa(l,r,s,u,a)}t=t.sibling}}function Tl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var i=e,n=t,a=n.flags;switch(n.tag){case 22:Tl(i,n),a&2048&&Ec(n.alternate,n);break;case 24:Tl(i,n),a&2048&&zc(n.alternate,n);break;default:Tl(i,n)}t=t.sibling}}var kl=8192;function ua(e,t,i){if(e.subtreeFlags&kl)for(e=e.child;e!==null;)ng(e,t,i),e=e.sibling}function ng(e,t,i){switch(e.tag){case 26:ua(e,t,i),e.flags&kl&&e.memoizedState!==null&&G0(i,si,e.memoizedState,e.memoizedProps);break;case 5:ua(e,t,i);break;case 3:case 4:var n=si;si=ks(e.stateNode.containerInfo),ua(e,t,i),si=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=kl,kl=16777216,ua(e,t,i),kl=n):ua(e,t,i));break;default:ua(e,t,i)}}function ag(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function cl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var n=t[i];lt=n,rg(n,e)}ag(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)lg(e),e=e.sibling}function lg(e){switch(e.tag){case 0:case 11:case 15:cl(e),e.flags&2048&&yn(9,e,e.return);break;case 3:cl(e);break;case 12:cl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Vr(e)):cl(e);break;default:cl(e)}}function Vr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var n=t[i];lt=n,rg(n,e)}ag(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:yn(8,t,t.return),Vr(t);break;case 22:i=t.stateNode,i._visibility&2&&(i._visibility&=-3,Vr(t));break;default:Vr(t)}e=e.sibling}}function rg(e,t){for(;lt!==null;){var i=lt;switch(i.tag){case 0:case 11:case 15:yn(8,i,t);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var n=i.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Wl(i.memoizedState.cache)}if(n=i.child,n!==null)n.return=i,lt=n;else e:for(i=e;lt!==null;){n=lt;var a=n.sibling,l=n.return;if(Fp(n),n===i){lt=null;break e}if(a!==null){a.return=l,lt=a;break e}lt=l}}}var s0={getCacheForType:function(e){var t=ft(Pe),i=t.data.get(e);return i===void 0&&(i=e(),t.data.set(e,i)),i},cacheSignal:function(){return ft(Pe).controller.signal}},u0=typeof WeakMap=="function"?WeakMap:Map,Se=0,Oe=null,de=null,me=0,Te=0,Rt=null,an=!1,Xa=!1,Ac=!1,ji=0,Qe=0,bn=0,Yn=0,Tc=0,Yt=0,_a=0,Nl=null,Tt=null,Ao=!1,Cs=0,sg=0,cs=1/0,ds=null,dn=null,tt=0,fn=null,Ya=null,_i=0,To=0,No=null,ug=null,Ml=0,Mo=null;function jt(){return(Se&2)!==0&&me!==0?me&-me:F.T!==null?Mc():km()}function og(){if(Yt===0)if((me&536870912)===0||pe){var e=hr;hr<<=1,(hr&3932160)===0&&(hr=262144),Yt=e}else Yt=536870912;return e=qt.current,e!==null&&(e.flags|=32),Yt}function Nt(e,t,i){(e===Oe&&(Te===2||Te===9)||e.cancelPendingCommit!==null)&&(Ua(e,0),ln(e,me,Yt,!1)),Ql(e,i),((Se&2)===0||e!==Oe)&&(e===Oe&&((Se&2)===0&&(Yn|=i),Qe===4&&ln(e,me,Yt,!1)),ki(e))}function cg(e,t,i){if((Se&6)!==0)throw Error(z(327));var n=!i&&(t&127)===0&&(t&e.expiredLanes)===0||$l(e,t),a=n?d0(e,t):Uu(e,t,!0),l=n;do{if(a===0){Xa&&!n&&ln(e,t,0,!1);break}else{if(i=e.current.alternate,l&&!o0(i)){a=Uu(e,t,!1),l=!1;continue}if(a===2){if(l=t,e.errorRecoveryDisabledLanes&l)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var s=e;a=Nl;var u=s.current.memoizedState.isDehydrated;if(u&&(Ua(s,r).flags|=256),r=Uu(s,r,!1),r!==2){if(Ac&&!u){s.errorRecoveryDisabledLanes|=l,Yn|=l,a=4;break e}l=Tt,Tt=a,l!==null&&(Tt===null?Tt=l:Tt.push.apply(Tt,l))}a=r}if(l=!1,a!==2)continue}}if(a===1){Ua(e,0),ln(e,t,0,!0);break}e:{switch(n=e,l=a,l){case 0:case 1:throw Error(z(345));case 4:if((t&4194048)!==t)break;case 6:ln(n,t,Yt,!an);break e;case 2:Tt=null;break;case 3:case 5:break;default:throw Error(z(329))}if((t&62914560)===t&&(a=Cs+300-Ut(),10<a)){if(ln(n,t,Yt,!an),Ss(n,0,!0)!==0)break e;_i=t,n.timeoutHandle=wg(Nf.bind(null,n,i,Tt,ds,Ao,t,Yt,Yn,_a,an,l,"Throttled",-0,0),a);break e}Nf(n,i,Tt,ds,Ao,t,Yt,Yn,_a,an,l,null,-0,0)}}break}while(!0);ki(e)}function Nf(e,t,i,n,a,l,r,s,u,o,c,h,m,g){if(e.timeoutHandle=-1,h=t.subtreeFlags,h&8192||(h&16785408)===16785408){h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Oi},ng(t,l,h);var y=(l&62914560)===l?Cs-Ut():(l&4194048)===l?sg-Ut():0;if(y=X0(h,y),y!==null){_i=l,e.cancelPendingCommit=y(wf.bind(null,e,t,l,i,n,a,r,s,u,c,h,null,m,g)),ln(e,l,r,!o);return}}wf(e,t,l,i,n,a,r,s,u)}function o0(e){for(var t=e;;){var i=t.tag;if((i===0||i===11||i===15)&&t.flags&16384&&(i=t.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var n=0;n<i.length;n++){var a=i[n],l=a.getSnapshot;a=a.value;try{if(!Vt(l(),a))return!1}catch{return!1}}if(i=t.child,t.subtreeFlags&16384&&i!==null)i.return=t,t=i;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ln(e,t,i,n){t&=~Tc,t&=~Yn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var a=t;0<a;){var l=31-Kt(a),r=1<<l;n[l]=-1,a&=~r}i!==0&&pm(e,i,t)}function Rs(){return(Se&6)===0?(er(0,!1),!1):!0}function Nc(){if(de!==null){if(Te===0)var e=de.return;else e=de,Ci=$n=null,mc(e),Ta=null,Yl=0,e=de;for(;e!==null;)qp(e.alternate,e),e=e.return;de=null}}function Ua(e,t){var i=e.timeoutHandle;i!==-1&&(e.timeoutHandle=-1,T0(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),_i=0,Nc(),Oe=e,de=i=Ri(e.current,null),me=t,Te=0,Rt=null,an=!1,Xa=$l(e,t),Ac=!1,_a=Yt=Tc=Yn=bn=Qe=0,Tt=Nl=null,Ao=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Kt(n),l=1<<a;t|=e[a],n&=~l}return ji=t,As(),i}function dg(e,t){le=null,F.H=Hl,t===Ga||t===Ns?(t=rf(),Te=3):t===rc?(t=rf(),Te=4):Te=t===Sc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Rt=t,de===null&&(Qe=1,ss(e,ei(t,e.current)))}function fg(){var e=qt.current;return e===null?!0:(me&4194048)===me?ii===null:(me&62914560)===me||(me&536870912)!==0?e===ii:!1}function mg(){var e=F.H;return F.H=Hl,e===null?Hl:e}function pg(){var e=F.A;return F.A=s0,e}function fs(){Qe=4,an||(me&4194048)!==me&&qt.current!==null||(Xa=!0),(bn&134217727)===0&&(Yn&134217727)===0||Oe===null||ln(Oe,me,Yt,!1)}function Uu(e,t,i){var n=Se;Se|=2;var a=mg(),l=pg();(Oe!==e||me!==t)&&(ds=null,Ua(e,t)),t=!1;var r=Qe;e:do try{if(Te!==0&&de!==null){var s=de,u=Rt;switch(Te){case 8:Nc(),r=6;break e;case 3:case 2:case 9:case 6:qt.current===null&&(t=!0);var o=Te;if(Te=0,Rt=null,Sa(e,s,u,o),i&&Xa){r=0;break e}break;default:o=Te,Te=0,Rt=null,Sa(e,s,u,o)}}c0(),r=Qe;break}catch(c){dg(e,c)}while(!0);return t&&e.shellSuspendCounter++,Ci=$n=null,Se=n,F.H=a,F.A=l,de===null&&(Oe=null,me=0,As()),r}function c0(){for(;de!==null;)gg(de)}function d0(e,t){var i=Se;Se|=2;var n=mg(),a=pg();Oe!==e||me!==t?(ds=null,cs=Ut()+500,Ua(e,t)):Xa=$l(e,t);e:do try{if(Te!==0&&de!==null){t=de;var l=Rt;t:switch(Te){case 1:Te=0,Rt=null,Sa(e,t,l,1);break;case 2:case 9:if(lf(l)){Te=0,Rt=null,Mf(t);break}t=function(){Te!==2&&Te!==9||Oe!==e||(Te=7),ki(e)},l.then(t,t);break e;case 3:Te=7;break e;case 4:Te=5;break e;case 7:lf(l)?(Te=0,Rt=null,Mf(t)):(Te=0,Rt=null,Sa(e,t,l,7));break;case 5:var r=null;switch(de.tag){case 26:r=de.memoizedState;case 5:case 27:var s=de;if(r?Bg(r):s.stateNode.complete){Te=0,Rt=null;var u=s.sibling;if(u!==null)de=u;else{var o=s.return;o!==null?(de=o,Bs(o)):de=null}break t}}Te=0,Rt=null,Sa(e,t,l,5);break;case 6:Te=0,Rt=null,Sa(e,t,l,6);break;case 8:Nc(),Qe=6;break e;default:throw Error(z(462))}}f0();break}catch(c){dg(e,c)}while(!0);return Ci=$n=null,F.H=n,F.A=a,Se=i,de!==null?0:(Oe=null,me=0,As(),Qe)}function f0(){for(;de!==null&&!Bk();)gg(de)}function gg(e){var t=Vp(e.alternate,e,ji);e.memoizedProps=e.pendingProps,t===null?Bs(e):de=t}function Mf(e){var t=e,i=t.alternate;switch(t.tag){case 15:case 0:t=Sf(i,t,t.pendingProps,t.type,void 0,me);break;case 11:t=Sf(i,t,t.pendingProps,t.type.render,t.ref,me);break;case 5:mc(t);default:qp(i,t),t=de=qm(t,ji),t=Vp(i,t,ji)}e.memoizedProps=e.pendingProps,t===null?Bs(e):de=t}function Sa(e,t,i,n){Ci=$n=null,mc(t),Ta=null,Yl=0;var a=t.return;try{if(e0(e,a,t,i,me)){Qe=1,ss(e,ei(i,e.current)),de=null;return}}catch(l){if(a!==null)throw de=a,l;Qe=1,ss(e,ei(i,e.current)),de=null;return}t.flags&32768?(pe||n===1?e=!0:Xa||(me&536870912)!==0?e=!1:(an=e=!0,(n===2||n===9||n===3||n===6)&&(n=qt.current,n!==null&&n.tag===13&&(n.flags|=16384))),hg(t,e)):Bs(t)}function Bs(e){var t=e;do{if((t.flags&32768)!==0){hg(t,an);return}e=t.return;var i=n0(t.alternate,t,ji);if(i!==null){de=i;return}if(t=t.sibling,t!==null){de=t;return}de=t=e}while(t!==null);Qe===0&&(Qe=5)}function hg(e,t){do{var i=a0(e.alternate,e);if(i!==null){i.flags&=32767,de=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!t&&(e=e.sibling,e!==null)){de=e;return}de=e=i}while(e!==null);Qe=6,de=null}function wf(e,t,i,n,a,l,r,s,u){e.cancelPendingCommit=null;do _s();while(tt!==0);if((Se&6)!==0)throw Error(z(327));if(t!==null){if(t===e.current)throw Error(z(177));if(l=t.lanes|t.childLanes,l|=Po,Xk(e,i,l,r,s,u),e===Oe&&(de=Oe=null,me=0),Ya=t,fn=e,_i=i,To=l,No=a,ug=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,h0(Fr,function(){return xg(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=F.T,F.T=null,a=De.p,De.p=2,r=Se,Se|=4;try{l0(e,t,i)}finally{Se=r,De.p=a,F.T=n}}tt=1,kg(),yg(),bg()}}function kg(){if(tt===1){tt=0;var e=fn,t=Ya,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=F.T,F.T=null;var n=De.p;De.p=2;var a=Se;Se|=4;try{eg(t,e);var l=Co,r=Bm(e.containerInfo),s=l.focusedElem,u=l.selectionRange;if(r!==s&&s&&s.ownerDocument&&Rm(s.ownerDocument.documentElement,s)){if(u!==null&&Io(s)){var o=u.start,c=u.end;if(c===void 0&&(c=o),"selectionStart"in s)s.selectionStart=o,s.selectionEnd=Math.min(c,s.value.length);else{var h=s.ownerDocument||document,m=h&&h.defaultView||window;if(m.getSelection){var g=m.getSelection(),y=s.textContent.length,M=Math.min(u.start,y),B=u.end===void 0?M:Math.min(u.end,y);!g.extend&&M>B&&(r=B,B=M,M=r);var p=Wd(s,M),d=Wd(s,B);if(p&&d&&(g.rangeCount!==1||g.anchorNode!==p.node||g.anchorOffset!==p.offset||g.focusNode!==d.node||g.focusOffset!==d.offset)){var k=h.createRange();k.setStart(p.node,p.offset),g.removeAllRanges(),M>B?(g.addRange(k),g.extend(d.node,d.offset)):(k.setEnd(d.node,d.offset),g.addRange(k))}}}}for(h=[],g=s;g=g.parentNode;)g.nodeType===1&&h.push({element:g,left:g.scrollLeft,top:g.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<h.length;s++){var D=h[s];D.element.scrollLeft=D.left,D.element.scrollTop=D.top}}vs=!!Oo,Co=Oo=null}finally{Se=a,De.p=n,F.T=i}}e.current=t,tt=2}}function yg(){if(tt===2){tt=0;var e=fn,t=Ya,i=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||i){i=F.T,F.T=null;var n=De.p;De.p=2;var a=Se;Se|=4;try{Jp(e,t.alternate,t)}finally{Se=a,De.p=n,F.T=i}}tt=3}}function bg(){if(tt===4||tt===3){tt=0,_k();var e=fn,t=Ya,i=_i,n=ug;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?tt=5:(tt=0,Ya=fn=null,vg(e,e.pendingLanes));var a=e.pendingLanes;if(a===0&&(dn=null),Xo(i),t=t.stateNode,Ht&&typeof Ht.onCommitFiberRoot=="function")try{Ht.onCommitFiberRoot(Zl,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=F.T,a=De.p,De.p=2,F.T=null;try{for(var l=e.onRecoverableError,r=0;r<n.length;r++){var s=n[r];l(s.value,{componentStack:s.stack})}}finally{F.T=t,De.p=a}}(_i&3)!==0&&_s(),ki(e),a=e.pendingLanes,(i&261930)!==0&&(a&42)!==0?e===Mo?Ml++:(Ml=0,Mo=e):Ml=0,er(0,!1)}}function vg(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Wl(t)))}function _s(){return kg(),yg(),bg(),xg()}function xg(){if(tt!==5)return!1;var e=fn,t=To;To=0;var i=Xo(_i),n=F.T,a=De.p;try{De.p=32>i?32:i,F.T=null,i=No,No=null;var l=fn,r=_i;if(tt=0,Ya=fn=null,_i=0,(Se&6)!==0)throw Error(z(331));var s=Se;if(Se|=4,lg(l.current),ig(l,l.current,r,i),Se=s,er(0,!1),Ht&&typeof Ht.onPostCommitFiberRoot=="function")try{Ht.onPostCommitFiberRoot(Zl,l)}catch{}return!0}finally{De.p=a,F.T=n,vg(e,t)}}function Lf(e,t,i){t=ei(i,t),t=So(e.stateNode,t,2),e=cn(e,t,2),e!==null&&(Ql(e,2),ki(e))}function Ne(e,t,i){if(e.tag===3)Lf(e,e,i);else for(;t!==null;){if(t.tag===3){Lf(t,e,i);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(dn===null||!dn.has(n))){e=ei(i,e),i=_p(2),n=cn(t,i,2),n!==null&&(Yp(i,n,t,e),Ql(n,2),ki(n));break}}t=t.return}}function Hu(e,t,i){var n=e.pingCache;if(n===null){n=e.pingCache=new u0;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(i)||(Ac=!0,a.add(i),e=m0.bind(null,e,t,i),t.then(e,e))}function m0(e,t,i){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,Oe===e&&(me&i)===i&&(Qe===4||Qe===3&&(me&62914560)===me&&300>Ut()-Cs?(Se&2)===0&&Ua(e,0):Tc|=i,_a===me&&(_a=0)),ki(e)}function Sg(e,t){t===0&&(t=mm()),e=Zn(e,t),e!==null&&(Ql(e,t),ki(e))}function p0(e){var t=e.memoizedState,i=0;t!==null&&(i=t.retryLane),Sg(e,i)}function g0(e,t){var i=0;switch(e.tag){case 31:case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(i=a.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(z(314))}n!==null&&n.delete(t),Sg(e,i)}function h0(e,t){return qo(e,t)}var ms=null,ca=null,wo=!1,ps=!1,Ku=!1,rn=0;function ki(e){e!==ca&&e.next===null&&(ca===null?ms=ca=e:ca=ca.next=e),ps=!0,wo||(wo=!0,y0())}function er(e,t){if(!Ku&&ps){Ku=!0;do for(var i=!1,n=ms;n!==null;){if(!t)if(e!==0){var a=n.pendingLanes;if(a===0)var l=0;else{var r=n.suspendedLanes,s=n.pingedLanes;l=(1<<31-Kt(42|e)+1)-1,l&=a&~(r&~s),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(i=!0,Of(n,l))}else l=me,l=Ss(n,n===Oe?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(l&3)===0||$l(n,l)||(i=!0,Of(n,l));n=n.next}while(i);Ku=!1}}function k0(){Dg()}function Dg(){ps=wo=!1;var e=0;rn!==0&&A0()&&(e=rn);for(var t=Ut(),i=null,n=ms;n!==null;){var a=n.next,l=Eg(n,t);l===0?(n.next=null,i===null?ms=a:i.next=a,a===null&&(ca=i)):(i=n,(e!==0||(l&3)!==0)&&(ps=!0)),n=a}tt!==0&&tt!==5||er(e,!1),rn!==0&&(rn=0)}function Eg(e,t){for(var i=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var r=31-Kt(l),s=1<<r,u=a[r];u===-1?((s&i)===0||(s&n)!==0)&&(a[r]=Gk(s,t)):u<=t&&(e.expiredLanes|=s),l&=~s}if(t=Oe,i=me,i=Ss(e,e===t?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,i===0||e===t&&(Te===2||Te===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&gu(n),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||$l(e,i)){if(t=i&-i,t===e.callbackPriority)return t;switch(n!==null&&gu(n),Xo(i)){case 2:case 8:i=dm;break;case 32:i=Fr;break;case 268435456:i=fm;break;default:i=Fr}return n=zg.bind(null,e),i=qo(i,n),e.callbackPriority=t,e.callbackNode=i,t}return n!==null&&n!==null&&gu(n),e.callbackPriority=2,e.callbackNode=null,2}function zg(e,t){if(tt!==0&&tt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(_s()&&e.callbackNode!==i)return null;var n=me;return n=Ss(e,e===Oe?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(cg(e,n,t),Eg(e,Ut()),e.callbackNode!=null&&e.callbackNode===i?zg.bind(null,e):null)}function Of(e,t){if(_s())return null;cg(e,t,!0)}function y0(){N0(function(){(Se&6)!==0?qo(cm,k0):Dg()})}function Mc(){if(rn===0){var e=Ca;e===0&&(e=gr,gr<<=1,(gr&261888)===0&&(gr=256)),rn=e}return rn}function Cf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Cr(""+e)}function Rf(e,t){var i=t.ownerDocument.createElement("input");return i.name=t.name,i.value=t.value,e.id&&i.setAttribute("form",e.id),t.parentNode.insertBefore(i,t),e=new FormData(e),i.parentNode.removeChild(i),e}function b0(e,t,i,n,a){if(t==="submit"&&i&&i.stateNode===a){var l=Cf((a[Mt]||null).action),r=n.submitter;r&&(t=(t=r[Mt]||null)?Cf(t.formAction):r.getAttribute("formAction"),t!==null&&(l=t,r=null));var s=new Ds("action","action",null,n,a);e.push({event:s,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(rn!==0){var u=r?Rf(a,r):new FormData(a);vo(i,{pending:!0,data:u,method:a.method,action:l},null,u)}}else typeof l=="function"&&(s.preventDefault(),u=r?Rf(a,r):new FormData(a),vo(i,{pending:!0,data:u,method:a.method,action:l},l,u))},currentTarget:a}]})}}for(Tr=0;Tr<so.length;Tr++)Nr=so[Tr],Bf=Nr.toLowerCase(),_f=Nr[0].toUpperCase()+Nr.slice(1),ui(Bf,"on"+_f);var Nr,Bf,_f,Tr;ui(Ym,"onAnimationEnd");ui(Um,"onAnimationIteration");ui(Hm,"onAnimationStart");ui("dblclick","onDoubleClick");ui("focusin","onFocus");ui("focusout","onBlur");ui(Yy,"onTransitionRun");ui(Uy,"onTransitionStart");ui(Hy,"onTransitionCancel");ui(Km,"onTransitionEnd");La("onMouseEnter",["mouseout","mouseover"]);La("onMouseLeave",["mouseout","mouseover"]);La("onPointerEnter",["pointerout","pointerover"]);La("onPointerLeave",["pointerout","pointerover"]);qn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));qn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));qn("onBeforeInput",["compositionend","keypress","textInput","paste"]);qn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));qn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));qn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Kl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),v0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Kl));function Ag(e,t){t=(t&4)!==0;for(var i=0;i<e.length;i++){var n=e[i],a=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var r=n.length-1;0<=r;r--){var s=n[r],u=s.instance,o=s.currentTarget;if(s=s.listener,u!==l&&a.isPropagationStopped())break e;l=s,a.currentTarget=o;try{l(a)}catch(c){Ir(c)}a.currentTarget=null,l=u}else for(r=0;r<n.length;r++){if(s=n[r],u=s.instance,o=s.currentTarget,s=s.listener,u!==l&&a.isPropagationStopped())break e;l=s,a.currentTarget=o;try{l(a)}catch(c){Ir(c)}a.currentTarget=null,l=u}}}}function ce(e,t){var i=t[Pu];i===void 0&&(i=t[Pu]=new Set);var n=e+"__bubble";i.has(n)||(Tg(t,e,2,!1),i.add(n))}function ju(e,t,i){var n=0;t&&(n|=4),Tg(i,e,n,t)}var Mr="_reactListening"+Math.random().toString(36).slice(2);function wc(e){if(!e[Mr]){e[Mr]=!0,ym.forEach(function(i){i!=="selectionchange"&&(v0.has(i)||ju(i,!1,e),ju(i,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Mr]||(t[Mr]=!0,ju("selectionchange",!1,t))}}function Tg(e,t,i,n){switch(Kg(t)){case 2:var a=Q0;break;case 8:a=J0;break;default:a=Rc}i=a.bind(null,t,i,e),a=void 0,!ao||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,i,{capture:!0,passive:a}):e.addEventListener(t,i,!0):a!==void 0?e.addEventListener(t,i,{passive:a}):e.addEventListener(t,i,!1)}function Vu(e,t,i,n,a){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var s=n.stateNode.containerInfo;if(s===a)break;if(r===4)for(r=n.return;r!==null;){var u=r.tag;if((u===3||u===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;s!==null;){if(r=ma(s),r===null)return;if(u=r.tag,u===5||u===6||u===26||u===27){n=l=r;continue e}s=s.parentNode}}n=n.return}Am(function(){var o=l,c=Qo(i),h=[];e:{var m=jm.get(e);if(m!==void 0){var g=Ds,y=e;switch(e){case"keypress":if(Br(i)===0)break e;case"keydown":case"keyup":g=gy;break;case"focusin":y="focus",g=vu;break;case"focusout":y="blur",g=vu;break;case"beforeblur":case"afterblur":g=vu;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=Vd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=ny;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=yy;break;case Ym:case Um:case Hm:g=ry;break;case Km:g=vy;break;case"scroll":case"scrollend":g=ty;break;case"wheel":g=Sy;break;case"copy":case"cut":case"paste":g=uy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Gd;break;case"toggle":case"beforetoggle":g=Ey}var M=(t&4)!==0,B=!M&&(e==="scroll"||e==="scrollend"),p=M?m!==null?m+"Capture":null:m;M=[];for(var d=o,k;d!==null;){var D=d;if(k=D.stateNode,D=D.tag,D!==5&&D!==26&&D!==27||k===null||p===null||(D=Ol(d,p),D!=null&&M.push(jl(d,D,k))),B)break;d=d.return}0<M.length&&(m=new g(m,y,null,i,c),h.push({event:m,listeners:M}))}}if((t&7)===0){e:{if(m=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",m&&i!==no&&(y=i.relatedTarget||i.fromElement)&&(ma(y)||y[ja]))break e;if((g||m)&&(m=c.window===c?c:(m=c.ownerDocument)?m.defaultView||m.parentWindow:window,g?(y=i.relatedTarget||i.toElement,g=o,y=y?ma(y):null,y!==null&&(B=Xl(y),M=y.tag,y!==B||M!==5&&M!==27&&M!==6)&&(y=null)):(g=null,y=o),g!==y)){if(M=Vd,D="onMouseLeave",p="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(M=Gd,D="onPointerLeave",p="onPointerEnter",d="pointer"),B=g==null?m:gl(g),k=y==null?m:gl(y),m=new M(D,d+"leave",g,i,c),m.target=B,m.relatedTarget=k,D=null,ma(c)===o&&(M=new M(p,d+"enter",y,i,c),M.target=k,M.relatedTarget=B,D=M),B=D,g&&y)t:{for(M=x0,p=g,d=y,k=0,D=p;D;D=M(D))k++;D=0;for(var L=d;L;L=M(L))D++;for(;0<k-D;)p=M(p),k--;for(;0<D-k;)d=M(d),D--;for(;k--;){if(p===d||d!==null&&p===d.alternate){M=p;break t}p=M(p),d=M(d)}M=null}else M=null;g!==null&&Yf(h,m,g,M,!1),y!==null&&B!==null&&Yf(h,B,y,M,!0)}}e:{if(m=o?gl(o):window,g=m.nodeName&&m.nodeName.toLowerCase(),g==="select"||g==="input"&&m.type==="file")var E=Qd;else if($d(m))if(Om)E=Ry;else{E=Oy;var N=Ly}else g=m.nodeName,!g||g.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?o&&$o(o.elementType)&&(E=Qd):E=Cy;if(E&&(E=E(e,o))){Lm(h,E,i,c);break e}N&&N(e,m,o),e==="focusout"&&o&&m.type==="number"&&o.memoizedProps.value!=null&&io(m,"number",m.value)}switch(N=o?gl(o):window,e){case"focusin":($d(N)||N.contentEditable==="true")&&(ha=N,lo=o,vl=null);break;case"focusout":vl=lo=ha=null;break;case"mousedown":ro=!0;break;case"contextmenu":case"mouseup":case"dragend":ro=!1,Id(h,i,c);break;case"selectionchange":if(_y)break;case"keydown":case"keyup":Id(h,i,c)}var C;if(Wo)e:{switch(e){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else ga?Mm(e,i)&&(S="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(S="onCompositionStart");S&&(Nm&&i.locale!=="ko"&&(ga||S!=="onCompositionStart"?S==="onCompositionEnd"&&ga&&(C=Tm()):(nn=c,Jo="value"in nn?nn.value:nn.textContent,ga=!0)),N=gs(o,S),0<N.length&&(S=new qd(S,e,null,i,c),h.push({event:S,listeners:N}),C?S.data=C:(C=wm(i),C!==null&&(S.data=C)))),(C=Ay?Ty(e,i):Ny(e,i))&&(S=gs(o,"onBeforeInput"),0<S.length&&(N=new qd("onBeforeInput","beforeinput",null,i,c),h.push({event:N,listeners:S}),N.data=C)),b0(h,e,o,i,c)}Ag(h,t)})}function jl(e,t,i){return{instance:e,listener:t,currentTarget:i}}function gs(e,t){for(var i=t+"Capture",n=[];e!==null;){var a=e,l=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||l===null||(a=Ol(e,i),a!=null&&n.unshift(jl(e,a,l)),a=Ol(e,t),a!=null&&n.push(jl(e,a,l))),e.tag===3)return n;e=e.return}return[]}function x0(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Yf(e,t,i,n,a){for(var l=t._reactName,r=[];i!==null&&i!==n;){var s=i,u=s.alternate,o=s.stateNode;if(s=s.tag,u!==null&&u===n)break;s!==5&&s!==26&&s!==27||o===null||(u=o,a?(o=Ol(i,l),o!=null&&r.unshift(jl(i,o,u))):a||(o=Ol(i,l),o!=null&&r.push(jl(i,o,u)))),i=i.return}r.length!==0&&e.push({event:t,listeners:r})}var S0=/\r\n?/g,D0=/\u0000|\uFFFD/g;function Uf(e){return(typeof e=="string"?e:""+e).replace(S0,`
`).replace(D0,"")}function Ng(e,t){return t=Uf(t),Uf(e)===t}function Me(e,t,i,n,a,l){switch(i){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||Oa(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&Oa(e,""+n);break;case"className":yr(e,"class",n);break;case"tabIndex":yr(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":yr(e,i,n);break;case"style":zm(e,n,l);break;case"data":if(t!=="object"){yr(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||i!=="href")){e.removeAttribute(i);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(i);break}n=Cr(""+n),e.setAttribute(i,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(i==="formAction"?(t!=="input"&&Me(e,t,"name",a.name,a,null),Me(e,t,"formEncType",a.formEncType,a,null),Me(e,t,"formMethod",a.formMethod,a,null),Me(e,t,"formTarget",a.formTarget,a,null)):(Me(e,t,"encType",a.encType,a,null),Me(e,t,"method",a.method,a,null),Me(e,t,"target",a.target,a,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(i);break}n=Cr(""+n),e.setAttribute(i,n);break;case"onClick":n!=null&&(e.onclick=Oi);break;case"onScroll":n!=null&&ce("scroll",e);break;case"onScrollEnd":n!=null&&ce("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(z(61));if(i=n.__html,i!=null){if(a.children!=null)throw Error(z(60));e.innerHTML=i}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}i=Cr(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,""+n):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":n===!0?e.setAttribute(i,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,n):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(i,n):e.removeAttribute(i);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(i):e.setAttribute(i,n);break;case"popover":ce("beforetoggle",e),ce("toggle",e),Or(e,"popover",n);break;case"xlinkActuate":Ei(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Ei(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Ei(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Ei(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Ei(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Ei(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Ei(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Ei(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Ei(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Or(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(i=Pk.get(i)||i,Or(e,i,n))}}function Lo(e,t,i,n,a,l){switch(i){case"style":zm(e,n,l);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(z(61));if(i=n.__html,i!=null){if(a.children!=null)throw Error(z(60));e.innerHTML=i}}break;case"children":typeof n=="string"?Oa(e,n):(typeof n=="number"||typeof n=="bigint")&&Oa(e,""+n);break;case"onScroll":n!=null&&ce("scroll",e);break;case"onScrollEnd":n!=null&&ce("scrollend",e);break;case"onClick":n!=null&&(e.onclick=Oi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!bm.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(a=i.endsWith("Capture"),t=i.slice(2,a?i.length-7:void 0),l=e[Mt]||null,l=l!=null?l[i]:null,typeof l=="function"&&e.removeEventListener(t,l,a),typeof n=="function")){typeof l!="function"&&l!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(t,n,a);break e}i in e?e[i]=n:n===!0?e.setAttribute(i,""):Or(e,i,n)}}}function mt(e,t,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ce("error",e),ce("load",e);var n=!1,a=!1,l;for(l in i)if(i.hasOwnProperty(l)){var r=i[l];if(r!=null)switch(l){case"src":n=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Me(e,t,l,r,i,null)}}a&&Me(e,t,"srcSet",i.srcSet,i,null),n&&Me(e,t,"src",i.src,i,null);return;case"input":ce("invalid",e);var s=l=r=a=null,u=null,o=null;for(n in i)if(i.hasOwnProperty(n)){var c=i[n];if(c!=null)switch(n){case"name":a=c;break;case"type":r=c;break;case"checked":u=c;break;case"defaultChecked":o=c;break;case"value":l=c;break;case"defaultValue":s=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(z(137,t));break;default:Me(e,t,n,c,i,null)}}Sm(e,l,s,u,o,r,a,!1);return;case"select":ce("invalid",e),n=r=l=null;for(a in i)if(i.hasOwnProperty(a)&&(s=i[a],s!=null))switch(a){case"value":l=s;break;case"defaultValue":r=s;break;case"multiple":n=s;default:Me(e,t,a,s,i,null)}t=l,i=r,e.multiple=!!n,t!=null?Ea(e,!!n,t,!1):i!=null&&Ea(e,!!n,i,!0);return;case"textarea":ce("invalid",e),l=a=n=null;for(r in i)if(i.hasOwnProperty(r)&&(s=i[r],s!=null))switch(r){case"value":n=s;break;case"defaultValue":a=s;break;case"children":l=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(z(91));break;default:Me(e,t,r,s,i,null)}Em(e,n,a,l);return;case"option":for(u in i)i.hasOwnProperty(u)&&(n=i[u],n!=null)&&(u==="selected"?e.selected=n&&typeof n!="function"&&typeof n!="symbol":Me(e,t,u,n,i,null));return;case"dialog":ce("beforetoggle",e),ce("toggle",e),ce("cancel",e),ce("close",e);break;case"iframe":case"object":ce("load",e);break;case"video":case"audio":for(n=0;n<Kl.length;n++)ce(Kl[n],e);break;case"image":ce("error",e),ce("load",e);break;case"details":ce("toggle",e);break;case"embed":case"source":case"link":ce("error",e),ce("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(o in i)if(i.hasOwnProperty(o)&&(n=i[o],n!=null))switch(o){case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Me(e,t,o,n,i,null)}return;default:if($o(t)){for(c in i)i.hasOwnProperty(c)&&(n=i[c],n!==void 0&&Lo(e,t,c,n,i,void 0));return}}for(s in i)i.hasOwnProperty(s)&&(n=i[s],n!=null&&Me(e,t,s,n,i,null))}function E0(e,t,i,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,l=null,r=null,s=null,u=null,o=null,c=null;for(g in i){var h=i[g];if(i.hasOwnProperty(g)&&h!=null)switch(g){case"checked":break;case"value":break;case"defaultValue":u=h;default:n.hasOwnProperty(g)||Me(e,t,g,null,n,h)}}for(var m in n){var g=n[m];if(h=i[m],n.hasOwnProperty(m)&&(g!=null||h!=null))switch(m){case"type":l=g;break;case"name":a=g;break;case"checked":o=g;break;case"defaultChecked":c=g;break;case"value":r=g;break;case"defaultValue":s=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(z(137,t));break;default:g!==h&&Me(e,t,m,g,n,h)}}to(e,r,s,u,o,c,l,a);return;case"select":g=r=s=m=null;for(l in i)if(u=i[l],i.hasOwnProperty(l)&&u!=null)switch(l){case"value":break;case"multiple":g=u;default:n.hasOwnProperty(l)||Me(e,t,l,null,n,u)}for(a in n)if(l=n[a],u=i[a],n.hasOwnProperty(a)&&(l!=null||u!=null))switch(a){case"value":m=l;break;case"defaultValue":s=l;break;case"multiple":r=l;default:l!==u&&Me(e,t,a,l,n,u)}t=s,i=r,n=g,m!=null?Ea(e,!!i,m,!1):!!n!=!!i&&(t!=null?Ea(e,!!i,t,!0):Ea(e,!!i,i?[]:"",!1));return;case"textarea":g=m=null;for(s in i)if(a=i[s],i.hasOwnProperty(s)&&a!=null&&!n.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:Me(e,t,s,null,n,a)}for(r in n)if(a=n[r],l=i[r],n.hasOwnProperty(r)&&(a!=null||l!=null))switch(r){case"value":m=a;break;case"defaultValue":g=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(z(91));break;default:a!==l&&Me(e,t,r,a,n,l)}Dm(e,m,g);return;case"option":for(var y in i)m=i[y],i.hasOwnProperty(y)&&m!=null&&!n.hasOwnProperty(y)&&(y==="selected"?e.selected=!1:Me(e,t,y,null,n,m));for(u in n)m=n[u],g=i[u],n.hasOwnProperty(u)&&m!==g&&(m!=null||g!=null)&&(u==="selected"?e.selected=m&&typeof m!="function"&&typeof m!="symbol":Me(e,t,u,m,n,g));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in i)m=i[M],i.hasOwnProperty(M)&&m!=null&&!n.hasOwnProperty(M)&&Me(e,t,M,null,n,m);for(o in n)if(m=n[o],g=i[o],n.hasOwnProperty(o)&&m!==g&&(m!=null||g!=null))switch(o){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(z(137,t));break;default:Me(e,t,o,m,n,g)}return;default:if($o(t)){for(var B in i)m=i[B],i.hasOwnProperty(B)&&m!==void 0&&!n.hasOwnProperty(B)&&Lo(e,t,B,void 0,n,m);for(c in n)m=n[c],g=i[c],!n.hasOwnProperty(c)||m===g||m===void 0&&g===void 0||Lo(e,t,c,m,n,g);return}}for(var p in i)m=i[p],i.hasOwnProperty(p)&&m!=null&&!n.hasOwnProperty(p)&&Me(e,t,p,null,n,m);for(h in n)m=n[h],g=i[h],!n.hasOwnProperty(h)||m===g||m==null&&g==null||Me(e,t,h,m,n,g)}function Hf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function z0(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,i=performance.getEntriesByType("resource"),n=0;n<i.length;n++){var a=i[n],l=a.transferSize,r=a.initiatorType,s=a.duration;if(l&&s&&Hf(r)){for(r=0,s=a.responseEnd,n+=1;n<i.length;n++){var u=i[n],o=u.startTime;if(o>s)break;var c=u.transferSize,h=u.initiatorType;c&&Hf(h)&&(u=u.responseEnd,r+=c*(u<s?1:(s-o)/(u-o)))}if(--n,t+=8*(l+r)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Oo=null,Co=null;function hs(e){return e.nodeType===9?e:e.ownerDocument}function Kf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Mg(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Ro(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var qu=null;function A0(){var e=window.event;return e&&e.type==="popstate"?e===qu?!1:(qu=e,!0):(qu=null,!1)}var wg=typeof setTimeout=="function"?setTimeout:void 0,T0=typeof clearTimeout=="function"?clearTimeout:void 0,jf=typeof Promise=="function"?Promise:void 0,N0=typeof queueMicrotask=="function"?queueMicrotask:typeof jf<"u"?function(e){return jf.resolve(null).then(e).catch(M0)}:wg;function M0(e){setTimeout(function(){throw e})}function xn(e){return e==="head"}function Vf(e,t){var i=t,n=0;do{var a=i.nextSibling;if(e.removeChild(i),a&&a.nodeType===8)if(i=a.data,i==="/$"||i==="/&"){if(n===0){e.removeChild(a),Ka(t);return}n--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")n++;else if(i==="html")wl(e.ownerDocument.documentElement);else if(i==="head"){i=e.ownerDocument.head,wl(i);for(var l=i.firstChild;l;){var r=l.nextSibling,s=l.nodeName;l[Jl]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&l.rel.toLowerCase()==="stylesheet"||i.removeChild(l),l=r}}else i==="body"&&wl(e.ownerDocument.body);i=a}while(i);Ka(t)}function qf(e,t){var i=e;e=0;do{var n=i.nextSibling;if(i.nodeType===1?t?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(t?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),n&&n.nodeType===8)if(i=n.data,i==="/$"){if(e===0)break;e--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||e++;i=n}while(i)}function Bo(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var i=t;switch(t=t.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Bo(i),Zo(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function w0(e,t,i,n){for(;e.nodeType===1;){var a=i;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Jl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=ni(e.nextSibling),e===null)break}return null}function L0(e,t,i){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=ni(e.nextSibling),e===null))return null;return e}function Lg(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ni(e.nextSibling),e===null))return null;return e}function _o(e){return e.data==="$?"||e.data==="$~"}function Yo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function O0(e,t){var i=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||i.readyState!=="loading")t();else{var n=function(){t(),i.removeEventListener("DOMContentLoaded",n)};i.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function ni(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Uo=null;function Gf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"||i==="/&"){if(t===0)return ni(e.nextSibling);t--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||t++}e=e.nextSibling}return null}function Xf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(t===0)return e;t--}else i!=="/$"&&i!=="/&"||t++}e=e.previousSibling}return null}function Og(e,t,i){switch(t=hs(i),e){case"html":if(e=t.documentElement,!e)throw Error(z(452));return e;case"head":if(e=t.head,!e)throw Error(z(453));return e;case"body":if(e=t.body,!e)throw Error(z(454));return e;default:throw Error(z(451))}}function wl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Zo(e)}var ai=new Map,Zf=new Set;function ks(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Vi=De.d;De.d={f:C0,r:R0,D:B0,C:_0,L:Y0,m:U0,X:K0,S:H0,M:j0};function C0(){var e=Vi.f(),t=Rs();return e||t}function R0(e){var t=Va(e);t!==null&&t.tag===5&&t.type==="form"?zp(t):Vi.r(e)}var Za=typeof document>"u"?null:document;function Cg(e,t,i){var n=Za;if(n&&typeof t=="string"&&t){var a=Pt(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof i=="string"&&(a+='[crossorigin="'+i+'"]'),Zf.has(a)||(Zf.add(a),e={rel:e,crossOrigin:i,href:t},n.querySelector(a)===null&&(t=n.createElement("link"),mt(t,"link",e),rt(t),n.head.appendChild(t)))}}function B0(e){Vi.D(e),Cg("dns-prefetch",e,null)}function _0(e,t){Vi.C(e,t),Cg("preconnect",e,t)}function Y0(e,t,i){Vi.L(e,t,i);var n=Za;if(n&&e&&t){var a='link[rel="preload"][as="'+Pt(t)+'"]';t==="image"&&i&&i.imageSrcSet?(a+='[imagesrcset="'+Pt(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(a+='[imagesizes="'+Pt(i.imageSizes)+'"]')):a+='[href="'+Pt(e)+'"]';var l=a;switch(t){case"style":l=Ha(e);break;case"script":l=$a(e)}ai.has(l)||(e=Ke({rel:"preload",href:t==="image"&&i&&i.imageSrcSet?void 0:e,as:t},i),ai.set(l,e),n.querySelector(a)!==null||t==="style"&&n.querySelector(tr(l))||t==="script"&&n.querySelector(ir(l))||(t=n.createElement("link"),mt(t,"link",e),rt(t),n.head.appendChild(t)))}}function U0(e,t){Vi.m(e,t);var i=Za;if(i&&e){var n=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Pt(n)+'"][href="'+Pt(e)+'"]',l=a;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=$a(e)}if(!ai.has(l)&&(e=Ke({rel:"modulepreload",href:e},t),ai.set(l,e),i.querySelector(a)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(ir(l)))return}n=i.createElement("link"),mt(n,"link",e),rt(n),i.head.appendChild(n)}}}function H0(e,t,i){Vi.S(e,t,i);var n=Za;if(n&&e){var a=Da(n).hoistableStyles,l=Ha(e);t=t||"default";var r=a.get(l);if(!r){var s={loading:0,preload:null};if(r=n.querySelector(tr(l)))s.loading=5;else{e=Ke({rel:"stylesheet",href:e,"data-precedence":t},i),(i=ai.get(l))&&Lc(e,i);var u=r=n.createElement("link");rt(u),mt(u,"link",e),u._p=new Promise(function(o,c){u.onload=o,u.onerror=c}),u.addEventListener("load",function(){s.loading|=1}),u.addEventListener("error",function(){s.loading|=2}),s.loading|=4,qr(r,t,n)}r={type:"stylesheet",instance:r,count:1,state:s},a.set(l,r)}}}function K0(e,t){Vi.X(e,t);var i=Za;if(i&&e){var n=Da(i).hoistableScripts,a=$a(e),l=n.get(a);l||(l=i.querySelector(ir(a)),l||(e=Ke({src:e,async:!0},t),(t=ai.get(a))&&Oc(e,t),l=i.createElement("script"),rt(l),mt(l,"link",e),i.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(a,l))}}function j0(e,t){Vi.M(e,t);var i=Za;if(i&&e){var n=Da(i).hoistableScripts,a=$a(e),l=n.get(a);l||(l=i.querySelector(ir(a)),l||(e=Ke({src:e,async:!0,type:"module"},t),(t=ai.get(a))&&Oc(e,t),l=i.createElement("script"),rt(l),mt(l,"link",e),i.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(a,l))}}function $f(e,t,i,n){var a=(a=sn.current)?ks(a):null;if(!a)throw Error(z(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(t=Ha(i.href),i=Da(a).hoistableStyles,n=i.get(t),n||(n={type:"style",instance:null,count:0,state:null},i.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=Ha(i.href);var l=Da(a).hoistableStyles,r=l.get(e);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,r),(l=a.querySelector(tr(e)))&&!l._p&&(r.instance=l,r.state.loading=5),ai.has(e)||(i={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},ai.set(e,i),l||V0(a,e,i,r.state))),t&&n===null)throw Error(z(528,""));return r}if(t&&n!==null)throw Error(z(529,""));return null;case"script":return t=i.async,i=i.src,typeof i=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=$a(i),i=Da(a).hoistableScripts,n=i.get(t),n||(n={type:"script",instance:null,count:0,state:null},i.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(z(444,e))}}function Ha(e){return'href="'+Pt(e)+'"'}function tr(e){return'link[rel="stylesheet"]['+e+"]"}function Rg(e){return Ke({},e,{"data-precedence":e.precedence,precedence:null})}function V0(e,t,i,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),mt(t,"link",i),rt(t),e.head.appendChild(t))}function $a(e){return'[src="'+Pt(e)+'"]'}function ir(e){return"script[async]"+e}function Qf(e,t,i){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Pt(i.href)+'"]');if(n)return t.instance=n,rt(n),n;var a=Ke({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),rt(n),mt(n,"style",a),qr(n,i.precedence,e),t.instance=n;case"stylesheet":a=Ha(i.href);var l=e.querySelector(tr(a));if(l)return t.state.loading|=4,t.instance=l,rt(l),l;n=Rg(i),(a=ai.get(a))&&Lc(n,a),l=(e.ownerDocument||e).createElement("link"),rt(l);var r=l;return r._p=new Promise(function(s,u){r.onload=s,r.onerror=u}),mt(l,"link",n),t.state.loading|=4,qr(l,i.precedence,e),t.instance=l;case"script":return l=$a(i.src),(a=e.querySelector(ir(l)))?(t.instance=a,rt(a),a):(n=i,(a=ai.get(l))&&(n=Ke({},i),Oc(n,a)),e=e.ownerDocument||e,a=e.createElement("script"),rt(a),mt(a,"link",n),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(z(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,qr(n,i.precedence,e));return t.instance}function qr(e,t,i){for(var n=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=n.length?n[n.length-1]:null,l=a,r=0;r<n.length;r++){var s=n[r];if(s.dataset.precedence===t)l=s;else if(l!==a)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=i.nodeType===9?i.head:i,t.insertBefore(e,t.firstChild))}function Lc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Oc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Gr=null;function Jf(e,t,i){if(Gr===null){var n=new Map,a=Gr=new Map;a.set(i,n)}else a=Gr,n=a.get(i),n||(n=new Map,a.set(i,n));if(n.has(e))return n;for(n.set(e,null),i=i.getElementsByTagName(e),a=0;a<i.length;a++){var l=i[a];if(!(l[Jl]||l[ct]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var r=l.getAttribute(t)||"";r=e+r;var s=n.get(r);s?s.push(l):n.set(r,[l])}}return n}function Ff(e,t,i){e=e.ownerDocument||e,e.head.insertBefore(i,t==="title"?e.querySelector("head > title"):null)}function q0(e,t,i){if(i===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Bg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function G0(e,t,i,n){if(i.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var a=Ha(n.href),l=t.querySelector(tr(a));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ys.bind(e),t.then(e,e)),i.state.loading|=4,i.instance=l,rt(l);return}l=t.ownerDocument||t,n=Rg(n),(a=ai.get(a))&&Lc(n,a),l=l.createElement("link"),rt(l);var r=l;r._p=new Promise(function(s,u){r.onload=s,r.onerror=u}),mt(l,"link",n),i.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(i,t),(t=i.state.preload)&&(i.state.loading&3)===0&&(e.count++,i=ys.bind(e),t.addEventListener("load",i),t.addEventListener("error",i))}}var Gu=0;function X0(e,t){return e.stylesheets&&e.count===0&&Xr(e,e.stylesheets),0<e.count||0<e.imgCount?function(i){var n=setTimeout(function(){if(e.stylesheets&&Xr(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&Gu===0&&(Gu=62500*z0());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xr(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>Gu?50:800)+t);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(a)}}:null}function ys(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xr(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var bs=null;function Xr(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,bs=new Map,t.forEach(Z0,e),bs=null,ys.call(e))}function Z0(e,t){if(!(t.state.loading&4)){var i=bs.get(e);if(i)var n=i.get(null);else{i=new Map,bs.set(e,i);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<a.length;l++){var r=a[l];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(i.set(r.dataset.precedence,r),n=r)}n&&i.set(null,n)}a=t.instance,r=a.getAttribute("data-precedence"),l=i.get(r)||n,l===n&&i.set(null,a),i.set(r,a),this.count++,n=ys.bind(this),a.addEventListener("load",n),a.addEventListener("error",n),l?l.parentNode.insertBefore(a,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var Vl={$$typeof:Li,Provider:null,Consumer:null,_currentValue:Cn,_currentValue2:Cn,_threadCount:0};function $0(e,t,i,n,a,l,r,s,u){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=hu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=hu(0),this.hiddenUpdates=hu(null),this.identifierPrefix=n,this.onUncaughtError=a,this.onCaughtError=l,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=u,this.incompleteTransitions=new Map}function _g(e,t,i,n,a,l,r,s,u,o,c,h){return e=new $0(e,t,i,r,u,o,c,h,s),t=1,l===!0&&(t|=24),l=_t(3,null,null,t),e.current=l,l.stateNode=e,t=ac(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:n,isDehydrated:i,cache:t},sc(l),e}function Yg(e){return e?(e=ba,e):ba}function Ug(e,t,i,n,a,l){a=Yg(a),n.context===null?n.context=a:n.pendingContext=a,n=on(t),n.payload={element:i},l=l===void 0?null:l,l!==null&&(n.callback=l),i=cn(e,n,t),i!==null&&(Nt(i,e,t),Sl(i,e,t))}function Wf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<t?i:t}}function Cc(e,t){Wf(e,t),(e=e.alternate)&&Wf(e,t)}function Hg(e){if(e.tag===13||e.tag===31){var t=Zn(e,67108864);t!==null&&Nt(t,e,67108864),Cc(e,67108864)}}function If(e){if(e.tag===13||e.tag===31){var t=jt();t=Go(t);var i=Zn(e,t);i!==null&&Nt(i,e,t),Cc(e,t)}}var vs=!0;function Q0(e,t,i,n){var a=F.T;F.T=null;var l=De.p;try{De.p=2,Rc(e,t,i,n)}finally{De.p=l,F.T=a}}function J0(e,t,i,n){var a=F.T;F.T=null;var l=De.p;try{De.p=8,Rc(e,t,i,n)}finally{De.p=l,F.T=a}}function Rc(e,t,i,n){if(vs){var a=Ho(n);if(a===null)Vu(e,t,n,xs,i),Pf(e,n);else if(W0(a,e,t,i,n))n.stopPropagation();else if(Pf(e,n),t&4&&-1<F0.indexOf(e)){for(;a!==null;){var l=Va(a);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var r=wn(l.pendingLanes);if(r!==0){var s=l;for(s.pendingLanes|=2,s.entangledLanes|=2;r;){var u=1<<31-Kt(r);s.entanglements[1]|=u,r&=~u}ki(l),(Se&6)===0&&(cs=Ut()+500,er(0,!1))}}break;case 31:case 13:s=Zn(l,2),s!==null&&Nt(s,l,2),Rs(),Cc(l,2)}if(l=Ho(n),l===null&&Vu(e,t,n,xs,i),l===a)break;a=l}a!==null&&n.stopPropagation()}else Vu(e,t,n,null,i)}}function Ho(e){return e=Qo(e),Bc(e)}var xs=null;function Bc(e){if(xs=null,e=ma(e),e!==null){var t=Xl(e);if(t===null)e=null;else{var i=t.tag;if(i===13){if(e=lm(t),e!==null)return e;e=null}else if(i===31){if(e=rm(t),e!==null)return e;e=null}else if(i===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xs=e,null}function Kg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Yk()){case cm:return 2;case dm:return 8;case Fr:case Uk:return 32;case fm:return 268435456;default:return 32}default:return 32}}var Ko=!1,mn=null,pn=null,gn=null,ql=new Map,Gl=new Map,en=[],F0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Pf(e,t){switch(e){case"focusin":case"focusout":mn=null;break;case"dragenter":case"dragleave":pn=null;break;case"mouseover":case"mouseout":gn=null;break;case"pointerover":case"pointerout":ql.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Gl.delete(t.pointerId)}}function dl(e,t,i,n,a,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:i,eventSystemFlags:n,nativeEvent:l,targetContainers:[a]},t!==null&&(t=Va(t),t!==null&&Hg(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function W0(e,t,i,n,a){switch(t){case"focusin":return mn=dl(mn,e,t,i,n,a),!0;case"dragenter":return pn=dl(pn,e,t,i,n,a),!0;case"mouseover":return gn=dl(gn,e,t,i,n,a),!0;case"pointerover":var l=a.pointerId;return ql.set(l,dl(ql.get(l)||null,e,t,i,n,a)),!0;case"gotpointercapture":return l=a.pointerId,Gl.set(l,dl(Gl.get(l)||null,e,t,i,n,a)),!0}return!1}function jg(e){var t=ma(e.target);if(t!==null){var i=Xl(t);if(i!==null){if(t=i.tag,t===13){if(t=lm(i),t!==null){e.blockedOn=t,Bd(e.priority,function(){If(i)});return}}else if(t===31){if(t=rm(i),t!==null){e.blockedOn=t,Bd(e.priority,function(){If(i)});return}}else if(t===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Zr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var i=Ho(e.nativeEvent);if(i===null){i=e.nativeEvent;var n=new i.constructor(i.type,i);no=n,i.target.dispatchEvent(n),no=null}else return t=Va(i),t!==null&&Hg(t),e.blockedOn=i,!1;t.shift()}return!0}function em(e,t,i){Zr(e)&&i.delete(t)}function I0(){Ko=!1,mn!==null&&Zr(mn)&&(mn=null),pn!==null&&Zr(pn)&&(pn=null),gn!==null&&Zr(gn)&&(gn=null),ql.forEach(em),Gl.forEach(em)}function wr(e,t){e.blockedOn===t&&(e.blockedOn=null,Ko||(Ko=!0,it.unstable_scheduleCallback(it.unstable_NormalPriority,I0)))}var Lr=null;function tm(e){Lr!==e&&(Lr=e,it.unstable_scheduleCallback(it.unstable_NormalPriority,function(){Lr===e&&(Lr=null);for(var t=0;t<e.length;t+=3){var i=e[t],n=e[t+1],a=e[t+2];if(typeof n!="function"){if(Bc(n||i)===null)continue;break}var l=Va(i);l!==null&&(e.splice(t,3),t-=3,vo(l,{pending:!0,data:a,method:i.method,action:n},n,a))}}))}function Ka(e){function t(u){return wr(u,e)}mn!==null&&wr(mn,e),pn!==null&&wr(pn,e),gn!==null&&wr(gn,e),ql.forEach(t),Gl.forEach(t);for(var i=0;i<en.length;i++){var n=en[i];n.blockedOn===e&&(n.blockedOn=null)}for(;0<en.length&&(i=en[0],i.blockedOn===null);)jg(i),i.blockedOn===null&&en.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(n=0;n<i.length;n+=3){var a=i[n],l=i[n+1],r=a[Mt]||null;if(typeof l=="function")r||tm(i);else if(r){var s=null;if(l&&l.hasAttribute("formAction")){if(a=l,r=l[Mt]||null)s=r.formAction;else if(Bc(a)!==null)continue}else s=r.action;typeof s=="function"?i[n+1]=s:(i.splice(n,3),n-=3),tm(i)}}}function Vg(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),n||setTimeout(i,20)}function i(){if(!n&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(i,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function _c(e){this._internalRoot=e}Ys.prototype.render=_c.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));var i=t.current,n=jt();Ug(i,n,e,t,null,null)};Ys.prototype.unmount=_c.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ug(e.current,2,null,e,null,null),Rs(),t[ja]=null}};function Ys(e){this._internalRoot=e}Ys.prototype.unstable_scheduleHydration=function(e){if(e){var t=km();e={blockedOn:null,target:e,priority:t};for(var i=0;i<en.length&&t!==0&&t<en[i].priority;i++);en.splice(i,0,e),i===0&&jg(e)}};var im=nm.version;if(im!=="19.2.8")throw Error(z(527,im,"19.2.8"));De.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=wk(t),e=e!==null?sm(e):null,e=e===null?null:e.stateNode,e};var P0={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:F,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(fl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!fl.isDisabled&&fl.supportsFiber))try{Zl=fl.inject(P0),Ht=fl}catch{}var fl;Us.createRoot=function(e,t){if(!am(e))throw Error(z(299));var i=!1,n="",a=Cp,l=Rp,r=Bp;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=_g(e,1,!1,null,null,i,n,null,a,l,r,Vg),e[ja]=t.current,wc(e),new _c(t)};Us.hydrateRoot=function(e,t,i){if(!am(e))throw Error(z(299));var n=!1,a="",l=Cp,r=Rp,s=Bp,u=null;return i!=null&&(i.unstable_strictMode===!0&&(n=!0),i.identifierPrefix!==void 0&&(a=i.identifierPrefix),i.onUncaughtError!==void 0&&(l=i.onUncaughtError),i.onCaughtError!==void 0&&(r=i.onCaughtError),i.onRecoverableError!==void 0&&(s=i.onRecoverableError),i.formState!==void 0&&(u=i.formState)),t=_g(e,1,!0,t,i??null,n,a,u,l,r,s,Vg),t.context=Yg(null),i=t.current,n=jt(),n=Go(n),a=on(n),a.callback=null,cn(i,a,n),i=n,t.current.lanes=i,Ql(t,i),ki(t),e[ja]=t.current,wc(e),new Ys(t)};Us.version="19.2.8"});var Zg=ci((Rb,Xg)=>{"use strict";function Gg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Gg)}catch(e){console.error(e)}}Gg(),Xg.exports=qg()});var Dn,Be,Lt,Ce,Gt,Vc,Ks,qc,Wa,Ig,Pg,eh,th,js,Vs,Kb,ih,nh,ah,lh,rh,sh,uh,oh,qs,ch,dh,fh,mh,ph,gh,hh,jb,Vb,ar=$t(()=>{"use strict";Dn=Ze(Di()),Be=e=>t=>Dn.default.createElement("svg",{width:t?.size??16,height:t?.size??16,viewBox:"0 0 24 24",className:t?.className,style:t?.style,onClick:t?.onClick,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,xmlns:"http://www.w3.org/2000/svg"},e),Lt=e=>Dn.default.createElement("path",{d:e,key:e}),Ce=(e,t,i,n)=>Dn.default.createElement("line",{x1:e,y1:t,x2:i,y2:n,key:`${e}${t}${i}${n}`}),Gt=e=>Dn.default.createElement("polyline",{points:e,key:e}),Vc=e=>Dn.default.createElement("polygon",{points:e,key:e}),Ks=(e,t,i,n,a=0)=>Dn.default.createElement("rect",{x:e,y:t,width:i,height:n,rx:a,key:`r${e}${t}${i}${n}`}),qc=(e,t,i)=>Dn.default.createElement("circle",{cx:e,cy:t,r:i,key:`c${e}${t}${i}`}),Wa=Be([Vc("6 3 20 12 6 21 6 3")]),Ig=Be([Ks(6,4,4,16),Ks(14,4,4,16)]),Pg=Be([Vc("19 20 9 12 19 4 19 20"),Ce(5,19,5,5)]),eh=Be([Vc("5 4 15 12 5 20 5 4"),Ce(19,5,19,19)]),th=Be([Ks(3,3,18,18,2)]),js=Be([Gt("1 4 1 10 7 10"),Lt("M3.51 15a9 9 0 1 0 2.13-9.36L1 10")]),Vs=Be([Lt("M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"),Ce(12,9,12,13),Ce(12,17,12.01,17)]),Kb=Be([Gt("4 17 10 11 4 5"),Ce(12,19,20,19)]),ih=Be([Ce(12,5,12,19),Ce(5,12,19,12)]),nh=Be([Lt("M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z")]),ah=Be([Lt("M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"),Lt("M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71")]),lh=Be([qc(11,11,8),Ce(21,21,16.65,16.65),Ce(11,8,11,14),Ce(8,11,14,11)]),rh=Be([qc(11,11,8),Ce(21,21,16.65,16.65),Ce(8,11,14,11)]),sh=Be([Gt("3 6 5 6 21 6"),Lt("M19 6l-1 14H6L5 6"),Ce(10,11,10,17),Ce(14,11,14,17)]),uh=Be([Gt("15 3 21 3 21 9"),Gt("9 21 3 21 3 15"),Ce(21,3,14,10),Ce(3,21,10,14)]),oh=Be([Ce(18,6,6,18),Ce(6,6,18,18)]),qs=Be([Gt("6 9 12 15 18 9")]),ch=Be([Gt("9 18 15 12 9 6")]),dh=Be([Gt("18 16 22 12 18 8"),Gt("6 8 2 12 6 16"),Ce(14,4,10,20)]),fh=Be([Gt("15 10 20 15 15 20"),Lt("M4 4v7a4 4 0 0 0 4 4h12")]),mh=Be([Lt("M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"),Gt("14 2 14 8 20 8"),Gt("10 13 8 15 10 17"),Gt("14 13 16 15 14 17")]),ph=Be([Lt("M22 10L12 5 2 10l10 5 10-5z"),Lt("M6 12v5c3 3 9 3 12 0v-5")]),gh=Be([Ks(3,11,18,11,2),Lt("M7 11V7a5 5 0 0 1 10 0v4")]),hh=Be([Lt("M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"),Lt("M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z")]),jb=Be([Lt("M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z")]),Vb=Be([qc(12,12,5),Ce(12,1,12,3),Ce(12,21,12,23),Ce(4.22,4.22,5.64,5.64),Ce(18.36,18.36,19.78,19.78),Ce(1,12,3,12),Ce(21,12,23,12),Ce(4.22,19.78,5.64,18.36),Ce(18.36,5.64,19.78,4.22)])});var yh=ci(Gs=>{"use strict";var ob=Symbol.for("react.transitional.element"),cb=Symbol.for("react.fragment");function kh(e,t,i){var n=null;if(i!==void 0&&(n=""+i),t.key!==void 0&&(n=""+t.key),"key"in t){i={};for(var a in t)a!=="key"&&(i[a]=t[a])}else i=t;return t=i.ref,{$$typeof:ob,type:e,key:n,ref:t!==void 0?t:null,props:i}}Gs.Fragment=cb;Gs.jsx=kh;Gs.jsxs=kh});var pt=ci((Xb,bh)=>{"use strict";bh.exports=yh()});var vh,Ot,qi,Xc=$t(()=>{"use strict";vh=["#f59e0b","#fb7185","#a78bfa","#34d399","#f472b6","#60a5fa","#fb923c","#a3e635","#e879f9"],Ot=e=>vh[Math.min(Math.max(e,0),vh.length-1)],qi=(e,t)=>{let i=parseInt(e.slice(1),16);return`rgba(${i>>16&255}, ${i>>8&255}, ${i&255}, ${t})`}});function Sh(e){let t=[];for(let i of e){let n=t.length;if(!(n>0&&t[n-1].x===i.x&&t[n-1].y===i.y)){if(n>1){let a=t[n-2],l=t[n-1];if(a.x===l.x&&l.x===i.x||a.y===l.y&&l.y===i.y){t[n-1]=i;continue}}t.push(i)}}return t}function Dh(e,t){let i={};if(t.length===0)return i;let n=1/0,a=1/0,l=-1/0,r=-1/0,s=(E,N)=>{n=Math.min(n,E),a=Math.min(a,N),l=Math.max(l,E),r=Math.max(r,N)};e.forEach(E=>{s(E.x,E.y),s(E.x+E.w,E.y+E.h)}),t.forEach(E=>{s(E.sx,E.sy),s(E.tx,E.ty)});let u=110;n-=u,a-=u,l+=u,r+=u;let o=12;for(;(l-n)/o*((r-a)/o)>16e3;)o+=4;let c=Math.ceil((l-n)/o)+1,h=Math.ceil((r-a)/o)+1,m=c*h,g=(E,N)=>N*c+E,y=E=>Math.min(c-1,Math.max(0,Math.round((E-n)/o))),M=E=>Math.min(h-1,Math.max(0,Math.round((E-a)/o))),B=new Uint8Array(m);for(let E of e){let N=y(E.x-En),C=y(E.x+E.w+En),S=M(E.y-En),x=M(E.y+E.h+En);for(let w=S;w<=x;w++)for(let R=N;R<=C;R++){let H=n+R*o,X=a+w*o;H>E.x-En&&H<E.x+E.w+En&&X>E.y-En&&X<E.y+E.h+En&&(B[g(R,w)]=1)}}let p=new Uint8Array(m),d=new Uint8Array(m),k=new Float32Array(m*4),D=new Int32Array(m*4),L=new Uint8Array(m*4);for(let E of t){let N=E.sx+Zc[E.sdir]*Zs,C=E.sy+$c[E.sdir]*Zs,S=E.tx-Zc[E.tdir]*Zs,x=E.ty-$c[E.tdir]*Zs,w=g(y(N),M(C)),R=g(y(S),M(x)),H=B[w],X=B[R];B[w]=0,B[R]=0,k.fill(1/0),L.fill(0),D.fill(-1);let J=new Qc,re=R%c,ge=(R-re)/c,be=$=>{let _e=$%c,xe=($-_e)/c;return Math.abs(_e-re)+Math.abs(xe-ge)},ze=w*4+E.sdir;k[ze]=0,J.push(be(w),ze);let ve=-1,ut=0;for(;J.size>0&&ut<db;){let $=J.pop();if(L[$])continue;L[$]=1,ut++;let _e=$/4|0,xe=$%4;if(_e===R){if(xe===E.tdir){ve=$;break}let ne=_e*4+E.tdir,xt=k[$]+xh;xt<k[ne]&&(k[ne]=xt,D[ne]=$,J.push(xt,ne))}let at=_e%c,An=(_e-at)/c;for(let ne=0;ne<4;ne++){if(ne===(xe+2&3))continue;let xt=at+Zc[ne],Tn=An+$c[ne];if(xt<0||Tn<0||xt>=c||Tn>=h)continue;let Xt=g(xt,Tn);if(B[Xt])continue;let Pn=ne===0||ne===2,gt=1+(ne!==xe?xh:0);gt+=Pn?p[Xt]*7+d[Xt]*2:d[Xt]*7+p[Xt]*2;let li=Xt*4+ne,xi=k[$]+gt;xi<k[li]&&(k[li]=xi,D[li]=$,J.push(xi+be(Xt),li))}}if(B[w]=H,B[R]=X,ve<0){i[E.id]=null;continue}let _=[];for(let $=ve;$!==-1;$=D[$])_.push($/4|0);_.reverse();for(let $=1;$<_.length;$++){let _e=_[$-1],xe=_[$];_e!==xe&&(Math.abs(_e-xe)===1?(p[_e]=Math.min(3,p[_e]+1),p[xe]=Math.min(3,p[xe]+1)):(d[_e]=Math.min(3,d[_e]+1),d[xe]=Math.min(3,d[xe]+1)))}let A=_.map($=>{let _e=$%c,xe=($-_e)/c;return{x:n+_e*o,y:a+xe*o}});A=Sh(A);let Y=E.sdir===0||E.sdir===2,U=E.tdir===0||E.tdir===2,W=A.every($=>$.y===A[0].y),he=A.every($=>$.x===A[0].x);if(Y&&U&&W&&Math.abs(C-x)>.5){let $=Math.round((N+S)/2);A=[{x:N,y:C},{x:$,y:C},{x:$,y:x},{x:S,y:x}]}else if(!Y&&!U&&he&&Math.abs(N-S)>.5){let $=Math.round((C+x)/2);A=[{x:N,y:C},{x:N,y:$},{x:S,y:$},{x:S,y:x}]}else if(A.length===1)A=[{x:N,y:C},{x:S,y:x}];else{let $={...A[0]};if(A[0].y===A[1].y===Y){A[0]={x:N,y:C};for(let ne=1;ne<A.length;ne++)if(Y&&A[ne].y===$.y)A[ne]={x:A[ne].x,y:C};else if(!Y&&A[ne].x===$.x)A[ne]={x:N,y:A[ne].y};else break}else A[0]=Y?{x:A[0].x,y:C}:{x:N,y:A[0].y},A.unshift({x:N,y:C});let xe=A.length-1,at={...A[xe]};if(A[xe-1].y===A[xe].y===U){A[xe]={x:S,y:x};for(let ne=xe-1;ne>=0;ne--)if(U&&A[ne].y===at.y)A[ne]={x:A[ne].x,y:x};else if(!U&&A[ne].x===at.x)A[ne]={x:S,y:A[ne].y};else break}else A[xe]=U?{x:A[xe].x,y:x}:{x:S,y:A[xe].y},A.push({x:S,y:x})}i[E.id]=Sh([{x:E.sx,y:E.sy},...A,{x:E.tx,y:E.ty}])}return i}function Jc(e,t=10){if(e.length<2)return"";let i=`M ${e[0].x} ${e[0].y}`;for(let a=1;a<e.length-1;a++){let l=e[a-1],r=e[a],s=e[a+1],u=Math.hypot(r.x-l.x,r.y-l.y),o=Math.hypot(s.x-r.x,s.y-r.y),c=Math.min(t,u/2,o/2),h=r.x-(r.x-l.x)/u*c,m=r.y-(r.y-l.y)/u*c,g=r.x+(s.x-r.x)/o*c,y=r.y+(s.y-r.y)/o*c;i+=` L ${h} ${m} Q ${r.x} ${r.y} ${g} ${y}`}let n=e[e.length-1];return i+=` L ${n.x} ${n.y}`,i}function Eh(e){let t=0,i=0;for(let n=0;n<e.length-1;n++){let a=Math.hypot(e[n+1].x-e[n].x,e[n+1].y-e[n].y);a>t&&(t=a,i=n)}return{x:(e[i].x+e[i+1].x)/2,y:(e[i].y+e[i+1].y)/2}}var Zc,$c,Zs,En,xh,db,Qc,zh=$t(()=>{"use strict";Zc=[1,0,-1,0],$c=[0,1,0,-1],Zs=18,En=10,xh=6,db=9e4,Qc=class{constructor(){this.keys=[];this.vals=[]}get size(){return this.keys.length}push(t,i){let n=this.keys,a=this.vals,l=n.length;for(n.push(t),a.push(i);l>0;){let r=l-1>>1;if(n[r]<=t)break;n[l]=n[r],a[l]=a[r],l=r}n[l]=t,a[l]=i}pop(){let t=this.keys,i=this.vals,n=i[0],a=t.pop(),l=i.pop(),r=t.length;if(r>0){let s=0;for(;;){let u=2*s+1;if(u>=r||(u+1<r&&t[u+1]<t[u]&&u++,t[u]>=a))break;t[s]=t[u],i[s]=i[u],s=u}t[s]=a,i[s]=l}return n}}});var Mh={};tl(Mh,{default:()=>Nh});function Th(e,t,i){return e==="none"||!t?"i\u015Faret":e==="addrdata"&&i!==void 0?`${t} (${i})`:t}function Ia(e){return e?.type==="struct_node"?nt:oi}function zn(e){if(e?.type==="struct_node"){let t=(e?.fields??[]).length;return Fn+t*Wn+10}return lr}function fb(e,t){if(!t||t==="__self")return Fn/2;let n=(e?.fields??[]).findIndex(a=>a?.name===t);return n<0?zn(e)/2:Fn+n*Wn+Wn/2}function Nh({nodes:e,edges:t,onNodeMove:i,onHover:n,hoveredInfo:a,resetSignal:l}){let r=(0,te.useRef)(null),[s,u]=(0,te.useState)({x:0,y:0,w:1200,h:700}),o=(0,te.useRef)(s);o.current=s;let[c,h]=(0,te.useState)(!1),[m,g]=(0,te.useState)({x:0,y:0}),[y,M]=(0,te.useState)(null),[B,p]=(0,te.useState)({x:0,y:0}),[d,k]=(0,te.useState)("addr"),[D,L]=(0,te.useState)(!1);(0,te.useEffect)(()=>{try{localStorage.getItem("pv-info-open")==="1"&&L(!0)}catch{}},[]);let E=f=>L(b=>{let T=f(b);try{localStorage.setItem("pv-info-open",T?"1":"0")}catch{}return T}),[N,C]=(0,te.useState)(null),[S,x]=(0,te.useState)(null),[w,R]=(0,te.useState)({}),[H,X]=(0,te.useState)({}),[J,re]=(0,te.useState)({}),[ge,be]=(0,te.useState)(null),ze=(0,te.useRef)(!1),ve=(0,te.useRef)(new Set);(0,te.useEffect)(()=>{R({}),ve.current=new Set,X({}),re({}),C(null),x(null)},[l]);let ut=(0,te.useMemo)(()=>{let f=V=>V?.position??{x:0,y:0},b={},T={};e.forEach(V=>{T[V.id]=V}),e.forEach(V=>{w[V.id]&&(b[V.id]=w[V.id])});let O=V=>!w[V.id]&&V.memRegion==="heap"&&ve.current.size>0&&!ve.current.has(V.id),j=!0,P=0;for(;j&&P++<e.length+2;){j=!1;for(let V of e){if(b[V.id]||!O(V))continue;let Xe=[...t.filter(Ae=>Ae.targetId===V.id&&Ae.sourceId!==V.id).map(Ae=>Ae.sourceId),...t.filter(Ae=>Ae.sourceId===V.id&&Ae.targetId!==V.id).map(Ae=>Ae.targetId)].find(Ae=>b[Ae]&&T[Ae]);if(!Xe)continue;let q=f(T[Xe]),Ee=b[Xe],fe=f(V);b[V.id]={x:fe.x+(Ee.x-q.x),y:fe.y+(Ee.y-q.y)},j=!0}}let ee=14,I=30,Le=V=>!w[V.id]&&ve.current.size>0&&!ve.current.has(V.id);e.forEach(V=>{!b[V.id]&&Le(V)&&(b[V.id]=f(V))});let ke=e.filter(V=>b[V.id]&&Le(V));if(ke.length){let V=new Set(ke.map(q=>q.id)),oe=[];e.forEach(q=>{if(!V.has(q.id)){let Ee=b[q.id]??f(q);oe.push({x:Ee.x,y:Ee.y,w:Ia(q),h:zn(q)})}});let Xe=(q,Ee,fe,Ae)=>oe.some(Ve=>q<Ve.x+Ve.w+ee&&q+fe+ee>Ve.x&&Ee<Ve.y+Ve.h+I&&Ee+Ae+I>Ve.y);for(let q of ke){let Ee=Ia(q),fe=zn(q),{x:Ae,y:Ve}=b[q.id];if(Xe(Ae,Ve,Ee,fe)){let Zt=!1;for(let Zi=1;Zi<=8&&!Zt;Zi++){let Dt=(Ee+ee)*Zi,ta=(fe+I)*Zi;for(let[ed,td]of[[0,ta],[Dt,0],[-Dt,0],[Dt,ta],[-Dt,ta],[0,-ta],[Dt,-ta],[-Dt,-ta]])if(!Xe(Ae+ed,Ve+td,Ee,fe)){Ae+=ed,Ve+=td,Zt=!0;break}}b[q.id]={x:Ae,y:Ve}}oe.push({x:Ae,y:Ve,w:Ee,h:fe})}}return b},[e,t,w]),_=(0,te.useCallback)(f=>ut[f?.id??""]??f?.position??{x:0,y:0},[ut]),A=(0,te.useCallback)(()=>{if(!e.length)return null;let f=1/0,b=1/0,T=-1/0,O=-1/0;for(let j of e){let P=_(j),ee=Ia(j),I=zn(j);f=Math.min(f,P.x),b=Math.min(b,P.y),T=Math.max(T,P.x+ee),O=Math.max(O,P.y+I)}return{minX:f,minY:b,maxX:T,maxY:O}},[e,_]),Y=(0,te.useCallback)(()=>{let f=A();if(!f)return;let b=r?.current?.getBoundingClientRect(),T=b&&b.width>0&&b.height>0?b.width/b.height:1200/700,O=70,j=f.maxX-f.minX+O*2,P=f.maxY-f.minY+O*2,ee=Math.max(j,P*T),I=ee/T;ee=Math.min(Math.max(ee,300),5e3),I=Math.min(Math.max(I,200),5e3);let Le=(f.minX+f.maxX)/2,ke=(f.minY+f.maxY)/2;u({x:Le-ee/2,y:ke-I/2,w:ee,h:I})},[A]),U=(0,te.useRef)(Y);U.current=Y,(0,te.useEffect)(()=>{let f=A();if(!f)return;(()=>{let T=o.current;return f.minX<T.x||f.minY<T.y||f.maxX>T.x+T.w||f.maxY>T.y+T.h})()&&U.current()},[e,A]);let W=(0,te.useCallback)((f,b)=>{let T=r?.current;if(!T)return{x:0,y:0};let O=T.getBoundingClientRect(),j=s.w/(O?.width??1),P=s.h/(O?.height??1);return{x:s.x+(f-(O?.left??0))*j,y:s.y+(b-(O?.top??0))*P}},[s]),he=(0,te.useCallback)(f=>{y||(C(null),x(null),h(!0),g({x:f.clientX,y:f.clientY}))},[y]),$=(0,te.useCallback)(f=>{if(ge){let b=W(f.clientX,f.clientY);X(T=>{let O=[...T[ge.edgeId]??[]];return O[ge.idx]=b,{...T,[ge.edgeId]:O}});return}if(c&&!y){let b=r?.current;if(!b)return;let T=b.getBoundingClientRect(),O=s.w/(T?.width??1),j=s.h/(T?.height??1),P=(f.clientX-m.x)*O,ee=(f.clientY-m.y)*j;u(I=>({...I,x:I.x-P,y:I.y-ee})),g({x:f.clientX,y:f.clientY})}if(y){let b=W(f.clientX,f.clientY),T=b.x-B.x,O=b.y-B.y;ze.current=!0,e.forEach(j=>ve.current.add(j.id)),R(j=>({...j,[y]:{x:T,y:O}})),i(y,T,O)}},[c,m,y,B,s,W,i,ge,e]),_e=(0,te.useCallback)(()=>{if(y&&!ze.current){let f=y;C(b=>b===f?null:f),x(null)}h(!1),M(null),be(null)},[y]);(0,te.useEffect)(()=>{let f=r.current;if(!f)return;let b=T=>{T.preventDefault(),T.stopPropagation();let O=Math.max(-60,Math.min(60,T.deltaMode===1?T.deltaY*20:T.deltaY)),j=Math.exp(O*7e-4),P=f.getBoundingClientRect(),ee=(T.clientX-P.left)/(P.width||1),I=(T.clientY-P.top)/(P.height||1);u(Le=>{let ke=Math.max(200,Math.min(5e3,Le.w*j)),V=Math.max(200*(Le.h/Le.w),Math.min(5e3*(Le.h/Le.w),Le.h*(ke/Le.w))),oe=Le.x+ee*Le.w,Xe=Le.y+I*Le.h;return{x:oe-ee*ke,y:Xe-I*V,w:ke,h:V}})};return f.addEventListener("wheel",b,{passive:!1}),()=>f.removeEventListener("wheel",b)},[s]),(0,te.useEffect)(()=>{let f=b=>{let T=b?.detail;if(!T)return;if(T.direction==="fit"){U.current();return}if(T.direction==="reset"){u({x:0,y:0,w:1200,h:700});return}let O=T.direction==="in"?.85:1.15;u(j=>({x:j.x,y:j.y,w:Math.max(200,Math.min(5e3,j.w*O)),h:Math.max(200,Math.min(5e3,j.h*O))}))};return window.addEventListener("pointer-viz-zoom",f),()=>window.removeEventListener("pointer-viz-zoom",f)},[]);let xe=(0,te.useCallback)((f,b)=>{b.stopPropagation();let T=(e??[]).find(P=>P?.id===f);if(!T)return;let O=W(b.clientX,b.clientY),j=_(T);ze.current=!1,p({x:O.x-(j?.x??0),y:O.y-(j?.y??0)}),M(f)},[e,W,_]),at={},An={};{let f={};(t??[]).forEach(b=>{let T=b?.targetId??"";f[T]=(f[T]??-1)+1,at[b?.id??""]=f[T]}),(t??[]).forEach(b=>{An[b?.id??""]=(f[b?.targetId??""]??0)+1})}let ne=(0,te.useCallback)(f=>{let b=(e??[]).find(Dt=>Dt?.id===f?.sourceId),T=(e??[]).find(Dt=>Dt?.id===f?.targetId);if(!b||!T)return null;let O=_(b),j=_(T),P=Ia(b),ee=zn(b),I=Ia(T),Le=zn(T),ke=j.y>=O.y+ee+20,V,oe,Xe;b?.type==="struct_node"?(V=O.x+P,oe=O.y+fb(b,f?.sourceField),Xe=0):ke?(V=O.x+P/2,oe=O.y+ee,Xe=1):(V=O.x+P,oe=O.y+ee/2,Xe=0);let q=at[f?.id??""]??0,Ee=An[f?.id??""]??1,fe=(q-(Ee-1)/2)*16,Ae=O.y+ee<=j.y+10,Ve,Zt,Zi;if(Ae)Ve=j.x+I/2+Math.max(-I/2+14,Math.min(I/2-14,fe)),Zt=j.y,Zi=1;else{let Dt=T?.type==="struct_node"?Fn/2:Le/2;Ve=j.x,Zt=j.y+Dt+Math.max(-Dt+8,Math.min(Dt-8,fe)),Zi=0}return{source:b,target:T,sp:O,tp:j,sw:P,sx:V,sy:oe,sdir:Xe,tx:Ve,ty:Zt,tdir:Zi}},[e,_,t]),xt=te.default.useMemo(()=>{if(y||ge)return null;let f=(e??[]).map(T=>{let O=_(T);return{x:O.x,y:O.y,w:Ia(T),h:zn(T)}}),b=[];(t??[]).forEach(T=>{if(H[T?.id??""]?.length||T?.selfLoop||T?.sourceId===T?.targetId)return;let O=ne(T);O&&b.push({id:T.id,sx:O.sx,sy:O.sy,sdir:O.sdir,tx:O.tx,ty:O.ty,tdir:O.tdir})});try{return Dh(f,b)}catch{return null}},[e,t,w,H,y,ge]),Tn=(0,te.useCallback)(f=>{let b=ne(f);return b?{s:{x:b.sx,y:b.sy},t:{x:b.tx,y:b.ty}}:null},[ne]),Xt=(0,te.useCallback)(f=>{let b=ne(f);if(!b)return"";let T=H[f?.id??""];if(T&&T.length)return Jc([{x:b.sx,y:b.sy},...T,{x:b.tx,y:b.ty}],8);if(f?.selfLoop||b.source?.id===b.target?.id){let ee=b.sp.x+b.sw/2,I=b.sp.y;return`M ${b.sx} ${b.sy} C ${b.sx+80} ${b.sy-30}, ${ee+50} ${I-60}, ${ee} ${I-2}`}let O=xt?.[f?.id??""];if(O&&O.length>=2)return Jc(O,10);let j=b.tx-b.sx,P=Math.max(40,Math.abs(j)*.4);return`M ${b.sx} ${b.sy} C ${b.sx+P} ${b.sy}, ${b.tx-P} ${b.ty}, ${b.tx} ${b.ty}`},[ne,H,xt]),Pn=(0,te.useCallback)(f=>{let b=ne(f);if(!b)return{x:0,y:0};let T=H[f?.id??""];if(T&&T.length){let j=[{x:b.sx,y:b.sy},...T,{x:b.tx,y:b.ty}],P=Math.floor((j.length-1)/2),ee=j[P],I=j[P+1];return{x:(ee.x+I.x)/2,y:(ee.y+I.y)/2}}if(f?.selfLoop||b.source?.id===b.target?.id)return{x:b.sx+40,y:b.sy-45};let O=xt?.[f?.id??""];return O&&O.length>=2?Eh(O):{x:(b.sx+b.tx)/2,y:(b.sy+b.ty)/2}},[ne,H,xt]),gt=f=>f?.frame?.suspended&&(f?.type==="pointer"||f?.type==="double_pointer")?{bg:"#111827",border:Ot(f.frame.depth),text:Ot(f.frame.depth)}:f?.value==="NULL"||f?.isNull?{bg:"#7f1d1d",border:"#ef4444",text:"#fca5a5"}:f?.type==="struct_node"?{bg:"#134e4a",border:"#2dd4bf",text:"#99f6e4"}:f?.type==="double_pointer"?{bg:"#4a1d6e",border:"#a855f7",text:"#d8b4fe"}:f?.type==="pointer"?{bg:"#7c3a12",border:"#f59e0b",text:"#fde68a"}:{bg:"#1e3a5f",border:"#3b82f6",text:"#93c5fd"},li=f=>{let b=J[f];return $s.find(T=>T.hex===b)??$s[0]},xi=f=>a?.type==="node"&&a?.id===f,ea=f=>a?.type==="edge"&&a?.id===f,Q=f=>!!(S&&f?.id===S||N&&(f?.sourceId===N||f?.targetId===N)),ue=f=>{if(N&&N===f)return!0;if(S){let b=(t??[]).find(T=>T?.id===S);if(b&&(b.sourceId===f||b.targetId===f))return!0}return!1},St=(f,b)=>{if(y)return;let T=r?.current?.getBoundingClientRect();n({type:"node",id:f,position:{x:b.clientX-(T?.left??0),y:b.clientY-(T?.top??0)}})},Ct=(f,b)=>{b.stopPropagation(),C(null),x(T=>T===f?null:f)},Xi=(f,b,T)=>{T.stopPropagation(),re(O=>({...O,[f]:b})),x(null)},sr=(f,b,T,O=!1)=>{let j=H[f]??[],P=T!==void 0?T:j.length;X(ee=>{let I=[...ee[f]??[]];return I.splice(P,0,b),{...ee,[f]:I}}),O&&be({edgeId:f,idx:P})},el=(f,b)=>{X(T=>{let O=[...T[f]??[]];return O.splice(b,1),{...T,[f]:O}})},Js=(f,b)=>{b.stopPropagation(),X(T=>{let O={...T};return delete O[f],O})},ur=({cx:f,cy:b,color:T,edgeId:O})=>{let j=O&&S===O,ee=(O?J[O]:void 0)??T;return(0,v.jsxs)("g",{style:{cursor:O?"pointer":"default"},children:[j&&(0,v.jsx)("circle",{cx:f,cy:b,r:Ah+5,fill:"none",stroke:"#fef08a",strokeWidth:"2"}),(0,v.jsx)("circle",{cx:f,cy:b,r:11,fill:"transparent",onMouseDown:O?I=>Ct(O,I):void 0}),(0,v.jsx)("circle",{cx:f,cy:b,r:Ah,fill:ee,stroke:j?"#fef08a":"#fff",strokeWidth:j?2:1.5,pointerEvents:"none"})]})};return(0,v.jsxs)("div",{className:"relative w-full h-full bg-[#0a0f1a] overflow-hidden rounded-lg",children:[(0,v.jsxs)("svg",{ref:r,className:"w-full h-full cursor-grab active:cursor-grabbing",viewBox:`${s.x} ${s.y} ${s.w} ${s.h}`,onMouseDown:he,onMouseMove:$,onMouseUp:_e,onMouseLeave:_e,children:[(0,v.jsxs)("defs",{children:[(0,v.jsx)("pattern",{id:"gridSmall",width:"20",height:"20",patternUnits:"userSpaceOnUse",children:(0,v.jsx)("path",{d:"M 20 0 L 0 0 0 20",fill:"none",stroke:"#1a2332",strokeWidth:"0.5"})}),(0,v.jsxs)("pattern",{id:"gridLarge",width:"100",height:"100",patternUnits:"userSpaceOnUse",children:[(0,v.jsx)("rect",{width:"100",height:"100",fill:"url(#gridSmall)"}),(0,v.jsx)("path",{d:"M 100 0 L 0 0 0 100",fill:"none",stroke:"#1e293b",strokeWidth:"1"})]}),$s.map(f=>(0,v.jsxs)(te.default.Fragment,{children:[(0,v.jsx)("marker",{id:`arrowhead-${f.id}`,markerWidth:"12",markerHeight:"8",refX:"11",refY:"4",orient:"auto",markerUnits:"userSpaceOnUse",children:(0,v.jsx)("polygon",{points:"0 0, 12 4, 0 8",fill:f.hex})}),(0,v.jsx)("marker",{id:`arrowheadHover-${f.id}`,markerWidth:"14",markerHeight:"10",refX:"13",refY:"5",orient:"auto",markerUnits:"userSpaceOnUse",children:(0,v.jsx)("polygon",{points:"0 0, 14 5, 0 10",fill:f.activeHex})})]},f.id)),(0,v.jsx)("marker",{id:"arrowhead-deleting",markerWidth:"13",markerHeight:"9",refX:"12",refY:"4.5",orient:"auto",markerUnits:"userSpaceOnUse",children:(0,v.jsx)("polygon",{points:"0 0, 13 4.5, 0 9",fill:"#f43f5e"})}),(0,v.jsxs)("filter",{id:"glow",children:[(0,v.jsx)("feGaussianBlur",{stdDeviation:"3",result:"blur"}),(0,v.jsxs)("feMerge",{children:[(0,v.jsx)("feMergeNode",{in:"blur"}),(0,v.jsx)("feMergeNode",{in:"SourceGraphic"})]})]}),(0,v.jsxs)("linearGradient",{id:"sheen",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,v.jsx)("stop",{offset:"0",stopColor:"#ffffff",stopOpacity:"0.16"}),(0,v.jsx)("stop",{offset:"1",stopColor:"#ffffff",stopOpacity:"0"})]}),(0,v.jsx)("filter",{id:"softShadow",x:"-20%",y:"-20%",width:"140%",height:"150%",children:(0,v.jsx)("feDropShadow",{dx:"0",dy:"5",stdDeviation:"5",floodColor:"#000000",floodOpacity:"0.55"})}),(0,v.jsxs)("filter",{id:"nodeGlow",children:[(0,v.jsx)("feGaussianBlur",{stdDeviation:"4",result:"blur"}),(0,v.jsxs)("feMerge",{children:[(0,v.jsx)("feMergeNode",{in:"blur"}),(0,v.jsx)("feMergeNode",{in:"SourceGraphic"})]})]})]}),(0,v.jsx)("rect",{x:"-5000",y:"-5000",width:"10000",height:"10000",fill:"url(#gridLarge)"}),(t??[]).map(f=>{let b=Xt(f);if(!b)return null;let T=f?.id??"",O=ea(T)||Q(f),j=Pn(f),P=f?.label&&f?.label!=="=",ee=li(T),I=!!f?.willBeDeleted,Le=I?"#f43f5e":O?ee.activeHex:ee.hex,ke=I?"url(#arrowhead-deleting)":O?`url(#arrowheadHover-${ee.id})`:`url(#arrowhead-${ee.id})`;return(0,v.jsxs)("g",{children:[(0,v.jsx)("path",{d:b,fill:"none",stroke:"transparent",strokeWidth:"18",style:{cursor:"pointer"},onMouseDown:V=>V.stopPropagation(),onClick:V=>Ct(T,V),onDoubleClick:V=>{V.stopPropagation();let oe=W(V.clientX,V.clientY);sr(T,oe),x(T)},onMouseEnter:V=>{let oe=r?.current?.getBoundingClientRect();n({type:"edge",id:T,position:{x:V.clientX-(oe?.left??0),y:V.clientY-(oe?.top??0)}})},onMouseLeave:()=>n(null)}),(0,v.jsx)("path",{d:b,fill:"none",stroke:Le,strokeWidth:I?2.8:O?3:2.2,strokeDasharray:I?"5 4":O?"none":"8 4",markerEnd:ke,filter:O||I?"url(#glow)":"none",opacity:O||I?1:.9,className:"transition-all",pointerEvents:"none"}),P&&(0,v.jsxs)("g",{pointerEvents:"none",children:[(0,v.jsx)("rect",{x:j.x-f.label.length*3.4-4,y:j.y-9,width:f.label.length*6.8+8,height:"15",rx:"4",fill:"#0d1117",opacity:"0.88"}),(0,v.jsx)("text",{x:j.x,y:j.y+2,fill:I?"#fda4af":ee.activeHex,fontSize:"10",fontFamily:"monospace",textAnchor:"middle",children:f.label})]}),I&&(0,v.jsxs)("g",{pointerEvents:"none",children:[(0,v.jsx)("rect",{x:j.x-36,y:j.y+(P?9:-8),width:"72",height:"15",rx:"4",fill:"#4c0519",stroke:"#f43f5e",strokeWidth:"1",opacity:"0.95"}),(0,v.jsx)("text",{x:j.x,y:j.y+(P?19.5:2.5),fill:"#fecdd3",fontSize:"8.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"\u2702 Silinecek"})]})]},T||"unknown")}),(e??[]).map(f=>{let b=gt(f),T=xi(f?.id??""),O=ue(f?.id??""),j=T||O,P=_(f),ee=P?.x??0,I=P?.y??0;if(f?.type==="struct_node"){let ke=f?.fields??[],V=zn(f);return(0,v.jsxs)("g",{transform:`translate(${ee}, ${I})`,onMouseDown:oe=>xe(f?.id??"",oe),onMouseEnter:oe=>St(f?.id??"",oe),onMouseLeave:()=>{y||n(null)},style:{cursor:y===f?.id?"grabbing":"pointer"},children:[(0,v.jsx)("rect",{width:nt,height:V,rx:"12",ry:"12",fill:b.bg,stroke:j?"#fef08a":b.border,strokeWidth:j?3:2,filter:j?"url(#nodeGlow)":"url(#softShadow)"}),(0,v.jsx)("rect",{width:nt,height:V,rx:"12",ry:"12",fill:"url(#sheen)",pointerEvents:"none"}),f?.willBeDeleted&&(0,v.jsx)("rect",{x:"-2",y:"-2",width:nt+4,height:V+4,rx:"10",ry:"10",fill:"none",stroke:"#f43f5e",strokeWidth:"2.5",strokeDasharray:"6 3",pointerEvents:"none"}),f?.memRegion&&(0,v.jsxs)("g",{children:[(0,v.jsx)("rect",{x:"0",y:"-18",width:"52",height:"15",rx:"4",fill:f.memRegion==="heap"?"#7c2d12":"#1e293b",stroke:f.memRegion==="heap"?"#f59e0b":"#64748b",strokeWidth:"1"}),(0,v.jsx)("text",{x:"26",y:"-7",fill:f.memRegion==="heap"?"#fbbf24":"#cbd5e1",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:f.memRegion==="heap"?"HEAP":"STACK"})]}),f?.willBeDeleted&&(0,v.jsxs)("g",{pointerEvents:"none",children:[(0,v.jsx)("rect",{x:nt-86,y:"-18",width:"86",height:"15",rx:"4",fill:"#881337",stroke:"#f43f5e",strokeWidth:"1"}),(0,v.jsx)("text",{x:nt-43,y:"-7",fill:"#fecdd3",fontSize:"8.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"\u{1F5D1} S\u0130L\u0130NECEK"})]}),(0,v.jsx)("path",{d:`M 0 ${Fn} V 12 Q 0 0 12 0 H ${nt-12} Q ${nt} 0 ${nt} 12 V ${Fn} Z`,fill:b.border,opacity:"0.22"}),(0,v.jsx)("rect",{x:"10",y:"8",width:Math.max(34,(f?.dataType??"").length*7.2+14),height:"17",rx:"8.5",fill:b.border,opacity:"0.32"}),(0,v.jsx)("text",{x:10+Math.max(34,(f?.dataType??"").length*7.2+14)/2,y:"20",fill:b.text,fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:f?.dataType??""}),(0,v.jsx)("text",{x:nt-12,y:"20",fill:b.text,fontSize:"10",fontFamily:"monospace",textAnchor:"end",opacity:"0.75",children:f?.address??""}),(0,v.jsxs)("text",{x:"12",y:"43",fill:"#fff",fontSize:"15",fontWeight:"bold",fontFamily:"monospace",children:[f?.name??"",f?.isNull?" = NULL":""]}),ke.map((oe,Xe)=>{let q=Fn+Xe*Wn,Ee=oe?.isPointer&&oe?.pointsTo?(t??[]).find(Ve=>Ve?.sourceId===f?.id&&Ve?.sourceField===oe?.name):null,fe=oe?.isPointer?"":`${oe?.value??"?"}`,Ae=Math.max(30,fe.length*8+16);return(0,v.jsxs)("g",{children:[(0,v.jsx)("rect",{x:"1",y:q,width:nt-2,height:Wn,fill:Xe%2===0?"#000000":"#ffffff",opacity:Xe%2===0?.16:.04}),(0,v.jsx)("line",{x1:"0",y1:q,x2:nt,y2:q,stroke:b.border,strokeWidth:"0.6",opacity:"0.35"}),oe?.isPointer?(0,v.jsxs)("g",{children:[(0,v.jsx)("rect",{x:"9",y:q+7,width:"16",height:"16",rx:"4",fill:"#92400e",stroke:"#f59e0b",strokeWidth:"1"}),(0,v.jsx)("text",{x:"17",y:q+19,fill:"#fde68a",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"*"})]}):(0,v.jsx)("circle",{cx:"17",cy:q+Wn/2,r:"5",fill:"#3b82f6",stroke:"#93c5fd",strokeWidth:"1"}),(0,v.jsx)("text",{x:"32",y:q+20,fill:"#e2e8f0",fontSize:"13",fontFamily:"monospace",children:oe?.name??""}),oe?.isPointer?oe?.pointsTo?(0,v.jsxs)(v.Fragment,{children:[(()=>{let Ve=Th(d,oe?.targetAddr,oe?.targetData),Zt=Math.max(44,Ve.length*6.8+14);return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("rect",{x:nt-18-Zt,y:q+6,width:Zt,height:"18",rx:"9",fill:"#164e63",stroke:"#22d3ee",strokeWidth:"1"}),(0,v.jsx)("text",{x:nt-18-Zt/2,y:q+19,fill:"#a5f3fc",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:Ve})]})})(),(0,v.jsx)(ur,{cx:nt,cy:q+Wn/2,color:b.border,edgeId:Ee?.id??null})]}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("rect",{x:nt-66,y:q+6,width:"54",height:"18",rx:"9",fill:"#7f1d1d",stroke:"#ef4444",strokeWidth:"1"}),(0,v.jsx)("text",{x:nt-39,y:q+19,fill:"#fecaca",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"NULL \u2205"})]}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("rect",{x:nt-Ae-12,y:q+5,width:Ae,height:"20",rx:"6",fill:"#0f172a",stroke:"#475569",strokeWidth:"1"}),(0,v.jsx)("text",{x:nt-12-Ae/2,y:q+20,fill:"#ffffff",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:fe})]})]},Xe)})]},f?.id??"unknown")}let Le=f?.type==="pointer"||f?.type==="double_pointer"?(t??[]).find(ke=>ke?.sourceId===f?.id):null;return(0,v.jsxs)("g",{transform:`translate(${ee}, ${I})`,onMouseDown:ke=>xe(f?.id??"",ke),onMouseEnter:ke=>St(f?.id??"",ke),onMouseLeave:()=>{y||n(null)},style:{cursor:y===f?.id?"grabbing":"pointer"},children:[(0,v.jsx)("rect",{width:oi,height:lr,rx:"12",ry:"12",fill:b.bg,stroke:j?"#fef08a":b.border,strokeWidth:j?3:2,filter:j?"url(#nodeGlow)":"url(#softShadow)"}),(0,v.jsx)("rect",{width:oi,height:lr,rx:"12",ry:"12",fill:"url(#sheen)",pointerEvents:"none"}),f?.willBeDeleted&&(0,v.jsx)("rect",{x:"-2",y:"-2",width:oi+4,height:lr+4,rx:"10",ry:"10",fill:"none",stroke:"#f43f5e",strokeWidth:"2.5",strokeDasharray:"6 3",pointerEvents:"none"}),f?.memRegion&&(0,v.jsxs)("g",{children:[(0,v.jsx)("rect",{x:"0",y:"-18",width:"52",height:"15",rx:"4",fill:f.memRegion==="heap"?"#7c2d12":"#1e293b",stroke:f.memRegion==="heap"?"#f59e0b":"#64748b",strokeWidth:"1"}),(0,v.jsx)("text",{x:"26",y:"-7",fill:f.memRegion==="heap"?"#fbbf24":"#cbd5e1",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:f.memRegion==="heap"?"HEAP":"STACK"})]}),f?.willBeDeleted&&(0,v.jsxs)("g",{pointerEvents:"none",children:[(0,v.jsx)("rect",{x:oi-86,y:"-18",width:"86",height:"15",rx:"4",fill:"#881337",stroke:"#f43f5e",strokeWidth:"1"}),(0,v.jsx)("text",{x:oi-43,y:"-7",fill:"#fecdd3",fontSize:"8.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"\u{1F5D1} S\u0130L\u0130NECEK"})]}),(0,v.jsx)("path",{d:`M 0 26 V 12 Q 0 0 12 0 H ${oi-12} Q ${oi} 0 ${oi} 12 V 26 Z`,fill:b.border,opacity:"0.22"}),(0,v.jsx)("rect",{x:"10",y:"5",width:Math.max(30,(f?.dataType??"").length*7.2+14),height:"17",rx:"8.5",fill:b.border,opacity:"0.32"}),(0,v.jsx)("text",{x:10+Math.max(30,(f?.dataType??"").length*7.2+14)/2,y:"17",fill:b.text,fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:f?.dataType==="ptr"?"i\u015Faret\xE7i":f?.dataType??""}),(0,v.jsx)("text",{x:oi-12,y:"17",fill:b.text,fontSize:"10",fontFamily:"monospace",textAnchor:"end",opacity:"0.85",children:f?.frame?`${f.frame.label.replace("()","")}${f.frame.nth?" #"+f.frame.nth:""}${f.frame.suspended?" \u23F8":" \u25B6"}`:f?.address??""}),(0,v.jsx)("text",{x:"12",y:"50",fill:"#fff",fontSize:"16",fontWeight:"bold",fontFamily:"monospace",children:f?.name??""}),(()=>{let ke=f?.value==="NULL",V=f?.type==="pointer"||f?.type==="double_pointer",oe=ke?"NULL \u2205":V?d==="none"||!f?.targetAddr?"g\xF6steriyor \u2192":Th(d,f?.targetAddr,f?.targetData)+" \u2192":`${f?.value??"?"}`,Xe=Math.max(48,oe.length*8+16);return(0,v.jsxs)("g",{children:[(0,v.jsx)("rect",{x:"12",y:"58",width:Xe,height:"18",rx:"9",fill:ke?"#7f1d1d":V?"#164e63":"#0f172a",stroke:ke?"#ef4444":V?"#22d3ee":"#475569",strokeWidth:"1"}),(0,v.jsx)("text",{x:12+Xe/2,y:"71",fill:ke?"#fecaca":V?"#a5f3fc":"#fff",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:oe})]})})(),(f?.type==="pointer"||f?.type==="double_pointer")&&f?.value!=="NULL"&&(()=>{let ke=Le?ne(Le):null;return(0,v.jsx)(ur,{cx:ke?ke.sx-ee:oi,cy:ke?ke.sy-I:lr/2,color:b.border,edgeId:Le?.id??null})})()]},f?.id??"unknown")}),S&&(()=>{let f=(t??[]).find(q=>q?.id===S);if(!f)return null;let b=f.id,T=Tn(f);if(!T)return null;let O=Pn(f),j=H[b]??[],P=li(b),ee=[T.s,...j,T.t],I=ee.slice(0,-1).map((q,Ee)=>{let fe=ee[Ee+1];return{x:(q.x+fe.x)/2,y:(q.y+fe.y)/2,insertIdx:Ee}}),Le=j.length>0,ke=Le?216:144,V=30,oe=O.x-ke/2,Xe=O.y-44;return(0,v.jsxs)("g",{children:[I.map((q,Ee)=>(0,v.jsxs)("g",{style:{cursor:"grab"},onMouseDown:fe=>{fe.button===0&&(fe.stopPropagation(),sr(b,{x:q.x,y:q.y},q.insertIdx,!0))},children:[(0,v.jsx)("circle",{cx:q.x,cy:q.y,r:"7",fill:"#0f172a",stroke:P.activeHex,strokeWidth:"2",strokeDasharray:"2 2"}),(0,v.jsx)("text",{x:q.x,y:q.y+3.5,fill:P.activeHex,fontSize:"10",fontFamily:"monospace",textAnchor:"middle",pointerEvents:"none",children:"+"})]},`seg-add-${Ee}`)),j.map((q,Ee)=>(0,v.jsxs)("g",{children:[(0,v.jsx)("circle",{cx:q.x,cy:q.y,r:"6.5",fill:P.hex,stroke:"#0a0f1a",strokeWidth:"2",style:{cursor:"move"},onMouseDown:fe=>{fe.button===0&&(fe.stopPropagation(),be({edgeId:b,idx:Ee}))},onDoubleClick:fe=>{fe.stopPropagation(),el(b,Ee)},onContextMenu:fe=>{fe.preventDefault(),fe.stopPropagation(),el(b,Ee)}}),(0,v.jsxs)("g",{style:{cursor:"pointer"},onMouseDown:fe=>{fe.stopPropagation(),el(b,Ee)},onClick:fe=>{fe.stopPropagation()},children:[(0,v.jsx)("circle",{cx:q.x+11,cy:q.y-11,r:"7",fill:"#7f1d1d",stroke:"#f87171",strokeWidth:"1.5"}),(0,v.jsx)("text",{x:q.x+11,y:q.y-7.5,fill:"#fecaca",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",pointerEvents:"none",children:"\xD7"})]})]},`wp-${Ee}`)),(0,v.jsxs)("g",{transform:`translate(${oe}, ${Xe})`,onMouseDown:q=>q.stopPropagation(),onClick:q=>q.stopPropagation(),children:[(0,v.jsx)("rect",{x:"0",y:"0",width:ke,height:V,rx:"8",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5",opacity:"0.96"}),$s.map((q,Ee)=>{let fe=18+Ee*26,Ae=V/2,Ve=P.hex===q.hex;return(0,v.jsxs)("g",{style:{cursor:"pointer"},onClick:Zt=>Xi(b,q.hex,Zt),children:[(0,v.jsx)("title",{children:q.label}),Ve&&(0,v.jsx)("circle",{cx:fe,cy:Ae,r:"10.5",fill:"none",stroke:"#ffffff",strokeWidth:"1.8"}),(0,v.jsx)("circle",{cx:fe,cy:Ae,r:"7.5",fill:q.hex,stroke:"#0a0f1a",strokeWidth:"1.5"})]},q.id)}),Le&&(0,v.jsxs)("g",{style:{cursor:"pointer"},onClick:q=>Js(b,q),children:[(0,v.jsx)("line",{x1:"142",y1:"6",x2:"142",y2:V-6,stroke:"#334155",strokeWidth:"1"}),(0,v.jsx)("rect",{x:"148",y:"5",width:"62",height:V-10,rx:"5",fill:"#7f1d1d",stroke:"#ef4444",strokeWidth:"1"}),(0,v.jsx)("text",{x:"179",y:"18.5",fill:"#fecaca",fontSize:"9.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",pointerEvents:"none",children:"K\u0131r\u0131lma Sil"})]})]})]},`sel-overlay-${b}`)})()]}),Object.keys(w).length>0&&(0,v.jsx)("button",{onClick:()=>{R({}),ve.current=new Set},className:"absolute top-3 right-3 flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded border border-amber-500/60 bg-[#0a0f1a]/90 text-amber-300 hover:bg-amber-500/15 select-none",title:"Elle ta\u015F\u0131d\u0131\u011F\u0131n\u0131z kutular\u0131 program\u0131n planl\u0131 yerle\u015Fimine geri al\u0131r",children:"\u21BA Planl\u0131 d\xFCzene d\xF6n"}),(0,v.jsxs)("div",{className:"absolute top-3 left-3 max-w-[340px] text-[11px] font-mono select-none",children:[(0,v.jsxs)("button",{onClick:()=>E(f=>!f),className:"flex items-center gap-1.5 px-2 py-1 rounded border border-slate-700 bg-[#0a0f1a]/90 text-slate-300 hover:bg-slate-800",title:D?"Bilgi penceresini gizle":"Renkler, i\u015Faret de\u011Feri ve kontroller",children:[(0,v.jsx)("span",{children:D?"\u25BE":"\u25B8"}),(0,v.jsx)("span",{children:"\u2139 Bilgi ve ayarlar"})]}),D&&(0,v.jsxs)("div",{className:"mt-1 rounded border border-slate-700 bg-[#0a0f1a]/95 px-2.5 py-2 space-y-2.5 shadow-lg",children:[(0,v.jsxs)("div",{children:[(0,v.jsx)("div",{className:"text-slate-500 mb-1",children:"Renkler"}),(0,v.jsxs)("div",{className:"flex flex-col gap-1",children:[(0,v.jsxs)("span",{className:"flex items-center gap-1.5",children:[(0,v.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm flex-shrink-0",style:{background:"#7c2d12",border:"1px solid #f59e0b"}}),(0,v.jsx)("span",{className:"text-amber-300",children:"HEAP (new ile)"})]}),(0,v.jsxs)("span",{className:"flex items-center gap-1.5",children:[(0,v.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm flex-shrink-0",style:{background:"#1e293b",border:"1px solid #64748b"}}),(0,v.jsx)("span",{className:"text-slate-300",children:"STACK (yerel/i\u015Faret\xE7i)"})]}),(0,v.jsxs)("span",{className:"flex items-center gap-1.5",children:[(0,v.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm flex-shrink-0",style:{background:"#881337",border:"1px dashed #f43f5e"}}),(0,v.jsx)("span",{className:"text-rose-300",children:"S\u0130L\u0130NECEK (sonraki ad\u0131mda kalkacak)"})]}),(0,v.jsxs)("span",{className:"flex items-center gap-1.5",title:"\xC7a\u011Fr\u0131 zincirinde bekleyen (\u23F8) fonksiyonlar\u0131n i\u015Faret\xE7ileri zincirdeki renklerinde g\xF6r\xFCn\xFCr; \u25B6 \u015Fu an \xE7al\u0131\u015Fan fonksiyon",children:[(0,v.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm flex-shrink-0",style:{background:"#111827",border:"1px solid #a78bfa"}}),(0,v.jsx)("span",{className:"text-violet-300",children:"\u23F8 bekleyen fonksiyonun i\u015Faret\xE7isi (zincir rengi)"})]})]})]}),(0,v.jsxs)("div",{title:"\u0130\u015Faret\xE7i alanlar\u0131nda hedefin ne g\xF6sterilece\u011Fi",children:[(0,v.jsx)("div",{className:"text-slate-500 mb-1",children:"\u0130\u015Faret de\u011Feri"}),(0,v.jsx)("div",{className:"flex items-center gap-1",children:[["none","Kapal\u0131"],["addr","Adres"],["addrdata","Adres+veri"]].map(([f,b])=>(0,v.jsx)("button",{onClick:()=>k(f),className:`px-2 py-0.5 rounded border ${d===f?"bg-cyan-700 border-cyan-400 text-white":"bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700"}`,children:b},f))})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("div",{className:"text-slate-500 mb-1",children:"Kontroller"}),(0,v.jsxs)("div",{className:"text-slate-400 leading-snug space-y-0.5",children:[(0,v.jsx)("div",{children:"Tekerlek: Yak\u0131nla\u015Ft\u0131r \u2022 Bo\u015F alan\u0131 s\xFCr\xFCkle: Kayd\u0131r"}),(0,v.jsx)("div",{children:"Kutuyu s\xFCr\xFCkle: yerini de\u011Fi\u015Ftir (sa\u011F \xFCstte \u201CPlanl\u0131 d\xFCzene d\xF6n\u201D \xE7\u0131kar)"}),(0,v.jsx)("div",{children:"Oka 1. t\u0131k: 5 renk se\xE7ene\u011Fi & k\u0131r\u0131lma noktas\u0131 d\xFCzenle \u2022 2. t\u0131k / renk se\xE7imi: se\xE7imi bitir"}),(0,v.jsx)("div",{children:"Se\xE7ili ok: + tutamac\u0131 \xE7ek = k\u0131r\u0131lma ekle \u2022 K\u0131r\u0131lma \xFCst\xFCndeki \xD7 / \xE7ift t\u0131k / sa\u011F t\u0131k = sil"})]})]})]})]})]})}var te,v,oi,lr,nt,Fn,Wn,Ah,$s,wh=$t(()=>{"use strict";"use client";te=Ze(Di());Xc();zh();v=Ze(pt()),oi=190,lr=80,nt=220,Fn=52,Wn=30,Ah=6;$s=[{id:"amber",label:"Alt\u0131n Sar\u0131s\u0131",hex:"#facc15",activeHex:"#fef08a"},{id:"cyan",label:"Camg\xF6be\u011Fi",hex:"#22d3ee",activeHex:"#a5f3fc"},{id:"emerald",label:"Z\xFCmr\xFCt Ye\u015Fili",hex:"#34d399",activeHex:"#a7f3d0"},{id:"rose",label:"Mercan Pembe",hex:"#fb7185",activeHex:"#fecdd3"},{id:"purple",label:"Eflatun Mor",hex:"#c084fc",activeHex:"#e9d5ff"}]});function Pa(e,t){let i=e[t],n=t+1;for(;n<e.length&&e[n]!==i;)e[n]==="\\"&&n++,n++;return n+1}function mb(e,t){let i=0;for(let n=t;n<e.length;){let a=e[n];if(a==='"'||a==="'"){n=Pa(e,n);continue}if(a==="{")i++;else if(a==="}"&&(i--,i===0))return n;n++}return-1}function pb(e,t){let i=t-1;for(;i>=0&&e[i]===" ";)i--;if(i<0)return!1;let n=e[i];return n===")"?!0:!(n==="="||n===","||n==="{"||n==="]"||n==="("||!e.slice(0,i+1).match(/([A-Za-z_][A-Za-z0-9_]*)$/))}function gb(e){let t=[],i=0,n=0,a=0;for(let r=0;r<e.length;){let s=e[r];if(s==='"'||s==="'"){r=Pa(e,r);continue}if(s==="(")n++;else if(s===")")n--;else if(s==="{")a++;else if(s==="}"){if(a--,a===0&&n===0){let u=e.slice(r+1).trimStart();!/^(else|catch|while)\b/.test(u)&&!u.startsWith(";")&&(t.push(e.slice(i,r+1).trim()),i=r+1)}}else s===";"&&n===0&&a===0&&(t.push(e.slice(i,r+1).trim()),i=r+1);r++}let l=e.slice(i).trim();return l&&t.push(l),t.filter(Boolean)}function rr(e,t){e=e.trim();for(let i=0;i<e.length;){let n=e[i];if(n==='"'||n==="'"){i=Pa(e,i);continue}if(n==="{"){let a=mb(e,i);if(a<0)return[t+e];let l=e.slice(i+1,a).trim();if(pb(e,i)&&l.length>0){let r=e.slice(0,i).trimEnd(),s=e.slice(a+1).trim(),u=[t+r+" {"];for(let o of gb(l))u.push(...rr(o,t+Fc));if(s==="")u.push(t+"}");else if(s.startsWith(";")){u.push(t+"};");let o=s.slice(1).trim();o&&u.push(...rr(o,t))}else if(/^(else|catch|while)\b/.test(s)){let o=rr(s,t);u.push(t+"} "+o[0].trim(),...o.slice(1))}else u.push(t+"}",...rr(s,t));return u}i=a+1;continue}i++}return[t+e]}function Lh(e){for(let t=0;t<e.length;){let i=e[t];if(i==='"'||i==="'"){t=Pa(e,t);continue}if(i==="/"&&e[t+1]==="/")return t;t++}return-1}function hb(e,t){let i=0;for(let n=t;n<e.length;){let a=e[n];if(a==='"'||a==="'"){n=Pa(e,n);continue}if(a==="(")i++;else if(a===")"&&(i--,i===0))return n;n++}return-1}function kb(e){let t=0;for(let i=0;i<e.length;){let n=e[i];if(n==='"'||n==="'"){i=Pa(e,i);continue}if(n==="(")t++;else if(n===")")t--;else if(n===";"&&t===0)return i;i++}return-1}function Wc(e,t){let i=e.replace(/^\}\s*/,""),n=e.slice(0,e.length-i.length),a=i.replace(/"(\\.|[^"\\])*"|'(\\.|[^'\\])*'/g,'""');if(a.includes("{")||a.includes("}"))return null;let l,r,s=/^(else\s+if|if|for|while)\b\s*\(/.exec(i);if(s){if(s[1]==="while"&&n)return null;let g=i.indexOf("(",s[1].length),y=hb(i,g);if(y<0)return null;l=i.slice(0,y+1),r=i.slice(y+1).trim()}else if(/^else\b/.test(i)&&!/^else\s+if\b/.test(i))l="else",r=i.slice(4).trim();else return null;if(r===""||r===";"||r.startsWith("//"))return null;let u=/^(if|for|while)\b\s*\(/.test(r)?Wc(r,t+Fc):null,o=[];if(o.push(t+n+l+" {"),u)return o.push(...u),o.push(t+"}"),o;let c=kb(r);if(c<0)return null;let h=r.slice(0,c+1).trim(),m=r.slice(c+1).trim();if(o.push(t+Fc+h),m==="")o.push(t+"}");else if(/^else\b/.test(m)){let g=Wc(m,t)??[t+m];o.push(t+"} "+g[0].trim(),...g.slice(1))}else o.push(t+"}",t+m);return o}function yb(e){let t=[],i=[];for(let n of e.split(`
`)){let a=Lh(n),l=a>=0?n.slice(0,a):n,r=a>=0?n.slice(a):"",s=(l.match(/^\s*/)??[""])[0],u=l.trim(),o=u?Wc(u,s):null,c=o??[n];o&&r&&(c=[...o.slice(0,-1),o[o.length-1]+" "+r]),/^else\b/.test(u)&&t.length&&i[t.length-1]&&t[t.length-1].trim()==="}"&&(t[t.length-1]=t[t.length-1].replace(/\}\s*$/,"} "+c[0].trim()),i[t.length-1]=!1,c=c.slice(1)),c.forEach((h,m)=>{t.push(h),i.push(!!o&&m===c.length-1&&h.trim()==="}")})}return t.join(`
`)}function Qs(e){let t=[];for(let i of e.split(`
`)){let n=Lh(i),a=n>=0?i.slice(0,n):i,l=n>=0?i.slice(n):"",r=(a.match(/^\s*/)??[""])[0],s=a.trim();if(!s.includes("{")||!s.includes("}")||s.startsWith("#")){t.push(i);continue}let u=rr(s,r);if(u.length===1){t.push(i);continue}l&&(u[u.length-1]+=" "+l),t.push(...u)}return yb(t.join(`
`))}var Fc,Ic=$t(()=>{"use strict";Fc="    "});var bb,Oh,Ch=$t(()=>{"use strict";Ic();bb=[{name:"\u25B6 Dairesel Liste-1 (\xC7al\u0131\u015Ft\u0131r)",description:"Dairesel liste: ekle/yazdir/cikar + destructor \u2014 \xC7al\u0131\u015Ft\u0131r",code:`#include <iostream>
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
b->sonraki = nullptr;`}],Oh=bb.map(e=>({...e,code:Qs(e.code)}))});var Bh={};tl(Bh,{default:()=>Rh});function Rh({code:e,onCodeChange:t,errors:i,highlightLine:n,callerLines:a,callStack:l,readOnly:r,closing:s,maxDepth:u=0}){let[o,c]=(0,kt.useState)(!1),[h,m]=(0,kt.useState)(0),g=(0,kt.useRef)(null),y=(0,kt.useRef)(null),M=(0,kt.useRef)(null),[B,p]=(0,kt.useState)(0);(0,kt.useEffect)(()=>{p(0)},[u,r]),(0,kt.useEffect)(()=>{let x=M.current?.scrollHeight??0;x>B&&p(x)});let d=r&&u>0?62+(u>1?Math.min(128,16+(u+1)*20)+8:0):0,k=Math.max(B,d),D=(0,kt.useCallback)(x=>{t(x?.code??""),c(!1)},[t]),L=(i??[]).map(x=>x?.line??0),E=(e??"").split(`
`),N=a??[],C=l&&l.length>0?l[l.length-1]:null,S=(0,kt.useCallback)(x=>{if(!x||!g.current)return;let w=g.current,R=(x-1)*bi;w.scrollTop=Math.max(0,R-w.clientHeight/2),m(w.scrollTop)},[]);return(0,kt.useEffect)(()=>{if(!n||!g.current)return;let x=g.current,w=(n-1)*bi,R=x.scrollTop,H=R+x.clientHeight;(w<R+bi||w>H-bi*2)&&(x.scrollTop=Math.max(0,w-x.clientHeight/2),m(x.scrollTop))},[n]),(0,kt.useEffect)(()=>{if(!r||!n||!y.current)return;let x=y.current,w=x.querySelector(`[data-ln="${n}"]`);if(!w)return;let R=w.offsetTop,H=R+w.offsetHeight;(R<x.scrollTop+bi||H>x.scrollTop+x.clientHeight-bi*3)&&(x.scrollTop=Math.max(0,R-x.clientHeight/2))},[n,r,l]),(0,G.jsxs)("div",{className:"flex flex-col h-full bg-[#0d1117] border-r border-slate-800",children:[(0,G.jsxs)("div",{className:"flex items-center justify-between px-3 py-2 bg-[#161b22] border-b border-slate-800",children:[(0,G.jsxs)("div",{className:"flex items-center gap-2",children:[(0,G.jsx)(dh,{className:"w-4 h-4 text-cyan-400"}),(0,G.jsx)("span",{className:"text-sm font-semibold text-slate-200",children:"Kod Edit\xF6r\xFC"}),r&&(0,G.jsxs)("span",{className:"flex items-center gap-1 text-[10px] text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded",children:[(0,G.jsx)(gh,{className:"w-3 h-3"})," \xC7al\u0131\u015Fma modu"]})]}),(0,G.jsxs)("div",{className:"relative",children:[(0,G.jsxs)("button",{onClick:()=>c(!o),className:"flex items-center gap-1 px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors",children:[(0,G.jsx)(mh,{className:"w-3 h-3"}),"\xD6rnekler",(0,G.jsx)(qs,{className:"w-3 h-3"})]}),o&&(0,G.jsx)("div",{className:"absolute right-0 top-full mt-1 w-60 max-h-80 overflow-auto bg-[#1c2333] border border-slate-700 rounded-lg shadow-xl z-50",children:(Oh??[]).map((x,w)=>(0,G.jsxs)("button",{onClick:()=>D(x),className:"block w-full text-left px-3 py-2 hover:bg-slate-700/50 transition-colors first:rounded-t-lg last:rounded-b-lg",children:[(0,G.jsx)("div",{className:"text-sm text-slate-200 font-medium",children:x?.name??""}),(0,G.jsx)("div",{className:"text-xs text-slate-500",children:x?.description??""})]},w))})]})]}),(0,G.jsx)("div",{ref:M,style:{minHeight:k},className:"flex-shrink-0",children:r&&C&&C.line!==n&&(0,G.jsxs)("div",{className:"px-2.5 py-1.5 bg-amber-950/35 border-b border-amber-700/40 flex flex-col gap-1",children:[(0,G.jsxs)("div",{className:"flex items-center justify-between gap-1 flex-wrap",children:[(0,G.jsxs)("button",{type:"button",onClick:()=>S(C.line),className:"flex items-center gap-1 text-[11px] font-mono hover:brightness-125 transition text-left",style:{color:Ot(l.length-1)},title:"Ayr\u0131ld\u0131\u011F\u0131 sat\u0131ra gitmek i\xE7in t\u0131klay\u0131n",children:[(0,G.jsx)(fh,{className:"w-3 h-3 flex-shrink-0"}),(0,G.jsxs)("span",{children:[s?"Kapat\u0131l\u0131yor \u2014 d\xF6n\xFClecek sat\u0131r: ":"Ayr\u0131ld\u0131\u011F\u0131 sat\u0131r: ",(0,G.jsxs)("strong",{className:"underline",children:["Sat\u0131r ",C.line]})," (",C.fromFunc," \u2192 ",C.targetFunc,")",s?" \u23CE kapat\u0131l\u0131yor":""]})]}),n&&(0,G.jsxs)("button",{type:"button",onClick:()=>S(n),className:"text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25 transition-colors flex-shrink-0",title:"Aktif sat\u0131ra d\xF6n",children:["Aktif: S.",n]})]}),l&&l.length>1&&(0,G.jsxs)("div",{className:"flex flex-col text-[10px] font-mono text-slate-400 max-h-32 overflow-y-auto pr-1",children:[(0,G.jsx)("span",{className:"text-slate-500 mb-0.5",children:"\xC7a\u011Fr\u0131 zinciri (en \xFCstte ilk \xE7a\u011F\u0131ran):"}),l.map((x,w)=>(0,G.jsxs)("button",{type:"button",onClick:()=>S(x.line),className:"flex items-center gap-1 text-left hover:brightness-125 rounded px-1 py-[1px] border-l-2",style:{marginLeft:w*14,borderLeftColor:Ot(w),backgroundColor:qi(Ot(w),.1)},title:`${x.fromFunc} i\xE7inde sat\u0131r ${x.line}: ${x.reason??x.targetFunc}`,children:[w>0&&(0,G.jsx)("span",{style:{color:Ot(w-1)},children:"\u21B3"}),(0,G.jsx)("span",{className:"font-bold",style:{color:Ot(w)},children:x.fromFunc}),(0,G.jsxs)("span",{className:"whitespace-nowrap",style:{color:Ot(w)},children:["sat\u0131r ",x.line]}),(0,G.jsx)("span",{className:"truncate max-w-[160px]",style:{color:qi(Ot(w),.85)},children:x.reason??""}),(0,G.jsx)("span",{className:"whitespace-nowrap flex-shrink-0 font-bold",style:{color:Ot(w)},children:s&&w===l.length-1?"\u23CE kapat\u0131l\u0131yor":"\u2193"})]},w)),(0,G.jsxs)("button",{type:"button",onClick:()=>n&&S(n),className:"flex items-center gap-1 text-left rounded px-1 py-[1px] bg-cyan-500/10",style:{marginLeft:l.length*14},children:[(0,G.jsx)("span",{className:"text-cyan-400",children:"\u21B3"}),(0,G.jsx)("span",{className:"text-cyan-300 font-bold",children:l[l.length-1].targetFunc}),(0,G.jsxs)("span",{className:"text-slate-400",children:["\u015Fu an sat\u0131r ",n]})]})]})]})}),r?(0,G.jsx)("div",{ref:y,className:"flex-1 relative overflow-auto bg-transparent font-mono text-sm leading-6 py-2",children:E.map((x,w)=>{let R=w+1,H=n===R,X=!H&&N.includes(R),J=X?(l??[]).reduce((ve,ut,_)=>ut.line===R?_:ve,-1):-1,re=J>=0?(l??[])[J]:null,ge=X&&C?.line===R,be=J>=0?Ot(J):"#f59e0b",ze=X&&re?ge&&s?`\u23CE ${J+1}. \xE7a\u011Fr\u0131 kapat\u0131l\u0131yor`:ge?`\u21B3 ${J+1}. \xE7a\u011Fr\u0131 \u2014 buradan ayr\u0131ld\u0131 \u2192 ${re.targetFunc}`:`\u21B3 ${J+1}. \xE7a\u011Fr\u0131 \u2192 ${re.targetFunc}`:null;return(0,G.jsxs)("div",{"data-ln":R,children:[(0,G.jsxs)("div",{className:"flex",style:{minHeight:bi},children:[(0,G.jsx)("div",{className:`text-right pr-2 text-xs w-10 flex-shrink-0 select-none ${H?"text-cyan-300 font-bold":X?"font-bold":"text-slate-600"}`,style:{lineHeight:`${bi}px`,...X?{color:be}:{}},children:R}),(0,G.jsx)("div",{className:`flex-1 whitespace-pre pl-2 pr-2 border-l-2 ${H?"bg-cyan-500/20 border-cyan-400 text-slate-100":X?"text-slate-200":"border-transparent text-slate-300"}`,style:{lineHeight:`${bi}px`,...X?{backgroundColor:qi(be,ge?.22:.12),borderLeftColor:be}:{}},children:x||" "})]}),ze&&(0,G.jsxs)("div",{className:"flex",style:{minHeight:22},children:[(0,G.jsx)("div",{className:"w-10 flex-shrink-0"}),(0,G.jsx)("div",{className:"flex-1 pl-2 border-l-2 flex items-center",style:{borderLeftColor:be,backgroundColor:qi(be,.08)},children:(0,G.jsx)("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded-sm whitespace-nowrap",style:{color:be,background:qi(be,.15),border:`1px solid ${qi(be,.5)}`},children:ze})})]})]},w)})}):(0,G.jsx)(G.Fragment,{children:(0,G.jsxs)("div",{className:"flex-1 relative overflow-hidden",children:[(0,G.jsx)("div",{className:"absolute left-0 top-0 right-0 p-2 pointer-events-none select-none",style:{transform:`translateY(${-h}px)`},children:E.map((x,w)=>{let R=w+1,H=L.includes(R),X=n===R,J=!X&&N.includes(R),re=J?(l??[]).reduce((ve,ut,_)=>ut.line===R?_:ve,-1):-1,ge=re>=0?(l??[])[re]:null,be=J&&C?.line===R,ze=re>=0?Ot(re):"#f59e0b";return(0,G.jsxs)("div",{className:"flex items-center",style:{height:bi},children:[(0,G.jsx)("div",{className:`text-right pr-2 text-xs leading-6 w-8 flex-shrink-0 bg-[#0d1117] ${X?"text-cyan-300 font-bold":J?"font-bold":"text-slate-600"}`,style:!X&&J?{color:ze}:void 0,children:R}),(0,G.jsx)("div",{className:`flex-1 h-6 rounded-sm flex items-center justify-end pr-2 ${X?"bg-cyan-500/20 border-l-2 border-cyan-400":J?"border-l-2":H?"bg-red-900/30 border-l-2 border-red-500":""}`,style:!X&&J?{backgroundColor:qi(ze,be?.22:.12),borderLeftColor:ze}:void 0,children:J&&ge&&(0,G.jsx)("span",{className:"text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0d1117]/90 border shadow-sm",style:{color:ze,borderColor:qi(ze,.6)},children:be&&s?`\u23CE ${re+1}. \xE7a\u011Fr\u0131 kapat\u0131l\u0131yor`:`\u21B3 ${re+1}. \xE7a\u011Fr\u0131 \u2014 ${be?`Buradan ayr\u0131ld\u0131 \u2192 ${ge.targetFunc}`:`\u2192 ${ge.targetFunc}`}`})})]},w)})}),(0,G.jsx)("textarea",{ref:g,value:e??"",onChange:x=>t(x?.target?.value??""),onScroll:x=>m(x.target.scrollTop),readOnly:r,wrap:"off",className:`w-full h-full p-2 pl-10 bg-transparent text-slate-300 caret-cyan-400 font-mono text-sm leading-6 resize-none outline-none relative whitespace-pre overflow-auto ${r?"cursor-default":""}`,spellCheck:!1,placeholder:`// C/C++ pointer kodu yaz\u0131n...
// \xD6rnek:
int x = 5;
int *p = &x;`})]})}),(i??[]).length>0&&(0,G.jsxs)("div",{className:"border-t border-slate-800 bg-red-950/30 max-h-32 overflow-auto",children:[(0,G.jsxs)("div",{className:"flex items-center gap-1 px-3 py-1 text-xs text-red-400",children:[(0,G.jsx)(Vs,{className:"w-3 h-3"}),"Hatalar (",(i??[]).length,")"]}),(i??[]).map((x,w)=>(0,G.jsxs)("div",{className:"px-3 py-1 text-xs text-red-300 font-mono",children:[(0,G.jsxs)("span",{className:"text-red-500",children:["Sat\u0131r ",x?.line??"?",":"]})," ",x?.message??"",(0,G.jsx)("span",{className:"text-red-700 ml-2",children:x?.code??""})]},w))]})]})}var kt,G,bi,_h=$t(()=>{"use strict";"use client";kt=Ze(Di());Ch();Xc();ar();G=Ze(pt()),bi=24});var Yh,Uh=$t(()=>{"use strict";Yh=[{topic:"diziler",title:"Dizi parametresi: diziArttir(int* p, int boyut)",description:'Dizi fonksiyona verilirken kopyalanmaz; fonksiyon ilk eleman\u0131n adresini (p) al\u0131r. Bu y\xFCzden p[i]++ ana programdaki diziyi de\u011Fi\u015Ftirir. \xC7a\u011Fr\u0131 ad\u0131m\u0131nda "arg\xFCmanlar" sat\u0131r\u0131na ve dizi kutusunun de\u011Fi\u015Fen h\xFCcrelerine bak\u0131n.',expect:`Once: 2 3 4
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
}`}]});function Kh(e){let t=e.toLocaleLowerCase("tr-TR");return t.includes("veri tipleri")?"veri":t.includes("bellek y\xF6netimi")?"bellek":t.includes("& ve *")?"pointer":t.includes("\xE7ift pointer")?"cift-pointer":t.includes("\xF6zyineleme")?"ozyineleme":t.includes("liste, statik")?"diziler":t.includes("tek y\xF6nl\xFC")?"tek":t.includes("\xE7ift y\xF6nl\xFC")?"cift":t.includes("y\u0131\u011F\u0131t")?"yigit":t.includes("kuyruk")?"kuyruk":t.includes("a\u011Fa\xE7 veri")?"agac":t.includes("ikili a\u011Fa\xE7")?"bst":t.includes("\xF6ncelikli")?"heap":t.includes("avl")?"avl":t.includes("genel a\u011Fa\xE7")?"huffman":t.includes("hash")?"hash":t.includes("\u015Fablon")?"sablon":null}var vb,Hh,jh=$t(()=>{"use strict";Uh();Ic();vb=[{topic:"veri",title:"Dizide do\u011Frusal arama",description:"Dizinin her eleman\u0131 tek tek kontrol edilir. En k\xF6t\xFC durumda n kar\u015F\u0131la\u015Ft\u0131rma yap\u0131l\u0131r: O(n). Ad\u0131mlarda d\xF6ng\xFC de\u011Fi\u015Fkeninin (i) ve bulunan indeksin nas\u0131l ilerledi\u011Fine bak\u0131n.",code:`#include <iostream>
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
}`}],Hh=[...vb,...Yh].map(e=>({...e,code:Qs(e.code)}))});var Gh={};tl(Gh,{default:()=>qh});function qh({isOpen:e,onToggle:t,onLoadExample:i}){let[n,a]=(0,Vh.useState)(0);return e?(0,ye.jsxs)("div",{className:"flex flex-col h-full bg-[#0d1117] border-l border-slate-800 w-full overflow-hidden",children:[(0,ye.jsxs)("div",{className:"flex items-center justify-between px-3 py-2 bg-[#161b22] border-b border-slate-800",children:[(0,ye.jsxs)("div",{className:"flex items-center gap-2",children:[(0,ye.jsx)(ph,{className:"w-4 h-4 text-cyan-400"}),(0,ye.jsx)("span",{className:"text-sm font-semibold text-slate-200",children:"Pointer Rehberi"})]}),(0,ye.jsx)("button",{onClick:t,className:"p-1 hover:bg-slate-700 rounded transition-colors",children:(0,ye.jsx)(oh,{className:"w-4 h-4 text-slate-400"})})]}),(0,ye.jsx)("div",{className:"flex-1 overflow-auto scrollbar-none",children:(xb??[]).map((l,r)=>{let s=n===r;return(0,ye.jsxs)("div",{className:"border-b border-slate-800/50",children:[(0,ye.jsxs)("button",{onClick:()=>a(s?null:r),className:"flex items-center gap-2 w-full px-3 py-2.5 hover:bg-slate-800/50 transition-colors text-left",children:[(0,ye.jsx)("span",{className:"text-base",children:l?.icon??""}),(0,ye.jsx)("span",{className:"flex-1 text-sm font-medium text-slate-200",children:l?.title??""}),s?(0,ye.jsx)(qs,{className:"w-4 h-4 text-slate-500"}):(0,ye.jsx)(ch,{className:"w-4 h-4 text-slate-500"})]}),s&&(0,ye.jsxs)("div",{className:"px-3 pb-3",children:[(0,ye.jsx)("div",{className:"text-[13px] text-slate-300 leading-relaxed whitespace-pre-line mb-3",children:l?.content??""}),(0,ye.jsxs)("div",{className:"bg-[#161b22] rounded-lg border border-slate-800 overflow-hidden",children:[(0,ye.jsx)("div",{className:"px-2 py-1 bg-slate-800/50 text-[11px] text-slate-500 font-mono",children:"\xD6rnek Kod"}),(0,ye.jsx)("pre",{className:"px-2 py-2 text-[13px] font-mono text-cyan-300 leading-6 whitespace-pre-wrap",children:l?.codeExample??""})]}),(()=>{let u=Kh(l?.title??""),o=u?Hh.filter(c=>c.topic===u):[];return o.length===0?null:(0,ye.jsxs)("div",{className:"mt-3",children:[(0,ye.jsxs)("div",{className:"text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5",children:["\xC7al\u0131\u015Ft\u0131r\u0131labilir \xF6rnekler (",o.length,")"]}),(0,ye.jsx)("div",{className:"space-y-2",children:o.map((c,h)=>(0,ye.jsxs)("div",{className:"rounded-lg border border-slate-800 bg-[#0d1117] p-2",children:[(0,ye.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,ye.jsx)("span",{className:"text-[13px] font-medium text-slate-100",children:c.title}),(0,ye.jsxs)("button",{onClick:()=>i(c.code),className:"flex items-center gap-1 px-2 py-1 bg-emerald-900/30 hover:bg-emerald-900/50 text-emerald-300 text-[11px] rounded-md flex-shrink-0",title:"\xD6rne\u011Fi kod paneline y\xFCkle ve ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131r",children:[(0,ye.jsx)(Wa,{className:"w-3 h-3"})," Y\xFCkle ve \xE7al\u0131\u015Ft\u0131r"]})]}),(0,ye.jsx)("p",{className:"text-[12px] text-slate-400 leading-relaxed mt-1",children:c.description})]},h))})]})})(),l?.visual&&(0,ye.jsxs)("button",{onClick:()=>i(l?.codeExample??""),className:"flex items-center gap-1 mt-2 px-3 py-1.5 bg-cyan-900/30 hover:bg-cyan-900/50 text-cyan-400 text-xs rounded-md transition-colors w-full justify-center",children:[(0,ye.jsx)(Wa,{className:"w-3 h-3"}),"Canvas'ta G\xF6ster"]})]})]},r)})})]}):(0,ye.jsx)("button",{onClick:t,className:"absolute right-0 top-1/2 -translate-y-1/2 bg-[#161b22] border border-slate-700 border-r-0 rounded-l-lg px-1 py-6 hover:bg-slate-800 transition-colors z-30",title:"E\u011Fitim Paneli",children:(0,ye.jsx)(hh,{className:"w-4 h-4 text-cyan-400"})})}var Vh,ye,xb,Xh=$t(()=>{"use strict";"use client";Vh=Ze(Di());ar();jh();ye=Ze(pt()),xb=[{title:"\u{1F4D6} Nas\u0131l Kullan\u0131l\u0131r & Kod Yaz\u0131m Kurallar\u0131 (BA\u015ELA)",icon:"\u{1F680}",visual:!0,content:`Bu ara\xE7 \u0130K\u0130 FARKLI MODDA \xE7al\u0131\u015F\u0131r. Kodunuzda main() olup olmad\u0131\u011F\u0131na g\xF6re modu otomatik se\xE7er:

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
// topla<int>(2,5) ve topla<float>(5.0f,9.0f)`}]});var $h={};tl($h,{default:()=>Zh});function Zh({hoverInfo:e,nodes:t,edges:i}){if(!e)return null;let n=null;if(e.type==="node"){let a=(t??[]).find(l=>l?.id===e.id);if(!a)return null;if(a.type==="variable")n={title:`${a.dataType} ${a.name}`,description:`Bu bir ${a.dataType} de\u011Fi\u015Fkendir.`,details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,`Mevcut de\u011Feri: ${a.value}`,`Boyutu: ${a.dataType==="int"?"4":a.dataType==="char"?"1":"4"} byte`]};else if(a.type==="pointer"){let l=a.pointsTo?(t??[]).find(r=>r?.id===a.pointsTo):null;a.value==="NULL"?n={title:`${a.dataType} ${a.name}`,description:"Bu bir NULL pointer de\u011Fi\u015Fkenidir.",details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,"Hi\xE7bir ge\xE7erli adresi g\xF6stermez (NULL).","\u26A0\uFE0F Dereference edilmesi hataya neden olur!"]}:n={title:`${a.dataType} ${a.name}`,description:"Bu bir pointer de\u011Fi\u015Fkenidir.",details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,l?`${l.address} adresindeki ${l.name} de\u011Fi\u015Fkenini g\xF6sterir.`:"",`Dereference ile de\u011Ferine ula\u015Fmak i\xE7in *${(a.name??"").replace(/^\*+/,"")} kullan\u0131l\u0131r.`,l?`*${(a.name??"").replace(/^\*+/,"")} = ${l.value}`:""].filter(Boolean)}}else if(a.type==="struct_node"){let l=a.fields??[],r=l.filter(o=>!o.isPointer),s=l.filter(o=>o.isPointer),u=[`Bellekte ${a.address} adresinde saklanan bir \u201C${a.structType??"struct"}\u201D d\xFC\u011F\xFCm\xFCd\xFCr.`];a.isNull?u.push("Bu d\xFC\u011F\xFCm \u015Fu an NULL (bo\u015F) \u2014 hi\xE7bir veri tutmaz."):(r.forEach(o=>u.push(`Veri alan\u0131 \u201C${o.name}\u201D = ${o.value}`)),s.forEach(o=>{if(o.pointsTo){let c=(t??[]).find(h=>h?.id===o.pointsTo);u.push(`\u201C${o.name}\u201D alan\u0131 \u2192 ${c?.name??"?"} d\xFC\u011F\xFCm\xFCn\xFC g\xF6sterir${c?.id===a.id?" (kendisini)":""}.`)}else u.push(`\u201C${o.name}\u201D alan\u0131 = NULL (hi\xE7bir d\xFC\u011F\xFCm\xFC g\xF6stermiyor).`)})),u.push(`${a.name}->alan ile alanlar\u0131na eri\u015Filir.`),n={title:`${a.structType??"struct"}* ${a.name}`,description:"Bu bir ba\u011Fl\u0131 liste d\xFC\u011F\xFCm\xFCd\xFCr (heap\u2019te new ile olu\u015Fturulmu\u015F bir yap\u0131).",details:u}}else if(a.type==="double_pointer"){let l=a.pointsTo?(t??[]).find(r=>r?.id===a.pointsTo):null;n={title:`${a.dataType} ${a.name}`,description:"Bu bir \xE7ift pointer (pointer to pointer) de\u011Fi\u015Fkenidir.",details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,l?`${l.address} adresindeki ${l.name} pointer'\u0131n\u0131 g\xF6sterir.`:"","\u0130ki kez dereference edilerek as\u0131l de\u011Fere ula\u015F\u0131l\u0131r."].filter(Boolean)}}n&&a.willBeDeleted&&n.details.push(`\u{1F5D1} D\u0130KKAT: ${a.deleteReason??"Bu varl\u0131k bir sonraki ad\u0131mda silinerek ekrandan kalkacakt\u0131r."}`)}else if(e.type==="edge"){let a=(i??[]).find(o=>o?.id===e.id);if(!a)return null;let l=(t??[]).find(o=>o?.id===a.sourceId),r=(t??[]).find(o=>o?.id===a.targetId);if(!l||!r)return null;let s=(l.name??"").replace(/^\*+/,""),u=(r.name??"").replace(/^\*+/,"");if(a.label&&a.label!=="="&&l.type==="struct_node"){let o=l.id===r.id;n={title:`${s}->${a.label} \u2192 ${u}`,description:`Bu ok, ${s} d\xFC\u011F\xFCm\xFCn\xFCn \u201C${a.label}\u201D alan\u0131n\u0131n ${o?"kendisini":u+" d\xFC\u011F\xFCm\xFCn\xFC"} g\xF6sterdi\u011Fini belirtir.`,details:[`Yani ${s}->${a.label} = ${o?s:u} ili\u015Fkisidir.`,`\u201C${a.label}\u201D alan\u0131nda saklanan adres: ${r.address}`,o?"Bu, dairesel (circular) bir ba\u011Flant\u0131d\u0131r.":""].filter(Boolean)}}else n={title:`${s} \u2192 ${u}`,description:`Bu ok, ${s} pointer'\u0131n\u0131n ${u} de\u011Fi\u015Fkeninin adresini tuttu\u011Funu g\xF6sterir.`,details:[`Yani ${s} = &${u} ili\u015Fkisidir.`,`${s} i\xE7inde saklanan adres: ${r.address}`]};n&&a.willBeDeleted&&n.details.push(`\u2702 D\u0130KKAT: ${a.deleteReason??"Bu ba\u011Flant\u0131 oku bir sonraki ad\u0131mda kopacak veya silinecektir."}`)}return n?(0,Gi.jsx)("div",{className:"absolute z-50 pointer-events-none",style:{left:Math.min((e?.position?.x??0)+12,typeof window<"u"?window.innerWidth-320:400),top:(e?.position?.y??0)+12},children:(0,Gi.jsxs)("div",{className:"bg-[#1c2333] border border-slate-600 rounded-lg shadow-2xl p-3 max-w-[280px]",children:[(0,Gi.jsx)("div",{className:"text-sm font-bold text-cyan-400 font-mono mb-1",children:n.title}),(0,Gi.jsx)("div",{className:"text-xs text-slate-300 mb-2",children:n.description}),(n.details??[]).map((a,l)=>(0,Gi.jsxs)("div",{className:"text-[11px] text-slate-400 leading-relaxed flex items-start gap-1",children:[(0,Gi.jsx)("span",{className:"text-cyan-600 mt-0.5",children:"\u2022"}),(0,Gi.jsx)("span",{children:a})]},l))]})}):null}var Gi,Qh=$t(()=>{"use strict";"use client";Gi=Ze(pt())});var Fh={};tl(Fh,{default:()=>Jh});function Jh({onAddVariable:e,onAddPointer:t,onClear:i,onZoomIn:n,onZoomOut:a,onReset:l,onFit:r}){return(0,In.jsx)("div",{className:"flex items-center gap-1 px-2 py-1.5 bg-[#161b22] border-b border-slate-800",children:[{icon:ih,label:"De\u011Fi\u015Fken Ekle",onClick:e,color:"text-blue-400 hover:bg-blue-900/30"},{icon:nh,label:"Pointer Ekle",onClick:t,color:"text-amber-400 hover:bg-amber-900/30"},{icon:null,label:"sep1",onClick:()=>{},color:""},{icon:lh,label:"Yak\u0131nla\u015Ft\u0131r",onClick:n,color:"text-slate-400 hover:bg-slate-700"},{icon:rh,label:"Uzakla\u015Ft\u0131r",onClick:a,color:"text-slate-400 hover:bg-slate-700"},{icon:uh,label:"S\u0131\u011Fd\u0131r",onClick:r??(()=>{}),color:"text-emerald-400 hover:bg-emerald-900/30"},{icon:js,label:"G\xF6r\xFCn\xFCm\xFC S\u0131f\u0131rla",onClick:l,color:"text-slate-400 hover:bg-slate-700"},{icon:null,label:"sep2",onClick:()=>{},color:""},{icon:sh,label:"Temizle",onClick:i,color:"text-red-400 hover:bg-red-900/30"}].map((u,o)=>{if(!u?.icon)return(0,In.jsx)("div",{className:"w-px h-5 bg-slate-700 mx-1"},u?.label??o);let c=u.icon;return(0,In.jsxs)("button",{onClick:u?.onClick,className:`flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-colors ${u?.color??""}`,title:u?.label??"",children:[(0,In.jsx)(c,{className:"w-3.5 h-3.5"}),(0,In.jsx)("span",{className:"hidden sm:inline",children:u?.label??""})]},u?.label??o)})})}var In,Wh=$t(()=>{"use strict";"use client";ar();In=Ze(pt())});var tk=Ze(Zg());var ie=Ze(Di());var Yc="1.2.3",$g="2026-12-05",Qg=[{v:"1.2.3",d:"2026-12-05",notes:["Ad\u0131mlar aras\u0131nda ge\xE7erken sol \xFCstteki \xE7a\u011Fr\u0131 bilgi alan\u0131 kay\u0131p geri gelmez; y\xFCksekli\u011Fi t\xFCm \xE7al\u0131\u015Ft\u0131rma i\xE7in sabit"]},{v:"1.2.2",d:"2026-12-05",notes:["Elle ta\u015F\u0131madan sonra gelen yeni y\u0131\u011F\u0131n i\u015Faret\xE7i kutular\u0131 art\u0131k di\u011Fer kutular\u0131n \xFCst\xFCne binmez"]},{v:"1.2.1",d:"2026-12-05",notes:["T\xFCm \xF6rneklerde (80 kod) s\xFCsl\xFCs\xFCz tek sat\u0131rl\u0131k if / else / for / while deyimleri de alt alta, s\xFCsl\xFC parantezle yaz\u0131l\u0131r"]},{v:"1.2.0",d:"2026-12-05",notes:["Renkler, i\u015Faret de\u011Feri ve kontroller tek birle\u015Fik, gizlenebilir \u201CBilgi ve ayarlar\u201D penceresinde","Kutular elle ta\u015F\u0131n\u0131nca \u201CPlanl\u0131 d\xFCzene d\xF6n\u201D d\xFC\u011Fmesi \xE7\u0131kar","S\xFCr\xFCm rozeti \xFCst men\xFCde"]},{v:"1.1.0",d:"2026-12-05",notes:["\xC7a\u011Fr\u0131 zinciri: her fonksiyon \xE7\u0131k\u0131\u015F\u0131 kendi ad\u0131m\u0131yla kapan\u0131r (hepsi birden de\u011Fil)","\xC7a\u011Fr\u0131 etiketi kodun alt\u0131nda ayr\u0131 \u015Ferit olarak g\xF6sterilir","\xD6rneklerde tek sat\u0131rl\u0131k bloklar alt alta yaz\u0131l\u0131r","Elle ta\u015F\u0131nan kutular\u0131n ba\u011Fl\u0131 yeni kutular\u0131, ta\u015F\u0131nan yere g\xF6re yerle\u015Fir","Koyu temal\u0131 kayd\u0131rma \xE7ubuklar\u0131"]},{v:"1.0.0",d:"2026-12-04",notes:["\u0130lk yay\u0131n: 68 haz\u0131r \xF6rnek, ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131rma, \xE7a\u011Fr\u0131 zinciri renkleri"]}];var Uc=4096;function Sn(){let e="0x"+Uc.toString(16).toUpperCase();return Uc+=4,e}function eb(e){if(!e||e.startsWith("//")||e.startsWith("#")||e.startsWith("/*")||e.startsWith("*")||e==="{"||e==="}"||e==="};"||e===")"||e==="(")return!0;let t=["using ","return","class ","struct ","public","private","protected","for","while","if","else","switch","do","cout","cin","std::","srand","rand","printf","scanf","break","continue","template","typedef","namespace","void ","bool ","const "];for(let i of t)if(e.startsWith(i))return!0;return!!(/\{\s*$/.test(e)||/^[A-Za-z_][\w:.]*\s*\(.*\)\s*;?\s*$/.test(e)&&!e.includes("=")&&!e.includes("new "))}function tb(e){let t="",i=0,n=e.length;for(;i<n;)if(e[i]==="/"&&e[i+1]==="/")for(;i<n&&e[i]!==`
`;)i++;else if(e[i]==="/"&&e[i+1]==="*"){for(i+=2;i<n&&!(e[i]==="*"&&e[i+1]==="/");)e[i]===`
`&&(t+=`
`),i++;i+=2}else t+=e[i],i++;return t}function ib(e){let t={},i=e.split(""),n=/struct\s+([A-Za-z_]\w*)\s*\{/g,a;for(;(a=n.exec(e))!==null;){let l=a[1]??"",r=n.lastIndex,s=1,u=r,o="";for(;u<e.length&&s>0;){let m=e[u]??"";if(m==="{")s++;else if(m==="}"&&(s--,s===0))break;o+=m,u++}let c=[];for(let m of o.split(/[\n;]/)){let g=m.trim();if(!g||g.includes("("))continue;let y=g.match(/^([A-Za-z_][\w:]*)\s*(\*?)\s*([A-Za-z_]\w*)$/);if(y){let M=y[1]??"",B=(y[2]??"")==="*",p=y[3]??"";c.push({name:p,isPointer:B,value:B?"":"?",pointsTo:null,structType:B?M:void 0})}}l&&(t[l]=c);let h=u;for(let m=a.index;m<=h&&m<i.length;m++)i[m]!==`
`&&(i[m]=" ")}return{schema:t,cleaned:i.join("")}}function nb(e){let t=e.split(""),i=/class\s+[A-Za-z_]\w*/g,n;for(;(n=i.exec(e))!==null;){let s=i.lastIndex;for(;s<e.length&&e[s]!=="{"&&e[s]!==";";)s++;if(e[s]!=="{")continue;let u=1,o=s+1;for(;o<e.length&&u>0;)e[o]==="{"?u++:e[o]==="}"&&u--,o++;for(let c=n.index;c<o&&c<t.length;c++)t[c]!==`
`&&(t[c]=" ")}let a=t.join(""),l=/\b(?:void|int|char|float|double|bool|long|short|auto|[A-Za-z_]\w*)\s*\**\s+([A-Za-z_]\w*)\s*\([^;{}]*\)\s*\{/g,r;for(;(r=l.exec(a))!==null;){let s=r[1]??"";if(s==="main"||s==="if"||s==="while"||s==="for"||s==="switch")continue;let u=l.lastIndex-1,o=1,c=u+1;for(;c<a.length&&o>0;)a[c]==="{"?o++:a[c]==="}"&&o--,c++;for(let h=r.index;h<c&&h<t.length;h++)t[h]!==`
`&&(t[h]=" ")}return t.join("")}function Jg(e){Uc=4096;let t=[],i=[],n=[],a=tb(e??""),l=nb(a),{schema:r,cleaned:s}=ib(l),u=s.split(`
`),o={},c=0,h=0,m=220,g=160,y=80,M=80,B=3;function p(){let L={x:y+c*m,y:M+h*g};return c++,c>=B&&(c=0,h++),L}let d=0;function k(){let L={x:60+d%4*300,y:120+Math.floor(d/4)*240};return d++,L}function D(L,E){for(let N=i.length-1;N>=0;N--){let C=i[N];C&&C.sourceId===L&&(E===void 0||C.sourceField===E)&&i.splice(N,1)}}for(let L=0;L<u.length;L++){let E=(u[L]??"").trim();if(eb(E))continue;let N=E.match(/^(?:delete(?:\s*\[\s*\])?\s+([A-Za-z_]\w*)|free\s*\(\s*([A-Za-z_]\w*)\s*\))\s*;\s*$/);if(N){let _=(N[1]??N[2]??"").trim(),A=o[_];if(A){let Y=A.id;delete o[_];let U=t.findIndex(W=>W.id===Y);U!==-1&&t.splice(U,1);for(let W=i.length-1;W>=0;W--){let he=i[W];he&&(he.sourceId===Y||he.targetId===Y)&&i.splice(W,1)}for(let W of t)if(W.pointsTo===Y&&(W.pointsTo=null,W.value="NULL",W.isNull=!0),W.fields)for(let he of W.fields)he.pointsTo===Y&&(he.pointsTo=null,he.value="")}continue}let C=E.match(/^([A-Za-z_]\w*)\s*\*?\s*([A-Za-z_]\w*)\s*=\s*new\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*;\s*$/),S=E.match(/^([A-Za-z_]\w*)\s*\*\s*([A-Za-z_]\w*)\s*=\s*(NULL|nullptr|0)\s*;\s*$/),x=E.match(/^([A-Za-z_]\w*)\s*->\s*([A-Za-z_]\w*)\s*=\s*(NULL|nullptr|0)\s*;\s*$/),w=E.match(/^([A-Za-z_]\w*)\s*->\s*([A-Za-z_]\w*)\s*=\s*([A-Za-z_]\w*)\s*;\s*$/),R=E.match(/^([A-Za-z_]\w*)\s*->\s*([A-Za-z_]\w*)\s*=\s*(.+?)\s*;\s*$/),H=E.match(/^([A-Za-z_]\w*)\s*=\s*([A-Za-z_]\w*)\s*;\s*$/),X=E.match(/^(int|float|double|char|long|short|unsigned)\s+([a-zA-Z_]\w*)\s*=\s*(.+?)\s*;\s*$/),J=E.match(/^(int|float|double|char|long|short)\s+\*([a-zA-Z_]\w*)\s*=\s*&([a-zA-Z_]\w*)\s*;\s*$/),re=E.match(/^(int|float|double|char|long|short)\s+\*([a-zA-Z_]\w*)\s*=\s*(NULL|nullptr|0)\s*;\s*$/),ge=E.match(/^(int|float|double|char|long|short)\s+\*\*([a-zA-Z_]\w*)\s*=\s*&([a-zA-Z_]\w*)\s*;\s*$/),be=E.match(/^\*([a-zA-Z_]\w*)\s*=\s*(.+?)\s*;\s*$/),ze=E.match(/^([a-zA-Z_]\w*)\s*=\s*&([a-zA-Z_]\w*)\s*;\s*$/),ve=E.match(/^(int|float|double|char|long|short)\s+([a-zA-Z_]\w*)\s*;\s*$/),ut=E.match(/^(int|float|double|char|long|short)\s+\*([a-zA-Z_]\w*)\s*;\s*$/);if(C&&r[C[3]??""]){let _=C[2]??"",A=C[3]??"",Y=(C[4]??"").trim(),U=Y?Y.split(",").map(at=>at.trim()):[],he=(r[A]??[]).map(at=>({...at,value:at.isPointer?"":"?",pointsTo:null})),$=0;for(let at of he)!at.isPointer&&$<U.length&&(at.value=U[$]??"?",$++);let _e=Sn(),xe={id:`node_${_}`,name:_,type:"struct_node",dataType:`${A}*`,structType:A,value:"",address:_e,pointsTo:null,fields:he,position:k()};t.push(xe),o[_]=xe;continue}if(S&&r[S[1]??""]){let _=S[1]??"",A=S[2]??"",U=(r[_]??[]).map($=>({...$,value:$.isPointer?"":"?",pointsTo:null})),W=Sn(),he={id:`node_${A}`,name:A,type:"struct_node",dataType:`${_}*`,structType:_,value:"NULL",address:W,pointsTo:null,fields:U,isNull:!0,position:k()};t.push(he),o[A]=he;continue}if(x){let _=x[1]??"",A=x[2]??"",Y=o[_];if(!Y||!Y.fields){n.push({line:L+1,message:`'${_}' tan\u0131ml\u0131 bir d\xFC\u011F\xFCm de\u011Fil`,code:E});continue}let U=Y.fields.find(W=>W.name===A);U&&(U.pointsTo=null,U.value="",D(Y.id,A));continue}if(w){let _=w[1]??"",A=w[2]??"",Y=w[3]??"",U=o[_];if(!U||!U.fields){n.push({line:L+1,message:`'${_}' tan\u0131ml\u0131 bir d\xFC\u011F\xFCm de\u011Fil`,code:E});continue}let W=U.fields.find($=>$.name===A);if(!W){n.push({line:L+1,message:`'${_}' d\xFC\u011F\xFCm\xFCnde '${A}' alan\u0131 yok`,code:E});continue}let he=o[Y];if(W.isPointer){if(!he){n.push({line:L+1,message:`'${Y}' tan\u0131mlanmam\u0131\u015F`,code:E});continue}W.pointsTo=he.id,D(U.id,A),i.push({id:`edge_${_}_${A}_${Y}`,sourceId:U.id,targetId:he.id,label:A,sourceField:A,selfLoop:he.id===U.id})}else W.value=Y;continue}if(R){let _=R[1]??"",A=R[2]??"",Y=(R[3]??"").trim(),U=o[_];if(!U||!U.fields){n.push({line:L+1,message:`'${_}' tan\u0131ml\u0131 bir d\xFC\u011F\xFCm de\u011Fil`,code:E});continue}let W=U.fields.find(he=>he.name===A);W&&!W.isPointer&&(W.value=Y);continue}if(ge){let[,_,A,Y]=ge;if(!_||!A||!Y)continue;let U=o[Y];if(!U){n.push({line:L+1,message:`'${Y}' tan\u0131mlanmam\u0131\u015F`,code:E});continue}let W=Sn(),he={id:`node_${A}`,name:`**${A}`,type:"double_pointer",dataType:`${_}**`,value:U.address,address:W,pointsTo:U.id,position:p()};t.push(he),o[A]=he,i.push({id:`edge_${A}_${Y}`,sourceId:he.id,targetId:U.id});continue}if(re){let[,_,A]=re;if(!_||!A)continue;let Y=Sn(),U={id:`node_${A}`,name:`*${A}`,type:"pointer",dataType:`${_}*`,value:"NULL",address:Y,pointsTo:null,position:p()};t.push(U),o[A]=U;continue}if(J){let[,_,A,Y]=J;if(!_||!A||!Y)continue;let U=o[Y];if(!U){n.push({line:L+1,message:`'${Y}' tan\u0131mlanmam\u0131\u015F`,code:E});continue}let W=Sn(),he={id:`node_${A}`,name:`*${A}`,type:"pointer",dataType:`${_}*`,value:U.address,address:W,pointsTo:U.id,position:p()};t.push(he),o[A]=he,i.push({id:`edge_${A}_${Y}`,sourceId:he.id,targetId:U.id});continue}if(X){let[,_,A,Y]=X;if(!_||!A||Y&&(Y.includes("(")||/\bnew\b/.test(Y)))continue;let U=Sn(),W={id:`node_${A}`,name:A,type:"variable",dataType:_,value:Y??"0",address:U,pointsTo:null,position:p()};t.push(W),o[A]=W;continue}if(ve){let[,_,A]=ve;if(!_||!A)continue;let Y=Sn(),U={id:`node_${A}`,name:A,type:"variable",dataType:_,value:"?",address:Y,pointsTo:null,position:p()};t.push(U),o[A]=U;continue}if(ut){let[,_,A]=ut;if(!_||!A)continue;let Y=Sn(),U={id:`node_${A}`,name:`*${A}`,type:"pointer",dataType:`${_}*`,value:"?",address:Y,pointsTo:null,position:p()};t.push(U),o[A]=U;continue}if(be){let[,_,A]=be;if(!_||!A)continue;let Y=o[_];if(!Y){n.push({line:L+1,message:`'${_}' tan\u0131mlanmam\u0131\u015F`,code:E});continue}if(!Y.pointsTo){n.push({line:L+1,message:`'${_}' hi\xE7bir yere i\u015Faret etmiyor`,code:E});continue}let U=t.find(W=>W.id===Y.pointsTo);U&&(U.value=A.trim());continue}if(ze){let[,_,A]=ze;if(!_||!A)continue;let Y=o[_];if(!Y){n.push({line:L+1,message:`'${_}' tan\u0131mlanmam\u0131\u015F`,code:E});continue}let U=o[A];if(!U){n.push({line:L+1,message:`'${A}' tan\u0131mlanmam\u0131\u015F`,code:E});continue}D(Y.id),Y.pointsTo=U.id,Y.value=U.address,i.push({id:`edge_${_}_${A}`,sourceId:Y.id,targetId:U.id});continue}if(H){let _=H[1]??"",A=H[2]??"",Y=o[_],U=o[A];if(Y&&U&&Y.type==="struct_node"){D(Y.id,"__self"),Y.pointsTo=U.id,i.push({id:`edge_${_}_head_${A}`,sourceId:Y.id,targetId:U.id,label:"=",sourceField:"__self",selfLoop:U.id===Y.id});continue}continue}}return{nodes:t,edges:i,errors:n}}function Hc(e,t){let i=[],n=new Set;for(let a of e??[])if(a?.type==="variable"){let l=a?.dataType??"int";i.push(`${l} ${a?.name??"x"} = ${a?.value??"0"};`),n.add(a?.id??"")}for(let a of e??[])if(a?.type==="pointer"&&!n.has(a?.id??"")){let l=(a?.dataType??"int*").replace("*",""),r=(a?.name??"*p").replace("*","");if(a?.value==="NULL"||!a?.pointsTo)i.push(`${l} *${r} = NULL;`);else{let s=(e??[]).find(u=>u?.id===a?.pointsTo);if(s){let u=(s?.name??"").replace(/^\*+/,"");i.push(`${l} *${r} = &${u};`)}}n.add(a?.id??"")}for(let a of e??[])if(a?.type==="double_pointer"&&!n.has(a?.id??"")){let l=(a?.dataType??"int**").replace("**",""),r=(a?.name??"**pp").replace(/^\*+/,""),s=(e??[]).find(u=>u?.id===a?.pointsTo);if(s){let u=(s?.name??"").replace(/^\*+/,"");i.push(`${l} **${r} = &${u};`)}n.add(a?.id??"")}return i.join(`
`)}function ab(e){let t="",i=0,n=e.length;for(;i<n;){let a=e[i],l=e[i+1];if(a==="/"&&l==="/")for(;i<n&&e[i]!==`
`;)t+=" ",i++;else if(a==="/"&&l==="*"){for(t+="  ",i+=2;i<n&&!(e[i]==="*"&&e[i+1]==="/");)t+=e[i]===`
`?`
`:" ",i++;i<n&&(t+="  ",i+=2)}else if(a==='"'||a==="'"){let r=a;for(t+=" ",i++;i<n&&e[i]!==r&&e[i]!==`
`;){if(e[i]==="\\"&&i+1<n){t+="  ",i+=2;continue}t+=" ",i++}i<n&&e[i]===r&&(t+=" ",i++)}else t+=a,i++}return t}function Fg(e){let t=[];return ab(e).split(`
`).forEach((n,a)=>{let l=a+1;if(/^\s*#/.test(n))return;let r=n.replace(/\bdelete\s*\[\s*\]/g,"         "),s=o=>t.push({line:l,message:o}),u=r.match(/\b(vector|list|stack|queue|deque|map|set|unordered_map|priority_queue|array)\s*</);u&&s(`STL konteyneri '${u[1]}' desteklenmiyor. Veri yap\u0131s\u0131n\u0131 struct/class ve pointer ile kurun.`),(/\bcin\s*>>/.test(r)||/\bgetline\s*\(/.test(r))&&s("'cin' (klavye girdisi) desteklenmiyor. De\u011Ferleri koda yaz\u0131n (\xF6r. int n = 5;)."),/\boperator\s*[^\s\w(]/.test(r)&&s("Operat\xF6r a\u015F\u0131r\u0131 y\xFCkleme ('operator<<', 'operator>' ...) desteklenmiyor. Ayn\u0131 i\u015Fi normal bir fonksiyonla yaz\u0131n."),/\bswitch\s*\(/.test(r)&&s("'switch' desteklenmiyor. if / else if kullan\u0131n."),/\bgoto\b/.test(r)&&s("'goto' desteklenmiyor."),/\b(class|struct)\s+\w+\s*:\s*(public|private|protected)\b/.test(r)&&s("Kal\u0131t\u0131m (inheritance) hen\xFCz desteklenmiyor. Her s\u0131n\u0131f\u0131 ba\u011F\u0131ms\u0131z yaz\u0131n.")}),t}function lb(e){let t=[],i=0,n=1,a=["->","==","!=","<=",">=","&&","||","++","--","<<",">>","::","+=","-=","*=","/=","%="];for(;i<e.length;){let l=e[i];if(l===`
`){n++,i++;continue}if(l===" "||l==="	"||l==="\r"){i++;continue}if(l==="/"&&e[i+1]==="/"){for(;i<e.length&&e[i]!==`
`;)i++;continue}if(l==="/"&&e[i+1]==="*"){for(i+=2;i<e.length&&!(e[i]==="*"&&e[i+1]==="/");)e[i]===`
`&&n++,i++;i+=2;continue}if(l==="#"){for(;i<e.length&&e[i]!==`
`;)i++;continue}if(l==='"'){let s="";for(i++;i<e.length&&e[i]!=='"';)e[i]==="\\"?(s+=e[i+1]==="n"?`
`:e[i+1]==="t"?"	":e[i+1],i+=2):(s+=e[i],i++);i++,t.push({type:"str",value:s,line:n});continue}if(l==="'"){let s="";for(i++;i<e.length&&e[i]!=="'";)e[i]==="\\"&&i+1<e.length?(s+={n:`
`,t:"	",0:"\0","\\":"\\","'":"'"}[e[i+1]]??e[i+1],i+=2):(s+=e[i],i++);i++,t.push({type:"num",value:String(s.charCodeAt(0)||0),line:n,chr:!0});continue}if(/[0-9]/.test(l)){let s="";for(;i<e.length&&/[0-9.]/.test(e[i]);)s+=e[i],i++;let u=s.includes(".");for(;i<e.length&&/[fFlLuU]/.test(e[i]);)i++;t.push({type:"num",value:s,line:n,flt:u});continue}if(/[A-Za-z_]/.test(l)){let s="";for(;i<e.length&&/[A-Za-z0-9_]/.test(e[i]);)s+=e[i],i++;t.push({type:"id",value:s,line:n});continue}let r=!1;for(let s of a)if(e.startsWith(s,i)){t.push({type:"op",value:s,line:n}),i+=s.length,r=!0;break}r||(t.push({type:"op",value:l,line:n}),i++)}return t.push({type:"op",value:"<EOF>",line:n}),t}var rb=new Set(["int","char","float","double","bool","void","long","short","unsigned","size_t","auto","string"]);function sb(e){let t=new Set,i=[];for(let a=0;a<e.length;a++){let l=e[a];if(l.type==="id"&&l.value==="template"&&e[a+1]?.value==="<"){let r=a+2;for(;r<e.length&&e[r].value!==">";)e[r].type==="id"&&e[r-1]&&(e[r-1].value==="typename"||e[r-1].value==="class")&&t.add(e[r].value),r++;a=r;continue}i.push(l)}let n=[];for(let a=0;a<i.length;a++){let l=i[a];if(l.type==="id"&&t.has(l.value)){n.push({...l,value:"int"});continue}if(l.type==="op"&&l.value==="<"&&n.length&&n[n.length-1].type==="id"){let r=i[a+1],s=i[a+2],u=i[a+3],o=c=>!!c&&c.type==="id"&&/^(int|char|float|double|bool|long|string|[A-Z]\w*)$/.test(c.value);if(o(r)&&s?.value===">"){a+=2;continue}if(o(r)&&s?.value==="*"&&u?.value===">"){a+=3;continue}}n.push(l)}return n}var Kc=class{constructor(t){this.p=0;this.typeNames=new Set(rb);this.classes={};this.funcs={};this.globals=[];this.toks=sb(t),t=this.toks;for(let i=0;i<t.length-1;i++)t[i].type==="id"&&(t[i].value==="class"||t[i].value==="struct")&&t[i+1].type==="id"&&this.typeNames.add(t[i+1].value)}peek(t=0){return this.toks[Math.min(this.p+t,this.toks.length-1)]}nx(){return this.toks[this.p++]}is(t){let i=this.peek();return i.value!==t?!1:/^[A-Za-z_]/.test(t)?i.type==="id":i.type==="op"}isId(){return this.peek().type==="id"}eat(t){if(!this.is(t))throw{line:this.peek().line,message:`'${t}' bekleniyordu, '${this.peek().value}' bulundu`};return this.nx()}atEnd(){return this.peek().value==="<EOF>"}isType(t){return this.typeNames.has(t)}parseProgram(){for(;!this.atEnd();)this.parseTopLevel();return{classes:this.classes,funcs:this.funcs,globals:this.globals}}parseTopLevel(){let t=this.peek();if(t.value===";"){this.nx();return}if(t.value==="using"||t.value==="typedef"||t.value==="extern"){for(;!this.is(";")&&!this.atEnd();)this.nx();this.is(";")&&this.nx();return}if(t.value==="class"||t.value==="struct"){this.parseClass();return}this.parseFuncOrGlobal()}parseClass(){this.nx();let t=this.nx().value;this.typeNames.add(t),this.classes[t]||(this.classes[t]={name:t,fields:[],methods:{}});let i=this.classes[t];if(this.is(":"))for(;!this.is("{")&&!this.atEnd();)this.nx();for(this.eat("{");!this.is("}")&&!this.atEnd();){if(this.is("public")||this.is("private")||this.is("protected")){this.nx(),this.is(":")&&this.nx();continue}if(this.is(";")){this.nx();continue}if(this.is("~")){this.nx();let n=this.nx().value,a=this.parseFuncRest("~"+n,"void",!1);i.methods["~"+n]=a;continue}this.parseMember(i)}this.eat("}"),this.is(";")&&this.nx()}parseTypeSpec(){for(;this.is("const")||this.is("unsigned")||this.is("signed")||this.is("static")||this.is("virtual")||this.is("inline")||this.is("friend");)this.nx();this.is("std")&&this.peek(1).value==="::"&&(this.nx(),this.nx());let t=this.nx().value;for(;(t==="long"||t==="short")&&(this.is("long")||this.is("int")||this.is("double"));)this.nx();(t==="long"||t==="short")&&(t="int");let i=!1,n=!1;for(;this.is("*")||this.is("const");)this.is("*")&&(i=!0),this.nx();return this.is("&")&&(this.nx(),n=!0),{type:t,isPointer:i,isRef:n}}parseMember(t){let i=this.p,n=this.parseTypeSpec();if(n.type===t.name&&this.is("(")){let l=this.parseFuncRest(t.name,"void",!1);t.methods[t.name]=l;return}let a=this.nx().value;if(this.is("(")){let l=this.parseFuncRest(a,n.type,n.isPointer);t.methods[a]=l}else{let l=()=>{if(this.is("[")){this.nx();let s=this.parseExpr();return this.eat("]"),s}},r=(s,u)=>{let o=l();t.fields.push({name:s,isPointer:u||!!o,type:n.type,arr:o,elemPtr:u})};for(r(a,n.isPointer);this.is(",");){this.nx();let s=!1;for(;this.is("*");)s=!0,this.nx();let u=this.nx().value;r(u,s)}if(this.is("="))for(;!this.is(";")&&!this.atEnd();)this.nx();this.eat(";")}}parseFuncRest(t,i,n){this.eat("(");let a=[];for(;!this.is(")")&&!this.atEnd();){let s=this.parseTypeSpec(),u="";this.isId()&&(u=this.nx().value);let o=s.isPointer;for(;this.is("[");){for(this.nx();!this.is("]")&&!this.atEnd();)this.nx();this.eat("]"),o=!0}this.is("=")&&(this.nx(),this.parseAssign()),a.push({name:u,isPointer:o,type:s.type,isRef:s.isRef}),this.is(",")&&this.nx()}this.eat(")");let l;for(;this.is("const")||this.is(":");)if(this.is("const")&&this.nx(),this.is(":"))for(this.nx(),l=[];!this.is("{")&&!this.is(";")&&!this.atEnd();){let s=this.nx().value,u=[];if(this.is("(")){for(this.nx();!this.is(")")&&!this.atEnd();)u.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")")}l.push({name:s,args:u}),this.is(",")&&this.nx()}let r=null;return this.is("{")?r=this.parseBlock():this.is(";")&&this.nx(),{name:t,params:a,body:r,retType:i,inits:l}}parseFuncOrGlobal(){let t=this.parseTypeSpec();if(this.is("::")){this.nx();let a=t.type;if(this.classes[a]||(this.classes[a]={name:a,fields:[],methods:{}}),this.is("~")){this.nx();let r=this.nx().value;this.classes[a].methods["~"+r]=this.parseFuncRest("~"+r,"void",!1);return}let l=this.nx().value;this.classes[a].methods[l]=this.parseFuncRest(l,"void",!1);return}let i=this.nx().value,n=null;if(this.is("::")&&(this.nx(),n=i,i=this.nx().value),i==="~"){i=this.nx().value;let a=this.parseFuncRest("~"+i,"void",!1);n&&this.classes[n]&&(this.classes[n].methods["~"+i]=a);return}if(this.is("(")){let a=this.parseFuncRest(i,t.type,t.isPointer);n?(this.classes[n]||(this.classes[n]={name:n,fields:[],methods:{}}),this.classes[n].methods[i]=a):this.funcs[i]=a}else{let a,l;if(this.is("[")){this.nx();let r=null;this.is("]")||(r=this.parseExpr()),this.eat("]"),a={size:r}}if(this.is("="))if(this.nx(),this.is("{"))l=this.parseInitList();else{let r=this.parseAssign();for(this.globals.push({name:i,init:r,isPointer:t.isPointer,type:t.type,arr:a,initList:l});!this.is(";")&&!this.atEnd();)this.nx();this.is(";")&&this.nx();return}for(this.globals.push({name:i,init:null,isPointer:t.isPointer,type:t.type,arr:a,initList:l});!this.is(";")&&!this.atEnd();)this.nx();this.is(";")&&this.nx()}}parseBlock(){let t=this.peek().line;this.eat("{");let i=[];for(;!this.is("}")&&!this.atEnd();)i.push(this.parseStatement());let n=this.peek().line;return this.eat("}"),{t:"block",stmts:i,line:t,endLine:n}}looksLikeDecl(){let t=this.peek();if(t.type!=="id"||!this.isType(t.value))return!1;let i=1;for(;this.peek(i).value==="*"||this.peek(i).value==="&";)i++;return this.peek(i).type==="id"}parseStatement(){let t=this.peek(),i=t.line;if(t.value===";")return this.nx(),{t:"empty",line:i};if(t.value==="{")return this.parseBlock();if(t.value==="if")return this.parseIf();if(t.value==="while")return this.parseWhile();if(t.value==="for")return this.parseFor();if(t.value==="do")return this.parseDoWhile();if(t.value==="return"){this.nx();let a=null;return this.is(";")||(a=this.parseExpr()),this.is(";")&&this.nx(),{t:"return",e:a,line:i}}if(t.value==="break")return this.nx(),this.is(";")&&this.nx(),{t:"break",line:i};if(t.value==="continue")return this.nx(),this.is(";")&&this.nx(),{t:"continue",line:i};if(t.value==="delete"){this.nx();let a=!1;this.is("[")&&(this.nx(),this.eat("]"),a=!0);let l=this.parseExpr();return this.is(";")&&this.nx(),{t:"delete",e:l,line:i,arr:a}}if(t.value==="cout")return this.parseCout();if(t.value==="throw"){this.nx();let a=null;return this.is(";")||(a=this.parseExpr()),this.is(";")&&this.nx(),{t:"throw",e:a,line:i}}if(t.value==="try"){this.nx();let a=this.parseBlock(),l=[];for(;this.is("catch");){this.nx(),this.eat("(");let r="";for(;!this.is(")")&&!this.atEnd();){let s=this.nx();s.type==="id"&&this.is(")")&&(r=s.value)}this.eat(")"),l.push({name:r==="exception"||r==="int"||r==="string"||r==="out_of_range"?"":r,body:this.parseBlock()})}return{t:"try",body:a,catches:l,line:i}}if(this.looksLikeDecl())return this.parseVarDecl();let n=this.parseExpr();return this.is(";")&&this.nx(),{t:"exprstmt",e:n,line:i}}parseVarDecl(){let t=this.peek().line,i=this.parseTypeSpec(),n=[];for(;;){let a=i.isPointer;for(;this.is("*");)a=!0,this.nx();let l=this.nx().value,r=null,s=null,u=null,o=null;if(this.is("[")){this.nx();let c=null;this.is("]")||(c=this.parseExpr()),this.eat("]"),u={size:c}}if(this.is("="))this.nx(),this.is("{")?o=this.parseInitList():r=this.parseAssign();else if(this.is("(")){for(this.nx(),s=[];!this.is(")")&&!this.atEnd();)s.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")")}if(n.push({name:l,isPointer:a,init:r,ctorArgs:s,arr:u,initList:o,isRef:i.isRef}),this.is(",")){this.nx();continue}break}return this.is(";")&&this.nx(),{t:"vardecl",varType:i.type,decls:n,line:t}}parseInitList(){this.eat("{");let t=[];for(;!this.is("}")&&!this.atEnd();)t.push(this.parseAssign()),this.is(",")&&this.nx();return this.eat("}"),t}parseIf(){let t=this.peek().line;this.nx(),this.eat("(");let i=this.parseExpr();this.eat(")");let n=this.parseStatement(),a=null;return this.is("else")&&(this.nx(),a=this.parseStatement()),{t:"if",cond:i,then:n,els:a,line:t}}parseWhile(){let t=this.peek().line;this.nx(),this.eat("(");let i=this.parseExpr();this.eat(")");let n=this.parseStatement();return{t:"while",cond:i,body:n,line:t}}parseDoWhile(){let t=this.peek().line;this.nx();let i=this.parseStatement();this.eat("while"),this.eat("(");let n=this.parseExpr();return this.eat(")"),this.is(";")&&this.nx(),{t:"dowhile",body:i,cond:n,line:t}}parseFor(){let t=this.peek().line;this.nx(),this.eat("(");let i=null;this.is(";")||(this.looksLikeDecl()?i=this.parseVarDeclNoSemi():i={t:"exprstmt",e:this.parseExpr(),line:t}),this.eat(";");let n=null;this.is(";")||(n=this.parseExpr()),this.eat(";");let a=null;this.is(")")||(a=this.parseExpr()),this.eat(")");let l=this.parseStatement();return{t:"for",init:i,cond:n,update:a,body:l,line:t}}parseVarDeclNoSemi(){let t=this.peek().line,i=this.parseTypeSpec(),n=i.isPointer;for(;this.is("*");)n=!0,this.nx();let a=this.nx().value,l=null;return this.is("=")&&(this.nx(),l=this.parseAssign()),{t:"vardecl",varType:i.type,decls:[{name:a,isPointer:n,init:l,ctorArgs:null}],line:t}}parseCout(){let t=this.peek().line;this.nx();let i=[];for(;this.is("<<");)this.nx(),this.is("endl")?(this.nx(),i.push({t:"endl"})):i.push(this.parseAssign());return this.is(";")&&this.nx(),{t:"cout",parts:i,line:t}}parseExpr(){return this.parseAssign()}parseTernary(){let t=this.parseLogicOr();if(this.is("?")){this.nx();let i=this.parseAssign();this.eat(":");let n=this.parseAssign();return{t:"cond",c:t,a:i,b:n}}return t}parseAssign(){let t=this.parseTernary();if(["=","+=","-=","*=","/=","%="].includes(this.peek().value)){let i=this.nx().value,n=this.parseAssign();return{t:"assign",op:i,target:t,value:n}}return t}parseLogicOr(){let t=this.parseLogicAnd();for(;this.is("||");){this.nx();let i=this.parseLogicAnd();t={t:"bin",op:"||",l:t,r:i}}return t}parseLogicAnd(){let t=this.parseEquality();for(;this.is("&&");){this.nx();let i=this.parseEquality();t={t:"bin",op:"&&",l:t,r:i}}return t}parseEquality(){let t=this.parseRel();for(;this.is("==")||this.is("!=");){let i=this.nx().value,n=this.parseRel();t={t:"bin",op:i,l:t,r:n}}return t}parseRel(){let t=this.parseAdd();for(;this.is("<")||this.is(">")||this.is("<=")||this.is(">=");){let i=this.nx().value,n=this.parseAdd();t={t:"bin",op:i,l:t,r:n}}return t}parseAdd(){let t=this.parseMul();for(;this.is("+")||this.is("-");){let i=this.nx().value,n=this.parseMul();t={t:"bin",op:i,l:t,r:n}}return t}parseMul(){let t=this.parseUnary();for(;this.is("*")||this.is("/")||this.is("%");){let i=this.nx().value,n=this.parseUnary();t={t:"bin",op:i,l:t,r:n}}return t}parseUnary(){if(this.is("!")||this.is("-")||this.is("*")||this.is("&")){let t=this.nx().value,i=this.parseUnary();return{t:"unary",op:t,e:i,prefix:!0}}if(this.is("++")||this.is("--")){let t=this.nx().value,i=this.parseUnary();return{t:"incdec",op:t,e:i,prefix:!0}}return this.parsePostfix()}parsePostfix(){let t=this.parsePrimary();for(;;)if(this.is("->")||this.is(".")){let i=this.nx().value==="->",n=this.nx().value;t={t:"member",obj:t,arrow:i,name:n}}else if(this.is("(")){this.nx();let i=[];for(;!this.is(")")&&!this.atEnd();)i.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")"),t={t:"call",callee:t,args:i}}else if(this.is("[")){this.nx();let i=this.parseExpr();this.eat("]"),t={t:"index",obj:t,idx:i}}else if(this.is("++")||this.is("--"))t={t:"incdec",op:this.nx().value,e:t,prefix:!1};else break;return t}parsePrimary(){let t=this.peek();if(t.value==="("&&this.peek(1).type==="id"&&["int","char","double","float","bool","long"].includes(this.peek(1).value)&&this.peek(2).value===")"){this.nx();let i=this.nx().value;this.nx();let n=this.parseUnary();return{t:"cast",type:i,e:n}}if(t.value==="("){this.nx();let i=this.parseExpr();return this.eat(")"),i}if(t.type==="num")return this.nx(),{t:"num",v:parseFloat(t.value),c:!!t.chr,d:!!t.flt};if(t.type==="str")return this.nx(),{t:"str",v:t.value};if(t.value==="new"){for(this.nx();this.is("const")||this.is("unsigned");)this.nx();let i=this.nx().value,n=!1;for(;this.is("*");)this.nx(),n=!0;if(this.is("[")){this.nx();let l=null;this.is("]")||(l=this.parseExpr()),this.eat("]");let r=null;return this.is("{")&&(r=this.parseInitList()),{t:"newarr",typeName:i,size:l,initList:r,elemPtr:n}}let a=[];if(this.is("(")){for(this.nx();!this.is(")")&&!this.atEnd();)a.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")")}return{t:"new",typeName:i,args:a}}if(t.value==="nullptr"||t.value==="NULL")return this.nx(),{t:"null"};if(t.value==="true")return this.nx(),{t:"num",v:1};if(t.value==="false")return this.nx(),{t:"num",v:0};if(t.value==="this")return this.nx(),{t:"this"};if(t.type==="id")return this.nx(),t.value==="std"&&this.is("::")?(this.nx(),{t:"id",name:this.nx().value}):{t:"id",name:t.value};throw{line:t.line,message:`beklenmeyen ifade: '${t.value}'`}}},Z=(e,t,i)=>t||i?{k:"int",v:e,...t?{c:!0}:{},...i?{d:!0}:{}}:{k:"int",v:e},Qn={k:"ptr",target:null};function yi(e){return e.k==="int"?e.v!==0:e.k==="str"?e.v.length>0:e.k==="ptr"?e.target!==null:e.k==="obj"}function je(e){return e.k==="int"?e.v:e.k==="ptr"?e.target===null?0:e.target:0}var nr=class{constructor(t){this.val=t}},Qa=class{constructor(t,i){this.val=t,this.line=i}},Ja=class{},Fa=class{},ub=1500,jc=class{constructor(t,i,n=[]){this.heap={};this.globalScope={};this.objCounter=0;this.slotCount=0;this.scopeCounter=0;this.steps=[];this.output="";this.lastLine=1;this.curStmtLine=1;this.stack=[];this.globalDecls=[];this.classes=t,this.funcs=i,this.globalDecls=n}get frame(){return this.stack[this.stack.length-1]}newObj(t,i,n){let a=++this.objCounter,l="0x"+(4096+a*32).toString(16).toUpperCase(),r={id:a,typeName:t,fields:{},rendered:i,address:l,order:a,onHeap:n};i&&(r.slot=this.slotCount++);let s=this.classes[t];if(this.heap[a]=r,s)for(let u of s.fields)if(u.arr){let o=je(this.evalExpr(u.arr)),c=this.newArrObj(u.type,o,!!u.elemPtr,n);r.fields[u.name]={k:"ptr",target:c.id},(r.owned??=[]).push(c.id)}else r.fields[u.name]=u.isPointer?{k:"ptr",target:null}:this.coerceType(u.type,Z(0));return r}newArrObj(t,i,n,a){let l=this.newObj(`${t}${n?"*":""}[${i}]`,!0,a);l.isArr=!0;for(let r=0;r<i;r++)l.fields[String(r)]=n?{k:"ptr",target:null}:Z(0);return l}clearRefsToDeletedObj(t){for(let i of Object.values(this.heap))for(let n of Object.keys(i.fields)){let a=i.fields[n];a&&a.k==="ptr"&&a.target===t&&(i.fields[n]=Qn)}for(let i of this.stack)for(let n of i.scopes)for(let a of Object.keys(n)){let l=n[a];l&&l.k==="ptr"&&l.target===t&&(n[a]=Qn)}}pushScope(){this.frame.scopes.push({}),this.frame.scopeIds.push(++this.scopeCounter)}popScope(){this.frame.scopes.pop(),this.frame.scopeIds.pop()}runScopeDestructors(t){if(!t)return;let i=Object.keys(t).reverse();for(let n of i){let a=t[n];if(a&&a.k==="alias"){let l=this.heap[a.box];l&&l.isBox&&l.ownerScope===t&&(delete this.heap[l.id],this.clearRefsToDeletedObj(l.id))}if(a&&a.k==="obj"){let l=this.heap[a.target];l&&l.ownerScope===t&&this.destroyObj(l,this.curStmtLine||this.lastLine,`~${l.typeName}() (${n} kapsam sonu y\u0131k\u0131c\u0131)`)}delete t[n]}}declareVar(t,i){this.frame.scopes[this.frame.scopes.length-1][t]=i}findVarScope(t){let i=this.frame;for(let n=i.scopes.length-1;n>=0;n--)if(t in i.scopes[n])return i.scopes[n];return null}getVar(t){let i=this.findVarScope(t);if(i){let a=i[t];return a.k==="alias"?this.aliasGet(a):a}let n=this.frame;if(n.thisId!==null){let a=this.heap[n.thisId];if(a&&t in a.fields)return a.fields[t]}if(t in this.globalScope){let a=this.globalScope[t];return a.k==="alias"?this.aliasGet(a):a}throw{line:this.curStmtLine,message:`tan\u0131ms\u0131z de\u011Fi\u015Fken: '${t}'`}}setVar(t,i){let n=this.findVarScope(t);if(n){let l=n[t];l.k==="alias"?this.aliasSet(l,i):n[t]=i;return}let a=this.frame;if(a.thisId!==null){let l=this.heap[a.thisId];if(l&&t in l.fields){l.fields[t]=i;return}}if(t in this.globalScope){let l=this.globalScope[t];l.k==="alias"?this.aliasSet(l,i):this.globalScope[t]=i;return}throw{line:0,message:`tan\u0131ms\u0131z de\u011Fi\u015Fken: '${t}'`}}step(t,i){if(this.steps.length>=ub)throw{line:t,message:"Ad\u0131m limiti a\u015F\u0131ld\u0131 \u2014 olas\u0131 sonsuz d\xF6ng\xFC. D\xF6ng\xFC ko\u015Fulunuzu kontrol edin."};this.frame&&(this.frame.hasOwnStepAtEnd=!0);let n=this.snapshot(),a="",l=null,r=this.frame;if(r&&r.thisId!==null&&(l=this.heap[r.thisId]??null),!l)for(let c=this.stack.length-1;c>=0;c--){let h=this.stack[c];for(let m=h.scopes.length-1;m>=0;m--){let g=h.scopes[m];for(let y of Object.keys(g)){let M=g[y];if(M&&M.k==="obj"&&this.heap[M.target]){l=this.heap[M.target];break}}if(l)break}if(l)break}if(l){for(let c of Object.keys(l.fields))if(/say|count|boyut|size|adet/i.test(c)){let h=l.fields[c];h&&h.k==="int"&&(a=`${c} = ${h.v}`)}}let s=[];for(let c=1;c<this.stack.length;c++){let h=this.stack[c].caller;h&&h.line>0&&s.push(h)}let u=Array.from(new Set(s.map(c=>c.line))),o=[];this.stack.forEach(c=>c.scopes.forEach(h=>Object.keys(h).forEach(m=>{let g=h[m];o.push({name:m,fn:c.funcLabel??"main()",type:this.typeOfVal(g),value:this.varDisplay(g)})}))),this.steps.push({line:t,description:i,nodes:n.nodes,edges:n.edges,output:this.output,counter:a,callerLines:u,callStack:s,vars:o}),this.lastLine=t,this.curStmtLine=t}tinfo(t){if(t.k!=="ptr"||t.target===null)return{};let i=this.heap[t.target];if(!i)return{};let n=this.addrStr(t),a;if(i.isBox)a=this.fieldDisplay(i.fields[Object.keys(i.fields)[0]]);else if(i.isArr){let l=i.fields[String(t.off??0)];l&&l.k!=="ptr"&&(a=this.fieldDisplay(l))}else for(let l of Object.keys(i.fields)){let r=i.fields[l];if(r.k!=="ptr"){a=this.fieldDisplay(r);break}}return{addr:n,data:a}}snapshot(){let t=[],i=[],n=Object.values(this.heap).filter(S=>S.rendered&&!S.pending).sort((S,x)=>S.order-x.order),a={};n.forEach(S=>{a[S.id]="obj_"+S.id});let l=300,r=250,s=320,u=70,o=4,c=["sol","izq","left"],h=["sag","der","right"],m=(S,x)=>{for(let w of x){let R=S.fields[w];if(R&&R.k==="ptr"&&R.target!==null){let H=this.heap[R.target];if(H&&H.rendered)return H}}return null},g=n.filter(S=>[...c,...h].some(x=>x in S.fields)),y={};if(g.length){let S=new Set;g.forEach(H=>{[m(H,c),m(H,h)].forEach(X=>{X&&S.add(X.id)})});let x=new Set,w=0,R=(H,X)=>{if(x.has(H.id))return;x.add(H.id);let J=m(H,c),re=m(H,h);J&&R(J,X+1),y[H.id]={x:70+w*250,y:320+X*190},w++,re&&R(re,X+1)};g.filter(H=>!S.has(H.id)).forEach(H=>R(H,0))}n.forEach((S,x)=>{let w=a[S.id],R=this.classes[S.typeName],X=(R?R.fields.map(ze=>ze.name):Object.keys(S.fields)).map(ze=>{let ve=S.fields[ze];if(ve&&ve.k==="ptr"){let ut=ve.target!==null&&!!a[ve.target];return{name:ze,isPointer:!0,value:"",pointsTo:ut?a[ve.target]:null,structType:S.typeName,...ut?{targetAddr:this.tinfo(ve).addr,targetData:this.tinfo(ve).data}:{}}}return{name:ze,isPointer:!1,value:ve?this.fieldDisplay(ve):"0",pointsTo:null}}),J=S.slot??x,re=J%o,ge=Math.floor(J/o),be=y[S.id]??{x:u+re*l,y:s+ge*r};t.push({id:w,name:S.typeName+" @"+S.address,type:"struct_node",dataType:S.typeName,value:"",address:S.address,pointsTo:null,position:be,fields:X,structType:S.typeName,memRegion:S.onHeap?"heap":"stack"})}),n.forEach(S=>{let x=this.classes[S.typeName],w=x?x.fields.filter(R=>R.isPointer).map(R=>R.name):Object.keys(S.fields);for(let R of w){let H=S.fields[R];H&&H.k==="ptr"&&H.target!==null&&a[H.target]&&i.push({id:`e_${S.id}_${R}`,sourceId:"obj_"+S.id,targetId:a[H.target],label:R,sourceField:R,selfLoop:H.target===S.id})}});let M=[],B=this.stack.length-1,p=S=>{let x=this.stack[S]?.funcLabel??"main()",w=0,R=0;return this.stack.forEach((H,X)=>{(H.funcLabel??"main()")===x&&(R++,X<=S&&w++)}),{label:x,depth:S,suspended:S<B,line:this.stack[S+1]?.caller?.line,nth:R>1?w:void 0}},d=new Set;this.stack.forEach((S,x)=>{for(let w=0;w<S.scopes.length;w++){let R=S.scopes[w];for(let H of Object.keys(R)){let X=R[H];if(X&&X.k==="ptr"){let J=`ptr_${x}_${w}_${H}`,re=X.target!==null&&a[X.target]?X.target:null;if(!d.has(J))d.add(J),M.push({id:J,rawName:H,name:H,target:re,depth:x,isMember:!1,frame:p(x),...this.tinfo(X)});else{let ge=M.findIndex(be=>be.id===J);ge!==-1&&(M[ge]={id:J,rawName:H,name:H,target:re,depth:x,isMember:!1,frame:p(x),...this.tinfo(X)})}}if(X&&X.k==="obj"){let J=this.heap[X.target];if(J&&!J.rendered)for(let re of Object.keys(J.fields)){let ge=J.fields[re];if(ge&&ge.k==="ptr"){let be=`ptr_o${J.id}_${re}`;if(!d.has(be)){d.add(be);let ze=ge.target!==null&&a[ge.target]?ge.target:null;M.push({id:be,rawName:re,name:re,target:ze,depth:x,isMember:!0,...this.tinfo(ge)})}}}}}}if(S.thisId!==null){let w=this.heap[S.thisId];if(w&&!w.rendered)for(let R of Object.keys(w.fields)){let H=w.fields[R];if(H&&H.k==="ptr"){let X=`ptr_o${w.id}_${R}`;if(!d.has(X)){d.add(X);let J=H.target!==null&&a[H.target]?H.target:null;M.push({id:X,rawName:R,name:R,target:J,depth:x,isMember:!0,...this.tinfo(H)})}}}}});let k={};M.forEach((S,x)=>{S.isMember||(k[`${S.depth}|${S.rawName}`]=x)});let D=M.filter((S,x)=>S.isMember||k[`${S.depth}|${S.rawName}`]===x),L=190,E=16,N=D.map(S=>{let x=S.target!==null&&!!a[S.target],w=x?t.find(R=>R.id===a[S.target]):void 0;return{np:S,has:x,tx:w?w.position.x:1/0}});N.sort((S,x)=>S.has===x.has?S.tx-x.tx:S.has?-1:1);let C=u;return N.forEach(({np:S,has:x,tx:w})=>{let R=x?Math.max(C,w):C;C=R+L+E,t.push({id:S.id,name:S.name,type:"pointer",dataType:"ptr",value:x?"PTR":"NULL",address:"",pointsTo:x?a[S.target]:null,position:{x:R,y:48},isNull:!x,memRegion:"stack",targetAddr:x?S.addr:void 0,targetData:x?S.data:void 0,frame:S.isMember?void 0:S.frame}),x&&i.push({id:`ep_${S.id}`,sourceId:S.id,targetId:a[S.target],label:S.name})}),{nodes:t,edges:i}}rawObj(t){return t.k==="ptr"&&t.target!==null?this.heap[t.target]??null:t.k==="obj"?this.heap[t.target]??null:t.k==="alias"?this.heap[t.box]??null:null}objOf(t){let i=this.rawObj(t);if(i&&i.isArr&&i.elemObjs){let n=t.k==="ptr"?t.off??0:0,a=i.fields[String(n)];return a&&a.k==="ptr"&&a.target!==null?this.heap[a.target]??null:null}return i}promoteVar(t){let i=this.findVarScope(t);if(!i){let r=this.globalScope;if(t in r){let u=r[t];if(u.k==="alias")return u;let o=this.newBox(t,u,void 0);return r[t]={k:"alias",box:o.id,key:t},r[t]}let s=this.frame;if(s.thisId!==null){let u=this.heap[s.thisId];if(u&&t in u.fields)return{k:"alias",box:u.id,key:t}}throw{line:this.curStmtLine,message:`tan\u0131ms\u0131z de\u011Fi\u015Fken: '${t}'`}}let n=i[t];if(n.k==="alias")return n;let l={k:"alias",box:this.newBox(t,n,i).id,key:t};return i[t]=l,l}newBox(t,i,n,a=!1){let l=this.newObj(this.typeOfVal(i)||"int",!0,a);return l.isBox=!0,l.fields[t]=i,l.ownerScope=n,l}aliasOf(t){if(t.t==="id")return this.promoteVar(t.name);if(t.t==="member"){let i=this.objOf(this.evalExpr(t.obj));if(!i)throw{line:this.curStmtLine,message:`NULL pointer \xFCzerinde '${t.name}' adresi al\u0131namaz`};return{k:"alias",box:i.id,key:t.name}}if(t.t==="index"){let i=this.asArrPtr(this.evalExpr(t.obj)),n=i?this.heap[i.target]:null,a=je(this.evalExpr(t.idx))+(i?.off??0);if(!n||!n.isArr||!(String(a)in n.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${a}`};return{k:"alias",box:n.id,key:String(a)}}if(t.t==="unary"&&t.op==="*"){let i=this.evalExpr(t.e);return this.ptrToAlias(i)}throw{line:this.curStmtLine,message:"Bu ifadenin adresi/referans\u0131 al\u0131nam\u0131yor. Bir de\u011Fi\u015Fken, dizi eleman\u0131 ya da nesne alan\u0131 kullan\u0131n."}}ptrToAlias(t){let i=this.rawObj(t);if(!i)throw{line:this.curStmtLine,message:"NULL pointer g\xF6sterdi\u011Fi de\u011Fere eri\u015Filemez"};if(i.isBox)return{k:"alias",box:i.id,key:Object.keys(i.fields)[0]};if(t.k==="ptr"&&t.key!==void 0)return{k:"alias",box:i.id,key:t.key};if(i.isArr){let n=t.k==="ptr"?t.off??0:0;if(!(String(n)in i.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${n}`};return{k:"alias",box:i.id,key:String(n)}}return{k:"alias",box:i.id,key:""}}aliasGet(t){let i=this.heap[t.box];if(!i)throw{line:this.curStmtLine,message:"Bu de\u011Fi\u015Fken art\u0131k bellekte yok (kapsam\u0131 bitti ya da silindi)"};return t.key===""?{k:"obj",target:i.id}:i.fields[t.key]??Z(0)}aliasSet(t,i){let n=this.heap[t.box];if(!n)throw{line:this.curStmtLine,message:"Bu de\u011Fi\u015Fken art\u0131k bellekte yok (kapsam\u0131 bitti ya da silindi)"};if(t.key===""){if(i.k==="obj"){let l=this.heap[i.target];if(l)for(let r of Object.keys(l.fields))n.fields[r]=l.fields[r]}return}let a=n.fields[t.key];n.fields[t.key]=this.coerceLike(a,i)}coerceLike(t,i){return t?t.k==="ptr"&&i.k==="int"?i.v===0?Qn:{k:"ptr",target:i.v}:t.k==="int"&&i.k==="int"?t.c?Z(i.v,!0):t.d?Z(i.v,!1,!0):i.d||i.c?Z(Math.trunc(i.v)):i:i:i}coerceType(t,i,n=!1){return n?i.k==="int"&&i.v===0?Qn:i:i.k!=="int"?i:t==="char"?Z(Math.trunc(i.v),!0):t==="float"||t==="double"?Z(i.v,!1,!0):t==="bool"?Z(i.v!==0?1:0):t==="int"?Z(Math.trunc(i.v)):i}asArrPtr(t){if(t.k==="obj"){let i=this.heap[t.target];return i&&i.isArr?{k:"ptr",target:i.id,off:0}:null}if(t.k==="ptr"&&t.target!==null){let i=this.heap[t.target];return i&&i.isArr?t:null}return null}derefLoc(t){if(t.k==="ptr"&&t.target===null)throw{line:this.curStmtLine,message:"NULL pointer \xFCzerinden * (dereference) hatas\u0131"};if(t.k!=="ptr"&&t.k!=="obj")throw{line:this.curStmtLine,message:"* operat\xF6r\xFC yaln\u0131zca i\u015Faret\xE7ilere uygulanabilir"};let i=this.ptrToAlias(t);if(i.k!=="alias")throw{line:this.curStmtLine,message:"ge\xE7ersiz dereference"};return{get:()=>this.aliasGet(i),set:n=>this.aliasSet(i,n)}}ptrArith(t,i){let n=this.asArrPtr(t);if(!n)throw{line:this.curStmtLine,message:"\u0130\u015Faret\xE7i aritmeti\u011Fi (p+1, p++) yaln\u0131zca dizi i\u015Faret\xE7ilerinde desteklenir"};return{k:"ptr",target:n.target,off:(n.off??0)+i}}addrStr(t){if(t.k==="alias"&&(t=this.aliasGet(t)),t.k==="ptr"){if(t.target===null)return"NULL";let i=this.heap[t.target];return i?"0x"+(parseInt(i.address,16)+(t.off??0)*4).toString(16).toUpperCase():"0x?"}return t.k==="obj"?this.heap[t.target]?.address??"0x?":""}makeObjArray(t,i,n,a){let l=this.newArrObj(t,i,!0,n);l.typeName=`${t}[${i}]`,l.elemObjs=!0,l.owned=[];let r=this.classes[t]?.methods[t];for(let s=0;s<i;s++){let u=this.newObj(t,!0,n);l.fields[String(s)]={k:"ptr",target:u.id},l.owned.push(u.id),r&&r.body&&this.callFunc(r,[],u.id,t,`${t}[${s}] kurucusu`,a)}return l}destroyObj(t,i,n){if(!this.heap[t.id])return;let a=this.classes[t.typeName]?.methods["~"+t.typeName];a&&a.body&&this.callFunc(a,[],t.id,t.typeName,n,i);let l=t.owned??[];delete this.heap[t.id],this.clearRefsToDeletedObj(t.id);for(let r of l){let s=this.heap[r];s&&this.destroyObj(s,i,`~${s.typeName}() (eleman)`)}}evalArgs(t,i){return i.map((n,a)=>{let l=t?.params[a];return l&&l.isRef?this.aliasOf(n):this.evalExpr(n)})}evalExpr(t){switch(t.t){case"num":return Z(t.v,t.c,t.d);case"str":return{k:"str",v:t.v};case"null":return Qn;case"this":return{k:"obj",target:this.frame.thisId??0};case"id":return this.getVar(t.name);case"cond":return yi(this.evalExpr(t.c))?this.evalExpr(t.a):this.evalExpr(t.b);case"cast":{let i=this.evalExpr(t.e);return this.coerceType(t.type,i.k==="int"&&t.type==="int"?Z(Math.trunc(i.v)):i)}case"member":{let i=this.evalExpr(t.obj),n=this.objOf(i);if(!n)throw{line:this.curStmtLine,message:`NULL ya da ge\xE7ersiz pointer \xFCzerinde '${t.arrow?"->":"."}${t.name}' eri\u015Fimi`};return t.name in n.fields||(n.fields[t.name]=Z(0)),n.fields[t.name]}case"new":{if(!this.classes[t.typeName]){let r=t.args.length?this.evalExpr(t.args[0]):Z(0),s=this.newBox("de\u011Fer",this.coerceType(t.typeName,r),void 0,!0);return s.typeName=t.typeName,{k:"ptr",target:s.id}}let i=this.newObj(t.typeName,!0,!0),n=this.classes[t.typeName],a=n?.methods[t.typeName],l=t.args.map(r=>this.evalExpr(r));if(a&&a.body&&(i.pending=!0),a&&a.body)this.callFunc(a,l,i.id,t.typeName,`new ${t.typeName}(${t.args.map(r=>this.exprStr(r)).join(", ")})`,this.curStmtLine);else if(l.length&&n){delete i.pending;let r=n.fields.filter(s=>!s.isPointer);l.forEach((s,u)=>{r[u]&&(i.fields[r[u].name]=s)})}return{k:"ptr",target:i.id}}case"bin":return this.evalBin(t);case"unary":{if(t.op==="!")return Z(yi(this.evalExpr(t.e))?0:1);if(t.op==="-"){let i=this.evalExpr(t.e);return i.k==="int"?Z(-i.v,i.c,i.d):Z(-je(i))}if(t.op==="*")return this.derefLoc(this.evalExpr(t.e)).get();if(t.op==="&"){if(t.e.t==="id"){let n=this.getVar(t.e.name);if(n.k==="obj")return{k:"ptr",target:n.target}}if(t.e.t==="index"){let n=this.asArrPtr(this.evalExpr(t.e.obj));if(n){let a=(n.off??0)+je(this.evalExpr(t.e.idx)),l=this.heap[n.target];if(!l||!(String(a)in l.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${a}`};return{k:"ptr",target:n.target,off:a}}}let i=this.aliasOf(t.e);if(i.k==="alias"){let n=this.heap[i.box];return n&&n.isBox?{k:"ptr",target:n.id}:n&&n.isArr?{k:"ptr",target:n.id,off:Number(i.key)}:{k:"ptr",target:i.box,key:i.key}}return i}return this.evalExpr(t.e)}case"incdec":{let i=this.getLval(t.e),n=i.get();if(n.k==="ptr"||n.k==="obj"){let s=this.ptrArith(n,t.op==="++"?1:-1);return i.set(s),t.prefix?s:n}let a=je(n),l=t.op==="++"?a+1:a-1,r=n.k==="int"?Z(l,n.c,n.d):Z(l);return i.set(r),t.prefix?r:n}case"assign":return this.evalAssign(t);case"call":return this.evalCall(t);case"index":{let i=this.evalExpr(t.obj),n=je(this.evalExpr(t.idx));if(i.k==="str"){if(n<0||n>=i.v.length)throw{line:this.curStmtLine,message:`string indeksi s\u0131n\u0131r d\u0131\u015F\u0131: ${n}`};return Z(i.v.charCodeAt(n),!0)}let a=this.asArrPtr(i);if(!a)throw i.k==="ptr"&&i.target===null?{line:this.curStmtLine,message:"NULL pointer \xFCzerinden dizi eri\u015Fimi"}:{line:this.curStmtLine,message:`'${t.obj.name??"ifade"}' bir dizi de\u011Fil; [] yaln\u0131zca dizilerde kullan\u0131labilir`};let l=this.heap[a.target],r=n+(a.off??0);if(!l||!(String(r)in l.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${r}, eleman say\u0131s\u0131 ${l?Object.keys(l.fields).length:0}`};return l.fields[String(r)]}case"newarr":{let i=t.initList??[],n=t.size?je(this.evalExpr(t.size)):i.length;if(n<0)throw{line:this.curStmtLine,message:"dizi boyutu negatif olamaz"};if(this.classes[t.typeName]&&!t.elemPtr)return{k:"ptr",target:this.makeObjArray(t.typeName,n,!0,this.curStmtLine).id};let a=this.newArrObj(t.typeName,n,!!t.elemPtr,!0);return i.forEach((l,r)=>{let s=this.evalExpr(l);s=this.coerceType(t.typeName,s,!!t.elemPtr),a.fields[String(r)]=s}),{k:"ptr",target:a.id}}default:return{k:"void"}}}evalBin(t){if(t.op==="&&")return Z(yi(this.evalExpr(t.l))&&yi(this.evalExpr(t.r))?1:0);if(t.op==="||")return Z(yi(this.evalExpr(t.l))||yi(this.evalExpr(t.r))?1:0);let i=this.evalExpr(t.l),n=this.evalExpr(t.r),a=o=>o.k==="ptr"||o.k==="obj";if(i.k==="str"||n.k==="str"){let o=c=>c.k==="str"?c.v:c.k==="int"?String.fromCharCode(c.v):"";if(t.op==="+")return{k:"str",v:o(i)+o(n)};if(t.op==="==")return Z(o(i)===o(n)?1:0);if(t.op==="!=")return Z(o(i)!==o(n)?1:0)}if(t.op==="=="||t.op==="!="){let o;if(a(i)||a(n)){let c=h=>h.k==="ptr"?h.target===null?"null":`${h.target}:${h.off??0}:${h.key??""}`:h.k==="obj"?`${h.target}:0:`:je(h)===0?"null":String(je(h));o=c(i)===c(n)}else o=je(i)===je(n);return Z((t.op==="=="?o:!o)?1:0)}if((t.op==="+"||t.op==="-")&&(i.k==="ptr"||i.k==="obj")&&n.k==="int")return this.ptrArith(i,t.op==="+"?n.v:-n.v);if(t.op==="+"&&i.k==="int"&&(n.k==="ptr"||n.k==="obj"))return this.ptrArith(n,i.v);if(t.op==="-"&&(i.k==="ptr"||i.k==="obj")&&(n.k==="ptr"||n.k==="obj")){let o=this.asArrPtr(i),c=this.asArrPtr(n);if(o&&c&&o.target===c.target)return Z((o.off??0)-(c.off??0))}let l=je(i),r=je(n),s=i.k==="int"&&!!i.d||n.k==="int"&&!!n.d,u=o=>Z(o,!1,s);switch(t.op){case"+":return u(l+r);case"-":return u(l-r);case"*":return u(l*r);case"/":if(r===0)throw{line:this.curStmtLine,message:"S\u0131f\u0131ra b\xF6lme hatas\u0131"};return u(s?l/r:Math.trunc(l/r));case"%":if(r===0)throw{line:this.curStmtLine,message:"S\u0131f\u0131ra b\xF6lme hatas\u0131 (mod)"};return Z(l%r);case"<":return Z(l<r?1:0);case">":return Z(l>r?1:0);case"<=":return Z(l<=r?1:0);case">=":return Z(l>=r?1:0)}return Z(0)}getLval(t){if(t.t==="id")return{get:()=>this.getVar(t.name),set:i=>this.setVar(t.name,i)};if(t.t==="member"){let i=this.evalExpr(t.obj),n=this.objOf(i);if(!n)throw{line:this.curStmtLine,message:`NULL pointer \xFCzerinde '${t.name}' atamas\u0131`};return{get:()=>t.name in n.fields?n.fields[t.name]:Z(0),set:a=>{n.fields[t.name]=this.coerceLike(n.fields[t.name],a)}}}if(t.t==="index"){let i=this.evalExpr(t.obj),n=this.asArrPtr(i),a=je(this.evalExpr(t.idx))+(n?.off??0);if(!n)throw{line:this.curStmtLine,message:"dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131 veya ge\xE7ersiz dizi"};let l=this.heap[n.target];if(!l||!(String(a)in l.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${a}, eleman say\u0131s\u0131 ${l?Object.keys(l.fields).length:0}`};let r=String(a);return{get:()=>l.fields[r],set:s=>{l.fields[r]=this.coerceLike(l.fields[r],s)}}}if(t.t==="unary"&&t.op==="*")return this.derefLoc(this.evalExpr(t.e));throw{line:this.curStmtLine,message:"ge\xE7ersiz atama hedefi"}}evalAssign(t){let i=this.getLval(t.target),n=this.evalExpr(t.value);if(t.op!=="="){let l=i.get(),r=t.op.slice(0,-1);if(l.k==="str")n={k:"str",v:l.v+(n.k==="str"?n.v:n.k==="int"?String.fromCharCode(n.v):"")};else if((l.k==="ptr"||l.k==="obj")&&n.k==="int"&&(r==="+"||r==="-"))n=this.ptrArith(l,r==="+"?n.v:-n.v);else{let s=je(l),u=je(n),o=l.k==="int"&&!!l.d||n.k==="int"&&!!n.d;if((r==="/"||r==="%")&&u===0)throw{line:this.curStmtLine,message:"S\u0131f\u0131ra b\xF6lme hatas\u0131"};let c=r==="+"?s+u:r==="-"?s-u:r==="*"?s*u:r==="/"?o?s/u:Math.trunc(s/u):s%u;n=Z(c,!1,o)}}let a=(()=>{try{return i.get()}catch{return null}})();return n=this.coerceLike(a,n),i.set(n),n}evalCall(t){let i=this.curStmtLine||this.lastLine;if(t.callee.t==="member"){let n=this.evalExpr(t.callee.obj),a=t.callee.name;if(n.k==="str"){if(a==="length"||a==="size")return Z(n.v.length);if(a==="empty")return Z(n.v.length===0?1:0);if(a==="what")return n}let l=this.objOf(n);if(!l)throw{line:i,message:`NULL nesne \xFCzerinde '${a}()' \xE7a\u011Fr\u0131s\u0131`};let s=this.classes[l.typeName]?.methods[a];if(!s||!s.body)throw{line:i,message:`'${l.typeName}' s\u0131n\u0131f\u0131nda '${a}()' metodu bulunamad\u0131 (tan\u0131ml\u0131 de\u011Fil ya da desteklenmiyor).`};let u=this.evalArgs(s,t.args);return this.callFunc(s,u,l.id,l.typeName,this.exprStr(t),i)}if(t.callee.t==="id"){let n=t.callee.name,a=this.frame;if(a&&a.thisId!==null){let s=this.heap[a.thisId],u=s&&this.classes[s.typeName]?.methods[n];if(u&&u.body)return this.callFunc(u,this.evalArgs(u,t.args),s.id,s.typeName,this.exprStr(t),i)}let l=this.funcs[n];if(l&&l.body)return this.callFunc(l,this.evalArgs(l,t.args),null,null,this.exprStr(t),i);if(n==="swap"&&t.args.length===2){let s=this.getLval(t.args[0]),u=this.getLval(t.args[1]),o=s.get(),c=u.get();return s.set(c),u.set(o),{k:"void"}}let r=t.args.map(s=>this.evalExpr(s));if(n==="rand")return Z(Math.floor(Math.random()*32768));if(n==="abs")return Z(Math.abs(je(r[0]??Z(0))));if(n==="max"||n==="min"){let s=je(r[0]??Z(0)),u=je(r[1]??Z(0)),o=r.some(c=>c.k==="int"&&c.d);return Z(n==="max"?Math.max(s,u):Math.min(s,u),!1,o)}if(n==="pow")return Z(Math.pow(je(r[0]??Z(0)),je(r[1]??Z(0))),!1,!0);if(n==="sqrt")return Z(Math.sqrt(je(r[0]??Z(0))),!1,!0);if(n==="time"||n==="srand")return Z(0);if(n==="setw"||n==="setfill"||n==="setprecision")return{k:"void"};if(["out_of_range","runtime_error","invalid_argument","logic_error","exception","overflow_error"].includes(n))return r[0]??{k:"str",v:n};throw{line:i,message:`Tan\u0131ms\u0131z fonksiyon '${n}()'. Tan\u0131mlamay\u0131 yaz\u0131n ya da desteklenen bir yerle\u015Fik fonksiyon kullan\u0131n.`}}return{k:"void"}}callFunc(t,i,n,a,l,r){let s=this.frame,u=s?.funcLabel??"main()",o=a?t.name===a?`${a}::${t.name} (Kurucu)`:t.name.startsWith("~")?`${a}::${t.name} (Y\u0131k\u0131c\u0131)`:`${a}::${t.name}()`:`${t.name}()`,c=r??this.curStmtLine??this.lastLine??1;if(s&&!t.name.startsWith("~")){let y=i.length?` \u2014 arg\xFCmanlar: ${i.map(M=>this.varDisplay(M)).join(", ")}`:"";this.step(c,`\u21AA \xC7A\u011ERI: ${l??o} \u2192 ${o} i\xE7ine giriliyor${y}`)}n!==null&&this.heap[n]?.pending&&delete this.heap[n].pending,s&&(s.hasOwnStepAtEnd=!1);let h={line:c,fromFunc:u,targetFunc:o,reason:l},m=++this.scopeCounter;if(this.stack.push({thisId:n,className:a,scopes:[{}],scopeIds:[m],funcLabel:o,caller:h,hasOwnStepAtEnd:!1}),t.params.forEach((y,M)=>{let B=i[M]??Z(0);y.isRef||(B=this.coerceType(y.type,B,y.isPointer)),this.frame.scopes[0][y.name]=B}),t.inits&&n!==null){let y=this.heap[n];for(let M of t.inits)if(y&&M.name in y.fields&&M.args.length){let B=this.classes[y.typeName]?.fields.find(p=>p.name===M.name);y.fields[M.name]=this.coerceType(B?.type??"int",this.evalExpr(M.args[0]),!!B?.isPointer)}}let g={k:"void"};try{if(this.execStmt(t.body),s){let y=t.body.endLine??this.lastLine??c;this.step(y,`${o} sona erdi \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor`)}}catch(y){if(y instanceof nr)g=y.val;else throw y instanceof Qa&&s&&this.step(this.lastLine??c,`${o} istisna nedeniyle sonland\u0131 \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor`),this.cleanupCurrentFrame(),y}return this.cleanupCurrentFrame(),g.k==="int"&&(g=this.coerceType(t.retType,g)),g}cleanupCurrentFrame(){let t=this.stack[this.stack.length-1];if(t){for(;t.scopes.length>0;){let i=t.scopes[t.scopes.length-1];this.runScopeDestructors(i),t.scopes.pop(),t.scopeIds.pop()}this.stack.pop()}}exprHasCall(t){return t?t.t==="call"||t.t==="new"?!0:t.t==="bin"?this.exprHasCall(t.l)||this.exprHasCall(t.r):t.t==="unary"||t.t==="incdec"?this.exprHasCall(t.e):t.t==="assign"?this.exprHasCall(t.value):t.t==="member"?this.exprHasCall(t.obj):!1:!1}execScopedStmt(t){if(t){if(t.t==="block"){this.execStmt(t);return}this.pushScope();try{this.execStmt(t)}finally{this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope()}}}execStmt(t){switch(t&&typeof t.line=="number"&&t.line>0&&(this.curStmtLine=t.line),t.t){case"block":{this.pushScope();try{for(let i of t.stmts)this.execStmt(i)}finally{this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope()}return}case"empty":return;case"vardecl":return this.execVarDecl(t);case"exprstmt":{let i=t.e,n=this.frame?.thisId!==null?this.heap[this.frame.thisId]:null;if(i.t==="call"&&(i.callee.t==="member"||i.callee.t==="id"&&(!!(this.funcs[i.callee.name]&&this.funcs[i.callee.name].body)||!!(n&&this.classes[n.typeName]?.methods[i.callee.name]?.body)))){let l=i.callee.t==="member"?`${this.exprStr(i.callee.obj)}.${i.callee.name}`:i.callee.name;this.step(t.line,`${l}(${i.args.map(r=>this.exprStr(r)).join(", ")}) \xE7a\u011Fr\u0131l\u0131yor \u2014 metoda giriliyor`),this.curStmtLine=t.line,this.evalExpr(i)}else this.evalExpr(i),this.step(t.line,this.describeExpr(i));return}case"if":return this.execIf(t);case"while":return this.execWhile(t);case"dowhile":return this.execDoWhile(t);case"for":return this.execFor(t);case"return":{t.e&&this.exprHasCall(t.e)&&(this.step(t.line,`return ${this.exprStr(t.e)} \u2014 d\xF6n\xFC\u015F ifadesindeki fonksiyon \xE7a\u011Fr\u0131l\u0131yor`),this.curStmtLine=t.line);let i=t.e?this.evalExpr(t.e):{k:"void"};throw this.step(t.line,t.e?`return ${this.valStr(i)} \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor`:"return \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor"),new nr(i)}case"break":throw new Ja;case"continue":throw new Fa;case"delete":{let i=this.evalExpr(t.e),n=this.rawObj(i);if(n){if(!n.onHeap)throw{line:t.line,message:"delete yaln\u0131zca new ile ayr\u0131lm\u0131\u015F (HEAP) belle\u011Fe uygulanabilir; bu de\u011Fi\u015Fken STACK'te."};!!t.arr!=!!n.isArr&&n.isBox,this.destroyObj(n,t.line,`delete ${this.exprStr(t.e)} (~${n.typeName} y\u0131k\u0131c\u0131)`)}this.step(t.line,`delete${t.arr?"[]":""} ${this.exprStr(t.e)} \u2014 ${n?.isArr?"dizi":n?.isBox?"de\u011Fer":"d\xFC\u011F\xFCm"} HEAP bellekten silindi`);return}case"cout":return this.execCout(t);case"throw":{let i=t.e?this.evalExpr(t.e):{k:"str",v:"istisna"};throw this.step(t.line,`throw ${t.e?this.exprStr(t.e):""} \u2014 istisna f\u0131rlat\u0131ld\u0131; \xE7a\u011Fr\u0131 zincirinde catch aran\u0131yor`),new Qa(i,t.line)}case"try":{try{this.execStmt(t.body)}catch(i){if(!(i instanceof Qa)||!t.catches.length)throw i;let n=t.catches[0];this.step(n.body.line||t.line,`catch \u2014 istisna yakaland\u0131: ${this.valStr(i.val)}`),this.pushScope();try{n.name&&this.declareVar(n.name,i.val),this.execStmt(n.body)}finally{this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope()}}return}default:return}}execVarDecl(t){let i=this.classes[t.varType];for(let n of t.decls){if(n.arr){let a=n.initList??[],l=n.arr.size?je(this.evalExpr(n.arr.size)):a.length;if(n.initList&&a.length>l)throw{line:t.line,message:`ba\u015Flat\u0131c\u0131 ${a.length} eleman i\xE7eriyor ama dizi ${l} elemanl\u0131`};if(i&&!n.isPointer){let s=this.makeObjArray(t.varType,l,!1,t.line);s.ownerScope=this.frame.scopes[this.frame.scopes.length-1],this.declareVar(n.name,{k:"obj",target:s.id}),this.step(t.line,`${n.name}[${l}] \u2014 STACK'te ${l} adet ${t.varType} nesnesi olu\u015Fturuldu (her biri i\xE7in kurucu \xE7al\u0131\u015Ft\u0131)`);continue}let r=this.newArrObj(t.varType,l,!!n.isPointer,!1);r.ownerScope=this.frame.scopes[this.frame.scopes.length-1],a.forEach((s,u)=>{let o=this.evalExpr(s);o=this.coerceType(t.varType,o,!!n.isPointer),r.fields[String(u)]=o}),this.declareVar(n.name,{k:"obj",target:r.id}),this.step(t.line,`${n.name}[${l}] dizisi olu\u015Fturuldu \u2014 STACK'te ${l} elemanl\u0131 ${n.isPointer?"i\u015Faret\xE7i":"de\u011Fer"} dizisi${a.length?" (ba\u015Flat\u0131c\u0131 listesiyle dolduruldu)":" (elemanlar 0/NULL)"}`);continue}if(n.isRef&&n.init){let a=this.aliasOf(n.init);this.frame.scopes[this.frame.scopes.length-1][n.name]=a,this.step(t.line,`${n.name} \u2014 '${this.exprStr(n.init)}' i\xE7in takma ad (referans) olu\u015Fturuldu; ikisi AYNI kutuyu payla\u015F\u0131r`);continue}if(n.init)if(n.init.t==="new"&&this.classes[n.init.typeName]){let a=n.init,l=this.newObj(a.typeName,!0,!0),r=this.classes[a.typeName],s=r?.methods[a.typeName],u=a.args.map(o=>this.evalExpr(o));if(this.declareVar(n.name,{k:"ptr",target:l.id}),s&&s.body?l.pending=!0:this.step(t.line,`${n.name} = new ${a.typeName}(...) \u2014 HEAP (\xF6bek) bellekte d\xFC\u011F\xFCm ayr\u0131ld\u0131; '${n.name}' i\u015Faret\xE7isi STACK'te bu d\xFC\u011F\xFCm\xFC g\xF6steriyor.`),s&&s.body)this.callFunc(s,u,l.id,a.typeName,`${n.name} = new ${a.typeName}(${a.args.map(o=>this.exprStr(o)).join(", ")})`,t.line);else if(u.length&&r){let o=r.fields.filter(c=>!c.isPointer);u.forEach((c,h)=>{o[h]&&(l.fields[o[h].name]=c)}),this.step(t.line,`${n.name} d\xFC\u011F\xFCm\xFCn\xFCn alanlar\u0131 dolduruldu`)}}else{let a=this.evalExpr(n.init);a=this.coerceType(t.varType,a,!!n.isPointer),this.declareVar(n.name,a),this.step(t.line,`${n.name} = ${this.valStr(a)} \u2014 de\u011Fi\u015Fken olu\u015Fturuldu`)}else if(!n.isPointer&&i){this.step(t.line,`${n.name} nesnesi olu\u015Fturuluyor (${t.varType}) \u2014 STACK'te. \u015Eimdi kurucu (constructor) \xE7al\u0131\u015Facak.`);let a=this.newObj(t.varType,!1,!1);a.ownerScope=this.frame.scopes[this.frame.scopes.length-1],this.declareVar(n.name,{k:"obj",target:a.id});let l=i.methods[t.varType],r=(n.ctorArgs||[]).map(s=>this.evalExpr(s));l&&l.body&&this.callFunc(l,r,a.id,t.varType,`${t.varType} ${n.name}`,t.line)}else if(n.isPointer)this.declareVar(n.name,Qn),this.step(t.line,`${t.varType}* ${n.name} = NULL \u2014 bo\u015F pointer olu\u015Fturuldu`);else if(t.varType==="string")this.declareVar(n.name,{k:"str",v:""}),this.step(t.line,`string ${n.name} = "" \u2014 bo\u015F yaz\u0131 olu\u015Fturuldu`);else if(n.ctorArgs&&n.ctorArgs.length&&!i){let a=this.coerceType(t.varType,this.evalExpr(n.ctorArgs[0]));this.declareVar(n.name,a),this.step(t.line,`${n.name} = ${this.valStr(a)} \u2014 de\u011Fi\u015Fken olu\u015Fturuldu`)}else this.declareVar(n.name,this.coerceType(t.varType,Z(0))),this.step(t.line,`${t.varType} ${n.name} = 0 \u2014 de\u011Fi\u015Fken olu\u015Fturuldu`)}}execIf(t){let i=yi(this.evalExpr(t.cond));this.step(t.line,`if (${this.exprStr(t.cond)}) \u2192 ${i?"DO\u011ERU":"YANLI\u015E"}`),i?this.execScopedStmt(t.then):t.els&&this.execScopedStmt(t.els)}execWhile(t){for(;;){let i=yi(this.evalExpr(t.cond));if(this.step(t.line,`while (${this.exprStr(t.cond)}) \u2192 ${i?"DO\u011ERU, d\xF6ng\xFCye giriliyor":"YANLI\u015E, d\xF6ng\xFC bitti"}`),!i)break;try{this.execScopedStmt(t.body)}catch(n){if(n instanceof Ja)break;if(n instanceof Fa)continue;throw n}}}execDoWhile(t){for(;;){try{this.execScopedStmt(t.body)}catch(n){if(n instanceof Ja)break;if(!(n instanceof Fa))throw n}let i=yi(this.evalExpr(t.cond));if(this.step(t.line,`do...while (${this.exprStr(t.cond)}) \u2192 ${i?"DO\u011ERU, tekrar":"YANLI\u015E, bitti"}`),!i)break}}execFor(t){this.pushScope();let i=!1;try{for(t.init&&this.execStmt(t.init.t?t.init:{t:"empty"});;){if(!(t.cond?yi(this.evalExpr(t.cond)):!0)){this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope(),i=!0,this.step(t.line,`for ko\u015Fulu (${t.cond?this.exprStr(t.cond):""}) \u2192 YANLI\u015E, d\xF6ng\xFC bitti`);break}this.step(t.line,`for ko\u015Fulu (${t.cond?this.exprStr(t.cond):""}) \u2192 DO\u011ERU`);try{this.execScopedStmt(t.body)}catch(a){if(a instanceof Ja)break;if(!(a instanceof Fa))throw a}t.update&&this.evalExpr(t.update)}}finally{i||(this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope())}}execCout(t){let i="";for(let n of t.parts)if(n.t==="endl")i+=`
`;else{let a=this.evalExpr(n);i+=this.coutStr(a)}this.output+=i,this.step(t.line,`cout \u2192 ekrana yazd\u0131r\u0131ld\u0131: "${i.replace(/\n/g,"\u21B5")}"`)}coutStr(t){return t.k==="void"?"":t.k==="str"?t.v:t.k==="ptr"?this.addrStr(t):t.k==="obj"?this.addrStr(t):t.k==="int"?t.c?String.fromCharCode(t.v):t.d?String(Number(t.v.toPrecision(6))):String(t.v):""}fieldDisplay(t){return t.k==="int"?t.c?`'${String.fromCharCode(t.v)}'`:t.d?String(Number(t.v.toPrecision(6))):String(t.v):t.k==="str"?'"'+t.v+'"':String(je(t))}typeOfVal(t){if(t.k==="alias")return this.typeOfVal(this.aliasGet(t));if(t.k==="str")return"string";if(t.k==="int")return t.c?"char":t.d?"double":"int";if(t.k==="ptr"){let i=t.target!==null?this.heap[t.target]:void 0;return(i?i.typeName.replace(/\[.*$/,""):"void")+"*"}if(t.k==="obj"){let i=this.heap[t.target];return i?(i.isArr,i.typeName):"nesne"}return""}varDisplay(t){if(t.k==="alias")return this.varDisplay(this.aliasGet(t));if(t.k==="str")return'"'+t.v+'"';if(t.k==="int")return t.c?`'${String.fromCharCode(t.v)}' (${t.v})`:this.fieldDisplay(t);if(t.k==="ptr")return t.target===null?"NULL":this.addrStr(t);if(t.k==="obj"){let i=this.heap[t.target];if(!i)return"(yok)";if(i.isArr){let n=Object.keys(i.fields);return"{ "+n.slice(0,8).map(a=>this.valStrField(i.fields[a])).join(", ")+(n.length>8?", \u2026":"")+" }"}return i.typeName+" @"+i.address}return""}valStrField(t){return t.k==="ptr"?t.target===null?"NULL":"ptr":t.k==="int"?this.fieldDisplay(t):""}valStr(t){return t.k==="alias"?this.valStr(this.aliasGet(t)):t.k==="int"?t.c?`'${String.fromCharCode(t.v)}'`:this.fieldDisplay(t):t.k==="ptr"?t.target===null?"NULL":this.addrStr(t):t.k==="obj"?"nesne":t.k==="str"?'"'+t.v+'"':""}exprStr(t){if(!t)return"";switch(t.t){case"num":return t.c?`'${String.fromCharCode(t.v)}'`:String(t.v);case"str":return'"'+t.v+'"';case"null":return"NULL";case"this":return"this";case"id":return t.name;case"member":return this.exprStr(t.obj)+(t.arrow?"->":".")+t.name;case"bin":return this.exprStr(t.l)+" "+t.op+" "+this.exprStr(t.r);case"unary":return t.op+this.exprStr(t.e);case"incdec":return t.prefix?t.op+this.exprStr(t.e):this.exprStr(t.e)+t.op;case"assign":return this.exprStr(t.target)+" "+t.op+" "+this.exprStr(t.value);case"cond":return this.exprStr(t.c)+" ? "+this.exprStr(t.a)+" : "+this.exprStr(t.b);case"cast":return"("+t.type+")"+this.exprStr(t.e);case"new":return"new "+t.typeName+"("+t.args.map(i=>this.exprStr(i)).join(", ")+")";case"newarr":return"new "+t.typeName+"["+this.exprStr(t.size)+"]";case"index":return this.exprStr(t.obj)+"["+this.exprStr(t.idx)+"]";case"call":return this.exprStr(t.callee)+"("+t.args.map(i=>this.exprStr(i)).join(", ")+")";default:return""}}describeExpr(t){if(t.t==="assign"){let i=this.exprStr(t.target);return t.value.t==="new"?`${i} = new ${t.value.typeName}(...) \u2014 yeni d\xFC\u011F\xFCm olu\u015Fturulup ${i} ona ba\u011Fland\u0131`:t.value.t==="member"?`${i} = ${this.exprStr(t.value)} \u2014 pointer ta\u015F\u0131nd\u0131 (bir sonraki d\xFC\u011F\xFCme ge\xE7ildi)`:`${i} ${t.op} ${this.exprStr(t.value)}`}return t.t==="incdec"?`${this.exprStr(t.e)}${t.op} \u2014 say\u0131 g\xFCncellendi`:t.t==="call"?t.callee.t==="member"?`${this.exprStr(t.callee.obj)}.${t.callee.name}(${t.args.map(i=>this.exprStr(i)).join(", ")}) \u2014 fonksiyon \xE7a\u011Fr\u0131ld\u0131`:this.exprStr(t)+" \xE7a\u011Fr\u0131ld\u0131":this.exprStr(t)}markPendingDeletions(){for(let t=0;t<this.steps.length-1;t++){let i=this.steps[t],n=this.steps[t+1],a=new Set(n.nodes.map(r=>r.id)),l=new Map(n.edges.map(r=>[r.id,r]));for(let r of i.nodes)a.has(r.id)||(r.willBeDeleted=!0,r.deleteReason=r.memRegion==="heap"?"Sonraki ad\u0131mda delete ile HEAP bellekten silinecek":"Sonraki ad\u0131mda kapsam\u0131 (scope) bitti\u011Fi i\xE7in STACK'ten silinecek");for(let r of i.edges){let s=l.get(r.id);(!s||s.targetId!==r.targetId||s.sourceId!==r.sourceId)&&(r.willBeDeleted=!0,r.deleteReason=s?"Sonraki ad\u0131mda bu ok kopup yeni hedefe y\xF6nlenecek":"Sonraki ad\u0131mda bu ba\u011Flant\u0131 oku silinecek (ekrandan kalkacak)")}}}run(){let t=this.funcs.main;if(!t||!t.body)return{steps:[],error:{line:0,message:"main() fonksiyonu bulunamad\u0131. \xC7al\u0131\u015Ft\u0131rmak i\xE7in bir main() yaz\u0131n."},ok:!1};this.stack.push({thisId:null,className:null,scopes:[{}],scopeIds:[++this.scopeCounter],funcLabel:"main()",hasOwnStepAtEnd:!1});try{for(let i of this.globalDecls){if(i.arr){let a=i.initList??[],l=i.arr.size?je(this.evalExpr(i.arr.size)):a.length,r=this.newArrObj(i.type,l,i.isPointer,!1);a.forEach((s,u)=>{r.fields[String(u)]=this.coerceType(i.type,this.evalExpr(s),i.isPointer)}),this.globalScope[i.name]={k:"obj",target:r.id};continue}let n=i.init?this.coerceType(i.type,this.evalExpr(i.init),i.isPointer):i.isPointer?Qn:this.coerceType(i.type,Z(0));this.globalScope[i.name]=n}for(this.step(t.body.line||1,"Program ba\u015Flad\u0131: main() \xE7al\u0131\u015F\u0131yor"),this.execStmt(t.body);this.stack.length>0;)this.cleanupCurrentFrame();return this.step(this.lastLine||t.body.line||1,"Program sona erdi."),this.markPendingDeletions(),{steps:this.steps,error:null,ok:!0}}catch(i){if(i instanceof nr){for(;this.stack.length>0;)this.cleanupCurrentFrame();return this.step(this.lastLine||1,"Program sona erdi."),this.markPendingDeletions(),{steps:this.steps,error:null,ok:!0}}i instanceof Qa&&(i={line:i.line,message:`Yakalanmayan istisna: ${this.valStr(i.val)} \u2014 try/catch ile yakalay\u0131n.`});let n=i?.line??0,a=i?.message??String(i);return this.markPendingDeletions(),{steps:this.steps,error:{line:n,message:a},ok:!1}}}};function Wg(e){let t=Fg(e);if(t.length)return{steps:[],error:{line:t[0].line,message:t[0].message},ok:!1,issues:t};try{let i=lb(e),n=new Kc(i),{classes:a,funcs:l,globals:r}=n.parseProgram();return new jc(a,l,r).run()}catch(i){return{steps:[],error:{line:i?.line??0,message:i?.message??String(i)},ok:!1}}}function Hs(e){return/\bmain\s*\(/.test(e)&&/\{/.test(e)}ar();var se=Ze(pt());function Gc({current:e,stepIdx:t,total:i,finished:n,prev:a,next:l}){let r=e?.vars??[],s=(e?.nodes??[]).filter(y=>y?.willBeDeleted),u=(e?.edges??[]).filter(y=>y?.willBeDeleted),o=e?.callStack&&e.callStack.length>0?e.callStack[e.callStack.length-1]:null,c=o&&o.line!==e?.line,h=e?.callStack?.length??0,m=a?.callStack?.length??0,g=null;if(e&&a&&m>h){let y=a.callStack[h],M=l?l.line!==e.line?` Sonraki ad\u0131mda sat\u0131r ${l.line} \xE7al\u0131\u015Facak.`:"":" Program sona erecek.";g=e.line===y.line?{kind:"done",text:`\u2713 ${y.targetFunc.replace(/ \(.*\)$/,"")} bitti, \xE7\u0131k\u0131\u015F yap\u0131ld\u0131. Sat\u0131r ${e.line} tamamland\u0131.${M}`}:{kind:"done",text:`\u21A9 ${y.targetFunc.replace(/ \(.*\)$/,"")} bitti, \xE7\u0131k\u0131\u015F yap\u0131ld\u0131. ${y.fromFunc} i\xE7inde sat\u0131r ${y.line} tamamland\u0131; \u015Fimdi sat\u0131r ${e.line}.${M}`}}else e&&o&&/fonksiyondan çıkılıyor/.test(e.description)&&(g={kind:"exit",text:`\u23CE ${o.targetFunc} \xE7\u0131k\u0131\u015F yap\u0131yor \u2014 kontrol ${o.fromFunc} i\xE7inde sat\u0131r ${o.line}'a d\xF6necek.`});return(0,se.jsxs)("div",{className:"h-full flex flex-col bg-[#0d1117] border-l border-slate-800 text-slate-200 overflow-hidden",children:[(0,se.jsxs)("div",{className:"px-3 py-2 border-b border-slate-800 flex items-center justify-between",children:[(0,se.jsx)("span",{className:"text-sm font-semibold text-cyan-300",children:"\xC7al\u0131\u015Fma Paneli"}),(0,se.jsx)("span",{className:"text-[11px] font-mono text-slate-400",children:n?"Bitti":`Ad\u0131m ${t+1} / ${i}`})]}),g&&(0,se.jsx)("div",{className:`px-3 py-1.5 text-[12px] font-mono border-b ${g.kind==="done"?"bg-emerald-950/40 border-emerald-800/50 text-emerald-300":"bg-amber-950/40 border-amber-800/50 text-amber-300"}`,children:g.text}),(0,se.jsxs)("div",{className:"flex-1 overflow-y-auto",children:[(0,se.jsxs)("section",{className:"px-3 py-2.5 border-b border-slate-800",children:[(0,se.jsxs)("div",{className:"flex items-start gap-2",children:[(0,se.jsxs)("span",{className:"text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded flex-shrink-0",children:["Sat\u0131r ",e?.line??"-"]}),(0,se.jsx)("p",{className:"text-[13px] leading-snug text-slate-100",children:e?.description??"Program hen\xFCz ba\u015Flamad\u0131."})]}),c&&o&&(0,se.jsxs)("div",{className:"mt-2 text-[11px] font-mono",children:[(0,se.jsxs)("span",{className:"inline-block text-amber-300 bg-amber-500/15 border border-amber-500/30 px-1.5 py-0.5 rounded",children:["\u21AA Buraya gelme sebebi: Sat\u0131r ",o.line]}),(0,se.jsxs)("div",{className:"text-slate-400 mt-1",children:[o.fromFunc," \u2192 ",(0,se.jsx)("span",{className:"text-cyan-300",children:o.targetFunc}),o.reason?` \u2022 ${o.reason}`:""]})]}),e?.counter&&(0,se.jsx)("p",{className:"text-[11px] text-amber-300 font-mono mt-2",children:e.counter}),(s.length>0||u.length>0)&&(0,se.jsxs)("div",{className:"mt-2 text-[11px] font-mono rounded border border-rose-900/60 bg-rose-950/30 p-2",children:[(0,se.jsx)("div",{className:"text-rose-300 font-semibold mb-1",children:"\u{1F5D1} Sonraki ad\u0131mda silinecek"}),s.length>0&&(0,se.jsxs)("div",{className:"text-rose-200",children:["Varl\u0131klar: ",s.map(y=>y.name).join(", ")]}),u.length>0&&(0,se.jsxs)("div",{className:"text-rose-200",children:["Oklar: ",u.map(y=>y.sourceField?`${y.sourceField} oku`:"ok").join(", ")]})]})]}),(0,se.jsxs)("section",{className:"px-3 py-2.5 border-b border-slate-800",children:[(0,se.jsx)("h3",{className:"text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5",children:"\xC7\u0131kt\u0131 (cout)"}),(0,se.jsx)("pre",{className:"min-h-[2.5rem] max-h-40 overflow-auto rounded bg-black/40 border border-slate-800 p-2 text-[12px] font-mono text-emerald-300 whitespace-pre-wrap break-all",children:e?.output?e.output:(0,se.jsx)("span",{className:"text-slate-600",children:"\u2014 hen\xFCz \xE7\u0131kt\u0131 yok \u2014"})})]}),(0,se.jsxs)("section",{className:"px-3 py-2.5",children:[(0,se.jsx)("h3",{className:"text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5",children:"De\u011Fi\u015Fkenler"}),r.length===0?(0,se.jsx)("p",{className:"text-[12px] text-slate-600",children:"Bu ad\u0131mda kapsamda de\u011Fi\u015Fken yok."}):(0,se.jsxs)("table",{className:"w-full text-[12px] font-mono",children:[(0,se.jsx)("thead",{children:(0,se.jsxs)("tr",{className:"text-slate-500 text-left",children:[(0,se.jsx)("th",{className:"font-normal pb-1",children:"Ad"}),(0,se.jsx)("th",{className:"font-normal pb-1",children:"T\xFCr"}),(0,se.jsx)("th",{className:"font-normal pb-1",children:"De\u011Fer"})]})}),(0,se.jsx)("tbody",{children:r.map((y,M)=>(0,se.jsxs)("tr",{className:"border-t border-slate-800/70 align-top",children:[(0,se.jsxs)("td",{className:"py-1 pr-2 text-cyan-300",children:[y.name,(0,se.jsx)("div",{className:"text-[10px] text-slate-600",children:y.fn})]}),(0,se.jsx)("td",{className:"py-1 pr-2 text-slate-400",children:y.type}),(0,se.jsx)("td",{className:"py-1 text-slate-100 break-all",children:y.value})]},`${y.fn}-${y.name}-${M}`))})]})]})]})]})}var Xs=Ze(Di());function Jn(e,t){return function(n){let[a,l]=Xs.default.useState(null);return Xs.default.useEffect(()=>{let r=!0;return e().then(s=>{r&&l(()=>s.default)}),()=>{r=!1}},[]),a?Xs.default.createElement(a,n):t&&t.loading?t.loading():null}}var K=Ze(pt()),Sb=Jn(()=>Promise.resolve().then(()=>(wh(),Mh)),{ssr:!1,loading:()=>(0,K.jsx)("div",{className:"flex-1 bg-[#0a0f1a]"})}),Db=Jn(()=>Promise.resolve().then(()=>(_h(),Bh)),{ssr:!1,loading:()=>(0,K.jsx)("div",{className:"w-80 bg-[#0d1117]"})}),Ih=Jn(()=>Promise.resolve().then(()=>(Xh(),Gh)),{ssr:!1,loading:()=>null}),Eb=Jn(()=>Promise.resolve().then(()=>(Qh(),$h)),{ssr:!1,loading:()=>null}),zb=Jn(()=>Promise.resolve().then(()=>(Wh(),Fh)),{ssr:!1,loading:()=>null}),Ph=`// Pointer \xF6rne\u011Fi
int x = 42;
int *p = &x;`,ek=[{label:"Yava\u015F",ms:1300},{label:"Normal",ms:650},{label:"H\u0131zl\u0131",ms:280}],vi=0;function Pc(){let[e,t]=(0,ie.useState)(Ph),[i,n]=(0,ie.useState)([]),[a,l]=(0,ie.useState)([]),[r,s]=(0,ie.useState)([]),[u,o]=(0,ie.useState)(null),[c,h]=(0,ie.useState)(!0),[,m]=(0,ie.useState)("code"),g=(0,ie.useRef)(!1),[y,M]=(0,ie.useState)(!1),[B,p]=(0,ie.useState)([]),[d,k]=(0,ie.useState)(0),[D,L]=(0,ie.useState)(!1),[E,N]=(0,ie.useState)(null),[C,S]=(0,ie.useState)(1),[x,w]=(0,ie.useState)(0),[R,H]=(0,ie.useState)(320),X=(0,ie.useRef)(!1),J=(0,ie.useCallback)(Q=>{Q.preventDefault(),X.current=!0,document.body.style.cursor="col-resize",document.body.style.userSelect="none";let ue=Ct=>{X.current&&H(Math.min(760,Math.max(240,Ct.clientX)))},St=()=>{X.current=!1,document.body.style.cursor="",document.body.style.userSelect="",window.removeEventListener("mousemove",ue),window.removeEventListener("mouseup",St)};window.addEventListener("mousemove",ue),window.addEventListener("mouseup",St)},[]),re=(0,ie.useCallback)(Q=>{if(!g.current){if(g.current=!0,t(Q),m("code"),Hs(Q))n([]),l([]),s([]);else{let ue=Jg(Q);n(ue?.nodes??[]),l(ue?.edges??[]),s(ue?.errors??[])}w(ue=>ue+1),setTimeout(()=>{g.current=!1},50)}},[]),ge=Q=>btoa(unescape(encodeURIComponent(Q))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),be=Q=>{let ue=Q.replace(/-/g,"+").replace(/_/g,"/");for(;ue.length%4;)ue+="=";return decodeURIComponent(escape(atob(ue)))},[ze,ve]=(0,ie.useState)(""),ut=(0,ie.useCallback)(()=>{let Q=`${window.location.origin}${window.location.pathname}#code=${ge(e)}`,ue=()=>{ve("Ba\u011Flant\u0131 kopyaland\u0131"),setTimeout(()=>ve(""),2500)};navigator?.clipboard?.writeText?navigator.clipboard.writeText(Q).then(ue,()=>{window.prompt("Ba\u011Flant\u0131y\u0131 kopyalay\u0131n:",Q)}):window.prompt("Ba\u011Flant\u0131y\u0131 kopyalay\u0131n:",Q)},[e]);(0,ie.useEffect)(()=>{let Q=Ph;try{let ue=window.location.hash;ue.startsWith("#code=")&&(Q=be(ue.slice(6)))}catch{}re(Q)},[re]);let _=(0,ie.useCallback)(Q=>{y||(N(null),re(Q))},[re,y]),A=(0,ie.useCallback)(()=>{if(!Hs(e)){N({line:0,message:"Ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131rmak i\xE7in main() fonksiyonu olan tam bir program gerekir (s\u0131n\u0131f/struct + d\xF6ng\xFCler). Basit pointer \xF6rnekleri otomatik \xE7izilir."});return}let Q=Wg(e);if(!Q.steps||Q.steps.length===0){N(Q.error??{line:0,message:"\xC7al\u0131\u015Ft\u0131r\u0131lamad\u0131."});return}p(Q.steps),k(0),N(Q.error??null),M(!0),L(!1),w(ue=>ue+1)},[e]),Y=(0,ie.useCallback)(()=>{M(!1),L(!1),p([]),k(0),N(null),re(e)},[e,re]),U=(0,ie.useCallback)(Q=>{k(ue=>{let St=B.length-1,Ct=Math.max(0,Math.min(St,Q));return Ct===St&&L(!1),Ct})},[B.length]),W=(0,ie.useCallback)(()=>U(d+1),[U,d]),he=(0,ie.useCallback)(()=>{L(!1),U(d-1)},[U,d]);(0,ie.useEffect)(()=>{if(!D||!y)return;if(d>=B.length-1){L(!1);return}let Q=setTimeout(()=>k(ue=>Math.min(B.length-1,ue+1)),ek[C].ms);return()=>clearTimeout(Q)},[D,y,d,B.length,C]);let $=(0,ie.useCallback)((Q,ue,St)=>{y||n(Ct=>(Ct??[]).map(Xi=>Xi?.id===Q?{...Xi??{},position:{x:ue,y:St}}:Xi))},[y]),_e=(0,ie.useCallback)(()=>{if(y)return;vi++;let Q=`var${vi}`,ue={id:`node_${Q}`,name:Q,type:"variable",dataType:"int",value:"0",address:"0x"+(8192+vi*4).toString(16).toUpperCase(),pointsTo:null,position:{x:100+vi%3*220,y:100+Math.floor(vi/3)*160}};m("canvas"),n(St=>{let Xi=[...St??[],ue].filter((sr,el,Js)=>Js.findIndex(ur=>ur?.id===sr?.id)===el);return g.current||(g.current=!0,t(Hc(Xi,a)),setTimeout(()=>{g.current=!1},50)),Xi})},[a,y]),xe=(0,ie.useCallback)(()=>{if(y)return;vi++;let Q=`ptr${vi}`,ue={id:`node_${Q}`,name:`*${Q}`,type:"pointer",dataType:"int*",value:"NULL",address:"0x"+(12288+vi*4).toString(16).toUpperCase(),pointsTo:null,position:{x:100+vi%3*220,y:100+Math.floor(vi/3)*160}};n(St=>{let Ct=[...St??[],ue];return g.current||(g.current=!0,t(Hc(Ct,a)),setTimeout(()=>{g.current=!1},50)),Ct}),m("canvas")},[a,y]),at=(0,ie.useCallback)(()=>{y&&Y(),n([]),l([]),t(""),s([]),N(null)},[y,Y]),An=(0,ie.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"in"}}))},[]),ne=(0,ie.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"out"}}))},[]),xt=(0,ie.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"reset"}}))},[]),Tn=(0,ie.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"fit"}}))},[]),Xt=(0,ie.useCallback)(Q=>{y&&Y(),N(null),re(Q)},[re,y,Y]),Pn=(0,ie.useMemo)(()=>B.reduce((Q,ue)=>Math.max(Q,ue.callStack?.length??0),0),[B]),gt=y&&B[d]?B[d]:null,li=gt?gt.nodes:i,xi=gt?gt.edges:a,ea=Hs(e);return(0,K.jsxs)("div",{className:"flex flex-col h-screen bg-[#0a0f1a] text-slate-200 overflow-hidden",children:[(0,K.jsxs)("header",{className:"flex items-center justify-between px-4 py-2 bg-[#0d1117] border-b border-slate-800",children:[(0,K.jsxs)("div",{className:"flex items-center gap-3",children:[(0,K.jsx)("div",{className:"w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center",children:(0,K.jsx)("span",{className:"text-white text-lg font-bold",children:"\u2192"})}),(0,K.jsxs)("div",{children:[(0,K.jsxs)("h1",{className:"text-base font-display font-bold text-white tracking-tight flex items-center gap-2",children:["Pointer G\xF6rselle\u015Ftirici",(0,K.jsxs)("span",{className:"text-[10px] font-mono font-normal text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 rounded px-1.5 py-0.5 cursor-help",title:Qg.slice(0,2).map(Q=>`v${Q.v} (${Q.d})
`+Q.notes.map(ue=>"\u2022 "+ue).join(`
`)).join(`

`),children:["v",Yc]})]}),(0,K.jsx)("p",{className:"text-[10px] text-slate-500",children:"\u0130nteraktif C/C++ Pointer \xD6\u011Frenme Arac\u0131"})]})]}),(0,K.jsxs)("div",{className:"flex items-center gap-2",children:[(0,K.jsxs)("span",{className:"text-[10px] font-mono text-slate-600",children:[(li??[]).length," d\xFC\u011F\xFCm \u2022 ",(xi??[]).length," ba\u011Flant\u0131"]}),(0,K.jsxs)("span",{className:"text-[10px] font-mono text-slate-600",children:["\u2022 v",Yc," \xB7 ",$g]})]})]}),(0,K.jsx)(zb,{onAddVariable:_e,onAddPointer:xe,onClear:at,onZoomIn:An,onZoomOut:ne,onReset:xt,onFit:Tn}),(0,K.jsx)("div",{className:"flex items-center gap-2 px-4 py-1.5 bg-[#0d1117] border-b border-slate-800 flex-wrap",children:y?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("button",{onClick:Y,className:"flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md bg-rose-600 hover:bg-rose-500 text-white transition-colors",title:"\xC7al\u0131\u015Fmay\u0131 durdur ve d\xFCzenlemeye d\xF6n",children:[(0,K.jsx)(th,{className:"w-3.5 h-3.5"})," Durdur"]}),(0,K.jsx)("div",{className:"h-5 w-px bg-slate-700"}),(0,K.jsx)("button",{onClick:()=>{L(!1),U(0)},className:"p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300",title:"Ba\u015Fa d\xF6n",children:(0,K.jsx)(js,{className:"w-3.5 h-3.5"})}),(0,K.jsx)("button",{onClick:he,disabled:d===0,className:"p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40",title:"\xD6nceki ad\u0131m",children:(0,K.jsx)(Pg,{className:"w-3.5 h-3.5"})}),D?(0,K.jsx)("button",{onClick:()=>L(!1),className:"p-1.5 rounded-md bg-amber-600 hover:bg-amber-500 text-white",title:"Duraklat",children:(0,K.jsx)(Ig,{className:"w-3.5 h-3.5"})}):(0,K.jsx)("button",{onClick:()=>{d>=B.length-1&&U(0),L(!0)},className:"p-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white",title:"Oynat",children:(0,K.jsx)(Wa,{className:"w-3.5 h-3.5"})}),(0,K.jsx)("button",{onClick:W,disabled:d>=B.length-1,className:"p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40",title:"Sonraki ad\u0131m",children:(0,K.jsx)(eh,{className:"w-3.5 h-3.5"})}),(0,K.jsxs)("span",{className:"text-[11px] font-mono text-slate-400 ml-1",children:["Ad\u0131m ",d+1," / ",B.length]}),(0,K.jsx)("div",{className:"h-5 w-px bg-slate-700"}),(0,K.jsx)("span",{className:"text-[10px] text-slate-500",children:"H\u0131z:"}),ek.map((Q,ue)=>(0,K.jsx)("button",{onClick:()=>S(ue),className:`px-1.5 py-0.5 text-[10px] rounded ${C===ue?"bg-cyan-600 text-white":"bg-slate-800 text-slate-400 hover:bg-slate-700"}`,children:Q.label},ue))]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("button",{onClick:A,className:`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${ea?"bg-emerald-600 hover:bg-emerald-500 text-white":"bg-slate-800 text-slate-400 hover:bg-slate-700"}`,title:ea?"Kodu ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131r":"main() i\xE7eren tam bir program gerekir",children:[(0,K.jsx)(Wa,{className:"w-3.5 h-3.5"})," Kodu Ad\u0131m Ad\u0131m \xC7al\u0131\u015Ft\u0131r"]}),(0,K.jsx)("span",{className:"text-[11px] text-slate-500",children:ea?"Ger\xE7ek d\xF6ng\xFCl\xFC kodu (while / for / do-while) \xE7al\u0131\u015Ft\u0131r\u0131p ad\u0131m ad\u0131m izleyin.":"Basit pointer \xF6rnekleri otomatik \xE7izilir \u2014 \xE7al\u0131\u015Ft\u0131rmak i\xE7in main() yaz\u0131n."}),(0,K.jsxs)("button",{onClick:ut,className:"ml-auto flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300",title:"Bu kodu i\xE7eren ba\u011Flant\u0131y\u0131 kopyala",children:[(0,K.jsx)(ah,{className:"w-3.5 h-3.5"})," Ba\u011Flant\u0131"]}),ze&&(0,K.jsx)("span",{className:"text-[11px] text-emerald-400",children:ze})]})}),E&&(0,K.jsxs)("div",{className:"flex items-start gap-2 px-4 py-1.5 bg-rose-950/40 border-b border-rose-900 text-xs text-rose-300",children:[(0,K.jsx)(Vs,{className:"w-3.5 h-3.5 mt-0.5 flex-shrink-0"}),(0,K.jsxs)("span",{children:[E.line?`Sat\u0131r ${E.line}: `:"",E.message]})]}),(0,K.jsxs)("div",{className:"flex flex-1 overflow-hidden relative",children:[(0,K.jsx)("div",{className:"flex-shrink-0",style:{width:R},children:(0,K.jsx)(Db,{code:e,onCodeChange:_,errors:r,highlightLine:gt?gt.line:void 0,callerLines:gt?.callerLines,callStack:gt?.callStack,maxDepth:Pn,closing:!!gt&&/fonksiyondan çıkılıyor/.test(gt.description),readOnly:y})}),(0,K.jsx)("div",{onMouseDown:J,className:"group relative w-2 flex-shrink-0 cursor-col-resize bg-slate-800 hover:bg-cyan-600 active:bg-cyan-500 transition-colors flex items-center justify-center",title:"Kod panelini geni\u015Fletmek/daraltmak i\xE7in s\xFCr\xFCkleyin",children:(0,K.jsx)("div",{className:"h-8 w-0.5 rounded bg-slate-600 group-hover:bg-white/80"})}),(0,K.jsxs)("div",{className:"flex-1 relative",children:[(0,K.jsx)(Sb,{nodes:li,edges:xi,onNodeMove:$,onHover:o,hoveredInfo:u,resetSignal:x}),ea&&!y&&(0,K.jsx)("div",{className:"absolute inset-0 flex items-center justify-center pointer-events-none px-4",children:(0,K.jsxs)("div",{className:"bg-[#0d1117]/92 border border-emerald-800/60 rounded-xl px-6 py-5 text-center max-w-sm shadow-xl",children:[(0,K.jsx)("p",{className:"text-emerald-400 text-3xl mb-2",children:"\u25B6"}),(0,K.jsx)("p",{className:"text-slate-100 text-sm font-semibold mb-1.5",children:"Bu kod \xE7al\u0131\u015Ft\u0131r\u0131labilir bir programd\u0131r"}),(0,K.jsxs)("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Yukar\u0131daki ye\u015Fil ",(0,K.jsx)("span",{className:"text-emerald-400 font-semibold",children:"\u201CKodu Ad\u0131m Ad\u0131m \xC7al\u0131\u015Ft\u0131r\u201D"})," butonuna bas\u0131n. D\xFC\u011F\xFCmlerin olu\u015Fmas\u0131, pointer hareketleri ve her d\xFC\u011F\xFCm\xFCn HEAP / STACK b\xF6lgesi ad\u0131m ad\u0131m canland\u0131r\u0131lacak."]})]})}),(0,K.jsx)(Eb,{hoverInfo:u,nodes:li,edges:xi})]}),y?(0,K.jsx)("div",{className:"flex-shrink-0 w-80 lg:w-96",children:(0,K.jsx)(Gc,{current:gt,stepIdx:d,total:B.length,finished:d>=B.length-1,prev:B[d-1]??null,next:B[d+1]??null})}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("div",{className:`flex-shrink-0 transition-all duration-300 ${c?"w-72 lg:w-80":"w-0"}`,children:(0,K.jsx)(Ih,{isOpen:c,onToggle:()=>h(Q=>!Q),onLoadExample:Xt})}),!c&&(0,K.jsx)(Ih,{isOpen:!1,onToggle:()=>h(!0),onLoadExample:Xt})]})]})]})}var ik=Ze(pt());(0,tk.createRoot)(document.getElementById("root")).render((0,ik.jsx)(Pc,{}));})();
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
